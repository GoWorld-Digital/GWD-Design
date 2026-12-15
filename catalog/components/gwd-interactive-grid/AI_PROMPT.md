# AI Implementation Prompt — GWD Interactive Grid (`gwd-interactive-grid`)

## 1. Purpose
Original GoWorld.Digital precision coordinate grid canvas featuring pointer radial illumination, propagating click shockwaves, and live coordinate cell readout.

## 2. Desired Visual Result
Crisp engineering blueprint lattice that brightens dynamically under cursor spotlight and click shockwaves.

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
  - `spacing` (`range`, default `32`): Distance between grid vertices.
  - `dotRadius` (`range`, default `1.6`): Base radius of each grid vertex.
  - `spotlightRadius` (`range`, default `190`): Pointer illumination falloff distance.
  - `showLines` (`boolean`, default `true`): Draws subtle architectural crosslines.
  - `showHud` (`boolean`, default `true`): Shows live X/Y pixel and cell index HUD.
  - `accentColor` (`color`, default `"#93c5fd"`): Illuminated vertex tint.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Evaluates distance from pointer spotlight and active radial ripple rings per grid vertex on Canvas 2D.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdInteractiveGrid.tsx` inside your project component directory, import `{ GwdInteractiveGrid }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-interactive-grid']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
