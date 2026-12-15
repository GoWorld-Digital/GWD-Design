# Electric Dark Usage-Based Pricing Calculator (`dp-electric-dark-usage-based-pricing-calculator-20e556`)

> An electric dark dev-tool pricing page built around an interactive slider calculator that live-computes included quota plus tiered pay-as-you-go overage, with a lime accent, a highlighted…

## Metadata
- **ID:** `dp-electric-dark-usage-based-pricing-calculator-20e556`
- **Slug:** `electric-dark-usage-based-pricing-calculator-20e556`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/electric-dark-usage-based-pricing-calculator-20e556/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
An electric dark dev-tool pricing page built around an interactive slider calculator that live-computes included quota plus tiered pay-as-you-go overage, with a lime accent, a highlighted plan card row, and an FAQ accordion.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/electric-dark-usage-based-pricing-calculator-20e556/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/electric-dark-usage-based-pricing-calculator-20e556/DESIGN.md`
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
{"summary": "An electric dark, developer-tool pricing page anchored by an interactive usage-based cost calculator: a near-black UI with a faint engineering grid, soft iris/lime radial glows, and a giant rounded calculator panel where a lime range slider, a Studio/Scale tier toggle, and a monthly/annual switch drive a live volume readout, a highlighted pay-as-you-go rate table, and a sticky estimate card. Below it a 3-tier comparison card row (one highlighted 'Most popular' card) and a minimal FAQ accordion. The transferable value is the look (electric dark + lime accent + mono numerals) plus the usage-based-pricing structure (included quota + tiered overage calculator).", "style": {"description": "Electric dark dev-tool aesthetic: deep ink/near-black backgrounds with a subtle white engineering grid and dual radial glows (violet iris + acid lime), high-contrast white headings in a geometric display face, lime as the single high-energy accent, and JetBrains Mono for all numbers/prices to read like a console. Cards are large-radius panels with hairline borders and deep, soft drop shadows.", "prompt": "Use a dark, high-contrast 'electric dev-tool' palette. Exact colors: page/base background ink #0B0C12; panel surface #11131C; card surface #161927 (and translucent #161927 at ~40% for secondary cards); hairline borders #232739 (line); muted text #8A90A6 (mute); soft body text #B6BBD0 (soft); pure #FFFFFF for headings; primary accent lime #C6F24E (CTAs, slider thumb/track-fill, highlights, check icons); secondary accent iris violet #7C6CFF with a darker #5B4BE0, used in low-opacity gradient washes and active table-row tints. Selection highlight = lime background with ink text. Background texture: a faint white engineering grid (linear-gradient lines at ~3.5% white, 56px x 56px cells) plus two soft radial glows up top \u2014 a violet glow (~rgba(124,108,255,0.22)) centered and a lime glow (~rgba(198,242,78,0.10)) upper-right. Fonts: display/headings 'Space Grotesk' (weights 600-700, tight tracking); body/UI 'Inter' (400-600); ALL numerals, prices, and tabular data in 'JetBrains Mono'. Use large border radii (xl-3xl), thin #232739 dividers, and a deep soft shadow on the main calculator panel (0 40px 120px -40px rgba(0,0,0,0.8)). Uppercase micro-labels with wide letter-spacing (~0.14em) in muted gray for section eyebrows."}, "layout_and_structure": {"description": "Frameless, fully responsive web page on a max-width 1200px centered container. Top to bottom: sticky translucent nav, a centered hero, the headline interactive cost calculator (3-column inner grid that collapses on mobile), a trust line, a 3-up plan comparison card row (reflows 3->2->1 columns), a centered FAQ accordion, and a slim footer. Sticky nav stays pinned; cards reflow responsively.", "prompts": [{"part": "Sticky top nav", "prompt": "A sticky top header (sticky top-0, z-50) with a bottom hairline border and a blurred translucent ink background (bg-ink at ~80% + backdrop-blur). Inside a 1200px max-width row, 64px tall: left side has the logo (an 8x8 lime rounded-square tile with a ph:sparkle-fill icon in ink + the wordmark 'Prism' in white Space Grotesk 700) followed by inline nav links (Product, Library, Docs, Pricing) in 14px soft gray, hidden below md; the current page link ('Pricing') is white. Right side: a 'Sign in' text link and a solid WHITE pill button 'Start free' with ink text. Generous gap spacing."}, {"part": "Hero / headline", "prompt": "A centered hero section sitting on the grid background with the radial glow overlay. Centered stack: a small pill badge (rounded-full, hairline border, translucent card bg) reading 'Pay only for the designs you generate' with a tiny lime dot; a large display headline in white Space Grotesk 700, ~46-58px, tight leading (~1.05): 'Usage that scales with your canvas' (line break between 'scales' and 'with'); a 16px soft-gray subhead (max ~560px) explaining included quota + flat pay-as-you-go overage, 'No seats, no surprises.' Padding ~64px top."}, {"part": "Interactive cost calculator (the centerpiece pricing layout)", "prompt": "A single large rounded-3xl panel (bg-panel #11131C, hairline border, deep soft shadow) containing the whole calculator. (1) Header strip with a left-to-right iris-violet gradient wash (from-iris/20 via-iris/5 to-transparent): left = 'Estimate your monthly cost' (Space Grotesk 700, ~24-28px) + helper line; right = two controls \u2014 a 'Plan tier' segmented toggle (Studio | Scale) in a bordered pill on ink bg (active segment = card bg + white text), and a 'Billing' Monthly/Annual switch (a small pill toggle with a lime knob that slides; Annual shows a '-20%' lime chip). (2) Calculator body laid out as an inner grid lg:grid-cols-[200px_1fr_320px], collapsing to one column on mobile. LEFT RAIL: a 'Metrics' list of selectable category buttons (Generations [active: iris-tinted border+bg], Collaborators, Code exports, Canvas storage) each with a phosphor icon; on mobile this becomes a h

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Electric Dark Usage-Based Pricing Calculator

- **Source:** `sergiomonteiro-atlas/design-prompts` (`electric-dark-usage-based-pricing-calculator-20e556`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
An electric dark dev-tool pricing page built around an interactive slider calculator that live-computes included quota plus tiered pay-as-you-go overage, with a lime accent, a highlighted plan card row, and an FAQ accordion.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#0B0C12`, `#11131C`, `#161927`, `#232739`, `#8A90A6`, `#B6BBD0`, `#FFFFFF`, `#C6F24E`, `#7C6CFF`, `#5B4BE0`
- **Fonts:** `Space Grotesk`, `Inter`, `JetBrains Mono` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Electric Dark Usage-Based Pricing Calculator

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`electric-dark-usage-based-pricing-calculator-20e556`](../../prompts/electric-dark-usage-based-pricing-calculator-20e556/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Electric dark dev-tool aesthetic: deep ink/near-black backgrounds with a subtle white engineering grid and dual radial glows (violet iris + acid lime), high-contrast white headings in a geometric display face, lime as the single high-energy accent, and JetBrains Mono for all numbers/prices to read like a console. Cards are large-radius panels with hairline borders and deep, soft drop shadows.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#0B0C12`
- `#11131C`
- `#161927`
- `#232739`
- `#8A90A6`
- `#B6BBD0`
- `#FFFFFF`
- `#C6F24E`
- `#7C6CFF`
- `#5B4BE0`

## 3. Typography

- `Space Grotesk`
- `Inter`
- `JetBrains Mono`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a dark, high-contrast 'electric dev-tool' palette. Exact colors: page/base background ink #0B0C12; panel surface #11131C; card surface #161927 (and translucent #161927 at ~40% for secondary cards); hairline borders #232739 (line); muted text #8A90A6 (mute); soft body text #B6BBD0 (soft); pure #FFFFFF for headings; primary accent lime #C6F24E (CTAs, slider thumb/track-fill, highlights, check icons); secondary accent iris violet #7C6CFF with a darker #5B4BE0, used in low-opacity gradient washes and active table-row tints. Selection highlight = lime background with ink text. Background texture: a faint white engineering grid (linear-gradient lines at ~3.5% white, 56px x 56px cells) plus two soft radial glows up top — a violet glow (~rgba(124,108,255,0.22)) centered and a lime glow (~rgba(198,242,78,0.10)) upper-right. Fonts: display/headings 'Space Grotesk' (weights 600-700, tight track …

## 5. Layout

Frameless, fully responsive web page on a max-width 1200px centered container. Top to bottom: sticky translucent nav, a centered hero, the hea
