# Formcraft — Workspace Settings (cobalt two-column) (`dp-formcraft-workspace-settings-cobalt-two-column`)

> A two-column SaaS workspace-settings screen: sticky app nav, left section nav, grouped settings cards with toggles, a segmented control, selectable delivery cards, and a fixed save bar, in…

## Metadata
- **ID:** `dp-formcraft-workspace-settings-cobalt-two-column`
- **Slug:** `formcraft-workspace-settings-cobalt-two-column`
- **Status:** `REFERENCE`
- **Section:** `components` (components, blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/formcraft-workspace-settings-cobalt-two-column/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A two-column SaaS workspace-settings screen: sticky app nav, left section nav, grouped settings cards with toggles, a segmented control, selectable delivery cards, and a fixed save bar, in Inter on slate with one cobalt accent.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/formcraft-workspace-settings-cobalt-two-column/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/formcraft-workspace-settings-cobalt-two-column/DESIGN.md`
**Configuration:** Verify or replace any commercial font names with open OFL fonts; replace reference preview media with GWD-rendered captures.

### Usage Example
```tsx
// Feed aiPrompt into a GWD coding agent paired with an approved DesignSystemEntry.
```

### Requirements
- Implement independently in clean-room code
- Do not redistribute upstream preview.* media in commercial packs

## AI Implementation Prompt
```text
{"summary": "A two-column workspace-settings screen on a light SaaS canvas: a sticky translucent app nav and breadcrumb header, a left in-page section nav, and a right column of grouped settings cards (Profile, Form behaviour, Notifications, Response delivery, Danger zone). Inputs sit in slate-filled bordered rows with right-aligned controls; toggles, a segmented control, icon-led notification rows, and selectable delivery-destination cards carry one disciplined cobalt accent. A fixed bottom save bar with an unsaved-changes indicator persists across the page. Everything reflows from a two-column desktop grid to a single stacked column on mobile.", "style": {"description": "Calm, modern product-settings aesthetic on a near-white (#f8fafc) canvas with a slate ink palette and one disciplined cobalt-blue accent (#2563eb). Inter typeface, soft rounded cards with hairline borders and a very light card shadow, generous padding, and translucent backdrop-blurred sticky chrome top and bottom.", "prompt": "Use a light, calm SaaS settings visual style. Page background slate-50 #f8fafc; cards and chrome white #ffffff (sticky bars at 85-90% opacity with backdrop-blur). Text in slate: headings/primary #0f172a (ink-900), body/secondary #64748b (ink-500), muted #94a3b8 (ink-400), strong-label #334155 (ink-700) and #1e293b (ink-800). Single accent color cobalt blue #2563eb (cobalt-600), hover #1d4ed8 (cobalt-700), light accent fill #eff4ff (cobalt-50), accent text #1d4ed8 (cobalt-700); focus ring rgba(37,99,235,0.12) at 4px. Borders #e2e8f0 (ink-200, often at 70-80% opacity) and #f1f5f9 (ink-100) for inner row dividers; input fill slate-50 at 60% (#f8fafc/60) turning white #fff on focus, input border #e2e8f0. Danger uses rose: border #fecdd3 (rose-200), text #be123c (rose-700)/#e11d48 (rose-600), hover fill rose-50; success uses emerald-500 #10b981; the unsaved-changes dot is amber-400 #fbbf24. Typeface Inter (weights 400/500/600/700/800), system fallback, antialiased with -webkit-font-smoothing and optimizeLegibility. Headings extrabold with tight tracking (page H1 ~26px, card H2 ~16px); labels semibold ~13.5px; helper/body ~12.5-13px. Rounded corners: lg (8px) on inputs/buttons/icon tiles, xl (12px) on inner grouped field boxes and destination cards, 2xl (16px) on the settings cards. Elevation: a very light card shadow (0 1px 2px rgba(15,23,42,.04), 0 1px 3px rgba(15,23,42,.06)), shadow-sm on primary buttons, and an upward bar shadow on the fixed footer. Selection highlight cobalt-100 #dbe6fe. Keep cobalt rare: only the primary button, selected nav item, focus rings, selected destination card, links, and notification icon tiles."}, "layout_and_structure": {"description": "A max-w-6xl page with a sticky top app nav, a white breadcrumb + title header band, then a body that is a CSS grid of [208px sidebar | 1fr content] on large screens and a single stacked column on mobile. The left sidebar is a sticky in-page section nav; the right column is a vertical stack (gap-7) of rounded settings cards, each card a titled header strip plus rows. A fixed bottom save bar spans the viewport. The sidebar nav becomes a horizontal scrollable strip and every label/field row collapses to stacked on mobile.", "prompts": [{"part": "Sticky app nav", "prompt": "Sticky top header, full width, white at 85% opacity with backdrop-blur-md and a bottom hairline (ink-200/70). Inside a max-w-6xl row (h-16, px-6): left = a cobalt-600 rounded-lg logo tile (h-8 w-8) holding a white lucide:square-pen icon plus an extrabold 'Formcraft' wordmark; then primary nav links 'Forms / Responses / Integrations / Settings' (13.5px medium ink-500, hover bg ink-50) with the active 'Settings' link in a cobalt-50 pill with cobalt-700 semibold text. Right cluster: a ghost search icon button, a bell icon button with a cobalt notification dot ringed in white, and an avatar pill (rounded-full ink-200 border, h-7 avatar image + 'Bonnie G.' name)."}, {"part": "Breadcrumb + page header band", "prompt": "A white section with a bottom hairline. Inside max-w-6xl (pt-9 pb-7 px-6): a breadcrumb row (12.5px ink-400) 'Home > Account > Settings' with lucide:chevron-right separators and the current crumb in ink-700; below it a flex header that is column on mobile and row on sm+: left = an extrabold ~26px 'Workspace settings' H1 with a slate-500 description paragraph ('Manage your profile, how your forms behave, and where responses are delivered. Changes apply across every form in this workspace.'); right = a small status line in ink-500 with an emerald lucide:check-circle-2 icon: 'All systems synced · 2 min ago'."}, {"part": "Two-column body grid + in-page nav", "prompt": "Main wraps a max-w-6xl (pt-8, pb-32 to clear the fixed bar) grid: grid-cols-1 on mobile, lg:grid-cols-[208px_minmax(0,1fr)] with gap-7. Left aside is lg:sticky lg:top-24: a vertical nav (flex-col on lg, horizontal overflow-x-auto strip on mobile) of section links each a rounded-lg row with a lucide icon + label (Profile

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Formcraft — Workspace Settings (cobalt two-column)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`formcraft-workspace-settings-cobalt-two-column`, pinned `6c609069`)
- **Category:** Forms & Contact (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A two-column SaaS workspace-settings screen: sticky app nav, left section nav, grouped settings cards with toggles, a segmented control, selectable delivery cards, and a fixed save bar, in Inter on slate with one cobalt accent.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f8fafc`, `#2563eb`, `#ffffff`, `#0f172a`, `#64748b`, `#94a3b8`, `#334155`, `#1e293b`, `#1d4ed8`, `#eff4ff`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Formcraft — Workspace Settings (cobalt two-column)

> Category: Forms & Contact  ·  Industry: SaaS
> Auto-scaffolded from prompt [`formcraft-workspace-settings-cobalt-two-column`](../../prompts/formcraft-workspace-settings-cobalt-two-column/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Calm, modern product-settings aesthetic on a near-white (#f8fafc) canvas with a slate ink palette and one disciplined cobalt-blue accent (#2563eb). Inter typeface, soft rounded cards with hairline borders and a very light card shadow, generous padding, and translucent backdrop-blurred sticky chrome top and bottom.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f8fafc`
- `#2563eb`
- `#ffffff`
- `#0f172a`
- `#64748b`
- `#94a3b8`
- `#334155`
- `#1e293b`
- `#1d4ed8`
- `#eff4ff`
- `#e2e8f0`
- `#f1f5f9`
- `#fff`
- `#fecdd3`
- `#be123c`
- `#e11d48`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a light, calm SaaS settings visual style. Page background slate-50 #f8fafc; cards and chrome white #ffffff (sticky bars at 85-90% opacity with backdrop-blur). Text in slate: headings/primary #0f172a (ink-900), body/secondary #64748b (ink-500), muted #94a3b8 (ink-400), strong-label #334155 (ink-700) and #1e293b (ink-800). Single accent color cobalt blue #2563eb (cobalt-600), hover #1d4ed8 (cobalt-700), light accent fill #eff4ff (cobalt-50), accent text #1d4ed8 (cobalt-700); focus ring rgba(37,99,235,0.12) at 4px. Borders #e2e8f0 (ink-200, often at 70-80% opacity) and #f1f5f9 (ink-100) for inner row dividers; input fill slate-50 at 60% (#f8fafc/60) turning white #fff on focus, input border #e2e8f0. Danger uses rose: border #fecdd3 (rose-200), text #be123c (rose-700)/#e11d48 (rose-600), hover fill rose-50; success uses emerald-500 #10b981; the unsaved-changes dot is amber-400 #fbbf24. T …

## 5. Layout

A max-w-6xl page with a sticky top app nav, a white breadcrumb + title header band, then a body that is a CSS grid of [208px sidebar | 1fr content] on large screens and a
