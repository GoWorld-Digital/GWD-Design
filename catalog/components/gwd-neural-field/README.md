# GWD Neural Field (`gwd-neural-field`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital Canvas 2D synaptic network visualization featuring deterministic phyllotaxis seeding, distance-threshold edges, traveling signal pulses, and interactive click-triggered synapse cascades.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdNeuralField.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `nodeCount` | `range` | `48` | Number of synaptic nodes seeded across the canvas. |
| `linkDistance` | `range` | `135` | Maximum distance in pixels to draw synaptic edges. |
| `speed` | `range` | `0.8` | Velocity multiplier for node movement. |
| `pulseRate` | `range` | `0.45` | Spontaneous signal firing probability. |
| `color` | `color` | `"#34d399"` | Color of nodes and edge connections. |
| `pointerAttract` | `boolean` | `true` | Gently steers nearby nodes toward the cursor. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
