# AI Implementation Prompt — GWD Scramble Text (`gwd-scramble-text`)

## 1. Purpose
Original GoWorld.Digital monospace glyph scramble decoder resolving randomized character pools left-to-right into crisp target copy with timer cleanup and reduced-motion bypass.

## 2. Desired Visual Result
High-contrast monospace technical string decoding cleanly into final readable telemetry text.

## 3. Functional Requirements
- Render cleanly inside dark-first (`#090a0d`) GWD studio stages without layout collapse.
- Recalibrate sizing dynamically when container dimensions change (`ResizeObserver` for canvas components).
- Expose typed props matching every playground control cleanly without spreading unknown DOM attributes.
- Clean up all timers, intervals, `ResizeObserver` instances, and `requestAnimationFrame` handles on unmount.

## 4. Target Framework
React 18/19 + TypeScript (`.tsx`) + Tailwind CSS utilities.

## 5. Dependencies
lucide-react

## 6. Props & Configuration
  - `text` (`text`, default `"SYSTEM PROTOCOL VERIFIED"`): Final decoded string.
  - `speedMs` (`range`, default `34`): Milliseconds per decode tick.
  - `glyphSet` (`select`, default `"hex"`): Character scramble vocabulary.
  - `triggerMode` (`select`, default `"mount"`): When the decode animation starts.
  - `accentColor` (`color`, default `"#34d399"`): Foreground text color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Interval-based progressive character lock-in across configurable glyph pools with clean interval disposal.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdScrambleText.tsx` inside your project component directory, import `{ GwdScrambleText }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-scramble-text']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
