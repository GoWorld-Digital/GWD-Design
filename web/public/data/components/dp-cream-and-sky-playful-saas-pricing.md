# Cream & Sky Playful SaaS Pricing (`dp-cream-and-sky-playful-saas-pricing`)

> A warm, friendly light-mode SaaS pricing page on a cream paper canvas with sky-blue accents, serif display type, rounded cards, a monthly/yearly toggle, and a highlighted middle tier.

## Metadata
- **ID:** `dp-cream-and-sky-playful-saas-pricing`
- **Slug:** `cream-and-sky-playful-saas-pricing`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/cream-and-sky-playful-saas-pricing/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A warm, friendly light-mode SaaS pricing page on a cream paper canvas with sky-blue accents, serif display type, rounded cards, a monthly/yearly toggle, and a highlighted middle tier.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/cream-and-sky-playful-saas-pricing/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/cream-and-sky-playful-saas-pricing/DESIGN.md`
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
{"summary": "A playful, warm light-mode SaaS pricing page: cream paper canvas with a dotted grain, a sky-blue accent system, big Fraunces serif headlines over Plus Jakarta Sans body, and very rounded shapes. Layout is a sticky blurred nav, a centered hero with a squiggle-underlined keyword and a monthly/yearly billing toggle, three pricing tiers with the middle 'Most loved' card highlighted and lifted, a three-up value strip, a gradient CTA band, an accordion FAQ, and a friendly footer. Copy and motifs (tilted icon chips, pastel blobs, smiley mascot) keep it human rather than corporate.", "style": {"description": "A soft, playful, light-mode SaaS aesthetic: a warm cream paper canvas with a subtle dotted-grain texture, a friendly sky-blue accent system, and rounded everything. Big serif display headlines (Fraunces) paired with a clean humanist sans (Plus Jakarta Sans) for body. Generous border radii (28-36px cards, full-pill buttons), pastel decorative blobs floating behind the hero, hand-drawn squiggle underline on a keyword, gentle tilted icon chips, and emoji-adjacent Phosphor glyphs. Warm, human, low-pressure. Shadows are soft and tinted blue, never harsh.", "prompt": "Design a warm, playful light-mode SaaS page. Background is cream paper #fdfbf4 with a faint dotted grain texture (radial-gradient dots, ~22px grid, rgba(21,35,59,0.025)). Primary accent is a full sky-blue ramp: sky-50 #f0f8ff, sky-100 #e0f1ff, sky-200 #bfe2ff, sky-300 #8fcaff, sky-400 #5aadff, sky-500 #2e8fff, sky-600 #1a72ed, sky-700 #1554b0, sky-800 #0f4796, sky-900 #0b3678. Secondary warm cream tones: cream-50 #fdfbf4, cream-100 #fbf5e6, cream-200 #f6ecd2, cream-300 #f0e0b8. Ink (near-black navy) for text #15233b, muted slate #5a6b85 for secondary copy. Typography: display headings in 'Fraunces' serif (weights 400-700, optical-size aware), body and UI in 'Plus Jakarta Sans' (400-800). Use very rounded shapes: cards at 28-36px radius, all buttons fully pill-shaped, icon chips in 16-22px squircles often tilted -6deg/+4deg/12deg. Soft tinted shadows only: soft '0 18px 50px -18px rgba(26,114,237,.28)', card '0 22px 60px -24px rgba(21,35,59,.20)', pop '0 30px 70px -22px rgba(46,143,255,.45)'. Icons are Phosphor (sparkle, confetti, lightning, smiley-wink, check-circle, x-circle, shield-check). Tone is friendly and human, not corporate."}, "layout_and_structure": {"description": "A frameless, responsive single-page pricing layout. Top to bottom: sticky blurred nav, a centered hero with badge + serif headline (with squiggle-underlined keyword) + subcopy + a monthly/yearly billing toggle, then the core pricing region of three side-by-side tier cards with the middle one lifted and highlighted, a reassurance line, a three-up 'every plan includes' value strip, a big gradient CTA band, an accordion FAQ, and a footer. Max content width ~1152px (max-w-6xl), centered, generous vertical rhythm. Fully responsive: the 3 pricing cards reflow 3->2->1 column, the value strip 3->2->1, nav links collapse on mobile, and the sticky header stays pinned on scroll.", "prompts": [{"part": "Sticky nav", "prompt": "A sticky top header (sticky top-0, z-50) with a translucent cream backdrop (bg-cream-50/80 + backdrop-blur-md) and a hairline bottom border (border-ink/5). Inside a centered max-w-6xl row, 68px tall: left = brand lockup (a tilted -6deg sky-500 squircle with a white sparkle icon + the Fraunces wordmark 'Promptly'); center/right = horizontal nav links (Library, Canvas, Pricing [active, ink color], FAQ) hidden on mobile; far right = a ghost 'Log in' link plus a solid ink pill button 'Start free' with soft shadow that turns sky-700 on hover."}, {"part": "Hero / headline", "prompt": "A centered hero on the cream canvas with three soft blurred pastel blobs floating behind it (sky-200, cream-100, sky-100, all blur-2px, absolutely positioned off the edges). Top: a small pill social-proof badge with a confetti icon and copy like '12,400+ designers ship with Promptly' (white/70 bg, sky-200 border, sky-700 text). Then a large two-line Fraunces serif headline ~42px mobile / 56px desktop, tight leading, e.g. 'Pricing as friendly as the canvas.' where the last keyword ('canvas') is sky-600 and carries a hand-drawn SVG squiggle underline. Below, a max-w-xl slate subparagraph. End with the billing toggle (next part)."}, {"part": "Billing toggle", "prompt": "A centered inline toggle row: 'Monthly' label, a custom pill switch (60px wide, 32px tall, sky-500 track, white 24px knob that slides 28px with a springy cubic-bezier transition, default state = yearly/on), then 'Yearly' label followed by a small cream-100 pill badge 'Save 20%' ringed in sky-200 with sky-800 text. The active label is ink-colored, the inactive one is slate. Flipping it swaps tier prices (Pro 15<->19, Team 39<->49) and the '/mo, billed yearly' vs '/mo, billed monthly' caption."}, {"part": "Pricing cards (the core layout)", "prompt": "A three-column pricing grid (grid lg:grid-cols-3, gap-6, items-stretch)

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Cream & Sky Playful SaaS Pricing

- **Source:** `sergiomonteiro-atlas/design-prompts` (`cream-and-sky-playful-saas-pricing`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A warm, friendly light-mode SaaS pricing page on a cream paper canvas with sky-blue accents, serif display type, rounded cards, a monthly/yearly toggle, and a highlighted middle tier.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#fdfbf4`, `#f0f8ff`, `#e0f1ff`, `#bfe2ff`, `#8fcaff`, `#5aadff`, `#2e8fff`, `#1a72ed`, `#1554b0`, `#0f4796`
- **Fonts:** `Fraunces`, `Plus Jakarta Sans` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Cream & Sky Playful SaaS Pricing

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`cream-and-sky-playful-saas-pricing`](../../prompts/cream-and-sky-playful-saas-pricing/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A soft, playful, light-mode SaaS aesthetic: a warm cream paper canvas with a subtle dotted-grain texture, a friendly sky-blue accent system, and rounded everything. Big serif display headlines (Fraunces) paired with a clean humanist sans (Plus Jakarta Sans) for body. Generous border radii (28-36px cards, full-pill buttons), pastel decorative blobs floating behind the hero, hand-drawn squiggle underline on a keyword, gentle tilted icon chips, and emoji-adjacent Phosphor glyphs. Warm, human, low-pressure. Shadows are soft and tinted blue, never harsh.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#fdfbf4`
- `#f0f8ff`
- `#e0f1ff`
- `#bfe2ff`
- `#8fcaff`
- `#5aadff`
- `#2e8fff`
- `#1a72ed`
- `#1554b0`
- `#0f4796`
- `#0b3678`
- `#fbf5e6`
- `#f6ecd2`
- `#f0e0b8`
- `#15233b`
- `#5a6b85`

## 3. Typography

- `Fraunces`
- `Plus Jakarta Sans`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a warm, playful light-mode SaaS page. Background is cream paper #fdfbf4 with a faint dotted grain texture (radial-gradient dots, ~22px grid, rgba(21,35,59,0.025)). Primary accent is a full sky-blue ramp: sky-50 #f0f8ff, sky-100 #e0f1ff, sky-200 #bfe2ff, sky-300 #8fcaff, sky-400 #5aadff, sky-500 #2e8fff, sky-600 #1a72ed, sky-700 #1554b0, sky-800 #0f4796, sky-900 #0b3678. Secondary warm cream tones: cream-50 #fdfbf4, cream-100 #fbf5e6, cream-200 #f6ecd2, cream-300 #f0e0b8. Ink (near-black navy) for text #15233b, muted slate #5a6b85 for secondary copy. Typography: display headings in 'Fraunces' serif (weights 400-700, optical-size aware), body and UI in 'Plus Jakarta Sans' (400-800). Use very rounded shapes: cards at 28-36px radius, all buttons fully pill-shaped, icon chips in 16-22px squircles often tilted -6deg/+4deg/12deg. Soft tinted shadows only: soft '0 18px 50px
