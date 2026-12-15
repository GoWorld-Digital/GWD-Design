# Modal Design · success-celebration (pastel) — legibility fixed (`dp-modal-design-success-celebration-pastel-legibility-fixed-9fbd65`)

> A joyful pastel success-celebration modal as the live hero centerpiece of a product page: a rounded-5xl cream dialog with an animated deep-sky checkmark badge (pulsing rings + a drawn…

## Metadata
- **ID:** `dp-modal-design-success-celebration-pastel-legibility-fixed-9fbd65`
- **Slug:** `modal-design-success-celebration-pastel-legibility-fixed-9fbd65`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Landing page sections
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/modal-design-success-celebration-pastel-legibility-fixed-9fbd65/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A joyful pastel success-celebration modal as the live hero centerpiece of a product page: a rounded-5xl cream dialog with an animated deep-sky checkmark badge (pulsing rings + a drawn check), a 'You're all set! 🎉' headline and a deep-sky gradient CTA, floating over a soft sky-to-cream field full of gently floating multicolor confetti, a frosted-glass sticky nav, a 3-up pattern-library grid, a starter-kit split with a stacked upgrade-dialog preview, and a dark ink CTA band. Legibility-fixed: bright sky/coral stay decorative while every text + CTA tone uses deepened >=4.5:1 variants. All Poppins, Phosphor icons.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/modal-design-success-celebration-pastel-legibility-fixed-9fbd65/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/modal-design-success-celebration-pastel-legibility-fixed-9fbd65/DESIGN.md`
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
{"summary": "A joyful pastel success-state product page built around a single success-celebration modal as the live hero centerpiece. On a soft sky-and-cream gradient field full of gently floating + falling multicolor confetti, a sticky frosted-glass nav sits over a hero where the dialog itself is the moment: a rounded-5xl cream (#fdf9f3) card carrying a deep-sky gradient checkmark badge (with an animated drawn check + two pulsing rings), a 'You're all set! 🎉' headline, a soft slate body line, a deep-sky gradient primary CTA and a quiet ghost secondary. Below: a 3-up 'pattern library' card grid (Success & celebration / Confirm & destructive / Onboarding & upsell), a split 'starter kit' band with a stacked mini upgrade-dialog preview, a full-bleed dark ink (#1f2433) CTA section with blurred color glows, and a cream footer. The whole system is a legibility-fixed pastel palette: bright sky #38bdf8 / coral #fb7185 are kept to DECORATIVE fills only, while all sky/coral TEXT and the CTA gradients use the deepened, >=4.5:1 variants (skyText/skyDeep #0369a1, skyDeep2 #075985, coralText/coralDeep #be123c) over light fields. Built entirely on Poppins (400-800), Phosphor icons via Iconify.", "style": {"description": "A warm, playful, premium-pastel aesthetic that turns a 'success' state into a designed payoff moment, with legibility engineered into the palette. The mood is soft and celebratory: a pale sky-to-cream gradient field (radial sky + radial blush washes over a vertical #eaf6fd -> #f3fbff -> #fdf9f3 ramp) carpeted with small multicolor confetti rectangles and dots that both fall (CSS keyframe) and gently float (floaty keyframe), so the page feels alive without motion clutter. The key discipline is a two-tier color system: the bright candy tones (sky #38bdf8, coral #fb7185, plus accent #fbbf24 amber, #34d399 emerald, #a78bfa violet) are used ONLY as decorative fills (confetti, badge ring pulses, soft icon-tile backgrounds at ~15-20% opacity, blurred glows); every place a brand color becomes TEXT or a CTA fill on a light field, it switches to a deepened variant that clears 4.5:1 contrast (skyText/skyDeep #0369a1, skyDeep2 #075985, coralText/coralDeep #be123c). Surfaces are cream (#fdf9f3) and white with generous rounding (rounded-4xl 2rem, rounded-5xl 2.75rem) and soft, colored, deeply-offset shadows (a 'dialog' shadow tinted with sky, a plain 'soft' shadow, a sky-tinted 'pill' shadow on CTAs). Type is all Poppins, leaning extrabold (800) for headlines with tight tracking and a friendly mid-slate (#5b6172) for body. The one dark moment is the closing ink (#1f2433) CTA band, where the bright sky/coral return as text and blurred glows because the field is finally dark enough to carry them.", "prompt": "Use a joyful pastel design system on a soft sky-to-cream field. Body base #eaf6fd; the hero/showcase field is layered gradients: radial-gradient(120% 80% at 12% 0%, #e9f7ff 0%, transparent 55%) + radial-gradient(120% 90% at 90% 8%, #fdeef0 0%, transparent 50%) over linear-gradient(180deg, #eaf6fd 0%, #f3fbff 45%, #fdf9f3 100%). CRITICAL two-tier color rule for legibility: the bright tones sky #38bdf8 and coral #fb7185 (plus accents amber #fbbf24, emerald #34d399, violet #a78bfa) are DECORATIVE fills ONLY (confetti, ring pulses, soft 15-20% icon-tile backgrounds, blurred glows); any sky/coral used as TEXT or a CTA gradient on a light surface MUST use the deepened >=4.5:1 variants instead — skyText #0369a1, skyDeep #0369a1, skyDeep2 #075985, coralText #be123c, coralDeep #be123c. Neutrals: surface cream #fdf9f3, white panels, ink text #1f2433, body/muted slate #5b6172. Fonts: Poppins via Google Fonts, weights 400/500/600/700/800, as the only family (font-sans). Radii: rounded-2xl on small tiles, rounded-4xl (2rem) on pattern cards, rounded-5xl (2.75rem) on the dialog and mini-preview. Shadows: shadow-dialog = 0 40px 90px -30px rgba(31,36,51,0.35), 0 18px 40px -24px rgba(56,189,248,0.35) (a deep, sky-tinted dialog lift); shadow-soft = 0 18px 50px -24px rgba(31,36,51,0.30); shadow-pill = 0 14px 30px -10px rgba(56,189,248,0.55) (a sky-tinted glow under CTAs). Primary CTAs are full pills with a left-to-right deep-sky gradient (from-skyDeep #0369a1 to-skyDeep2 #075985) and white text, lifting -translate-y-0.5 on hover; the dark-band hero CTA uses from-skyDeep to-coralDeep. The headline checkmark badge is a circle with a bg-gradient-to-br from-skyDeep to-skyDeep2 fill and shadow-pill. Frosted glass utility .glass = background rgba(253,249,243,0.72) + backdrop-filter saturate(160%) blur(14px) for the sticky nav. Motion (all decorative, reduced-motion-safe in spirit): a badge 'pop' scale-in, an SVG check 'draw' (stroke-dashoffset 60 -> 0), two staggered 'ring' pulse halos behind the badge (sky/25 then coral/20), a 'fall' confetti keyframe and a slow 'floaty' bob. Icons are Phosphor via Iconify, colored with the deepened text tokens (coralText/skyText/violet #7c3aed) on light, bright on dark."}, "layout_and_structure": {"descri

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Modal Design · success-celebration (pastel) — legibility fixed

- **Source:** `sergiomonteiro-atlas/design-prompts` (`modal-design-success-celebration-pastel-legibility-fixed-9fbd65`, pinned `6c609069`)
- **Category:** Onboarding (mapped: `Landing page sections`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A joyful pastel success-celebration modal as the live hero centerpiece of a product page: a rounded-5xl cream dialog with an animated deep-sky checkmark badge (pulsing rings + a drawn check), a 'You're all set! 🎉' headline and a deep-sky gradient CTA, floating over a soft sky-to-cream field full of gently floating multicolor confetti, a frosted-glass sticky nav, a 3-up pattern-library grid, a starter-kit split with a stacked upgrade-dialog preview, and a dark ink CTA band. Legibility-fixed: bright sky/coral stay decorative while every text + CTA tone uses deepened >=4.5:1 variants. All Poppins, Phosphor icons.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#eaf6fd`, `#f3fbff`, `#fdf9f3`, `#38bdf8`, `#fb7185`, `#fbbf24`, `#34d399`, `#a78bfa`, `#0369a1`, `#075985`
- **Fonts:** `You` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Modal Design · success-celebration (pastel) — legibility fixed

> Category: Onboarding  ·  Industry: General
> Auto-scaffolded from prompt [`modal-design-success-celebration-pastel-legibility-fixed-9fbd65`](../../prompts/modal-design-success-celebration-pastel-legibility-fixed-9fbd65/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A warm, playful, premium-pastel aesthetic that turns a 'success' state into a designed payoff moment, with legibility engineered into the palette. The mood is soft and celebratory: a pale sky-to-cream gradient field (radial sky + radial blush washes over a vertical #eaf6fd -> #f3fbff -> #fdf9f3 ramp) carpeted with small multicolor confetti rectangles and dots that both fall (CSS keyframe) and gently float (floaty keyframe), so the page feels alive without motion clutter. The key discipline is a two-tier color system: the bright candy tones (sky #38bdf8, coral #fb7185, plus accent #fbbf24 amber, #34d399 emerald, #a78bfa violet) are used ONLY as decorative fills (confetti, badge ring pulses, soft icon-tile backgrounds at ~15-20% opacity, blurred glows); every place a brand color becomes TEXT or a CTA fill on a light field, it switches to a deepened variant that clears 4.5:1 contrast (skyText/skyDeep #0369a1, skyDeep2 #075985, coralText/coralDeep #be123c). Surfaces are cream (#fdf9f3) and white with generous rounding (rounded-4xl 2rem, rounded-5xl 2.75rem) and soft, colored, deeply-offset shadows (a 'dialog' shadow tinted with sky, a plain 'soft' shadow, a sky-tinted 'pill' shadow on CTAs). Type is all Poppins, leaning extrabold (800) for headlines with tight tracking and a friendly mid-slate (#5b6172) for body. The one dark moment is the closing ink (#1f2433) CTA band, where the bright sky/coral return as text and blurred glows because the field is finally dark enough to carry them.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#eaf6fd`
- `#f3fbff`
- `#fdf9f3`
- `#38bdf8`
- `#fb7185`
- `#fbbf24`
- `#34d399`
- `#a78bfa`
- `#0369a1`
- `#075985`
- `#be123c`
- `#5b6172`
- `#1f2433`
- `#e9f7ff`
- `#fdeef0`
- `#7
