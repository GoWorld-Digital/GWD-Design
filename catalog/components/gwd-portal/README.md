# GWD Portal (`gwd-portal`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Visual Effects`

Original GoWorld.Digital geometric tunnel stage projecting concentric circular, hexagonal, or octagonal depth rings with interactive pointer parallax and an accessible Enter/Exit Portal Dive trigger.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdPortal.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `ringCount` | `range` | `16` | Number of depth layers rendered simultaneously. |
| `rotationSpeed` | `range` | `0.9` | Base angular velocity of depth layers. |
| `glowIntensity` | `range` | `0.7` | Opacity of radial core illumination. |
| `geometry` | `select` | `"rings"` | Ring silhouette profile. |
| `color` | `color` | `"#dce6fe"` | Primary ring stroke color. |
| `accentColor` | `color` | `"#34d399"` | Radial core and highlight ring color. |
| `diving` | `boolean` | `false` | Engages accelerated dive traversal. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
