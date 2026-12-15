# GWD Gradient Motion (`gwd-gradient-motion`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital atmospheric dark-first backdrop rendering soft composited light fields on Canvas 2D with optional film grain and pointer light drift.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdGradientMotion.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `palette` | `select` | `"obsidian-ice"` | Curated dark-first chromatic theme. |
| `speed` | `range` | `0.7` | Orb drift velocity. |
| `softness` | `range` | `68` | Radial falloff softness. |
| `grain` | `range` | `0.08` | Subtle dithered grain overlay intensity. |
| `cursorDrift` | `boolean` | `true` | Shifts primary light orbs gently with pointer coordinates. |
| `showOverlayLabel` | `boolean` | `true` | Displays editorial overlay typography inside stage. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
