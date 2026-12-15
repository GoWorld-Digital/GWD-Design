# Design at the Speed of Thought — Editorial Split Sign-Up (`dp-design-at-the-speed-of-thought-editorial-split-sign-up`)

> An editorial, magazine-style sign-up screen built as a full split-screen landing: a sticky translucent cream nav over a two-pane main. The LEFT is an oversized Fraunces-serif brand panel on…

## Metadata
- **ID:** `dp-design-at-the-speed-of-thought-editorial-split-sign-up`
- **Slug:** `design-at-the-speed-of-thought-editorial-split-sign-up`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/design-at-the-speed-of-thought-editorial-split-sign-up/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
An editorial, magazine-style sign-up screen built as a full split-screen landing: a sticky translucent cream nav over a two-pane main. The LEFT is an oversized Fraunces-serif brand panel on a textured deep-burgundy ground (film grain, faint concentric arcs, a soft bloom) with an 'Issue 06 . The Design Agent' eyebrow, a 'Design at the speed of thought.' display headline (italic 'speed'), a value paragraph and a pull-quote testimonial with an initials avatar plus a three-icon feature row. The RIGHT is a near-black ink account-creation column: a 'Start designing, free.' heading, Google + GitHub OAuth buttons above an 'or with email' divider, white burgundy-focus-ring email + password fields (an eye toggle + a four-segment strength meter) and a burgundy 'Create account' CTA. Below the split: a full-bleed cream 'Trusted in the studios shipping fastest' proof strip and a dark ink FAQ/footer accordion. Cream + burgundy + ink palette, Fraunces serif + Inter.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/design-at-the-speed-of-thought-editorial-split-sign-up/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/design-at-the-speed-of-thought-editorial-split-sign-up/DESIGN.md`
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
{"summary": "An editorial, magazine-style sign-up screen built as a full split-screen landing on a warm cream + deep burgundy palette. A translucent sticky cream nav sits over a two-pane main: the LEFT is an oversized serif brand panel on a burgundy ground (a film-grain texture, faint concentric SVG arcs and a soft radial bloom) carrying an uppercase 'Issue 06 . The Design Agent' eyebrow, a clamped Fraunces display headline 'Design at the speed of thought.' (the word 'speed' italic), a value paragraph, and a pull-quote testimonial with an initials avatar plus a three-icon feature row; the RIGHT is a near-black ink account-creation column with a 'Create your account' eyebrow, a Fraunces 'Start designing, free.' heading (the word 'free.' italic burgundy-light), Google + GitHub OAuth buttons above an 'or with email' divider, white email + password fields (icon-leading, with an eye toggle) on the dark ground, a four-segment password-strength meter, a burgundy 'Create account' CTA, a Terms/Privacy footnote, and an enterprise/log-in row. Below the split: a full-bleed cream 'Trusted in the studios shipping fastest' proof strip (serif logo lockups + a stacked-avatar count) and a dark ink FAQ/footer (an accordion of three open/closed questions + a brand column + a legal bar). Warm editorial aesthetic: cream #faf6ef on burgundy #7b2d3b and ink #1c1815, Fraunces serif display + Inter body.", "style": {"description": "A warm, editorial / magazine aesthetic that treats a sign-up like the cover spread of a design journal. Three grounds carry the page: a cream paper #faf6ef, a deep wine burgundy #7b2d3b (the brand pane), and a near-black ink #1c1815 (the form column + footer), with a lighter burgundy #a9485a as the secondary accent and a darker burgundy #5e202b for shadows/blooms. Typography pairs Fraunces (an optical-size serif) for oversized display headlines, the brand wordmark, the pull-quote and the section labels with Inter for body/UI. The burgundy pane is textured: a fine SVG fractal-noise film grain at 5% overlay, faint concentric stroke arcs top-right and a soft blurred burgundy-dark radial bloom bottom-left. Color discipline is tight: cream type on burgundy, cream type on ink, burgundy as the single action color (the CTA, links, the brand tile, focus rings). Inputs are white cards on the dark column that get a burgundy focus ring; links use an animated underline-grow; the CTA and OAuth buttons lift on hover. Calm, high-craft, print-like; warm and human copy with zero em-dashes.", "prompt": "Editorial / magazine-style sign-up landing on a warm cream + deep burgundy + near-black ink palette. Tailwind CDN with a custom theme.extend.colors: cream #faf6ef, creamlo #f3ecdf, ink #1c1815, inksoft #2a241f, burg #7b2d3b, burgdk #5e202b, burglt #a9485a; theme.extend.fontFamily serif ['Fraunces','Georgia','serif'] and sans ['Inter','system-ui','sans-serif']. Load Fraunces (ital, optical-size opsz 9..144, weights 300..700) + Inter (400;500;600) from Google Fonts; body font-family Inter, antialiased + optimizeLegibility, html scroll-behavior smooth. Display class = letter-spacing -0.02em, line-height 0.95; .font-serif uses font-optical-sizing auto. The burgundy brand pane is textured: a .grain::before overlay (a tiled SVG feTurbulence fractalNoise data-URI, opacity 0.05, mix-blend-mode overlay), faint concentric circle SVG arcs (stroke cream at ~0.16 opacity) bleeding off the top-right, and a soft blurred burgdk radial bloom bottom-left. The form column is near-black ink #1c1815 with a left edge-light (a vertical gradient hairline transparent->burglt/40->transparent). Inputs (.field) = white #ffffff fill, 1px #d8cdbb border; on focus-within the border turns burgundy #7b2d3b with a 0 0 0 3px rgba(123,45,59,0.12) ring and a #fffdfa fill; placeholder #a89a85; leading icons #9a8c77. OAuth buttons (.oauth) lift on hover (translate-y -1px + a soft shadow + a #b9ab95 border). The primary CTA (.cta) is a solid burg #7b2d3b button that on hover lifts and casts a 0 12px 30px -8px rgba(123,45,59,0.45) burgundy shadow. Links (.ulink) use an animated background-size underline-grow from 0% to 100% on hover. A .rule class = a horizontal cream gradient hairline. The nav uses .nav-blur = backdrop-filter saturate(140%) blur(10px) over a cream/80 fill. FAQ uses native <details>/<summary> with the marker hidden and a .chev caret that rotates 180deg when open. Icons via Iconify (Phosphor 'ph:*' set + logos:google-icon + mdi:github). Burgundy is the single action/accent color; cream is the type-on-dark color; warm human copy, zero em-dashes ('Design at the speed of thought.', 'No blank artboard ever again.', '50 generation credits on the house. No card, no canvas anxiety.')."}, "layout_and_structure": {"description": "A sticky translucent cream nav, then a full-height two-pane split main (LEFT a burgundy editorial brand panel, RIGHT a near-black ink sign-up form column), then a full-bleed cream 'Trusted in the studios shipping fastest' proof stri

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Design at the Speed of Thought — Editorial Split Sign-Up

- **Source:** `sergiomonteiro-atlas/design-prompts` (`design-at-the-speed-of-thought-editorial-split-sign-up`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
An editorial, magazine-style sign-up screen built as a full split-screen landing: a sticky translucent cream nav over a two-pane main. The LEFT is an oversized Fraunces-serif brand panel on a textured deep-burgundy ground (film grain, faint concentric arcs, a soft bloom) with an 'Issue 06 . The Design Agent' eyebrow, a 'Design at the speed of thought.' display headline (italic 'speed'), a value paragraph and a pull-quote testimonial with an initials avatar plus a three-icon feature row. The RIGHT is a near-black ink account-creation column: a 'Start designing, free.' heading, Google + GitHub OAuth buttons above an 'or with email' divider, white burgundy-focus-ring email + password fields (an eye toggle + a four-segment strength meter) and a burgundy 'Create account' CTA. Below the split: a full-bleed cream 'Trusted in the studios shipping fastest' proof strip and a dark ink FAQ/footer accordion. Cream + burgundy + ink palette, Fraunces serif + Inter.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#faf6ef`, `#7b2d3b`, `#1c1815`, `#a9485a`, `#5e202b`, `#f3ecdf`, `#2a241f`, `#ffffff`, `#d8cdbb`, `#fffdfa`
- **Fonts:** `Fraunces`, `Georgia`, `Inter`, `Create account` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Design at the Speed of Thought — Editorial Split Sign-Up

> Category: Auth & Login  ·  Industry: SaaS
> Auto-scaffolded from prompt [`design-at-the-speed-of-thought-editorial-split-sign-up`](../../prompts/design-at-the-speed-of-thought-editorial-split-sign-up/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A warm, editorial / magazine aesthetic that treats a sign-up like the cover spread of a design journal. Three grounds carry the page: a cream paper #faf6ef, a deep wine burgundy #7b2d3b (the brand pane), and a near-black ink #1c1815 (the form column + footer), with a lighter burgundy #a9485a as the secondary accent and a darker burgundy #5e202b for shadows/blooms. Typography pairs Fraunces (an optical-size serif) for oversized display headlines, the brand wordmark, the pull-quote and the section labels with Inter for body/UI. The burgundy pane is textured: a fine SVG fractal-noise film grain at 5% overlay, faint concentric stroke arcs top-right and a soft blurred burgundy-dark radial bloom bottom-left. Color discipline is tight: cream type on burgundy, cream type on ink, burgundy as the single action color (the CTA, links, the brand tile, focus rings). Inputs are white cards on the dark column that get a burgundy focus ring; links use an animated underline-grow; the CTA and OAuth buttons lift on hover. Calm, high-craft, print-like; warm and human copy with zero em-dashes.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#faf6ef`
- `#7b2d3b`
- `#1c1815`
- `#a9485a`
- `#5e202b`
- `#f3ecdf`
- `#2a241f`
- `#ffffff`
- `#d8cdbb`
- `#fffdfa`
- `#a89a85`
- `#9a8c77`
- `#b9ab95`

## 3. Typography

- `Fraunces`
- `Georgia`
- `Inter`
- `Create account`
- `Trusted in the studios shipping fastest`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Editorial / magazine-style sign-up landing on a warm cream + deep burgundy + near-black ink palette. Tailwind CDN with a custom theme.extend.colors: cream #faf6ef, creamlo #f3ecdf, ink #1c1815, inksoft #2a241f, burg #7b2d3b, burgdk #5e202b, burglt #a9485a; theme.exten
