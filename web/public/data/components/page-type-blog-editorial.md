# Page Type Blueprint — Blog & Editorial (`page-type-blog-editorial`)

> CC0 structural page-type blueprint aggregated from 3 design-prompts specs (12 common sections).

## Metadata
- **ID:** `page-type-blog-editorial`
- **Slug:** `page-type-blog-editorial`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, ai-design)
- **Category:** Layouts
- **Source:** `design-prompts/page-types/blog-editorial` (https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/page-types/blog-editorial)
- **License:** CC0-1.0 / MIT
- **Commercial Use:** `cleared`
- **Frameworks:** html, css, tailwind, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** CC0-1.0 prompt structure / MIT repository docs from pinned design-prompts@6c609069

## Description
Style-agnostic structural page-type specification for Blog & Editorial, derived from pinned submodule sources/design-prompts/page-types/blog-editorial/README.md (aggregated from 3 prompts). Pair with any GWD DesignSystemEntry to synthesize consistent sections and components.

## Installation & Integration
```bash
# Structural blueprint — pair sources/design-prompts/page-types/blog-editorial/README.md with a GWD Design System
```
**Imports:** `// Source: sources/design-prompts/page-types/blog-editorial/README.md`
**Configuration:** Bind tokens from catalog/design-systems/gwd-core-dark.json (or any DesignSystemEntry).

### Usage Example
```tsx
// Sections: Sticky nav, Quote slide stage + ghost quote mark, Top meta row (avatars + slide counter), Oversized pull-quote, Attribution byline, Footer controls (arrows + dots)
```

### Requirements
- Combine with a cleared DesignSystemEntry and GWD craft rules

## AI Implementation Prompt
```text
Build a Blog & Editorial interface combining a selected GWD DesignSystemEntry with this CC0 structural blueprint. Recommended sections: Sticky nav, Quote slide stage + ghost quote mark, Top meta row (avatars + slide counter), Oversized pull-quote, Attribution byline, Footer controls (arrows + dots), Sticky frosted nav, Cream hero (copy + stats card). Common components: Ghosted oversized quotation mark, Slide counter (01 / 03), Overlapping avatar trust cluster with +N pill, Carousel chrome: prev/next arrows + progress dots, Animated burgundy underline nav link. Enforce WCAG 2.2 AA contrast, keyboard operability, reduced-motion fallbacks, and responsive 375/768/1440px grids.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Page type — Blog & Editorial

> Structure axis. Style-agnostic: pair with any [system](../../systems/) to render.
> Aggregated from 3 prompts in this repo.

## What this page type is

A reusable Blog & Editorial generator. Bring a design system (colors, type, motion) and this
skill supplies the structure — sections, layout, and the components users expect.

## Common sections

- Sticky nav  _(in 2 prompts)_
- Quote slide stage + ghost quote mark  _(in 1 prompts)_
- Top meta row (avatars + slide counter)  _(in 1 prompts)_
- Oversized pull-quote  _(in 1 prompts)_
- Attribution byline  _(in 1 prompts)_
- Footer controls (arrows + dots)  _(in 1 prompts)_
- Sticky frosted nav  _(in 1 prompts)_
- Cream hero (copy + stats card)  _(in 1 prompts)_
- Lightbox stage band (full-bleed dark) + the modal centerpiece  _(in 1 prompts)_
- Library grid (featured + mini-mockups)  _(in 1 prompts)_
- Anatomy band (copy + 2x2 cells)  _(in 1 prompts)_
- Dark CTA band  _(in 1 prompts)_

## Common components

- Ghosted oversized quotation mark  _(in 1 prompts)_
- Slide counter (01 / 03)  _(in 1 prompts)_
- Overlapping avatar trust cluster with +N pill  _(in 1 prompts)_
- Carousel chrome: prev/next arrows + progress dots  _(in 1 prompts)_
- Animated burgundy underline nav link  _(in 1 prompts)_

## Example — render in a chosen style

```text
Build a Blog & Editorial using the "<system-id>" design system
(see systems/<system-id>/DESIGN.md). Include the common sections above.
```

## Reference prompts (best-designed first)

- [The Quote, Set in Burgundy](../../prompts/the-quote-set-in-burgundy/) · design 8/10 · 2,479 runs
- [Editorial Image Lightbox](../../prompts/editorial-image-lightbox/) · design 8/10 · 2,273 runs
- [Questions, Set in Serif — An Editorial FAQ](../../prompts/questions-set-in-serif-an-editorial-faq/) · design 7/10 · 2,102 runs
