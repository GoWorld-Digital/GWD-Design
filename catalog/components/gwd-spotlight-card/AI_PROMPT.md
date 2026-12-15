# AI Implementation Prompt — GWD Spotlight Card (`gwd-spotlight-card`)

## 1. Purpose
Original GoWorld.Digital surface card tracking pointer coordinates to cast a restrained radial spotlight gradient across dark borders and content.

## 2. Desired Visual Result
Refined technical card illuminated smoothly along cursor trajectory.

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
  - `badge` (`text`, default `"GWD VERIFIED MODULE"`): Top status pill text.
  - `title` (`text`, default `"Cursor-Tracked Surface Illumination"`): Main card heading.
  - `description` (`text`, default `"Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates."`): Supporting copy inside card.
  - `spotlightColor` (`color`, default `"#93c5fd"`): Radial glow hue.
  - `spotlightRadius` (`range`, default `220`): Glow falloff size in pixels.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Updates CSS radial-gradient center coordinates on pointer move.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdSpotlightCard.tsx` inside your project component directory, import `{ GwdSpotlightCard }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-spotlight-card']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
