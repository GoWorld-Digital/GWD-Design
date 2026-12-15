# Third-Party Notices & Licensing Boundaries

GWD-Design enforces strict separation between GoWorld.Digital original code (`Apache-2.0 WITH Commons-Clause-1.0`) and external specifications, rulebooks, or link-only references.

---

## 1. Included Pinned Submodule: `sources/design-prompts`
- **Source:** `https://github.com/sergiomonteiro-atlas/design-prompts` (pinned at `6c60906945208df5aa2187f19f8ddfe9b2948aa0`)
- **Prompt Specs & `DESIGN.md` Prose:** Dedicated under **CC0 1.0 Universal** (`LICENSE-DATA`).
- **Upstream Scripts & Repository Structure:** Licensed under **MIT** (`LICENSE`).
- **Preview Media (`prompts/**/preview.*`, 152 files):** **Reference-only** (`previewRights: "reference only; redistribution not cleared"`). Excluded from public deployment builds (`--public` / `studio.goworld.digital`) and commercial distribution packs.

## 2. Adapted Design System, Device Frames & Audited Guidance (`open-design`)
- **Source:** `https://github.com/sergiomonteiro-atlas/open-design`
- **Included Items:**
  - All 5 self-contained HTML/CSS device frames (`adapted/open-design/frames/*.html`: `android-pixel.html`, `browser-chrome.html`, `ipad-pro.html`, `iphone-15-pro.html`, `macbook.html`) — **Apache-2.0**
  - All 11 `craft/*.md` UI engineering rulebooks (`catalog/external-index/open-design-craft.json`) — **Apache-2.0** (adapted from MIT `referodesign/refero_skill`)
  - 45 individually audited **MIT / Apache-2.0** `plugins/_official/atoms/` & `skills/` metadata records (`catalog/external-index/open-design-audited.json`)
  - 2 generic starter token systems (`open-design-neutral-modern`, `open-design-warm-editorial`) — **Apache-2.0**
- **Excluded:** Restricted third-party media/templates inside `open-design` (`CC-BY-4.0`, `LGPL-2.1` `7zip`, `© HeyGen`, `license: null` community plugins, `web-clone`, and trademarked brand kits) remain excluded.

## 3. Link-Only External References (No Code Redistributed)
The following repositories are indexed strictly as `REFERENCE · Link-Only` metadata pointers (all **698** individual component entries in `catalog/external-index/external-link-only.json` plus repository-level entries) with `codeVariants: []` and zero mirrored/ported source code:
- `sergiomonteiro-atlas/react-bits` (223 components) — **MIT + Commons Clause v1.0** (David Haz)
- `sergiomonteiro-atlas/canvas-ui` (40 components) — **MIT + Commons Clause v1.0** (David Haz)
- `sergiomonteiro-atlas/solid-bits` (217 components) — **MIT + Commons Clause v1.0** (David Haz)
- `sergiomonteiro-atlas/vue-bits` (218 components) — **MIT + Commons Clause v1.0** (David Haz)
- `sergiomonteiro-atlas/openshaders` (0 shaders at audit) — **MIT** platform shell; per-shader creator licensing pending

## 4. Runtime & Build Dependencies
- **Frontend (`web/`):** React (`MIT`), React DOM (`MIT`), React Router (`MIT`), Lucide React (`ISC`), Tailwind CSS (`MIT`), Vite (`MIT`).
- **MCP Server (`mcp/`):** `@modelcontextprotocol/sdk` (`MIT`), `zod` (`MIT`).
