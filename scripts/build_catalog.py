"""Deterministic unified catalog & AI index builder for GWD-Design.

Pure Python 3 stdlib script. Reads:
  - catalog/components/*/component.json (+ README.md, AI_PROMPT.md)
  - catalog/design-systems/*.json
  - catalog/ai-prompts/*.json
  - catalog/references/*.json
  - registry/references.json (+ sources/design-prompts/prompts.json & systems/*/manifest.json)
  - registry/assets.json

Generates deterministically:
  - web/public/data/catalog.json
  - web/public/data/components/<id>.json
  - web/public/data/components/<id>.md
  - web/public/llms.txt
  - web/public/llms-full.txt
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
CATALOG_DIR = ROOT / "catalog"
REGISTRY_DIR = ROOT / "registry"
DP_SRC = ROOT / "sources" / "design-prompts"
WEB_PUBLIC = ROOT / "web" / "public"
OUT_DATA_DIR = WEB_PUBLIC / "data"
OUT_COMPONENTS_DIR = OUT_DATA_DIR / "components"

VALID_STATUSES = {
    "REFERENCE",
    "EVALUATED",
    "APPROVED",
    "ADAPTED",
    "GWD_ORIGINAL",
    "PRODUCTION_READY",
    "DEPRECATED",
    "REQUIRES_REVIEW",
}

VALID_COMMERCIAL_USE = {
    "cleared",
    "attribution-required",
    "restricted-no-redistribution",
    "pending-owner-decision",
}

DP_CATEGORY_MAP: dict[str, tuple[str, list[str], str]] = {
    "Animations & Backgrounds": ("backgrounds", ["backgrounds", "components"], "Backgrounds"),
    "Components": ("components", ["components"], "UI Components"),
    "Landing Pages": ("blocks", ["blocks"], "Landing page sections"),
    "Dashboards": ("blocks", ["blocks"], "Dashboards"),
    "Pricing Pages": ("blocks", ["blocks"], "Pricing"),
    "Portfolios": ("blocks", ["blocks"], "Product showcases"),
    "Waitlist & Coming Soon": ("blocks", ["blocks"], "Hero sections"),
    "Forms & Contact": ("components", ["components", "blocks"], "Forms"),
    "Auth & Login": ("blocks", ["blocks", "components"], "Forms"),
    "Design Systems & Styles": ("design-systems", ["design-systems", "components"], "Layouts"),
    "Onboarding": ("blocks", ["blocks"], "Landing page sections"),
    "E-commerce": ("blocks", ["blocks"], "Product showcases"),
    "Email & Newsletter": ("blocks", ["blocks"], "Forms"),
    "Blog & Editorial": ("blocks", ["blocks"], "Layouts"),
    "Mobile Apps": ("components", ["components"], "Layouts"),
    "AI Chat": ("components", ["components"], "UI Components"),
    "Calendar": ("components", ["components"], "UI Components"),
    "Other": ("components", ["components"], "UI Components"),
}

SAFE_ID_RE = re.compile(r"^[A-Za-z0-9._-]+$")


def read_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def write_text_utf8(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.replace("\r\n", "\n"), encoding="utf-8", newline="\n")


def write_json_utf8(path: Path, obj: Any) -> None:
    write_text_utf8(path, json.dumps(obj, ensure_ascii=False, indent=2) + "\n")


def compute_deterministic_timestamp(input_paths: list[Path]) -> str:
    mtimes = [p.stat().st_mtime for p in input_paths if p.is_file()]
    if not mtimes:
        return "2026-12-14T21:00:00Z"
    return datetime.fromtimestamp(max(mtimes), tz=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def load_authored_components(input_paths: list[Path]) -> list[dict[str, Any]]:
    comp_root = CATALOG_DIR / "components"
    if not comp_root.is_dir():
        return []
    items: list[dict[str, Any]] = []
    for comp_dir in sorted(comp_root.iterdir(), key=lambda p: p.name):
        if not comp_dir.is_dir():
            continue
        manifest_path = comp_dir / "component.json"
        if not manifest_path.is_file():
            continue
        input_paths.append(manifest_path)
        data: dict[str, Any] = read_json(manifest_path)

        readme_path = comp_dir / "README.md"
        if readme_path.is_file():
            input_paths.append(readme_path)
            if not data.get("documentationMarkdown"):
                data["documentationMarkdown"] = readme_path.read_text(encoding="utf-8").strip()

        ai_prompt_path = comp_dir / "AI_PROMPT.md"
        if ai_prompt_path.is_file():
            input_paths.append(ai_prompt_path)
            ai_md = ai_prompt_path.read_text(encoding="utf-8").strip()
            if not data.get("aiPrompt"):
                data["aiPrompt"] = ai_md

        # Enforce license firewall
        if data.get("commercialUse") == "restricted-no-redistribution":
            data["codeVariants"] = []

        data.setdefault("aliases", [])
        data.setdefault("dependencies", [])
        data.setdefault("tags", [])
        data.setdefault("controls", [])
        data.setdefault("codeVariants", [])
        data.setdefault("relatedIds", [])
        data.setdefault("documentationMarkdown", "")
        data.setdefault("aiPrompt", "")
        items.append(data)

    # Sort flagships first, then popularScore desc, then id asc
    items.sort(
        key=lambda r: (
            0 if r.get("status") == "GWD_ORIGINAL" and r.get("featured") else 1,
            -(r.get("popularScore") or 0),
            r["id"],
        )
    )
    return items


def load_design_systems(input_paths: list[Path]) -> list[dict[str, Any]]:
    ds_root = CATALOG_DIR / "design-systems"
    systems: list[dict[str, Any]] = []
    if ds_root.is_dir():
        for path in sorted(ds_root.glob("*.json"), key=lambda p: p.name):
            input_paths.append(path)
            systems.append(read_json(path))

    # Also synthesize CC0 DesignSystemEntry records from all 140 pinned design-prompts systems
    dp_systems_root = DP_SRC / "systems"
    if dp_systems_root.is_dir():
        for sys_dir in sorted(dp_systems_root.iterdir(), key=lambda p: p.name):
            if not sys_dir.is_dir():
                continue
            manifest_path = sys_dir / "manifest.json"
            design_md_path = sys_dir / "DESIGN.md"
            if not manifest_path.is_file():
                continue
            try:
                manifest = read_json(manifest_path)
            except Exception:
                continue
            slug = sys_dir.name
            extracted = manifest.get("extracted", {})
            raw_colors = [str(c) for c in (extracted.get("colors") or []) if isinstance(c, str)][:8]
            raw_fonts = [
                str(f)
                for f in (extracted.get("fonts") or [])
                if isinstance(f, str) and len(f) <= 36
            ][:5]
            colors_map = {f"palette-{idx + 1}": col for idx, col in enumerate(raw_colors)} or {
                "bg-canvas": "#090a0d",
                "text-primary": "#f4f1eb",
            }
            doc_md = (
                design_md_path.read_text(encoding="utf-8").strip()[:3500]
                if design_md_path.is_file()
                else f"# {slug.replace('-', ' ').title()}\n\nCC0 design system extracted from `sources/design-prompts/systems/{slug}`."
            )
            title = str(manifest.get("title") or slug.replace("-", " ").title())
            systems.append(
                {
                    "id": f"dp-sys-{slug}",
                    "name": title,
                    "description": f"CC0 factored design system tokens from design-prompts ({slug}). Verify third-party font licensing before production.",
                    "source": "design-prompts",
                    "license": "CC0-1.0",
                    "status": "REFERENCE",
                    "previewColors": raw_colors or ["#090a0d", "#111318", "#f4f1eb"],
                    "fontStack": raw_fonts or ["system-ui", "sans-serif"],
                    "tokens": {
                        "colors": colors_map,
                        "typography": {
                            "font-primary": raw_fonts[0] if raw_fonts else "system-ui, sans-serif",
                            "font-secondary": raw_fonts[1] if len(raw_fonts) > 1 else "ui-monospace, monospace",
                        },
                        "spacing": {"base": "4px", "container": "1280px"},
                        "radii": {"sm": "6px", "md": "12px"},
                        "shadows": {"surface": "0 1px 2px rgba(0,0,0,0.25)"},
                        "borders": {"hairline": "1px solid rgba(255,255,255,0.12)"},
                        "motion": {"fast": "150ms cubic-bezier(0.2, 0, 0, 1)"},
                        "breakpoints": {"mobile": "375px", "tablet": "768px", "desktop": "1440px"},
                        "accessibility": [
                            "Verify >=4.5:1 contrast and substitute open OFL fonts if commercial fonts are named in DESIGN.md."
                        ],
                    },
                    "documentationMarkdown": doc_md,
                }
            )

    systems.sort(key=lambda s: (0 if s["id"] == "gwd-core-dark" else (1 if s.get("source") != "design-prompts" else 2), s["id"]))
    return systems


def load_external_index(input_paths: list[Path], existing_ids: set[str], existing_slugs: set[str]) -> list[dict[str, Any]]:
    ext_root = CATALOG_DIR / "external-index"
    if not ext_root.is_dir():
        return []
    entries: list[dict[str, Any]] = []
    for path in sorted(ext_root.glob("*.json"), key=lambda p: p.name):
        input_paths.append(path)
        raw_list = read_json(path)
        if not isinstance(raw_list, list):
            continue
        for item in raw_list:
            if not isinstance(item, dict) or not item.get("id"):
                continue
            rid = item["id"]
            rslug = item.get("slug") or rid
            if rid in existing_ids or rslug in existing_slugs:
                continue
            if item.get("commercialUse") == "restricted-no-redistribution":
                item["codeVariants"] = []
            item.setdefault("aliases", [])
            item.setdefault("dependencies", [])
            item.setdefault("tags", [])
            item.setdefault("controls", [])
            item.setdefault("codeVariants", [])
            item.setdefault("relatedIds", [])
            item.setdefault("documentationMarkdown", "")
            existing_ids.add(rid)
            existing_slugs.add(rslug)
            entries.append(item)
    return entries


def load_ai_recipes(input_paths: list[Path]) -> list[dict[str, Any]]:
    ai_root = CATALOG_DIR / "ai-prompts"
    if not ai_root.is_dir():
        return []
    recipes: list[dict[str, Any]] = []
    for path in sorted(ai_root.glob("*.json"), key=lambda p: p.name):
        input_paths.append(path)
        recipes.append(read_json(path))
    recipes.sort(key=lambda r: (r.get("category", ""), r["id"]))
    return recipes


def load_curated_references(input_paths: list[Path]) -> list[dict[str, Any]]:
    ref_root = CATALOG_DIR / "references"
    if not ref_root.is_dir():
        return []
    refs: list[dict[str, Any]] = []
    for path in sorted(ref_root.glob("*.json"), key=lambda p: p.name):
        input_paths.append(path)
        data = read_json(path)
        if data.get("commercialUse") == "restricted-no-redistribution":
            data["codeVariants"] = []
        data.setdefault("aliases", [])
        data.setdefault("dependencies", [])
        data.setdefault("tags", [])
        data.setdefault("controls", [])
        data.setdefault("codeVariants", [])
        data.setdefault("relatedIds", [])
        data.setdefault("documentationMarkdown", "")
        refs.append(data)
    refs.sort(key=lambda r: (0 if r.get("hasLivePreview") else 1, -(r.get("popularScore") or 0), r["id"]))
    return refs


def select_preview(previews: list[dict[str, Any]]) -> dict[str, Any] | None:
    if not previews:
        return None
    for item in previews:
        if item.get("kind") == "image":
            return item
    return previews[0]


def normalize_prompt_text(raw_prompt: str, max_chars: int = 8000) -> str:
    text = (raw_prompt or "").strip()
    if len(text) > max_chars:
        return text[:max_chars].rstrip() + "\n\n[Truncated for index; see pinned submodule README.md for full spec]"
    return text


def load_design_prompt_references(
    input_paths: list[Path],
    pilot_by_slug: dict[str, str],
    public_mode: bool = False,
) -> list[dict[str, Any]]:
    reg_refs_path = REGISTRY_DIR / "references.json"
    input_paths.append(reg_refs_path)
    reg_data = read_json(reg_refs_path)
    entries = reg_data.get("entries", [])

    prompts_json_path = DP_SRC / "prompts.json"
    prompts_by_slug: dict[str, dict[str, Any]] = {}
    if prompts_json_path.is_file():
        input_paths.append(prompts_json_path)
        for item in read_json(prompts_json_path):
            if isinstance(item, dict) and item.get("slug"):
                prompts_by_slug[item["slug"]] = item

    resources: list[dict[str, Any]] = []
    for entry in sorted(entries, key=lambda e: e["slug"]):
        slug = entry["slug"]
        prompt_meta = prompts_by_slug.get(slug, {})
        orig_cat = entry.get("category") or prompt_meta.get("category") or "Other"
        section, sections, mapped_cat = DP_CATEGORY_MAP.get(
            orig_cat, ("components", ["components"], "UI Components")
        )

        # Extract tokens from systems/<slug>/manifest.json if present
        tokens_colors: list[str] = []
        tokens_fonts: list[str] = []
        sys_manifest_rel = entry.get("systemManifestPath")
        if sys_manifest_rel:
            sys_manifest_path = DP_SRC / sys_manifest_rel
            if sys_manifest_path.is_file():
                try:
                    sys_manifest = read_json(sys_manifest_path)
                    extracted = sys_manifest.get("extracted", {})
                    if isinstance(extracted.get("colors"), list):
                        tokens_colors = [str(c) for c in extracted["colors"][:10] if isinstance(c, str)]
                    if isinstance(extracted.get("fonts"), list):
                        tokens_fonts = [
                            str(f)
                            for f in extracted["fonts"][:6]
                            if isinstance(f, str) and len(f) <= 32
                        ]
                except Exception:
                    pass

        preview = select_preview(entry.get("previews", []))
        preview_local = (
            None
            if public_mode
            else (f"/repo-assets/sources/design-prompts/{preview['path']}" if preview else None)
        )
        preview_fallback = None if public_mode else (preview.get("url") if preview else None)

        title = entry.get("title") or prompt_meta.get("title") or slug.replace("-", " ").title()
        desc = (
            entry.get("description")
            or prompt_meta.get("description")
            or f"CC0 design specification reference for {title}."
        ).strip()
        short_desc = desc.splitlines()[0][:190]
        if len(desc.splitlines()[0]) > 190:
            short_desc = short_desc.rsplit(" ", 1)[0] + "…"

        raw_tags = entry.get("tags") or prompt_meta.get("tags") or []
        tags = []
        seen_tags: set[str] = set()
        for t in [orig_cat, "design-prompts", "cc0", *raw_tags]:
            if isinstance(t, str):
                cleaned = t.strip()
                if cleaned and cleaned.lower() not in seen_tags:
                    seen_tags.add(cleaned.lower())
                    tags.append(cleaned)

        visual_score = entry.get("visualScore")
        if visual_score is None:
            visual_score = prompt_meta.get("visual_score")
        deslop_score = prompt_meta.get("deslop_score")
        rank = prompt_meta.get("rank")
        copy_count = entry.get("copyCount") or prompt_meta.get("copyCount") or 0
        try_count = entry.get("tryCount") or prompt_meta.get("tryCount") or 0

        # Compute deterministic 0-100 popularity score
        if isinstance(rank, int) and rank > 0:
            popular_score = max(10, min(92, 93 - int(rank * 0.55)))
        else:
            popular_score = max(15, min(85, int((copy_count * 2 + try_count) / 120)))

        raw_prompt = prompt_meta.get("prompt") or ""
        ai_prompt = normalize_prompt_text(
            raw_prompt
            if raw_prompt
            else f"Design and implement '{title}' inspired by CC0 spec sources/design-prompts/{entry.get('promptPath', '')}. {desc}",
            max_chars=5000,
        )

        # Read DESIGN.md summary if available (truncated cleanly for payload size)
        design_md_snippet = ""
        sys_md_rel = entry.get("systemPath")
        if sys_md_rel:
            sys_md_path = DP_SRC / sys_md_rel
            if sys_md_path.is_file():
                design_md_snippet = sys_md_path.read_text(encoding="utf-8").strip()[:2200]

        doc_md_parts = [
            f"# {title}",
            "",
            f"- **Source:** `sergiomonteiro-atlas/design-prompts` (`{slug}`, pinned `{reg_data.get('revision', '')[:8]}`)",
            f"- **Category:** {orig_cat} (mapped: `{mapped_cat}`)",
            f"- **Industry:** {entry.get('industry') or 'General'}",
            f"- **Author:** {entry.get('author') or 'Upstream contributor'}",
            f"- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)",
            "",
            "## Description",
            desc,
        ]
        if tokens_colors or tokens_fonts:
            doc_md_parts.extend(
                [
                    "",
                    "## Extracted System Tokens (Draft — Verify Before Production)",
                    f"- **Colors:** {', '.join(f'`{c}`' for c in tokens_colors) if tokens_colors else 'None extracted'}",
                    f"- **Fonts:** {', '.join(f'`{f}`' for f in tokens_fonts) if tokens_fonts else 'None extracted'} (verify font licensing or replace with open OFL fonts)",
                ]
            )
        if design_md_snippet:
            doc_md_parts.extend(["", "## Upstream DESIGN.md Excerpt", design_md_snippet])

        related_ids: list[str] = []
        if slug in pilot_by_slug:
            related_ids.append(pilot_by_slug[slug])

        res_id = f"dp-{slug}"
        resource: dict[str, Any] = {
            "id": res_id,
            "slug": slug,
            "aliases": [f"design-prompts/{slug}"],
            "name": title,
            "shortDescription": short_desc,
            "description": desc,
            "section": section,
            "sections": sections,
            "category": mapped_cat,
            "frameworks": ["html", "css", "tailwind"],
            "source": "design-prompts",
            "sourceUrl": entry.get("specUrl") or entry.get("source"),
            "license": "CC0-1.0 (prompt spec) / Reference-Only Media",
            "licenseStatus": "Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.",
            "commercialUse": "attribution-required",
            "status": "REFERENCE",
            "previewType": "reference-media",
            "hasLivePreview": False,
            "featured": False,
            "isNew": False,
            "popularScore": popular_score,
            "visualScore": visual_score,
            "deslopScore": deslop_score,
            "dependencies": [],
            "tags": tags,
            "install": {
                "command": f"# Read pinned CC0 spec locally: sources/design-prompts/{entry.get('promptPath', '')}",
                "imports": f"// Design specification reference only (no bundled runtime package). System: sources/design-prompts/{entry.get('systemPath', '')}",
                "configuration": "Verify or replace any commercial font names with open OFL fonts; replace reference preview media with GWD-rendered captures.",
                "usage": "// Feed aiPrompt into a GWD coding agent paired with an approved DesignSystemEntry.",
                "requirements": [
                    "Implement independently in clean-room code",
                    "Do not redistribute upstream preview.* media in commercial packs",
                ],
            },
            "controls": [],
            "codeVariants": [],
            "aiPrompt": ai_prompt,
            "aiContext": {
                "id": res_id,
                "name": title,
                "description": short_desc,
                "source": "design-prompts",
                "license": "CC0-1.0 (prompt spec) / Reference-Only Media",
                "frameworks": ["html", "css", "tailwind"],
                "dependencies": [],
                "props": [],
                "usage": "Use as a CC0 visual & structural prompt specification for clean-room implementation.",
                "limitations": [
                    "Prompt specification reference only — no verified runtime codeVariants",
                    "Preview media is internal reference-only; generate GWD screenshots before commercial delivery",
                    "Verify third-party font licenses named in prompt prose",
                ],
                "accessibility": {
                    "reviewed": False,
                    "reducedMotionSupported": False,
                    "keyboardNavigable": False,
                    "notes": "Upstream prompt spec; enforce GWD WCAG 2.2 AA gates during implementation.",
                },
                "responsiveBehaviour": "Apply 375px, 768px, and 1440px responsive breakpoints during implementation.",
                "relatedIds": related_ids,
            },
            "documentationMarkdown": "\n".join(doc_md_parts),
            "relatedIds": related_ids,
            "industry": entry.get("industry") or "General",
            "author": entry.get("author") or "Upstream contributor",
        }
        if preview_local:
            resource["previewMediaUrl"] = preview_local
        if preview_fallback:
            resource["previewMediaFallbackUrl"] = preview_fallback
        if tokens_colors or tokens_fonts:
            resource["tokens"] = {}
            if tokens_colors:
                resource["tokens"]["colors"] = tokens_colors
            if tokens_fonts:
                resource["tokens"]["fonts"] = tokens_fonts

        resources.append(resource)

    return resources


def build_collections(all_resources: list[dict[str, Any]]) -> list[dict[str, Any]]:
    known_ids = {r["id"] for r in all_resources}
    specs = [
        {
            "id": "gwd-flagship-originals",
            "title": "Flagship GWD Originals",
            "description": "Six signature GoWorld.Digital generative Canvas & interactive laboratory stages with live controls and reduced-motion fallbacks.",
            "candidates": [
                "gwd-ascii-stream",
                "gwd-neural-field",
                "gwd-portal",
                "gwd-particle-field",
                "gwd-gradient-motion",
                "gwd-interactive-grid",
            ],
        },
        {
            "id": "gwd-motion-typography",
            "title": "Motion & Editorial Typography",
            "description": "Interactive text reveals, scramble/typewriter streams, scroll motion, and Swiss high-contrast editorial studies.",
            "candidates": [
                "gwd-split-text",
                "gwd-scramble-text",
                "gwd-typewriter-stream",
                "gwd-scroll-reveal",
                "AD-0001",
                "dp-high-contrast-landing-page",
            ],
        },
        {
            "id": "gwd-production-blocks",
            "title": "Page Blocks & Evaluated Pilots",
            "description": "Composable hero labs, bento features, pricing matrices, telemetry consoles, and sandboxed HTML pilot prototypes.",
            "candidates": [
                "gwd-hero-lab",
                "gwd-features-bento",
                "gwd-pricing-matrix",
                "gwd-dashboard-telemetry",
                "AD-0002",
                "factory-example-industrial",
            ],
        },
        {
            "id": "gwd-ui-primitives",
            "title": "Interactive UI Primitives",
            "description": "Keyboard-accessible command palettes, floating docks, segmented tabs, spotlight cards, and micro-interaction buttons.",
            "candidates": [
                "gwd-command-palette",
                "gwd-floating-dock",
                "gwd-segmented-tabs",
                "gwd-spotlight-card",
                "gwd-magnetic-button",
                "gwd-token-input",
            ],
        },
        {
            "id": "gwd-craft-and-blueprints",
            "title": "Craft Rulebooks & CC0 Blueprints",
            "description": "Apache-2.0 OpenDesign craft guidelines paired with CC0 structural page-type skeletons for deterministic AI generation.",
            "candidates": [
                "craft-anti-ai-slop",
                "craft-accessibility-baseline",
                "craft-animation-discipline",
                "page-type-landing-pages",
                "page-type-dashboards",
                "page-type-pricing-pages",
            ],
        },
        {
            "id": "external-commons-clause-firewall",
            "title": "External Libraries (Link-Only Firewall)",
            "description": "Audited upstream ecosystems indexed strictly link-only with zero redistributed code due to Commons Clause or pre-launch status.",
            "candidates": [
                "ref-react-bits",
                "ref-canvas-ui",
                "ref-solid-bits",
                "ref-vue-bits",
                "ref-openshaders",
            ],
        },
    ]

    collections: list[dict[str, Any]] = []
    for spec in specs:
        resolved = [cid for cid in spec["candidates"] if cid in known_ids]
        if resolved:
            collections.append(
                {
                    "id": spec["id"],
                    "title": spec["title"],
                    "description": spec["description"],
                    "resourceIds": resolved,
                }
            )
    return collections


def render_component_markdown(res: dict[str, Any]) -> str:
    lines: list[str] = [
        f"# {res['name']} (`{res['id']}`)",
        "",
        f"> {res.get('shortDescription') or res.get('description', '')}",
        "",
        "## Metadata",
        f"- **ID:** `{res['id']}`",
        f"- **Slug:** `{res['slug']}`",
        f"- **Status:** `{res['status']}`",
        f"- **Section:** `{res['section']}` ({', '.join(res.get('sections', []))})",
        f"- **Category:** {res['category']}",
        f"- **Source:** `{res['source']}`" + (f" ({res['sourceUrl']})" if res.get("sourceUrl") else ""),
        f"- **License:** {res['license']}",
        f"- **Commercial Use:** `{res['commercialUse']}`",
        f"- **Frameworks:** {', '.join(res.get('frameworks', [])) or 'Framework-Agnostic'}",
        f"- **Live Preview:** {'Yes' if res.get('hasLivePreview') else 'No'} (`{res['previewType']}`)",
    ]
    if res.get("licenseStatus"):
        lines.append(f"- **License Notes:** {res['licenseStatus']}")

    lines.extend(["", "## Description", res.get("description", "")])

    # Controls / Props
    props = res.get("aiContext", {}).get("props", [])
    if props:
        lines.extend(
            [
                "",
                "## Props & Controls",
                "| Prop | Type | Default | Description |",
                "|---|---|---|---|",
            ]
        )
        for p in props:
            lines.append(
                f"| `{p.get('name', '')}` | `{p.get('type', '')}` | `{p.get('default', '')}` | {p.get('description', '')} |"
            )

    # Installation
    inst = res.get("install", {})
    lines.extend(
        [
            "",
            "## Installation & Integration",
            f"```bash\n{inst.get('command', '')}\n```",
            f"**Imports:** `{inst.get('imports', '')}`",
            f"**Configuration:** {inst.get('configuration', '')}",
        ]
    )
    if inst.get("usage"):
        lines.extend(["", "### Usage Example", f"```tsx\n{inst['usage']}\n```"])
    if inst.get("requirements"):
        lines.extend(["", "### Requirements", *[f"- {req}" for req in inst["requirements"]]])

    # AI Prompt
    if res.get("aiPrompt"):
        lines.extend(["", "## AI Implementation Prompt", "```text", res["aiPrompt"], "```"])

    # Code Variants (LICENSE-GATED)
    lines.extend(["", "## Code"])
    if res.get("commercialUse") == "restricted-no-redistribution":
        lines.append(
            f"> **License Firewall Notice:** Code for `{res['id']}` is NOT redistributed by GWD-Design "
            f"(`commercialUse: restricted-no-redistribution`, license: `{res['license']}`). "
            + (f"Inspect upstream directly: {res['sourceUrl']}" if res.get("sourceUrl") else "")
        )
    else:
        verified_variants = [v for v in res.get("codeVariants", []) if v.get("verified")]
        if not verified_variants:
            lines.append(
                "> No verified redistributable code variants are attached to this entry. "
                "Use the AI Implementation Prompt and Design System tokens for clean-room authoring."
            )
        else:
            for variant in verified_variants:
                lines.extend(
                    [
                        f"### {variant['label']} (`{variant['filename']}`)",
                        f"```{variant['language']}",
                        variant["code"],
                        "```",
                    ]
                )

    if res.get("documentationMarkdown"):
        lines.extend(["", "## Documentation", res["documentationMarkdown"]])

    return "\n".join(lines).rstrip() + "\n"


def render_llms_txt(
    payload: dict[str, Any],
    authored_components: list[dict[str, Any]],
    curated_refs: list[dict[str, Any]],
) -> str:
    counts = payload["counts"]
    lines: list[str] = [
        "# GWD-Design",
        "",
        "> GoWorld.Digital's dark-first visual design engineering platform, interactive component playground, tokenized design systems, and AI-native registry.",
        "",
        "## Platform Summary",
        f"- Total Catalog Resources: {counts['totalResources']}",
        f"- GWD Originals & Authored Components (Apache-2.0 WITH Commons-Clause-1.0): {counts['authoredComponents']}",
        f"- Live Interactive Previews: {counts['livePreviews']}",
        f"- Curated Design Systems: {counts['designSystems']}",
        f"- Structured AI Design Recipes: {counts['aiRecipes']}",
        f"- Link-Only Restricted External References: {counts['restrictedReferences']}",
        "",
        "## License & Governance Firewall (MANDATORY)",
        "- `commercialUse: cleared` (`GWD_ORIGINAL`, `PRODUCTION_READY` under `Apache-2.0 WITH Commons-Clause-1.0`, plus `APPROVED` CC0 blueprints): Free to use, modify, and integrate in your own products and client builds; no standalone resale/redistribution as a competing design catalog or UI kit.",
        "- `commercialUse: attribution-required` (`ADAPTED` OpenDesign Apache-2.0 craft rules, CC0 `design-prompts` specs with reference-only media): Preserve notices; never redistribute upstream `preview.*` media in commercial packs.",
        "- `commercialUse: pending-owner-decision` (`EVALUATED` HTML pilots `AD-0001`, `AD-0002`, `factory/example-industrial`): Internal evaluation only until owner codeLicense clearance.",
        "- `commercialUse: restricted-no-redistribution` (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, `openshaders`): STRICT LINK-ONLY. Zero code redistributed; never copy, bundle, template, or port Commons Clause code.",
        "",
        "## Primary AI Endpoints",
        "- [Complete AI Guide & Verified Cleared Code](/llms-full.txt): Full platform standards, design tokens, AI recipes, and verified cleared GWD component code.",
        "- [Unified Machine-Readable Catalog JSON](/data/catalog.json): Complete CatalogPayload (resources, designSystems, aiRecipes, collections).",
        "- MCP Server (`mcp/`): Local stdio MCP server exposing 8 license-gated tools (`search_components`, `get_component`, `get_component_code`, `get_component_prompt`, `get_installation_instructions`, `search_design_patterns`, `get_design_system`, `get_related_components`).",
        "",
        "## Design Systems",
    ]
    for ds in payload["designSystems"]:
        lines.append(f"- `{ds['id']}` — **{ds['name']}** (`{ds['status']}`, `{ds['license']}`): {ds['description']}")

    lines.extend(["", "## GWD Originals & Authored Interactive Components"])
    for comp in authored_components:
        lines.append(
            f"- [{comp['name']}](/data/components/{comp['id']}.md) "
            f"([JSON](/data/components/{comp['id']}.json)) — `{comp['status']}` · `{comp['category']}` · `{comp['license']}`: {comp['shortDescription']}"
        )

    lines.extend(["", "## Evaluated Pilots, Craft Rulebooks & Page-Type Blueprints"])
    for ref in curated_refs:
        if ref.get("commercialUse") == "restricted-no-redistribution":
            continue
        lines.append(
            f"- [{ref['name']}](/data/components/{ref['id']}.md) "
            f"([JSON](/data/components/{ref['id']}.json)) — `{ref['status']}` · `{ref['commercialUse']}`: {ref['shortDescription']}"
        )

    lines.extend(["", "## Link-Only External References (No Code Redistributed)"])
    for ref in curated_refs:
        if ref.get("commercialUse") != "restricted-no-redistribution":
            continue
        lines.append(
            f"- [{ref['name']}](/data/components/{ref['id']}.md) — `{ref['license']}` · `restricted-no-redistribution`: {ref['shortDescription']}"
        )

    lines.extend(
        [
            "",
            "## CC0 Design-Prompts Reference Index",
            "- 140 pinned CC0 design prompt specifications (`dp-<slug>`) are indexed in `/data/catalog.json` with per-item specs at `/data/components/dp-<slug>.md` and `/data/components/dp-<slug>.json`.",
            "",
        ]
    )
    return "\n".join(lines)


def render_llms_full_txt(
    payload: dict[str, Any],
    authored_components: list[dict[str, Any]],
    curated_refs: list[dict[str, Any]],
    dp_refs: list[dict[str, Any]],
) -> str:
    lines: list[str] = [
        "# GWD-Design — Complete AI Reference & Verified Cleared Registry",
        "",
        f"Schema Version: {payload['schemaVersion']} | Generated: {payload['generatedAt']}",
        "",
        "## 1. GoWorld.Digital Design & Engineering Standards",
        "- **Dark-First Technical Studio Aesthetic:** Default canvas `#090a0d`, surface `#111318`, hairline borders `#262a34`, warm ink `#f4f1eb`, muted `#9ca3b3`, soft accent `#dce6fe`, strong focus/action `#93c5fd`.",
        "- **Accessibility Floor:** WCAG 2.2 AA (`>=4.5:1` body text, `>=3:1` large text & UI borders, `>=24x24px` touch targets, visible `:focus-visible` outlines, semantic landmarks).",
        "- **Motion Discipline:** Mandatory `prefers-reduced-motion: reduce` support on all Canvas/SVG/CSS motion, `requestAnimationFrame` teardown on unmount, and micro-interaction durations `<=200ms` (`150ms` default).",
        "- **Responsive Verification:** Zero horizontal overflow at `375px`, `768px`, and `1440px`.",
        "- **Anti-AI-Slop Rules:** No arbitrary Tailwind indigo (`#6366f1`), no decorative purple-to-blue hero gradients, no emoji feature icons, no invented telemetry or placeholder lorem ipsum.",
        "",
        "## 2. Explicit Licensing & Commons Clause Firewall",
        "- **CLEARED CODE ONLY:** Only resources with `commercialUse === 'cleared'` and `verified === true` emit code snippets below or through MCP `get_component_code`.",
        "- **COMMONS CLAUSE FIREWALL:** `react-bits`, `canvas-ui`, `solid-bits`, `vue-bits` (MIT + Commons Clause v1.0, David Haz) and `openshaders` (pre-launch placeholder) are strictly **LINK-ONLY**. Never copy, bundle, template, or port their components, sounds, or studio tools.",
        "- **DESIGN-PROMPTS SPLIT LICENSE:** Prompt specs & `DESIGN.md` prose are **CC0-1.0**; upstream `preview.*` screenshots/videos are **reference-only** and must be replaced with GWD-rendered captures for commercial packs.",
        "",
        "## 3. Design Systems & Token Specifications",
    ]

    for ds in payload["designSystems"]:
        lines.extend(
            [
                f"### {ds['name']} (`{ds['id']}`)",
                f"- Status: `{ds['status']}` | License: `{ds['license']}` | Source: `{ds['source']}`",
                f"- Description: {ds['description']}",
                f"- Fonts: {', '.join(ds['fontStack'])}",
                "```json",
                json.dumps(ds["tokens"], ensure_ascii=False, indent=2),
                "```",
                "",
            ]
        )

    lines.extend(["## 4. AI Design Recipes & Framework Implementation Guides"])
    for rec in payload["aiRecipes"]:
        lines.extend(
            [
                f"### {rec['title']} (`{rec['id']}`)",
                f"- Category: `{rec['category']}` | Frameworks: {', '.join(rec['frameworks'])} | License: `{rec['license']}`",
                f"- Summary: {rec['summary']}",
                "```text",
                rec["prompt"],
                "```",
                "",
            ]
        )

    lines.extend(["## 5. Cleared GWD Originals & Interactive Component Registry (Verified Code)"])
    for comp in authored_components:
        lines.extend(
            [
                f"### {comp['name']} (`{comp['id']}`)",
                f"- Slug: `{comp['slug']}` | Status: `{comp['status']}` | Category: `{comp['category']}` | Section: `{comp['section']}`",
                f"- License: `{comp['license']}` | Commercial Use: `{comp['commercialUse']}` | Frameworks: {', '.join(comp.get('frameworks', []))}",
                f"- Description: {comp.get('description', '')}",
                f"- Install: `{comp.get('install', {}).get('command', '')}`",
                f"- Imports: `{comp.get('install', {}).get('imports', '')}`",
            ]
        )
        props = comp.get("aiContext", {}).get("props", [])
        if props:
            lines.append("- Props:")
            for p in props:
                lines.append(
                    f"  - `{p.get('name')}` (`{p.get('type')}`, default `{p.get('default')}`): {p.get('description')}"
                )
        if comp.get("aiPrompt"):
            lines.extend(["- AI Prompt:", "```text", comp["aiPrompt"], "```"])

        # STRICT GATE: verified code ONLY when commercialUse == 'cleared'
        if comp.get("commercialUse") == "cleared":
            for variant in comp.get("codeVariants", []):
                if variant.get("verified"):
                    lines.extend(
                        [
                            f"- Verified Code (`{variant['filename']}`):",
                            f"```{variant['language']}",
                            variant["code"],
                            "```",
                        ]
                    )
        lines.append("")

    lines.extend(["## 6. Evaluated Pilots, Craft Rulebooks & Link-Only External Boundaries"])
    for ref in curated_refs:
        lines.extend(
            [
                f"### {ref['name']} (`{ref['id']}`)",
                f"- Status: `{ref['status']}` | Commercial Use: `{ref['commercialUse']}` | License: `{ref['license']}`",
                f"- Source: `{ref['source']}`" + (f" ({ref['sourceUrl']})" if ref.get("sourceUrl") else ""),
                f"- Summary: {ref.get('shortDescription', '')}",
            ]
        )
        if ref.get("commercialUse") == "restricted-no-redistribution":
            lines.append(
                "- **Restriction:** Zero code redistributed by GWD-Design (Commons Clause / pre-launch firewall)."
            )
        lines.append("")

    lines.extend(["## 7. Pinned CC0 Design-Prompts Spec Index (140 Entries)"])
    for dp in dp_refs:
        lines.append(
            f"- `{dp['id']}` (`{dp['slug']}`) — **{dp['name']}** | {dp['category']} | visual={dp.get('visualScore')} deslop={dp.get('deslopScore')} | `/data/components/{dp['id']}.md`"
        )
    lines.append("")

    return "\n".join(lines)


def sync_public_pilot_assets() -> int:
    """Copy GWD-authored HTML pilots and Apache-2.0 OpenDesign frames into web/public/repo-assets/."""
    pilot_files = [
        ("pilots/high-contrast-landing-page/index.html", "pilots/high-contrast-landing-page/index.html"),
        ("pilots/ai-system-configuration-console/index.html", "pilots/ai-system-configuration-console/index.html"),
        ("factory/example-industrial/index.html", "factory/example-industrial/index.html"),
    ]
    frames_dir = ROOT / "adapted" / "open-design" / "frames"
    if frames_dir.is_dir():
        for frame_path in sorted(frames_dir.glob("*.html")):
            rel = f"adapted/open-design/frames/{frame_path.name}"
            dst_rel = f"open-design/frames/{frame_path.name}"
            pilot_files.append((rel, dst_rel))
    copied = 0
    dest_root = WEB_PUBLIC / "repo-assets"
    for src_rel, dst_rel in pilot_files:
        src_path = ROOT / src_rel
        if src_path.is_file():
            dst_path = dest_root / dst_rel
            dst_path.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src_path, dst_path)
            copied += 1
    return copied


def main() -> None:
    parser = argparse.ArgumentParser(description="Build unified GWD-Design catalog and AI index.")
    parser.add_argument(
        "--public",
        action="store_true",
        help="Omit third-party reference-only previewMediaUrl fields from design-prompts entries for public studio hosting.",
    )
    args = parser.parse_args()
    public_mode = bool(args.public or os.environ.get("GWD_PUBLIC_BUILD") == "1")

    input_paths: list[Path] = []
    assets_path = REGISTRY_DIR / "assets.json"
    input_paths.append(assets_path)
    assets_data = read_json(assets_path)
    pilot_by_slug = {
        a["slug"]: a["id"]
        for a in assets_data.get("assets", [])
        if a.get("slug") and a.get("id")
    }

    authored_components = load_authored_components(input_paths)
    design_systems = load_design_systems(input_paths)
    ai_recipes = load_ai_recipes(input_paths)
    curated_refs = load_curated_references(input_paths)
    dp_refs = load_design_prompt_references(input_paths, pilot_by_slug, public_mode=public_mode)

    existing_ids = {r["id"] for r in [*authored_components, *curated_refs, *dp_refs]}
    existing_slugs = {r["slug"] for r in [*authored_components, *curated_refs, *dp_refs]}
    external_entries = load_external_index(input_paths, existing_ids, existing_slugs)

    resources = [*authored_components, *curated_refs, *external_entries, *dp_refs]

    # Verify strict uniqueness of id and slug
    seen_ids: set[str] = set()
    seen_slugs: set[str] = set()
    for res in resources:
        rid = res["id"]
        rslug = res["slug"]
        if not SAFE_ID_RE.match(rid):
            raise SystemExit(f"Unsafe resource id for filenames: {rid}")
        if rid in seen_ids:
            raise SystemExit(f"Duplicate resource id detected: {rid}")
        if rslug in seen_slugs:
            raise SystemExit(f"Duplicate resource slug detected: {rslug}")
        if res.get("status") not in VALID_STATUSES:
            raise SystemExit(f"Invalid status on {rid}: {res.get('status')}")
        if res.get("commercialUse") not in VALID_COMMERCIAL_USE:
            raise SystemExit(f"Invalid commercialUse on {rid}: {res.get('commercialUse')}")
        if res.get("commercialUse") == "restricted-no-redistribution" and res.get("codeVariants"):
            raise SystemExit(f"License firewall violation: {rid} has codeVariants")
        seen_ids.add(rid)
        seen_slugs.add(rslug)

    collections = build_collections(resources)
    generated_at = compute_deterministic_timestamp(input_paths)

    counts = {
        "totalResources": len(resources),
        "authoredComponents": len(authored_components),
        "curatedReferences": len(curated_refs),
        "designPrompts": len(dp_refs),
        "components": sum(
            1 for r in resources if r["section"] == "components" or "components" in r.get("sections", [])
        ),
        "backgrounds": sum(
            1 for r in resources if r["section"] == "backgrounds" or "backgrounds" in r.get("sections", [])
        ),
        "blocks": sum(
            1 for r in resources if r["section"] == "blocks" or "blocks" in r.get("sections", [])
        ),
        "originals": sum(
            1
            for r in resources
            if (r.get("source") == "gwd-original" or r.get("status") == "GWD_ORIGINAL")
            and r.get("status") != "REFERENCE"
            and r.get("commercialUse") != "restricted-no-redistribution"
        ),
        "livePreviews": sum(1 for r in resources if r.get("hasLivePreview")),
        "clearedCommercial": sum(1 for r in resources if r.get("commercialUse") == "cleared"),
        "restrictedReferences": sum(
            1 for r in resources if r.get("commercialUse") == "restricted-no-redistribution"
        ),
        "designSystems": len(design_systems),
        "aiRecipes": len(ai_recipes),
        "collections": len(collections),
    }

    payload: dict[str, Any] = {
        "schemaVersion": 1,
        "generatedAt": generated_at,
        "counts": counts,
        "resources": resources,
        "designSystems": design_systems,
        "aiRecipes": ai_recipes,
        "collections": collections,
    }

    # Clean stale per-component outputs before regenerating deterministically
    OUT_COMPONENTS_DIR.mkdir(parents=True, exist_ok=True)
    expected_files: set[str] = set()
    for res in resources:
        rid = res["id"]
        json_name = f"{rid}.json"
        md_name = f"{rid}.md"
        expected_files.add(json_name)
        expected_files.add(md_name)
        write_json_utf8(OUT_COMPONENTS_DIR / json_name, res)
        write_text_utf8(OUT_COMPONENTS_DIR / md_name, render_component_markdown(res))

    for existing in OUT_COMPONENTS_DIR.iterdir():
        if existing.is_file() and existing.name not in expected_files:
            existing.unlink()

    write_json_utf8(OUT_DATA_DIR / "catalog.json", payload)
    write_text_utf8(WEB_PUBLIC / "llms.txt", render_llms_txt(payload, authored_components, curated_refs))
    write_text_utf8(
        WEB_PUBLIC / "llms-full.txt",
        render_llms_full_txt(payload, authored_components, curated_refs, dp_refs),
    )
    copied_pilots = sync_public_pilot_assets()

    mode_label = "public" if public_mode else "local-full"
    print(
        f"Built GWD catalog ({mode_label}): {counts['totalResources']} resources "
        f"({counts['authoredComponents']} authored components, {counts['curatedReferences']} curated refs, "
        f"{counts['designPrompts']} design-prompts), {counts['designSystems']} design systems, "
        f"{counts['aiRecipes']} AI recipes, {counts['collections']} collections, {copied_pilots} static pilots."
    )


if __name__ == "__main__":
    main()
