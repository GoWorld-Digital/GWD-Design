# Atelier — Design, Spoken Into Being (editorial serif / burgundy) (`dp-atelier-design-spoken-into-being-editorial-serif-burgundy`)

> An editorial, print-magazine CTA: an oversized Fraunces serif statement with a single burgundy italic line on warm cream paper, closed by an understated text-link call to action and a…

## Metadata
- **ID:** `dp-atelier-design-spoken-into-being-editorial-serif-burgundy`
- **Slug:** `atelier-design-spoken-into-being-editorial-serif-burgundy`
- **Status:** `REFERENCE`
- **Section:** `components` (components, blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/atelier-design-spoken-into-being-editorial-serif-burgundy/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
An editorial, print-magazine CTA: an oversized Fraunces serif statement with a single burgundy italic line on warm cream paper, closed by an understated text-link call to action and a no-card trust line, framed by a sticky nav and a newsletter footer.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/atelier-design-spoken-into-being-editorial-serif-burgundy/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/atelier-design-spoken-into-being-editorial-serif-burgundy/DESIGN.md`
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
{"summary": "A quiet, editorial CTA section that fills a near-full-viewport canvas: an oversized three-line serif statement ('Describe it. / Watch it / become design.') with the middle line set in burgundy italic, introduced by a centered hairline eyebrow and closed by a single understated text-link call to action ('Start with a single prompt') plus a no-risk trust line. It is framed top and bottom as a real page: a sticky translucent nav with a burgundy dot logo, a faint uppercase editorial index line, and a footer carrying a newsletter capture field and social links. The whole thing sits on a warm cream paper background with a barely-there printed-grain texture.", "style": {"description": "Print-editorial / luxury-magazine aesthetic translated to the web: warm cream paper canvas, near-black ink, and ONE muted burgundy accent. The voice is the typography itself \u2014 an oversized optical serif (Fraunces) for the statement and links set against quiet Inter sans for nav, labels and body. No buttons, cards, gradients or shadows; the only ornament is hairline rules, animated text underlines, and a faint radial dot-grain. Tight negative leading and negative tracking on the display serif give it a confident masthead feel; uppercase, wide-tracked micro-labels do the editorial signposting.", "prompt": "Build a warm print-editorial look. Background is cream paper #faf6ef; text ink is near-black #1c1815; the single accent is a muted burgundy #7b2d3b \u2014 use it ONLY for the logo dot, the italic middle statement line, the eyebrow label, hairline accents, link hovers and the footer Subscribe action. Two typefaces: Fraunces (an optical serif, weights 300-600, with the italic used for emphasis) for the statement headline and the CTA link; Inter (300/400/500) for nav, micro-labels, body and the footer. Set the display statement with very tight leading (line-height ~0.98) and negative letter-spacing (-0.02em) at a fluid clamp(2.7rem, 9vw, 7.5rem). Micro-labels are uppercase, ~12px, very wide tracking (0.28-0.34em) in burgundy or ink at low opacity (ink/35-40). NO buttons, NO cards, NO box shadows, NO gradients beyond a single hairline; ornament is limited to: thin 1px rules (border-ink/10, burgundy/40 hairline accents), animated underlines, and a faint radial dot 'grain' overlay (radial-gradient #1c1815 0.5px dots on a 4px tile at ~3.5% opacity). Antialiased text. Everything centered and airy with generous vertical breathing room (section min-height ~86vh, py-24->32)."}, "layout_and_structure": {"description": "A single near-full-viewport CTA section centered vertically, framed by a sticky nav above and a footer below, all inside a centered max-w-[1180px] column with px-6->10 gutters. Top to bottom: sticky nav; an absolutely-positioned faint editorial index line; a centered eyebrow with flanking hairlines; the oversized three-line serif statement; an understated text-link CTA with a trust line; then a footer with a newsletter capture form and link/colophon rows. Everything reflows to a single clean column on mobile (nav links and the index line hide, hairlines drop).", "prompts": [{"part": "Sticky nav", "prompt": "A sticky top header (sticky top-0 z-50) on a translucent cream backdrop (bg-cream/85, backdrop-blur-md) with a bottom hairline (border-ink/10). Inside the max-w-[1180px] column, h-16, items justified between: LEFT = a small 8px burgundy dot + a Fraunces 'Atelier' wordmark (~19px, tight tracking); CENTER (hidden on mobile, md:flex) = four Inter links 'Library / Canvas / Pricing / Showcase' at ~14px ink/70 with an animated burgundy underline that grows on hover; RIGHT = a quiet text link 'Open the canvas ->' (~14px) that turns burgundy on hover."}, {"part": "Editorial index line", "prompt": "An absolutely-positioned, lg-only row pinned near the top of the CTA section inside the same max-w column, justified between, in uppercase ~11px ink/35 with very wide tracking (0.28em): left reads 'Idea -> Interface'; right reads a Fraunces italic, normal-case 'No. 01 \u2014 The Invitation' in ink/40. Pointer-events none; it is pure editorial signposting."}, {"part": "Eyebrow", "prompt": "A centered eyebrow row, mb-10->14: a short 40px burgundy/40 hairline, the label 'Ready when you are' in uppercase ~12px burgundy with 0.34em tracking, and a matching hairline on the right (the hairlines hidden on mobile)."}, {"part": "Oversized serif statement", "prompt": "The hero of the section: a centered Fraunces, normal-weight h1 of three block lines at clamp(2.7rem,9vw,7.5rem), tight leading (~0.98) and negative tracking. Line 1 'Describe it.' in ink; line 2 'Watch it' in burgundy #7b2d3b ITALIC; line 3 'become design.' in ink. The single italic burgundy line is the only color in the headline and carries the whole accent."}, {"part": "Understated text-link CTA + trust line", "prompt": "mt-14->20, centered column. The CTA is NOT a button: a Fraunces text link 'Start with a single prompt' at clamp(1.45rem,2.6vw,2.05rem) with a trailing

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Atelier — Design, Spoken Into Being (editorial serif / burgundy)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`atelier-design-spoken-into-being-editorial-serif-burgundy`, pinned `6c609069`)
- **Category:** Forms & Contact (mapped: `Forms`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
An editorial, print-magazine CTA: an oversized Fraunces serif statement with a single burgundy italic line on warm cream paper, closed by an understated text-link call to action and a no-card trust line, framed by a sticky nav and a newsletter footer.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#faf6ef`, `#1c1815`, `#7b2d3b`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Atelier — Design, Spoken Into Being (editorial serif / burgundy)

> Category: Forms & Contact  ·  Industry: General
> Auto-scaffolded from prompt [`atelier-design-spoken-into-being-editorial-serif-burgundy`](../../prompts/atelier-design-spoken-into-being-editorial-serif-burgundy/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Print-editorial / luxury-magazine aesthetic translated to the web: warm cream paper canvas, near-black ink, and ONE muted burgundy accent. The voice is the typography itself — an oversized optical serif (Fraunces) for the statement and links set against quiet Inter sans for nav, labels and body. No buttons, cards, gradients or shadows; the only ornament is hairline rules, animated text underlines, and a faint radial dot-grain. Tight negative leading and negative tracking on the display serif give it a confident masthead feel; uppercase, wide-tracked micro-labels do the editorial signposting.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#faf6ef`
- `#1c1815`
- `#7b2d3b`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Build a warm print-editorial look. Background is cream paper #faf6ef; text ink is near-black #1c1815; the single accent is a muted burgundy #7b2d3b — use it ONLY for the logo dot, the italic middle statement line, the eyebrow label, hairline accents, link hovers and the footer Subscribe action. Two typefaces: Fraunces (an optical serif, weights 300-600, with the italic used for emphasis) for the statement headline and the CTA link; Inter (300/400/500) for nav, micro-labels, body and the footer. Set the display statement with very tight leading (line-height ~0.98) and negative letter-spacing (-0.02em) at a fluid clamp(2.7rem, 9vw, 7.5rem). Micro-labels are uppercase, ~12px, very wide tracking (0.28-0.34em) in burgundy or ink at low opacity (ink/35-40). NO buttons, NO cards, NO box shadows, NO gradients beyond a single hairline; ornament is limited to: thin 1px rules (border-ink/10, burgun …

## 5. Layout

A
