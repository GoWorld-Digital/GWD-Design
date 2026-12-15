# Color Layering & Accent Discipline Rules (`craft-color`)

> 4-layer palette discipline (70-90% neutrals, single accent <=2 screen focal anchors), off-black/off-white dark rules, and semantic naming.

## Metadata
- **ID:** `craft-color`
- **Slug:** `craft-color`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, design-systems)
- **Category:** UI Components
- **Source:** `open-design/craft/color.md` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/color.md)
- **License:** Apache-2.0 (adapted from MIT refero_skill)
- **Commercial Use:** `attribution-required`
- **Frameworks:** css, tailwind, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** Apache-2.0 OpenDesign craft rulebook; originally adapted from MIT referodesign/refero_skill (© Refero Design). Attribution preserved.

## Description
Universal color application rulebook adapted from Apache-2.0 OpenDesign craft/color.md (adapted from MIT refero_skill). Prevents accent overuse, pure #000/#fff eye strain, and arbitrary hue-named CSS variables.

## Installation & Integration
```bash
# Reference color craft rulebook
```
**Imports:** `// Guidance rulebook adapted with Apache-2.0 & MIT Refero Design attribution.`
**Configuration:** Apply to CSS token contracts (--bg, --surface, --fg, --muted, --border, --accent).

### Usage Example
```tsx
// Keep neutrals at 70-90% pixels and cap --accent at <=2 visible uses per viewport.
```

### Requirements
- Preserve OpenDesign (Apache-2.0) and refero_skill (MIT © Refero Design) attribution

## AI Implementation Prompt
```text
Apply OpenDesign Color Craft Rules (Apache-2.0 / MIT Refero Design): allocate 70-90% neutral surfaces, 5-10% single accent (max 2 visible uses per screen), 0-5% semantic (--success/--warn/--danger), <1% effect glows. Avoid pure #000/#fff; use off-black (#090a0d-#0f0f0f) and semi-transparent white hairlines on dark stages. Name tokens by purpose, not hue.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Color Craft Rules

> **Attribution:** Adapted from `sergiomonteiro-atlas/open-design` (`craft/color.md`, Apache-2.0), originally adapted from MIT [`referodesign/refero_skill`](https://github.com/referodesign/refero_skill) (© Refero Design).

## Palette Discipline
- **Neutrals:** 70–90% (`--bg`, `--surface`, `--fg`, `--muted`, `--border`).
- **Accent:** 5–10% (`<=2` visible focal uses per viewport).
- **Dark Mode:** Off-black canvas + off-white ink + subtle `rgba(255,255,255,0.08)` hairlines.
