# GWD Copy Chip (`gwd-copy-chip`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Micro Interactions`

Original GoWorld.Digital developer micro-interaction pill copying install commands or design tokens to the clipboard with timed visual confirmation.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdCopyChip.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `text` | `"npx @gwd-design/cli add gwd-ascii-stream"` | Text copied on click. |
| `prefix` | `text` | `"$"` | Leading symbol inside chip. |
| `accentColor` | `color` | `"#34d399"` | Confirmation badge accent color. |
| `resetDelayMs` | `range` | `1800` | Confirmation display duration. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
