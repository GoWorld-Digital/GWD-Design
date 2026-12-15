# Modal Design · success-celebration (pastel) — legibility fixed (`dp-modal-design-success-celebration-pastel-legibility-fixed`)

> A joyful pastel success-celebration modal as the live centerpiece of a light SaaS page: a cream rounded-5xl dialog with a pulsing-ring animated checkmark badge, a gradient 'Continue to…

## Metadata
- **ID:** `dp-modal-design-success-celebration-pastel-legibility-fixed`
- **Slug:** `modal-design-success-celebration-pastel-legibility-fixed`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Landing page sections
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/modal-design-success-celebration-pastel-legibility-fixed/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A joyful pastel success-celebration modal as the live centerpiece of a light SaaS page: a cream rounded-5xl dialog with a pulsing-ring animated checkmark badge, a gradient 'Continue to dashboard' CTA and a ghost secondary, floating over a full-bleed confetti layer on a cream-to-sky radial field. Below it a 3-up pattern-library card band, a starter-kit split with a stacked mini upgrade modal, a dark-ink CTA band and a cream footer. Pastel sky + coral are decorative-only; all colored text uses darkened >=4.5:1 tokens (#0369a1 / #be123c) and every gradient button runs deep stops behind white — legibility fixed. Poppins throughout.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/modal-design-success-celebration-pastel-legibility-fixed/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/modal-design-success-celebration-pastel-legibility-fixed/DESIGN.md`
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
{"summary": "A full success-celebration product page rendered in a soft pastel sky-and-coral light theme on a cream-to-sky radial field (#eaf6fd -> #f3fbff -> #fdf9f3): a sticky glass nav, a celebration hero where a rounded success modal sits as the live centerpiece over a full-bleed confetti layer, then a 3-up 'pattern library' band of white cards, a split 'starter kit' section with a benefits list + a stacked mini upgrade-modal preview, a full-bleed dark-ink CTA band, and a cream footer. The modal itself is the product: a rounded-5xl cream card with a layered dialog shadow, an animated pulsing-ring checkmark badge (sky-deep gradient + drawn-on tick + pop), a celebratory headline + body, a gradient primary CTA and a ghost secondary. Built on a deliberate light-mode contrast system (Poppins throughout) where decorative pastels (sky #38bdf8, coral #fb7185) are used ONLY for fills/confetti while all sky/coral TEXT is a darker, >=4.5:1 token (skyText/coralText #0369a1 / #be123c) and every gradient CTA uses deep stops behind white — the 'legibility fixed' angle. Depth comes from soft layered shadows, glass blur, and animated confetti rather than borders.", "style": {"description": "A joyful, premium pastel light aesthetic that reads like a polished SaaS celebration screen: a cream-and-sky radial field warmed by a coral wash, soft generous rounding (up to 2.75rem), and three layered shadow tokens (dialog/soft/pill) that lift every card off the page without a single hard border. The brand 'color' is a sky-blue + coral pastel pairing, but the system is split into a decorative layer and a text/CTA layer so it stays legible on light: pastel sky #38bdf8 and coral #fb7185 appear only as confetti, badge fills and tint backgrounds, while any sky- or coral-colored TEXT or icon on a light field uses a darkened token (skyText/coralText = #0369a1 / #be123c, >=4.5:1) and every gradient button runs deep-to-deep stops (skyDeep #0369a1 -> skyDeep2 #075985, or skyDeep -> coralDeep #be123c) so white text always clears contrast. Ink #1f2433 is the heading/text color and slate #5b6172 the muted body. Motion is the joy: a checkmark badge that pops + draws its tick, two staggered pulsing rings, falling confetti and a gentle all-over floating scatter. Poppins (400-800) carries everything, extra-bold for headlines.", "prompt": "Use a soft pastel light design system. Body base #eaf6fd; the hero is a .field gradient = radial-gradient(120% 80% at 12% 0%, #e9f7ff 0%, transparent 55%) + radial-gradient(120% 90% at 90% 8%, #fdeef0 0%, transparent 50%) + linear-gradient(180deg, #eaf6fd 0%, #f3fbff 45%, #fdf9f3 100%). Define a SPLIT color system so pastels stay legible on light: decorative-only fills cream #fdf9f3, sky #38bdf8, coral #fb7185; legible TEXT/icon tokens skyText #0369a1 and coralText #be123c (>=4.5:1 on light); CTA gradient stops skyDeep #0369a1, skyDeep2 #075985, coralDeep #be123c (always behind white text); plus ink #1f2433 (headings/text) and slate #5b6172 (muted body). NEVER use raw #38bdf8 or #fb7185 as text on a light field — use the darker token. One Google Font: Poppins (400/500/600/700/800) as font-sans, extra-bold (800) for headlines with tracking-tight. Custom radii borderRadius 4xl 2rem / 5xl 2.75rem; cards are rounded-4xl/5xl, buttons and chips rounded-full. Three shadow tokens: shadow-dialog '0 40px 90px -30px rgba(31,36,51,0.35), 0 18px 40px -24px rgba(56,189,248,0.35)' for the modal, shadow-soft '0 18px 50px -24px rgba(31,36,51,0.30)' for cards/nav, shadow-pill '0 14px 30px -10px rgba(56,189,248,0.55)' for the badge and primary CTAs. A .glass utility = background rgba(253,249,243,0.72) + backdrop-filter saturate(160%) blur(14px) for the sticky nav. Primary buttons are a left-to-right gradient bg-gradient-to-r from-skyDeep to-skyDeep2 (or from-skyDeep to-coralDeep on the dark band) with white text and shadow-pill, lifting -translate-y-0.5 on hover; the dark CTA band button is the only place coral enters a gradient. Icons are Phosphor via Iconify (ph:sparkle-fill, ph:confetti-fill, ph:x-bold, ph:arrow-right-bold, ph:check-circle-fill, ph:warning-fill, ph:check-bold, ph:heart-fill, ph:rocket-launch-fill), colored with the legible text tokens, never the pastel fills. Motion tokens: @keyframes pop (scale 0.4->1.08->1 + fade) on .badge-pop (0.7s cubic-bezier(0.22,1,0.36,1)); @keyframes draw (stroke-dashoffset 60->0) on .check-path (0.55s 0.35s ease-out) to draw the tick; @keyframes ring (scale 0.8->1.55, opacity 0.55->0) on two .ring-pulse halos (2.6s infinite, second .delay 1.3s); @keyframes fall for .confetti span (translateY(var(--drop)) + rotate(var(--spin)), per-span --dur/--del); @keyframes floaty for a gentle .float all-over scatter (translateY -12px + slight rotate)."}, "layout_and_structure": {"description": "A single scrolling product page on a centered max-w-6xl mx-auto px-6 container, anchored by a sticky top-0 z-50 glass nav, then five regions: (1) a min-h-[86vh] celebration hero (the .field gradient) with a

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Modal Design · success-celebration (pastel) — legibility fixed

- **Source:** `sergiomonteiro-atlas/design-prompts` (`modal-design-success-celebration-pastel-legibility-fixed`, pinned `6c609069`)
- **Category:** Onboarding (mapped: `Landing page sections`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A joyful pastel success-celebration modal as the live centerpiece of a light SaaS page: a cream rounded-5xl dialog with a pulsing-ring animated checkmark badge, a gradient 'Continue to dashboard' CTA and a ghost secondary, floating over a full-bleed confetti layer on a cream-to-sky radial field. Below it a 3-up pattern-library card band, a starter-kit split with a stacked mini upgrade modal, a dark-ink CTA band and a cream footer. Pastel sky + coral are decorative-only; all colored text uses darkened >=4.5:1 tokens (#0369a1 / #be123c) and every gradient button runs deep stops behind white — legibility fixed. Poppins throughout.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#38bdf8`, `#fb7185`, `#0369a1`, `#be123c`, `#075985`, `#1f2433`, `#5b6172`, `#eaf6fd`, `#e9f7ff`, `#fdeef0`
- **Fonts:** `Continue to dashboard` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Modal Design · success-celebration (pastel) — legibility fixed

> Category: Onboarding  ·  Industry: General
> Auto-scaffolded from prompt [`modal-design-success-celebration-pastel-legibility-fixed`](../../prompts/modal-design-success-celebration-pastel-legibility-fixed/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A joyful, premium pastel light aesthetic that reads like a polished SaaS celebration screen: a cream-and-sky radial field warmed by a coral wash, soft generous rounding (up to 2.75rem), and three layered shadow tokens (dialog/soft/pill) that lift every card off the page without a single hard border. The brand 'color' is a sky-blue + coral pastel pairing, but the system is split into a decorative layer and a text/CTA layer so it stays legible on light: pastel sky #38bdf8 and coral #fb7185 appear only as confetti, badge fills and tint backgrounds, while any sky- or coral-colored TEXT or icon on a light field uses a darkened token (skyText/coralText = #0369a1 / #be123c, >=4.5:1) and every gradient button runs deep-to-deep stops (skyDeep #0369a1 -> skyDeep2 #075985, or skyDeep -> coralDeep #be123c) so white text always clears contrast. Ink #1f2433 is the heading/text color and slate #5b6172 the muted body. Motion is the joy: a checkmark badge that pops + draws its tick, two staggered pulsing rings, falling confetti and a gentle all-over floating scatter. Poppins (400-800) carries everything, extra-bold for headlines.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#38bdf8`
- `#fb7185`
- `#0369a1`
- `#be123c`
- `#075985`
- `#1f2433`
- `#5b6172`
- `#eaf6fd`
- `#e9f7ff`
- `#fdeef0`
- `#f3fbff`
- `#fdf9f3`

## 3. Typography

- `Continue to dashboard`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a soft pastel light design system. Body base #eaf6fd; the hero is a .field gradient = radial-gradient(120% 80% at 12% 0%, #e9f7ff 0%, transparent 55%) + radial-gradient(120% 90% at 90% 8%, #fdeef0 0%, transparent 50%) + linear-gradient(180deg, #eaf6fd 0%, #f3fbff 45%, #fdf9f3 100%). Define a SP
