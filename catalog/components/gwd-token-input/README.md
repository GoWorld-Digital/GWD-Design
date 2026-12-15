# GWD Token Input (`gwd-token-input`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Forms`

Original GoWorld.Digital form tag editor supporting sanitized slug tokens, duplicate protection, capacity limits, keyboard removal, and one-click capability suggestions.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdTokenInput.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `"Component Capability Tags"` | Accessible label above input. |
| `placeholder` | `text` | `"Add tag and press Enter..."` | Placeholder inside text field. |
| `maxTags` | `range` | `8` | Maximum tag capacity. |
| `accentColor` | `color` | `"#93c5fd"` | Monospace chip text color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
