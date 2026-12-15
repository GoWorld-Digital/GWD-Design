# Validar — Forms that catch mistakes before they cost you (`dp-validar-forms-that-catch-mistakes-before-they-cost-you`)

> A teal-on-paper SaaS landing page for an inline form-validation tool: a sticky glass nav, a split hero with a live account-creation card showing all four field states (idle, active, valid,…

## Metadata
- **ID:** `dp-validar-forms-that-catch-mistakes-before-they-cost-you`
- **Slug:** `validar-forms-that-catch-mistakes-before-they-cost-you`
- **Status:** `REFERENCE`
- **Section:** `components` (components, blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/validar-forms-that-catch-mistakes-before-they-cost-you/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A teal-on-paper SaaS landing page for an inline form-validation tool: a sticky glass nav, a split hero with a live account-creation card showing all four field states (idle, active, valid, error) at once, a four-up state-model band, a dark-teal 'submit unlocks itself' section, a benefit grid, and a footer. Color + icon + plain-words validation, Inter, soft layered shadows.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/validar-forms-that-catch-mistakes-before-they-cost-you/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/validar-forms-that-catch-mistakes-before-they-cost-you/DESIGN.md`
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
{"summary": "A teal-on-paper SaaS landing page for an inline form-validation product (Validar). The whole page is built to teach and sell one idea: a form field is always in one of four explicit states (idle, active, valid, error), shown in color + icon + plain words. A sticky glass nav sits over a split hero (left copy + stat row, right a live account-creation card demonstrating all states at once), then a four-card state-model band, a full-bleed dark-teal 'submit unlocks itself' section with a completed all-valid card, a why-it-matters benefit grid, and a slim footer. Clean, confident, product-marketing register; rounded geometry, soft layered shadows, a hand-drawn underline accent.", "style": {"description": "Modern SaaS product-marketing aesthetic in a single teal accent over a near-white paper canvas, dark slate ink for text. Generous whitespace, large extrabold tracking-tight display headings (Inter), rounded-2xl/3xl cards with soft multi-layer shadows, a faint teal dot-grid grain texture, blurred teal radial glows behind cards, and semantic validation colors (green = valid, red = error) used consistently in fills, borders, icons and helper text. Friendly, precise, trustworthy.", "prompt": "Design a modern SaaS product-marketing page using a single teal accent system on a near-white paper background. Typeface: Inter (weights 400/500/600/700/800/900), antialiased, tracking-tight on headings. Palette — paper background #f8fafc; ink (primary text) #0f1729; slatey (secondary text) #475569; teal scale: teal-50 #f0fdfa, teal-100 #ccfbf1, teal-200 #99f6e4, teal-300 #5eead4, teal-400 #2dd4bf, teal-500 #14b8a6, teal-600 #0d9488, teal-700 #0f766e (primary brand), teal-800 #115e59 (hover), teal-900 #134e4a (dark band). Semantic states — valid: text/icon #15803d (good), fill #f0fdf4 (goodbg), border #86efac (goodln); error: text/icon #dc2626 (bad), fill #fef2f2 (badbg), border #fca5a5 (badln); neutral slate-100/slate-200 for idle bars. Use rounded geometry (rounded-full pills, rounded-xl inputs, rounded-2xl/1.75rem cards). Shadows: layered soft card shadow '0 1px 2px rgba(15,23,41,0.04), 0 12px 32px -12px rgba(15,23,41,0.12), 0 40px 80px -40px rgba(15,118,110,0.18)'; focus ring '0 0 0 4px rgba(15,118,110,0.12)'; teal button glow '0 8px 24px -8px rgba(15,118,110,0.55)'. Add a subtle teal dot-grid grain (radial-gradient dots, 22px tile, ~6% teal alpha) and large blurred teal radial glow blobs behind hero/demo cards. Hand-drawn teal SVG underline (#5eead4) under one emphasized word. Phosphor (ph:) bold icons throughout."}, "layout_and_structure": {"description": "Single-column scrolling page, content centered in a max-w-6xl container with px-6 gutters. Order: sticky nav, split hero (copy + live form card), four-up state-model band, full-bleed dark-teal demo section with completed card, why-it-matters two-column benefit grid, slim footer. Hero and demo use a two-column (lg) grid that stacks on mobile; the state cards reflow 1→2→4 columns.", "prompts": [{"part": "Sticky nav", "prompt": "A 64px-tall sticky top header with bottom hairline border (teal-700 at ~10% alpha) and a translucent paper background with backdrop-blur-xl. Inside a max-w-6xl row: left, a brand lockup = a 36px teal-700 rounded-xl tile with a white ph:seal-check-bold icon and softbtn glow, plus 'Validar' in 19px extrabold tracking-tight; center (md+ only), three slatey 14px medium nav links ('Validation states', 'Live form', 'Why it matters') that turn teal-700 on hover; right, a 'Docs' text link (sm+) and a teal-700 rounded-full pill CTA 'Try the form' with the softbtn glow, hover teal-800."}, {"part": "Hero (split)", "prompt": "A full-bleed hero with the dot-grid grain and two blurred teal radial glow blobs, bottom hairline border. Inside max-w-6xl, a lg two-column grid (1.05fr / 1fr) that stacks on mobile. LEFT column: a white rounded-full eyebrow pill with a ph:lightning-fill icon and teal-700 text 'Inline validation, the moment it happens'; a huge extrabold tracking-tight headline (40px mobile → 58px desktop, leading 1.05) reading 'Forms that catch mistakes before they cost you' where 'before' is teal-700 with a hand-drawn teal-300 SVG underline; a 17px slatey subhead; a button row with a primary teal-700 rounded-full CTA 'See it live' (ph:arrow-down-right-bold) and a white outline rounded-full secondary 'The state model'; then a 3-column stat row (<dl>) with extrabold 28px teal-700 figures '−31% / 4 / 0ms' over 12.5px slatey labels ('form abandonment', 'field states, one system', 'wait to know it's wrong'). RIGHT column: the live form card (see special components)."}, {"part": "State-model band", "prompt": "A white full-bleed section (id=states) with hairline borders. Centered intro: a 13px bold uppercase tracking-[0.2em] teal-700 eyebrow 'ONE SYSTEM, FOUR STATES', a 32→40px extrabold heading 'Every field is always in a state', a 16px slatey lede. Below, a responsive grid (1 → md:2 → lg:4) of four state cards, each rounded-2xl p-6 with an 11px r

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Validar — Forms that catch mistakes before they cost you

- **Source:** `sergiomonteiro-atlas/design-prompts` (`validar-forms-that-catch-mistakes-before-they-cost-you`, pinned `6c609069`)
- **Category:** Forms & Contact (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A teal-on-paper SaaS landing page for an inline form-validation tool: a sticky glass nav, a split hero with a live account-creation card showing all four field states (idle, active, valid, error) at once, a four-up state-model band, a dark-teal 'submit unlocks itself' section, a benefit grid, and a footer. Color + icon + plain-words validation, Inter, soft layered shadows.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f8fafc`, `#0f1729`, `#475569`, `#f0fdfa`, `#ccfbf1`, `#99f6e4`, `#5eead4`, `#2dd4bf`, `#14b8a6`, `#0d9488`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Validar — Forms that catch mistakes before they cost you

> Category: Forms & Contact  ·  Industry: SaaS
> Auto-scaffolded from prompt [`validar-forms-that-catch-mistakes-before-they-cost-you`](../../prompts/validar-forms-that-catch-mistakes-before-they-cost-you/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Modern SaaS product-marketing aesthetic in a single teal accent over a near-white paper canvas, dark slate ink for text. Generous whitespace, large extrabold tracking-tight display headings (Inter), rounded-2xl/3xl cards with soft multi-layer shadows, a faint teal dot-grid grain texture, blurred teal radial glows behind cards, and semantic validation colors (green = valid, red = error) used consistently in fills, borders, icons and helper text. Friendly, precise, trustworthy.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f8fafc`
- `#0f1729`
- `#475569`
- `#f0fdfa`
- `#ccfbf1`
- `#99f6e4`
- `#5eead4`
- `#2dd4bf`
- `#14b8a6`
- `#0d9488`
- `#0f766e`
- `#115e59`
- `#134e4a`
- `#15803d`
- `#f0fdf4`
- `#86efac`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a modern SaaS product-marketing page using a single teal accent system on a near-white paper background. Typeface: Inter (weights 400/500/600/700/800/900), antialiased, tracking-tight on headings. Palette — paper background #f8fafc; ink (primary text) #0f1729; slatey (secondary text) #475569; teal scale: teal-50 #f0fdfa, teal-100 #ccfbf1, teal-200 #99f6e4, teal-300 #5eead4, teal-400 #2dd4bf, teal-500 #14b8a6, teal-600 #0d9488, teal-700 #0f766e (primary brand), teal-800 #115e59 (hover), teal-900 #134e4a (dark band). Semantic states — valid: text/icon #15803d (good), fill #f0fdf4 (goodbg), border #86efac (goodln); error: text/icon #dc2626 (bad), fill #fef2f2 (badbg), border #fca5a5 (badln); neutral slate-100/slate-200 for idle bars. Use rounded geometry (rounded-full pills, rounded-xl inputs, rounded-2xl/1.75rem cards). Shadows: layered soft card shadow '0 1px 2px rgba(15,23,41,0.
