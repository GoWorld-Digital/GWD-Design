# Slate ROI-Calculator Pricing (`dp-slate-roi-calculator-pricing`)

> A frameless dark SaaS pricing page in inky slate with one electric mint accent: an interactive ROI savings calculator, a 4-tier plan grid with a highlighted Pro card and monthly/annual…

## Metadata
- **ID:** `dp-slate-roi-calculator-pricing`
- **Slug:** `slate-roi-calculator-pricing`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/slate-roi-calculator-pricing/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A frameless dark SaaS pricing page in inky slate with one electric mint accent: an interactive ROI savings calculator, a 4-tier plan grid with a highlighted Pro card and monthly/annual toggle, a comparison table, and an accordion FAQ.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/slate-roi-calculator-pricing/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/slate-roi-calculator-pricing/DESIGN.md`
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
{"summary": "A frameless, single-page dark pricing page for a developer-facing AI design SaaS, anchored by an interactive ROI savings calculator at the top, a 4-tier plan grid with a highlighted 'Most Popular' card and a monthly/annual toggle, a feature comparison table, an accordion FAQ, and a grid-textured CTA. The whole page rides an inky near-black slate palette lit by a single electric mint-green signal accent.", "style": {"description": "Electric-mint-on-inky-slate dev-tool aesthetic: a deep near-black background system with a single saturated mint-green accent used for emphasis, CTAs, and data highlights. Geometric display type for headlines, a clean grotesque for body, and a monospace for labels/numbers. Subtle faint-green grid texture and a soft radial glow behind hero/CTA sections give it a 'terminal lit from above' feel. Glows and 1px tinted borders stand in for heavy shadows.", "prompt": "Build a dark, high-contrast developer-tool style. Background palette is a custom near-black 'slate' ramp: slate-950 #0a0f14 (page bg / nav), slate-925 #0c1219, slate-900 #0e151d (cards / surfaces), slate-850 #121b25 (highlighted card), slate-800 #16202c, slate-750 #1b2734, slate-700 #22313f (slider tracks / borders), slate-600 #33485b, slate-500 #5a7287, slate-400 #7c93a6 (muted text), slate-300 #a3b5c4 (body text). The single accent is 'signal' mint-green: DEFAULT #34e89e, bright #4dffb0 (hover), dim #1faf78, deep #0d3a2c. Pure white #ffffff for primary headings; white/5\u2013white/12 translucent overlays for hairline borders and subtle hover fills. Typography: display font 'Space Grotesk' (weights 400\u2013700) for headlines and prices; body font 'Inter' (400/450/500/600/700); monospace 'JetBrains Mono' (400\u2013600) for eyebrow labels, numbers (with tabular-nums), and badges. Texture: a faint mint grid (linear-gradient lines at rgba(52,232,158,0.045), 56px cells) plus a top radial glow radial-gradient(ellipse 80% 55% at 50% -8%, rgba(52,232,158,0.16)) behind hero and CTA. Treat shadows as glows: card-pop = 0 24px 60px -20px rgba(52,232,158,0.22) + 1px mint ring; glow = 1px mint ring + 0 18px 48px -16px rgba(52,232,158,0.28). Rounded-2xl cards, rounded-lg buttons, rounded-full pills. Mint buttons have slate-950 text; secondary buttons are ghost (white text, white/12 border)."}, "layout_and_structure": {"description": "Frameless responsive single-column page, max content width ~1180px centered with px-6 gutters. Reading order top to bottom: announcement bar, sticky translucent nav, hero headline + ROI calculator, billing toggle + 4 plan cards, comparison table, FAQ accordion, glowing CTA band, multi-column footer. The pricing system itself spans three coordinated pieces: an interactive ROI calculator, the tiered plan grid with a billing toggle, and a feature comparison table. Cards reflow 4-col -> 2-col -> 1-col; nav is sticky with backdrop blur.", "prompts": [{"part": "Announcement bar (top)", "prompt": "A thin full-width bar on slate-900 with a bottom white/5 border, 13px. Centered row: a small mint 'NEW' pill (bg signal/10, mono uppercase), a short product-update line in slate-300, and a mint 'Read the changelog ->' link with an arrow icon that hides on narrow screens."}, {"part": "Sticky nav", "prompt": "Sticky top-0 z-50 header, slate-950 at 80% opacity with backdrop-blur-xl and a white/5 bottom border, 68px tall. Left: a square mint logo tile (rounded-lg, command icon, slate-950 glyph, glow) next to the 'Promptforge' wordmark in Space Grotesk 700; then a horizontal nav (Product, Library, Pricing [active=white], Docs, FAQ) that hides below lg. Right: a ghost 'Sign in' link plus a mint 'Start free' button with an up-right arrow and glow."}, {"part": "Hero headline", "prompt": "Centered hero over the grid texture + radial glow. A mint pill eyebrow with a pulsing dot reading 'PRICING THAT PAYS FOR ITSELF' (mono). Big two-line Space Grotesk 700 headline ~44px mobile / 58px desktop, tight leading, second line in mint ('not designer weeks.'). Below, a ~560px muted slate-400 subhead inviting the reader to drag the slider."}, {"part": "ROI savings calculator (signature component)", "prompt": "A wide rounded-2xl card (slate-900 at 70% + backdrop blur, white/8 border) split into a two-column grid (1.15fr inputs / 0.85fr output) that stacks vertically on small screens with the divider switching from a right border to a bottom border. Left pane: a calculator-icon heading 'Savings calculator' and three labeled mint range sliders (UI screens shipped/month 5\u2013200; Hours per screen 1\u201320; Blended design rate/hour $40\u2013$250), each with a large mono mint live value and min/max captions. Right pane: a faint top-down mint gradient panel showing a mono uppercase eyebrow 'ESTIMATED MONTHLY SAVINGS', a giant ~60px mint dollar figure, a 'designer-hours reclaimed' line, then a 3-row mini ledger (Hand-built design cost / Promptforge plan / Net ROI as a mint pill like 219x) and a full-width mint 'Claim these savings' C

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Slate ROI-Calculator Pricing

- **Source:** `sergiomonteiro-atlas/design-prompts` (`slate-roi-calculator-pricing`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A frameless dark SaaS pricing page in inky slate with one electric mint accent: an interactive ROI savings calculator, a 4-tier plan grid with a highlighted Pro card and monthly/annual toggle, a comparison table, and an accordion FAQ.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#0a0f14`, `#0c1219`, `#0e151d`, `#121b25`, `#16202c`, `#1b2734`, `#22313f`, `#33485b`, `#5a7287`, `#7c93a6`
- **Fonts:** `Space Grotesk`, `Inter`, `JetBrains Mono` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Slate ROI-Calculator Pricing

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`slate-roi-calculator-pricing`](../../prompts/slate-roi-calculator-pricing/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Electric-mint-on-inky-slate dev-tool aesthetic: a deep near-black background system with a single saturated mint-green accent used for emphasis, CTAs, and data highlights. Geometric display type for headlines, a clean grotesque for body, and a monospace for labels/numbers. Subtle faint-green grid texture and a soft radial glow behind hero/CTA sections give it a 'terminal lit from above' feel. Glows and 1px tinted borders stand in for heavy shadows.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#0a0f14`
- `#0c1219`
- `#0e151d`
- `#121b25`
- `#16202c`
- `#1b2734`
- `#22313f`
- `#33485b`
- `#5a7287`
- `#7c93a6`
- `#a3b5c4`
- `#34e89e`
- `#4dffb0`
- `#1faf78`
- `#0d3a2c`
- `#ffffff`

## 3. Typography

- `Space Grotesk`
- `Inter`
- `JetBrains Mono`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Build a dark, high-contrast developer-tool style. Background palette is a custom near-black 'slate' ramp: slate-950 #0a0f14 (page bg / nav), slate-925 #0c1219, slate-900 #0e151d (cards / surfaces), slate-850 #121b25 (highlighted card), slate-800 #16202c, slate-750 #1b2734, slate-700 #22313f (slider tracks / borders), slate-600 #33485b, slate-500 #5a7287, slate-400 #7c93a6 (muted text), slate-300 #a3b5c4 (body text). The single accent is 'signal' mint-green: DEFAULT #34e89e, bright #4dffb0 (hover), dim #1faf78, deep #0d3a2c. Pure white #ffffff for primary headings; white/5–white/12 translucent overlays for hairline borders and subtle hover fills. Typography: display font 'Space Grotesk' (weights 400–700) for headlines and prices; body font 'Inter' (400/450/500/600/700); monospace 'JetBrains Mono' (400–600) for eyebrow labels, numbers (with tabular-nums), and badges. Texture: a faint mint  …

## 5. Layout

Frameless responsive single-column page, max content width ~1180px centered
