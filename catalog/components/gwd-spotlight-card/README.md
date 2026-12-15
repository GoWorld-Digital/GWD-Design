# GWD Spotlight Card (`gwd-spotlight-card`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Cards`

Original GoWorld.Digital surface card tracking pointer coordinates to cast a restrained radial spotlight gradient across dark borders and content.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdSpotlightCard.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `badge` | `text` | `"GWD VERIFIED MODULE"` | Top status pill text. |
| `title` | `text` | `"Cursor-Tracked Surface Illumination"` | Main card heading. |
| `description` | `text` | `"Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates."` | Supporting copy inside card. |
| `spotlightColor` | `color` | `"#93c5fd"` | Radial glow hue. |
| `spotlightRadius` | `range` | `220` | Glow falloff size in pixels. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
