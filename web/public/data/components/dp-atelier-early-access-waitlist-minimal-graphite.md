# Atelier · Early Access (waitlist-minimal-graphite) (`dp-atelier-early-access-waitlist-minimal-graphite`)

> Minimal monochrome graphite-on-paper waitlist / early-access landing for an AI design tool: a warm off-white ground with near-black ink and one platinum grey (no color accent), a big tight…

## Metadata
- **ID:** `dp-atelier-early-access-waitlist-minimal-graphite`
- **Slug:** `atelier-early-access-waitlist-minimal-graphite`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/atelier-early-access-waitlist-minimal-graphite/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Minimal monochrome graphite-on-paper waitlist / early-access landing for an AI design tool: a warm off-white ground with near-black ink and one platinum grey (no color accent), a big tight black-weight headline, a centered single-field email + button waitlist form with overlapping social-proof avatars, scattered graphite confetti strokes, a logo trust strip, a 3-step how-it-works grid and an inverted full-bleed dark closing CTA.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/atelier-early-access-waitlist-minimal-graphite/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/atelier-early-access-waitlist-minimal-graphite/DESIGN.md`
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
{"summary": "A minimal, graphite-on-paper waitlist / early-access landing for an AI product design tool ('Atelier'). The whole page is monochrome: a warm off-white paper ground, near-black graphite ink for type and accents, and a single platinum grey. The centered hero is a waitlist capture, a big tight headline over a one-line email + button form with social-proof avatars, surrounded by scattered hand-drawn graphite strokes (monochrome confetti) and soft glows. Below it a logo trust strip, a 3-step 'how it works', a full-bleed dark closing CTA with a second email capture, and a footer. The mood is calm, editorial, premium and confident: lots of negative space, ultra-tight black type, one accent (the ink itself).", "style": {"description": "Strictly monochrome, editorial-minimal SaaS aesthetic. The canvas is warm off-white paper (#fbfbfa). All ink is near-black graphite #1c1c1e with a slightly lighter #2c2c2e for secondary fills and a single platinum grey #c7c7cc for tints; there is no color accent at all, the contrast IS the design. Type is Inter (weights 400-900); the hero headline is black-weight (900) with very tight tracking (-0.05em) and crushed ~0.92 leading, scaling up to ~5.25rem. Body text is graphite at graduated opacities (full for headings, ~65% for body/labels). Surfaces are white (#ffffff) or paper cards with hairline ink borders (ink at 6-10% opacity) and soft, low layered shadows (field-shadow: 0 1px 2px rgba(28,28,30,.04), 0 8px 24px -12px rgba(28,28,30,.18); btn-shadow deeper for the dark pill). The texture system: a faint dot-grain (radial-gradient #1c1c1e 0.5px dots on a 22px cell at ~4% opacity) plus large soft platinum/ink radial glows behind the hero, and 'stroke-deco' scattered short rotated graphite bars (monochrome confetti) replacing the reference's colored marks. Corners are soft (rounded-xl inputs/buttons, rounded-2xl cards, rounded-full pills/avatars). Selection is inverted (ink background, paper text). Everything reads soft, paper-like, confident and uncluttered.", "prompt": "Design a minimal monochrome waitlist / early-access landing page. Use ONLY a graphite-on-paper palette: a warm off-white paper background #fbfbfa, near-black graphite ink #1c1c1e for type, accents, the dark CTA and the primary button, a slightly lighter graphite #2c2c2e for secondary fills, and one platinum grey #c7c7cc for tints; pure white #ffffff for input/card fills. No color accent whatsoever, the black-on-paper contrast is the whole look. Typography is Inter, weights 400 to 900: the hero headline is black (900) with very tight letter-spacing (-0.05em) and ~0.92 line-height, scaling from ~3.4rem to ~5.25rem; section headings are extrabold/black; eyebrows and labels are 12px uppercase with wide ~0.14-0.16em tracking in ink at 65%; body is 14-18px in ink at ~65%. Surfaces are white or paper with hairline borders (ink at 6-10% opacity) and soft low shadows (0 1px 2px rgba(28,28,30,.04), 0 8px 24px -12px rgba(28,28,30,.18)); the primary button is a solid graphite #1c1c1e pill/rect with paper text and a deeper drop-shadow. Background texture: a faint radial-dot grain (#1c1c1e 0.5px dots, 22px cell, ~4% opacity), a couple of large soft radial glows (platinum #c7c7cc at ~30% and ink at ~3%, heavily blurred) behind the hero, and scattered short rotated graphite stroke-bars (2px tall, rounded, ~55% opacity, in #1c1c1e/#2c2c2e/#c7c7cc) as monochrome confetti around the headline. Corners: rounded-xl inputs/buttons, rounded-2xl cards, rounded-full pills and avatars. Inverted text selection (ink bg, paper text). Mood: calm, editorial, premium, high-contrast monochrome, lots of negative space."}, "layout_and_structure": {"description": "A full single-scroll landing: a slim sticky glass nav, a tall centered hero/waitlist section, a logo trust strip, a 3-step 'how it works' grid, a full-bleed dark closing CTA, and a footer. The hero is centered in a narrow max-w-3xl column (eyebrow pill, headline, subcopy, a one-row email+button form, then a social-proof avatar stack + count) over a full-bleed textured background with glows and scattered graphite strokes. The other sections center their content in a max-w-6xl container. The defining structural moves: the centered single-field waitlist form with overlapping social-proof avatars, and the monochrome scattered-stroke hero background.", "prompts": [{"part": "Sticky glass nav", "prompt": "A sticky top header, full width, z-50, with a 1px bottom border in ink at 6% and a translucent paper background (#fbfbfa at 80%) with a strong backdrop blur. Inner row max-w-6xl, 64px (h-16) tall, space-between, ~24-32px side padding. Left: the logo = a 32px graphite (#1c1c1e) rounded-lg tile holding a paper-colored diamonds icon (ph:diamonds-four-fill) next to a 15px bold 'Atelier' wordmark with very tight tracking. Center (md+ only): three nav links 'Showcase', 'How it works', 'Pricing' in 13.5px medium ink/65 that darken to full ink on hover. Right: a 'Sign in' text link (ink/65, sm+

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Atelier · Early Access (waitlist-minimal-graphite)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`atelier-early-access-waitlist-minimal-graphite`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Minimal monochrome graphite-on-paper waitlist / early-access landing for an AI design tool: a warm off-white ground with near-black ink and one platinum grey (no color accent), a big tight black-weight headline, a centered single-field email + button waitlist form with overlapping social-proof avatars, scattered graphite confetti strokes, a logo trust strip, a 3-step how-it-works grid and an inverted full-bleed dark closing CTA.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#fbfbfa`, `#1c1c1e`, `#2c2c2e`, `#c7c7cc`, `#ffffff`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Atelier · Early Access (waitlist-minimal-graphite)

> Category: Auth & Login  ·  Industry: SaaS
> Auto-scaffolded from prompt [`atelier-early-access-waitlist-minimal-graphite`](../../prompts/atelier-early-access-waitlist-minimal-graphite/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Strictly monochrome, editorial-minimal SaaS aesthetic. The canvas is warm off-white paper (#fbfbfa). All ink is near-black graphite #1c1c1e with a slightly lighter #2c2c2e for secondary fills and a single platinum grey #c7c7cc for tints; there is no color accent at all, the contrast IS the design. Type is Inter (weights 400-900); the hero headline is black-weight (900) with very tight tracking (-0.05em) and crushed ~0.92 leading, scaling up to ~5.25rem. Body text is graphite at graduated opacities (full for headings, ~65% for body/labels). Surfaces are white (#ffffff) or paper cards with hairline ink borders (ink at 6-10% opacity) and soft, low layered shadows (field-shadow: 0 1px 2px rgba(28,28,30,.04), 0 8px 24px -12px rgba(28,28,30,.18); btn-shadow deeper for the dark pill). The texture system: a faint dot-grain (radial-gradient #1c1c1e 0.5px dots on a 22px cell at ~4% opacity) plus large soft platinum/ink radial glows behind the hero, and 'stroke-deco' scattered short rotated graphite bars (monochrome confetti) replacing the reference's colored marks. Corners are soft (rounded-xl inputs/buttons, rounded-2xl cards, rounded-full pills/avatars). Selection is inverted (ink background, paper text). Everything reads soft, paper-like, confident and uncluttered.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#fbfbfa`
- `#1c1c1e`
- `#2c2c2e`
- `#c7c7cc`
- `#ffffff`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a minimal monochrome waitlist / early-access landing page. Use ONLY a graphite-on-paper palette: a warm off-white paper background #fbfbfa, near-black graphite ink #1c1c1e for type, accents, the dark CTA and the primary button, a slightly lighter gra
