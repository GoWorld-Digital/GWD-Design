# AI Implementation Prompt — GWD Metric Tile (`gwd-metric-tile`)

## 1. Purpose
Original GoWorld.Digital analytical metric card rendering smooth eased value count-up, window selectors (24h/7d/30d), and crisp inline SVG sparklines.

## 2. Desired Visual Result
Compact telemetry KPI tile with tabular numerals, trend delta pill, and vector sparkline.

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
  - `label` (`text`, default `"LIGHTHOUSE PERFORMANCE"`): Uppercase metric heading.
  - `targetValue` (`range`, default `98`): Numeric KPI target.
  - `unit` (`text`, default `"/100"`): Suffix rendered beside metric value.
  - `delta` (`text`, default `"+4.2%"`): Trend delta string.
  - `accentColor` (`color`, default `"#34d399"`): Sparkline and active window tint.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Cubic ease-out numeric count-up via requestAnimationFrame; renders target value immediately under reducedMotion.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdMetricTile.tsx` inside your project component directory, import `{ GwdMetricTile }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-metric-tile']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
