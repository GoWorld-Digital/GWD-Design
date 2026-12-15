# Loam — Warm Earthy Organic Agency Website (`dp-loam-warm-earthy-organic-agency-website`)

> Warm earthy organic agency / studio website: sand + terracotta palette, Fraunces serif display type, organic leaf-blob shapes, sticky blurred nav, project-card grid, numbered services list,…

## Metadata
- **ID:** `dp-loam-warm-earthy-organic-agency-website`
- **Slug:** `loam-warm-earthy-organic-agency-website`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Product showcases
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/loam-warm-earthy-organic-agency-website/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Warm earthy organic agency / studio website: sand + terracotta palette, Fraunces serif display type, organic leaf-blob shapes, sticky blurred nav, project-card grid, numbered services list, and a terracotta contact block with a mock prompt form.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/loam-warm-earthy-organic-agency-website/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/loam-warm-earthy-organic-agency-website/DESIGN.md`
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
{"summary": "A warm, earthy, organic agency / studio website. Cozy sand-and-terracotta palette with olive and clay accents, a large Fraunces serif display headline (with one italic terracotta phrase underlined by a hand-drawn squiggle), Inter body text, and soft 'leaf-blob' organic border-radius shapes used for the hero photo, background washes, and cards. Sticky blurred nav, dark ink stats band, a 4-up project-card grid, a numbered services list, an about/values section with a photo + 3 value cards, a terracotta contact block with a mock form, and a dark footer. Subtle paper-grain texture over everything.", "style": {"description": "Warm earthy organic editorial. Grounded, handcrafted, slow-and-soft mood: sand/cream base (#efe7d8), terracotta primary action color (#c4633f), muted olive (#6b7048) and clay (#cf9a6f) accents, near-black warm ink for text (#2b251d). Fraunces serif for all headings (optical sizing, weights 600-700, with italics for emphasis), Inter for UI/body. Organic blobby radii (border-radius:'organic' = 2.5rem plus custom leaf-blob shapes), generous whitespace, soft layered shadows tinted by ink/terra, a faint radial-dot paper grain, and large blurred organic background washes behind sections.", "prompt": "Design in a warm earthy organic editorial style. Palette: sand base #efe7d8 (darker sand #e6dac5, lighter sand #f6f0e4), terracotta primary #c4633f (dark #a64f30), olive #6b7048 (dark #565a39), clay #cf9a6f (light #dcae84), warm ink text #2b251d (soft #5c5345). Headings use the Fraunces serif (font-optical-sizing:auto, weights 600/700, italic for one emphasized phrase); body and UI use Inter (400-700). Use organic blob border-radii: a reusable 'organic' radius of 2.5rem on cards and the contact form, plus irregular leaf-blob radii (e.g. 64% 36% 57% 43% / 47% 56% 44% 53%) for the hero photo, about photo and large blurred background washes. Apply a faint paper grain via a radial-dot background (rgba(43,37,29,0.035) 1px dots on a 4px grid). Use soft, warm-tinted layered shadows (shadow-ink/20, shadow-terra/25). Buttons are fully rounded pills; eyebrow labels are uppercase with wide 0.22em letter-spacing. Overall feel: handcrafted, grounded, unhurried, never cold or clinical."}, "layout_and_structure": {"description": "Single-column long-form landing page, max-width 7xl (80rem) container with px-6 / lg:px-10 gutters. Top-down order: sticky blurred header nav, hero (12-col grid: 6 copy / 6 organic photo), dark ink stats band (4 stats), Selected Work (4-up card grid), Services (4 intro col + 8 list col, numbered rows), About/Values (5 photo / 7 values with 3 cards), terracotta Contact block (6 copy / 6 form card), dark footer (4 columns + bottom bar). Sections alternate sand / sandhi / ink / terra backgrounds for rhythm. Responsive: grids collapse to 1-2 cols on mobile, nav links hide behind lg, blob washes clip via overflow-hidden.", "prompts": [{"part": "Sticky nav", "prompt": "A sticky top header (z-50) with a translucent sand background (bg-sand/85) and backdrop blur+saturate. Inside a max-w-7xl row, height 72px: left = a circular terracotta badge with a leaf icon plus the 'Loam.' wordmark in Fraunces (the period in terracotta); center = horizontal text links (Work, Services, Studio, Contact) in muted ink, hidden below lg; right = a dark ink pill CTA 'Start a project' with an up-right arrow icon that darkens to terracotta on hover. Thin ink/10 bottom border."}, {"part": "Hero", "prompt": "Two-column hero on a 12-col grid (lg:6/6) with two large blurred organic background washes (clay and olive blobs). Left: an olive-tinted pill eyebrow with a sparkle icon ('Agency websites, grown by prompt'), then a huge Fraunces 700 headline using clamp(2.6rem,5.4vw,4.6rem) with tight leading; one phrase ('made by hand,') is italic terracotta and underlined by a hand-drawn SVG squiggle stroke. Sub-paragraph in muted ink, then two pill CTAs (solid terracotta 'Grow your site' with arrow, outlined 'See the canvas' with a terracotta play icon), then an avatar stack (clay/olive/terra circles + a '+9k' ink chip) with 'Trusted by indie studios and product teams'. Right: a leaf-blob-shaped photo (aspect 6/5) with a soft gradient overlay, an absolutely-positioned 'prompt' chip card (sandhi, rounded-3xl) quoting an example prompt, and an olive 'Generated in 40s' pill with a plant icon floating at top-right."}, {"part": "Stats band", "prompt": "A full-bleed dark ink band (bg-ink, text-sand). Inside max-w-7xl, a 4-up grid (2 cols on mobile) of stats: big Fraunces 700 numbers in light clay (#dcae84) like 1,240 / 94% / 40s / 9k+ where the unit (%/s/+) is a smaller muted clay, with an uppercase wide-tracked label beneath in sand/60. Vertical sand/15 dividers between columns on lg."}, {"part": "Selected work grid", "prompt": "A 'Selected work' section on sand with a blurred terra background wash. Header row: terracotta eyebrow, a two-line Fraunces 700 heading ('Studios we grew from a single prompt'), and a right-aligned

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Loam — Warm Earthy Organic Agency Website

- **Source:** `sergiomonteiro-atlas/design-prompts` (`loam-warm-earthy-organic-agency-website`, pinned `6c609069`)
- **Category:** Portfolios (mapped: `Product showcases`)
- **Industry:** Agency & Studio
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Warm earthy organic agency / studio website: sand + terracotta palette, Fraunces serif display type, organic leaf-blob shapes, sticky blurred nav, project-card grid, numbered services list, and a terracotta contact block with a mock prompt form.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#efe7d8`, `#c4633f`, `#6b7048`, `#cf9a6f`, `#2b251d`, `#e6dac5`, `#f6f0e4`, `#a64f30`, `#565a39`, `#dcae84`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Loam — Warm Earthy Organic Agency Website

> Category: Portfolios  ·  Industry: Agency & Studio
> Auto-scaffolded from prompt [`loam-warm-earthy-organic-agency-website`](../../prompts/loam-warm-earthy-organic-agency-website/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm earthy organic editorial. Grounded, handcrafted, slow-and-soft mood: sand/cream base (#efe7d8), terracotta primary action color (#c4633f), muted olive (#6b7048) and clay (#cf9a6f) accents, near-black warm ink for text (#2b251d). Fraunces serif for all headings (optical sizing, weights 600-700, with italics for emphasis), Inter for UI/body. Organic blobby radii (border-radius:'organic' = 2.5rem plus custom leaf-blob shapes), generous whitespace, soft layered shadows tinted by ink/terra, a faint radial-dot paper grain, and large blurred organic background washes behind sections.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#efe7d8`
- `#c4633f`
- `#6b7048`
- `#cf9a6f`
- `#2b251d`
- `#e6dac5`
- `#f6f0e4`
- `#a64f30`
- `#565a39`
- `#dcae84`
- `#5c5345`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design in a warm earthy organic editorial style. Palette: sand base #efe7d8 (darker sand #e6dac5, lighter sand #f6f0e4), terracotta primary #c4633f (dark #a64f30), olive #6b7048 (dark #565a39), clay #cf9a6f (light #dcae84), warm ink text #2b251d (soft #5c5345). Headings use the Fraunces serif (font-optical-sizing:auto, weights 600/700, italic for one emphasized phrase); body and UI use Inter (400-700). Use organic blob border-radii: a reusable 'organic' radius of 2.5rem on cards and the contact form, plus irregular leaf-blob radii (e.g. 64% 36% 57% 43% / 47% 56% 44% 53%) for the hero photo, about photo and large blurred background washes. Apply a faint paper grain via a radial-dot background (rgba(43,37,29,0.035) 1px dots on a 4px grid). Use soft, warm-tinted layered shadows (shadow-ink/20, shadow-terra/25). Buttons are fully rounded pills; eyebrow labels are uppercase with wi
