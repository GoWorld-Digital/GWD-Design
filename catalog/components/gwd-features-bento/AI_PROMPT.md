# AI Implementation Prompt — GWD Features Bento (`gwd-features-bento`)

## 1. Purpose
Responsive GoWorld.Digital features block combining asymmetric spans with selectable interactive feature tiles.

## 2. Desired Visual Result
Crisp 3-column bento feature grid with active card inspection highlight.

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
  - `heading` (`text`, default `"Engineered for production review"`): Primary section title.
  - `accentColor` (`color`, default `"#34d399"`): Active card border and icon tint.
  - `compact` (`boolean`, default `false`): Reduces outer block padding for dense layouts.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Lightweight border and surface transitions across selectable bento tiles.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdFeaturesBento.tsx` inside your project component directory, import `{ GwdFeaturesBento }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-features-bento']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
