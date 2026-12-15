"""Sync legally cleared external metadata & Apache-2.0 OpenDesign assets via GitHub API.

Usage:
  $env:GH_TOKEN = (gh auth token --user sergiomonteiro-atlas)
  python scripts/sync_external_metadata.py

Produces deterministic local snapshots under:
  - adapted/open-design/frames/*.html (Apache-2.0 HTML device frames)
  - catalog/external-index/open-design-craft.json (11 Apache-2.0 craft rulebooks)
  - catalog/external-index/open-design-audited.json (MIT/Apache-2.0 atoms & skills)
  - catalog/external-index/external-link-only.json (698 link-only metadata pointers; ZERO code)
"""

from __future__ import annotations

import base64
import json
import os
import re
import subprocess
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
ADAPTED_FRAMES_DIR = ROOT / "adapted" / "open-design" / "frames"
EXTERNAL_INDEX_DIR = ROOT / "catalog" / "external-index"


def gh_api_json(endpoint: str) -> Any:
    env = os.environ.copy()
    proc = subprocess.run(
        ["gh", "api", endpoint],
        capture_output=True,
        text=True,
        encoding="utf-8",
        env=env,
        check=True,
    )
    return json.loads(proc.stdout)


def gh_file_text(repo: str, path: str) -> str:
    data = gh_api_json(f"repos/{repo}/contents/{path}")
    if isinstance(data, dict) and data.get("content"):
        return base64.b64decode(data["content"]).decode("utf-8")
    # Fallback for large blobs (>1MB) using git blob API
    if isinstance(data, dict) and data.get("sha"):
        blob = gh_api_json(f"repos/{repo}/git/blobs/{data['sha']}")
        return base64.b64decode(blob["content"]).decode("utf-8")
    raise RuntimeError(f"Could not read {repo}:{path}")


def write_text_utf8(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.replace("\r\n", "\n"), encoding="utf-8", newline="\n")


def write_json_utf8(path: Path, obj: Any) -> None:
    write_text_utf8(path, json.dumps(obj, ensure_ascii=False, indent=2) + "\n")


def to_kebab(name: str) -> str:
    s1 = re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", name)
    s2 = re.sub(r"[^a-zA-Z0-9]+", "-", s1).strip("-").lower()
    return s2


def humanize_pascal(name: str) -> str:
    return re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", name).strip()


def map_bits_category(raw_cat: str) -> tuple[str, str, list[str]]:
    c = raw_cat.lower()
    if "text" in c:
        return ("components", "Text Animations", ["components"])
    if "background" in c:
        return ("backgrounds", "Backgrounds", ["backgrounds", "components"])
    if "micro" in c:
        return ("components", "Micro Interactions", ["components"])
    if "anim" in c:
        return ("components", "Animations", ["components"])
    return ("components", "UI Components", ["components"])


def sync_open_design() -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    repo = "sergiomonteiro-atlas/open-design"
    tree = gh_api_json(f"repos/{repo}/git/trees/main?recursive=1")["tree"]
    paths = [item["path"] for item in tree if item["type"] == "blob"]

    # 1. All 5 Apache-2.0 HTML device frames
    frame_paths = sorted(p for p in paths if p.startswith("assets/frames/") and p.endswith(".html"))
    frames_meta: list[dict[str, Any]] = []
    for fp in frame_paths:
        fname = Path(fp).name
        slug = Path(fp).stem
        html_text = gh_file_text(repo, fp)
        write_text_utf8(ADAPTED_FRAMES_DIR / fname, html_text)
        frames_meta.append(
            {
                "id": f"od-frame-{slug}",
                "slug": f"od-frame-{slug}",
                "aliases": [f"open-design/frames/{slug}"],
                "name": f"OpenDesign Frame — {slug.replace('-', ' ').title()}",
                "shortDescription": f"Self-contained Apache-2.0 HTML/CSS device frame mockup ({fname}) adapted from OpenDesign.",
                "description": f"Clean Apache-2.0 HTML/CSS device chrome ({fname}) adapted from sergiomonteiro-atlas/open-design for responsive presentation previews with zero external assets.",
                "section": "components",
                "sections": ["components"],
                "category": "Layouts",
                "frameworks": ["html", "css"],
                "source": "open-design",
                "sourceUrl": f"https://github.com/{repo}/blob/main/{fp}",
                "license": "Apache-2.0",
                "licenseStatus": "Adapted under Apache-2.0 from sergiomonteiro-atlas/open-design; upstream attribution preserved.",
                "commercialUse": "attribution-required",
                "status": "ADAPTED",
                "previewType": "iframe-pilot",
                "pilotUrl": f"/repo-assets/open-design/frames/{fname}",
                "hasLivePreview": True,
                "featured": False,
                "isNew": False,
                "popularScore": 74,
                "dependencies": [],
                "tags": ["open-design", "apache-2.0", "device-frame", "mockup", "html"],
                "install": {
                    "command": f"# Adapted locally at adapted/open-design/frames/{fname}",
                    "imports": f"<!-- Embed /repo-assets/open-design/frames/{fname} or copy HTML frame -->",
                    "configuration": "Retain Apache-2.0 attribution notice in NOTICE / THIRD_PARTY_NOTICES.md.",
                    "usage": f'<iframe src="/repo-assets/open-design/frames/{fname}" sandbox="allow-scripts" title="{slug} frame" />',
                    "requirements": ["Apache-2.0 attribution notice"],
                },
                "controls": [],
                "codeVariants": [],
                "aiPrompt": f"Use the Apache-2.0 {fname} HTML/CSS device frame structure to wrap responsive product previews cleanly without raster mockup bloat.",
                "aiContext": {
                    "id": f"od-frame-{slug}",
                    "name": f"OpenDesign Frame — {slug.replace('-', ' ').title()}",
                    "description": f"Apache-2.0 HTML/CSS device frame ({fname}).",
                    "source": "open-design",
                    "license": "Apache-2.0",
                    "frameworks": ["html", "css"],
                    "dependencies": [],
                    "props": [],
                    "usage": f"Render inside sandboxed iframe at /repo-assets/open-design/frames/{fname}.",
                    "limitations": ["Retain Apache-2.0 notice on redistribution."],
                    "accessibility": {
                        "reviewed": False,
                        "reducedMotionSupported": True,
                        "keyboardNavigable": True,
                        "notes": "Static HTML/CSS device frame wrapper.",
                    },
                    "responsiveBehaviour": "Centered CSS device frame scaling cleanly across viewports.",
                    "relatedIds": ["gwd-bento-frame", "craft-state-coverage"],
                },
                "documentationMarkdown": f"# OpenDesign Frame — {slug.replace('-', ' ').title()}\n\nAdapted under **Apache-2.0** from `{repo}` (`{fp}`).",
                "relatedIds": ["gwd-bento-frame", "craft-state-coverage"],
            }
        )

    # 2. All 11 Apache-2.0 craft/*.md rulebooks
    craft_paths = sorted(
        p
        for p in paths
        if p.startswith("craft/")
        and p.endswith(".md")
        and Path(p).name not in {"README.md", "FUTURE_SECTIONS.md"}
    )
    craft_entries: list[dict[str, Any]] = []
    for cp in craft_paths:
        slug = Path(cp).stem
        md_text = gh_file_text(repo, cp)
        title_match = re.search(r"^#\s+(.+)$", md_text, re.MULTILINE)
        title = title_match.group(1).strip() if title_match else slug.replace("-", " ").title()
        excerpt = re.sub(r"\s+", " ", md_text[:1500]).strip()
        craft_entries.append(
            {
                "id": f"craft-{slug}",
                "slug": f"craft-{slug}",
                "aliases": [f"open-design/craft/{slug}"],
                "name": f"Craft Rulebook — {title}",
                "shortDescription": f"Apache-2.0 UI engineering craft standard ({slug}) adapted from OpenDesign / Refero.",
                "description": f"Brand-agnostic UI engineering craft rulebook ({cp}) adapted under Apache-2.0 from sergiomonteiro-atlas/open-design.",
                "section": "ai-design",
                "sections": ["ai-design", "design-systems"],
                "category": "Craft Rules",
                "frameworks": ["react", "html", "css", "tailwind"],
                "source": "open-design",
                "sourceUrl": f"https://github.com/{repo}/blob/main/{cp}",
                "license": "Apache-2.0 (adapted from MIT refero_skill)",
                "licenseStatus": "Adapted under Apache-2.0 from sergiomonteiro-atlas/open-design; Refero & OpenDesign notices preserved.",
                "commercialUse": "attribution-required",
                "status": "ADAPTED",
                "previewType": "reference-media",
                "hasLivePreview": False,
                "featured": False,
                "isNew": False,
                "popularScore": 80,
                "dependencies": [],
                "tags": ["craft", "open-design", "apache-2.0", "guidelines", slug],
                "install": {
                    "command": f"# Consult craft rulebook in catalog/external-index/open-design-craft.json ({cp})",
                    "imports": "// Governance & prompt rulebook (no runtime package)",
                    "configuration": "Apply rules during component design, state coverage, and WCAG audits.",
                    "usage": "// Inject aiPrompt into coding agent system or task instructions.",
                    "requirements": ["Retain Apache-2.0 / Refero MIT attribution"],
                },
                "controls": [],
                "codeVariants": [],
                "aiPrompt": f"Apply the {title} craft rulebook ({cp}):\n\n{excerpt}",
                "aiContext": {
                    "id": f"craft-{slug}",
                    "name": f"Craft Rulebook — {title}",
                    "description": f"UI craft rulebook from OpenDesign ({cp}).",
                    "source": "open-design",
                    "license": "Apache-2.0 (adapted from MIT refero_skill)",
                    "frameworks": ["react", "html", "css", "tailwind"],
                    "dependencies": [],
                    "props": [],
                    "usage": "Inject into AI Design agents and design review checklists.",
                    "limitations": ["Guidance document only; not a runtime UI component."],
                    "accessibility": {
                        "reviewed": True,
                        "reducedMotionSupported": True,
                        "keyboardNavigable": True,
                        "notes": "Craft guidance enforces WCAG 2.2 AA and reduced motion.",
                    },
                    "responsiveBehaviour": "Guides 375px / 768px / 1440px craft checks.",
                    "relatedIds": ["gwd-core-dark", "craft-anti-ai-slop"],
                },
                "documentationMarkdown": md_text[:5000],
                "relatedIds": ["gwd-core-dark"],
            }
        )

    # 3. Audited MIT / Apache-2.0 official atoms & skills (exclude web-clone, CC-BY, LGPL, null)
    atom_manifests = sorted(
        p for p in paths if p.startswith("plugins/_official/atoms/") and p.endswith("/open-design.json")
    )
    audited_entries: list[dict[str, Any]] = []
    for mp in atom_manifests:
        raw = json.loads(gh_file_text(repo, mp))
        lic = str(raw.get("license") or "").strip()
        if lic not in {"MIT", "Apache-2.0"}:
            continue
        atom_slug = Path(mp).parent.name
        title = raw.get("displayName") or raw.get("name") or atom_slug.replace("-", " ").title()
        desc = raw.get("description") or f"Audited {lic} OpenDesign atom ({atom_slug})."
        audited_entries.append(
            {
                "id": f"od-atom-{atom_slug}",
                "slug": f"od-atom-{atom_slug}",
                "aliases": [f"open-design/atoms/{atom_slug}"],
                "name": f"OpenDesign Atom — {title}",
                "shortDescription": desc[:185],
                "description": desc,
                "section": "ai-design",
                "sections": ["ai-design", "components"],
                "category": "UI Components",
                "frameworks": ["react", "typescript"],
                "source": "open-design",
                "sourceUrl": f"https://github.com/{repo}/tree/main/plugins/_official/atoms/{atom_slug}",
                "license": lic,
                "licenseStatus": f"Individually audited {lic} atom from sergiomonteiro-atlas/open-design; attribution preserved.",
                "commercialUse": "attribution-required",
                "status": "EVALUATED",
                "previewType": "reference-media",
                "hasLivePreview": False,
                "featured": False,
                "isNew": False,
                "popularScore": 70,
                "dependencies": [],
                "tags": ["open-design", "atom", lic.lower(), *(raw.get("tags") or [])[:5]],
                "install": {
                    "command": f"# Inspect upstream MIT/Apache-2.0 atom at {repo}: plugins/_official/atoms/{atom_slug}",
                    "imports": f"// Audited {lic} OpenDesign atom",
                    "configuration": f"Retain {lic} attribution notice when integrating.",
                    "usage": "// Use specification and craft pattern in GWD workflows.",
                    "requirements": [f"Retain {lic} notice"],
                },
                "controls": [],
                "codeVariants": [],
                "aiPrompt": f"Implement or integrate the {title} pattern ({lic}): {desc}",
                "aiContext": {
                    "id": f"od-atom-{atom_slug}",
                    "name": f"OpenDesign Atom — {title}",
                    "description": desc,
                    "source": "open-design",
                    "license": lic,
                    "frameworks": ["react", "typescript"],
                    "dependencies": [],
                    "props": [],
                    "usage": "Audited OpenDesign atom specification.",
                    "limitations": ["Metadata & workflow specification; inspect upstream folder for full bundle."],
                    "accessibility": {
                        "reviewed": False,
                        "reducedMotionSupported": True,
                        "keyboardNavigable": True,
                        "notes": "Verify WCAG 2.2 AA on integration.",
                    },
                    "responsiveBehaviour": "Adapt to GWD responsive breakpoints.",
                    "relatedIds": ["craft-anti-ai-slop"],
                },
                "documentationMarkdown": f"# {title}\n\n- **Source:** `{repo}` (`plugins/_official/atoms/{atom_slug}`)\n- **License:** `{lic}`\n\n{desc}",
                "relatedIds": ["craft-anti-ai-slop"],
            }
        )

    # Audited skills with explicit LICENSE / LICENSE.md (MIT or Apache-2.0), excluding web-clone
    skill_license_paths = sorted(
        p
        for p in paths
        if p.startswith("skills/")
        and Path(p).name in {"LICENSE", "LICENSE.md", "LICENSE.txt"}
        and "/web-clone/" not in p
    )
    seen_skills: set[str] = set()
    for lp in skill_license_paths:
        parts = lp.split("/")
        if len(parts) < 3:
            continue
        skill_slug = parts[1]
        if skill_slug in seen_skills or skill_slug == "web-clone":
            continue
        seen_skills.add(skill_slug)
        lic_text = gh_file_text(repo, lp)
        if "Apache License" in lic_text or "Apache-2.0" in lic_text:
            lic = "Apache-2.0"
        elif "MIT License" in lic_text or "Permission is hereby granted, free of charge" in lic_text:
            lic = "MIT"
        else:
            continue
        skill_md_path = f"skills/{skill_slug}/SKILL.md"
        if skill_md_path not in paths:
            continue
        skill_md = gh_file_text(repo, skill_md_path)
        title = skill_slug.replace("-", " ").title()
        desc = f"Audited {lic} AI design/engineering skill ({skill_slug}) from OpenDesign."
        audited_entries.append(
            {
                "id": f"od-skill-{skill_slug}",
                "slug": f"od-skill-{skill_slug}",
                "aliases": [f"open-design/skills/{skill_slug}"],
                "name": f"OpenDesign Skill — {title}",
                "shortDescription": desc,
                "description": desc,
                "section": "ai-design",
                "sections": ["ai-design"],
                "category": "Agent Skills",
                "frameworks": ["react", "html", "css", "tailwind"],
                "source": "open-design",
                "sourceUrl": f"https://github.com/{repo}/tree/main/skills/{skill_slug}",
                "license": lic,
                "licenseStatus": f"Individually audited {lic} skill from sergiomonteiro-atlas/open-design; notice preserved.",
                "commercialUse": "attribution-required",
                "status": "EVALUATED",
                "previewType": "reference-media",
                "hasLivePreview": False,
                "featured": False,
                "isNew": False,
                "popularScore": 72,
                "dependencies": [],
                "tags": ["open-design", "skill", lic.lower(), skill_slug],
                "install": {
                    "command": f"# Inspect audited {lic} skill at {repo}: skills/{skill_slug}",
                    "imports": "// Agent skill specification (no runtime package)",
                    "configuration": f"Preserve {lic} license notice.",
                    "usage": "// Apply skill workflow in AI Design Studio.",
                    "requirements": [f"Retain {lic} notice"],
                },
                "controls": [],
                "codeVariants": [],
                "aiPrompt": skill_md[:3500],
                "aiContext": {
                    "id": f"od-skill-{skill_slug}",
                    "name": f"OpenDesign Skill — {title}",
                    "description": desc,
                    "source": "open-design",
                    "license": lic,
                    "frameworks": ["react", "html", "css", "tailwind"],
                    "dependencies": [],
                    "props": [],
                    "usage": "AI agent engineering skill.",
                    "limitations": ["Skill specification only."],
                    "accessibility": {
                        "reviewed": False,
                        "reducedMotionSupported": True,
                        "keyboardNavigable": True,
                        "notes": "Apply GWD WCAG 2.2 AA gates.",
                    },
                    "responsiveBehaviour": "Enforce 375px / 768px / 1440px checks.",
                    "relatedIds": ["craft-anti-ai-slop"],
                },
                "documentationMarkdown": skill_md[:4500],
                "relatedIds": ["craft-anti-ai-slop"],
            }
        )

    return ([*frames_meta, *craft_entries], audited_entries)


def make_link_only_entry(
    *,
    rid: str,
    slug: str,
    name: str,
    description: str,
    section: str,
    sections: list[str],
    category: str,
    frameworks: list[str],
    source: str,
    source_url: str,
    deps: list[str],
    install_cmd: str,
    tags: list[str],
    popular_score: int,
) -> dict[str, Any]:
    return {
        "id": rid,
        "slug": slug,
        "aliases": [],
        "name": name,
        "shortDescription": description[:185] if len(description) > 185 else description,
        "description": description,
        "section": section,
        "sections": sections,
        "category": category,
        "frameworks": frameworks,
        "source": source,
        "sourceUrl": source_url,
        "license": "MIT + Commons Clause v1.0",
        "licenseStatus": (
            f"External Link-Only metadata pointer to {source}. "
            "Commons Clause v1.0 prohibits selling, sublicensing, or redistributing components; zero code stored or served by GWD-Design."
        ),
        "commercialUse": "restricted-no-redistribution",
        "status": "REFERENCE",
        "previewType": "reference-media",
        "hasLivePreview": False,
        "featured": False,
        "isNew": False,
        "popularScore": popular_score,
        "dependencies": deps,
        "tags": tags,
        "install": {
            "command": install_cmd,
            "imports": f"// Install directly from upstream {source} into your end application.",
            "configuration": "Review upstream MIT + Commons Clause v1.0 license terms before integrating into commercial apps.",
            "usage": f"// View live demo and docs upstream: {source_url}",
            "requirements": [
                "End-application integration only; do NOT redistribute as a UI kit or template pack"
            ],
        },
        "controls": [],
        "codeVariants": [],
        "aiPrompt": (
            f"External Link-Only Reference ({source}): {name} — {description}\n"
            f"Install directly via `{install_cmd}` or inspect {source_url} for end-application use, "
            "or author an original GoWorld.Digital implementation cleanly under GWD standards."
        ),
        "aiContext": {
            "id": rid,
            "name": name,
            "description": description,
            "source": source,
            "license": "MIT + Commons Clause v1.0",
            "frameworks": frameworks,
            "dependencies": deps,
            "props": [],
            "usage": f"Link-only catalog pointer. Install upstream via `{install_cmd}`.",
            "limitations": [
                "Commons Clause v1.0 prohibits redistributing component source code via GWD-Design",
                "Zero runtime codeVariants or preview media hosted here",
            ],
            "accessibility": {
                "reviewed": False,
                "reducedMotionSupported": False,
                "keyboardNavigable": False,
                "notes": "Verify upstream accessibility and reduced-motion behavior in your target app.",
            },
            "responsiveBehaviour": "Refer to upstream documentation.",
            "relatedIds": ["gwd-ascii-stream", "gwd-split-text"],
        },
        "documentationMarkdown": (
            f"# {name}\n\n"
            f"- **Upstream Source:** `{source}` ({source_url})\n"
            f"- **License:** `MIT + Commons Clause v1.0` (`restricted-no-redistribution`)\n"
            f"- **Official Install:** `{install_cmd}`\n\n"
            f"{description}"
        ),
        "relatedIds": ["gwd-ascii-stream", "gwd-split-text"],
    }


def sync_react_bits() -> list[dict[str, Any]]:
    repo = "sergiomonteiro-atlas/react-bits"
    tree = gh_api_json(f"repos/{repo}/git/trees/main?recursive=1")["tree"]
    cat_by_comp: dict[str, str] = {}
    for item in tree:
        m = re.match(r"^src/content/([^/]+)/([^/]+)/", item["path"])
        if m:
            cat_by_comp[m.group(2)] = m.group(1)

    registry = json.loads(gh_file_text(repo, "public/r/registry.json"))
    by_title: dict[str, dict[str, Any]] = {}
    for item in registry.get("items", []):
        name = item.get("name", "")
        if not any(name.endswith(sfx) for sfx in ("-JS-CSS", "-JS-TW", "-TS-CSS", "-TS-TW")):
            continue
        title = item.get("title") or name.split("-")[0]
        if title not in by_title or name.endswith("-TS-TW"):
            by_title[title] = item

    entries: list[dict[str, Any]] = []
    for title in sorted(by_title):
        item = by_title[title]
        raw_cat = cat_by_comp.get(title, "Components")
        section, mapped_cat, sections = map_bits_category(raw_cat)
        kebab = to_kebab(title)
        deps = [str(d).split("@^")[0].split("@~")[0] for d in item.get("dependencies", [])]
        entries.append(
            make_link_only_entry(
                rid=f"rb-{kebab}",
                slug=f"rb-{kebab}",
                name=f"{humanize_pascal(title)} (React Bits)",
                description=item.get("description") or f"Animated React component from React Bits ({raw_cat}).",
                section=section,
                sections=sections,
                category=mapped_cat,
                frameworks=["react", "typescript", "tailwind"],
                source="react-bits",
                source_url=f"https://reactbits.dev/{to_kebab(raw_cat)}/{kebab}",
                deps=deps,
                install_cmd=f"npx shadcn@latest add @react-bits/{title}-TS-TW",
                tags=["react-bits", "link-only", "commons-clause", to_kebab(raw_cat)],
                popular_score=78,
            )
        )
    return entries


def sync_solid_or_vue_bits(repo: str, source_id: str, prefix: str, framework: str, base_url: str, cli_cmd: str) -> list[dict[str, Any]]:
    tree = gh_api_json(f"repos/{repo}/git/trees/main?recursive=1")["tree"]
    cat_by_comp: dict[str, str] = {}
    for item in tree:
        m = re.match(r"^src/content/([^/]+)/([^/]+)/", item["path"])
        if m:
            cat_by_comp[m.group(2)] = m.group(1)

    registry = json.loads(gh_file_text(repo, "public/r/registry.json"))
    entries: list[dict[str, Any]] = []
    seen: set[str] = set()
    for item in sorted(registry.get("items", []), key=lambda x: x.get("title") or x.get("name", "")):
        title = item.get("title") or item.get("name", "")
        if not title or title in seen:
            continue
        seen.add(title)
        raw_cat = cat_by_comp.get(title, "Components")
        section, mapped_cat, sections = map_bits_category(raw_cat)
        kebab = to_kebab(title)
        deps = [str(d).split("@^")[0].split("@~")[0] for d in item.get("dependencies", [])]
        entries.append(
            make_link_only_entry(
                rid=f"{prefix}-{kebab}",
                slug=f"{prefix}-{kebab}",
                name=f"{humanize_pascal(title)} ({source_id.replace('-', ' ').title()})",
                description=item.get("description") or f"Animated {framework} component from {source_id}.",
                section=section,
                sections=sections,
                category=mapped_cat,
                frameworks=[framework, "typescript", "tailwind"],
                source=source_id,
                source_url=f"{base_url}/{to_kebab(raw_cat)}/{kebab}",
                deps=deps,
                install_cmd=cli_cmd.format(name=title),
                tags=[source_id, framework, "link-only", "commons-clause", to_kebab(raw_cat)],
                popular_score=72,
            )
        )
    return entries


def sync_canvas_ui() -> list[dict[str, Any]]:
    repo = "sergiomonteiro-atlas/canvas-ui"
    src_ts = gh_file_text(repo, "src/data/components.ts")
    block_pattern = re.compile(
        r'\{\s*href:\s*"(?P<href>[^"]+)",\s*name:\s*"(?P<name>[^"]+)",\s*description:\s*"(?P<desc>[^"]+)",[^}]*?support:\s*"(?P<support>[^"]+)"',
        re.DOTALL,
    )
    entries: list[dict[str, Any]] = []
    seen: set[str] = set()
    for m in block_pattern.finditer(src_ts):
        href = m.group("href")
        name = m.group("name")
        desc = re.sub(r"\s+", " ", m.group("desc")).strip()
        support = m.group("support")
        slug = href.rstrip("/").split("/")[-1]
        if slug in seen:
            continue
        seen.add(slug)
        entries.append(
            make_link_only_entry(
                rid=f"cui-{slug}",
                slug=f"cui-{slug}",
                name=f"{name} (Canvas UI)",
                description=f"{desc} [WebGL2 + WebGPU · {support}]",
                section="backgrounds",
                sections=["backgrounds", "components"],
                category="3D and Canvas" if "object" in slug else "Visual Effects",
                frameworks=["react", "vue", "solid", "svelte", "typescript"],
                source="canvas-ui",
                source_url=f"https://canvasui.dev{href}",
                deps=["three"] if "object" in slug else [],
                install_cmd=f"npx shadcn@latest add @canvas-ui/{slug}-react",
                tags=["canvas-ui", "webgl2", "webgpu", "link-only", "commons-clause", support],
                popular_score=79,
            )
        )
    return entries


def main() -> None:
    craft_and_frames, audited_od = sync_open_design()
    write_json_utf8(EXTERNAL_INDEX_DIR / "open-design-craft.json", craft_and_frames)
    write_json_utf8(EXTERNAL_INDEX_DIR / "open-design-audited.json", audited_od)

    rb = sync_react_bits()
    cui = sync_canvas_ui()
    sb = sync_solid_or_vue_bits(
        "sergiomonteiro-atlas/solid-bits",
        "solid-bits",
        "sb",
        "solid",
        "https://solid-bits.dev",
        "npx jsrepo add https://solid-bits.dev/r/{name}.json",
    )
    vb = sync_solid_or_vue_bits(
        "sergiomonteiro-atlas/vue-bits",
        "vue-bits",
        "vb",
        "vue",
        "https://vue-bits.dev",
        "npx shadcn@latest add https://vue-bits.dev/r/{name}.json",
    )
    all_link_only = [*rb, *cui, *sb, *vb]
    write_json_utf8(EXTERNAL_INDEX_DIR / "external-link-only.json", all_link_only)

    print(
        f"Synced external metadata: open-design frames+craft={len(craft_and_frames)}, "
        f"open-design audited atoms/skills={len(audited_od)}, "
        f"react-bits={len(rb)}, canvas-ui={len(cui)}, solid-bits={len(sb)}, vue-bits={len(vb)} "
        f"(total link-only={len(all_link_only)})."
    )


if __name__ == "__main__":
    main()
