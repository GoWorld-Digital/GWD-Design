# AI Implementation Prompt — GWD Split Text (`gwd-split-text`)

## 1. Purpose
Original GoWorld.Digital segmented typography animator splitting text into characters, words, or lines with smooth cubic-bezier entrance transitions and instant reduced-motion accessibility.

## 2. Desired Visual Result
Crisp editorial serif headline assembling sequentially with balanced timing and zero layout shift.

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
  - `text` (`text`, default `"Design engineering built for real velocity."`): Text content to segment and animate.
  - `splitBy` (`select`, default `"words"`): Unit used to split text.
  - `staggerMs` (`range`, default `45`): Delay between adjacent segments.
  - `durationMs` (`range`, default `520`): Individual segment transition duration.
  - `direction` (`select`, default `"up"`): Entrance direction or blur reveal.
  - `accentColor` (`color`, default `"#dce6fe"`): Rendered headline tint.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Applies staggered CSS opacity, translateY/scale, and optional blur transitions per split segment.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdSplitText.tsx` inside your project component directory, import `{ GwdSplitText }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-split-text']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
