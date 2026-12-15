# Calendar UI: Warm Editorial Week Planner (`dp-calendar-ui-warm-editorial-week-planner`)

> A warm editorial take on the calendar UI: an ivory week-planner scheduler with a serif month title, muted color-coded events, and a terracotta "today" marker. The layout is a full 7-day…

## Metadata
- **ID:** `dp-calendar-ui-warm-editorial-week-planner`
- **Slug:** `calendar-ui-warm-editorial-week-planner`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** UI Components
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/calendar-ui-warm-editorial-week-planner/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A warm editorial take on the calendar UI: an ivory week-planner scheduler with a serif month title, muted color-coded events, and a terracotta "today" marker. The layout is a full 7-day week time-grid (hourly rows, an all-day row, a live current-time line, and side-by-side blocks for conflicts) beside a left sidebar holding a mini-month picker, a "My calendars" color-dot checklist, and an "Up next" agenda. One warm accent (terracotta) over cream, four muted event families (terracotta, sage, dusty blue, amber), and a Fraunces-serif + Inter-sans pairing give it a "paper planner meets modern software" feel. Copy this calendar app design for any scheduler, booking tool, planning dashboard, or agenda view that wants to feel human and premium instead of cold and generic. Responsive: reflows to a single-day timeline on mobile.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/calendar-ui-warm-editorial-week-planner/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/calendar-ui-warm-editorial-week-planner/DESIGN.md`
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
  "summary": "A warm, editorial week-view calendar / scheduling app on a light ivory canvas (a 'paper planner meets modern software' register that deliberately avoids the cold cold-blue calendar cliché). A sticky top bar holds a small terracotta rounded-square mark + a serif month title ('July 2026'), a 'Today' pill with prev/next week arrows, a Day/Week/Month segmented switcher, a search icon, a terracotta 'New event' button, and an avatar. A 264px left sidebar stacks a mini-month picker (today = filled terracotta circle, the current week gently tinted), a 'My calendars' checklist of color-dot rows (Work / Meetings / Personal / Health & food / Birthdays, one shown disabled), and an 'Up next' mini-agenda (time on the left, a colored rule + title/meta on the right). The main area is a 7-day week grid: a day-header row (weekday label over a serif date, today's column tinted with the date in a terracotta pill and a 'GMT-7' timezone chip in the gutter), an all-day row where multi-day items span columns (a 3-day 'Q3 planning week' band, a single-day 'Ana's birthday'), and a scrollable hourly time grid (~7 AM-9 PM) filled with ~19 realistic color-coded event blocks of varying duration. Events are soft tinted blocks with a solid 3px left accent bar, a bold title, and a muted time/meta line; overlapping events split side-by-side (Thu 2 PM 'Growth sync' | '1:1 Alex'); a 2px terracotta current-time line with a dot crosses only today's column.",
  "style": {
    "description": "Warm editorial minimalism for productivity software. A cream/ivory canvas (#faf7f2) with warm near-black ink (#1a1714) and warm greys (#8b8178) instead of the usual white + cold grey. Exactly ONE saturated accent, terracotta (#c4623d), used sparingly for the highest-signal elements only: the 'today' marker, the primary 'New event' button, and the live current-time line. Event blocks use a small, restrained, warm-forward palette of four muted families (terracotta / sage / dusty blue / amber) as soft tinted fills with a solid left accent bar and darkened family-colored text, never neon or fully saturated. The signature is a type pairing: a serif DISPLAY face (Fraunces) for the month title, date numerals, and section headers against a clean sans (Inter) for weekday labels, hour ticks, and event text. Hairlines are 1px in warm low-contrast greys; rhythm is generous and calm. The overall feel is a high-end paper planner rendered as software: legible above all, distinctive, and human.",
    "prompt": "Design a light calendar/scheduler on a warm IVORY canvas (#faf7f2), NOT white and NOT a cold-blue theme. Text is warm near-black (#1a1714) with warm-grey secondary labels (#8b8178). Use exactly ONE saturated accent, terracotta (#c4623d), and spend it only on the 'today' marker, the primary button, and the current-time line. Color-code events with four MUTED warm families (terracotta, sage #7a8a6f, dusty blue #6f8299, amber #cf9749) as soft tinted blocks with a solid 3px left accent bar and darkened family-colored text; never use neon or saturated fills. Pair a serif display face (Fraunces) for the month title / date numerals / section headers with a sans (Inter) for weekday labels, hour ticks, and event text. Keep 1px warm hairlines, generous spacing, and a calm paper-planner register. Do NOT use indigo/violet/blue, gradients, or centered-everything layouts."
  },
  "layout_and_structure": {
    "description": "A full-viewport desktop app in three regions: (1) a sticky top bar (brand mark + serif month title left; Today + week arrows; a right cluster of Day/Week/Month switcher, search, a terracotta 'New event' button, and an avatar), (2) a fixed 264px left sidebar (mini-month picker, 'My calendars' checklist, 'Up next' agenda), and (3) a main week view sharing a ~58px left hour gutter across three stacked rows: a 7-column day-header row, an all-day row that spans multi-day items, and a scrollable hourly time grid holding absolutely-positioned event blocks. Reflows: at ≤1023px the sidebar hides and the week grid goes full width; at <640px the week grid is replaced by a single-day timeline for today. The top bar is sticky; the time grid scrolls between the header and the viewport edge.",
    "prompts": [
      {
        "part": "Top bar",
        "prompt": "A sticky top bar (~68px, ivory at ~90% + backdrop blur, 1px bottom hairline). Left: a small terracotta rounded-square mark (an asterisk glyph) next to a serif month title where the month is ink and the year is a lighter weight ('July' + '2026'), then a 'Today' pill and ‹ › week-nav arrows. Push the rest right: a Day / Week / Month segmented switcher (the active segment is a raised panel chip), a search icon, a terracotta 'New event' button with a plus icon, and a circular avatar with initials."
      },
      {
        "part": "Left sidebar",
        "prompt": "A 264px left column (panel tint, right hairline). Top: a mini-month grid (Mon-first, weekday initials, today a filled terracotta circle, the

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Calendar UI: Warm Editorial Week Planner

- **Source:** `sergiomonteiro-atlas/design-prompts` (`calendar-ui-warm-editorial-week-planner`, pinned `6c609069`)
- **Category:** Calendar (mapped: `UI Components`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A warm editorial take on the calendar UI: an ivory week-planner scheduler with a serif month title, muted color-coded events, and a terracotta "today" marker. The layout is a full 7-day week time-grid (hourly rows, an all-day row, a live current-time line, and side-by-side blocks for conflicts) beside a left sidebar holding a mini-month picker, a "My calendars" color-dot checklist, and an "Up next" agenda. One warm accent (terracotta) over cream, four muted event families (terracotta, sage, dusty blue, amber), and a Fraunces-serif + Inter-sans pairing give it a "paper planner meets modern software" feel. Copy this calendar app design for any scheduler, booking tool, planning dashboard, or agenda view that wants to feel human and premium instead of cold and generic. Responsive: reflows to a single-day timeline on mobile.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#faf7f2`, `#1a1714`, `#8b8178`, `#c4623d`, `#7a8a6f`, `#6f8299`, `#cf9749`
- **Fonts:** `New event`, `My calendars`, `Up next` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Calendar UI: Warm Editorial Week Planner

> Category: Calendar  ·  Industry: General
> Auto-scaffolded from prompt [`calendar-ui-warm-editorial-week-planner`](../../prompts/calendar-ui-warm-editorial-week-planner/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm editorial minimalism for productivity software. A cream/ivory canvas (#faf7f2) with warm near-black ink (#1a1714) and warm greys (#8b8178) instead of the usual white + cold grey. Exactly ONE saturated accent, terracotta (#c4623d), used sparingly for the highest-signal elements only: the 'today' marker, the primary 'New event' button, and the live current-time line. Event blocks use a small, restrained, warm-forward palette of four muted families (terracotta / sage / dusty blue / amber) as soft tinted fills with a solid left accent bar and darkened family-colored text, never neon or fully saturated. The signature is a type pairing: a serif DISPLAY face (Fraunces) for the month title, date numerals, and section headers against a clean sans (Inter) for weekday labels, hour ticks, and event text. Hairlines are 1px in warm low-contrast greys; rhythm is generous and calm. The overall feel is a high-end paper planner rendered as software: legible above all, distinctive, and human.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#faf7f2`
- `#1a1714`
- `#8b8178`
- `#c4623d`
- `#7a8a6f`
- `#6f8299`
- `#cf9749`

## 3. Typography

- `New event`
- `My calendars`
- `Up next`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a light calendar/scheduler on a warm IVORY canvas (#faf7f2), NOT white and NOT a cold-blue theme. Text is warm near-black (#1a1714) with warm-grey secondary labels (#8b8178). Use exactly ONE saturated accent, terracotta (#c4623d), and spend it only on the 'today' marker, the primary button, and the current-time line. Color-code events with four MUTED warm families (terracotta, sage #7a8a6f, dusty blue #6f8299, amber #cf9749) as soft tinted blocks with a solid 3px left accent bar and darkened family-colored text; never use ne
