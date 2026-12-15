# Typography Scale & Tracking Craft Rules (`craft-typography`)

> Multiplicative type scales, ALL CAPS >=0.06em tracking, display negative tracking, 65ch line measure, and CJK leading overrides.

## Metadata
- **ID:** `craft-typography`
- **Slug:** `craft-typography`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, components)
- **Category:** Text Animations
- **Source:** `open-design/craft/typography.md` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/typography.md)
- **License:** Apache-2.0 (adapted from MIT refero_skill)
- **Commercial Use:** `attribution-required`
- **Frameworks:** css, tailwind, html, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** Apache-2.0 OpenDesign craft rulebook; originally adapted from MIT referodesign/refero_skill (© Refero Design). Attribution preserved.

## Description
Universal typography craft rulebook adapted from Apache-2.0 OpenDesign craft/typography.md (adapted from MIT refero_skill). Codifies letter-spacing by size/case, three-weight discipline, system fallback chains, and Latin vs CJK leading rules.

## Installation & Integration
```bash
# Reference typography rulebook
```
**Imports:** `// Guidance rulebook adapted with Apache-2.0 & MIT Refero Design attribution.`
**Configuration:** Apply on top of active DesignSystemEntry font stacks.

### Usage Example
```tsx
// Enforce ALL CAPS >=0.06em tracking, negative tracking on >=32px Latin display, and max 65ch prose width.
```

### Requirements
- Preserve OpenDesign (Apache-2.0) and refero_skill (MIT © Refero Design) attribution

## AI Implementation Prompt
```text
Apply OpenDesign Typography Craft Rules (Apache-2.0 / MIT Refero Design): max 2 typefaces, 3 weights (Read 400, Emphasize 500-550, Announce 600), multiplicative 1.2/1.25 scale, 65ch body line-length limit, ALL CAPS tracking 0.06em-0.1em, Latin display (>=32px) negative tracking -0.01em to -0.03em with 1.0-1.2 leading (1.3-1.4 leading and 0 tracking for CJK).
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Typography Craft Rules

> **Attribution:** Adapted from `sergiomonteiro-atlas/open-design` (`craft/typography.md`, Apache-2.0), originally distilled from MIT [`referodesign/refero_skill`](https://github.com/referodesign/refero_skill) (© Refero Design).

## Essential Rules
- **ALL CAPS:** Mandatory `letter-spacing: 0.06em` to `0.1em`.
- **Display (>=32px Latin):** Negative tracking (`-0.01em` to `-0.03em`), leading `1.0–1.2`.
- **Body:** `15–18px`, leading `1.5–1.6`, `max-width: 65ch`, never `text-align: justify`.
