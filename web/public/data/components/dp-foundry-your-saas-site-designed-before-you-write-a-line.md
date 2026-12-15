# Foundry: Your SaaS Site, Designed Before You Write a Line (`dp-foundry-your-saas-site-designed-before-you-write-a-line`)

> A warm editorial SaaS landing page on cream paper: big Fraunces serif headline with a terracotta italic highlight, a split hero with a dark infinite-canvas product mock, staggered feature…

## Metadata
- **ID:** `dp-foundry-your-saas-site-designed-before-you-write-a-line`
- **Slug:** `foundry-your-saas-site-designed-before-you-write-a-line`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Landing page sections
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/foundry-your-saas-site-designed-before-you-write-a-line/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A warm editorial SaaS landing page on cream paper: big Fraunces serif headline with a terracotta italic highlight, a split hero with a dark infinite-canvas product mock, staggered feature cards, a real-reference library showcase, a pull quote, a dark palette/craft story, three-tier pricing, and an olive CTA banner.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/foundry-your-saas-site-designed-before-you-write-a-line/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/foundry-your-saas-site-designed-before-you-write-a-line/DESIGN.md`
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
{"summary": "Build a warm editorial SaaS marketing landing page on a cream canvas with a large Fraunces serif display headline, a split hero with a dark right-hand product-canvas panel, an asymmetric features grid of staggered cards, a real-reference library showcase, a centered pull-quote testimonial, a dark craft/palette story section, a three-tier pricing block with one highlighted plan, a rounded olive CTA banner, and a four-column footer. Sticky blurred nav with an announcement bar on top; fully responsive reflow at 1280 / 768 / 390.", "style": {"description": "Warm editorial magazine aesthetic: cream paper base, ink near-black text, a terracotta accent and an olive secondary, set in Fraunces serif display over Inter body. Premium, crafted, not-generated; soft shadows, hairline borders, and pill chips, never beige AI sludge.", "prompt": "Palette is warm editorial paper: page base cream #faf6ef, ink near-black #1a1714 for text and dark panels, sand #f1e9da fills with sand-line #e6dccb hairline borders, muted #6e655a for secondary body text. Primary accent is terracotta #d4642a with a deeper hover #b8501c (used for the italic display highlight word, primary buttons, accent dot, star ratings, link underline, ::selection background). Secondary accent is olive #6b7244 / olive-deep #565c34 (announcement bar, CTA banner, the 'real reference library' card). Fonts via Google Fonts: Fraunces (serif display, optical-sizing 144, weights 300-700, letter-spacing -0.02em, line-height ~0.98) for all headlines, the wordmark and the eyebrow italic flourishes; Inter (sans body, weights 400-700) for body, nav, buttons and uppercase eyebrows (letter-spacing 0.18em). Mood: warm, literary, confident; soft layered shadows (float-card 0 30px 60px -20px rgba(26,23,20,0.28); soft-card 0 18px 40px -28px rgba(26,23,20,0.22)), inset 1px hairline pills, a faint vertical 3-column grid texture behind the hero. Accents stay terracotta + olive on cream only; no blue, no purple, no generic gradients."}, "layout_and_structure": {"description": "Centered max-width 1200px container with px-6 / md:px-10 gutters, generous vertical rhythm (py-20 / lg:py-28). The page alternates cream and dark (ink) sections for editorial contrast, leans on asymmetric grids and staggered card translate-y offsets, and reflows every section from 3-up to 1-up on mobile.", "prompts": [{"part": "announcement bar + sticky nav", "prompt": "Full-width olive #6b7244 announcement bar (h-10, centered cream text, sparkle icon + 'New: 240 editorial layouts' + an underlined 'Browse the library' link with an arrow). Below it a sticky top-0 z-50 header with nav-blur (backdrop-blur-12px, background rgba(250,246,239,0.82)) and a sand-line bottom border; 72px row: left = ink rounded-10px logo tile (cream plant/sparkle glyph) + Fraunces 'Foundry' wordmark; center = Inter nav links (Library, How it works, Craft, Pricing) each with an animated terracotta underline-on-hover; right = 'Sign in' text link + a terracotta pill 'Start designing' button. Hide center links below lg."}, {"part": "split hero", "prompt": "Two-column hero grid lg:grid-cols-[1.05fr_0.95fr], with a dark ink panel absolutely filling the right 42% on lg+. Left column: a pill eyebrow ('The prompt library for product designers' with a terracotta dot), a Fraunces display H1 clamp(2.7rem,6vw,4.6rem) with line breaks and one italic terracotta highlight word ('write a line.'), a muted lede paragraph, a button row (terracotta primary 'Design my page' with arrow + cream pill secondary 'See it generate' with play icon), and a social-proof row (five terracotta stars + '4.8 / 5 from 1,200+ founders'). Right column: a floating 'infinite canvas' product mockup card (float-card shadow, canvas chrome bar with 'Generating' pill) containing a mini dark hero preview and two mini feature cards, plus an absolutely-positioned floating prompt-chip card bottom-left. On mobile the right panel drops and the mockup stacks under the copy."}, {"part": "logo trust strip", "prompt": "Full-width band with sand/40 background and top+bottom sand-line borders; centered uppercase eyebrow 'Trusted by design-led teams shipping in public' over a wrapped row of seven faux wordmarks at ink/55 opacity, intentionally mixing Fraunces serif and Inter sans treatments (Northwind, beacon, Cobalt, Atlas, Mercato, Loop, Verde)."}, {"part": "asymmetric why/how features", "prompt": "Section grid lg:grid-cols-[0.8fr_1.2fr]. Left is a sticky (lg:sticky top-28) intro: terracotta eyebrow 'Why Foundry', Fraunces H2, muted paragraph, and a terracotta text link 'Explore 240 layouts'. Right is a 2-column card grid where each card uses a different translate-y offset (0, +8, -2, +6) for a staggered editorial rhythm; cards alternate cream-with-hairline, dark ink, cream, and solid olive backgrounds, each with a rounded icon tile, a Fraunces card title and muted body."}, {"part": "library showcase", "prompt": "sand/50 band with top+bottom hairlines. Header row: olive eyebrow 'Th

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Foundry: Your SaaS Site, Designed Before You Write a Line

- **Source:** `sergiomonteiro-atlas/design-prompts` (`foundry-your-saas-site-designed-before-you-write-a-line`, pinned `6c609069`)
- **Category:** Landing Pages (mapped: `Landing page sections`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A warm editorial SaaS landing page on cream paper: big Fraunces serif headline with a terracotta italic highlight, a split hero with a dark infinite-canvas product mock, staggered feature cards, a real-reference library showcase, a pull quote, a dark palette/craft story, three-tier pricing, and an olive CTA banner.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#faf6ef`, `#1a1714`, `#f1e9da`, `#e6dccb`, `#6e655a`, `#d4642a`, `#b8501c`, `#6b7244`, `#565c34`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Foundry: Your SaaS Site, Designed Before You Write a Line

> Category: Landing Pages  ·  Industry: SaaS
> Auto-scaffolded from prompt [`foundry-your-saas-site-designed-before-you-write-a-line`](../../prompts/foundry-your-saas-site-designed-before-you-write-a-line/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm editorial magazine aesthetic: cream paper base, ink near-black text, a terracotta accent and an olive secondary, set in Fraunces serif display over Inter body. Premium, crafted, not-generated; soft shadows, hairline borders, and pill chips, never beige AI sludge.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#faf6ef`
- `#1a1714`
- `#f1e9da`
- `#e6dccb`
- `#6e655a`
- `#d4642a`
- `#b8501c`
- `#6b7244`
- `#565c34`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Palette is warm editorial paper: page base cream #faf6ef, ink near-black #1a1714 for text and dark panels, sand #f1e9da fills with sand-line #e6dccb hairline borders, muted #6e655a for secondary body text. Primary accent is terracotta #d4642a with a deeper hover #b8501c (used for the italic display highlight word, primary buttons, accent dot, star ratings, link underline, ::selection background). Secondary accent is olive #6b7244 / olive-deep #565c34 (announcement bar, CTA banner, the 'real reference library' card). Fonts via Google Fonts: Fraunces (serif display, optical-sizing 144, weights 300-700, letter-spacing -0.02em, line-height ~0.98) for all headlines, the wordmark and the eyebrow italic flourishes; Inter (sans body, weights 400-700) for body, nav, buttons and uppercase eyebrows (letter-spacing 0.18em). Mood: warm, literary, confident; soft layered shadows (float-card 0 30px 60p …

## 5. Layout

Centered max-width 1200px container with px-6 / md:px-10 gutters, generous vertical rhythm (py-20 / lg:py-28). The page alternates cream and dark (ink) sections for editorial contrast, leans on asymmetric grids and staggered card translate-y offsets, and reflows every sectio
