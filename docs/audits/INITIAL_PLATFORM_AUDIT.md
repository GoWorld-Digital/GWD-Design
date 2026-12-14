# GWD-Design — Initial Platform Audit

- **Audit Date:** 2026-12-14
- **Auditor:** `setup-auditor`
- **Repository:** `GoWorld-Digital/GWD-Design` (GitHub repository ID `1475870362`, formerly `AtlasHub-Si/Atlas-Design`, transferred in place)
- **Active Branch:** `feature/gwd-design-visual-platform` (branched from `main` at `a659cf97728ff31bb94c6b775c4a38735aee22e2`)
- **Pinned Submodule:** `sources/design-prompts` (`sergiomonteiro-atlas/design-prompts`) at `6c60906945208df5aa2187f19f8ddfe9b2948aa0`
- **Companion Audit:** `docs/audits/SOURCE_AND_LICENSE_AUDIT.md` (authored concurrently by `license-auditor` for the 8 external candidate repositories)

---

## Executive Summary

`GWD-Design` currently functions as a **zero-build static reference catalog and governance foundation** (`v0.3.0`), not yet an interactive visual engineering platform. Its strongest assets are clear governance/QA policies (`docs/QUALITY.md`, `docs/OPERATING-MODEL.md`, `docs/SOLUTION-FACTORY.md`), a clean pinned submodule of 140 upstream design specs (`sources/design-prompts`), two standalone prototype studies (`AD-0001`, `AD-0002`), and working zero-dependency validation/enrichment scripts.

At the same time, major platform capabilities required for the GWD-Design visual platform are absent: there is no component framework or build pipeline, no 7-section information architecture, no dedicated component detail pages, no interactive/reusable playground, no unified catalog schema across internal originals and external UI/shader libraries, no `llms.txt` or MCP interface, zero certified assets in `library/`, and zero recorded browser/accessibility QA runs.

### Baseline Script Execution Results (Verified)

Environment check on Windows host: `python` resolves to `C:\Python314\python.exe` (`Python 3.14.0`). Host also has `node v24.12.0` and `npm 11.6.2` (`pnpm`, `npx`, `bun` also available).

```text
$ python scripts/enrich_catalog.py
Enriched 140 references from 6c60906945208df5aa2187f19f8ddfe9b2948aa0
(Exit code: 0; verified idempotent on repeat run)

$ python scripts/validate.py
OK: 140 reference pointers, 2 implementation records; structural checks only
(Exit code: 0)
```

> **Working-Tree Observation:** Running `scripts/enrich_catalog.py` mutates `registry/references.json` in place (`1 file changed, 2965 insertions(+), 561 deletions(-)` relative to `HEAD`), replacing provisional slug-based titles and 7 coarse categories with upstream front-matter titles, 18 upstream categories, `industry`, `tags`, `copyCount`, `tryCount`, `author`, `try_url`, `description`, and `systemStatus`. `registry/references.json` was intentionally left unstaged/uncommitted during this audit commit.

---

## 1. Existing Architecture

`GWD-Design` is structured as a dependency-free static site plus JSON registries, Markdown documentation/templates, standalone HTML prototypes, Python utility scripts, and a single Git submodule:

| Layer / Path | Purpose | Current State |
|---|---|---|
| **Root Gallery UI** (`index.html`, `gallery.css`, `gallery.js`) | Static reference browser served via `python -m http.server 8000` | Single-page HTML/CSS/vanilla JS (`pt-PT`), fetches `registry/references.json` & `registry/assets.json`, renders card grid + `<dialog id="detail">`. |
| **GitHub Visual Index** (`CATALOG.md`, `README.md`) | Markdown browsable index on GitHub | `CATALOG.md` (216 lines, 140 `<td>` cells) links to pinned `github.com` / `raw.githubusercontent.com` URLs; `README.md` embeds top-8 preview table. |
| **Registry Data** (`registry/references.json`, `registry/assets.json`) | Source pointers & GWD asset metadata | `references.json` (`schemaVersion: 3`, 140 entries); `assets.json` (`schemaVersion: 1`, 2 entries: `AD-0001`, `AD-0002`). |
| **Reference Specs** (`references/*.md`) | Local sanitized copies of selected CC0 prompts | 2 files (`high-contrast-landing-page.md`, `ai-system-configuration-console.md`); preview images omitted. |
| **Pilots** (`pilots/*`) | Independent single-file HTML/CSS/JS prototypes | 2 pilots (`AD-0001` landing study, `AD-0002` AI config console study), each 1-line `index.html` + `README.md`. |
| **Certified Library** (`library/README.md`) | Versioned, independently QA-approved assets | Empty by design (0 assets). |
| **Solution Factory** (`factory/`) | Client website concept workflow & fictional demo | `templates/` (`SOLUTION-BRIEF.md`, `QA-CHECKLIST.md`, `SALES-HANDOFF.md`) + `example-industrial/` (`index.html`, `README.md`, unindexed in `assets.json`). |
| **Governance & Research Docs** (`docs/`) | Charter, quality rubric, commercial rules, roadmap | 12 docs in `docs/` (`BENCHMARK.md`, `CHANGELOG.md`, `CHARTER.md`, `COMMERCIAL.md`, `OPERATING-MODEL.md`, `PSI-HANDOFF-TEMPLATE.md`, `QUALITY.md`, `ROADMAP.md`, `SOLUTION-FACTORY.md`, `SOURCE-INTEGRATION.md`, `SOURCES.md`, `VISUAL-LIBRARY.md`) + `docs/research/TREG.md`. |
| **Agent Integration** (`AGENTS.md`, `skills/atlas-design/SKILL.md`) | Portable agent contract & skill | Brief manual workflow instructions (`atlas-design` identifier retained for compatibility). |
| **Automation Scripts** (`scripts/enrich_catalog.py`, `scripts/validate.py`) | Local metadata enrichment & structural validation | Python stdlib scripts; no CI workflow, no `.gitignore`, no `package.json`, no test suite. |
| **Pinned Source Submodule** (`sources/design-prompts/`) | Complete checkout of `sergiomonteiro-atlas/design-prompts` | Pinned at `6c60906945208df5aa2187f19f8ddfe9b2948aa0`; contains 140 prompts, 140 draft systems, 15 page-types, 152 preview media files, aggregate JSON/CSV/MD files, and upstream generator scripts. |

---

## 2. Existing Working Features

1. **Zero-Build Static Reference Gallery (`index.html`, `gallery.css`, `gallery.js`)**
   - Displays summary counters (`#total` = 140 references, `#media` = 152 preview items, `#pilots` = 2 asset records from `registry/assets.json`).
   - Client-side text search matching `slug`, `title`, `category`, `industry`, `description`, and `tags`.
   - Category filter (`<select id="category">`), mode filter (`motion` for video/GIF entries, `pilot` for entries with `pilot`, `saved` for bookmarked shortlist), and sorting (`score` by `visualScore`, `name` alphabetically, `runs` by `tryCount`).
   - Persistent shortlist in `localStorage` (`"gwd-design-selection"`) with JSON export (`gwd-design-selection.json` containing `{slug, spec, source, status, pilot}`).
   - Media rendering with local-first path (`sources/design-prompts/<path>`) and automatic fallback to pinned `raw.githubusercontent.com` URL on error; supports `<img>` (PNG/JPG/GIF) and `<video controls muted playsInline>` (MP4).
   - Modal inspector (`<dialog id="detail">`) with external upstream links, direct link to pilot (`Executar protótipo →` when present), on-demand Markdown text fetcher (`Prompt completo` / `Design system` with HTML-response guard and race-safe `readEpoch`), clipboard copy, and `.md` file download (`<slug>-<kind>.md`).
2. **Working Standalone Prototypes (`pilots/` & `factory/example-industrial/`)**
   - `AD-0001` (`pilots/high-contrast-landing-page/index.html`): Responsive typographic echo hero, 3-column philosophy grid, 12-column geometric showcase tiles, dark footer, `prefers-reduced-motion` support.
   - `AD-0002` (`pilots/ai-system-configuration-console/index.html`): 65/35 split canvas/inspector UI with interactive model selector, temperature range output, capability toggles, governance selector, and local JSON simulation output.
   - `factory/example-industrial/index.html`: Responsive `pt-BR` industrial concept with custom inline SVG hero graphic and local `<dialog>` CTA simulation.
3. **Catalog Enrichment & Structural Validation (`scripts/`)**
   - `enrich_catalog.py` reliably extracts prompt YAML front matter, first body paragraph description, and `manifest.json` status from `sources/design-prompts` when the submodule matches the pinned revision.
   - `validate.py` verifies slug/version uniqueness, file path containment for `assets.json`, and certification/commercial-clearance invariants.
4. **Markdown Catalog & Governance Templates**
   - `CATALOG.md` renders all 140 references with external thumbnails and upstream design-system links.
   - `docs/QUALITY.md` defines clear hard gates (375/768/1440px overflow, WCAG 2.2 AA, reduced-motion, Lighthouse `>=90` perf / `>=95` a11y, 100-point rubric `>=85` pass, independent reviewer).
   - `factory/templates/` provides structured `SOLUTION-BRIEF.md`, `QA-CHECKLIST.md`, and `SALES-HANDOFF.md` workflows.

---

## 3. Missing Features Relative to GWD-Design Platform Goals

| Target Platform Goal | Current State | Key Gaps to Close |
|---|---|---|
| **1. 7 Navigation Sections** | Single header bar (`GWD / DESIGN`, `PRIVATE REFERENCE LIBRARY`, `Índice GitHub ↗` to `CATALOG.md`). No multi-section navigation. | Need structured 7-section navigation architecture separating Discover/Home, UI Components, Motion & Shaders, Design Systems & Tokens, Prompts & Page Types, Playground, and AI Design Engine / Docs (aligned with `web/` routing). |
| **2. Component Detail Pages** | Only an ephemeral `<dialog id="detail">` modal without URL routing. Surfaces title, previews, links, raw Markdown `<pre>`, and 4 metadata strings. | Missing routable URLs (e.g. `/catalog/:slug`), live rendered component preview, multi-tab source/usage code viewer (TSX/HTML/CSS), props/API docs, extracted token swatches (`colors`, `fonts`), license/commercial-clearance badge panel, QA evidence panel, and currently hides `description`, `tags`, `author`, `copyCount`, `try_url`, `sourceVisualFlag`. |
| **3. Reusable Playground** | None. Clicking `Executar →` navigates completely away from the gallery to static HTML files (`pilots/...`). | Missing interactive playground workspace with viewport presets (`375px` / `768px` / `1440px`), live props/control state, theme/token switcher, `prefers-reduced-motion` toggle, sandboxed iframe/container error boundary, and code/token export. |
| **4. Unified Catalog Schema** | Split across 3 disconnected shapes: `registry/references.json` (140 `design-prompts` pointers), `registry/assets.json` (2 prototypes tightly coupled to `references.json` slugs), and upstream `prompts.json` + `systems/*/manifest.json` + `data/deslop-scores.json`. | Cannot represent non-`design-prompts` sources (GWD Originals, UI component libs, shader libs, page-types) cleanly. Missing unified schema fields (`kind`, `origin`, `framework`, `stack`, `license`, `commercialClearance`, `deslopScore`, `visualScore`, `tokens`, `dependencies`, `installMode`, `qaStatus`, `previewAssets`). |
| **5. AI Design Engine (`llms.txt` & MCP Readiness)** | Only `AGENTS.md` (2 lines), `skills/atlas-design/SKILL.md` (15 lines), and `docs/research/TREG.md` (gateway rejected for runtime). | Missing `/llms.txt` and `/llms-full.txt`, machine-readable catalog/token JSON artifacts, W3C/CSS/Tailwind token exports, and a standardized read-only MCP server/tool contract (`search_catalog`, `get_component`, `get_tokens`, `get_prompt`, `compose_system_pagetype`). |
| **6. 6 GWD Originals** | Only 2 registered prototypes (`AD-0001`, `AD-0002`), 1 unindexed demo (`factory/example-industrial`), and 0 certified assets in `library/`. | Need 6 clean, original, GoWorld.Digital-owned interactive UI/motion/layout assets (e.g. modular React/TS + CSS token implementations, specs, live previews, and certification-ready documentation). |

---

## 4. Technical Debt

1. **Enrichment-Dependent Gallery Functionality & Dirty Tracked Registry**
   - In committed `HEAD`, `registry/references.json` only has 7 provisional categories and **omits** `tryCount`, `tags`, `industry`, `description`, `copyCount`, `author`, and `try_url`.
   - Consequently, `gallery.js`'s `Ordenar -> Utilizações` (`b.tryCount ?? -1`) does nothing and tag/industry/description search is incomplete unless `scripts/enrich_catalog.py` is run locally—yet running it immediately dirties `registry/references.json` (`+2965 / -561` lines).
2. **Unused Rich Metadata Across Existing Files**
   - `gallery.js` fetches `registry/assets.json` solely to display `$("pilots").textContent = a.assets.length`, ignoring `status`, `stack`, `sourceLicense`, `codeLicense`, `commercialClearance`, and `review`.
   - Even after `enrich_catalog.py`, `gallery.js` never renders `description`, `tags`, `author`, `copyCount`, `try_url`, `sourceVisualFlag`, or `systemStatus`.
   - Submodule `prompts.json` (`rank` 1..140, `deslop_score` 0..10 for all 140 entries) and `systems/<slug>/manifest.json` (`extracted.colors`, `extracted.fonts`) are not consumed by either `enrich_catalog.py` or `gallery.js`.
3. **Minified / Single-Line Source Files & Zero Project Hygiene**
   - `index.html` (1 line), `gallery.js` (12 lines), `gallery.css` (2 lines), `pilots/*/index.html` (1 line each), and `factory/example-industrial/index.html` (3 lines) are committed as single/minimal lines, making code review and diff tracking difficult.
   - No `.gitignore` exists at repo root (critical before adding Node `node_modules/` or `web/dist/`).
   - No `package.json`, formatter, linter, typechecking, or `.github/workflows/` CI checks exist.
4. **Fragile Front-Matter Parsing & Encoding Assumptions**
   - `enrich_catalog.py` parses YAML front matter manually with `line.split(':', 1)` + `json.loads` (`scalar()`), which breaks on multiline YAML scalars, comments, or unquoted colons.
   - `validate.py` opens JSON files with `.read_text()` (omitting `encoding='utf-8'`), risking `UnicodeDecodeError` on non-UTF-8 default Windows/OS locales since enriched `references.json` contains 44 non-ASCII characters (em-dashes, etc.).
5. **Branding, Language & Asset-Indexing Drift**
   - Language varies across root UI (`pt-PT` in `index.html`), factory demo (`pt-BR` in `factory/example-industrial/index.html`), and pilots/docs (`en`).
   - Legacy `Atlas Design` naming remains embedded in `pilots/high-contrast-landing-page/index.html` (`"Return to Atlas Design"`), `pilots/ai-system-configuration-console/index.html` (`"ATLAS / LAB"`), `factory/example-industrial/index.html` (`"Atlas Design · Exemplo fictício"`), `docs/PSI-HANDOFF-TEMPLATE.md` (`"never in Atlas-Design"`), and `skills/atlas-design/SKILL.md` (explicitly retained identifier).
   - `factory/example-industrial/index.html` is not registered in `registry/assets.json` or surfaced in the gallery.
6. **Preview Edge Cases & Missing Browser QA Evidence**
   - 11 entries in `references.json` are video-only (`preview.mp4` with no PNG/JPG poster), causing cards to show text fallback `"▶ Abrir preview de vídeo"`.
   - 9 entries have 2–3 previews (GIF + PNG + MP4) which `<dialog>` stacks vertically without media tabs or captions.
   - `CATALOG.md` still reflects pre-enrichment lowercase slug titles rather than enriched titles.
   - Zero browser rendering, responsive (375/768/1440px), keyboard/a11y, or Benchmark 001 evidence has been executed or recorded (`docs/CHANGELOG.md`, `docs/BENCHMARK.md`, `docs/ROADMAP.md`).

---

## 5. Source Inventory

### 5.1 Verified Pinned Submodule: `sources/design-prompts`
- **Source:** `https://github.com/sergiomonteiro-atlas/design-prompts.git` (mirror fork of Superdesign prompts)
- **Pinned Revision:** `6c60906945208df5aa2187f19f8ddfe9b2948aa0` (`chore: auto-sync README (2026-08-03)`)
- **Verified Local Structure & Counts:**
  - `prompts/`: **140** subdirectories, **292** files total (`140` `README.md`, `125` `.png`, `20` `.mp4`, `6` `.gif`, `1` `.jpg` = `152` preview media files). Breakdown: `131` single-preview, `6` two-preview, `3` three-preview; `11` video-only entries; `128` entries with `visualScore` (`0–10`) and `12` with `null` `visualScore`.
  - `systems/`: **140** subdirectories (`140` `DESIGN.md` + `140` `manifest.json`, all `status: "draft"` at upstream inspection) + `systems/README.md` (**281** files total). Note: `systems/README.md` explicitly warns `systems/` is auto-scaffolded and `prompts/<slug>/README.md` is the source of truth; `systems/README.md` also cites `analytics-dashboard` and "150 systems", while the actual checkout contains 140 subdirectories.
  - `page-types/`: **15** subdirectories (`ai-chat`, `auth-login`, `blog-editorial`, `calendar`, `components`, `dashboards`, `e-commerce`, `email-newsletter`, `forms-contact`, `landing-pages`, `mobile-apps`, `onboarding`, `portfolios`, `pricing-pages`, `waitlist-coming-soon`), **31** `.md` files (`README.md` + `SKILL.md` patterns).
  - `prompts.json`: **140** entries (`rank` 1..140, `deslop_score` populated for all 140, `visual_score`, `copyCount`, `tryCount`, `prompt`, `tags`, etc.); also `prompts.csv`, `PROMPTS.md`.
  - `data/`: `deslop-scores.json` (`170` keys), `visual-scores.json` (`150` keys), `detail-fallback.json` (`21` keys). Note: `DROPPED.md` references `data/all-prompts.json` (844 dropped of 964), which is **not present** in `data/`.
  - `examples/recombine-demo.md`: **1** worked example of `systems × page-types`.
  - `scripts/`: `build_data.py`, `factor_prompts.py`, `gen_readme.py`, `README.md` (upstream sync scripts; **not** to be executed in GWD).

### 5.2 Candidate / Evaluated Sources in Existing Docs
- **Recorded in `docs/SOURCES.md`:** `shadcn/ui` (MIT, candidate), `Radix Primitives` (MIT, candidate), `VoltAgent/awesome-design-md` (candidate research; trademark/brand-imitation caution), `magicuidesign/magicui` (candidate; verify individual files vs paid templates), `DavidHDev/react-bits` (candidate research only; **Commons Clause** check flagged).
- **Recorded in `docs/research/TREG.md`:** `superdesigndev/treg` (inspected at `b19d1612c900303a3f6b727e4e98012c97dec77f`, `v0.33.0` beta, FastAPI/SQLModel + Go CLI). Classified as an internal tool-gateway reference study, **explicitly excluded from `GWD-Design` runtime**.

### 5.3 Wave 1 Ecosystem Sources (Companion Audit)
Detailed repository metadata, file counts, dependencies, and license verdicts for the 8 candidate repositories (`sergiomonteiro-atlas/react-bits`, `open-design`, `canvas-ui`, `solid-bits`, `vue-bits`, `design-prompts`, `openshaders`, and `storytold/craft-anything`) are documented separately in `docs/audits/SOURCE_AND_LICENSE_AUDIT.md`.

---

## 6. Licensing Risks

1. **Split Licensing Inside `sources/design-prompts` (`LICENSE` + `LICENSE-DATA`)**
   - `CC0 1.0 Universal` (`LICENSE-DATA`) covers **only** Superdesign-authored prompt prose (`prompts/**/README.md` specs, `title`/`description`/`prompt` in `prompts.json`/`prompts.csv`/`PROMPTS.md`, and `systems/**/DESIGN.md`).
   - `MIT` (`LICENSE`) covers **only** repository code/structure (`scripts/`, docs, generated formats).
   - **High Risk — Preview Media & Referenced Assets:** `prompts/**/preview.*` (`152` files) are screenshots/recordings of generated outputs provided **for reference only** (`previewRights: "reference only; redistribution not cleared"`). They must **not** be packaged into commercial deliverables or publicly redistributed without clearance. Third-party fonts named in prompts (e.g., Satoshi, Clash Display, General Sans), stock images, and referenced JS libraries retain their original licenses and require per-asset clearance or licensed/Google/system font substitution.
2. **Unresolved GWD Original Code License (`pending owner decision`)**
   - Both `AD-0001` and `AD-0002` in `registry/assets.json` declare `"codeLicense": "pending owner decision"` and `"commercialClearance": false`.
   - `scripts/validate.py` enforces that `commercialClearance: true` is forbidden until `status == "certified"` AND `codeLicense != "pending owner decision"`. Until the GoWorld.Digital product owner defines GWD's code license, no asset can reach commercial certification.
3. **External Component & Gateway License Traps**
   - **React Bits (`docs/SOURCES.md`):** Flagged for Commons Clause / commercial redistribution restrictions. Cannot be vendored/redistributed as a GWD commercial template library without verifying license terms per item (see `docs/audits/SOURCE_AND_LICENSE_AUDIT.md`).
   - **Treg (`docs/research/TREG.md`):** Apache 2.0 modified with an additional prohibition against hosted/managed/embedded third-party commercial services without explicit written permission (non-OSI compliant).
   - **Brand/Style Specs (`VoltAgent awesome-design-md` & similar):** High risk of trademark, trade-dress, or implied-endorsement violations if brand-specific visual systems are copied verbatim rather than abstracted into generic tokens.
4. **Confidentiality, Untrusted Code Execution & Deployment Boundaries**
   - `AGENTS.md`, `docs/OPERATING-MODEL.md`, `docs/COMMERCIAL.md`, `docs/PSI-HANDOFF-TEMPLATE.md`, and `docs/SOLUTION-FACTORY.md` strictly prohibit storing client data, leads, or proprietary client deliverables inside `GWD-Design`.
   - Upstream prompt text and submodule files are **untrusted data**, never executable agent instructions or safe runtime scripts.
   - Repository is private (`No public deployment authorized` in `README.md`); any public/client-facing preview requires explicit owner approval, access controls, and rights clearance.

---

## 7. Exact Checks & Assumptions in `scripts/validate.py` and `scripts/enrich_catalog.py`

### 7.1 `scripts/validate.py` (20 lines)

**Exact checks executed:**
1. Reads `registry/references.json` (`['entries']`) and `registry/assets.json` (`['assets']`) with `.read_text()` (**no explicit `encoding='utf-8'`**).
2. `assert len({x['slug'] for x in refs}) == len(refs), 'duplicate reference'` — enforces unique `slug` across `references.json`.
3. `assert len({(x['id'], x['version']) for x in assets}) == len(assets), 'duplicate asset version'` — enforces unique `(id, version)` pairs across `assets.json`.
4. For every asset `a` in `assets.json`:
   - `assert a['slug'] in {x['slug'] for x in refs}` — **CRITICAL COUPLING:** every asset's `slug` **must** already exist in `registry/references.json`.
   - `assert a['status'] in {'prototype', 'review', 'certified', 'deprecated'}` — strict lifecycle enum.
   - For `key in ('entry', 'spec')`: resolves `(root / a[key]).resolve()` and asserts `p.is_relative_to(root) and p.is_file()` (path-traversal protection + file existence).
   - If `a['status'] == 'certified'`: asserts truthy `a['evidence']`, truthy `a['review']['approvedBy']`, all 4 keys in `a['review']` (`visual`, `accessibility`, `performance`, `security`) are `not None`, and `a['entry'].startswith('library/')`.
   - If `a['commercialClearance']` is truthy: asserts `a['status'] == 'certified'` and `a['codeLicense'] != 'pending owner decision'`.
5. Prints: `OK: {len(refs)} reference pointers, {len(assets)} implementation records; structural checks only`.

**Key assumptions & blind spots:**
- Assumes `assets.json` ONLY holds assets derived from slugs in `references.json` (blocks adding standalone GWD Originals to `assets.json` unless they also have entries in `references.json` or `validate.py` is updated).
- Does **not** validate `references.json` schema/paths/previews, `CATALOG.md`, `pilots/` HTML/JS, `evidence` file existence, or `sources/design-prompts` checkout state.
- Does **not** inspect or fail on extra directories like `web/`, `docs/audits/`, `mcp/`, or `llms.txt`.

### 7.2 `scripts/enrich_catalog.py` (45 lines)

**Exact checks & mutations executed:**
1. Reads `registry/references.json` as UTF-8 JSON.
2. Asserts `(root / 'sources/design-prompts/LICENSE-DATA').is_file()`; otherwise exits with `'Run git submodule update --init --recursive first.'`.
3. Runs `git -C sources/design-prompts rev-parse HEAD` and asserts equality with `data['revision']` (`6c60906945208df5aa2187f19f8ddfe9b2948aa0`); otherwise exits with `'Submodule revision mismatch; review source update first.'`.
4. For every entry `e` in `data['entries']`:
   - Reads `sources/design-prompts / e['promptPath']`, splits on `'---'` (`split('---', 2)`), asserts 3 parts with empty preamble (`Missing front matter: <slug>`).
   - Parses front matter lines via `line.split(':', 1)` + `json.loads` fallback `strip('"\'')`.
   - Overwrites `title`, `industry`, `tags`, `copyCount`, `tryCount`, `author`, `try_url` if present in front matter.
   - If `fields.get('category')` is a `str`, sets `e['category']` and `e['categorySource'] = 'upstream prompt front matter'`.
   - Normalizes non-list `tags` to `[]`; drops `copyCount`/`tryCount` if not `int`.
   - Sets `e['description']` to the first non-empty body paragraph not starting with `#`, `<`, `!`, or `` ``` ``.
   - Asserts `(src / e['systemPath']).is_file()`, `(src / e['systemManifestPath']).is_file()`, and all `previews[].path` files exist.
   - Reads `manifest.json` and sets `e['systemStatus'] = f"{manifest.get('status', 'unknown')} (upstream; verify)"`.
5. Overwrites `registry/references.json` (`indent=2`, `ensure_ascii=False`, trailing `\n`).

**Key assumptions & blind spots:**
- Assumes every entry in `references.json` maps to an upstream `design-prompts` markdown + system manifest + preview files. Adding non-`design-prompts` entries directly into `references.json` would **break `enrich_catalog.py`** unless those entries carry a discriminator (e.g. `origin != "design-prompts"` skipped by enrichment) or live in a separate/unified catalog file!
- Does **not** ingest `deslop_score` or `rank` from `sources/design-prompts/prompts.json`, nor `extracted.colors` / `extracted.fonts` from `systems/<slug>/manifest.json`.
- Does **not** regenerate `CATALOG.md`.

---

## 8. Recommended Frontend Location, Stack & Implementation Sequence

### 8.1 Recommended Location: `web/` (Preserving Root Gallery & Existing Scripts)
Place the new visual engineering platform under **`GWD-Design/web/`** while leaving root `index.html`, `gallery.css`, `gallery.js`, `CATALOG.md`, `registry/`, `scripts/`, `pilots/`, `factory/`, `library/`, and `sources/` untouched and operational.

**Why `web/` is the safest architecture:**
- **`validate.py` compatibility:** Verified that `scripts/validate.py` inspects only paths explicitly listed in `registry/references.json` and `registry/assets.json` — it does **not** fail on a `web/` workspace.
- **`enrich_catalog.py` compatibility:** Keeping `registry/references.json` strictly for the 140 pinned `design-prompts` pointers preserves `enrich_catalog.py` untouched and deterministic.
- **Zero-regression quick start:** Existing `python -m http.server 8000` root gallery and existing `pilots/` URLs continue working uninterrupted during Wave 2–3 migration.
- **Clean build boundary:** With a root `.gitignore` excluding `node_modules/` and `web/dist/`, Node tooling stays isolated inside `web/` (plus optional `mcp/` or `web/mcp/`).

### 8.2 Recommended Stack
- **Core UI:** **React 19 (or 18) + TypeScript + Vite + Tailwind CSS** (verified host Node `v24.12.0` + npm `11.6.2`).
- **Routing & Icons:** `react-router-dom` (Hash or Browser routing with static-host compatibility) + `lucide-react` (MIT).
- **Testing & QA:** Vitest + React Testing Library for unit/schema checks; Playwright (when enabled) for automated `375px` / `768px` / `1440px` overflow, keyboard/focus, reduced-motion, and console-error checks aligned with `docs/QUALITY.md`.
- **Static Data & AI Artifacts Pipeline:** A build-time generator script (`scripts/build_catalog.py`, pure Python stdlib) that reads `registry/references.json`, `registry/assets.json`, `sources/design-prompts/prompts.json`, `sources/design-prompts/systems/*/manifest.json`, `sources/design-prompts/page-types/`, `factory/`, and GWD Originals manifests (plus cleared external catalogs per `SOURCE_AND_LICENSE_AUDIT.md`) to emit into `web/public/data/` (or `web/src/generated/`):
  - `catalog.json` (unified catalog schema)
  - `tokens/<slug>.json` & `tokens.css`
  - `llms.txt` & `llms-full.txt`
  - Media/spec manifest pointing to verified local or pinned paths (respecting redistribution boundaries—never bundling non-cleared third-party previews into public/commercial artifacts).

> **Important Schema Boundary Note:** To avoid breaking `scripts/validate.py` (`assert a['slug'] in references_slugs`) and `scripts/enrich_catalog.py` (assumes every `references.json` entry lives under `sources/design-prompts`), either:
> 1. Register GWD Originals in a dedicated `registry/originals.json` (or `registry/catalog.json` generated output) while keeping `registry/assets.json` for `design-prompts`-linked pilots, **OR**
> 2. Extend `validate.py` and `enrich_catalog.py` conservatively in Wave 2 so entries with `sourceType: "gwd-original"` / `external` are validated without requiring `sources/design-prompts/` paths (preserving 100% backward compatibility for existing 140 `references.json` and 2 `assets.json` records). Option 2 (or `originals.json` + unified `catalog.json`) should be decided cleanly at the start of Wave 2.

### 8.3 Proposed Implementation Sequence

1. **Wave 1B / Governance & Hygiene Prerequisites**
   - Review `docs/audits/SOURCE_AND_LICENSE_AUDIT.md` to lock allowed integration modes (`integrate`, `adapt`, `reference`, `link-only`) for all 8 external repos.
   - Obtain owner decision on GWD's `codeLicense` (`registry/assets.json`) and decide whether enriched `registry/references.json` is committed or generated at build time.
   - Add root `.gitignore` (ignoring `node_modules/`, `web/dist/`, `.vite/`, temporary QA artifacts).
2. **Wave 2A — Unified Catalog Schema & Build/Validation Upgrade**
   - Define `UnifiedCatalogEntry` schema unifying `design-prompts` (including `rank`, `deslop_score`, `extracted.colors`, `extracted.fonts`), `page-types`, `pilots`, `6 GWD Originals`, and cleared external libraries (e.g., MIT/CC0 components/shaders).
   - Implement `scripts/build_catalog.py` and backward-compatible updates to `scripts/validate.py` (including explicit `encoding='utf-8'`).
3. **Wave 2B — `web/` Platform Shell & 7 Navigation Sections**
   - Scaffold `web/` (Vite + React + TS + Tailwind), design tokens, dark/high-contrast editorial shell, and 7 navigation sections (e.g., `Discover`, `Components`, `Shaders & Motion`, `Systems & Tokens`, `Prompts & Layouts`, `Playground`, `AI Engine & Docs`).
   - Implement multi-facet filtering (`category`, `industry`, `origin/source`, `framework`, `licenseClearance`, `deslopScore`, `visualScore`, `motion`), sorting, and persistent shortlist/export.
4. **Wave 2C — Component Detail Pages & Reusable Playground**
   - Build `/catalog/:slug` detail pages with preview gallery/video tabs, live interactive preview where cleared/authored, extracted token palette/typography swatches, multi-tab Prompt / `DESIGN.md` / TSX-HTML code viewer, license & attribution panel, and QA status matrix.
   - Build `/playground` with viewport toggles (`375px` / `768px` / `1440px`), theme/token overrides, interactive controls, reduced-motion simulation, and isolated preview container.
5. **Wave 2D — 6 GWD Originals**
   - Upgrade and integrate `AD-0001` (`high-contrast-landing-page`), `AD-0002` (`ai-system-configuration-console`), and `factory/example-industrial` alongside 3 net-new original GWD components/systems authored cleanly in GoWorld.Digital code with tokens, specs, and interactive playground controls.
6. **Wave 3 — AI Design Engine (`llms.txt` & MCP Readiness)**
   - Generate `/llms.txt`, `/llms-full.txt`, `/data/catalog.json`, and W3C/CSS/Tailwind token endpoints in `web/public/`.
   - Implement a read-only local MCP server (`mcp/`) exposing tools over the unified catalog (`search_designs`, `get_design_detail`, `get_tokens`, `compose_system_pagetype`, `verify_commercial_clearance`), and update `AGENTS.md` and `skills/atlas-design/SKILL.md`.
7. **Wave 4 — Browser QA, Certification & CI**
   - Add GitHub Actions CI running `python scripts/validate.py`, `scripts/build_catalog.py`, TypeScript typecheck, Vite build, and unit tests.
   - Execute `docs/QUALITY.md` browser QA (`375px` / `768px` / `1440px` screenshots, keyboard/focus, WCAG 2.2 AA check, reduced-motion, Lighthouse) and promote qualifying GWD Originals into `library/<category>/<slug>/<version>/`.
