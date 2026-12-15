# GWD Floating Dock (`gwd-floating-dock`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Navigation`

Original GoWorld.Digital compact navigation dock providing smooth focus and hover scale amplification across studio destinations while collapsing scale transforms under reducedMotion.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdFloatingDock.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `magnification` | `range` | `1.38` | Peak scale factor for hovered icon. |
| `accentColor` | `color` | `"#93c5fd"` | Active icon border and dot color. |
| `showLabels` | `boolean` | `true` | Shows floating destination labels on hover/focus. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
