# AI Implementation Prompt — GWD Orbit Telemetry (`gwd-orbit-telemetry`)

## 1. Purpose
Original GoWorld.Digital lightweight 3D orbital projection engine rendered directly onto Canvas 2D with pointer drag yaw/pitch controls and orbiting telemetry nodes — zero Three.js dependency.

## 2. Desired Visual Result
Crisp geodesic wireframe globe surrounded by inclined orbiting telemetry satellites.

## 3. Functional Requirements
- Render cleanly inside dark-first (`#090a0d`) GWD studio stages without layout collapse.
- Recalibrate sizing dynamically when container dimensions change (`ResizeObserver` for canvas components).
- Expose typed props matching every playground control cleanly without spreading unknown DOM attributes.
- Clean up all timers, intervals, `ResizeObserver` instances, and `requestAnimationFrame` handles on unmount.

## 4. Target Framework
React 18/19 + TypeScript (`.tsx`) + Tailwind CSS utilities.

## 5. Dependencies
None (pure React + TypeScript + Web APIs)

## 6. Props & Configuration
  - `rings` (`range`, default `5`): Number of horizontal wireframe parallels.
  - `speed` (`range`, default `0.75`): Orbital rotation velocity.
  - `tiltDeg` (`range`, default `26`): Default pitch tilt in degrees.
  - `satelliteCount` (`range`, default `6`): Orbiting telemetry markers.
  - `accentColor` (`color`, default `"#93c5fd"`): Latitude ring and primary marker color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Continuous yaw rotation and orbital trajectories computed via 3D perspective projection; static projection under reducedMotion.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdOrbitTelemetry.tsx` inside your project component directory, import `{ GwdOrbitTelemetry }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-orbit-telemetry']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
