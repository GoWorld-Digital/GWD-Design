# GWD Particle Field (`gwd-particle-field`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital Canvas 2D particle swarm combining smooth trigonometric curl-style steering with constellation linking and configurable cursor physics.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdParticleField.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `particleCount` | `range` | `85` | Active particle count. |
| `speed` | `range` | `1` | Particle drift velocity multiplier. |
| `particleSize` | `range` | `2.2` | Base particle dot radius in pixels. |
| `linkOpacity` | `range` | `0.25` | Maximum opacity of short-range particle links. |
| `pointerMode` | `select` | `"repel"` | Interaction field applied around pointer. |
| `color` | `color` | `"#93c5fd"` | Fill and link color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
