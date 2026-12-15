# GWD DESIGN — Design & Creative Engineering Platform

**Discover. Design. Build.**  
Private production platform of GoWorld.Digital. Combines a React + TypeScript visual laboratory (`web/`), a unified schema & component catalog (`catalog/`), deterministic AI/LLM endpoints (`/llms.txt`, `/llms-full.txt`, `/data/catalog.json`), a license-gated MCP server (`mcp/`), and the preserved root static reference gallery. Available to other AtlasHub projects through scoped requests. No separate venture, no duplicate runtime.

---

## Visual Platform (`web/`) Overview

Built with **React 19, TypeScript, Vite, and Tailwind CSS** under GoWorld.Digital's dark-first technical studio design system (`gwd-core-dark`):

- **7 Primary Navigation Sections:**
  1. **`/` — Discover:** Instant search, live catalog metrics (`199` resources, `33` live playgrounds, `10` design systems, `10` AI recipes), 12 core category filters, featured components/effects, curated collections, and design inspiration.
  2. **`/components` — Components Directory:** Filterable directory across all 12 UI & animation categories plus reference domains, framework, status, commercial license clearance, and live-interactive toggles.
  3. **`/backgrounds` — Backgrounds & Effects Lab:** Canvas 2D, shader/motion stages, generative ASCII/neural fields, particle systems, and interactive coordinate grids.
  4. **`/blocks` — Composable Page Blocks:** Hero sections, feature bento grids, pricing matrices, telemetry dashboards, navbars, footers, showcases, testimonials, and sandboxed HTML pilots.
  5. **`/design-systems` — Design Systems & Tokens:** 10 structured token systems spanning 9 domains (colors, typography, spacing, radii, shadows, borders, motion, breakpoints, accessibility) with click-to-copy swatches and CSS/Tailwind/JSON export.
  6. **`/ai-design` — AI Design Studio:** Direct links to `/llms.txt`, `/llms-full.txt`, and `/data/catalog.json`, 8-tool MCP server guide, 10 AI implementation recipes, and a live Component AI Context Previewer.
  7. **`/originals` — GWD Originals:** Clean-room GoWorld.Digital IP showcase (`30` live original components & blocks) strictly excluding external Commons Clause references.
- **Interactive Component Detail & Playground (`/components/:id` & `/catalog/:id`):**
  - Supports `id`, `slug`, and alias resolution (e.g. `/components/split-text` → `gwd-split-text`).
  - Dynamic live props (`range`, `select`, `color`, `boolean`, `text`), `Reset`, `Desktop (1440px)` / `Tablet (768px)` / `Mobile (375px)` viewport switcher, Dark/Light/Grid preview stages, Reduced Motion simulator, FPS monitor + Pause, Fullscreen modal, ErrorBoundary isolation, and 5 inspector tabs (`Code`, `Installation`, `AI Instructions`, `AI Context (JSON)`, `Documentation`) with verified-only copy/download actions.
- **6 Flagship GWD Originals (`status: GWD_ORIGINAL`):**
  - `gwd-ascii-stream` — Procedural Canvas 2D ASCII glyph flow field with pointer ripple turbulence
  - `gwd-neural-field` — Interactive synaptic node graph with traveling signal pulses
  - `gwd-portal` — Geometric concentric depth portal with pointer parallax and dive toggle
  - `gwd-particle-field` — Constellation & flow-field particle canvas (repel / attract / orbit)
  - `gwd-gradient-motion` — Multi-stop animated aurora & mesh stage with noise grain
  - `gwd-interactive-grid` — Technical coordinate dot/line grid with spotlight & click shockwaves

---

## Verified Platform Screenshots

| Discover Home (Desktop `1440×900`) | Components Directory (`199` Indexed) |
|---|---|
| ![Discover Home](docs/screenshots/01-discover-desktop.png) | ![Components Directory](docs/screenshots/02-components-desktop.png) |

| Backgrounds & Effects Lab | Composable Page Blocks |
|---|---|
| ![Backgrounds Lab](docs/screenshots/03-backgrounds-desktop.png) | ![Page Blocks](docs/screenshots/04-blocks-desktop.png) |

| Design Systems & Tokens | AI Design & MCP Spec |
|---|---|
| ![Design Systems](docs/screenshots/05-design-systems-desktop.png) | ![AI Design](docs/screenshots/06-ai-design-desktop.png) |

| GWD Originals (Clean-Room IP) | Flagship: GWD ASCII Stream |
|---|---|
| ![GWD Originals](docs/screenshots/07-originals-desktop.png) | ![GWD ASCII Stream](docs/screenshots/08-flagship-ascii-stream.png) |

| Flagship: GWD Neural Field | Playground & Alias (`/components/split-text`) |
|---|---|
| ![GWD Neural Field](docs/screenshots/09-flagship-neural-field.png) | ![Split Text Playground](docs/screenshots/11-playground-split-text.png) |

| Commons Clause Boundary (`/components/ref-react-bits`) | Sandboxed Pilot (`/components/AD-0001`) |
|---|---|
| ![License Boundary](docs/screenshots/12-license-boundary-react-bits.png) | ![AD-0001 Pilot](docs/screenshots/13-pilot-ad0001.png) |

| Mobile Viewport (`375×812`) | |
|---|---|
| ![Discover Mobile](docs/screenshots/14-discover-mobile.png) | |

---

## Platform Quick Start (`web/`, `catalog/`, `mcp/`)

### 1. Build & Validate Unified Catalog (Python 3)

```sh
git clone --recurse-submodules https://github.com/GoWorld-Digital/GWD-Design.git
cd GWD-Design
python scripts/enrich_catalog.py
python scripts/build_catalog.py
python scripts/validate.py
```

`scripts/build_catalog.py` deterministically generates:
- `web/public/data/catalog.json` (`199` resources, `10` design systems, `10` AI recipes, `6` collections)
- `web/public/data/components/<id>.json` and `<id>.md` (`199` per-resource specs)
- `web/public/llms.txt` and `web/public/llms-full.txt` (with verified code strictly gated to cleared GWD components)

### 2. Run, Test & Build the Visual Platform (`web/`)

```sh
cd web
npm install
npm run typecheck
npx vitest run
npm run build
npm run preview -- --port 4173 --host 127.0.0.1
```

- Development server (`npm run dev`) and preview (`npm run preview`) include read-only `/repo-assets/...` middleware serving `pilots/`, `factory/`, and `sources/design-prompts/` safely with path-traversal protection and HTTP Range support.
- Static AI & data endpoints served at `/llms.txt`, `/llms-full.txt`, and `/data/catalog.json`.

### 3. Run & Test the License-Gated MCP Server (`mcp/`)

```sh
cd mcp
npm install
npm run build
npm test
```

Exposes 8 local MCP tools (`search_components`, `get_component`, `get_component_code`, `get_component_prompt`, `get_installation_instructions`, `search_design_patterns`, `get_design_system`, `get_related_components`) with strict license-firewall enforcement on `get_component_code`. See [mcp/README.md](mcp/README.md).

---

## Root Quick Start (Legacy Static Gallery)

```sh
git clone --recurse-submodules https://github.com/GoWorld-Digital/GWD-Design.git
cd GWD-Design
python3 scripts/enrich_catalog.py
python3 scripts/validate.py
python3 -m http.server 8000
```

Open http://localhost:8000. Existing checkout: `git pull`, `git submodule update --init --recursive`. The enrichment script adds original titles, categories, descriptions, tags and usage metadata from the pinned checkout; it is optional for basic browsing. Never execute upstream scripts merely to view content.

## Complete source library

The public [design-prompts fork](https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0) is pinned as a Git submodule at `sources/design-prompts`. Recursive checkout obtains the **entire** source revision, including its original visual README, 140 prompt READMEs, 140 DESIGN.md summaries, 140 manifests, 152 preview files, page-type guides, metadata and licenses. No duplication of media into GWD-owned assets; source preview rights remain reference-only. No claim that the commercial Superdesign application is included. Use [original README gallery](https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/README.md), [all source prompts](https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts), [design systems](https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/systems), [page structures](https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/page-types).

## Visual catalogue — all 140 references

[Open the complete visual index](CATALOG.md) — includes every source entry, previews where an image exists, source prompt, system, and upstream visual score. Native gallery supports search, filters, selection/export, and on-demand text viewer for complete prompts and systems.

<table>
<tr>
<td width="25%" align="center" valign="top"><a href="https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/high-contrast-landing-page/README.md"><img src="https://raw.githubusercontent.com/sergiomonteiro-atlas/design-prompts/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/high-contrast-landing-page/preview.png" width="200" alt="high contrast landing page"><br>high contrast landing page</a></td>
<td width="25%" align="center" valign="top"><a href="https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/foundry-your-saas-site-designed-before-you-write-a-line/README.md"><img src="https://raw.githubusercontent.com/sergiomonteiro-atlas/design-prompts/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/foundry-your-saas-site-designed-before-you-write-a-line/preview.png" width="200" alt="foundry your saas site designed before you write a line"><br>foundry your saas site designed before you write a line</a></td>
<td width="25%" align="center" valign="top"><a href="https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/loam-warm-earthy-organic-agency-website/README.md"><img src="https://raw.githubusercontent.com/sergiomonteiro-atlas/design-prompts/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/loam-warm-earthy-organic-agency-website/preview.png" width="200" alt="loam warm earthy organic agency website"><br>loam warm earthy organic agency website</a></td>
<td width="25%" align="center" valign="top"><a href="https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/verdance-agency-website-design-studio-dark-emerald/README.md"><img src="https://raw.githubusercontent.com/sergiomonteiro-atlas/design-prompts/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/verdance-agency-website-design-studio-dark-emerald/preview.png" width="200" alt="verdance agency website design studio dark emerald"><br>verdance agency website design studio dark emerald</a></td>
</tr>
<tr>
<td width="25%" align="center" valign="top"><a href="https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/ai-system-configuration-console/README.md"><img src="https://raw.githubusercontent.com/sergiomonteiro-atlas/design-prompts/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/ai-system-configuration-console/preview.png" width="200" alt="ai system configuration console"><br>ai system configuration console</a></td>
<td width="25%" align="center" valign="top"><a href="https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/lumina-saas-landing-page/README.md"><img src="https://raw.githubusercontent.com/sergiomonteiro-atlas/design-prompts/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/lumina-saas-landing-page/preview.png" width="200" alt="lumina saas landing page"><br>lumina saas landing page</a></td>
<td width="25%" align="center" valign="top"><a href="https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/landing-page-local-small-business/README.md"><img src="https://raw.githubusercontent.com/sergiomonteiro-atlas/design-prompts/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/landing-page-local-small-business/preview.png" width="200" alt="landing page local small business"><br>landing page local small business</a></td>
<td width="25%" align="center" valign="top"><a href="https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/swiss-grid-agency-layout/README.md"><img src="https://raw.githubusercontent.com/sergiomonteiro-atlas/design-prompts/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/swiss-grid-agency-layout/preview.png" width="200" alt="swiss grid agency layout"><br>swiss grid agency layout</a></td>
</tr>
</table>

## Production library & Governance

- `catalog/`: Unified JSON schema (`catalog/schema.json`), 30 authored GWD components (`catalog/components/`), 10 design systems (`catalog/design-systems/`), 10 AI recipes (`catalog/ai-prompts/`), and 29 curated governance references (`catalog/references/`).
- `web/`: React + TypeScript + Vite + Tailwind interactive visual platform, reusable playground, and static generated `public/data/` + `public/llms*.txt`.
- `mcp/`: Local license-gated MCP server (`@gwd-design/mcp-server`) exposing 8 catalog discovery and safe code-retrieval tools.
- `registry/references.json`: source provenance and references, not certified code.
- `registry/assets.json`: two runnable original prototypes (`AD-0001`, `AD-0002`) under `Apache-2.0 WITH Commons-Clause-1.0`; zero formally certified `library/` assets yet.
- `pilots/`: independent implementations; `factory/`: solution brief, QA, sales handoff and fictional industrial example.
- `library/`: certified versioned assets only.
- `skills/atlas-design/SKILL.md`: stable skill identifier retained for compatibility; GWD Design workflow.
- `docs/`: quality, operating model, commercial rights, benchmark, platform roadmap, audits ([INITIAL_PLATFORM_AUDIT.md](docs/audits/INITIAL_PLATFORM_AUDIT.md), [SOURCE_AND_LICENSE_AUDIT.md](docs/audits/SOURCE_AND_LICENSE_AUDIT.md)), and [RELEASE_NOTES.md](docs/RELEASE_NOTES.md).

**Licensing & Public Studio (`studio.goworld.digital`):** Original GoWorld.Digital code (`web/`, `catalog/components/gwd-*`, `mcp/`, `scripts/`, `pilots/`, `factory/`) is licensed under **`Apache-2.0 WITH Commons-Clause-1.0`** (see [LICENSE](LICENSE), [NOTICE](NOTICE), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)): free to use, modify, and integrate in your own products and client builds, while prohibiting resale or redistribution as a standalone design catalog, UI kit, or hosted component studio. Public deployment uses `python scripts/build_catalog.py --public` so upstream `sources/design-prompts/` reference-only `preview.*` media are excluded from public bundles. CC0 prompt content only; Apache-2.0 attributed OpenDesign craft/starter tokens; external Commons Clause repositories (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`) and pre-launch `openshaders` are cataloged strictly as `REFERENCE · Link-Only` with zero redistributed code. See [commercial policy](docs/COMMERCIAL.md), [source integration](docs/SOURCE-INTEGRATION.md), [source & license audit](docs/audits/SOURCE_AND_LICENSE_AUDIT.md), and [Treg assessment](docs/research/TREG.md).

Formerly AtlasHub-Si/Atlas-Design; transferred in place (same GitHub repository ID 1475870362), no parallel project.
