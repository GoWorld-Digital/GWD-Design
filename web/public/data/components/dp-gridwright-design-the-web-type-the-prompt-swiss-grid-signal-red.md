# Gridwright — Design the web, type the prompt (Swiss Grid / Signal Red) (`dp-gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red`)

> A Swiss-grid SaaS marketing homepage: stark white paper, near-black ink, one signal-red accent, an oversized two-line hero, an embedded prompt-to-canvas product mock, a hover-invert feature…

## Metadata
- **ID:** `dp-gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red`
- **Slug:** `gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A Swiss-grid SaaS marketing homepage: stark white paper, near-black ink, one signal-red accent, an oversized two-line hero, an embedded prompt-to-canvas product mock, a hover-invert feature grid, a dark variant-tile workflow split, a 3-tier pricing block with an inverted Pro card, and a hairline-celled mega footer.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red/DESIGN.md`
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
{"summary": "Build a Swiss-grid SaaS marketing homepage on a stark white paper canvas with near-black ink type and a single signal-red accent. The whole page is a visible 12-column grid drawn with 1px hairlines: a sticky nav, an oversized two-line hero, an embedded 'canvas' product mock (prompt rail + artboard), a trusted-by logo strip, a 6-cell feature grid that inverts to black on hover, a dark workflow split with a 6-tile variant grid, a 4-up stats row, a 3-tier pricing block with one inverted dark Pro card, a full-bleed signal-red CTA band, and a hairline-celled mega footer.", "style": {"description": "International Typographic Style (Swiss design) for a developer tool: pure white paper, near-black ink, and exactly one signal red used surgically for the accent word, primary CTAs, indicator dots, the Popular badge and the CTA band. The page is built as an explicit 12-column grid where every section sits inside drawn 1px hairlines, so the structure itself is the decoration. Inter does all the work across nine weights, set very tight on display type; tabular numbers for stats and prices; uppercase wide-tracked micro-labels and a mono register for metadata. No gradients, no shadows, no rounded corners. Black-on-white that flips to white-on-black on hover and in the Pro/workflow/CTA panels.", "prompt": "Swiss / International Typographic Style, stark and grid-driven. Palette is three tokens only: ink #0a0a0a (near-black, all primary text + dark panels), paper #ffffff (page + inverted text), and signal #ff3b30 (the single accent: hero accent word 'prompt.', primary CTAs, the New chip, indicator dots, the Popular badge, stat unit marks, the full CTA band, and ::selection background with white text). Hairlines are the system: light hairline rgba(10,10,10,0.12) on white, dark hairline rgba(255,255,255,0.14) on the black panels, applied as top/bottom/left/right 1px borders to draw every cell. Secondary surface is #fafafa (artboard well) and #111 (mini variant tiles inside the dark split). Text uses graded ink opacity: body ink/70, muted ink/55-60, micro ink/35-45; on dark panels paper/55-80. Typography: Inter only (Google Fonts, weights 300-900), font-extrabold/900 for all display. Tracking classes: tt = -0.02em, tt-tight = -0.045em (giant headlines, set leading 0.92), tt-wide = 0.22em uppercase (eyebrows, micro-labels). font-mono register (ui monospace) for metadata like '12-col / 1240', section run-labels and footer copyright; tabular-nums for stats, prices and step numbers. Strictly NO gradients, NO drop shadows, NO border-radius (only the tiny indicator dots are rounded-full). Mood: precise, editorial, engineered, confident; the visible grid IS the aesthetic."}, "layout_and_structure": {"description": "A max-w-[1240px] container with px-6, and a reusable 12-column grid (grid-template-columns: repeat(12,1fr)) that every section snaps to. Sections are separated and bounded by 1px hairlines (hair-t/b/l/r) so the page reads as one continuous ledger of cells. The hero, feature grid, dark split, stats, pricing and footer all reuse the same column math and hairline cells. Responsive: the 12-col layout collapses to col-span-12 stacks on mobile, feature grid goes 1->2->3 columns, footer link columns go 4-up to 2-up, hero CTAs and sub-copy reflow under the headline.", "prompts": [{"part": "Sticky nav", "prompt": "position: sticky, top 0, z-50, bg paper at 90% with backdrop-blur-md and a bottom hairline. Inside the 1240 container, a 12-col grid, h-16, items-center: logo (col-span-3) = a 24px ink square containing a 10px signal-red square, then 'Gridwright' in extrabold tt-tight 15px. Center nav (col-span-6, justify-center, hidden on mobile) = 5 medium 13px links (Product, Library, Customers, Pricing, Docs) in ink/70 with hover:text-ink. Right (col-span-3, justify-end) = a 'Sign in' text link plus a solid ink 'Start free' button with a lucide:arrow-right that hover:bg-signal and nudges the arrow on hover."}, {"part": "Hero", "prompt": "Section with a bottom hairline and a faint full-bleed 28px square baseline grid behind (mark-grid at opacity 0.5). col-span-12, pt-20/28 pb-14/20. Eyebrow row: a hairline-bounded pill 'New | v3 / Canvas + agent' with the 'New' tag on a signal-red chip, plus a muted mono label 'SaaS Website Design'. Oversized two-line headline in tt-tight extrabold, leading 0.92, fluid 12vw up to 124px: line 1 'Design the web,' / line 2 'type the ' + signal-red 'prompt.'. Sub row is a nested 12-col grid: a 5-col light-weight 18px paragraph on the left, and on the right (col-start-9, 4-col, justify-end) two buttons: solid signal-red 'Start designing' (hover:bg-ink) and a hairline-outlined 'Watch demo' with a lucide:play (hover inverts to ink/paper)."}, {"part": "Embedded canvas product mock", "prompt": "Inside the container, a paper card bounded by top/left/right hairlines simulating the app canvas. Toolbar row (12-col, bottom hairline): left 'untitled / landing-v4' label + mono '12-col / 1240'; right has mon

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Gridwright — Design the web, type the prompt (Swiss Grid / Signal Red)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A Swiss-grid SaaS marketing homepage: stark white paper, near-black ink, one signal-red accent, an oversized two-line hero, an embedded prompt-to-canvas product mock, a hover-invert feature grid, a dark variant-tile workflow split, a 3-tier pricing block with an inverted Pro card, and a hairline-celled mega footer.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#0a0a0a`, `#ffffff`, `#ff3b30`, `#fafafa`, `#111`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Gridwright — Design the web, type the prompt (Swiss Grid / Signal Red)

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red`](../../prompts/gridwright-design-the-web-type-the-prompt-swiss-grid-signal-red/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

International Typographic Style (Swiss design) for a developer tool: pure white paper, near-black ink, and exactly one signal red used surgically for the accent word, primary CTAs, indicator dots, the Popular badge and the CTA band. The page is built as an explicit 12-column grid where every section sits inside drawn 1px hairlines, so the structure itself is the decoration. Inter does all the work across nine weights, set very tight on display type; tabular numbers for stats and prices; uppercase wide-tracked micro-labels and a mono register for metadata. No gradients, no shadows, no rounded corners. Black-on-white that flips to white-on-black on hover and in the Pro/workflow/CTA panels.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#0a0a0a`
- `#ffffff`
- `#ff3b30`
- `#fafafa`
- `#111`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Swiss / International Typographic Style, stark and grid-driven. Palette is three tokens only: ink #0a0a0a (near-black, all primary text + dark panels), paper #ffffff (page + inverted text), and signal #ff3b30 (the single accent: hero accent word 'prompt.', primary CTAs, the New chip, indicator dots, the Popular badge, stat unit marks, the full CTA band, and ::selection background with white text). Hairlines are the system: light hairline rgba(10,10,10,0.12) on white, dark hairline rgba(255,255,255,0.14) on the black panels, applied as top/bottom/left/right 1px borders to draw every cell. Secondary surface is #fafafa (artboard well) and #111 (mini variant tiles inside the dark split). Text uses graded ink opacity: body ink/70, muted ink/55-60, micro ink/35-45; on dark pane
