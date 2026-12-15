# AI Implementation Prompt — GWD Floating Dock (`gwd-floating-dock`)

## 1. Purpose
Original GoWorld.Digital compact navigation dock providing smooth focus and hover scale amplification across studio destinations while collapsing scale transforms under reducedMotion.

## 2. Desired Visual Result
Translucent pill dock with subtly magnified active icon tiles and crisp hover labels.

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
  - `magnification` (`range`, default `1.38`): Peak scale factor for hovered icon.
  - `accentColor` (`color`, default `"#93c5fd"`): Active icon border and dot color.
  - `showLabels` (`boolean`, default `true`): Shows floating destination labels on hover/focus.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Computes neighbor distance scaling on hover/focus; falls back to static uniform sizing when reducedMotion is enabled.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdFloatingDock.tsx` inside your project component directory, import `{ GwdFloatingDock }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-floating-dock']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).
