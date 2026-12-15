# AI Implementation Prompt — GWD ASCII Stream (`gwd-ascii-stream`)

## 1. Purpose
Original GoWorld.Digital Canvas 2D ASCII glyph field driven by layered harmonic waves, adjustable character presets, pointer ripple turbulence, and ResizeObserver DPR calibration.

## 2. Desired Visual Result
Continuous monochrome-or-tinted monospace glyph waves flowing across a dark studio canvas with luminous cursor disturbance.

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
  - `charset` (`select`, default `"telemetry"`): Glyph ramp mapped from low to peak wave energy.
  - `speed` (`range`, default `1`): Time multiplier for harmonic wave drift.
  - `density` (`range`, default `14`): Pixel grid pitch per glyph cell.
  - `color` (`color`, default `"#93c5fd"`): Foreground ink color for rendered glyphs.
  - `turbulence` (`range`, default `0.85`): Spatial wave frequency multiplier.
  - `interactive` (`boolean`, default `true`): Injects cursor ripple bloom within 150px radius.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Multi-harmonic sine/cosine field evaluated per cell on requestAnimationFrame; freezes to a legible static frame when reducedMotion or prefers-reduced-motion is active.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdAsciiStream.tsx` inside your project component directory, import `{ GwdAsciiStream }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-ascii-stream']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
