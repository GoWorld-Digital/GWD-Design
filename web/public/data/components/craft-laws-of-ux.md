# Craft Rulebook — Laws of UX craft rules (`craft-laws-of-ux`)

> Apache-2.0 UI engineering craft standard (laws-of-ux) adapted from OpenDesign / Refero.

## Metadata
- **ID:** `craft-laws-of-ux`
- **Slug:** `craft-laws-of-ux`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, design-systems)
- **Category:** Craft Rules
- **Source:** `open-design` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/laws-of-ux.md)
- **License:** Apache-2.0 (adapted from MIT refero_skill)
- **Commercial Use:** `attribution-required`
- **Frameworks:** react, html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Adapted under Apache-2.0 from sergiomonteiro-atlas/open-design; Refero & OpenDesign notices preserved.

## Description
Brand-agnostic UI engineering craft rulebook (craft/laws-of-ux.md) adapted under Apache-2.0 from sergiomonteiro-atlas/open-design.

## Installation & Integration
```bash
# Consult craft rulebook in catalog/external-index/open-design-craft.json (craft/laws-of-ux.md)
```
**Imports:** `// Governance & prompt rulebook (no runtime package)`
**Configuration:** Apply rules during component design, state coverage, and WCAG audits.

### Usage Example
```tsx
// Inject aiPrompt into coding agent system or task instructions.
```

### Requirements
- Retain Apache-2.0 / Refero MIT attribution

## AI Implementation Prompt
```text
Apply the Laws of UX craft rules craft rulebook (craft/laws-of-ux.md):

# Laws of UX craft rules Universal cognitive, perceptual, and behavioral heuristics that decide what a UI composes — how many pricing tiers fit on a screen, where a primary action anchors in scanning order, when a progress indicator earns its place, why a settings list needs grouping. The active `DESIGN.md` decides brand visual language; the existing craft files decide rendering rules (color, typography, motion, states, ARIA, RTL, forms); this file decides composition rules grounded in named research. > Distilled from primary sources: Hick (1952) + Hyman (1953), Miller > (1956) for chunking / `7±2` channel capacity, Cowan (2001) for the > modern ~4 working-memory bound, Fitts (1954), Wertheimer (1923) for > proximity / similarity / Prägnanz, Palmer (1992) for Common Region, > Palmer & Rock (1994) for Uniform Connectedness, Kahneman / > Fredrickson / Schreiber / Redelmeier (1993) for Peak-End, Zeigarnik > (1927), Csíkszentmihályi (1975), Hull (1932), von Restorff (1933), > Broadbent (1958), Sweller (1988), Postel (RFC 760, 1980), Carroll & > Rosson (1987), Tversky & Kahneman (1974) for Anchoring, Kurosu & > Kashimura (1995), Iyengar & Lepper (2000), Toffler (1970), Pareto > (c.1906) / Juran (*Quality Control Handbook*, 1951), Ebbinghaus > (1885), Ockham (14th c.), Tesler at Apple (1980s), Nielsen (2000), > Norman *POET* (1988), Parkinson (1955). ## Prior art and scope Existing public catalogs of UX heuristics (Yablonski's lawsofux.com, NN/g's 10 usability heuristics, Mater
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Laws of UX craft rules

Universal cognitive, perceptual, and behavioral heuristics that decide
what a UI composes — how many pricing tiers fit on a screen, where a
primary action anchors in scanning order, when a progress indicator
earns its place, why a settings list needs grouping. The active
`DESIGN.md` decides brand visual language; the existing craft files
decide rendering rules (color, typography, motion, states, ARIA, RTL,
forms); this file decides composition rules grounded in named research.

> Distilled from primary sources: Hick (1952) + Hyman (1953), Miller
> (1956) for chunking / `7±2` channel capacity, Cowan (2001) for the
> modern ~4 working-memory bound, Fitts (1954), Wertheimer (1923) for
> proximity / similarity / Prägnanz, Palmer (1992) for Common Region,
> Palmer & Rock (1994) for Uniform Connectedness, Kahneman /
> Fredrickson / Schreiber / Redelmeier (1993) for Peak-End, Zeigarnik
> (1927), Csíkszentmihályi (1975), Hull (1932), von Restorff (1933),
> Broadbent (1958), Sweller (1988), Postel (RFC 760, 1980), Carroll &
> Rosson (1987), Tversky & Kahneman (1974) for Anchoring, Kurosu &
> Kashimura (1995), Iyengar & Lepper (2000), Toffler (1970), Pareto
> (c.1906) / Juran (*Quality Control Handbook*, 1951), Ebbinghaus
> (1885), Ockham (14th c.), Tesler at Apple (1980s), Nielsen (2000),
> Norman *POET* (1988), Parkinson (1955).

## Prior art and scope

Existing public catalogs of UX heuristics (Yablonski's lawsofux.com,
NN/g's 10 usability heuristics, Material 3 motion + interaction
guidance, Apple HIG, Baymard Institute checkout research) inventory the
laws but rarely tie each one to a concrete code-gen directive. This
file does the translation: every entry ends with one actionable move
for an HTML / Tailwind / React-emitting agent. Sibling craft files
(`accessibility-baseline.md`, `state-coverage.md`, `typography.md`,
`anti-ai-slop.md`, `color.md`, `animation-discipline.md`,
`form-validation.md`) own the auto-checked rules; this file names the
underlying law and surfaces the folklore. Out of scope: Weber-Fechner
psychophysics and Signal Detection Theory — both apply to UI but the
prompt-emission directives are too narrow to earn a slot here. Add
later if a skill needs them.

The rules below are guidance, not auto-checked. Reviewers and the agent
apply them; the linter does not. Where a law has a sibling rule already
auto-checked elsewhere — touch-target floor in
`accessibility-baseline.md`, the 300 ms / 2 s / 10 s / 30 s / 60 s
loading thresholds in `state-coverage.md`, ALL CAPS letter-spacing in
`typography.md`, the indigo / gradient / emoji-icon list in
`anti-ai-slop.md` — the entry below cross-references rather than
duplicates.

## Perception and visual grouping

Five Gestalt laws plus three attention-and-recognition laws govern how
the eye groups elements before the brain reads them.

- **Law of Proximity** (Wertheimer, 1923). Objects near each other read
  as a group. Cheapest grouping signal — cheaper than borders or shared
  color. Apply variable vertical rhythm: 8–12 px within a group,
  32–48 px between groups. Uniform spacing reads as nothing being
  grouped.
- **Law of Similarity** (Wertheimer, 1923). Visually similar elements
  read as a group. Equivalent affordances must share treatment — every
  list row identical class set, every secondary button identical, every
  destructive action identical. Visible deviation is reserved for the
  one item meant to draw attention (the recommended pricing tier, the
  selected nav item).
- **Law of Common Region** (Palmer, 1992). A shared bounded area binds
  enclosed elements. Use enclosure when proximity is not enough — and
  reserve it. Concrete numbers: padding ≥16 px inside the region,
  distinct surface (border + tinted background, or card chrome at
  ≥1 px hairline). A page where every section is bordered destroys the
  signal.
- **Law of Prägnanz / Good Figure** (Wertheimer, 1923). The eye
  resolves complex layouts into the simplest underlying form. Designs
  that align with a clear underlying grid (12-column, F-pattern,
  4-quadrant) feel inevitable; ornate breaks that add nothing semantic
  feel arbitrary.
- **Law of Uniform Connectedness** (Palmer & Rock, 1994). The
  strongest grouping signal in the Gestalt hierarchy: connected lines,
  shared toolbars, or bracketing containers tie items together more
  strongly than proximity or similarity. Use for wizard steps,
  comparison sets, and explicit navigation flows.
- **Selective Attention** (Broadbent, *Perception and Communication*,
  1958). Cognitive bandwidth is finite. Users filter aggressively and
  ignore anything that looks irrelevant to their goal — banner blindness
  comes from this. Reserve the strongest visual contrast for the single
  goal-relevant action; let supporting content recede in weight.
- **Von Restorff Effect** (von Restorff, 1933). The item that differs
  from a uniform field is the one most likely to be remembered. Make
  the recommended pricing tier, t
