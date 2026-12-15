# Craft Rulebook — Editorial typography hierarchy craft rules (`craft-typography-hierarchy-editorial`)

> Apache-2.0 UI engineering craft standard (typography-hierarchy-editorial) adapted from OpenDesign / Refero.

## Metadata
- **ID:** `craft-typography-hierarchy-editorial`
- **Slug:** `craft-typography-hierarchy-editorial`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, design-systems)
- **Category:** Craft Rules
- **Source:** `open-design` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/typography-hierarchy-editorial.md)
- **License:** Apache-2.0 (adapted from MIT refero_skill)
- **Commercial Use:** `attribution-required`
- **Frameworks:** react, html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Adapted under Apache-2.0 from sergiomonteiro-atlas/open-design; Refero & OpenDesign notices preserved.

## Description
Brand-agnostic UI engineering craft rulebook (craft/typography-hierarchy-editorial.md) adapted under Apache-2.0 from sergiomonteiro-atlas/open-design.

## Installation & Integration
```bash
# Consult craft rulebook in catalog/external-index/open-design-craft.json (craft/typography-hierarchy-editorial.md)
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
Apply the Editorial typography hierarchy craft rules craft rulebook (craft/typography-hierarchy-editorial.md):

# Editorial typography hierarchy craft rules Extends `typography.md` + `typography-hierarchy.md`. Defines hierarchy behavior for editorial surfaces: long-form articles, magazine layouts, digital guides, editorial landing pages, and blog posts. > Opt in via `od.craft.requires: [typography, typography-hierarchy, typography-hierarchy-editorial]`. --- ## What "editorial" means here Editorial hierarchy means the pacing is authored the way a print art director paces a spread: entry point, tension, rest, disruption, resolution. The reader is moved through content rather than given a uniform reading surface. SaaS hierarchy is additive — elements stack and each gets its turn. Editorial hierarchy is compositional — elements are weighted against each other and some are deliberately suppressed so others can breathe. --- ## Editorial hierarchy principles ### 1. Dramatic scale jumps Editorial type scales are not gradual. The gap between display and body is large — often 3–5× — because the display element is not just a heading, it is a visual event. | Level | Typical range | Notes | |---|---|---| | Display / lede | 56–96 px | (editorial override) May intentionally exceed the default `typography.md` display range | | Deck / standfirst | 18–24 px | Large jump down — intentional | | Body | 16–18 px | Close to deck is fine; they're in the same reading register | | Pull quote | 28–40 px | Disrupts body rhythm; treated as a visual break, not a heading | | Caption / label | 11–13 px | Mi
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Editorial typography hierarchy craft rules

Extends `typography.md` + `typography-hierarchy.md`. Defines hierarchy
behavior for editorial surfaces: long-form articles, magazine layouts,
digital guides, editorial landing pages, and blog posts.

> Opt in via `od.craft.requires: [typography, typography-hierarchy, typography-hierarchy-editorial]`.

---

## What "editorial" means here

Editorial hierarchy means the pacing is authored the way a print art director
paces a spread: entry point, tension, rest, disruption, resolution. The reader
is moved through content rather than given a uniform reading surface. SaaS
hierarchy is additive — elements stack and each gets its turn. Editorial
hierarchy is compositional — elements are weighted against each other and
some are deliberately suppressed so others can breathe.

---

## Editorial hierarchy principles

### 1. Dramatic scale jumps

Editorial type scales are not gradual. The gap between display and body
is large — often 3–5× — because the display element is not just a heading,
it is a visual event.

| Level | Typical range | Notes |
|---|---|---|
| Display / lede | 56–96 px | (editorial override) May intentionally exceed the default `typography.md` display range |
| Deck / standfirst | 18–24 px | Large jump down — intentional |
| Body | 16–18 px | Close to deck is fine; they're in the same reading register |
| Pull quote | 28–40 px | Disrupts body rhythm; treated as a visual break, not a heading |
| Caption / label | 11–13 px | Minimal — never competes with body |

The gap between display and deck is the editorial signature. A small step
here reads as SaaS, not editorial.

### 2. Whitespace carries hierarchy

Editorial hierarchy is not announced by a heavy heading. It is created by
the space that surrounds an element. An article title in a moderate weight
surrounded by generous whitespace outranks a bold heading crammed against
its content.

Rules:
- Above-the-fold display element: minimum 2× the line-height in space above
  and below before body begins.
- Pull quotes: full column margin on both sides, or break the grid entirely.
- Section breaks: use space as the default hierarchy signal. Separators (rules, dingbats,
  folios, chapter marks) are allowed only when they reinforce publication identity or
  distinguish unrelated content. For RTL layouts, mirror or adapt separators using
  logical directions (inline-start, inline-end) rather than physical (left, right).
- Caption clusters: tighter internal spacing, larger gap from the body above.

### 3. Restrained bold

Editorial systems use weight sparingly. The display element is often set in
a light or regular weight — hierarchy is carried by scale and space, not mass.

Bold in editorial context means: this word/phrase matters beyond the sentence.
It is not used for section labels, UI chrome, or navigation. One to two bold
phrases per 400 words of body copy is a working upper bound.

If everything important is bold, nothing is.

### 4. Display tracking

Negative tracking at large sizes is mandatory for Latin display. At editorial display sizes
(56 px+), tracking should be `-0.02em` to `-0.05em` (editorial override;
see `typography.md` §letter-spacing for the default range). Light display
weights may go tighter within this range.

**Script-aware exception:** For Arabic, Persian, and Urdu (cursive-joining scripts),
keep tracking at `0` — negative letter-spacing breaks cursive joining (see `rtl-and-bidi`).
Hebrew uses logical spacing rules but is not cursive-joining; consult `rtl-and-bidi`
for right-to-left baseline adjustments. Hierarchy in these scripts is carried by size,
weight, and whitespace, not tracking.

---

### 5. Pull quotes as rhythm disruption

A pull quote is not a blockquote. It is a visual interrupt.

| Property | Behavior |
|---|---|
| Scale | 28–40 px — above body, below display |
| Weight | Regular or light — never bold |
| Tracking | Slightly negative (`-0.01em`) or zero |
| Alignment | Break from body column — full width, or offset inline-start/inline-end |
| Spacing | Large above and below — equal to or greater than a section break |
| Color | May use `var(--accent)` as the only accent use on the page |

Pull quotes placed at regular intervals destroy their effect. One per
long-form article is usually correct. Two is a maximum.

### 6. Body measure and reading rhythm

Long-form body copy: 60–70 ch line length. Tighter than the `typography.md`
max because editorial reading is sustained, not scanning.

Line height: `1.6`–`1.7` for serif body. Slightly more generous than the
universal rule because editorial bodies are set at a reading size, not a UI
size.

Do not justify. Use `text-align: start` with a ragged inline-end edge — the
natural setting for editorial body copy on screen.

### 7. Asymmetrical rhythm

Uniform section spacing reads as a template. Editorial pacing alternates
between compression and expansion:

- Dense section → spacious section → medium section.
- A tightly spaced image ca
