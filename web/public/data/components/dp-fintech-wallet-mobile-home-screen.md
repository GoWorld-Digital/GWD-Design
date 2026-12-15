# Fintech Wallet — Mobile Home Screen (`dp-fintech-wallet-mobile-home-screen`)

> A mobile fintech wallet home screen: a teal gradient hero with a frosted balance card, four quick-action buttons, and a clean recent-activity list, on an off-white sheet with a center-FAB…

## Metadata
- **ID:** `dp-fintech-wallet-mobile-home-screen`
- **Slug:** `fintech-wallet-mobile-home-screen`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/fintech-wallet-mobile-home-screen/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A mobile fintech wallet home screen: a teal gradient hero with a frosted balance card, four quick-action buttons, and a clean recent-activity list, on an off-white sheet with a center-FAB tab bar.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/fintech-wallet-mobile-home-screen/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/fintech-wallet-mobile-home-screen/DESIGN.md`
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
  "summary": "A polished mobile fintech wallet home screen: a teal gradient hero with a greeting + frosted glass balance card, a row of four quick-action buttons (Send/Request/Transfer/More), an off-white sheet overlapping the hero with available funds + a recent-activity transaction list, and a bottom tab bar with a center FAB. Premium, trustworthy, not generic.",
  "style": {
    "description": "Flat-teal fintech: a teal gradient hero on an off-white sheet, mint accent numerals, neutral ink text, frosted-glass card with inset highlight.",
    "prompt": "Teal hero gradient (#14b896 -> #07795f) on an off-white sheet (#eef0ef / #e9ebea). Mint accent for positive numerals (#0aa886), neutral ink text (#1d2722 / #5b6b64), warm amber notification dot (#ffd166), green for income (#16a34a). A frosted-glass balance card with an inset top highlight creates depth; the off-white sheet overlaps the gradient hero for layered depth (not template flatness). Font: Plus Jakarta Sans (400-800). Real iPhone framing: status bar, home indicator, bottom tab bar with a raised center FAB (ring-4)."
  },
  "layout_and_structure": {
    "description": "Single mobile home screen: status bar, greeting + avatar, balance card, quick actions, off-white sheet with available funds + transaction list, bottom tab bar with center FAB.",
    "prompts": [
      {"part": "Header", "prompt": "Status bar; a 'Good morning,' line + bold user name (white on the teal hero), and a circular avatar with a notification dot whose ring matches the hero."},
      {"part": "Balance card", "prompt": "A frosted-glass card on the hero: 'Total balance' label, a large ~32px balance figure, a small change pill (e.g. up 2.4% MTD), masked card number, and card tier."},
      {"part": "Quick actions", "prompt": "Four equal frosted buttons in a row: Send, Request, Transfer, More, each an icon over a SOLID white semibold label (with a subtle text-shadow for legibility on the gradient)."},
      {"part": "Activity sheet", "prompt": "An off-white sheet overlapping the hero: 'Available funds' (mint figure) + 'Spent this month', then 'Recent activity' with a 'See all' link and rows of transaction tiles (icon + name + relative time, amount right-aligned; income green, expenses ink). Give 2-3 categories distinct tints so the list scans."},
      {"part": "Tab bar", "prompt": "A 5-item bottom tab bar (Home, Stats, [center FAB], Cards, More) on a fixed equal grid; the center FAB is raised and accent-filled."}
    ]
  },
  "special_ui_components": [
    {"component": "Frosted balance card", "description": "Glassmorphic card on the gradient.", "prompt": "A translucent white card over the teal hero with a subtle inset top highlight and soft shadow, holding the balance + meta."},
    {"component": "Center-FAB tab bar", "description": "Raised primary action.", "prompt": "A bottom tab bar whose middle slot is a raised, accent-filled circular FAB with a light ring, breaking the bar line."}
  ],
  "special_notes": "Keep one consistent date format. Make quick-action labels solid white (not low-opacity). Real mobile proportions (~390px-wide phone)."
}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Fintech Wallet — Mobile Home Screen

- **Source:** `sergiomonteiro-atlas/design-prompts` (`fintech-wallet-mobile-home-screen`, pinned `6c609069`)
- **Category:** Mobile Apps (mapped: `Layouts`)
- **Industry:** Finance & Crypto
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A mobile fintech wallet home screen: a teal gradient hero with a frosted balance card, four quick-action buttons, and a clean recent-activity list, on an off-white sheet with a center-FAB tab bar.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#14b896`, `#07795f`, `#eef0ef`, `#e9ebea`, `#0aa886`, `#1d2722`, `#5b6b64`, `#ffd166`, `#16a34a`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Fintech Wallet — Mobile Home Screen

> Category: Mobile Apps  ·  Industry: Finance & Crypto
> Auto-scaffolded from prompt [`fintech-wallet-mobile-home-screen`](../../prompts/fintech-wallet-mobile-home-screen/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Flat-teal fintech: a teal gradient hero on an off-white sheet, mint accent numerals, neutral ink text, frosted-glass card with inset highlight.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#14b896`
- `#07795f`
- `#eef0ef`
- `#e9ebea`
- `#0aa886`
- `#1d2722`
- `#5b6b64`
- `#ffd166`
- `#16a34a`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Teal hero gradient (#14b896 -> #07795f) on an off-white sheet (#eef0ef / #e9ebea). Mint accent for positive numerals (#0aa886), neutral ink text (#1d2722 / #5b6b64), warm amber notification dot (#ffd166), green for income (#16a34a). A frosted-glass balance card with an inset top highlight creates depth; the off-white sheet overlaps the gradient hero for layered depth (not template flatness). Font: Plus Jakarta Sans (400-800). Real iPhone framing: status bar, home indicator, bottom tab bar with a raised center FAB (ring-4).

## 5. Layout

Single mobile home screen: status bar, greeting + avatar, balance card, quick actions, off-white sheet with available funds + transaction list, bottom tab bar with center FAB.

## 6. Components

- **Frosted balance card** — Glassmorphic card on the gradient.
- **Center-FAB tab bar** — Raised primary action.

## 7. Motion

_REVIEW: none captured._

## 8. Voice & Brand

A mobile fintech wallet home screen: a teal gradient hero with a frosted balance card, four quick-action buttons, and a clean recent-activity list, on an off-white sheet with a center-FAB tab bar.

## 9. Anti-patterns

Keep one consistent date format. Make quick-action labels solid white (not low-opacity). Real mobile proportions (~390px-wide phone).

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this sty
