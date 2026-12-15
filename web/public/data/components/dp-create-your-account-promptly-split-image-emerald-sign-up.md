# Create your account · Promptly — split-image emerald sign-up (`dp-create-your-account-promptly-split-image-emerald-sign-up`)

> A two-column desktop sign-up page: focused email + Google/GitHub social form on a bright white left half, dark emerald 'brand-mesh' panel with a floating product mock and testimonial on the…

## Metadata
- **ID:** `dp-create-your-account-promptly-split-image-emerald-sign-up`
- **Slug:** `create-your-account-promptly-split-image-emerald-sign-up`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/create-your-account-promptly-split-image-emerald-sign-up/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A two-column desktop sign-up page: focused email + Google/GitHub social form on a bright white left half, dark emerald 'brand-mesh' panel with a floating product mock and testimonial on the right; sticky translucent nav, Inter, slate neutrals with a single emerald accent.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/create-your-account-promptly-split-image-emerald-sign-up/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/create-your-account-promptly-split-image-emerald-sign-up/DESIGN.md`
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
{"summary": "A two-column desktop sign-up page on a white canvas: a focused email/social account-creation form on the left (split into Google/GitHub social buttons, a divider, name/email/password fields with leading icons, a live password-strength meter, a terms checkbox and a full-width emerald CTA) and a dark emerald 'brand-mesh' panel on the right showing a floating product mock and a starred testimonial. A sticky translucent top nav with a gradient logo mark runs full-width above the split. Layout reflows to a single column (form only) below the lg breakpoint.", "style": {"description": "Clean, modern SaaS aesthetic in the Inter typeface, built on a slate neutral scale with a single emerald accent. The left form half is bright white with soft slate-50 input fills; the right half is a dark navy-to-near-black radial 'mesh' with emerald glow blooms and a faint 56px grid masked by a radial fade. Generous rounding (rounded-xl / 2xl), soft layered shadows tinted emerald, and micro-interactions (lift-on-hover CTA, focus ring, floating card, pulsing 'generating' dot).", "prompt": "Design a modern SaaS account-creation screen using the Inter font family (weights 400/500/600/700/800, antialiased, font-feature-settings cv11 + ss01). Use a slate neutral palette (slate-50 #f8fafc, 100 #f1f5f9, 200 #e2e8f0, 300 #cbd5e1, 400 #94a3b8, 500 #64748b, 600 #475569, 700 #334155, 800 #1e293b, 900 #0f172a, 950 #020617) with a single emerald accent (emerald-50 #ecfdf5, 100 #d1fae5, 200 #a7f3d0, 300 #6ee7b7, 400 #34d399, 500 #10b981, 600 #059669, 700 #047857, 800 #065f46, 900 #064e3b). Body text slate-900 on white. The primary CTA is emerald-700 #047857 filled with white text and an emerald-tinted shadow (shadow-lg shadow-emerald-700/30). Use generous border-radius: inputs and the CTA rounded-xl (12px), logo marks rounded-xl/2xl, social buttons rounded-xl, pills rounded-full. Inputs have a 1px slate-200 border on a translucent slate-50/60 fill; on focus the border turns emerald-500 with a 4px rgba(16,185,129,.12) ring and a white fill. Hover the CTA lifts 1px (translateY) with a deeper emerald-800 #065f46 background and a 14px/30px emerald shadow. Keep everything light and airy on the left and dark/luminous on the right."}, "layout_and_structure": {"description": "A full-height page = sticky 64px (h-16) nav + a CSS grid main that is one column on mobile and two columns at lg (grid-cols-[1fr_1.04fr], the brand panel slightly wider). Left = vertically + horizontally centered form column capped at max-w-[420px]; right = a dark aside that only shows at lg and arranges its content top (brand chip) / middle (floating mock) / bottom (testimonial) via flex justify-between with p-12 to p-16 padding.", "prompts": [{"part": "Sticky top nav", "prompt": "A full-width sticky header (sticky top-0, h-16, z-50) with a translucent white background (bg-white/85) + backdrop-blur-xl and a 1px slate-200/70 bottom border. Inner row max-w-[1240px], px-6 to px-8, items-center justify-between. Left: brand lock-up = a 36px (h-9 w-9) rounded-xl logo mark with a from-emerald-500 to-emerald-700 gradient + emerald glow shadow holding a white 4-point sparkle/diamond glyph, beside the word 'Promptly' in 17px extrabold slate-900. Center (md+ only): nav links 'Library / Templates / Pricing / Docs' in 14px medium slate-500 that darken to slate-900 on hover, gap-9. Right: a 'Sign in' text link (slate-600, sm+ only) and a 'Get started' pill button (bg-slate-900, white text, rounded-lg, px-4 py-2, semibold) with a small right-arrow icon."}, {"part": "Left form column", "prompt": "Centered column, max-w-[420px], px-6 to px-12, py-14. Top: a 48px (h-12 w-12) rounded-2xl gradient logo mark (emerald-500 to emerald-700) with the sparkle glyph, mb-8. Then an h1 'Create your account' at 32-34px extrabold tracking-tight slate-900, and a 15px slate-500 subhead 'Start designing in minutes. No credit card, generous free tier, cancel anytime.' Then the social row, divider, form, and a centered footer line."}, {"part": "Social sign-up + divider", "prompt": "A 2-column grid (gap-3) of two equal social buttons: 'Google' (full-color Google G) and 'GitHub' (slate-900 GitHub mark). Each is rounded-xl, 1px slate-200 border, white fill, px-4 py-2.5, 14px semibold slate-700, icon 18px; on hover border darkens to slate-300, fill to slate-50, lifts 1px. Below, a divider row (my-7): a 1px slate-200 line, the centered label 'or sign up with email' in 12px medium uppercase tracking-wider slate-400, another 1px line."}, {"part": "Form fields", "prompt": "A vertical form (space-y-5). Three fields, each = a 14px semibold slate-800 label above a relative input wrapper. Inputs are rounded-xl, 1px slate-200 border on slate-50/60 fill, py-3, with a 18px slate-400 leading icon at left-3.5 (user circle for Full name, envelope for Email, padlock for Password) so text is pl-11; 15px text, slate-500 placeholders ('Ada Lovelace', 'you@company.com', 'At least 8 characters'). The password field also has a t

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Create your account · Promptly — split-image emerald sign-up

- **Source:** `sergiomonteiro-atlas/design-prompts` (`create-your-account-promptly-split-image-emerald-sign-up`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A two-column desktop sign-up page: focused email + Google/GitHub social form on a bright white left half, dark emerald 'brand-mesh' panel with a floating product mock and testimonial on the right; sticky translucent nav, Inter, slate neutrals with a single emerald accent.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f8fafc`, `#f1f5f9`, `#e2e8f0`, `#cbd5e1`, `#94a3b8`, `#64748b`, `#475569`, `#334155`, `#1e293b`, `#0f172a`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Create your account · Promptly — split-image emerald sign-up

> Category: Auth & Login  ·  Industry: SaaS
> Auto-scaffolded from prompt [`create-your-account-promptly-split-image-emerald-sign-up`](../../prompts/create-your-account-promptly-split-image-emerald-sign-up/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Clean, modern SaaS aesthetic in the Inter typeface, built on a slate neutral scale with a single emerald accent. The left form half is bright white with soft slate-50 input fills; the right half is a dark navy-to-near-black radial 'mesh' with emerald glow blooms and a faint 56px grid masked by a radial fade. Generous rounding (rounded-xl / 2xl), soft layered shadows tinted emerald, and micro-interactions (lift-on-hover CTA, focus ring, floating card, pulsing 'generating' dot).

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f8fafc`
- `#f1f5f9`
- `#e2e8f0`
- `#cbd5e1`
- `#94a3b8`
- `#64748b`
- `#475569`
- `#334155`
- `#1e293b`
- `#0f172a`
- `#020617`
- `#ecfdf5`
- `#d1fae5`
- `#a7f3d0`
- `#6ee7b7`
- `#34d399`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a modern SaaS account-creation screen using the Inter font family (weights 400/500/600/700/800, antialiased, font-feature-settings cv11 + ss01). Use a slate neutral palette (slate-50 #f8fafc, 100 #f1f5f9, 200 #e2e8f0, 300 #cbd5e1, 400 #94a3b8, 500 #64748b, 600 #475569, 700 #334155, 800 #1e293b, 900 #0f172a, 950 #020617) with a single emerald accent (emerald-50 #ecfdf5, 100 #d1fae5, 200 #a7f3d0, 300 #6ee7b7, 400 #34d399, 500 #10b981, 600 #059669, 700 #047857, 800 #065f46, 900 #064e3b). Body text slate-900 on white. The primary CTA is emerald-700 #047857 filled with white text and an emerald-tinted shadow (shadow-lg shadow-emerald-700/30). Use generous border-radius: inputs and the CTA rounded-xl (12px), logo marks rounded-xl/2xl, social buttons rounded-xl, pills rounded-full. Inputs have a 1px slate-200 border on a translucent slate-50/60 fill; on focus the border turns eme
