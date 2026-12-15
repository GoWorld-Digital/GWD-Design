# Anti-AI-Slop Craft Rules (`craft-anti-ai-slop`)

> Actionable P0/P1/P2 design lint criteria eliminating default LLM tells, indigo accents, emoji icons, and fabricated metrics.

## Metadata
- **ID:** `craft-anti-ai-slop`
- **Slug:** `craft-anti-ai-slop`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, components)
- **Category:** UI Components
- **Source:** `open-design/craft/anti-ai-slop.md` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/anti-ai-slop.md)
- **License:** Apache-2.0 (adapted from MIT refero_skill)
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** Apache-2.0 OpenDesign craft rulebook; originally adapted from MIT referodesign/refero_skill (© Refero Design). Attribution preserved.

## Description
Universal UI craft rulebook adapted from Apache-2.0 OpenDesign craft/anti-ai-slop.md (originally adapted from MIT-licensed referodesign/refero_skill, © Refero Design). Defines seven P0 blocking tells plus P1/P2 craft checks to preserve human authorship and visual distinctiveness.

## Installation & Integration
```bash
# Reference craft guide — apply rules inside system prompts and review checklists
```
**Imports:** `// Guidance rulebook adapted with Apache-2.0 & MIT Refero Design attribution.`
**Configuration:** Pair with gwd-core-dark or active DesignSystemEntry tokens.

### Usage Example
```tsx
// Enforce P0 checks before promoting components to APPROVED or PRODUCTION_READY.
```

### Requirements
- Preserve attribution to OpenDesign (Apache-2.0) and refero_skill (MIT © Refero Design)

## AI Implementation Prompt
```text
Apply OpenDesign Anti-AI-Slop P0/P1 rules (Apache-2.0 / MIT Refero Design): forbid default Tailwind indigo (#6366f1), decorative purple-to-blue hero gradients, emojis as UI icons, rounded cards with colored left borders, invented metrics ('10x faster', '99.9% uptime'), and lorem ipsum. Aim for ~80% proven ergonomics + ~20% distinctive intentional typographic or micro-interactive craft.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Anti-AI-Slop Craft Rules

> **Attribution:** Adapted from `sergiomonteiro-atlas/open-design` (`craft/anti-ai-slop.md`, Apache-2.0), which adapted MIT-licensed [`referodesign/refero_skill`](https://github.com/referodesign/refero_skill) (© Refero Design).

## P0 Blocking Tells
1. Default Tailwind indigo (`#6366f1`, `#4f46e5`, `#8b5cf6`) used as arbitrary accent.
2. Two-stop purple/blue/cyan decorative hero gradients.
3. Emoji characters used inside headings, buttons, or icon slots instead of clean 1.6px monoline SVGs.
4. Hardcoded sans-serif when design system binds serif display typography.
5. Rounded cards with thick colored left-border bars.
6. Fabricated metrics (`10x faster`, `99.9% uptime`).
7. Placeholder filler copy (`lorem ipsum`, `feature one`).
