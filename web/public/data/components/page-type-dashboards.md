# Page Type Blueprint — Dashboards (`page-type-dashboards`)

> CC0 structural page-type blueprint aggregated from 6 design-prompts specs (12 common sections).

## Metadata
- **ID:** `page-type-dashboards`
- **Slug:** `page-type-dashboards`
- **Status:** `APPROVED`
- **Section:** `blocks` (blocks, ai-design)
- **Category:** Dashboards
- **Source:** `design-prompts/page-types/dashboards` (https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/page-types/dashboards)
- **License:** CC0-1.0 / MIT
- **Commercial Use:** `cleared`
- **Frameworks:** html, css, tailwind, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** CC0-1.0 prompt structure / MIT repository docs from pinned design-prompts@6c609069

## Description
Style-agnostic structural page-type specification for Dashboards, derived from pinned submodule sources/design-prompts/page-types/dashboards/README.md (aggregated from 6 prompts). Pair with any GWD DesignSystemEntry to synthesize consistent sections and components.

## Installation & Integration
```bash
# Structural blueprint — pair sources/design-prompts/page-types/dashboards/README.md with a GWD Design System
```
**Imports:** `// Source: sources/design-prompts/page-types/dashboards/README.md`
**Configuration:** Bind tokens from catalog/design-systems/gwd-core-dark.json (or any DesignSystemEntry).

### Usage Example
```tsx
// Sections: Sticky nav, System Canvas (Left 65%), Inspector Sidebar (Right 35%), Settings Sections, Terminal Output Preview, Header
```

### Requirements
- Combine with a cleared DesignSystemEntry and GWD craft rules

## AI Implementation Prompt
```text
Build a Dashboards interface combining a selected GWD DesignSystemEntry with this CC0 structural blueprint. Recommended sections: Sticky nav, System Canvas (Left 65%), Inspector Sidebar (Right 35%), Settings Sections, Terminal Output Preview, Header, Step ring (hero), Stat chips. Common components: Active System Node, Console Range Slider, Action Trigger Button, Lime progress ring, Segmented chart toggle, Product dashboard mock, Floating virtual-card chip, Frosted teal glass surface. Enforce WCAG 2.2 AA contrast, keyboard operability, reduced-motion fallbacks, and responsive 375/768/1440px grids.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Page type — Dashboards

> Structure axis. Style-agnostic: pair with any [system](../../systems/) to render.
> Aggregated from 6 prompts in this repo.

## What this page type is

A reusable Dashboards generator. Bring a design system (colors, type, motion) and this
skill supplies the structure — sections, layout, and the components users expect.

## Common sections

- Sticky nav  _(in 2 prompts)_
- System Canvas (Left 65%)  _(in 1 prompts)_
- Inspector Sidebar (Right 35%)  _(in 1 prompts)_
- Settings Sections  _(in 1 prompts)_
- Terminal Output Preview  _(in 1 prompts)_
- Header  _(in 1 prompts)_
- Step ring (hero)  _(in 1 prompts)_
- Stat chips  _(in 1 prompts)_
- Weekly chart  _(in 1 prompts)_
- Health insights  _(in 1 prompts)_
- Workouts list  _(in 1 prompts)_
- Challenge card  _(in 1 prompts)_

## Common components

- Active System Node  _(in 1 prompts)_
- Console Range Slider  _(in 1 prompts)_
- Action Trigger Button  _(in 1 prompts)_
- Lime progress ring  _(in 1 prompts)_
- Segmented chart toggle  _(in 1 prompts)_
- Product dashboard mock  _(in 1 prompts)_
- Floating virtual-card chip  _(in 1 prompts)_
- Frosted teal glass surface  _(in 1 prompts)_
- Mint grain backdrop  _(in 1 prompts)_
- Mint pill button + glow  _(in 1 prompts)_
- Warm sunrise aurora background  _(in 1 prompts)_
- Frosted-white glass card  _(in 1 prompts)_
- KPI card with delta pill + sparkline  _(in 1 prompts)_
- Inline-SVG area chart with comparison line  _(in 1 prompts)_
- Segmented donut with legend  _(in 1 prompts)_

## Example — render in a chosen style

```text
Build a Dashboard using the "<system-id>" design system
(see systems/<system-id>/DESIGN.md). Include the common sections above.
```

## Reference prompts (best-designed first)

- [Volt — Electric-Lime Fitness Dashboard](../../prompts/volt-electric-lime-fitness-dashboard-a7544c/) · design 9/10 · 2,343 runs
- [AI System Configuration Console](../../prompts/ai-system-configuration-console/) · design 9/10 · 2,306 runs
- [Ledgerline — Deep-Teal + Mint Fintech Startup (Dashboard Hero)](../../prompts/ledgerline-deep-teal-mint-fintech-startup-dashboard-hero/) · design 9/10 · 1,915 runs
- [Glassmorphism Dashboard: Frosted Sunrise Analytics UI](../../prompts/glassmorphism-dashboard-frosted-sunrise-analytics-ui/) · design 9/10 · 0 runs
- [Workspace Settings · Formcraft (two-column, cobalt)](../../prompts/workspace-settings-formcraft-two-column-cobalt/) · design 6/10 · 1,929 runs
- [Tablekit — The data table your team actually wants to live in](../../prompts/tablekit-the-data-table-your-team-actually-wants-to-live-in/) · design 5/10 · 2,256 runs
