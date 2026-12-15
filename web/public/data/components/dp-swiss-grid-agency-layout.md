# Swiss Grid Agency Layout (`dp-swiss-grid-agency-layout`)

> A Swiss / International-Typographic-Style agency homepage on a strict 12-column grid: pure black ink #0a0a0a on paper white #ffffff with one electric cobalt #1f4fff accent, a sticky paper…

## Metadata
- **ID:** `dp-swiss-grid-agency-layout`
- **Slug:** `swiss-grid-agency-layout`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Product showcases
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/swiss-grid-agency-layout/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A Swiss / International-Typographic-Style agency homepage on a strict 12-column grid: pure black ink #0a0a0a on paper white #ffffff with one electric cobalt #1f4fff accent, a sticky paper nav with an ink hairline, an editorial index row over a 2px cobalt rule, a giant disciplined 'AGENCY SITES.' display headline (Inter) with a 2x2 stat block, an inverted black auto-scroll marquee of disciplines, a numbered Selected-Work index list with hover-cobalt titles and a nudging out-arrow, a 4-up hairline services grid (4th card inverted to solid cobalt), a large studio statement, a giant mailto contact line, and a 3-up hairline footer. JetBrains Mono micro-labels index every section.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/swiss-grid-agency-layout/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/swiss-grid-agency-layout/DESIGN.md`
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
{"summary": "A Swiss / International-Typographic-Style agency homepage built on a strict 12-column grid. A sticky paper-white nav with a hairline ink underline sits above a hero that opens with an editorial 'index' row (No. 01 / 06, studio name + est., a discipline line) over a 2px cobalt rule, then drops a giant disciplined display headline ('AGENCY SITES.') that fills the column at clamp/200px, followed by a sub-grid splitting a tight thesis statement from a 2x2 tabular-nums stat block. Below: an inverting black marquee strip of disciplines (cobalt + paper labels), a numbered indexed Selected-Work list (06 rows on the 12-col grid with hover-cobalt titles and a nudging out-arrow), a 4-up hairline-gap services grid (the 4th card inverted to solid cobalt), a large studio statement, a giant mailto contact line that turns cobalt on hover with a Berlin address block, and a 3-up hairline footer. The signature is the restraint: pure black ink #0a0a0a on paper white #ffffff with one electric cobalt #1f4fff accent, tight Inter for display + body and JetBrains Mono for every uppercase tracked label, hairline ink rules (2px cobalt for primary section breaks), and a relentless 12-column grid that every row snaps to.", "style": {"description": "High-contrast Swiss / International Typographic Style: a pure paper-white page (#ffffff) with pure-black ink (#0a0a0a) and a single electric cobalt accent (#1f4fff), and nothing else. There is no decoration that has not earned its place: structure comes entirely from a strict 12-column grid, hairline rules, and the type itself. Two typefaces only: Inter (300-900) does all the display and body work with negative letter-spacing and tight leading (the giant headline runs leading-[0.84]); JetBrains Mono is reserved exclusively for the uppercase, 0.14em-tracked micro-labels (the 'label' class: 11px, uppercase) that index every section ('No. 01 / 06', column headers, eyebrows, nav items). Section breaks are 1px ink hairlines for quiet divisions and a 2px cobalt rule (.hairline-cobalt) for the primary ones. Cobalt is dosed sparingly: the headline's terminal period, the marquee's alternating labels, the work-row hover state, the inverted 4th service card, the contact-line hover, and the brand mark's square + dot. ::selection is cobalt-on-white. The whole thing reads like a printed editorial spread: disciplined, legible, engineered, zero gradients/shadows/rounded corners.", "prompt": "Swiss / International-Typographic-Style agency site, pure monochrome + one electric cobalt. Exact palette via tailwind.config custom colors: ink #0a0a0a (text + hairlines), paper #ffffff (page bg), cobalt #1f4fff (the single accent). Body is bg-paper text-ink font-sans antialiased with -webkit-font-smoothing:antialiased and text-rendering:optimizeLegibility. The ONLY accent is cobalt #1f4fff: never introduce any other hue. Define a .label utility = font-family 'JetBrains Mono', monospace; font-size 11px; letter-spacing 0.14em; text-transform uppercase (used on every micro-label/eyebrow/nav item/column header). Hairlines: .hairline { border-color:#0a0a0a } for ink rules and .hairline-cobalt { border-color:#1f4fff } used as a border-t-2 for primary section breaks. Display type uses .display { font-feature-settings:'ss01' 1; letter-spacing:-0.04em; line-height:0.86 }. A strict grid utility .grid-12 { display:grid; grid-template-columns:repeat(12, minmax(0,1fr)) } with gap-4 governs every row. Marquee: .marquee-track { animation: marquee 28s linear infinite } with @keyframes marquee { from { transform:translateX(0) } to { transform:translateX(-50%) } } on a doubled label track. Work-row hover: .work-row:hover .work-arrow { transform:translateX(6px); opacity:1 } and .work-row:hover .work-title { color:#1f4fff }. ::selection { background:#1f4fff; color:#fff }. html { scroll-behavior:smooth }. No gradients, no drop shadows, no rounded corners, no border radius anywhere; structure is grid + hairlines + type only. Icons are Iconify material-symbols (the arrow-outward-rounded glyph) in cobalt.", "prompt_typography": "Two fonts only via Google Fonts: Inter (weights 400;500;600;700;800;900) as font-sans with system-ui fallback, and JetBrains Mono (400;500) as font-mono. Display headline H1 uses .display: text-[19vw] -> md:text-[15.5vw] -> lg:text-[200px], leading-[0.84], font-black, with a cobalt terminal period; the contact mailto line is also .display at font-size clamp(26px,6.1vw,76px) font-black leading-[0.92]. Section H2s: text-3xl -> md:text-5xl (Selected Work) and text-4xl -> md:text-6xl font-black leading-[0.95] (services), tracking-tight. The studio statement is text-2xl -> md:text-[40px] leading-[1.18] font-medium tracking-tight with a cobalt closing clause. Hero thesis paragraph: text-xl -> md:text-[26px] leading-[1.25] font-medium tracking-tight. Stat numbers: text-4xl -> md:text-5xl font-extrabold tracking-tight tabular-nums (with a cobalt '+'). Work-row titles: text-2xl -> md:text-[34px] font-bold trackin

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Swiss Grid Agency Layout

- **Source:** `sergiomonteiro-atlas/design-prompts` (`swiss-grid-agency-layout`, pinned `6c609069`)
- **Category:** Portfolios (mapped: `Product showcases`)
- **Industry:** Agency & Studio
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A Swiss / International-Typographic-Style agency homepage on a strict 12-column grid: pure black ink #0a0a0a on paper white #ffffff with one electric cobalt #1f4fff accent, a sticky paper nav with an ink hairline, an editorial index row over a 2px cobalt rule, a giant disciplined 'AGENCY SITES.' display headline (Inter) with a 2x2 stat block, an inverted black auto-scroll marquee of disciplines, a numbered Selected-Work index list with hover-cobalt titles and a nudging out-arrow, a 4-up hairline services grid (4th card inverted to solid cobalt), a large studio statement, a giant mailto contact line, and a 3-up hairline footer. JetBrains Mono micro-labels index every section.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#ffffff`, `#0a0a0a`, `#1f4fff`, `#fff`
- **Fonts:** `JetBrains Mono` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Swiss Grid Agency Layout

> Category: Portfolios  ·  Industry: Agency & Studio
> Auto-scaffolded from prompt [`swiss-grid-agency-layout`](../../prompts/swiss-grid-agency-layout/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

High-contrast Swiss / International Typographic Style: a pure paper-white page (#ffffff) with pure-black ink (#0a0a0a) and a single electric cobalt accent (#1f4fff), and nothing else. There is no decoration that has not earned its place: structure comes entirely from a strict 12-column grid, hairline rules, and the type itself. Two typefaces only: Inter (300-900) does all the display and body work with negative letter-spacing and tight leading (the giant headline runs leading-[0.84]); JetBrains Mono is reserved exclusively for the uppercase, 0.14em-tracked micro-labels (the 'label' class: 11px, uppercase) that index every section ('No. 01 / 06', column headers, eyebrows, nav items). Section breaks are 1px ink hairlines for quiet divisions and a 2px cobalt rule (.hairline-cobalt) for the primary ones. Cobalt is dosed sparingly: the headline's terminal period, the marquee's alternating labels, the work-row hover state, the inverted 4th service card, the contact-line hover, and the brand mark's square + dot. ::selection is cobalt-on-white. The whole thing reads like a printed editorial spread: disciplined, legible, engineered, zero gradients/shadows/rounded corners.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#ffffff`
- `#0a0a0a`
- `#1f4fff`
- `#fff`

## 3. Typography

- `JetBrains Mono`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Swiss / International-Typographic-Style agency site, pure monochrome + one electric cobalt. Exact palette via tailwind.config custom colors: ink #0a0a0a (text + hairlines), paper #ffffff (page bg), cobalt #1f4fff (the single accent). Body is bg-paper text-ink font-sans antialiased with -webkit-font-smoothing:antialiased and text-rendering:optimizeLegibility. The ONLY accent is cobalt #1f4fff: never introduce any other hue. Define a .label utili
