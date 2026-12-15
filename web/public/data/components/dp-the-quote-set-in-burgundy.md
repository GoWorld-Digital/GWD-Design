# The Quote, Set in Burgundy (`dp-the-quote-set-in-burgundy`)

> A magazine-style single-slide testimonial on a warm cream canvas: one oversized Fraunces serif pull-quote with burgundy italic emphasis, a ghosted giant quote mark, an avatar trust cluster,…

## Metadata
- **ID:** `dp-the-quote-set-in-burgundy`
- **Slug:** `the-quote-set-in-burgundy`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/the-quote-set-in-burgundy/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A magazine-style single-slide testimonial on a warm cream canvas: one oversized Fraunces serif pull-quote with burgundy italic emphasis, a ghosted giant quote mark, an avatar trust cluster, a portrait byline, and prev/next carousel chrome with progress dots.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/the-quote-set-in-burgundy/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/the-quote-set-in-burgundy/DESIGN.md`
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
{"summary": "A single, full-viewport editorial testimonial 'slide' for a design-agent product ('Praxis'), built on a warm cream paper canvas with a deep burgundy accent. One large Fraunces serif pull-quote dominates the screen, anchored above by a stacked-avatar trust cluster + a '01 / 03' slide counter and below by a portrait+rule attribution byline, then a prev/next arrow set with progress dots. People copy this for the magazine-style 'one big quote per screen' testimonial pattern: oversized serif quote, ghosted opening quotation mark, and a carousel-style slide chrome rather than a grid of cards.", "style": {"description": "Warm, premium editorial / print-magazine aesthetic. A single cream paper background with near-black 'ink' text and one deep burgundy accent used for emphasis, the logo, the slide number, and italic key words inside the quote. Pairs a high-contrast Fraunces serif (the 'display' voice, used for the quote, logo wordmark, slide counter and name) with Inter for all small UI/labels. Identity comes from typography and restraint, not decoration: a faint two-spot paper grain, a giant translucent burgundy opening quote mark behind the text, hairline ink rules, and uppercase wide-tracked micro-labels. Soft, expensive shadow only on the portrait.", "prompt": "Use a warm cream paper background #faf6ef with a near-black 'ink' text color #1c1815 and a single deep burgundy accent #7b2d3b. Typography is the identity: load 'Fraunces' (an optical serif, weights 300-700) as the display family for the big quote, the logo wordmark, the slide counter and the attributed name, and 'Inter' (400/500/600) for every small label, nav link and button. Set the giant blockquote in Fraunces at a normal/400 weight, very tight leading (~1.08) and slightly negative tracking (-0.02em), and italicize one or two key words inside it in burgundy for emphasis. Keep the palette to just cream + ink + burgundy; express tints by opacity (e.g. text-ink/70 for nav, ink/45-55 for micro-labels, burgundy/8% for the ghost quote mark). Add a faint 'paper-grain' via two soft radial gradients (burgundy at ~5% top-left, ink at ~4% bottom-right). Use uppercase Inter micro-labels with very wide letter-spacing (~0.28em) for eyebrows and roles. Hairline dividers are ink at ~12% opacity. The only real shadow is a soft, far, low-opacity drop shadow on the round portrait (like 0 24px 60px -28px rgba(28,24,21,0.45)). No gradients-as-fills, no cards, no heavy borders, no neon. The mood is calm, confident, literary."}, "layout_and_structure": {"description": "A frameless, fully responsive single 'slide' that fills the viewport height (min-h calc(100vh - nav)) and vertically centers one testimonial. A sticky translucent nav sits on top. Inside a centered max-width column (~1180px): a top meta row (left = overlapping avatar stack + 'From the studio' eyebrow, right = big burgundy '01 / 03' counter), then the oversized serif pull-quote, then a portrait + vertical-rule + name/role byline, then a full-width hairline, then a footer control row (left = round prev/next arrow buttons, right = progress dots). A huge ghosted opening quotation mark is absolutely positioned behind the upper-left of the content. It reads as one slide of a testimonial carousel, not a list of cards.", "prompts": [{"part": "Sticky nav", "prompt": "A sticky top header (z-50, ~72px tall) with a translucent cream background (cream/85) + backdrop-blur and a thin bottom border at ink/10. Centered max-width ~1180px with px-6 (sm: px-10). Left: brand lockup = a small 32px burgundy circle holding a cream Fraunces semibold 'P', next to the wordmark 'Praxis' in Fraunces ~1.35rem semibold, tight tracking. Center (md+ only): Inter medium nav links 'Library / Canvas / Voices / Pricing' in ink/70 with an animated burgundy underline that grows from 0 to full width on hover. Right: a subtle 'Sign in' text link (sm+) in ink/70, and a solid ink pill button 'Start designing' with a lucide arrow-up-right icon, that turns burgundy on hover."}, {"part": "Quote slide stage + ghost quote mark", "prompt": "A full-height section (min-h calc(100vh - 72px)) using flex to vertically center its content, with overflow hidden and the paper-grain background. Place a giant decorative opening curly quote (left double quotation mark) in Fraunces bold, absolutely positioned near the top-left (top ~2rem, left ~3%), colored burgundy at ~8% opacity, sized huge (~26rem on desktop, ~16rem on mobile), pointer-events none / aria-hidden. The real content sits in a relative z-10 centered column (max-w ~1180px) above it."}, {"part": "Top meta row (avatars + slide counter)", "prompt": "A flex row, space-between, baseline/centered. Left group: an overlapping avatar stack (-space-x-2.5) of three ~36px round photos each with a 2px cream ring, followed by a burgundy ~36px circle with cream '+9' text (also cream-ringed); next to it (sm+) an uppercase, very-wide-tracked Inter micro-label 'From the studio' in ink/45. Right group: a Fraunc

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# The Quote, Set in Burgundy

- **Source:** `sergiomonteiro-atlas/design-prompts` (`the-quote-set-in-burgundy`, pinned `6c609069`)
- **Category:** Blog & Editorial (mapped: `Layouts`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A magazine-style single-slide testimonial on a warm cream canvas: one oversized Fraunces serif pull-quote with burgundy italic emphasis, a ghosted giant quote mark, an avatar trust cluster, a portrait byline, and prev/next carousel chrome with progress dots.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#faf6ef`, `#1c1815`, `#7b2d3b`
- **Fonts:** `Fraunces`, `Inter` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — The Quote, Set in Burgundy

> Category: Blog & Editorial  ·  Industry: General
> Auto-scaffolded from prompt [`the-quote-set-in-burgundy`](../../prompts/the-quote-set-in-burgundy/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm, premium editorial / print-magazine aesthetic. A single cream paper background with near-black 'ink' text and one deep burgundy accent used for emphasis, the logo, the slide number, and italic key words inside the quote. Pairs a high-contrast Fraunces serif (the 'display' voice, used for the quote, logo wordmark, slide counter and name) with Inter for all small UI/labels. Identity comes from typography and restraint, not decoration: a faint two-spot paper grain, a giant translucent burgundy opening quote mark behind the text, hairline ink rules, and uppercase wide-tracked micro-labels. Soft, expensive shadow only on the portrait.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#faf6ef`
- `#1c1815`
- `#7b2d3b`

## 3. Typography

- `Fraunces`
- `Inter`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a warm cream paper background #faf6ef with a near-black 'ink' text color #1c1815 and a single deep burgundy accent #7b2d3b. Typography is the identity: load 'Fraunces' (an optical serif, weights 300-700) as the display family for the big quote, the logo wordmark, the slide counter and the attributed name, and 'Inter' (400/500/600) for every small label, nav link and button. Set the giant blockquote in Fraunces at a normal/400 weight, very tight leading (~1.08) and slightly negative tracking (-0.02em), and italicize one or two key words inside it in burgundy for emphasis. Keep the palette to just cream + ink + burgundy; express tints by opacity (e.g. text-ink/70 for nav, ink/45-55 for micro-labels, burgundy/8% for the ghost quote mark). Add a faint 'paper-grain' via two soft radial gradients (burgundy at ~5% top-left, ink at ~4% bottom-right). Use uppercase Inter micro-labels with ver …

## 5. Layout

A frameless, fully responsive single 'slide' that fills the viewport hei
