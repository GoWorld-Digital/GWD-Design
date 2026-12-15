# GWD Metric Tile (`gwd-metric-tile`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Cards`

Original GoWorld.Digital analytical metric card rendering smooth eased value count-up, window selectors (24h/7d/30d), and crisp inline SVG sparklines.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdMetricTile.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `"LIGHTHOUSE PERFORMANCE"` | Uppercase metric heading. |
| `targetValue` | `range` | `98` | Numeric KPI target. |
| `unit` | `text` | `"/100"` | Suffix rendered beside metric value. |
| `delta` | `text` | `"+4.2%"` | Trend delta string. |
| `accentColor` | `color` | `"#34d399"` | Sparkline and active window tint. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
