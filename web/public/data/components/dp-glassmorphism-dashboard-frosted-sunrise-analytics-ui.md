# Glassmorphism Dashboard: Frosted Sunrise Analytics UI (`dp-glassmorphism-dashboard-frosted-sunrise-analytics-ui`)

> A light, warm, high-contrast glassmorphism SaaS analytics dashboard (desktop). Frosted white glass cards with backdrop-blur, a hairline white border and a soft shadow float over a warm…

## Metadata
- **ID:** `dp-glassmorphism-dashboard-frosted-sunrise-analytics-ui`
- **Slug:** `glassmorphism-dashboard-frosted-sunrise-analytics-ui`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Dashboards
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/glassmorphism-dashboard-frosted-sunrise-analytics-ui/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A light, warm, high-contrast glassmorphism SaaS analytics dashboard (desktop). Frosted white glass cards with backdrop-blur, a hairline white border and a soft shadow float over a warm *sunrise* aurora gradient (peach to coral to amber, with a soft rose corner). Text is near-black ink for strong contrast, and a single saturated coral is the only accent. Layout: a compact left icon rail, a top bar with search + date range + notifications + avatar, a row of four KPI stat cards (big mono numbers, trend-delta pills, tiny sparklines), a large inline-SVG area chart with a dashed last-year comparison line, a donut traffic-source card, a scannable transactions data table with status pills, and a monthly-goal radial with progress bars. Typography pairs Space Grotesk (display) with Inter (body) and JetBrains Mono (numerals). The airy, warm alternative to a dark glass dashboard.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/glassmorphism-dashboard-frosted-sunrise-analytics-ui/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/glassmorphism-dashboard-frosted-sunrise-analytics-ui/DESIGN.md`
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
{
  "summary": "A light, warm, high-contrast glassmorphism analytics dashboard for a SaaS/admin product, rendered as a real desktop web screen (no device frame). Frosted-white glass cards (semi-transparent white with backdrop-blur, a 1px white border and a soft warm shadow) float over a warm SUNRISE aurora background built from layered radial gradients: peach and soft amber at the top corners, coral on the right, a soft rose glow bottom-left, over a pale peach base. All text is near-black ink (#1c1512) for WCAG-safe contrast on the glass, with one saturated coral (#f2521b) as the single accent. The frame is a compact LEFT ICON RAIL (rounded glass, a coral gradient logo mark on top, a vertical stack of inline-SVG nav icons where the active one is a solid coral rounded-square, and a help icon + avatar pinned to the bottom). To its right, a glass TOP BAR holds the page title + greeting, a glass search field with a hint key, a 'Last 30 days' date-range pill, a notification bell with a coral dot, and an avatar chip. Below the top bar: a row of four KPI STAT CARDS (each = a tinted icon chip, a trend-delta pill in green for up / rose for down, a small label, a big mono number, and a tiny coloured sparkline). Then a two-thirds / one-third row: a large REVENUE AREA CHART drawn in inline SVG (soft coral gradient fill under a smooth line, faint horizontal gridlines, a dashed amber last-year comparison line, month labels, and highlighted end points) beside a TRAFFIC-SOURCE DONUT (SVG ring segments in coral/amber/rose/tan, a centred total, and a labelled legend with percentages). The bottom row pairs a RECENT-TRANSACTIONS TABLE (avatar + name + email, plan, date, a coloured status pill, right-aligned mono amount) with a MONTHLY-GOAL card (a coral radial progress ring with a big percentage, plus labelled progress bars). Everything is airy, glassy, and warm — the light counterpart to a dark glass dashboard.",
  "style": {
    "description": "Warm, airy, high-contrast glassmorphism. The signature is frosted-WHITE glass (not dark glass) over a warm SUNRISE aurora, so it reads bright and premium instead of moody. Cards are semi-transparent white (linear-gradient from ~0.74 to ~0.56 alpha) with backdrop-blur ~22px and saturate(150%), a 1px near-white border, an inset top highlight, and a soft warm-brown shadow — they look like frosted glass panes lit from behind. The background is a multi-stop radial aurora: peach (#ffd9a8) top-left, coral (#ff9d7a) top-right, warm amber bottom-right, a soft rose (#ff8fa0) bottom-left, over a pale peach base — plus a faint blurred coral/amber bloom layer. Ink is near-black #1c1512 for headings and numbers, #5c5049 for secondary text, #8a7768 for muted labels; the ONE accent is a saturated coral #f2521b (with a deeper #d8410f and a warm amber #ef8f2a as supporting hues, and rose #fb7185 only for negative/decorative). Status uses emerald for positive, rose for negative. Type pairs a grotesk DISPLAY face (Space Grotesk) for headings with a clean sans (Inter) for body and a MONO (JetBrains Mono, tabular figures) for every number, which gives the data a precise, engineered feel. Generous rounding (rounded-3xl cards, rounded-2xl chips/buttons), soft shadows, and small coloured pills. ABSOLUTELY no indigo/violet/blue gradient — the warmth is the identity.",
    "prompt": "Design a LIGHT, warm, high-contrast glassmorphism dashboard. Float frosted-WHITE glass cards over a warm SUNRISE aurora background — do NOT use a dark glass or any indigo/violet/blue gradient. Build the background from layered radial-gradients: peach #ffd9a8 top-left, coral #ff9d7a top-right, warm amber bottom-right, soft rose #ff8fa0 bottom-left, over a pale peach base (#fff2e6 to #ffd9c4), plus a faint blurred coral/amber bloom. Make every card semi-transparent white (linear-gradient rgba(255,255,255,0.74) to 0.56) with backdrop-filter blur(22px) saturate(150%), a 1px rgba(255,255,255,0.78) border, an inset top highlight, and a soft warm shadow (rgba(120,60,20,0.28)). Use near-black ink #1c1512 for headings/numbers, #5c5049 secondary, #8a7768 muted; ONE saturated accent coral #f2521b (deeper #d8410f, supporting amber #ef8f2a; rose #fb7185 only for negatives). Keep all functional text and icons at WCAG ~4.5:1 on the glass. Pair Space Grotesk (display headings) + Inter (body) + JetBrains Mono with tabular figures for ALL numbers. Round cards to rounded-3xl and chips/buttons to rounded-2xl, use soft shadows and small coloured status pills, and keep the whole thing airy and bright."
  },
  "layout_and_structure": {
    "description": "A gap-separated glass layout on the aurora: a slim sticky LEFT ICON RAIL, and to its right a MAIN column of a sticky top bar, a 4-up KPI row, a 2/3 + 1/3 chart+donut row, and a 2/3 + 1/3 table+goal row. Desktop uses a 4-col KPI grid and 3-col content grid (chart/table span 2). At ~1024 the KPI grid drops to 2 columns and the content rows stack to full-width; at mobile the rail hides and everything is on

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Glassmorphism Dashboard: Frosted Sunrise Analytics UI

- **Source:** `sergiomonteiro-atlas/design-prompts` (`glassmorphism-dashboard-frosted-sunrise-analytics-ui`, pinned `6c609069`)
- **Category:** Dashboards (mapped: `Dashboards`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A light, warm, high-contrast glassmorphism SaaS analytics dashboard (desktop). Frosted white glass cards with backdrop-blur, a hairline white border and a soft shadow float over a warm *sunrise* aurora gradient (peach to coral to amber, with a soft rose corner). Text is near-black ink for strong contrast, and a single saturated coral is the only accent. Layout: a compact left icon rail, a top bar with search + date range + notifications + avatar, a row of four KPI stat cards (big mono numbers, trend-delta pills, tiny sparklines), a large inline-SVG area chart with a dashed last-year comparison line, a donut traffic-source card, a scannable transactions data table with status pills, and a monthly-goal radial with progress bars. Typography pairs Space Grotesk (display) with Inter (body) and JetBrains Mono (numerals). The airy, warm alternative to a dark glass dashboard.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#ffd9a8`, `#ff9d7a`, `#ff8fa0`, `#1c1512`, `#5c5049`, `#8a7768`, `#f2521b`, `#d8410f`, `#ef8f2a`, `#fb7185`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Glassmorphism Dashboard: Frosted Sunrise Analytics UI

> Category: Dashboards  ·  Industry: SaaS
> Auto-scaffolded from prompt [`glassmorphism-dashboard-frosted-sunrise-analytics-ui`](../../prompts/glassmorphism-dashboard-frosted-sunrise-analytics-ui/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm, airy, high-contrast glassmorphism. The signature is frosted-WHITE glass (not dark glass) over a warm SUNRISE aurora, so it reads bright and premium instead of moody. Cards are semi-transparent white (linear-gradient from ~0.74 to ~0.56 alpha) with backdrop-blur ~22px and saturate(150%), a 1px near-white border, an inset top highlight, and a soft warm-brown shadow — they look like frosted glass panes lit from behind. The background is a multi-stop radial aurora: peach (#ffd9a8) top-left, coral (#ff9d7a) top-right, warm amber bottom-right, a soft rose (#ff8fa0) bottom-left, over a pale peach base — plus a faint blurred coral/amber bloom layer. Ink is near-black #1c1512 for headings and numbers, #5c5049 for secondary text, #8a7768 for muted labels; the ONE accent is a saturated coral #f2521b (with a deeper #d8410f and a warm amber #ef8f2a as supporting hues, and rose #fb7185 only for negative/decorative). Status uses emerald for positive, rose for negative. Type pairs a grotesk DISPLAY face (Space Grotesk) for headings with a clean sans (Inter) for body and a MONO (JetBrains Mono, tabular figures) for every number, which gives the data a precise, engineered feel. Generous rounding (rounded-3xl cards, rounded-2xl chips/buttons), soft shadows, and small coloured pills. ABSOLUTELY no indigo/violet/blue gradient — the warmth is the identity.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#ffd9a8`
- `#ff9d7a`
- `#ff8fa0`
- `#1c1512`
- `#5c5049`
- `#8a7768`
- `#f2521b`
- `#d8410f`
- `#ef8f2a`
- `#fb7185`
- `#fff2e6`
- `#ffd9c4`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a LIGHT, warm, high-contrast glassmorphism dashboard. Float frosted-W
