# GWD Magnetic Button (`gwd-magnetic-button`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Buttons`

Original GoWorld.Digital magnetic call-to-action button that translates smoothly toward cursor offset within bounds and resets cleanly on pointer leave or blur.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdMagneticButton.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `"Launch Workspace"` | Action text rendered inside button. |
| `strength` | `range` | `0.35` | Cursor displacement factor. |
| `variant` | `select` | `"primary"` | Visual button treatment. |
| `accentColor` | `color` | `"#dce6fe"` | Fill or border accent color. |
| `pulseRing` | `boolean` | `true` | Toggles ambient ping ring around CTA. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
