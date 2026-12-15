# Questions, Set in Serif — An Editorial FAQ (`dp-questions-set-in-serif-an-editorial-faq`)

> Editorial magazine-style FAQ page on a warm cream canvas: an oversized sticky Fraunces serif 'Frequently Asked Questions' title beside a hairline-ruled column of serif Q/A rows (numbered,…

## Metadata
- **ID:** `dp-questions-set-in-serif-an-editorial-faq`
- **Slug:** `questions-set-in-serif-an-editorial-faq`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/questions-set-in-serif-an-editorial-faq/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Editorial magazine-style FAQ page on a warm cream canvas: an oversized sticky Fraunces serif 'Frequently Asked Questions' title beside a hairline-ruled column of serif Q/A rows (numbered, rotating plus-to-x, one pre-opened in wine), an ink context band and footer, with a 'Question not here?' contact card.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/questions-set-in-serif-an-editorial-faq/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/questions-set-in-serif-an-editorial-faq/DESIGN.md`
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
{"summary": "A warm, editorial magazine-style FAQ page. A near-full-height sticky oversized serif title block ('Frequently Asked Questions') sits in a left column beside a right reading column of hairline-ruled serif question/answer rows: each row is a tabular question number, a large Fraunces question, and a plus icon that rotates to an x and tints the open question wine. One row ships pre-opened. A full-bleed ink context band sits under the sticky nav, and a full-bleed ink footer plus an inline 'Question not here?' contact card close the page.", "style": {"description": "Refined editorial / print aesthetic on a warm paper palette. The page background is a cream #faf6ef with slightly lighter paper #fffdf9 cards; ink #1c1815 is the near-black text and the inverted nav-band/footer fill; inksoft #5a534c is the muted body grey; a single wine #7b2d3b accent (deepening to winedeep #5e2029 on hover) carries every highlight: question numbers, the open question color, list icons, the 'Ask a human' / 'Talk to us' pills and link underlines. Hairlines are a 13-16% ink rgba rule that reads as a fine engraved rule. Type pairs Fraunces (variable optical-size serif, used display/light for the giant title and questions, italic for lead/footer lines) with Inter (300-600) for body, UI and the 0.26em-tracked uppercase 'micro' eyebrows. Generous editorial whitespace, tabular-nums numerals, smooth cubic-bezier accordion easing, and a small wine ornament dot motif.", "prompt": "Design a warm editorial / print magazine aesthetic. Background cream #faf6ef; card surfaces paper #fffdf9; text ink #1c1815 with muted body inksoft #5a534c; one wine accent #7b2d3b deepening to winedeep #5e2029 on hover. Hairline rules use rgba(28,24,21,0.13-0.16). Set body, UI and uppercase eyebrows in Inter (weights 300/400/500/600); set the display title, every question and the italic lead/footer lines in Fraunces (a variable optical-size serif: light ~300-400 weight, font-optical-sizing auto, tight tracking ~-0.02em). Eyebrows are a 'micro' style: 10.5-11px, uppercase, letter-spacing 0.26em. Use tabular-nums for all numerals. Wine is the only accent: question numbers, the open-question text color, list bullet icons, the rounded-full 'Ask a human'/'Talk to us' buttons, link underlines and a small radial-dot ornament. Keep it airy with large vertical rhythm; transitions ease on cubic-bezier(0.16,1,0.3,1). Lucide icons via Iconify. text selection swaps to wine bg / cream text."}, "layout_and_structure": {"description": "A sticky cream nav, a full-bleed ink eyebrow context band, then a centered max-w-[1180px] two-column grid: a left sticky column with an oversized serif title + italic lead + a 'Still stuck?' pill, and a right max-w-[640px] reading column of hairline-ruled <details> Q/A rows ending in an inline contact card. A full-bleed ink footer closes the page.", "prompts": [{"part": "Sticky nav", "prompt": "A sticky top-0 z-50 header with a cream/88 translucent fill, a 2px blur backdrop and a 1px ink/10 bottom shadow. Inside, a max-w-[1180px] mx-auto px-6 md:px-10 row, 68px tall, items centered, space-between. Left: a brand lockup = a 32px ink-filled circle holding a lowercase cream serif 'a', next to a 20px Fraunces 600 'Atelier' wordmark. Center (hidden below md): nav links 'Library / Showcase / Questions / Pricing' in 14px inksoft, with the active 'Questions' link in ink. Right: a 14px 'Sign in' ghost link (hidden on small) and a solid ink rounded-full 'Start designing' pill with a lucide:arrow-up-right icon, hovering to wine."}, {"part": "Context band (full-bleed)", "prompt": "A full-width ink #1c1815 band directly under the nav, with cream/80 text. Centered inside a max-w-[1180px] row, py-2.5: a small wine radial-dot ornament, the 'micro' uppercase eyebrow 'THE PROMPT-TO-UI DESIGN AGENT' (10.5px, cream/55, 0.26em tracking), and a second matching ornament dot."}, {"part": "Left sticky title column", "prompt": "In a two-column grid (lg:grid-cols-[minmax(280px,360px)_1fr], gap-y-12 lg:gap-x-20) the left aside is lg:sticky lg:top-[112px]. It holds: a 'micro' wine eyebrow 'Support & Answers' preceded by a short 7-wide hairline rule; an oversized Fraunces light h1 reading 'Frequently / Asked / Questions' on three lines, leading 0.92, tracking -0.02em, font-size clamp(46px,7vw,82px); an italic Fraunces inksoft lead (~19-21px, max-w-[34ch]) 'Everything you need to know about designing UI with Atelier, from your first prompt to shipping.'; and a paper rounded-full pill (border ink/13) holding 'Still stuck?' text plus a small wine rounded-full 'Ask a human' button with a lucide:message-circle icon."}, {"part": "Q/A row (closed)", "prompt": "In the right max-w-[640px] column, each FAQ entry is a native <details class='group'>. A thin top hairline rule precedes the summary. The summary is a flex items-start row, gap-5 md:gap-7, py-7 md:py-8, list-marker hidden: a wine Fraunces tabular question number ('01'..'06', 15-16px, fixed 7-wide column); a flex-1 Fraun

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Questions, Set in Serif — An Editorial FAQ

- **Source:** `sergiomonteiro-atlas/design-prompts` (`questions-set-in-serif-an-editorial-faq`, pinned `6c609069`)
- **Category:** Blog & Editorial (mapped: `Layouts`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Editorial magazine-style FAQ page on a warm cream canvas: an oversized sticky Fraunces serif 'Frequently Asked Questions' title beside a hairline-ruled column of serif Q/A rows (numbered, rotating plus-to-x, one pre-opened in wine), an ink context band and footer, with a 'Question not here?' contact card.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#faf6ef`, `#fffdf9`, `#1c1815`, `#5a534c`, `#7b2d3b`, `#5e2029`
- **Fonts:** `Ask a human`, `Talk to us`, `Frequently Asked Questions` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Questions, Set in Serif — An Editorial FAQ

> Category: Blog & Editorial  ·  Industry: General
> Auto-scaffolded from prompt [`questions-set-in-serif-an-editorial-faq`](../../prompts/questions-set-in-serif-an-editorial-faq/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Refined editorial / print aesthetic on a warm paper palette. The page background is a cream #faf6ef with slightly lighter paper #fffdf9 cards; ink #1c1815 is the near-black text and the inverted nav-band/footer fill; inksoft #5a534c is the muted body grey; a single wine #7b2d3b accent (deepening to winedeep #5e2029 on hover) carries every highlight: question numbers, the open question color, list icons, the 'Ask a human' / 'Talk to us' pills and link underlines. Hairlines are a 13-16% ink rgba rule that reads as a fine engraved rule. Type pairs Fraunces (variable optical-size serif, used display/light for the giant title and questions, italic for lead/footer lines) with Inter (300-600) for body, UI and the 0.26em-tracked uppercase 'micro' eyebrows. Generous editorial whitespace, tabular-nums numerals, smooth cubic-bezier accordion easing, and a small wine ornament dot motif.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#faf6ef`
- `#fffdf9`
- `#1c1815`
- `#5a534c`
- `#7b2d3b`
- `#5e2029`

## 3. Typography

- `Ask a human`
- `Talk to us`
- `Frequently Asked Questions`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a warm editorial / print magazine aesthetic. Background cream #faf6ef; card surfaces paper #fffdf9; text ink #1c1815 with muted body inksoft #5a534c; one wine accent #7b2d3b deepening to winedeep #5e2029 on hover. Hairline rules use rgba(28,24,21,0.13-0.16). Set body, UI and uppercase eyebrows in Inter (weights 300/400/500/600); set the display title, every question and the italic lead/footer lines in Fraunces (a variable optical-size serif: light ~300-400 weight, font-optical-sizing auto, tight tracking ~-0.02em). Eyebrows are a 'micro' style: 10.5-11px, uppercase, letter-spacing 0.26em. Use tabular-nums for al
