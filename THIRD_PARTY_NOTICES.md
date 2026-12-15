# Third-Party Notices & Licensing Boundaries

GWD-Design enforces strict separation between GoWorld.Digital original code (`Apache-2.0 WITH Commons-Clause-1.0`) and external specifications, rulebooks, or link-only references.

---

## 1. Included Pinned Submodule: `sources/design-prompts`
- **Source:** `https://github.com/sergiomonteiro-atlas/design-prompts` (pinned at `6c60906945208df5aa2187f19f8ddfe9b2948aa0`)
- **Prompt Specs & `DESIGN.md` Prose:** Dedicated under **CC0 1.0 Universal** (`LICENSE-DATA`).
- **Upstream Scripts & Repository Structure:** Licensed under **MIT** (`LICENSE`).
- **Preview Media (`prompts/**/preview.*`, 152 files):** **Reference-only** (`previewRights: "reference only; redistribution not cleared"`). Excluded from public deployment builds (`--public` / `studio.goworld.digital`) and commercial distribution packs.

## 2. Adapted Design System & Craft Guidance (`open-design`)
- **Source:** `https://github.com/sergiomonteiro-atlas/open-design`
- **Included Items:** 6 craft rulebooks (`catalog/references/craft-*.json`) and 2 generic starter token systems (`open-design-neutral-modern`, `open-design-warm-editorial`).
- **License:** **Apache License 2.0** (retained with upstream attribution). Restricted third-party media/templates inside `open-design` (`CC-BY-4.0`, `LGPL-2.1`, trademarked brand guides, CDN images) are excluded.

## 3. Link-Only External References (No Code Redistributed)
The following repositories are indexed strictly as `REFERENCE · Link-Only` metadata pointers with `codeVariants: []` and zero mirrored/ported source code:
- `sergiomonteiro-atlas/react-bits` — **MIT + Commons Clause v1.0** (David Haz)
- `sergiomonteiro-atlas/canvas-ui` — **MIT + Commons Clause v1.0** (David Haz)
- `sergiomonteiro-atlas/solid-bits` — **MIT + Commons Clause v1.0** (David Haz)
- `sergiomonteiro-atlas/vue-bits` — **MIT + Commons Clause v1.0** (David Haz)
- `sergiomonteiro-atlas/openshaders` — **MIT** platform shell; per-shader creator licensing pending (0 shaders at audit)

## 4. Runtime & Build Dependencies
- **Frontend (`web/`):** React (`MIT`), React DOM (`MIT`), React Router (`MIT`), Lucide React (`ISC`), Tailwind CSS (`MIT`), Vite (`MIT`).
- **MCP Server (`mcp/`):** `@modelcontextprotocol/sdk` (`MIT`), `zod` (`MIT`).
