# GWD Typewriter Stream (`gwd-typewriter-stream`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Text Animations`

Original GoWorld.Digital terminal-inspired multi-phrase streaming text component supporting pipe-delimited phrases, customizable cursor shapes, and instant full-text rendering under reducedMotion.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdTypewriterStream.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `"Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production"` | Pipe-separated sequence of phrases. |
| `charDelayMs` | `range` | `36` | Typing cadence in milliseconds. |
| `pauseMs` | `range` | `1200` | Dwell time before advancing to next phrase. |
| `cursorStyle` | `select` | `"bar"` | Caret shape. |
| `loop` | `boolean` | `true` | Loops continuously through all phrases. |
| `accentColor` | `color` | `"#93c5fd"` | Foreground stream ink color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
