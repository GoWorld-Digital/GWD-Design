# Verify it's you · Aperture (OTP / 2FA, graphite-platinum) (`dp-verify-its-you-aperture-otp-2fa-graphite-platinum`)

> OTP / two-factor verification screen on warm paper with a graphite + platinum palette: a Two-factor eyebrow pill, a glass card with a lock icon, six single-digit code boxes, progress dots,…

## Metadata
- **ID:** `dp-verify-its-you-aperture-otp-2fa-graphite-platinum`
- **Slug:** `verify-its-you-aperture-otp-2fa-graphite-platinum`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/verify-its-you-aperture-otp-2fa-graphite-platinum/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
OTP / two-factor verification screen on warm paper with a graphite + platinum palette: a Two-factor eyebrow pill, a glass card with a lock icon, six single-digit code boxes, progress dots, a live resend countdown and a Verify code button. Inter, light mode, no saturated color.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/verify-its-you-aperture-otp-2fa-graphite-platinum/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/verify-its-you-aperture-otp-2fa-graphite-platinum/DESIGN.md`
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
{"summary": "A full-bleed OTP / two-factor verification screen for a fictional product, 'Aperture', on a warm off-white 'paper' canvas. A sticky translucent nav spans the top, a single centered glass card holds the whole verify-code flow, and a minimal footer closes the page. The card is framed by a 'Two-factor' eyebrow pill above and an end-to-end-encryption reassurance line below; inside, a graphite lock icon, a 'Verify it's you' title, a masked-destination subtitle, a row of six single-digit OTP inputs (split 3 + 3 by a small platinum dash), a full-width graphite 'Verify code' button, a row of six platinum progress dots that fill graphite as digits are entered, and a count-down 'Resend' control. The whole thing sits over a calm ambient backdrop: a soft platinum glow blob top-center over a paper-to-paper2 vertical gradient, plus a faint grain veil.", "style": {"description": "Calm, premium, light-mode security UI built on a graphite + platinum + warm-paper system, with zero saturated color. Canvas is a warm off-white 'paper' (#f6f5f2) deepening to 'paper2' (#efeee9); near-black 'ink' graphite (#1c1c1e) carries text, the lock icon, the primary button and focus states; a cool 'platinum' grey (#c7c7cc, dim #9a9aa0) is the only secondary accent, used for the card accent rail, the OTP separator dash, the progress dots and muted icons. Surfaces are subtle translucent white glass (white at ~85% over paper) with hairline ink/10 borders and very soft, deep, low-opacity shadows. Inter throughout (400-800) with tight tracking on the heading and OpenType features (ss01/cv11/cv05) on. Generous rounded corners (card ~26px, button ~16px, OTP inputs ~12px), an inner-gloss top sheen on the card, and a graphite focus ring on the inputs give it a high-end, trustworthy, almost stationery-like feel.", "prompt": "Design a calm, premium light-mode security/auth aesthetic with NO saturated color. Background: warm off-white 'paper' #f6f5f2 deepening to 'paper2' #efeee9 (use a vertical gradient from-paper via-paper to-paper2). Build an ambient backdrop layer (pointer-events-none, absolute inset-0, -z-10): the paper gradient + a large soft platinum glow blob (h ~420px, w ~820px, bg platinum at ~25% alpha, blur-3xl) top-center; add a faint two-spot 'grain' veil via radial-gradients of ink at 4-5% alpha. Text & primary surfaces in near-black graphite 'ink': ink-900 #1c1c1e, ink-800 #222224, ink-700 #2c2c2e, ink-600 #3a3a3c. The ONLY secondary accent is a cool platinum grey: platinum #c7c7cc, platinum-soft #d6d6db, platinum-dim #9a9aa0 (used for the card top accent rail, the OTP separator dash, progress dots and muted icons). Surfaces are glass: bg white at 70-85% alpha, 1px ink/10 border, big radius (~26px on the card), and a very soft deep shadow (e.g. shadow 0 40px 90px -50px rgba(28,28,30,0.55)) plus a top inner sheen (a 1px hairline gradient transparent->ink/12->transparent) and a platinum accent rail across the very top. Font: 'Inter' everywhere (400/500/600/700/800), tightest tracking (-0.04em) on the h1, font-feature-settings 'ss01','cv11','cv05', antialiased, smooth scroll. Interaction states: OTP input focus = ink border + 4px ink/8 ring + a soft drop shadow + a 1px translateY lift; filled input = ink-700 border + solid white bg; primary button hover = 1px lift + a deep ink-tinted shadow. Keep it minimal, high-contrast-on-light, and reassuring: one graphite, one platinum, lots of breathing room, soft shadows."}, "layout_and_structure": {"description": "A single full-height page centered on one narrow auth column (max-width ~440px). A sticky translucent top nav and a full-bleed paper2 footer bracket a min-h-screen hero/auth main that vertically and horizontally centers the card over the ambient backdrop. Above the card sits an eyebrow 'Two-factor' pill; the card itself stacks the verify flow top to bottom (lock icon -> title -> subtitle -> six OTP inputs -> Verify button -> progress dots -> resend); below it sit an encryption reassurance line and a two-link helper row.", "prompts": [{"part": "Sticky nav", "prompt": "Sticky top nav (top-0, z-50), full width, bg paper at 80% alpha with backdrop-blur-xl, 1px bottom border ink-900/10. Inner row: mx-auto max-w-6xl, px-6 lg:px-8, flex h-16 items-center justify-between. Left = logo lockup: an 8x8 rounded-lg graphite (bg ink-900) tile holding a paper-colored 'ph:aperture-bold' glyph + an 'Aperture' wordmark (Inter 700, ~15px, tightest tracking). Center (md+ only) = a gap-9 row of nav links 'Product' / 'Security' / 'Pricing' / 'Docs' (13.5px, Inter 500, ink-700) each with an animated underline that grows from the left on hover. Right = a 'Sign in' ghost link (sm+ only) + a 'Get started' pill button (rounded-full, bg ink-900, paper text, 13px semibold, hover bg ink-700)."}, {"part": "Hero / auth main", "prompt": "main is relative. Behind it an ambient backdrop (pointer-events-none, absolute inset-0, -z-10, overflow-hidden): a vertical paper->paper2 gradient + a top-center soft platinum

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Verify it's you · Aperture (OTP / 2FA, graphite-platinum)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`verify-its-you-aperture-otp-2fa-graphite-platinum`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
OTP / two-factor verification screen on warm paper with a graphite + platinum palette: a Two-factor eyebrow pill, a glass card with a lock icon, six single-digit code boxes, progress dots, a live resend countdown and a Verify code button. Inter, light mode, no saturated color.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f6f5f2`, `#efeee9`, `#1c1c1e`, `#c7c7cc`, `#9a9aa0`, `#222224`, `#2c2c2e`, `#3a3a3c`, `#d6d6db`
- **Fonts:** `Inter` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Verify it's you · Aperture (OTP / 2FA, graphite-platinum)

> Category: Auth & Login  ·  Industry: SaaS
> Auto-scaffolded from prompt [`verify-its-you-aperture-otp-2fa-graphite-platinum`](../../prompts/verify-its-you-aperture-otp-2fa-graphite-platinum/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Calm, premium, light-mode security UI built on a graphite + platinum + warm-paper system, with zero saturated color. Canvas is a warm off-white 'paper' (#f6f5f2) deepening to 'paper2' (#efeee9); near-black 'ink' graphite (#1c1c1e) carries text, the lock icon, the primary button and focus states; a cool 'platinum' grey (#c7c7cc, dim #9a9aa0) is the only secondary accent, used for the card accent rail, the OTP separator dash, the progress dots and muted icons. Surfaces are subtle translucent white glass (white at ~85% over paper) with hairline ink/10 borders and very soft, deep, low-opacity shadows. Inter throughout (400-800) with tight tracking on the heading and OpenType features (ss01/cv11/cv05) on. Generous rounded corners (card ~26px, button ~16px, OTP inputs ~12px), an inner-gloss top sheen on the card, and a graphite focus ring on the inputs give it a high-end, trustworthy, almost stationery-like feel.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f6f5f2`
- `#efeee9`
- `#1c1c1e`
- `#c7c7cc`
- `#9a9aa0`
- `#222224`
- `#2c2c2e`
- `#3a3a3c`
- `#d6d6db`

## 3. Typography

- `Inter`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a calm, premium light-mode security/auth aesthetic with NO saturated color. Background: warm off-white 'paper' #f6f5f2 deepening to 'paper2' #efeee9 (use a vertical gradient from-paper via-paper to-paper2). Build an ambient backdrop layer (pointer-events-none, absolute inset-0, -z-10): the paper gradient + a large soft platinum glow blob (h ~420px, w ~820px, bg platinum at ~25% alpha, blur-3xl) top-center; add a faint two-spot 'grain' veil via radial-gradients of ink at 4-5% alpha. Text & primary surfaces in near-black graphite 'ink': ink-900 #1c1c1e, ink-800 #222224,
