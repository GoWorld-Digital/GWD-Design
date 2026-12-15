# GWD Split Text (`gwd-split-text`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Text Animations`

Original GoWorld.Digital segmented typography animator splitting text into characters, words, or lines with smooth cubic-bezier entrance transitions and instant reduced-motion accessibility.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdSplitText.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `"Design engineering built for real velocity."` | Text content to segment and animate. |
| `splitBy` | `select` | `"words"` | Unit used to split text. |
| `staggerMs` | `range` | `45` | Delay between adjacent segments. |
| `durationMs` | `range` | `520` | Individual segment transition duration. |
| `direction` | `select` | `"up"` | Entrance direction or blur reveal. |
| `accentColor` | `color` | `"#dce6fe"` | Rendered headline tint. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
