# Editorial Cream + Ink Two-Path SaaS Pricing (`dp-editorial-cream-ink-two-path-saas-pricing-3dee65`)

> A warm editorial SaaS pricing page on a cream canvas: a serif headline with an electric-blue italic accent, two self-serve plan cards (one highlighted) beside a dark near-black Enterprise…

## Metadata
- **ID:** `dp-editorial-cream-ink-two-path-saas-pricing-3dee65`
- **Slug:** `editorial-cream-ink-two-path-saas-pricing-3dee65`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/editorial-cream-ink-two-path-saas-pricing-3dee65/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A warm editorial SaaS pricing page on a cream canvas: a serif headline with an electric-blue italic accent, two self-serve plan cards (one highlighted) beside a dark near-black Enterprise contact-sales panel with gold accents, plus a monthly/annual toggle.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/editorial-cream-ink-two-path-saas-pricing-3dee65/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/editorial-cream-ink-two-path-saas-pricing-3dee65/DESIGN.md`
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
{"summary": "A warm, editorial SaaS pricing page for a design/AI tool that splits the page into two paths: a wide self-serve area with two tiers (Starter + a highlighted Pro card) and a narrow dark Enterprise contact-sales panel. Cream 'paper' background, a Fraunces serif display headline with an italic colored accent, an electric-blue brand color, and a gold accent reserved for Enterprise. A monthly/annual toggle live-swaps prices, and a two-column FAQ grid + minimal footer close the page.", "style": {"description": "Warm editorial-meets-dev-tool aesthetic: an off-white cream canvas, a tall serif display headline mixed with a clean grotesque body, an electric cobalt-blue accent for actions/highlights, near-black 'ink' surfaces for the premium Enterprise panel, and a muted gold reserved exclusively for Enterprise feature checks. Soft 2xl-rounded white cards on the cream, hairline beige borders, and a single deep drop-shadow on the popular plan to lift it off the page.", "prompt": "Use a warm cream/paper background (#f6f4ef) with pure-white cards (#ffffff) and hairline borders in a beige line color (#e7e3da). Text uses an 'ink' ramp: near-black #101418 for headings, #1b2127 for the dark Enterprise panel, body text #2a323b, muted text #5a6671, and faint labels #7c8893. The primary brand accent is electric cobalt blue with a ramp: #eef3ff (tint), #dbe5ff, #3858f6 (base), #2c46d6 (hover), #2438ad; use brand-50 chips, brand-500 fills/checks, brand-600 for the italic accent and links. Reserve a muted gold #c8a45a only for the Enterprise feature checkmarks. Typography: Fraunces (serif, 'display') for the H1, plan names, section H2s and the logo wordmark, weights 400-700 with a true italic for the colored accent word; Inter (sans, weights 400/450/500/600/700) for all body, nav, features, buttons, and prices. Apply tabular + lining numerals on price numbers. Surfaces are rounded 2xl (cards) and full pill radius (buttons, badges, toggle). The popular plan card gets a 2px near-black border and a soft long drop-shadow (0 20px 50px -22px rgba(16,20,24,.45)); all other cards use 1px beige borders and no shadow. Generous whitespace, antialiased rendering, smooth scroll."}, "layout_and_structure": {"description": "A frameless, fully responsive web page (no browser chrome), max-width 7xl content column centered with px-6 gutters. Top is a sticky translucent nav; then a centered hero; then the pricing block built as a 12-column split (8 cols of self-serve cards beside a 4-col dark Enterprise panel) with a centered billing toggle above it; then a two-column FAQ section on a white band; then a minimal footer. Cards reflow responsively: the self-serve pair is 2-up on >=sm and stacks to 1; the 12-col split goes side-by-side on >=lg and stacks the Enterprise panel below on smaller screens. Overall the pricing grid behaves like a 3->2->1 column reflow as the viewport narrows, with the sticky nav persisting.", "prompts": [{"part": "Sticky nav", "prompt": "A sticky top header (z-50) with a translucent paper background (bg-paper/85) and backdrop-blur plus a hairline bottom border. Inside a centered max-w-7xl row, h-16: left cluster has a logo (a rounded-lg near-black square holding a white sparkle icon + a Fraunces serif wordmark) followed by left-aligned nav links (Library and Solutions with caret-down, Docs, Pricing) in ~14px Inter, muted ink-500 that darken on hover, with the current 'Pricing' link in solid ink. Right side: a 'Log in' text link (hidden on small screens) and a pill 'Start free' button in near-black with paper text."}, {"part": "Hero / headline", "prompt": "Centered hero on the cream background, generous top padding (pt-16 to pt-24). A small pill badge with a tiny blue status dot reads '12,000+ vetted design prompts'. Below, a large Fraunces serif H1 (~44px mobile to ~58px desktop, tight leading 1.05) reading 'Pricing that scales with your craft' where the trailing phrase is set in italic brand-600 blue. A muted single-paragraph subhead (~16-17px, max-w-xl) explains the two paths: start solo self-serve, or bring the whole org onto a tailored Enterprise rollout."}, {"part": "Billing toggle", "prompt": "Centered above the pricing grid: a 'Monthly' label, a pill toggle switch (h-7 w-12) with a sliding white knob that animates on a cubic-bezier ease, and an 'Annual' label accompanied by a small brand-50 'Save 20%' chip in brand-600. Active period label is solid ink; inactive is muted. The toggle is interactive."}, {"part": "Pricing layout (two-path 12-col split)", "prompt": "The core pricing block is a 12-column grid (1-col stacked on mobile). LEFT PATH spans 8 cols and is the self-serve lane: a small uppercase tracked label 'Self-serve' with a user-circle icon, then a 2-up card grid (stacks to 1 on mobile). Card 1 'Starter': Fraunces plan name, a one-line description, a big price ('$9' annual / '$12' monthly) with a '/mo' suffix and a 'billed annually/monthly' note, a 4-item feature list with brand-500 check icons (200

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Editorial Cream + Ink Two-Path SaaS Pricing

- **Source:** `sergiomonteiro-atlas/design-prompts` (`editorial-cream-ink-two-path-saas-pricing-3dee65`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A warm editorial SaaS pricing page on a cream canvas: a serif headline with an electric-blue italic accent, two self-serve plan cards (one highlighted) beside a dark near-black Enterprise contact-sales panel with gold accents, plus a monthly/annual toggle.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f6f4ef`, `#ffffff`, `#e7e3da`, `#101418`, `#1b2127`, `#2a323b`, `#5a6671`, `#7c8893`, `#eef3ff`, `#dbe5ff`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Editorial Cream + Ink Two-Path SaaS Pricing

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`editorial-cream-ink-two-path-saas-pricing-3dee65`](../../prompts/editorial-cream-ink-two-path-saas-pricing-3dee65/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm editorial-meets-dev-tool aesthetic: an off-white cream canvas, a tall serif display headline mixed with a clean grotesque body, an electric cobalt-blue accent for actions/highlights, near-black 'ink' surfaces for the premium Enterprise panel, and a muted gold reserved exclusively for Enterprise feature checks. Soft 2xl-rounded white cards on the cream, hairline beige borders, and a single deep drop-shadow on the popular plan to lift it off the page.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f6f4ef`
- `#ffffff`
- `#e7e3da`
- `#101418`
- `#1b2127`
- `#2a323b`
- `#5a6671`
- `#7c8893`
- `#eef3ff`
- `#dbe5ff`
- `#3858f6`
- `#2c46d6`
- `#2438ad`
- `#c8a45a`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a warm cream/paper background (#f6f4ef) with pure-white cards (#ffffff) and hairline borders in a beige line color (#e7e3da). Text uses an 'ink' ramp: near-black #101418 for headings, #1b2127 for the dark Enterprise panel, body text #2a323b, muted text #5a6671, and faint labels #7c8893. The primary brand accent is electric cobalt blue with a ramp: #eef3ff (tint), #dbe5ff, #3858f6 (base), #2c46d6 (hover), #2438ad; use brand-50 chips, brand-500 fills/checks, brand-600 for the italic accent and links. Reserve a muted gold #c8a45a only for the Enterprise feature checkmarks. Typography: Fraunces (serif, 'display') for the H1, plan names, section H2s and the logo wordmark, weights 400-700 with a true italic for the colored accent word; Inter (sans, weights 400/450/500/600/700) for all body, nav, features, buttons, and prices. Apply tabular + lining numerals on price numbers. Surfaces are r …

## 5. Layout

A frameless, fully responsive web page (no brows
