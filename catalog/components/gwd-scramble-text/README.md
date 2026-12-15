# GWD Scramble Text (`gwd-scramble-text`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Text Animations`

Original GoWorld.Digital monospace glyph scramble decoder resolving randomized character pools left-to-right into crisp target copy with timer cleanup and reduced-motion bypass.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdScrambleText.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `"SYSTEM PROTOCOL VERIFIED"` | Final decoded string. |
| `speedMs` | `range` | `34` | Milliseconds per decode tick. |
| `glyphSet` | `select` | `"hex"` | Character scramble vocabulary. |
| `triggerMode` | `select` | `"mount"` | When the decode animation starts. |
| `accentColor` | `color` | `"#34d399"` | Foreground text color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
