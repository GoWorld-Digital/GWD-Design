# Claymorphism Mobile App: Pastel Habit Tracker Home (`dp-claymorphism-mobile-app-pastel-habit-tracker-home`)

> A light claymorphism mobile app home screen for a friendly habit and wellness tracker. Soft, inflated pastel "clay" cards (sage, peach, butter-yellow, sky-blue) on a cool cream-grey ground,…

## Metadata
- **ID:** `dp-claymorphism-mobile-app-pastel-habit-tracker-home`
- **Slug:** `claymorphism-mobile-app-pastel-habit-tracker-home`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/claymorphism-mobile-app-pastel-habit-tracker-home/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A light claymorphism mobile app home screen for a friendly habit and wellness tracker. Soft, inflated pastel "clay" cards (sage, peach, butter-yellow, sky-blue) on a cool cream-grey ground, with the signature dual soft shadow plus inset highlight that makes every surface look puffy. A rounded Nunito type scale, a tracked-caps date over a single bold greeting, a sage progress hero card with a rounded-cap progress bar and a streak chip, two puffy stat tiles, a scannable habit list with clear done-versus-pending toggle states, and an in-flow floating tab bar with a raised peach round add button. Light mode, real phone proportions, no dark neumorphism and no purple gradient. Reusable for any friendly consumer app home (habit, wellness, mood, budgeting, language learning).

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/claymorphism-mobile-app-pastel-habit-tracker-home/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/claymorphism-mobile-app-pastel-habit-tracker-home/DESIGN.md`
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
  "summary": "A polished LIGHT CLAYMORPHISM mobile app home screen for a friendly habit and wellness tracker ('Sprout'). Real ~390px phone proportions on a cool cream-grey clay ground, built entirely from soft, inflated pastel 'clay' surfaces. Top: an iOS status bar, then a small tracked-caps date eyebrow over a single bold greeting ('Good morning, Mara') with a puffy circular avatar tile (small peach notification dot). A sage-green progress hero card shows 'TODAY'S PROGRESS / 4 of 6 habits', a rounded-cap progress bar, an encouraging streak line, and a small clay streak chip (flame + 12). Below, two puffy stat tiles (a sky-blue brain icon '18 min Mindfulness', a butter-yellow drop '5 / 8 cups Water Intake'). Then a 'Today's habits' list of clay rows, each = a pastel rounded icon tile + title + meta + a right-side toggle (a raised sage check for done, a clearly-ringed inset well for pending). It closes on an in-flow floating pill tab bar (Home / Habits / Stats / Profile) with a raised peach round '+' quick-add button lifted above the bar. Everything uses the claymorphism dual-soft-shadow + inset recipe to look inflated and tactile. Light mode; deliberately NOT dark neumorphism and NO purple gradient.",
  "style": {
    "description": "Light claymorphism / soft inflated pastel UI. A cool cream-grey clay ground, harmonized low-saturation pastels (sage, peach, butter, sky), very large corner radii, a rounded geometric sans, and the signature clay shadow (outer soft drop + outer white highlight + inset pair) so every card and icon reads as puffy and inflated. Charcoal text, never pure black. Left-aligned, calm, friendly.",
    "prompt": "Design a LIGHT claymorphism mobile screen. Ground: cool cream-grey #eef0f5; card surface #f6f7fb (slightly lighter than the ground so the puffiness reads). Palette is harmonized low-saturation pastels, NO purple/indigo anywhere: sage #bfe3c6 (text #3f6b48), peach #ffd9c2 (text #a4593a), butter #ffe9b0 (text #8a6d1f), sky #c9e4f6 (text #3a6a8a); ink text #3a3f4a, muted #8a90a0. Tinted cards/icons pair the pastel fill with its darker shade for legible text (contrast >= 4.5:1). Font: Nunito (800 for greetings/metric numbers, 700 for card titles, 600 tracked labels/meta, 400-500 body). Very large radii: hero card 34px, standard cards 26px, icon tiles 20px, pills 18px, avatars/circles 50%. THE CORE is the clay shadow on every raised surface = an outer soft drop bottom-right (e.g. 10px 12px 24px rgba(163,170,190,.45)) + an outer white highlight top-left (-8px -8px 20px rgba(255,255,255,.9)) + an inset pair (inset -3px -3px 8px rgba(163,170,190,.28), inset 4px 4px 8px rgba(255,255,255,.75)) so it looks inflated. Tinted cards swap the grey drop for a same-hue tinted drop. Pressed/progress states use pure inset (sunken) clay. Keep it light, tactile, calm; NEVER dark neumorphism, NEVER a purple gradient.",
    "prompts": []
  },
  "layout_and_structure": {
    "description": "A single vertical mobile home screen in natural document flow (no fixed overlay clipping content): status bar, header (date eyebrow + single greeting + avatar), sage progress hero card, a two-up stat-tile row, a 'Today's habits' list of clay rows, and an in-flow floating tab bar with a raised '+' FAB. Real ~390-430px phone width, 20px side padding, 16px gaps.",
    "prompts": [
      {
        "part": "Status bar",
        "prompt": "A light iOS-style status bar: time left (9:41), signal / wifi / battery glyphs right, in muted charcoal."
      },
      {
        "part": "Header",
        "prompt": "Left: a small tracked all-caps date eyebrow ('TUESDAY · JULY 9') in muted grey above a single bold Nunito-800 greeting ('Good morning, Mara'). ONE greeting only, never doubled. Right: a puffy circular avatar tile (clay-raised) with a tiny peach notification dot."
      },
      {
        "part": "Progress hero card",
        "prompt": "A large sage-green (#bfe3c6) clay card with a same-hue tinted drop shadow. Inside: a tracked-caps eyebrow 'TODAY'S PROGRESS', a big Nunito-800 '4 of 6 habits', a rounded-cap progress bar (~67% filled in a deeper sage on a pale track), an encouraging line ('You're on a 12-day streak, keep it up.'), and a small clay pill chip bottom-right with a flame glyph + '12'."
      },
      {
        "part": "Stat tiles",
        "prompt": "A two-column row of puffy white clay tiles. Each = a pastel rounded icon tile top-left (tile 1: sky-blue brain), a big Nunito-800 metric ('18 min'), and a muted label ('Mindfulness'). Tile 2: butter-yellow water-drop icon, '5 / 8 cups', 'Water Intake'."
      },
      {
        "part": "Today's habits list",
        "prompt": "A section label 'Today's habits' (Nunito-700), then a vertical list of clay rows. Each row = a pastel rounded icon tile (peach stretch, sky book, butter drop, sage walk), a bold habit title, a muted meta line ('8:00 AM · Done', 'Daily Goal', '5 / 8 glasses completed', '6:30 PM · 30 mins'), and a right-side toggle. Toggle states must be obvio

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Claymorphism Mobile App: Pastel Habit Tracker Home

- **Source:** `sergiomonteiro-atlas/design-prompts` (`claymorphism-mobile-app-pastel-habit-tracker-home`, pinned `6c609069`)
- **Category:** Mobile Apps (mapped: `Layouts`)
- **Industry:** Health & Wellness
- **Author:** Zhou Jason
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A light claymorphism mobile app home screen for a friendly habit and wellness tracker. Soft, inflated pastel "clay" cards (sage, peach, butter-yellow, sky-blue) on a cool cream-grey ground, with the signature dual soft shadow plus inset highlight that makes every surface look puffy. A rounded Nunito type scale, a tracked-caps date over a single bold greeting, a sage progress hero card with a rounded-cap progress bar and a streak chip, two puffy stat tiles, a scannable habit list with clear done-versus-pending toggle states, and an in-flow floating tab bar with a raised peach round add button. Light mode, real phone proportions, no dark neumorphism and no purple gradient. Reusable for any friendly consumer app home (habit, wellness, mood, budgeting, language learning).

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#eef0f5`, `#f6f7fb`, `#bfe3c6`, `#3f6b48`, `#ffd9c2`, `#a4593a`, `#ffe9b0`, `#8a6d1f`, `#c9e4f6`, `#3a6a8a`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Claymorphism Mobile App: Pastel Habit Tracker Home

> Category: Mobile Apps  ·  Industry: Health & Wellness
> Auto-scaffolded from prompt [`claymorphism-mobile-app-pastel-habit-tracker-home`](../../prompts/claymorphism-mobile-app-pastel-habit-tracker-home/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Light claymorphism / soft inflated pastel UI. A cool cream-grey clay ground, harmonized low-saturation pastels (sage, peach, butter, sky), very large corner radii, a rounded geometric sans, and the signature clay shadow (outer soft drop + outer white highlight + inset pair) so every card and icon reads as puffy and inflated. Charcoal text, never pure black. Left-aligned, calm, friendly.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#eef0f5`
- `#f6f7fb`
- `#bfe3c6`
- `#3f6b48`
- `#ffd9c2`
- `#a4593a`
- `#ffe9b0`
- `#8a6d1f`
- `#c9e4f6`
- `#3a6a8a`
- `#3a3f4a`
- `#8a90a0`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a LIGHT claymorphism mobile screen. Ground: cool cream-grey #eef0f5; card surface #f6f7fb (slightly lighter than the ground so the puffiness reads). Palette is harmonized low-saturation pastels, NO purple/indigo anywhere: sage #bfe3c6 (text #3f6b48), peach #ffd9c2 (text #a4593a), butter #ffe9b0 (text #8a6d1f), sky #c9e4f6 (text #3a6a8a); ink text #3a3f4a, muted #8a90a0. Tinted cards/icons pair the pastel fill with its darker shade for legible text (contrast >= 4.5:1). Font: Nunito (800 for greetings/metric numbers, 700 for card titles, 600 tracked labels/meta, 400-500 body). Very large radii: hero card 34px, standard cards 26px, icon tiles 20px, pills 18px, avatars/circles 50%. THE CORE is the clay shadow on every raised surface = an outer soft drop bottom-right (e.g. 10px 12px 24px rgba(163,170,190,.45)) + an outer white highlight top-left (-8px -8px 20px rgba(255,255,255,.9)) +  …

## 5. Layout

A single vertical mobile home screen in natural document flow (no fixed overlay clipping content): status bar, header (date ey
