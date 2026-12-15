# GWD Segmented Tabs (`gwd-segmented-tabs`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Navigation`

Original GoWorld.Digital segmented tab bar supporting pill and underline modes, ArrowLeft/ArrowRight keyboard switching, and dynamic ResizeObserver measurement.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdSegmentedTabs.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `accentColor` | `color` | `"#dce6fe"` | Selected tab text and underline accent. |
| `variant` | `select` | `"pill"` | Visual indicator geometry. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
