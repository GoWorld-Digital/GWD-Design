# Editorial Violet SaaS Pricing Matrix (`dp-editorial-violet-saas-pricing-matrix`)

> A light, editorial SaaS pricing page led by a full-width grouped comparison matrix with a sticky 3-plan header, electric-violet accent, and a monthly/annual toggle.

## Metadata
- **ID:** `dp-editorial-violet-saas-pricing-matrix`
- **Slug:** `editorial-violet-saas-pricing-matrix`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/editorial-violet-saas-pricing-matrix/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A light, editorial SaaS pricing page led by a full-width grouped comparison matrix with a sticky 3-plan header, electric-violet accent, and a monthly/annual toggle.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/editorial-violet-saas-pricing-matrix/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/editorial-violet-saas-pricing-matrix/DESIGN.md`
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
{"summary": "A light-mode, editorial SaaS pricing page for a design-prompt library ('Promptbook'). The signature move is its centerpiece: a single full-width feature-COMPARISON MATRIX (a bordered white card with a sticky 3-plan header and feature rows grouped into labeled sections) instead of the usual three floating price cards. Plus a paper-white canvas, near-black ink, a single electric violet accent, a lime-on-black logo mark, and a Space Grotesk / Inter / JetBrains Mono type stack. Copy structure: pill eyebrow, two-line display headline, sub, monthly/annual toggle, the matrix, then a two-column FAQ and a slim footer.", "style": {"description": "Clean, premium, editorial light theme. Off-white 'paper' page (#fbfbfa) with a very subtle dot-grain texture in the hero, hairline warm-grey borders (#eceae5) everywhere to draw the grid, near-black 'ink' text, and ONE saturated accent: electric violet (#5b4af0). The Pro/featured column is washed in a pale violet tint (violet-soft #efedfd). The logo mark is the one high-contrast pop: a black rounded square with a LIME (#c9f24a) sparkle glyph. Numbers use tabular-nums. Generous whitespace, restrained shadows (one soft violet-tinted glow on the featured card/matrix).", "prompt": "Build a light, editorial pricing page. Palette: page background paper off-white #fbfbfa; primary text ink-900 #0f1115; secondary inks #2b3038 (ink-700), #4a525f (ink-600), #6b7480 (ink-500), #9aa2ad (ink-400); hairline borders/dividers line #eceae5; cards/surfaces pure white #ffffff. Single accent = electric violet #5b4af0 (DEFAULT), with #efedfd (violet-soft) as a pale tint fill and #4536c4 (violet-deep) for hover/emphasis text. Reserve lime #c9f24a only for the sparkle glyph inside the black logo square. Typography: display/headlines in 'Space Grotesk' 700 with tight tracking (-0.02em), body/UI in 'Inter' (weights 400-700, note the unusual 450 and 500 micro-weights), and all data/section-eyebrows in 'JetBrains Mono' (uppercase, letter-spacing ~0.14em for section labels). Use tabular-nums on every price and quantity. Apply antialiasing and optimizeLegibility. Keep shadows almost invisible except one soft violet-tinted drop glow (box-shadow: 0 1px 2px rgba(15,17,21,.04), 0 12px 34px -16px rgba(91,74,240,.35)) on the featured surface. Add a faint radial dot-grain (radial-gradient dots, 22px grid, ~3.5% black) only behind the hero, plus a blurred violet-soft glow blob above the headline."}, "layout_and_structure": {"description": "Frameless, fully responsive web page on an off-white canvas, max content width ~1180px, generous horizontal padding. Vertical flow: sticky top nav -> hero (eyebrow pill, two-line headline, sub, billing toggle) -> the comparison matrix (the hero of the page) -> two-column FAQ -> slim footer. The matrix is the defining element: on md+ it is ONE bordered white card laid out as a CSS grid with a 1.35fr label column + three equal plan columns, a header row that sticks under the nav, and feature rows split into mono-labeled groups; below md it REFLOWS into three stacked plan cards (each plan's features become a bulleted check-list). Cards/columns reflow 3 -> 2 -> 1 across breakpoints; nav stays sticky.", "prompts": [{"part": "Sticky top nav", "prompt": "Sticky header (top:0, z-50) with a translucent paper background (paper/85) and backdrop-blur, a single bottom hairline border. Inside, a 1180px-max flex row, 64px tall: LEFT = logo lockup (8x8 black rounded square holding a lime sparkle icon + 'Promptbook' in Space Grotesk 700, 19px) followed by a horizontal nav (hidden below lg) of small 14px ink-600 links — 'Library' and 'Resources' each with a tiny caret, 'Showcase', and the current 'Pricing' shown in darker ink-900 500. RIGHT = a ghost 'Log in' text link (hidden on xs) and a solid black 'Start free' pill button (rounded-lg, white text, hover to ink-800)."}, {"part": "Hero / headline", "prompt": "Centered hero on the grain texture with the blurred violet glow blob above. Top: a rounded-full white pill with a hairline border and a tiny solid violet dot, reading '12,400+ design prompts, ready to remix'. Then a Space Grotesk 700 headline ~40px (54px on md), tight leading (1.06) and tracking (-0.02em), in two lines: 'Pricing that scales with / how much you ship.' Below, a ~16px ink-600 sub: 'Start with the open library for free. Upgrade when you want unlimited generations, private collections, and team workspaces.' All centered, constrained to ~680px / ~540px max widths."}, {"part": "Monthly / Annual billing toggle", "prompt": "Below the sub, a centered inline control: a rounded-full white segmented toggle (hairline border, p-1) with two pills 'Monthly' and 'Annual' — the active one is solid black with white text, the inactive is plain ink-500. Next to it, a small violet-soft pill with a tag icon reading 'Save 20%' in violet-deep 600. Wire it so toggling swaps the Pro/Team prices live: Annual shows $15 (Pro) / $39 (Team), Monthly shows $19 / $49, updating every price elem

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Editorial Violet SaaS Pricing Matrix

- **Source:** `sergiomonteiro-atlas/design-prompts` (`editorial-violet-saas-pricing-matrix`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A light, editorial SaaS pricing page led by a full-width grouped comparison matrix with a sticky 3-plan header, electric-violet accent, and a monthly/annual toggle.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#fbfbfa`, `#eceae5`, `#5b4af0`, `#efedfd`, `#c9f24a`, `#0f1115`, `#2b3038`, `#4a525f`, `#6b7480`, `#9aa2ad`
- **Fonts:** `Space Grotesk`, `Inter`, `JetBrains Mono` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Editorial Violet SaaS Pricing Matrix

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`editorial-violet-saas-pricing-matrix`](../../prompts/editorial-violet-saas-pricing-matrix/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Clean, premium, editorial light theme. Off-white 'paper' page (#fbfbfa) with a very subtle dot-grain texture in the hero, hairline warm-grey borders (#eceae5) everywhere to draw the grid, near-black 'ink' text, and ONE saturated accent: electric violet (#5b4af0). The Pro/featured column is washed in a pale violet tint (violet-soft #efedfd). The logo mark is the one high-contrast pop: a black rounded square with a LIME (#c9f24a) sparkle glyph. Numbers use tabular-nums. Generous whitespace, restrained shadows (one soft violet-tinted glow on the featured card/matrix).

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#fbfbfa`
- `#eceae5`
- `#5b4af0`
- `#efedfd`
- `#c9f24a`
- `#0f1115`
- `#2b3038`
- `#4a525f`
- `#6b7480`
- `#9aa2ad`
- `#ffffff`
- `#4536c4`

## 3. Typography

- `Space Grotesk`
- `Inter`
- `JetBrains Mono`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Build a light, editorial pricing page. Palette: page background paper off-white #fbfbfa; primary text ink-900 #0f1115; secondary inks #2b3038 (ink-700), #4a525f (ink-600), #6b7480 (ink-500), #9aa2ad (ink-400); hairline borders/dividers line #eceae5; cards/surfaces pure white #ffffff. Single accent = electric violet #5b4af0 (DEFAULT), with #efedfd (violet-soft) as a pale tint fill and #4536c4 (violet-deep) for hover/emphasis text. Reserve lime #c9f24a only for the sparkle glyph inside the black logo square. Typography: display/headlines in 'Space Grotesk' 700 with tight tracking (-0.02em), body/UI in 'Inter' (weights 400-700, note the unusual 450 and 500 micro-weights), and all data/section-eyebrows in 'JetBrains Mono' (uppercase, letter-spacing ~0.14em for section labels). Use tabular-nums on every price and quantity. Apply antialiasing and optimizeLegibility. Keep shadows almost invis
