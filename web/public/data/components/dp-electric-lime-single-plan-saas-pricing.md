# Electric-Lime Single-Plan SaaS Pricing (`dp-electric-lime-single-plan-saas-pricing`)

> A bold editorial single-plan pricing page with a giant toggling price card, a tilted sky-blue feature card, and one electric-lime accent on warm paper inside a charcoal frame.

## Metadata
- **ID:** `dp-electric-lime-single-plan-saas-pricing`
- **Slug:** `electric-lime-single-plan-saas-pricing`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/electric-lime-single-plan-saas-pricing/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A bold editorial single-plan pricing page with a giant toggling price card, a tilted sky-blue feature card, and one electric-lime accent on warm paper inside a charcoal frame.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/electric-lime-single-plan-saas-pricing/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/electric-lime-single-plan-saas-pricing/DESIGN.md`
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
{"summary": "A single-plan SaaS pricing page in an editorial 'electric-lime on warm-paper' style: one giant centered price card with a quarterly/annual toggle, paired with a tilted sky-blue 'what's inside' card, all framed inside a rounded charcoal browser-like shell with a sticky pill nav. The transferable value is the bold display-type hierarchy, the warm-paper-over-ink frame, the lime accent system, and the offset two-card pricing composition.", "style": {"description": "High-contrast editorial dark-frame aesthetic: a near-black charcoal page background wraps a warm off-white 'paper' panel (subtle dot-grain texture), with one electric lime accent and a soft sky-blue secondary. Big tight-tracked Space Grotesk display type does the heavy lifting; mono labels in caps with wide letter-spacing add a technical/zine feel. Generous whitespace, fully rounded corners (pills + 28px cards), soft long-throw shadows, and a lime blur glow behind the price card.", "prompt": "Use a charcoal near-black page background (#0a0a0b, the 'ink' color) that frames an inner warm off-white 'paper' panel (#f4f3ef) with rounded-[28px] corners and a faint radial dot-grain texture overlay. Accent everything with one electric lime (#c8f04a) for CTAs, badges, the logo mark glyph, and a soft blurred glow; use a pale sky-blue (#bfe0ff) as the secondary surface for the features card. Text is the ink color at varying opacities (full ink for headings, ink/60 for body, ink/45 for mono meta). Cards and surfaces are pure white (#ffffff) sitting on the paper. Typography: 'Space Grotesk' (700 weight, tracking-[-0.04em], leading-[0.92]) for huge display headlines and the price numeral; 'Instrument Sans' for body copy; 'JetBrains Mono' for small UPPERCASE labels with wide letter-spacing (tracking 0.12em-0.18em). Pills and badges are fully rounded; cards use rounded-[28px] with soft long-throw shadows (e.g. 0 40px 80px -30px rgba(10,10,11,0.35)). Keep it airy, confident, slightly zine-like; no gradients except the lime blur glow."}, "layout_and_structure": {"description": "A frameless, responsive single-page pricing layout living inside a rounded charcoal 'browser shell'. Top to bottom: a sticky floating pill nav, a centered hero headline, the pricing centerpiece (a two-card offset composition: a tall white price card with billing toggle + a tilted sky-blue feature card overlapping behind it), a 3-item FAQ accordion, and a slim footer. It is fully responsive: the two pricing cards sit side-by-side on desktop and reflow/stack to a single column on mobile (the tilt straightens out), and the nav stays sticky.", "prompts": [{"part": "Page frame / shell", "prompt": "Wrap the entire page in a min-h-screen charcoal (#0a0a0b) background with small padding (p-2 to p-3), and place all content inside a single rounded-[28px] warm-paper (#f4f3ef) panel with overflow-hidden and a subtle dot-grain texture. This creates a 'framed canvas' look, like the site sits inside a soft charcoal browser chrome."}, {"part": "Sticky pill nav", "prompt": "A sticky top nav (top-0, z-50) that floats as a white fully-rounded pill (max-w-6xl, centered) with a soft shadow and a hairline ink/5 ring. Left: brand lockup = a small rounded ink square with a lime sparkle glyph + 'Promptbook' in Space Grotesk 700. Center (hidden on mobile): mono uppercase nav links with wide tracking ('LIBRARY' with a tiny superscript count, 'PRICING', 'FAQ', 'SHOWCASE'). Right: a circular ghost search icon button + a lime pill CTA 'JOIN' with an up-right arrow icon."}, {"part": "Hero headline", "prompt": "A centered hero (max-w-4xl): a small white pill eyebrow badge with a pulsing lime dot reading 'NEW PROMPTS EVERY WEEK' in mono caps, then a huge two-line Space Grotesk 700 headline using clamp() sizing (clamp(2.8rem,9vw,6.5rem)), very tight tracking and leading. First line full-ink ('Unlock the full'), second line faded to ink/30 ('prompt library') for a two-tone effect. Below, a max-w-xl supporting paragraph in ink/60 describing the membership."}, {"part": "Pricing centerpiece (offset two-card composition)", "prompt": "The hero of the page is a single-plan pricing block in a max-w-4xl container with a lime blur glow behind it (a blurred lime/25 ellipse, blur-[110px]). Lay out two cards in a desktop grid (md:grid-cols-[1.05fr_0.95fr]) that overlap, stacking to one column on mobile. CARD A (primary, z-20, white, rounded-[28px], heavy shadow): a small lime ribbon badge pinned to the top edge ('ONE PLAN · EVERYTHING IN IT'); a centered Quarterly/Annual toggle (pill switch with an ink knob that slides, plus a lime '-25%' tag on Annual); a giant centered price (Space Grotesk 700, clamp(4rem,14vw,7rem), tabular-nums) showing '25' with a smaller '€' superscript; a mono caps terms line ('PER MONTH · BILLED QUARTERLY'); a full-width lime CTA button 'Get full access' with arrow; and a small centered guarantee line with a shield-check icon ('7-day money-back guarantee. Cancel anytime.'). CARD B (secondary, z-10, sky-

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Electric-Lime Single-Plan SaaS Pricing

- **Source:** `sergiomonteiro-atlas/design-prompts` (`electric-lime-single-plan-saas-pricing`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A bold editorial single-plan pricing page with a giant toggling price card, a tilted sky-blue feature card, and one electric-lime accent on warm paper inside a charcoal frame.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#0a0a0b`, `#f4f3ef`, `#c8f04a`, `#bfe0ff`, `#ffffff`
- **Fonts:** `Space Grotesk`, `Instrument Sans`, `JetBrains Mono` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Electric-Lime Single-Plan SaaS Pricing

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`electric-lime-single-plan-saas-pricing`](../../prompts/electric-lime-single-plan-saas-pricing/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

High-contrast editorial dark-frame aesthetic: a near-black charcoal page background wraps a warm off-white 'paper' panel (subtle dot-grain texture), with one electric lime accent and a soft sky-blue secondary. Big tight-tracked Space Grotesk display type does the heavy lifting; mono labels in caps with wide letter-spacing add a technical/zine feel. Generous whitespace, fully rounded corners (pills + 28px cards), soft long-throw shadows, and a lime blur glow behind the price card.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#0a0a0b`
- `#f4f3ef`
- `#c8f04a`
- `#bfe0ff`
- `#ffffff`

## 3. Typography

- `Space Grotesk`
- `Instrument Sans`
- `JetBrains Mono`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a charcoal near-black page background (#0a0a0b, the 'ink' color) that frames an inner warm off-white 'paper' panel (#f4f3ef) with rounded-[28px] corners and a faint radial dot-grain texture overlay. Accent everything with one electric lime (#c8f04a) for CTAs, badges, the logo mark glyph, and a soft blurred glow; use a pale sky-blue (#bfe0ff) as the secondary surface for the features card. Text is the ink color at varying opacities (full ink for headings, ink/60 for body, ink/45 for mono meta). Cards and surfaces are pure white (#ffffff) sitting on the paper. Typography: 'Space Grotesk' (700 weight, tracking-[-0.04em], leading-[0.92]) for huge display headlines and the price numeral; 'Instrument Sans' for body copy; 'JetBrains Mono' for small UPPERCASE labels with wide letter-spacing (tracking 0.12em-0.18em). Pills and badges are fully rounded; cards use rounded-[28px] with soft long- …

## 5. Layout

A frameless, responsive single-page pricing layout living inside a rounded charcoal 'browser shell'. Top to bottom: a sticky floating p
