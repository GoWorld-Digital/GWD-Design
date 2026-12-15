# AI Implementation Prompt — GWD Portal (`gwd-portal`)

## 1. Purpose
Original GoWorld.Digital geometric tunnel stage projecting concentric circular, hexagonal, or octagonal depth rings with interactive pointer parallax and an accessible Enter/Exit Portal Dive trigger.

## 2. Desired Visual Result
Hypnotic precision wireframe depth vortex converging toward a luminous central focal core.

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
  - `ringCount` (`range`, default `16`): Number of depth layers rendered simultaneously.
  - `rotationSpeed` (`range`, default `0.9`): Base angular velocity of depth layers.
  - `glowIntensity` (`range`, default `0.7`): Opacity of radial core illumination.
  - `geometry` (`select`, default `"rings"`): Ring silhouette profile.
  - `color` (`color`, default `"#dce6fe"`): Primary ring stroke color.
  - `accentColor` (`color`, default `"#34d399"`): Radial core and highlight ring color.
  - `diving` (`boolean`, default `false`): Engages accelerated dive traversal.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Power-curved depth scaling per ring with pointer offset parallax and 2.4x velocity dive state; renders static architectural aperture when reducedMotion is true.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdPortal.tsx` inside your project component directory, import `{ GwdPortal }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-portal']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
