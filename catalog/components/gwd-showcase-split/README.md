# GWD Showcase Split (`gwd-showcase-split`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Product showcases`

Responsive GoWorld.Digital two-column showcase pairing interactive workflow steps with a synchronized code/specification preview panel.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdShowcaseSplit.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `accentColor` | `color` | `"#dce6fe"` | Active step border and phase indicator color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
