# Page Type Blueprint — Calendar (`page-type-calendar`)

> CC0 structural page-type blueprint aggregated from 1 design-prompts specs (6 common sections).

## Metadata
- **ID:** `page-type-calendar`
- **Slug:** `page-type-calendar`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, ai-design)
- **Category:** UI Components
- **Source:** `design-prompts/page-types/calendar` (https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/page-types/calendar)
- **License:** CC0-1.0 / MIT
- **Commercial Use:** `cleared`
- **Frameworks:** html, css, tailwind, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** CC0-1.0 prompt structure / MIT repository docs from pinned design-prompts@6c609069

## Description
Style-agnostic structural page-type specification for Calendar, derived from pinned submodule sources/design-prompts/page-types/calendar/README.md (aggregated from 1 prompts). Pair with any GWD DesignSystemEntry to synthesize consistent sections and components.

## Installation & Integration
```bash
# Structural blueprint — pair sources/design-prompts/page-types/calendar/README.md with a GWD Design System
```
**Imports:** `// Source: sources/design-prompts/page-types/calendar/README.md`
**Configuration:** Bind tokens from catalog/design-systems/gwd-core-dark.json (or any DesignSystemEntry).

### Usage Example
```tsx
// Sections: Top bar, Left sidebar, Day-header + all-day rows, Week time grid, Event blocks + conflicts, Current-time indicator
```

### Requirements
- Combine with a cleared DesignSystemEntry and GWD craft rules

## AI Implementation Prompt
```text
Build a Calendar interface combining a selected GWD DesignSystemEntry with this CC0 structural blueprint. Recommended sections: Top bar, Left sidebar, Day-header + all-day rows, Week time grid, Event blocks + conflicts, Current-time indicator. Common components: Week time-grid with hour gutter, Duration-scaled event block, Side-by-side conflict split, Terracotta current-time line, Mini-month picker, Calendar-list checklist, All-day spanning row. Enforce WCAG 2.2 AA contrast, keyboard operability, reduced-motion fallbacks, and responsive 375/768/1440px grids.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Page type — Calendar

> Structure axis. Style-agnostic: pair with any [system](../../systems/) to render.
> Aggregated from 1 prompts in this repo.

## What this page type is

A reusable Calendar generator. Bring a design system (colors, type, motion) and this
skill supplies the structure — sections, layout, and the components users expect.

## Common sections

- Top bar  _(in 1 prompts)_
- Left sidebar  _(in 1 prompts)_
- Day-header + all-day rows  _(in 1 prompts)_
- Week time grid  _(in 1 prompts)_
- Event blocks + conflicts  _(in 1 prompts)_
- Current-time indicator  _(in 1 prompts)_

## Common components

- Week time-grid with hour gutter  _(in 1 prompts)_
- Duration-scaled event block  _(in 1 prompts)_
- Side-by-side conflict split  _(in 1 prompts)_
- Terracotta current-time line  _(in 1 prompts)_
- Mini-month picker  _(in 1 prompts)_
- Calendar-list checklist  _(in 1 prompts)_
- All-day spanning row  _(in 1 prompts)_

## Example — render in a chosen style

```text
Build a Calendar using the "<system-id>" design system
(see systems/<system-id>/DESIGN.md). Include the common sections above.
```

## Reference prompts (best-designed first)

- [Calendar UI: Warm Editorial Week Planner](../../prompts/calendar-ui-warm-editorial-week-planner/) · design 9/10 · 0 runs
