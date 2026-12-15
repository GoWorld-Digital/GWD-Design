# AI Implementation Prompt — GWD Beam Border (`gwd-beam-border`)

## 1. Purpose
Original GoWorld.Digital architectural border frame projecting a continuous conic light highlight around dark surface cards using requestAnimationFrame.

## 2. Desired Visual Result
Razor-thin glowing perimeter highlight sweeping cleanly around an obsidian panel.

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
  - `title` (`text`, default `"Continuous Surface Telemetry"`): Card headline inside the beam border.
  - `beamColor` (`color`, default `"#93c5fd"`): Primary perimeter highlight color.
  - `durationSec` (`range`, default `4`): Seconds per full 360-degree orbit.
  - `borderWidth` (`range`, default `2`): Stroke thickness around container.
  - `glow` (`boolean`, default `true`): Adds subtle ambient box-shadow bloom.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Rotates a conic-gradient border layer smoothly via requestAnimationFrame and freezes at 45deg in reducedMotion.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdBeamBorder.tsx` inside your project component directory, import `{ GwdBeamBorder }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-beam-border']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
