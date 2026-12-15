# GWD-Design Release Notes — v1.0.0-platform

**Release Date:** 2026-12-15  
**Target Branch:** `feature/gwd-design-visual-platform`  
**Status:** Verified Private Platform Release (no public deployment authorized)

---

## Executive Summary

`v1.0.0-platform` transforms GWD-Design from a zero-build 140-entry static prototype gallery into GoWorld.Digital's full **visual design engineering laboratory, reusable interactive playground, unified schema catalog, and AI-native MCP registry**, while preserving the root static gallery, `registry/`, `pilots/`, `factory/`, and validation contracts.

---

## Key Features & Architecture

### 1. Visual Platform (`web/`)
- **Stack:** React 19, TypeScript 5.8, Vite 6.4, Tailwind CSS 3.4, `react-router-dom` 7, `lucide-react`.
- **7 Primary Navigation Sections:**
  - `/` (`DiscoverPage`) — Live catalog telemetry, hero search, 12 category filters, featured components/effects, curated collections, design inspiration.
  - `/components` (`ComponentsPage`) — Full 199-resource directory across all 12 core UI categories and reference domains with instant search, framework, status, commercial license, live-only filters, and sorting.
  - `/backgrounds` (`BackgroundsPage`) — Backgrounds & Effects Lab covering gradients, particles, shader/Canvas 2D effects, generative graphics, interactive backgrounds, and 3D effects.
  - `/blocks` (`BlocksPage`) — Composable Page Blocks (Hero, Features, Pricing, Testimonials, Navigation, Footers, Dashboards, Product Showcases, Landing Sections) and sandboxed HTML pilots.
  - `/design-systems` (`DesignSystemsPage`) — 10 tokenized systems across 9 token domains with click-to-copy color swatches and CSS Variables / Tailwind Extend / JSON / CSS export.
  - `/ai-design` (`AiDesignPage`) — Direct `/llms.txt`, `/llms-full.txt`, and `/data/catalog.json` links, 8-tool MCP guide, 10 AI recipes, and live Component AI Context Previewer.
  - `/originals` (`OriginalsPage`) — Strict clean-room GoWorld.Digital showcase isolating the 30 original GWD assets from external references.
- **Global Quick Jump:** `Cmd/Ctrl+K` command palette modal across routes, components, design systems, and AI recipes.
- **Asset & SPA Routing Middleware (`web/vite.config.ts`):** Safe read-only `/repo-assets/...` server (`realpathSync` containment + HTTP Byte-Range support for `.mp4` previews) serving `pilots/`, `factory/`, and `sources/design-prompts/`, plus SPA fallback (`dist/404.html`).

### 2. Reusable Interactive Playground (`web/src/playground/` & `web/src/components/preview/`)
- **`ComponentDetailPage` (`/components/:id`, `/catalog/:id`):** Alias resolution (e.g., `/components/split-text` → `gwd-split-text`), license/status/dependency badges, related components grid, and clean 404 recovery.
- **`PlaygroundEngine`, `ControlPanel`, `ViewportFrame`:** Dynamic controls (`range`, `select`, `color`, `boolean`, `text`), `Reset` to defaults, `Desktop (1440px)` / `Tablet (768px)` / `Mobile (375px)` switcher, Dark Stage / Light Paper / Grid backgrounds, Reduced Motion simulator, Fullscreen dialog (`Esc` close), and FPS telemetry + Pause control.
- **Isolation Adapters:** `PreviewErrorBoundary` crash recovery, `PilotIframeAdapter` (`sandbox="allow-scripts"`), and `MediaReferencePreview` (no third-party script execution).
- **Inspector & Export:** `Code`, `Installation`, `AI Instructions`, `AI Context (JSON)`, and `Documentation` tabs with `Copy Code`, `Copy AI Prompt`, `Copy Install Command`, `Copy Documentation`, `Export Context JSON` (`.context.json`), and license-gated `Download Code`.

### 3. 30 Live GWD Components & Page Blocks (`web/src/originals/` & `catalog/components/`)
100% clean-room GoWorld.Digital TypeScript + React + Canvas 2D / Tailwind code using zero Commons Clause dependencies, with `ResizeObserver` calibration, `prefers-reduced-motion` + `reducedMotion` prop support, and `requestAnimationFrame` cleanup:

- **6 Flagship GWD Originals (`status: GWD_ORIGINAL`):**
  1. `gwd-ascii-stream` — Procedural Canvas 2D ASCII glyph flow canvas
  2. `gwd-neural-field` — Interactive synaptic node graph with pulse cascades
  3. `gwd-portal` — Layered geometric depth portal with parallax & dive toggle
  4. `gwd-particle-field` — Flow-field & constellation particle canvas (repel/attract/orbit)
  5. `gwd-gradient-motion` — Multi-stop aurora/mesh gradient stage with noise grain
  6. `gwd-interactive-grid` — Coordinate dot/hairline grid with spotlight & shockwaves
- **16 Interactive Suite Components (`status: PRODUCTION_READY`, covering all 12 categories):**
  `gwd-split-text` (alias `split-text`), `gwd-scramble-text`, `gwd-typewriter-stream`, `gwd-scroll-reveal`, `gwd-beam-border`, `gwd-noise-overlay`, `gwd-magnetic-button`, `gwd-copy-chip`, `gwd-command-palette`, `gwd-floating-dock`, `gwd-segmented-tabs`, `gwd-spotlight-card`, `gwd-metric-tile`, `gwd-token-input`, `gwd-bento-frame`, `gwd-orbit-telemetry`.
- **8 Interactive Page Blocks (`status: PRODUCTION_READY`):**
  `gwd-hero-lab`, `gwd-features-bento`, `gwd-pricing-matrix`, `gwd-testimonial-rail`, `gwd-navbar-glass`, `gwd-footer-studio`, `gwd-dashboard-telemetry`, `gwd-showcase-split`.

### 4. Unified Catalog, AI Endpoints & MCP Server (`catalog/`, `scripts/`, `mcp/`)
- **Schema (`catalog/schema.json`):** Draft 2020-12 schema standardizing the 8-stage `ResourceStatus` enum, 4-level `CommercialUse` firewall, controls, verified code variants, AI context, and design tokens.
- **Total Indexed Resources (`199`):**
  - `30` authored GWD interactive components & blocks (`MIT`, `commercialUse: cleared`)
  - `140` pinned `sources/design-prompts` references (`CC0-1.0` prompt specs / reference-only media)
  - `29` curated references: `3` `EVALUATED` iframe pilots (`AD-0001`, `AD-0002`, `factory-example-industrial`), `5` `REFERENCE · Link-Only` restricted entries (`ref-react-bits`, `ref-canvas-ui`, `ref-solid-bits`, `ref-vue-bits`, `ref-openshaders`), `6` `ADAPTED` Apache-2.0 OpenDesign craft rulebooks, and `15` CC0 page-type blueprints (`12` `REFERENCE`, `3` `APPROVED`).
- **Curated Collections & Systems:** `10` design systems, `10` AI recipes, `6` collections, `33` live previews, and `199` per-component `.json` + `.md` files under `web/public/data/components/`.
- **AI Discovery Files:** `web/public/llms.txt` and `web/public/llms-full.txt`.
- **MCP Server (`mcp/`):** `@gwd-design/mcp-server` implementing 8 tools (`search_components`, `get_component`, `get_component_code`, `get_component_prompt`, `get_installation_instructions`, `search_design_patterns`, `get_design_system`, `get_related_components`) with strict license-firewall enforcement on `get_component_code`.

---

## Licensing & IP Firewall Boundaries

- **Cleared GWD Originals (`commercialUse: "cleared"`):** All 30 GWD-authored components/blocks and CC0 `APPROVED` blueprints permit full verified code display, download, and MCP retrieval.
- **Commons Clause / Placeholder Firewall (`commercialUse: "restricted-no-redistribution"`):** `ref-react-bits`, `ref-canvas-ui`, `ref-solid-bits`, `ref-vue-bits`, and `ref-openshaders` enforce `codeVariants: []`, UI `REFERENCE · Link-Only` badges, disabled Copy/Download Code buttons, and MCP refusal (`LICENSE_FIREWALL_RESTRICTED_NO_REDISTRIBUTION`).
- **OpenDesign (`Apache-2.0`, `attribution-required`):** Generic starter token systems (`open-design-neutral-modern`, `open-design-warm-editorial`) and 6 `craft/*.md` rulebooks preserve attribution notices; restricted CC-BY/LGPL/trademarked folders remain excluded.
- **Pending Owner Pilots (`commercialUse: "pending-owner-decision"`):** `AD-0001`, `AD-0002`, and `factory-example-industrial` run inside sandboxed iframes (`sandbox="allow-scripts"`) for internal evaluation only.

---

## Validation & QA Summary

All automated checks and live Chromium browser QA passed after the final `web/` update (`web/public/favicon.svg` + `<link rel="icon">` in `web/index.html` added to resolve a single `/favicon.ico` 404 caught during strict browser QA):

- **`python scripts/enrich_catalog.py`:** Exit `0` — `Enriched 140 references from 6c60906945208df5aa2187f19f8ddfe9b2948aa0`
- **`python scripts/build_catalog.py`:** Exit `0` — `Built GWD catalog: 199 resources (30 authored components, 29 curated refs, 140 design-prompts), 10 design systems, 10 AI recipes, 6 collections.`
- **`python scripts/validate.py`:** Exit `0` — `OK: 140 reference pointers, 2 implementation records; structural checks only` + `OK: unified catalog validated — 30 authored components, 199 total resources, 10 design systems, 10 AI recipes, llms.txt & llms-full.txt verified`
- **`web/` TypeScript (`npm run typecheck`):** Exit `0` — `tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit` (0 errors)
- **`web/` Unit Tests (`npx vitest run`):** Exit `0` — `2` test files passed, `40/40` tests passed (`originals.test.tsx`: `33/33`, `playground.test.tsx`: `7/7`)
- **`web/` Production Build (`npm run build`):** Exit `0` — `1672 modules transformed`, built in `30.49s`, zero chunk warnings (`dist/index.html` 1.32 kB, `index.css` 45.73 kB, `vendor-icons` 26.21 kB, `vendor-react` 52.48 kB, `index.js` 448.17 kB)
- **`mcp/` Build & Tests (`npm run build && npm test`):** Exit `0` — `tsc` 0 errors, `11/11` tests passed across all 8 MCP tools and Commons Clause license firewall gates
- **Live Playwright Browser QA (`vite preview --port 4173 --host 127.0.0.1`):**
  - Desktop (`1440×900`): All 7 primary routes, Discover & Components instant search, category/framework/status/license filters, strict `Originals` exclusion of external refs, all 6 Flagship GWD Originals + `/components/split-text` alias (non-zero `<canvas>` & pointer interaction), Playground live prop edits/Reset/Desktop-Tablet-Mobile viewports/Fullscreen `Esc`/5 inspector tabs/Copy & Export downloads (`.context.json` and `.tsx`), `/components/ref-react-bits` Commons Clause boundary, `/components/AD-0001` sandboxed iframe pilot, and HTTP `200` on `/llms.txt`, `/llms-full.txt`, `/data/catalog.json`, `/favicon.svg` all verified.
  - Mobile (`375×812`): Zero horizontal overflow across tested routes and working mobile drawer navigation.
  - Diagnostics: **0 `console.error`s, 0 uncaught `pageerror`s, and 0 HTTP `>= 400` responses**.
  - Evidence saved under `docs/screenshots/`.

---

## Known Limitations & Next Steps

1. **Pending Owner `codeLicense` Decision:** `registry/assets.json` retains `codeLicense: "pending owner decision"` and `commercialClearance: false` for `AD-0001` and `AD-0002` (and `factory-example-industrial`), keeping them at `EVALUATED` until formal owner clearance.
2. **Formal Certification Gate (`library/`):** Promoting GWD Originals or pilots to certified `library/<category>/<slug>/<version>/` releases requires independent Lighthouse (`>=90` performance / `>=95` accessibility) and Axe WCAG 2.2 AA audit evidence per [QUALITY.md](QUALITY.md).
3. **Reference Media Rights:** Upstream `preview.*` images/videos inside `sources/design-prompts/` remain reference-only and must not be repackaged into external commercial deliverables; replace with GWD-rendered captures if distributing externally.
4. **Private Deployment Policy:** Repository remains private with no public hosting authorized until explicit owner sign-off.
