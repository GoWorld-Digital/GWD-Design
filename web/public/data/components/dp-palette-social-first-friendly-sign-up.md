# Palette — Social-first friendly sign-up (`dp-palette-social-first-friendly-sign-up`)

> A warm, social-first sign-up screen on a cream canvas: a two-column hero+signup landing with a friendly product pitch on the left (hand-drawn underline, teal-check benefits, a 5-star…

## Metadata
- **ID:** `dp-palette-social-first-friendly-sign-up`
- **Slug:** `palette-social-first-friendly-sign-up`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/palette-social-first-friendly-sign-up/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A warm, social-first sign-up screen on a cream canvas: a two-column hero+signup landing with a friendly product pitch on the left (hand-drawn underline, teal-check benefits, a 5-star social-proof cluster) and a white rounded card on the right that leads with three full-width stacked social-auth buttons (Google, GitHub, Apple) above an 'or sign up with email' divider and a single email field with a coral 'Create account' CTA. Coral + teal accents, Poppins, a sticky blurred nav, a logo marquee, a three-step how-it-works, and a dark gradient CTA band.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/palette-social-first-friendly-sign-up/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/palette-social-first-friendly-sign-up/DESIGN.md`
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
{"summary": "A warm, social-first sign-up screen: a two-column hero+signup landing on a cream canvas under a sticky blurred nav, where the LEFT column is a friendly product pitch (an eyebrow pill, a big tracking-tight headline with a hand-drawn teal underline on one accent word, a value paragraph, a three-item teal-check benefit list, and a stacked-avatar social-proof cluster with a 5-star rating) and the RIGHT column is a white rounded-4xl account-creation card that leads with three full-width stacked social-auth buttons (Google, GitHub, Apple) ABOVE an 'or sign up with email' divider, then a single icon-leading email field and a coral 'Create account' CTA, a legal footnote, and a 'Log in' footer. Below the fold: a 'Trusted by' logo marquee, a three-step 'how it works' section, a dark gradient CTA band, and a light social footer. Friendly indie-maker SaaS aesthetic (cream + coral + teal, Poppins), in the lineage of the 21st.dev / Tailark 'Login 1' social-first auth pattern.", "style": {"description": "Warm, friendly, approachable indie-maker SaaS aesthetic on a soft cream canvas with a coral primary accent and a teal secondary accent, set in Poppins. Rounded, pillowy surfaces (rounded-2xl inputs/buttons, rounded-4xl = 2rem cards), hairline cream borders, soft layered shadows with a coral-tinted glow under the hero card, decorative blurred coral/teal blobs and a faint two-color radial grain behind the hero, and playful touches (a hand-drawn SVG underline, a 5-star rating, gradient avatar chips). High polish, high warmth, low noise.", "prompt": "Warm, friendly indie-maker SaaS sign-up + landing screen. Background canvas cream #fdf9f3; cards/surfaces white #ffffff. Typeface: Poppins (weights 400/500/600/700/800) from Google Fonts, antialiased, with sans fallback ui-sans-serif, system-ui, sans-serif. Two accent hues: a coral primary scale (DEFAULT #ff7a59, 600 #c8431f, 700 #b83a16) and a teal secondary scale (DEFAULT #2bb6a3, 600 #1fa18f, 700 #16776a). Neutrals: ink (headings/body strong) #23201d, muted (secondary text) #736c63, line (hairline borders) #efe6d8. Custom radius token 4xl = 2rem (the signup card and how-it-works cards), with rounded-2xl (16px) on inputs/buttons and rounded-full pills. Three named shadows: soft = 0 1px 2px rgba(35,32,29,.04), 0 12px 30px -12px rgba(35,32,29,.16); card = 0 2px 4px rgba(35,32,29,.04), 0 24px 60px -22px rgba(255,122,89,.28) (a coral-tinted glow under the signup card); btn = 0 8px 20px -8px rgba(255,122,89,.55) (under coral buttons). Behind the hero: a .grain layer = two soft radial gradients (radial-gradient at 12% 18% rgba(255,122,89,.10) and at 88% 8% rgba(43,182,163,.12)), plus two large blurred decorative blobs (a coral/20 blur-3xl orb top-left, a teal/20 blur-3xl orb mid-right). Inputs use a focus-within ring (box-shadow 0 0 0 4px rgba(255,122,89,.18) + border #ff7a59). Icons via Iconify (Phosphor 'ph:*' set for UI glyphs, plus mdi:github / mdi:apple / mdi:twitter / mdi:discord and an inline multi-color Google logo SVG). Smooth, low-key motion: a 26s horizontal logo marquee and a 6s vertical float on one CTA blob. Voice is warm and human ('From prompt to UI in one breath', 'Free to start, no card needed'), zero em-dashes."}, "layout_and_structure": {"description": "A full-width sticky blurred nav, then a full-bleed hero section that is a two-column grid (left product pitch, right signup card) over decorative blobs + grain, then a logo marquee strip, a three-step 'how it works' section, a dark gradient CTA band, and a light footer. Everything is centered in a mx-auto max-w-6xl px-6 container. Below lg the hero stacks to one column, the nav center links and 'Log in' link hide, the social buttons stay full-width stacked, and the how-it-works / footer rows reflow to single column.", "prompts": [{"part": "Sticky blurred nav", "prompt": "A sticky top-0 z-50 header, background cream #fdf9f3 at 80% opacity with backdrop-blur-md over a 1px border-b border-line/70. Inner nav is mx-auto max-w-6xl px-6, 64px tall (h-16), items-center justify-between. LEFT: brand lockup = a 36px (w-9 h-9) rounded-xl tile with a coral-to-coral-700 gradient (from-coral to-coral-700), a white ph:sparkle-fill glyph and the btn shadow, beside a bold 18px tracking-tight 'Palette' wordmark. CENTER (hidden below md): nav links 'How it works' / 'Prompt library' / 'Pricing' at 15px medium muted #736c63, hover ink. RIGHT: a 'Log in' text link (hidden on xs, ink/80 hover ink) and a solid bg-ink #23201d rounded-full 'Get started' pill (14px semibold white, px-4 py-2.5) with a trailing ph:arrow-right-bold icon."}, {"part": "Hero section shell + decorative background", "prompt": "A relative overflow-hidden section (id 'signup') carrying the .grain radial-gradient background. Two pointer-events-none absolute decorative blobs sit behind the content: a w-80 h-80 rounded-full bg-coral/20 blur-3xl orb pinned -top-24 -left-24, and a w-96 h-96 rounded-full bg-teal/20 blur-3xl orb pinned top-40 -right-20. The conte

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Palette — Social-first friendly sign-up

- **Source:** `sergiomonteiro-atlas/design-prompts` (`palette-social-first-friendly-sign-up`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A warm, social-first sign-up screen on a cream canvas: a two-column hero+signup landing with a friendly product pitch on the left (hand-drawn underline, teal-check benefits, a 5-star social-proof cluster) and a white rounded card on the right that leads with three full-width stacked social-auth buttons (Google, GitHub, Apple) above an 'or sign up with email' divider and a single email field with a coral 'Create account' CTA. Coral + teal accents, Poppins, a sticky blurred nav, a logo marquee, a three-step how-it-works, and a dark gradient CTA band.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#fdf9f3`, `#ffffff`, `#ff7a59`, `#c8431f`, `#b83a16`, `#2bb6a3`, `#1fa18f`, `#16776a`, `#23201d`, `#736c63`
- **Fonts:** `From prompt to UI in one breath`, `Create account` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Palette — Social-first friendly sign-up

> Category: Auth & Login  ·  Industry: SaaS
> Auto-scaffolded from prompt [`palette-social-first-friendly-sign-up`](../../prompts/palette-social-first-friendly-sign-up/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm, friendly, approachable indie-maker SaaS aesthetic on a soft cream canvas with a coral primary accent and a teal secondary accent, set in Poppins. Rounded, pillowy surfaces (rounded-2xl inputs/buttons, rounded-4xl = 2rem cards), hairline cream borders, soft layered shadows with a coral-tinted glow under the hero card, decorative blurred coral/teal blobs and a faint two-color radial grain behind the hero, and playful touches (a hand-drawn SVG underline, a 5-star rating, gradient avatar chips). High polish, high warmth, low noise.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#fdf9f3`
- `#ffffff`
- `#ff7a59`
- `#c8431f`
- `#b83a16`
- `#2bb6a3`
- `#1fa18f`
- `#16776a`
- `#23201d`
- `#736c63`
- `#efe6d8`

## 3. Typography

- `From prompt to UI in one breath`
- `Create account`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Warm, friendly indie-maker SaaS sign-up + landing screen. Background canvas cream #fdf9f3; cards/surfaces white #ffffff. Typeface: Poppins (weights 400/500/600/700/800) from Google Fonts, antialiased, with sans fallback ui-sans-serif, system-ui, sans-serif. Two accent hues: a coral primary scale (DEFAULT #ff7a59, 600 #c8431f, 700 #b83a16) and a teal secondary scale (DEFAULT #2bb6a3, 600 #1fa18f, 700 #16776a). Neutrals: ink (headings/body strong) #23201d, muted (secondary text) #736c63, line (hairline borders) #efe6d8. Custom radius token 4xl = 2rem (the signup card and how-it-works cards), with rounded-2xl (16px) on inputs/buttons and rounded-full pills. Three named shadows: soft = 0 1px 2px rgba(35,32,29,.04), 0 12px 30px -12px rgba(35,32,29,.16); card = 0 2px 4px rgba(35,32,29,.04), 0 24px 60px -22px rgba(255,122,89,.28) (a coral-tinted glow under the signup card); btn = 0 8px 20px -8p …

## 5. Layout

A full-width stic
