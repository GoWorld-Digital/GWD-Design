# AI Implementation Prompt — GWD Neural Field (`gwd-neural-field`)

## 1. Purpose
Original GoWorld.Digital Canvas 2D synaptic network visualization featuring deterministic phyllotaxis seeding, distance-threshold edges, traveling signal pulses, and interactive click-triggered synapse cascades.

## 2. Desired Visual Result
Dark technical network graph with hairline glowing connections and luminous traveling inference pulses.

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
  - `nodeCount` (`range`, default `48`): Number of synaptic nodes seeded across the canvas.
  - `linkDistance` (`range`, default `135`): Maximum distance in pixels to draw synaptic edges.
  - `speed` (`range`, default `0.8`): Velocity multiplier for node movement.
  - `pulseRate` (`range`, default `0.45`): Spontaneous signal firing probability.
  - `color` (`color`, default `"#34d399"`): Color of nodes and edge connections.
  - `pointerAttract` (`boolean`, default `true`): Gently steers nearby nodes toward the cursor.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Bounded velocity drift with wall reflection, probabilistic edge firing, and click-to-cascade pulse propagation; freezes cleanly under reducedMotion.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdNeuralField.tsx` inside your project component directory, import `{ GwdNeuralField }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-neural-field']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
