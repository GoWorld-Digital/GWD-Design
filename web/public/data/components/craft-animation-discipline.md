# Animation Discipline & Reduced-Motion Rules (`craft-animation-discipline`)

> Evidence-based duration thresholds (150ms default), M3 easing curves, spring vs curve pairing, and prefers-reduced-motion invariants.

## Metadata
- **ID:** `craft-animation-discipline`
- **Slug:** `craft-animation-discipline`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, backgrounds)
- **Category:** Animations
- **Source:** `open-design/craft/animation-discipline.md` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/animation-discipline.md)
- **License:** Apache-2.0
- **Commercial Use:** `attribution-required`
- **Frameworks:** css, react, tailwind, canvas-2d
- **Live Preview:** No (`reference-media`)
- **License Notes:** Apache-2.0 OpenDesign craft rulebook. Attribution preserved.

## Description
Universal motion craft rulebook adapted from Apache-2.0 OpenDesign craft/animation-discipline.md. Grounds motion budgets in cognitive research, Material 3 easing (cubic-bezier(0.2, 0, 0, 1)), <=500ms micro-interaction limits, WCAG 2.2.2/2.3.1 flashing limits, and mandatory vestibular reduced-motion handling.

## Installation & Integration
```bash
# Reference motion guide — apply across GWD Originals and page transitions
```
**Imports:** `// Guidance rulebook adapted with OpenDesign Apache-2.0 attribution.`
**Configuration:** Bind to motion tokens in DesignSystemEntry.

### Usage Example
```tsx
// Strip translate/scale/rotate/parallax motion under prefers-reduced-motion: reduce; preserve color/opacity state feedback.
```

### Requirements
- Preserve OpenDesign (Apache-2.0) attribution

## AI Implementation Prompt
```text
Apply OpenDesign Animation Discipline (Apache-2.0): animate spatial/temporal/state transitions, not static decoration. Use 50-100ms instant press, 150ms default confirmation, 200-300ms entering UI, <=500ms microinteractions, and cubic-bezier(0.2, 0, 0, 1) for opacity/color. Cap ambient loops/carousels, respect WCAG 2.3.1 (<=3 flashes/sec), provide pause controls on motion >5s (2.2.2), and disable axis transforms under prefers-reduced-motion.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Animation Discipline Craft Rules

> **Attribution:** Adapted from `sergiomonteiro-atlas/open-design` (`craft/animation-discipline.md`, Apache-2.0, Copyright 2026 Open Design contributors).

## Key Thresholds
- **50–100 ms:** Instant tactile feedback (button press, toggle commit).
- **150 ms:** Standard state confirmation.
- **200–300 ms:** Modals, sheets, dropdowns.
- **M3 Standard Curve:** `cubic-bezier(0.2, 0, 0, 1)`.
- **Reduced Motion:** Strip translate/scale/rotate/parallax on `prefers-reduced-motion: reduce`; keep opacity/color state indicators.
