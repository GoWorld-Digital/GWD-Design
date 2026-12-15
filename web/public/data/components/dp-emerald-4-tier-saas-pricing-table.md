# Emerald 4-Tier SaaS Pricing Table (`dp-emerald-4-tier-saas-pricing-table`)

> A light-mode emerald-accented SaaS pricing page with a Monthly/Annual toggle and four tiers fused into one bordered table, the Pro column lifted and ring-highlighted as 'Most popular'.

## Metadata
- **ID:** `dp-emerald-4-tier-saas-pricing-table`
- **Slug:** `emerald-4-tier-saas-pricing-table`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/emerald-4-tier-saas-pricing-table/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A light-mode emerald-accented SaaS pricing page with a Monthly/Annual toggle and four tiers fused into one bordered table, the Pro column lifted and ring-highlighted as 'Most popular'.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/emerald-4-tier-saas-pricing-table/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/emerald-4-tier-saas-pricing-table/DESIGN.md`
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
{"summary": "A clean, light-mode SaaS pricing page in a confident emerald-on-near-white palette: a sticky translucent nav, a centered hero with a 'design prompts' badge and a Monthly/Annual billing toggle (Save 20% pill), and the signature 4-tier pricing block where Free / Pro / Team / Enterprise sit as one fused bordered table on desktop with the Pro column lifted, scaled, and ring-highlighted as 'Most popular'. Below: a minimal FAQ accordion and a gradient-emerald CTA card over a quiet footer. The transferable value is this exact look (emerald accents, soft-shadowed white cards on a faint grid background, Sora display + Inter body) plus the 4-tier 'fused-table-with-one-promoted-column' pricing structure.", "style": {"description": "Premium light SaaS aesthetic: near-white paper background (#fbfdfb) with a faint emerald dot/grid hero wash, emerald-600 (#059669) as the single accent across logo, primary buttons, highlighted plan ring, badges and the CTA gradient. Ink-toned neutral text scale (almost-black headings #0c1410 down to muted #7d8d85). Sora for display/headings (geometric, tight tracking), Inter for body/UI. Generous whitespace, rounded-2xl cards, two layered soft green-tinted shadows, hairline #e7efe9 dividers, tabular-nums on prices.", "prompt": "Light-mode SaaS visual system. Background paper #fbfdfb. Single accent = emerald family: emerald-50 #ecfdf5, 100 #d1fae5, 200 #a7f3d0, 300 #6ee7b7, 400 #34d399, 500 #10b981, 600 #059669 (primary), 700 #047857, 800 #065f46, 900 #064e3b. Neutral 'ink' text scale: ink-900 #0c1410 (headings), ink-700 #1f2a24 (body/strong), ink-500 #566a60 (secondary), ink-400 #7d8d85 (muted/captions). Hairline divider/border = 'line' #e7efe9. Typography: display font 'Sora' (weights 500/600/700, tight -tracking, used for logo, h1/h2, prices, plan names) and body font 'Inter' (weights 400/500/600) for everything else; antialiased. Shapes: rounded-2xl cards, rounded-lg buttons/badges, rounded-full pills and toggle. Shadows: two custom soft greens \u2014 card-pop = '0 1px 2px rgba(6,78,59,0.04), 0 8px 24px -12px rgba(6,78,59,0.12)' and a stronger card-pop-hi = '0 4px 12px rgba(6,78,59,0.08), 0 24px 48px -18px rgba(5,150,105,0.30)' reserved for the highlighted plan. Hero gets a faint emerald grid-bg: a 60% radial emerald glow at top-center over two 44px linear gradients (rgba(16,185,129,0.05)) for vertical+horizontal grid lines. Prices use tabular-nums. Overall feel: airy, trustworthy, modern-dev-tool, lots of negative space."}, "layout_and_structure": {"description": "Frameless, fully responsive single-column web page (not a fixed-frame mockup): centered max-w-6xl content, sticky translucent nav, centered hero with billing toggle, then the 4-tier pricing block, a centered FAQ accordion, and a gradient CTA + footer. The pricing tiers reflow from a fused 4-column bordered table on desktop -> 2 columns on tablet -> 1 stacked column on mobile.", "prompts": [{"part": "Sticky top nav", "prompt": "Sticky top header (sticky top-0, z-50), translucent paper background with backdrop-blur and a bottom hairline border. Inside a max-w-6xl row, 64px tall: left = brand lockup (emerald-600 rounded-lg square icon tile with a white sparkle glyph + 'Promptly' wordmark in Sora 700) followed by a horizontal nav of muted links (Library, Canvas, Docs, Pricing) where the current page link is ink-900; right = a ghost 'Sign in' text link and a solid near-black (ink-900) rounded-lg 'Start free' button. Nav links hide on mobile."}, {"part": "Hero / headline + billing toggle", "prompt": "Centered hero on the faint emerald grid-bg, bottom-bordered. Top: a rounded-full emerald-50 pill with emerald-200 border and emerald-700 text + lightning icon reading a proof stat ('12,000+ ready-to-use design prompts'). Then a large two-line Sora 700 headline ('Pricing that scales from first prompt to full product.'), ~46px desktop / 34px mobile, tight leading. Below, a muted Inter subhead paragraph (max-w-xl). Then the billing toggle: 'Monthly' label, a pill switch (emerald-600 track, white sliding knob), 'Annual' label with a small emerald-100 'Save 20%' pill. The toggle is a CSS-only checkbox driven via body:has(#billing:checked); the active side label is ink-900, the inactive side is muted, and prices swap (see prices)."}, {"part": "Pricing block (the core \u2014 4 tiers, fused table)", "prompt": "The signature element: four plan columns \u2014 Free / Pro / Team / Enterprise. On desktop (lg) they fuse into ONE rounded-2xl white card with an outer border and card-pop shadow, the four columns separated only by vertical hairline dividers (no per-card shadow/border). On tablet (md) it becomes a 2x2 grid of separate rounded-2xl white cards each with their own border + card-pop shadow; on mobile it stacks to 1 column. Each column has a fixed-min-height head block (min-height ~196px on desktop so dividers/checklists align) containing: a small uppercase wide-tracked Sora plan name, a 13px muted one-line description, the price

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Emerald 4-Tier SaaS Pricing Table

- **Source:** `sergiomonteiro-atlas/design-prompts` (`emerald-4-tier-saas-pricing-table`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A light-mode emerald-accented SaaS pricing page with a Monthly/Annual toggle and four tiers fused into one bordered table, the Pro column lifted and ring-highlighted as 'Most popular'.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#fbfdfb`, `#059669`, `#0c1410`, `#7d8d85`, `#e7efe9`, `#ecfdf5`, `#d1fae5`, `#a7f3d0`, `#6ee7b7`, `#34d399`
- **Fonts:** `Sora`, `Inter`, `Most popular` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Emerald 4-Tier SaaS Pricing Table

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`emerald-4-tier-saas-pricing-table`](../../prompts/emerald-4-tier-saas-pricing-table/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Premium light SaaS aesthetic: near-white paper background (#fbfdfb) with a faint emerald dot/grid hero wash, emerald-600 (#059669) as the single accent across logo, primary buttons, highlighted plan ring, badges and the CTA gradient. Ink-toned neutral text scale (almost-black headings #0c1410 down to muted #7d8d85). Sora for display/headings (geometric, tight tracking), Inter for body/UI. Generous whitespace, rounded-2xl cards, two layered soft green-tinted shadows, hairline #e7efe9 dividers, tabular-nums on prices.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#fbfdfb`
- `#059669`
- `#0c1410`
- `#7d8d85`
- `#e7efe9`
- `#ecfdf5`
- `#d1fae5`
- `#a7f3d0`
- `#6ee7b7`
- `#34d399`
- `#10b981`
- `#047857`
- `#065f46`
- `#064e3b`
- `#1f2a24`
- `#566a60`

## 3. Typography

- `Sora`
- `Inter`
- `Most popular`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Light-mode SaaS visual system. Background paper #fbfdfb. Single accent = emerald family: emerald-50 #ecfdf5, 100 #d1fae5, 200 #a7f3d0, 300 #6ee7b7, 400 #34d399, 500 #10b981, 600 #059669 (primary), 700 #047857, 800 #065f46, 900 #064e3b. Neutral 'ink' text scale: ink-900 #0c1410 (headings), ink-700 #1f2a24 (body/strong), ink-500 #566a60 (secondary), ink-400 #7d8d85 (muted/captions). Hairline divider/border = 'line' #e7efe9. Typography: display font 'Sora' (weights 500/600/700, tight -tracking, used for logo, h1/h2, prices, plan names) and body font 'Inter' (weights 400/500/600) for everything else; antialiased. Shapes: rounded-2xl cards, rounded-lg buttons/badges, rounded-full pills and toggle. Shadows: two custom soft greens — card-pop = '0 1px 2px rgba(6,78,59,0.04), 0 8px 24px -12px rgba(6,78,59,0.12)' and a stronger card-pop-hi = '0 4px 12px rgba(6,78,59,0.08), 0 24px 48px -18px rgba(5 …

## 5. Layout

Fr
