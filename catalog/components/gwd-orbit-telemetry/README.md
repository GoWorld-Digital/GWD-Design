# GWD Orbit Telemetry (`gwd-orbit-telemetry`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `3D and Canvas`

Original GoWorld.Digital lightweight 3D orbital projection engine rendered directly onto Canvas 2D with pointer drag yaw/pitch controls and orbiting telemetry nodes — zero Three.js dependency.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdOrbitTelemetry.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `rings` | `range` | `5` | Number of horizontal wireframe parallels. |
| `speed` | `range` | `0.75` | Orbital rotation velocity. |
| `tiltDeg` | `range` | `26` | Default pitch tilt in degrees. |
| `satelliteCount` | `range` | `6` | Orbiting telemetry markers. |
| `accentColor` | `color` | `"#93c5fd"` | Latitude ring and primary marker color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
