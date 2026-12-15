# GWD Hero Lab (`gwd-hero-lab`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Hero sections`

Production-ready GoWorld.Digital hero section pairing Instrument Serif headline hierarchy with an inline CLI copy action and verified runtime telemetry summary.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdHeroLab.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `text` | `"GWD DESIGN SYSTEM // V0.4"` | Monospace eyebrow badge text. |
| `headline` | `text` | `"Precision dark-first interfaces built for agentic shipping."` | Primary hero headline. |
| `subheadline` | `text` | `"Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents."` | Supporting paragraph. |
| `ctaLabel` | `text` | `"Explore Originals"` | Primary action button text. |
| `accentColor` | `color` | `"#93c5fd"` | Primary CTA and glow accent. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
