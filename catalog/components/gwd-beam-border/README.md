# GWD Beam Border (`gwd-beam-border`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Visual Effects`

Original GoWorld.Digital architectural border frame projecting a continuous conic light highlight around dark surface cards using requestAnimationFrame.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdBeamBorder.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `text` | `"Continuous Surface Telemetry"` | Card headline inside the beam border. |
| `beamColor` | `color` | `"#93c5fd"` | Primary perimeter highlight color. |
| `durationSec` | `range` | `4` | Seconds per full 360-degree orbit. |
| `borderWidth` | `range` | `2` | Stroke thickness around container. |
| `glow` | `boolean` | `true` | Adds subtle ambient box-shadow bloom. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
