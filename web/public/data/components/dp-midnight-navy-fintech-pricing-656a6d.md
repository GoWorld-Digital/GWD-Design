# Midnight Navy Fintech Pricing (`dp-midnight-navy-fintech-pricing-656a6d`)

> A deep-navy, teal-accented SaaS/fintech pricing page with a sticky blurred nav, monthly/annual toggle, and a glowing 'Most popular' middle tier across three cards.

## Metadata
- **ID:** `dp-midnight-navy-fintech-pricing-656a6d`
- **Slug:** `midnight-navy-fintech-pricing-656a6d`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/midnight-navy-fintech-pricing-656a6d/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A deep-navy, teal-accented SaaS/fintech pricing page with a sticky blurred nav, monthly/annual toggle, and a glowing 'Most popular' middle tier across three cards.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/midnight-navy-fintech-pricing-656a6d/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/midnight-navy-fintech-pricing-656a6d/DESIGN.md`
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
{"summary": "A frameless, responsive SaaS/fintech pricing page in a deep-navy dark theme with teal accents: a sticky blurred nav, a centered hero with a status pill and a monthly/annual billing toggle, a 3-tier card row where the middle 'Most popular' tier glows and lifts above the others, a 4-up trust/compliance strip, an accordion FAQ, and a multi-column footer with a legal disclaimer block. Copy the look (navy + teal, Sora/Inter, glowing highlighted tier) and the pricing structure (3 tiers, $0 / mid / high, monthly-annual toggle that swaps prices) to recreate this exact feel.", "style": {"description": "Deep midnight-navy fintech dark theme with a single cool teal/mint accent, a soft faint dot/line grid plus radial teal glows in the background, fully rounded controls, and crisp two-weight typography (geometric Sora display + Inter body). High polish, low chroma: almost everything is navy/white/muted-slate, and teal is reserved for the one thing that matters (the highlighted tier, checks, and CTAs).", "prompt": "Build a dark fintech aesthetic on a near-black navy page background (#06152b). Define a navy ramp: navy-950 #06152b, navy-900 #0b1f3a, navy-850 #0f2747, navy-800 #143055, navy-700 #1c3f6b, navy-600 #27507f. Single accent is teal/mint: teal-300 #5eead4, teal-400 #2dd4bf, teal-500 #14b8a6, teal-600 #0d9488. Neutral text colors: 'mist' #eaf1f8 for primary body text, 'slate2' #9fb2c9 for muted/secondary text, pure white #ffffff for headings. Typography: load Google Fonts Sora (weights 400-800) as the display family for headings, prices, logo, and section labels, and Inter (weights 400/450/500/600) as the body/UI sans; enable antialiasing and tracking-tight on big headings. Use a hero headline gradient text effect (linear-gradient 92deg from #ffffff to #cfe6ff to #5eead4, clipped to text). Background texture for the hero/pricing region: a 'grid-bg' built from two radial glows (a large teal radial-gradient ~rgba(45,212,191,.16) at top-center, plus a navy-blue radial at top-right) layered over a faint 46px x 46px line grid using rgba(159,178,201,.05). Use generous rounding: rounded-full for pills/toggles/CTAs, rounded-2xl for cards and panels, rounded-xl for buttons and the disclaimer box. Two signature shadow/border treatments: 'ring-soft' for normal cards (1px slate border at ~16% opacity + a deep soft drop shadow), and 'glow-card' for the highlighted tier (1px teal ring ~35% + layered teal glow shadows so it appears to emit light). Keep borders hairline and low-opacity (white at .06-.09); dividers are 1px white/.07 lines. Overall mood: premium, trustworthy, calm, banking-grade."}, "layout_and_structure": {"description": "A single-column, frameless responsive web page that scrolls vertically: sticky translucent nav, centered hero with billing toggle, a responsive 3-card pricing grid (the key section) that reflows 3->2->1 column with the highlighted tier always emphasized, a 4-up trust strip, an accordion FAQ, and a tall footer. Everything is centered in a max-w-7xl container (FAQ narrows to max-w-3xl) with consistent horizontal padding (px-5 on mobile, sm:px-8).", "prompts": [{"part": "Sticky top nav", "prompt": "A sticky top header (sticky top-0, z-50) with a semi-transparent navy-950/80 background and backdrop-blur-xl, a hairline bottom border (white/.07), and h-16 height. Inside a max-w-7xl row: on the left a logo lockup (a rounded-lg teal gradient square holding a vault icon + the wordmark 'Vaultline' in Sora 700) followed by a horizontal nav of dropdown links (Products, Solutions, Resources, Company, each with a caret) plus a highlighted 'Pricing' link, hidden below lg. On the right: a muted 'Log in' text link and a primary pill button 'Open account' (solid white bg, navy text, rounded-full). Nav links are slate2 and brighten to white on hover."}, {"part": "Hero / headline", "prompt": "A centered hero section over the grid-bg texture with a thin teal top-border accent line. Stack centered: (1) a small rounded-full status pill with a teal animated ping dot and the text 'FDIC-insured up to $3M . SOC 2 Type II' in teal-300 on a faint teal tint; (2) a large two-line Sora 800 headline (~40px mobile, ~58px desktop, leading-[1.05], tracking-tight) reading 'Banking that scales with your business', with the second line using the white->light-blue->teal gradient-text effect; (3) a max-w-xl muted slate2 subhead paragraph about opening an account in minutes, no monthly fees/minimums, real treasury yield; (4) the billing toggle (see components); (5) a small muted 'Compare all plans' down-arrow link. Generous vertical padding (pt-20/24, pb-10)."}, {"part": "Pricing cards (the core section)", "prompt": "The pricing section (id='pricing', scroll-mt-20). Lead with a section eyebrow row: a tiny uppercase teal label 'CHOOSE YOUR PLAN' with wide tracking next to a fading teal hairline that fills the remaining width. Below it a responsive 3-column grid: grid-cols-1 on mobile, md:grid-cols-2, lg:grid-cols-3, items-stre

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Midnight Navy Fintech Pricing

- **Source:** `sergiomonteiro-atlas/design-prompts` (`midnight-navy-fintech-pricing-656a6d`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Finance & Crypto
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A deep-navy, teal-accented SaaS/fintech pricing page with a sticky blurred nav, monthly/annual toggle, and a glowing 'Most popular' middle tier across three cards.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#06152b`, `#0b1f3a`, `#0f2747`, `#143055`, `#1c3f6b`, `#27507f`, `#5eead4`, `#2dd4bf`, `#14b8a6`, `#0d9488`
- **Fonts:** `Most popular` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Midnight Navy Fintech Pricing

> Category: Pricing Pages  ·  Industry: Finance & Crypto
> Auto-scaffolded from prompt [`midnight-navy-fintech-pricing-656a6d`](../../prompts/midnight-navy-fintech-pricing-656a6d/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Deep midnight-navy fintech dark theme with a single cool teal/mint accent, a soft faint dot/line grid plus radial teal glows in the background, fully rounded controls, and crisp two-weight typography (geometric Sora display + Inter body). High polish, low chroma: almost everything is navy/white/muted-slate, and teal is reserved for the one thing that matters (the highlighted tier, checks, and CTAs).

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#06152b`
- `#0b1f3a`
- `#0f2747`
- `#143055`
- `#1c3f6b`
- `#27507f`
- `#5eead4`
- `#2dd4bf`
- `#14b8a6`
- `#0d9488`
- `#eaf1f8`
- `#9fb2c9`
- `#ffffff`
- `#cfe6ff`

## 3. Typography

- `Most popular`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Build a dark fintech aesthetic on a near-black navy page background (#06152b). Define a navy ramp: navy-950 #06152b, navy-900 #0b1f3a, navy-850 #0f2747, navy-800 #143055, navy-700 #1c3f6b, navy-600 #27507f. Single accent is teal/mint: teal-300 #5eead4, teal-400 #2dd4bf, teal-500 #14b8a6, teal-600 #0d9488. Neutral text colors: 'mist' #eaf1f8 for primary body text, 'slate2' #9fb2c9 for muted/secondary text, pure white #ffffff for headings. Typography: load Google Fonts Sora (weights 400-800) as the display family for headings, prices, logo, and section labels, and Inter (weights 400/450/500/600) as the body/UI sans; enable antialiasing and tracking-tight on big headings. Use a hero headline gradient text effect (linear-gradient 92deg from #ffffff to #cfe6ff to #5eead4, clipped to text). Background texture for the hero/pricing region: a 'grid-bg' built from two radial glows (a large teal ra …

## 5. Layout

A single-column, frameless responsive web page that scrolls vertically: sticky translucent nav, centered hero with billing toggle, a responsive 3-card pric
