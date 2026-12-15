# GWD Interactive Grid (`gwd-interactive-grid`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital precision coordinate grid canvas featuring pointer radial illumination, propagating click shockwaves, and live coordinate cell readout.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdInteractiveGrid.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `spacing` | `range` | `32` | Distance between grid vertices. |
| `dotRadius` | `range` | `1.6` | Base radius of each grid vertex. |
| `spotlightRadius` | `range` | `190` | Pointer illumination falloff distance. |
| `showLines` | `boolean` | `true` | Draws subtle architectural crosslines. |
| `showHud` | `boolean` | `true` | Shows live X/Y pixel and cell index HUD. |
| `accentColor` | `color` | `"#93c5fd"` | Illuminated vertex tint. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
