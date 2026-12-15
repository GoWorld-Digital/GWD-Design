# Volt — Electric-Lime Fitness Dashboard (`dp-volt-electric-lime-fitness-dashboard-a7544c`)

> An electric-lime fitness/health dashboard on near-black: a big animated step-progress ring, stat chips, a weekly-activity bar chart, health insights, a workouts list, a challenge card, and…

## Metadata
- **ID:** `dp-volt-electric-lime-fitness-dashboard-a7544c`
- **Slug:** `volt-electric-lime-fitness-dashboard-a7544c`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Dashboards
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/volt-electric-lime-fitness-dashboard-a7544c/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
An electric-lime fitness/health dashboard on near-black: a big animated step-progress ring, stat chips, a weekly-activity bar chart, health insights, a workouts list, a challenge card, and an achievements grid with a bottom nav.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/volt-electric-lime-fitness-dashboard-a7544c/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/volt-electric-lime-fitness-dashboard-a7544c/DESIGN.md`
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
{
  "summary": "A high-energy fitness / health tracker home dashboard on a near-black charcoal base with an ELECTRIC-LIME accent: a large animated circular step-progress ring (steps vs goal), a row of stat chips (distance / calories / minutes), a weekly-activity bar chart with a Steps/Cal/Dist toggle, a health-insights (sleep) card, a 'Today's Workouts' list, a weekly-challenge card with progress, an achievements grid (locked + unlocked), and a bottom tab nav. Sporty, high-contrast, decidedly NOT warm-orange.",
  "style": {
    "description": "Electric sport: near-black charcoal with electric-lime primary + cyan secondary; high-energy, high-contrast.",
    "prompt": "Near-black charcoal base (ink #070A06 / #10130C / #191E13) with ELECTRIC LIME #C6F135 (#A3E635) as the high-energy primary accent (ring, active bar, CTA, active nav) and cyan #22E3DA as secondary; ice text #EFFAE0, plus a brighter grey label token (#C4CDB6) for small labels so they clear 4.5:1. Subtle ambient lime/cyan glow blobs. Fonts: Space Grotesk (display + tabular numerals) + Sora (body). NO warm orange, NO indigo/violet/blue."
  },
  "layout_and_structure": {
    "description": "Single mobile dashboard, vertical: status bar, header, step ring, stat chips, weekly chart, insights card, workouts list, challenge card, achievements grid, bottom nav.",
    "prompts": [
      {"part": "Header", "prompt": "Status bar; a date eyebrow + bold app/user name on the left, a circular avatar on the right."},
      {"part": "Step ring (hero)", "prompt": "A large circular progress ring (lime gradient on a dark track) with the big step count centered, a 'STEPS TODAY' label, and a 'Goal 10,000' sub-label."},
      {"part": "Stat chips", "prompt": "A 3-up row of bordered stat chips: distance (km), calories (kcal), active minutes — each with a small cyan/lime icon + value + unit."},
      {"part": "Weekly chart", "prompt": "A 'Weekly Burn' card with a Steps/Cal/Dist segmented toggle and a 7-bar weekday chart; the current day's bar is bright lime, the rest a readable olive."},
      {"part": "Health insights", "prompt": "A 'Health Insights' sleep-quality card with a score + a thin progress bar."},
      {"part": "Workouts list", "prompt": "A 'Today's Workouts' list: rows with an icon tile, title, duration/calories, chevron; plus an 'Add Workout' row."},
      {"part": "Challenge card", "prompt": "A 'Weekly Challenge' card with a '3 days left' pill, a progress bar (e.g. 3/5), and a lime 'View Challenge' button."},
      {"part": "Achievements + nav", "prompt": "A 3-column achievements grid (unlocked = lime/cyan glyph, locked = dimmed with a lock); a bottom tab bar (Home active in lime, Stats, Train, Profile)."}
    ]
  },
  "special_ui_components": [
    {"component": "Lime progress ring", "description": "The hero metric.", "prompt": "A circular SVG progress ring with a lime gradient stroke on a dark track, big numeral + labels centered."},
    {"component": "Segmented chart toggle", "description": "Metric switch.", "prompt": "A small segmented control (Steps/Cal/Dist) above a weekday bar chart; active segment is a lime pill."}
  ],
  "special_notes": "Keep small labels ≥4.5:1 on the dark base (the glow lifts the local bg). Lime is the energy accent, cyan secondary; never warm orange or slop-purple. Real mobile proportions; reflow at 360/768."
}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Volt — Electric-Lime Fitness Dashboard

- **Source:** `sergiomonteiro-atlas/design-prompts` (`volt-electric-lime-fitness-dashboard-a7544c`, pinned `6c609069`)
- **Category:** Dashboards (mapped: `Dashboards`)
- **Industry:** Health & Wellness
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
An electric-lime fitness/health dashboard on near-black: a big animated step-progress ring, stat chips, a weekly-activity bar chart, health insights, a workouts list, a challenge card, and an achievements grid with a bottom nav.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#070A06`, `#10130C`, `#191E13`, `#C6F135`, `#A3E635`, `#22E3DA`, `#EFFAE0`, `#C4CDB6`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Volt — Electric-Lime Fitness Dashboard

> Category: Dashboards  ·  Industry: Health & Wellness
> Auto-scaffolded from prompt [`volt-electric-lime-fitness-dashboard-a7544c`](../../prompts/volt-electric-lime-fitness-dashboard-a7544c/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Electric sport: near-black charcoal with electric-lime primary + cyan secondary; high-energy, high-contrast.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#070A06`
- `#10130C`
- `#191E13`
- `#C6F135`
- `#A3E635`
- `#22E3DA`
- `#EFFAE0`
- `#C4CDB6`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Near-black charcoal base (ink #070A06 / #10130C / #191E13) with ELECTRIC LIME #C6F135 (#A3E635) as the high-energy primary accent (ring, active bar, CTA, active nav) and cyan #22E3DA as secondary; ice text #EFFAE0, plus a brighter grey label token (#C4CDB6) for small labels so they clear 4.5:1. Subtle ambient lime/cyan glow blobs. Fonts: Space Grotesk (display + tabular numerals) + Sora (body). NO warm orange, NO indigo/violet/blue.

## 5. Layout

Single mobile dashboard, vertical: status bar, header, step ring, stat chips, weekly chart, insights card, workouts list, challenge card, achievements grid, bottom nav.

## 6. Components

- **Lime progress ring** — The hero metric.
- **Segmented chart toggle** — Metric switch.

## 7. Motion

_REVIEW: none captured._

## 8. Voice & Brand

An electric-lime fitness/health dashboard on near-black: a big animated step-progress ring, stat chips, a weekly-activity bar chart, health insights, a workouts list, a challenge card, and an achievements grid with a bottom nav.

## 9. Anti-patterns

Keep small labels ≥4.5:1 on the dark base (the glow lifts the local bg). Lime is the energy accent, cyan secondary; never warm orange or slop-purple. Real mobile proportions; reflow at 360/768.

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
