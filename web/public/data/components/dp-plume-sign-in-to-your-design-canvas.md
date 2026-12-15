# Plume · Sign in to your design canvas (`dp-plume-sign-in-to-your-design-canvas`)

> Warm, illustrated AI design-agent sign-in landing in sky-blue and coral: a sticky frosted nav over a two-panel side-panel login card (gradient illustration aside plus email, password and…

## Metadata
- **ID:** `dp-plume-sign-in-to-your-design-canvas`
- **Slug:** `plume-sign-in-to-your-design-canvas`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/plume-sign-in-to-your-design-canvas/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Warm, illustrated AI design-agent sign-in landing in sky-blue and coral: a sticky frosted nav over a two-panel side-panel login card (gradient illustration aside plus email, password and social auth), floating blobs, dot-grid texture and rounded-everything Nunito type.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/plume-sign-in-to-your-design-canvas/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/plume-sign-in-to-your-design-canvas/DESIGN.md`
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
{"summary": "A warm, illustrated marketing-plus-sign-in landing page for a friendly AI product-design agent. A sticky frosted nav sits above a full-bleed sky-gradient hero that splits into a left-side product pitch and a right-side two-panel sign-in card: a coral-to-sky gradient illustration aside next to a clean email/password form with social login. Below the fold: a logo trust strip, a three-up feature grid, a full-bleed gradient prompt-library showcase band, a soft CTA card, and a dark footer. Rounded-everything, floating ambient blobs, a dot-grid texture and a playful hand-drawn underline give it an approachable, human feel.", "style": {"description": "Soft, rounded, friendly SaaS aesthetic in a sky-blue + coral palette on a near-white cloud background. Heavy use of large border radii (2rem / 2.75rem), layered soft shadows with sky-tinted glows, blurred floating blobs, a faint blue dot-grid, and a hand-drawn coral underline accent. Typography is the rounded Nunito family pushed to very heavy weights (800-900) for warmth and confidence.", "prompt": "Design a friendly, rounded SaaS landing-plus-auth page. Palette: cloud near-white background #f7fbff; primary sky blues sky-400 #38bdf8, sky-500 #0ea5e9, sky-600 #0284c7, sky-700 #0369a1, deep sky-900 #0c4a6e, light sky-50 #f0f9ff / sky-100 #e0f2fe / sky-200 #bae6fd / sky-300 #7dd3fc; coral accents coral-300 #fda4af, coral-400 #fb7185, coral-500 #f43f5e, coral-600 #e11d48; ink text ink-900 #0f2030 (headings), ink-700 #33485c (body strong), ink-500 #5b7184 (muted). Typography: Nunito (Google Font) for everything, weights 600-900, very heavy 900 for headings and buttons, tight tracking on large headings. Shapes: large rounded corners everywhere (rounded-2xl through rounded-5xl = 2rem/2.75rem), pill buttons, soft sky-tinted shadows (e.g. 0 24px 60px -22px rgba(56,189,248,0.45) for primary, 0 40px 90px -30px rgba(15,32,48,0.30) for cards). Texture: subtle radial dot-grid (sky dots at 22px spacing, ~20-60% opacity) and several large blurred pastel circles floating with slow ease-in-out animations. Accents: a hand-drawn coral SVG underline swoosh under a key hero word; feather/sparkle/check Phosphor icons. Mood: warm, optimistic, human, never corporate-stiff."}, "layout_and_structure": {"description": "Single vertical scroll, all sections centered in a max-width 72rem (max-w-6xl) container with px-5 / sm:px-8 gutters. Order top-to-bottom: sticky nav, full-bleed hero with two-column pitch + sign-in card, logo strip, three-up feature grid, full-bleed gradient showcase band, centered CTA card, dark footer. The hero uses an asymmetric 1.05fr / 1fr two-column grid on large screens and stacks to a single centered column on mobile.", "prompts": [{"part": "Sticky nav", "prompt": "A sticky top header (sticky top-0, z-50) with a translucent white backdrop-blur background (bg-white/75) and a thin sky-100 bottom border. Inside a max-w-6xl row, h-16: left = brand lockup (a 9x9 rounded-2xl gradient tile from sky-400 to coral-400 holding a white feather icon, plus the wordmark 'Plume' in font-900); center (hidden on mobile) = nav links Features / Prompt library / Showcase / Pricing in font-700 ink-700 with sky-500 hover; right = a 'Log in' text link and a black (ink-900) pill 'Start free' button with a right-arrow icon that turns sky-500 on hover."}, {"part": "Hero (left pitch column)", "prompt": "Left column of the hero: a small white pill badge with a coral sparkle icon reading 'Now with one-prompt page generation'; a huge font-900 headline 'Design what you're imagining, in plain words.' where 'imagining' is sky-500 and 'words' carries a hand-drawn coral underline SVG swoosh; a muted ink-500 subhead paragraph; a row of three check-circle feature ticks (Free to start / No card needed / Export to code) with sky-400 icons; and a social-proof row with four overlapping 40px gradient avatar circles (last one ink-900 reading '+9k') beside the line 'Builders shipping UI with Plume every week.' Left-aligned on desktop, centered on mobile."}, {"part": "Hero (right sign-in card)", "prompt": "Right column: a side-panel sign-in card. Wrap it in a soft blurred gradient halo (-inset-3, sky-200 to coral-200, blur). The card itself is white, rounded-5xl, big card shadow, ring-1 sky-100, and splits into two columns on >=sm (200px illustration aside + flexible form). Float a small white 'SOC 2 secure / Your work stays yours' chip with a sky shield-check icon at the bottom-left corner, overlapping the card."}, {"part": "Logo trust strip", "prompt": "A full-width white band with top+bottom sky-100 borders. Centered uppercase tracked label 'Loved by teams at', then a wrapped row of five fictional logo lockups (icon + wordmark in font-900, ink-500 at ~70% opacity): Orbit (planet), Stackly (cube), Boltline (lightning), Fernly (leaf), Prism (diamond)."}, {"part": "Feature grid", "prompt": "On the cloud background: a left-aligned section header with a sky-100 pill 'Why builders pick Plume', a two-line

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Plume · Sign in to your design canvas

- **Source:** `sergiomonteiro-atlas/design-prompts` (`plume-sign-in-to-your-design-canvas`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Warm, illustrated AI design-agent sign-in landing in sky-blue and coral: a sticky frosted nav over a two-panel side-panel login card (gradient illustration aside plus email, password and social auth), floating blobs, dot-grid texture and rounded-everything Nunito type.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f7fbff`, `#38bdf8`, `#0ea5e9`, `#0284c7`, `#0369a1`, `#0c4a6e`, `#f0f9ff`, `#e0f2fe`, `#bae6fd`, `#7dd3fc`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Plume · Sign in to your design canvas

> Category: Auth & Login  ·  Industry: SaaS
> Auto-scaffolded from prompt [`plume-sign-in-to-your-design-canvas`](../../prompts/plume-sign-in-to-your-design-canvas/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Soft, rounded, friendly SaaS aesthetic in a sky-blue + coral palette on a near-white cloud background. Heavy use of large border radii (2rem / 2.75rem), layered soft shadows with sky-tinted glows, blurred floating blobs, a faint blue dot-grid, and a hand-drawn coral underline accent. Typography is the rounded Nunito family pushed to very heavy weights (800-900) for warmth and confidence.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f7fbff`
- `#38bdf8`
- `#0ea5e9`
- `#0284c7`
- `#0369a1`
- `#0c4a6e`
- `#f0f9ff`
- `#e0f2fe`
- `#bae6fd`
- `#7dd3fc`
- `#fda4af`
- `#fb7185`
- `#f43f5e`
- `#e11d48`
- `#0f2030`
- `#33485c`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a friendly, rounded SaaS landing-plus-auth page. Palette: cloud near-white background #f7fbff; primary sky blues sky-400 #38bdf8, sky-500 #0ea5e9, sky-600 #0284c7, sky-700 #0369a1, deep sky-900 #0c4a6e, light sky-50 #f0f9ff / sky-100 #e0f2fe / sky-200 #bae6fd / sky-300 #7dd3fc; coral accents coral-300 #fda4af, coral-400 #fb7185, coral-500 #f43f5e, coral-600 #e11d48; ink text ink-900 #0f2030 (headings), ink-700 #33485c (body strong), ink-500 #5b7184 (muted). Typography: Nunito (Google Font) for everything, weights 600-900, very heavy 900 for headings and buttons, tight tracking on large headings. Shapes: large rounded corners everywhere (rounded-2xl through rounded-5xl = 2rem/2.75rem), pill buttons, soft sky-tinted shadows (e.g. 0 24px 60px -22px rgba(56,189,248,0.45) for primary, 0 40px 90px -30px rgba(15,32,48,0.30) for cards). Texture: subtle radial dot-grid (sky dots at 22px sp …

## 5. Layout

Single vertical scroll, all sections centered in a max-width 72rem (max-w-6xl) container with px-5 / sm:px-8 gutters. Order top-to
