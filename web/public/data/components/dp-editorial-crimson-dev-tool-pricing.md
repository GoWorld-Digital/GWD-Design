# Editorial Crimson Dev-Tool Pricing (`dp-editorial-crimson-dev-tool-pricing`)

> A light, serif-accented SaaS pricing page on white with a single crimson accent, audience segmented tabs, a monthly/annual toggle, and a 4-tier grid with one elevated 'most popular' card.

## Metadata
- **ID:** `dp-editorial-crimson-dev-tool-pricing`
- **Slug:** `editorial-crimson-dev-tool-pricing`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/editorial-crimson-dev-tool-pricing/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A light, serif-accented SaaS pricing page on white with a single crimson accent, audience segmented tabs, a monthly/annual toggle, and a 4-tier grid with one elevated 'most popular' card.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/editorial-crimson-dev-tool-pricing/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/editorial-crimson-dev-tool-pricing/DESIGN.md`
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
{"summary": "A light, editorial SaaS dev-tool pricing page for an AI design-agent product. White canvas with a crimson/scarlet accent, a Fraunces serif display face paired with Inter, and a soft grain texture + crimson blur blobs in the hero. The signature move is a dual control row: an audience segmented-tab switcher (Personal / Teams / Enterprise) that swaps the entire plan set, plus a Monthly/Annual billing toggle with a 'Save 20%' pill that live-updates every price. Below sits a 4-up tier grid with one elevated, crimson-filled 'most popular' card that pops above its neighbors, a 4-column 'everything included' feature band, a two-column FAQ accordion, and a dark CTA band.", "style": {"description": "Warm editorial-tech aesthetic: near-white background, a single saturated crimson accent used for the logo mark, featured tier, pills, check icons and links, and a near-black 'ink' for text and the dark CTA band. Serif display headings (Fraunces) over a clean Inter body create a confident, designerly-but-technical feel. Generous whitespace, 1px hairline ink borders, rounded-2xl cards, soft layered shadows, subtle dotted grain texture, and blurred crimson glow blobs behind the hero. Uppercase, wide-tracked micro-labels.", "prompt": "Use a light editorial dev-tool style. Background pure white #ffffff; section bands alternate with a faint tint of ink-50 #f7f7f8 (e.g. bg-ink-50/60). Text in near-black ink-900 #0e0f12 for headings, ink-600 #5a5d66 for body, ink-500 #71747e / ink-400 #90939c for muted captions. Single accent is crimson, scaled as: crimson-50 #fff1f2, crimson-100 #ffe1e3, crimson-200 #ffc8cd, crimson-500 #f23a4d, crimson-600 #dc1d34 (primary), crimson-700 #b8132a, crimson-800 #991327, crimson-900 #7e1526. Borders are 1px ink-100 #eeeef0 / ink-200 #d9dadd hairlines. Typography: display serif 'Fraunces' (opsz, weights 400-900) for the logo, h1/h2/h3 and the big price numerals (tight tracking ~ -0.02em, line-height ~1.04-1.1); body + UI in 'Inter' (weights 400-800). Micro-labels are 11-12px, font-700, uppercase, letter-spacing ~0.16em, in ink-500. Rounded corners: lg/xl on buttons and pills, 2xl (rounded-2xl) on cards and panels. Shadows: a soft card shadow (0 1px 2px rgba(14,15,18,.04), 0 8px 24px -12px rgba(14,15,18,.12)) and a crimson 'pop' shadow for the featured card / primary CTA (0 24px 60px -24px rgba(220,29,52,.45)). Add a subtle dotted grain overlay (radial-gradient dot pattern at ~22px) and a couple of large blurred crimson radial blobs behind the hero. Buttons: primary = solid crimson-600 white text rounded-lg; ghost = white with a 1px ink-200 ring that turns crimson on hover; dark = ink-900. Antialiased, optimizeLegibility."}, "layout_and_structure": {"description": "A frameless, responsive single-column web page (max content width 1240px, generous side padding) stacked as: sticky translucent nav, a serif hero with eyebrow pill and trust row, a controls band holding the audience segmented tabs + billing toggle, the 4-up pricing grid with a raised featured tier, a 4-column 'all plans include' feature band, a two-column FAQ accordion, a dark CTA band, and a slim footer. The whole thing is fluid: the pricing cards reflow 4 -> 2 -> 1 columns, the controls row stacks vertically on mobile, and the nav collapses its link list on small screens. Not a fixed-size frame, a full responsive page.", "prompts": [{"part": "Sticky top nav", "prompt": "Sticky top header (sticky top-0, z-50) with a translucent white background and backdrop blur (bg-white/85 backdrop-blur-md) and a 1px ink-100 bottom border. Inside a max-w-1240px centered row, 64px tall, space-between: left = brand (an 8x8 rounded-lg crimson-600 tile holding a white sparkle icon + the serif wordmark 'Promptsmith'); center = nav links (Library, Solutions, Resources with small caret icons, Enterprise, and Pricing shown active with an ink-50 chip) hidden below lg; right = a 'Explore' search link, a 'Log in' text link, and a solid crimson-600 'Sign up' button with an arrow icon. Links are 14.5px, font-500/600, ink-600 going ink-900 on hover with an ink-50 hover chip."}, {"part": "Hero / headline", "prompt": "Hero section with a relative overflow-hidden container holding the dotted grain overlay (opacity ~60%) and two large blurred crimson radial blobs (crimson-100 and crimson-50, blur-3xl) bleeding off the top corners. Left-aligned content in a max-w-3xl block: a small pill eyebrow (rounded-full, crimson-50 fill, crimson-200 border, crimson-700 uppercase tracked text with a tag icon, reading 'Pricing'); a serif h1 ~40px mobile / 58px desktop, font-600, tight tracking, two lines with the second line ('scale with your craft.') in crimson-600; a 16-18px ink-600 supporting paragraph; and a wrap-flex trust row of three crimson check-circle items ('14-day pro trial', 'No card to start', 'Cancel anytime')."}, {"part": "Controls band (audience tabs + billing toggle)", "prompt": "A controls band on a faint ink-50 tint with hairline top/bottom borders. A fl

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Editorial Crimson Dev-Tool Pricing

- **Source:** `sergiomonteiro-atlas/design-prompts` (`editorial-crimson-dev-tool-pricing`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A light, serif-accented SaaS pricing page on white with a single crimson accent, audience segmented tabs, a monthly/annual toggle, and a 4-tier grid with one elevated 'most popular' card.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#ffffff`, `#f7f7f8`, `#0e0f12`, `#5a5d66`, `#71747e`, `#90939c`, `#fff1f2`, `#ffe1e3`, `#ffc8cd`, `#f23a4d`
- **Fonts:** `Fraunces`, `Inter` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Editorial Crimson Dev-Tool Pricing

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`editorial-crimson-dev-tool-pricing`](../../prompts/editorial-crimson-dev-tool-pricing/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm editorial-tech aesthetic: near-white background, a single saturated crimson accent used for the logo mark, featured tier, pills, check icons and links, and a near-black 'ink' for text and the dark CTA band. Serif display headings (Fraunces) over a clean Inter body create a confident, designerly-but-technical feel. Generous whitespace, 1px hairline ink borders, rounded-2xl cards, soft layered shadows, subtle dotted grain texture, and blurred crimson glow blobs behind the hero. Uppercase, wide-tracked micro-labels.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#ffffff`
- `#f7f7f8`
- `#0e0f12`
- `#5a5d66`
- `#71747e`
- `#90939c`
- `#fff1f2`
- `#ffe1e3`
- `#ffc8cd`
- `#f23a4d`
- `#dc1d34`
- `#b8132a`
- `#991327`
- `#7e1526`
- `#eeeef0`
- `#d9dadd`

## 3. Typography

- `Fraunces`
- `Inter`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a light editorial dev-tool style. Background pure white #ffffff; section bands alternate with a faint tint of ink-50 #f7f7f8 (e.g. bg-ink-50/60). Text in near-black ink-900 #0e0f12 for headings, ink-600 #5a5d66 for body, ink-500 #71747e / ink-400 #90939c for muted captions. Single accent is crimson, scaled as: crimson-50 #fff1f2, crimson-100 #ffe1e3, crimson-200 #ffc8cd, crimson-500 #f23a4d, crimson-600 #dc1d34 (primary), crimson-700 #b8132a, crimson-800 #991327, crimson-900 #7e1526. Borders are 1px ink-100 #eeeef0 / ink-200 #d9dadd hairlines. Typography: display serif 'Fraunces' (opsz, weights 400-900) for the logo, h1/h2/h3 and the big price numerals (tight tracking ~ -0.02em, line-height ~1.04-1.1); body + UI in 'Inter' (weights 400-800). Micro-labels are 11-12px, font-700, uppercase, letter-spacing ~0.16em, in ink-500. Rounded corners: lg/xl on buttons and pills, 2xl (rounded-2xl …

## 5. Layout

A frameles
