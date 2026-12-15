# Sign in to Verdant — Classic Split (Emerald) (`dp-sign-in-to-verdant-classic-split-emerald`)

> A full-bleed classic split sign-in page: white emerald-accented auth form on the left (social + email login, gradient Sign in CTA), a dark slate brand panel with ambient glows and a…

## Metadata
- **ID:** `dp-sign-in-to-verdant-classic-split-emerald`
- **Slug:** `sign-in-to-verdant-classic-split-emerald`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/sign-in-to-verdant-classic-split-emerald/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A full-bleed classic split sign-in page: white emerald-accented auth form on the left (social + email login, gradient Sign in CTA), a dark slate brand panel with ambient glows and a floating showcase card on the right, and a sticky nav above both.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/sign-in-to-verdant-classic-split-emerald/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/sign-in-to-verdant-classic-split-emerald/DESIGN.md`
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
{"summary": "A full-bleed, two-column 'classic split' sign-in page on a clean white canvas. Left column holds the auth form (brand mark, 'Welcome back' heading, Google + GitHub social buttons, an 'or with email' divider, email + password fields, a keep-me-signed-in checkbox, and a gradient emerald 'Sign in' button); right column is a dark slate brand panel with ambient emerald glows, a faint grid, a product quote, a floating 'Generating layout' showcase card, and a social-proof trust row. A sticky translucent top nav spans both columns. Collapses to a single column (form only) on mobile.", "style": {"description": "Crisp, modern SaaS auth aesthetic. White form side, deep slate brand side, a single emerald accent for the logo, primary button, links and focus rings. Inter typeface throughout, rounded-xl controls, soft inset fields, and a glowing gradient CTA. The dark panel adds depth with blurred emerald radial glows, a subtle dot + line grid masked by a radial fade, and a frosted-glass floating card.", "prompt": "Use a clean modern SaaS authentication aesthetic with a light/dark split. Page background is white (#ffffff); body ink is slate-900 (#0f172a), secondary text slate-500 (#64748b) and slate-400 (#94a3b8), labels slate-700 (#334155). Single accent is emerald: primary emerald-600 (#059669), emerald-700 (#047857) and emerald-800 (#065f46) for the CTA gradient, emerald-500 (#10b981) for the focus ring and logo gradient top, emerald-300 (#6ee7b7) and emerald-400 (#34d399) as light accents on the dark panel; soft tints emerald-50 (#ecfdf5)/100 (#d1fae5). Neutrals are the full slate scale (50 #f8fafc, 100 #f1f5f9, 200 #e2e8f0, 300 #cbd5e1, 600 #475569, 700 #334155, 800 #1e293b, 900 #0f172a, 950 #020617). Typeface Inter (weights 400-900), antialiased; headings extrabold with tight tracking. Form controls are rounded-xl (12px) with 1px slate-200 borders on a slate-50/70 fill; on focus-within the border goes emerald-500 (#10b981) with a 4px rgba(16,185,129,0.12) ring and a white fill, and the field icon turns emerald-600. The primary button is a top-to-bottom emerald-700 to emerald-800 gradient, bold white text, fully rounded-xl, with a glow shadow (0 10px 24px -8px rgba(16,185,129,0.55)) plus an inset top highlight. The right brand panel is slate-900 (#0f172a) with two large blurred emerald radial glows (emerald-500/25 and emerald-700/30, 120px blur), a faint white dot-grid (radial-gradient rgba(255,255,255,0.05) 1px, 22px cells) and a 56px line grid masked by a radial fade, and a frosted white/[0.04] glass card with white/10 borders and a large soft black shadow."}, "layout_and_structure": {"description": "A sticky full-bleed top nav above a two-column main grid (lg:grid-cols-[1.05fr_1fr], min-height = viewport minus nav). Left column: a centered max-w-[400px] auth form. Right column (hidden below lg): a dark slate brand panel laid out top/middle/bottom (eyebrow badge, quote + floating card, trust row). On mobile the right panel is hidden and only the form column shows, full width.", "prompts": [{"part": "Sticky nav (full-bleed)", "prompt": "A sticky top navigation (z-50) spanning the full width, white/85 with backdrop-blur and a 1px slate-200/80 bottom border. Inner row is max-w-7xl, px-6 (lg:px-10), py-3.5, items spaced between. Left: a 36px rounded-xl logo tile with an emerald-500 to emerald-700 gradient and a white leaf icon (ph:leaf-fill), next to the extrabold 'Verdant' wordmark. Right: ghost text links Product / Pricing / Docs (slate-500, hidden on mobile), a thin vertical slate-200 divider, a semibold 'Sign in' text link, a solid slate-900 'Start free' button (rounded-lg, white text, hover slate-800), and a mobile hamburger toggle (ph:list-bold) that opens a bordered white dropdown with Product/Pricing/Docs/Sign in."}, {"part": "Left form column", "prompt": "A white section, centered both axes, px-6 (sm:px-10), py-14 (lg:py-20), holding a w-full max-w-[400px] stack. Top block: a 40px emerald-gradient rounded-xl leaf logo tile + 'Verdant' wordmark, then an extrabold 30px (sm:34px) 'Welcome back' heading and a slate-500 15px sub 'Sign in to pick up your projects right where you left off.'"}, {"part": "Social auth row", "prompt": "A two-column gap-3 grid of social buttons: 'Google' (flat-color-icons:google) and 'GitHub' (ph:github-logo-fill in slate-900). Each is a rounded-xl, 1px slate-200 bordered white button, py-2.5, sm font-semibold slate-700, with hover border-slate-300 + bg-slate-50."}, {"part": "Divider", "prompt": "A horizontal 'or with email' divider: two flex-1 slate-200 hairlines flanking centered 11px uppercase letter-spaced (0.14em) slate-500 text, with my-6 spacing."}, {"part": "Email + password form", "prompt": "A vertical form (space-y-4). Email field: a 13px semibold slate-700 label and a rounded-xl 'field' row (1px slate-200 border, slate-50/70 fill) with a leading envelope icon (ph:envelope-simple, slate-400) and a transparent borderless input (py-3, 15px). Password field: a label ro

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Sign in to Verdant — Classic Split (Emerald)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`sign-in-to-verdant-classic-split-emerald`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A full-bleed classic split sign-in page: white emerald-accented auth form on the left (social + email login, gradient Sign in CTA), a dark slate brand panel with ambient glows and a floating showcase card on the right, and a sticky nav above both.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#ffffff`, `#0f172a`, `#64748b`, `#94a3b8`, `#334155`, `#059669`, `#047857`, `#065f46`, `#10b981`, `#6ee7b7`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Sign in to Verdant — Classic Split (Emerald)

> Category: Auth & Login  ·  Industry: SaaS
> Auto-scaffolded from prompt [`sign-in-to-verdant-classic-split-emerald`](../../prompts/sign-in-to-verdant-classic-split-emerald/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Crisp, modern SaaS auth aesthetic. White form side, deep slate brand side, a single emerald accent for the logo, primary button, links and focus rings. Inter typeface throughout, rounded-xl controls, soft inset fields, and a glowing gradient CTA. The dark panel adds depth with blurred emerald radial glows, a subtle dot + line grid masked by a radial fade, and a frosted-glass floating card.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#ffffff`
- `#0f172a`
- `#64748b`
- `#94a3b8`
- `#334155`
- `#059669`
- `#047857`
- `#065f46`
- `#10b981`
- `#6ee7b7`
- `#34d399`
- `#ecfdf5`
- `#d1fae5`
- `#f8fafc`
- `#f1f5f9`
- `#e2e8f0`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a clean modern SaaS authentication aesthetic with a light/dark split. Page background is white (#ffffff); body ink is slate-900 (#0f172a), secondary text slate-500 (#64748b) and slate-400 (#94a3b8), labels slate-700 (#334155). Single accent is emerald: primary emerald-600 (#059669), emerald-700 (#047857) and emerald-800 (#065f46) for the CTA gradient, emerald-500 (#10b981) for the focus ring and logo gradient top, emerald-300 (#6ee7b7) and emerald-400 (#34d399) as light accents on the dark panel; soft tints emerald-50 (#ecfdf5)/100 (#d1fae5). Neutrals are the full slate scale (50 #f8fafc, 100 #f1f5f9, 200 #e2e8f0, 300 #cbd5e1, 600 #475569, 700 #334155, 800 #1e293b, 900 #0f172a, 950 #020617). Typeface Inter (weights 400-900), antialiased; headings extrabold with tight tracking. Form controls are rounded-xl (12px) with 1px slate-200 borders on a slate-50/70 fill; on focus-within the bo …

## 5. Layout

A sticky full-bleed top nav above a two-column main grid (lg:grid-cols-[1.05fr_1fr], min-height = viewport minu
