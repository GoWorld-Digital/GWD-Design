# Welcome back · Lumen — centered-card (true cobalt) (`dp-welcome-back-lumen-centered-card-true-cobalt`)

> A clean centered-card sign-in page on a soft off-white canvas with a single true-cobalt accent: sticky nav, a white rounded-3xl auth card (Google + GitHub social, floating-label…

## Metadata
- **ID:** `dp-welcome-back-lumen-centered-card-true-cobalt`
- **Slug:** `welcome-back-lumen-centered-card-true-cobalt`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/welcome-back-lumen-centered-card-true-cobalt/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A clean centered-card sign-in page on a soft off-white canvas with a single true-cobalt accent: sticky nav, a white rounded-3xl auth card (Google + GitHub social, floating-label email/password with a show/hide toggle, remember-me + forgot, gradient Sign in CTA), and ambient cobalt glows.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/welcome-back-lumen-centered-card-true-cobalt/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/welcome-back-lumen-centered-card-true-cobalt/DESIGN.md`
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
{"summary": "A full-bleed, single-column 'centered-card' sign-in page on a soft off-white canvas. A sticky translucent top nav (Lumen 'L' monogram logo, Product / Templates / Pricing / Docs links, a 'Need help?' link and a cobalt 'Start free' button) sits above a centered auth section. The center holds one max-w-[440px] white rounded-3xl card with a thin cobalt accent rail at the top: a cobalt logo tile, an extrabold 'Welcome back' heading and sub, a 2-up Google + GitHub social row, an 'or with email' divider, floating-label email + password fields (the password has a show/hide eye toggle), a 'Remember me' checkbox with a 'Forgot password?' link, and a full-width cobalt 'Sign in' CTA. Below the card sit a 'Create an account' link and a small security/Terms reassurance line. The background carries faint cobalt radial glows and a center-masked grid.", "style": {"description": "Clean, modern SaaS auth aesthetic built on a single true-cobalt accent (a pigment-rich, violet-leaning blue, NOT stock Tailwind blue) over a soft off-white canvas and slate-grey neutrals. Inter throughout with tight tracking, generous rounding (rounded-3xl card, rounded-xl controls), and a layered, mixed cobalt gradient (not flat) for the logo tiles, the top accent rail and the primary button. Depth comes from a multi-stop card shadow, a glowing button shadow with an inset top highlight, faint cobalt radial background glows, and a center-masked faint grid. Inputs are bordered, filled shells with floating labels that animate up and turn cobalt on focus, plus a 4px cobalt focus ring.", "prompt": "Use a clean modern SaaS authentication aesthetic anchored on a single TRUE-COBALT accent: a pigment-rich, violet-leaning blue (NOT #2563eb stock Tailwind blue), built as a cobalt ramp 50 #eef0ff, 100 #dde2ff, 200 #c2caff, 300 #9aa6ff, 400 #6b78f6, 500 #3f46e8, 600 #2a2fd4, 700 #1f24ad, 800 #1a2289, 900 #171f6b, 950 #0e1347. Page background is soft off-white #f4f5fb; body ink is #101524, secondary/label text 'slatey' #454c66, and muted placeholder text 'mute' #5e667f. Typeface is Inter (weights 400-800) loaded from Google Fonts, antialiased with text-rendering optimizeLegibility, font-feature-settings 'cv11','ss01' and letter-spacing -0.011em; headings are extrabold with tight tracking. The signature brand fill is a mixed (not flat) cobalt gradient: background-color #2a2fd4 with linear-gradient(150deg, #3f46e8 0%, #2a2fd4 46%, #1f24ad 100%), used on the logo tiles, the thin top accent rail and the primary button. Shadows: card = '0 1px 2px rgba(16,21,36,0.04), 0 18px 40px -16px rgba(31,36,173,0.20), 0 48px 90px -48px rgba(16,21,36,0.22)'; button = '0 12px 26px -10px rgba(31,36,173,0.62), inset 0 1px 0 rgba(255,255,255,0.16)'; logo = '0 10px 20px -6px rgba(31,36,173,0.62), inset 0 1px 0 rgba(255,255,255,0.18)'. The card is white, rounded-3xl, with a 1px ring of cobalt-900/10. Form inputs use an 'ifield' shell: #f6f7fb fill, 1.5px solid #d3d8e6 border, 14px radius, hover border #b9c0d6; on focus the border becomes #2a2fd4 with a white fill and a 4px rgba(42,47,212,0.12) ring. Floating labels lift (translateY(-1.55rem) scale .80) and turn #1f24ad semibold on focus or when filled. The background carries faint cobalt radial glows (rgba(31,36,173,0.10), rgba(107,120,246,0.10), rgba(42,47,212,0.07)) plus a 46px cobalt line grid (rgba(31,36,173,0.05)) masked by a radial fade at 50% 44%. Text selection is rgba(42,47,212,0.20). Buttons and links use smooth cubic-bezier transitions (CTA lifts -1px and brightens on hover; nav links get an animated 2px cobalt underline)."}, "layout_and_structure": {"description": "A sticky full-bleed top nav above a single full-bleed auth main that vertically centers one card. The main is min-h-[calc(100vh-4rem)], grain background with the masked grid, and an inner max-w-6xl wrapper. The card itself is max-w-[440px], centered, with a header block (top accent rail, logo, heading, sub) over a body block (social row, divider, form). A footer sign-up link and a security/Terms line sit below the card. The layout reflows cleanly to a narrow single column on mobile (nav links and the 'Need help?' link hide; the card and its paddings shrink).", "prompts": [{"part": "Sticky nav (full-bleed)", "prompt": "A sticky top header (z-50, h-16) spanning full width: off-white #f4f5fb at 85% opacity with backdrop-blur and a 1px cobalt-900/10 bottom border. Inner row is max-w-6xl, px-6, items spaced between. Left: a 36px cobalt-gradient rounded-[11px] logo tile (shadow-logo) holding a white 'L' monogram SVG mark (an L stroke with a small light-blue #bfeaff dot), next to a 17px extrabold 'Lumen' wordmark in ink. Center (hidden below md): ghost nav links Product / Templates / Pricing / Docs in 14px medium slatey, each with an animated 2px cobalt underline on hover. Right: a 'Need help?' text link (hidden on small screens) and a cobalt-gradient rounded-lg 'Start free' button (px-4 py-2, semibold white, shadow-btn, lifts on hover)."}, {"part": "Auth s

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Welcome back · Lumen — centered-card (true cobalt)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`welcome-back-lumen-centered-card-true-cobalt`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A clean centered-card sign-in page on a soft off-white canvas with a single true-cobalt accent: sticky nav, a white rounded-3xl auth card (Google + GitHub social, floating-label email/password with a show/hide toggle, remember-me + forgot, gradient Sign in CTA), and ambient cobalt glows.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#2563eb`, `#eef0ff`, `#dde2ff`, `#c2caff`, `#9aa6ff`, `#6b78f6`, `#3f46e8`, `#2a2fd4`, `#1f24ad`, `#1a2289`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Welcome back · Lumen — centered-card (true cobalt)

> Category: Auth & Login  ·  Industry: SaaS
> Auto-scaffolded from prompt [`welcome-back-lumen-centered-card-true-cobalt`](../../prompts/welcome-back-lumen-centered-card-true-cobalt/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Clean, modern SaaS auth aesthetic built on a single true-cobalt accent (a pigment-rich, violet-leaning blue, NOT stock Tailwind blue) over a soft off-white canvas and slate-grey neutrals. Inter throughout with tight tracking, generous rounding (rounded-3xl card, rounded-xl controls), and a layered, mixed cobalt gradient (not flat) for the logo tiles, the top accent rail and the primary button. Depth comes from a multi-stop card shadow, a glowing button shadow with an inset top highlight, faint cobalt radial background glows, and a center-masked faint grid. Inputs are bordered, filled shells with floating labels that animate up and turn cobalt on focus, plus a 4px cobalt focus ring.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#2563eb`
- `#eef0ff`
- `#dde2ff`
- `#c2caff`
- `#9aa6ff`
- `#6b78f6`
- `#3f46e8`
- `#2a2fd4`
- `#1f24ad`
- `#1a2289`
- `#171f6b`
- `#0e1347`
- `#f4f5fb`
- `#101524`
- `#454c66`
- `#5e667f`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a clean modern SaaS authentication aesthetic anchored on a single TRUE-COBALT accent: a pigment-rich, violet-leaning blue (NOT #2563eb stock Tailwind blue), built as a cobalt ramp 50 #eef0ff, 100 #dde2ff, 200 #c2caff, 300 #9aa6ff, 400 #6b78f6, 500 #3f46e8, 600 #2a2fd4, 700 #1f24ad, 800 #1a2289, 900 #171f6b, 950 #0e1347. Page background is soft off-white #f4f5fb; body ink is #101524, secondary/label text 'slatey' #454c66, and muted placeholder text 'mute' #5e667f. Typeface is Inter (weights 400-800) loaded from Google Fonts, antialiased with text-rendering optimizeLegibility, font-feature-settings 'cv11','ss01' and letter-spacing -0.011em; headings are extrabold with tight tracking. The signature brand fi
