# Tablekit — The data table your team actually wants to live in (`dp-tablekit-the-data-table-your-team-actually-wants-to-live-in`)

> Dense light-mode admin data table (Tablekit): blurred sticky nav, dotted-grid hero, a cobalt-on-white panel with a filter bar, bulk-action bar, sticky-header scroll table with colored…

## Metadata
- **ID:** `dp-tablekit-the-data-table-your-team-actually-wants-to-live-in`
- **Slug:** `tablekit-the-data-table-your-team-actually-wants-to-live-in`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Dashboards
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/tablekit-the-data-table-your-team-actually-wants-to-live-in/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Dense light-mode admin data table (Tablekit): blurred sticky nav, dotted-grid hero, a cobalt-on-white panel with a filter bar, bulk-action bar, sticky-header scroll table with colored status/priority/type badges and avatar chips, and a full pagination footer.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/tablekit-the-data-table-your-team-actually-wants-to-live-in/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/tablekit-the-data-table-your-team-actually-wants-to-live-in/DESIGN.md`
**Configuration:** Verify or replace any commercial font names with open OFL fonts; replace reference preview media with GWD-rendered captures.

### Usage Example
```tsx
// Feed aiPrompt into a GWD coding agent paired with an approved DesignSystemEntry.
```

### Requirements
- Implement independently in clean-room code
- Do not redistribute upstream preview.* media in commercial packs

## AI Implementation Prompt
```text
{"summary": "A dense, light-mode admin data table app (\"Tablekit\") in a cobalt-on-white system: a blurred sticky top nav, a grid-dot hero with a big tracking-tight headline, then a centered table panel with a filter/search bar, a cobalt bulk-action bar, a scroll-area table with a sticky header, colored type/status/priority badges, avatar chips, and a full pagination footer. The look is a polished Linear/shadcn-tasks aesthetic: tabular-nums data, tight type, soft shadows, rounded-2xl panel.", "style": {"description": "Light, dense SaaS-admin aesthetic. Cobalt accent on a near-white canvas, Inter throughout with tabular numerals and tight letter-spacing, soft layered shadows, generous rounding on the panel but tight rounding on controls. Status conveyed by semantic color (cobalt/amber/violet/slate/emerald/rose) on pale tinted badge fills.", "prompt": "Design system: light mode, page background #f8fafc, primary ink text #0f172a. Accent is a cobalt ramp: 50 #eef4ff, 100 #dbe6ff, 200 #bdd1ff, 300 #93b4ff, 400 #608dff, 500 #3b6bff, 600 #2563eb (primary buttons/brand), 700 #1d4ed8 (hover), 800 #1e40af (dark text on tint). Neutral text uses Tailwind slate (slate-400 #94a3b8, slate-500 #64748b, slate-600 #475569) plus a custom muted-uppercase slate-450 #7c899c for table headers. Borders are slate-200 (#e2e8f0). Semantic badge colors: amber (Bug), violet (Docs), slate (Chore), emerald (Done), rose (High priority / Delete). Typeface: Inter (weights 400/450/500/600/700/800), -webkit-font-smoothing antialiased, font-feature-settings 'cv05' 1,'ss01' 1,'tnum' 1; numeric/data cells use tabular-nums. Letter-spacing -0.012em on headings ('tightish'). Shadows: card = 0 1px 2px rgba(15,23,42,.04), 0 1px 3px rgba(15,23,42,.06); panel = 0 1px 3px rgba(15,23,42,.06), 0 8px 24px -12px rgba(15,23,42,.12); a glowing cobalt 'pop' shadow 0 10px 30px -10px rgba(37,99,235,.35) on primary buttons. Rounding: panel rounded-2xl, controls/buttons rounded-lg, badges rounded-md, avatars/pills rounded-full. Icons: Lucide line icons (1.5–2px stroke) at 13–16px. Custom thin checkbox (15px, 1.5px slate-300 border, fills cobalt-600 when checked, supports an indeterminate dash state). Selection color #bdd1ff."}, "layout_and_structure": {"description": "Single-column, max-width 1240px centered. Vertical flow: sticky nav (56px) -> full-bleed hero with dotted grid + masked fade -> centered <main> holding a section heading row and one large rounded panel that stacks filter bar / bulk-action bar / scrollable sticky-header table / pagination footer -> a slim page footer. Table is horizontally min-width 760px and scrolls inside a max-height 560px scroll container so the header stays sticky.", "prompts": [{"part": "Sticky nav", "prompt": "Sticky top header (h-14, ~56px), white at 80% opacity with backdrop-blur (saturate(180%) blur(12px)) and a slate-200 bottom border. Left: a 28px cobalt-600 rounded-8px logo tile with a white table-2 Lucide icon + glowing pop shadow, the wordmark 'Tablekit' in 15px font-700 tightish, and a small uppercase 'Beta' pill (cobalt-50 fill, cobalt-200 border, cobalt-700 text). Center (md+): text nav links Tasks/Views/Automations/Docs in 13.5px slate-600, active link is ink with a slate-100 hover chip. Right: a search input (h-8, slate-50 fill, search icon left, a ⌘K kbd chip right; lg+ only), a 32px ghost bell icon button, a cobalt-600 'New task' primary button with a plus icon and pop shadow, and a 32px gradient avatar circle 'TM' (cobalt-500->700) ringed white."}, {"part": "Hero", "prompt": "Full-bleed white hero with a subtle dotted grid background (radial cobalt dots at 22px spacing) masked to fade out toward the bottom, plus a soft blurred cobalt-200 blob top-right. Inside the 1240px container (py-12 to py-16): a small status row (white pill with green dot + '2,184 tasks synced', a separator dot, 'Updated 2 min ago'), then a large headline 'The data table your team actually wants to live in.' at 34px scaling to 44px, font-800, leading-1.08, tracking-tightish. Below: a 15px slate-600 subhead, then two CTAs: primary cobalt-600 'Open the workspace' (arrow-right icon, pop shadow) and a white outlined 'Watch 90s demo' (play icon in cobalt, card shadow)."}, {"part": "Table heading row", "prompt": "Above the panel, a flex row: left = 'Tasks' (20px font-700 tightish) with a 13px slate-500 subtitle 'Here is a list of your tasks for this cycle.'; right = a white outlined 'Export' button (download icon) and a cobalt-600 'New task' primary button (plus icon)."}, {"part": "Filter / search bar", "prompt": "Top strip of the panel (slate-50/60 fill, bottom slate-200 border): a 'Filter tasks…' search input (search icon left), two dashed-border filter buttons 'Status' (circle-dashed icon, with two cobalt-50 chip facets 'In Progress'/'Todo') and 'Priority' (signal icon), a ghost 'Reset' x button, then pushed right: a small segmented view toggle (rows-3 active on cobalt-600 white / layout-grid inactive) and a white 'View' button with sliders i

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Tablekit — The data table your team actually wants to live in

- **Source:** `sergiomonteiro-atlas/design-prompts` (`tablekit-the-data-table-your-team-actually-wants-to-live-in`, pinned `6c609069`)
- **Category:** Dashboards (mapped: `Dashboards`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Dense light-mode admin data table (Tablekit): blurred sticky nav, dotted-grid hero, a cobalt-on-white panel with a filter bar, bulk-action bar, sticky-header scroll table with colored status/priority/type badges and avatar chips, and a full pagination footer.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f8fafc`, `#0f172a`, `#eef4ff`, `#dbe6ff`, `#bdd1ff`, `#93b4ff`, `#608dff`, `#3b6bff`, `#2563eb`, `#1d4ed8`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Tablekit — The data table your team actually wants to live in

> Category: Dashboards  ·  Industry: SaaS
> Auto-scaffolded from prompt [`tablekit-the-data-table-your-team-actually-wants-to-live-in`](../../prompts/tablekit-the-data-table-your-team-actually-wants-to-live-in/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Light, dense SaaS-admin aesthetic. Cobalt accent on a near-white canvas, Inter throughout with tabular numerals and tight letter-spacing, soft layered shadows, generous rounding on the panel but tight rounding on controls. Status conveyed by semantic color (cobalt/amber/violet/slate/emerald/rose) on pale tinted badge fills.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f8fafc`
- `#0f172a`
- `#eef4ff`
- `#dbe6ff`
- `#bdd1ff`
- `#93b4ff`
- `#608dff`
- `#3b6bff`
- `#2563eb`
- `#1d4ed8`
- `#1e40af`
- `#94a3b8`
- `#64748b`
- `#475569`
- `#7c899c`
- `#e2e8f0`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design system: light mode, page background #f8fafc, primary ink text #0f172a. Accent is a cobalt ramp: 50 #eef4ff, 100 #dbe6ff, 200 #bdd1ff, 300 #93b4ff, 400 #608dff, 500 #3b6bff, 600 #2563eb (primary buttons/brand), 700 #1d4ed8 (hover), 800 #1e40af (dark text on tint). Neutral text uses Tailwind slate (slate-400 #94a3b8, slate-500 #64748b, slate-600 #475569) plus a custom muted-uppercase slate-450 #7c899c for table headers. Borders are slate-200 (#e2e8f0). Semantic badge colors: amber (Bug), violet (Docs), slate (Chore), emerald (Done), rose (High priority / Delete). Typeface: Inter (weights 400/450/500/600/700/800), -webkit-font-smoothing antialiased, font-feature-settings 'cv05' 1,'ss01' 1,'tnum' 1; numeric/data cells use tabular-nums. Letter-spacing -0.012em on headings ('tightish'). Shadows: card = 0 1px 2px rgba(15,23,42,.04), 0 1px 3px rgba(15,23,42,.06); panel = 0 1px 3px rgba(15 …

## 5. Layout

Single-column, max-width 1240px centered. Vertical flow: sticky nav (56px) -> full-bleed hero with dotted grid + masked fade
