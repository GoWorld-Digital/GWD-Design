# AI Implementation Prompt — GWD Particle Field (`gwd-particle-field`)

## 1. Purpose
Original GoWorld.Digital Canvas 2D particle swarm combining smooth trigonometric curl-style steering with constellation linking and configurable cursor physics.

## 2. Desired Visual Result
Fluid constellation of glowing particles drifting along continuous vector currents.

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
  - `particleCount` (`range`, default `85`): Active particle count.
  - `speed` (`range`, default `1`): Particle drift velocity multiplier.
  - `particleSize` (`range`, default `2.2`): Base particle dot radius in pixels.
  - `linkOpacity` (`range`, default `0.25`): Maximum opacity of short-range particle links.
  - `pointerMode` (`select`, default `"repel"`): Interaction field applied around pointer.
  - `color` (`color`, default `"#93c5fd"`): Fill and link color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Trigonometric flow field with toroidal screen wrapping and pointer force vector modes (repel, attract, orbit).

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdParticleField.tsx` inside your project component directory, import `{ GwdParticleField }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-particle-field']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
