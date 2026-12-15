# Accessibility Baseline Craft Rules (`craft-accessibility-baseline`)

> WCAG 2.2 AA floor, contrast thresholds, 24x24px AA / 44x44px AAA target sizing, focus visibility, and semantic landmark rules.

## Metadata
- **ID:** `craft-accessibility-baseline`
- **Slug:** `craft-accessibility-baseline`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, components)
- **Category:** UI Components
- **Source:** `open-design/craft/accessibility-baseline.md` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/accessibility-baseline.md)
- **License:** Apache-2.0
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, react, vue, solid
- **Live Preview:** No (`reference-media`)
- **License Notes:** Apache-2.0 OpenDesign craft rulebook. Attribution preserved.

## Description
Universal accessibility engineering baseline adapted from Apache-2.0 OpenDesign craft/accessibility-baseline.md. Establishes WCAG 2.2 AA as the practical working target alongside EU EAA (EN 301 549), ADA Title II, and ARIA Authoring Practices Guide decision order.

## Installation & Integration
```bash
# Reference craft guide — enforce across all interactive GWD components
```
**Imports:** `// Guidance rulebook adapted with OpenDesign Apache-2.0 attribution.`
**Configuration:** Pair with docs/QUALITY.md WCAG 2.2 AA hard gates.

### Usage Example
```tsx
// Native HTML semantics first (<button>, <a href>, <header>, <main>, <nav>); ARIA APG only when native elements cannot fit.
```

### Requirements
- Preserve OpenDesign (Apache-2.0) attribution

## AI Implementation Prompt
```text
Apply OpenDesign Accessibility Baseline (Apache-2.0): target WCAG 2.2 AA (>=4.5:1 normal text, >=3:1 large text >=18pt/24px or 14pt bold, >=3:1 UI borders/focus rings). Enforce >=24x24 CSS px minimum touch targets (44x44px recommended), :focus-visible rings (never outline:none without replacement), semantic landmarks, native <button>/<a href> controls before ARIA, and aria-describedby form errors.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Accessibility Baseline Craft Rules

> **Attribution:** Adapted from `sergiomonteiro-atlas/open-design` (`craft/accessibility-baseline.md`, Apache-2.0, Copyright 2026 Open Design contributors).

## Core Gates
- **Contrast:** `4.5:1` body text, `3:1` large text (`>=18pt`/24px regular or `14pt`/18.5px bold), `3:1` UI components and `:focus-visible` outlines.
- **Target Size:** `24x24 CSS px` AA minimum (WCAG 2.5.8), `44x44 CSS px` AAA craft goal.
- **Keyboard & ARIA:** Native HTML elements first (`<button>`, `<a href>`), meaningful tab order without `tabindex > 0`, and `<label>` + `aria-describedby` + `role="alert"` for form validation.
