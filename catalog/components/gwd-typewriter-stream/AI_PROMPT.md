# AI Implementation Prompt — GWD Typewriter Stream (`gwd-typewriter-stream`)

## 1. Purpose
Original GoWorld.Digital terminal-inspired multi-phrase streaming text component supporting pipe-delimited phrases, customizable cursor shapes, and instant full-text rendering under reducedMotion.

## 2. Desired Visual Result
Clean CLI command strip streaming sequential engineering status phrases.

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
  - `text` (`text`, default `"Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production"`): Pipe-separated sequence of phrases.
  - `charDelayMs` (`range`, default `36`): Typing cadence in milliseconds.
  - `pauseMs` (`range`, default `1200`): Dwell time before advancing to next phrase.
  - `cursorStyle` (`select`, default `"bar"`): Caret shape.
  - `loop` (`boolean`, default `true`): Loops continuously through all phrases.
  - `accentColor` (`color`, default `"#93c5fd"`): Foreground stream ink color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Timed character indexing with configurable inter-phrase dwell pause and pulsing caret.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdTypewriterStream.tsx` inside your project component directory, import `{ GwdTypewriterStream }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-typewriter-stream']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
