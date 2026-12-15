# GWD ASCII Stream (`gwd-ascii-stream`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital Canvas 2D ASCII glyph field driven by layered harmonic waves, adjustable character presets, pointer ripple turbulence, and ResizeObserver DPR calibration.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdAsciiStream.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `charset` | `select` | `"telemetry"` | Glyph ramp mapped from low to peak wave energy. |
| `speed` | `range` | `1` | Time multiplier for harmonic wave drift. |
| `density` | `range` | `14` | Pixel grid pitch per glyph cell. |
| `color` | `color` | `"#93c5fd"` | Foreground ink color for rendered glyphs. |
| `turbulence` | `range` | `0.85` | Spatial wave frequency multiplier. |
| `interactive` | `boolean` | `true` | Injects cursor ripple bloom within 150px radius. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
