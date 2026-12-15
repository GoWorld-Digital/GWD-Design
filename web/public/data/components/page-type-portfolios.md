# Page Type Blueprint — Portfolios (`page-type-portfolios`)

> CC0 structural page-type blueprint aggregated from 5 design-prompts specs (12 common sections).

## Metadata
- **ID:** `page-type-portfolios`
- **Slug:** `page-type-portfolios`
- **Status:** `APPROVED`
- **Section:** `blocks` (blocks, ai-design)
- **Category:** Product showcases
- **Source:** `design-prompts/page-types/portfolios` (https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/page-types/portfolios)
- **License:** CC0-1.0 / MIT
- **Commercial Use:** `cleared`
- **Frameworks:** html, css, tailwind, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** CC0-1.0 prompt structure / MIT repository docs from pinned design-prompts@6c609069

## Description
Style-agnostic structural page-type specification for Portfolios, derived from pinned submodule sources/design-prompts/page-types/portfolios/README.md (aggregated from 5 prompts). Pair with any GWD DesignSystemEntry to synthesize consistent sections and components.

## Installation & Integration
```bash
# Structural blueprint — pair sources/design-prompts/page-types/portfolios/README.md with a GWD Design System
```
**Imports:** `// Source: sources/design-prompts/page-types/portfolios/README.md`
**Configuration:** Bind tokens from catalog/design-systems/gwd-core-dark.json (or any DesignSystemEntry).

### Usage Example
```tsx
// Sections: Footer, Sticky nav, Hero, Navigation, Hero Section, Portfolio Grid
```

### Requirements
- Combine with a cleared DesignSystemEntry and GWD craft rules

## AI Implementation Prompt
```text
Build a Portfolios interface combining a selected GWD DesignSystemEntry with this CC0 structural blueprint. Recommended sections: Footer, Sticky nav, Hero, Navigation, Hero Section, Portfolio Grid, Featured Asymmetric Section, Capabilities Section. Common components: Hover Reveal Viewport, Ambient Background Orbs, Mix-Blend Navigation, Frosted-glass surface system (.glass / .glass-deep), Pastel mesh-gradient canvas (.mesh / .mesh-band), Fanned, overlapping translucent UI cards (hero), Dark accent card on glass (.btn-dark / near-black ink #15161b), Strict 12-column grid system (.grid-12). Enforce WCAG 2.2 AA contrast, keyboard operability, reduced-motion fallbacks, and responsive 375/768/1440px grids.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Page type — Portfolios

> Structure axis. Style-agnostic: pair with any [system](../../systems/) to render.
> Aggregated from 5 prompts in this repo.

## What this page type is

A reusable Portfolios generator. Bring a design system (colors, type, motion) and this
skill supplies the structure — sections, layout, and the components users expect.

## Common sections

- Footer  _(in 3 prompts)_
- Sticky nav  _(in 2 prompts)_
- Hero  _(in 2 prompts)_
- Navigation  _(in 1 prompts)_
- Hero Section  _(in 1 prompts)_
- Portfolio Grid  _(in 1 prompts)_
- Featured Asymmetric Section  _(in 1 prompts)_
- Capabilities Section  _(in 1 prompts)_
- Testimonial Carousel  _(in 1 prompts)_
- Floating glass sticky nav  _(in 1 prompts)_
- Hero (centered, pastel)  _(in 1 prompts)_
- Fanned floating glass cards  _(in 1 prompts)_

## Common components

- Hover Reveal Viewport  _(in 1 prompts)_
- Ambient Background Orbs  _(in 1 prompts)_
- Mix-Blend Navigation  _(in 1 prompts)_
- Frosted-glass surface system (.glass / .glass-deep)  _(in 1 prompts)_
- Pastel mesh-gradient canvas (.mesh / .mesh-band)  _(in 1 prompts)_
- Fanned, overlapping translucent UI cards (hero)  _(in 1 prompts)_
- Dark accent card on glass (.btn-dark / near-black ink #15161b)  _(in 1 prompts)_
- Strict 12-column grid system (.grid-12)  _(in 1 prompts)_
- Mono micro-label index system (.label)  _(in 1 prompts)_
- Hairline + 2px-cobalt rule system  _(in 1 prompts)_
- Inverted auto-scroll marquee strip  _(in 1 prompts)_
- Indexed work list with hover-cobalt + nudging arrow  _(in 1 prompts)_
- Inverted cobalt service card  _(in 1 prompts)_
- Giant display headline with italic serif script accent  _(in 1 prompts)_
- Brass-hairline grid system + brass-line divider  _(in 1 prompts)_

## Example — render in a chosen style

```text
Build a Portfolio using the "<system-id>" design system
(see systems/<system-id>/DESIGN.md). Include the common sections above.
```

## Reference prompts (best-designed first)

- [Loam — Warm Earthy Organic Agency Website](../../prompts/loam-warm-earthy-organic-agency-website/) · design 9/10 · 2,390 runs
- [Verdance — Agency Website Design Studio (Dark Emerald)](../../prompts/verdance-agency-website-design-studio-dark-emerald/) · design 9/10 · 1,997 runs
- [Prism — Frosted-Glass Pastel Agency Studio](../../prompts/prism-frosted-glass-pastel-agency-studio/) · design 8/10 · 2,478 runs
- [Swiss Grid Agency Layout](../../prompts/swiss-grid-agency-layout/) · design 8/10 · 2,378 runs
- [Bold Editorial Design Style](../../prompts/bold-editorial-design-style/) · design 8/10 · 1,660 runs
