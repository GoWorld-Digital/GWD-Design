# Acid-Yellow Neo-Brutalist Mega Footer (`dp-acid-yellow-neo-brutalist-mega-footer`)

> Neo-brutalist acid-yellow mega footer with hard offset shadows, a giant hollow-stroke wordmark, a marquee, three link columns, and a newsletter card.

## Metadata
- **ID:** `dp-acid-yellow-neo-brutalist-mega-footer`
- **Slug:** `acid-yellow-neo-brutalist-mega-footer`
- **Status:** `REFERENCE`
- **Section:** `components` (components, blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/acid-yellow-neo-brutalist-mega-footer/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Neo-brutalist acid-yellow mega footer with hard offset shadows, a giant hollow-stroke wordmark, a marquee, three link columns, and a newsletter card.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/acid-yellow-neo-brutalist-mega-footer/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/acid-yellow-neo-brutalist-mega-footer/DESIGN.md`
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
{"summary": "Build a full-bleed neo-brutalist website mega footer with a giant hollow-stroke wordmark, a scrolling category marquee, three link columns, a newsletter card, a social row, and a legal bar with a live status pill.", "style": "Neo-brutalist acid-yellow palette: page/footer background acid yellow #f2e312 (deep-yellow accent #e6d400), ink near-black #16150f for all text, borders and 8px/5px hard offset box-shadows (8px 8px 0 #16150f), cream #f7f3e3 for cards/tiles/social chips, white #ffffff for the email input (focus tint #fffce0), emerald-700 #047857 dot for the status pill. Fonts via Google Fonts: Archivo Black for the oversized uppercase wordmark and column headings (tight -0.04em tracking, 0.78 line-height), Space Grotesk for body, Space Mono for labels, links, and legal copy (uppercase, wide letter-spacing). Mood is loud, blocky, high-contrast editorial; accents are thick 3px-4px ink rules, hard drop shadows, and hover states that slide ink-yellow inverse. No gradients, no soft shadows.", "layout_and_structure": "Frameless, full-bleed footer; all content centered in a max-w-1380px container with px-5 to px-8 gutters. Top to bottom: an oversized hollow-and-solid 'Promptsmith' wordmark (clamp 2.9rem to 10.4rem, one line from sm up, stacked on phones), a 4px ink divider, then a 12-column grid. Left 4 cols hold a blocky abstract logo mark plus a mono blurb and a social row; right 8 cols hold three link-column navs above a full-width newsletter card. A 4px ink divider then a legal bar. Responsive reflow: desktop is 12-col with link columns in 3-up; tablet keeps 3-up link columns but stacks the left mark above; mobile drops to single column, link columns become 2-up, the wordmark stacks to two lines, the newsletter input and button stack vertically, and the legal bar stacks copyright above the legal/status links. A yellow scrolling category marquee with a 4px bottom rule sits directly above the footer.", "special_ui_components": "Newsletter card: cream panel with 4px ink border and hard shadow holding a heading, mono subline, a white bordered email input (placeholder you@studio.com) and a yellow bordered Subscribe button with a paper-plane icon and press animation. Social row: four 44px cream square chips with 3px ink borders and small hard shadows for X, GitHub, Discord, YouTube. Blocky logo mark: 4x4 grid of 36px ink and yellow tiles inside a bordered cream box with hover-to-ink tiles. Scrolling marquee strip of design categories (Dashboards, Landing Pages, Mobile Apps, SaaS UI, Pricing Tables, Onboarding, Components, Email Templates) separated by sparkle glyphs. Legal bar with Privacy/Terms/Security links plus a live 'All systems operational' status pill with an emerald dot. Link rows slide right and invert to ink-on-yellow on hover.", "special_notes": "Frameless: no browser chrome, device frame, or mockup wrapper. Footer is full-bleed acid yellow edge to edge with content max-width capped. Use thick 3px-4px ink borders and hard offset shadows everywhere, never soft blur. Keep all text WCAG-legible: ink #16150f on yellow #f2e312 and on cream #f7f3e3. Strictly avoid generic indigo or violet SaaS-slop palettes and rounded soft-shadow cards. Honor brand voice in microcopy (no em-dashes). Include hover/press micro-interactions and an infinite marquee animation."}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Acid-Yellow Neo-Brutalist Mega Footer

- **Source:** `sergiomonteiro-atlas/design-prompts` (`acid-yellow-neo-brutalist-mega-footer`, pinned `6c609069`)
- **Category:** Forms & Contact (mapped: `Forms`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Neo-brutalist acid-yellow mega footer with hard offset shadows, a giant hollow-stroke wordmark, a marquee, three link columns, and a newsletter card.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f2e312`, `#e6d400`, `#16150f`, `#f7f3e3`, `#ffffff`, `#fffce0`, `#047857`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Acid-Yellow Neo-Brutalist Mega Footer

> Category: Forms & Contact  ·  Industry: General
> Auto-scaffolded from prompt [`acid-yellow-neo-brutalist-mega-footer`](../../prompts/acid-yellow-neo-brutalist-mega-footer/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Neo-brutalist acid-yellow palette: page/footer background acid yellow #f2e312 (deep-yellow accent #e6d400), ink near-black #16150f for all text, borders and 8px/5px hard offset box-shadows (8px 8px 0 #16150f), cream #f7f3e3 for cards/tiles/social chips, white #ffffff for the email input (focus tint #fffce0), emerald-700 #047857 dot for the status pill. Fonts via Google Fonts: Archivo Black for the oversized uppercase wordmark and column headings (tight -0.04em tracking, 0.78 line-height), Space Grotesk for body, Space Mono for labels, links, and legal copy (uppercase, wide letter-spacing). Mood is loud, blocky, high-contrast editorial; accents are thick 3px-4px ink rules, hard drop shadows, and hover states that slide ink-yellow inverse. No gradients, no soft shadows.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f2e312`
- `#e6d400`
- `#16150f`
- `#f7f3e3`
- `#ffffff`
- `#fffce0`
- `#047857`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- Mood is loud, blocky, high-contrast editorial; accents are thick 3px-4px ink rules, hard drop shadows, and hover states that slide ink-yellow inverse

## 8. Voice & Brand

Neo-brutalist acid-yellow mega footer with hard offset shadows, a giant hollow-stroke wordmark, a marquee, three link columns, and a newsletter card.

## 9. Anti-patterns

Frameless: no browser chrome, device frame, or mockup wrapper. Footer is full-bleed acid yellow edge to edge with content max-width capped. Use thick 3px-4px ink borders and hard offset shadows everywhere, never soft blur. Keep all text WCAG-legible: ink #16150f on yellow #f2e312 and on cream #
