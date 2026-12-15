# AI Implementation Prompt — GWD Gradient Motion (`gwd-gradient-motion`)

## 1. Purpose
Original GoWorld.Digital atmospheric dark-first backdrop rendering soft composited light fields on Canvas 2D with optional film grain and pointer light drift.

## 2. Desired Visual Result
Restrained deep obsidian stage layered with smoothly drifting multi-stop chromatic orbs and micro grain.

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
  - `palette` (`select`, default `"obsidian-ice"`): Curated dark-first chromatic theme.
  - `speed` (`range`, default `0.7`): Orb drift velocity.
  - `softness` (`range`, default `68`): Radial falloff softness.
  - `grain` (`range`, default `0.08`): Subtle dithered grain overlay intensity.
  - `cursorDrift` (`boolean`, default `true`): Shifts primary light orbs gently with pointer coordinates.
  - `showOverlayLabel` (`boolean`, default `true`): Displays editorial overlay typography inside stage.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Three screen-composited radial gradients orbit gently on harmonic trajectories with optional cursor parallax.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdGradientMotion.tsx` inside your project component directory, import `{ GwdGradientMotion }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-gradient-motion']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
