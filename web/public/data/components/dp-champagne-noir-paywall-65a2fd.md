# Champagne Noir Paywall (`dp-champagne-noir-paywall-65a2fd`)

> A premium dark subscription paywall: champagne/gold accents on near-black, an italic-serif value headline, a Free-vs-Pro feature table, a yearly(best-value)/monthly plan toggle, and a gold…

## Metadata
- **ID:** `dp-champagne-noir-paywall-65a2fd`
- **Slug:** `champagne-noir-paywall-65a2fd`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/champagne-noir-paywall-65a2fd/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A premium dark subscription paywall: champagne/gold accents on near-black, an italic-serif value headline, a Free-vs-Pro feature table, a yearly(best-value)/monthly plan toggle, and a gold "Start free trial" CTA.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/champagne-noir-paywall-65a2fd/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/champagne-noir-paywall-65a2fd/DESIGN.md`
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
  "summary": "A luxe, trustworthy mobile subscription / premium-upgrade PAYWALL on near-black with champagne-gold accents: a brand + 'PRO' lockup with a close button, an editorial italic-serif value headline + subhead, a Free-vs-Pro feature comparison table with gold checks, two plan cards (Yearly with a 'Best value / save %' badge + selected state, and Monthly), a prominent gold 'Start free trial' CTA, a trust line, and small legal/restore footer links. Reads premium, not pushy.",
  "style": {
    "description": "Premium champagne / 'Champagne Noir': deep charcoal near-black + gold-to-champagne gradient accent, editorial serif display.",
    "prompt": "Deep charcoal near-black frame (#080706 / #0c0b0a / #161412 / #211d18 layers) with a warm gold→champagne gradient accent (champagne #f6e6bd → gold #d9b25f → brass #b98f3e); cream text #f4ecdd, warm-neutral mute #9b8f7c; gold-hairline dividers + a subtle gold radial top glow; the CTA carries a metallic top sheen (brushed-gold feel). Fonts: Cormorant Garamond (refined serif display, italic accent on a key word) + Plus Jakarta Sans (body/CTA). NO orange, NO green, NO slop-indigo — gold is the only accent."
  },
  "layout_and_structure": {
    "description": "Single mobile paywall, vertical: top bar, headline + subhead, comparison table, plan cards, CTA, trust line, footer links.",
    "prompts": [
      {"part": "Top bar", "prompt": "A brand logo tile + a gold 'PRO' pill on the left, a close (×) on the right."},
      {"part": "Headline", "prompt": "An editorial serif headline with one word in italic gold accent (e.g. 'Unlock your deepest focus.'), and a muted 1-2 line subhead."},
      {"part": "Comparison table", "prompt": "A 'What you get' matrix: feature rows with Free vs Pro columns; Pro = gold checkmarks, Free = muted dashes/checks."},
      {"part": "Plan cards", "prompt": "Two selectable plan cards: Yearly (with a 'Best value' badge + 'save %', a per-month price, a strikethrough anchor, billed-annually note, and a selected gold radio) and Monthly (price + radio). One is pre-selected."},
      {"part": "Primary CTA", "prompt": "A full-width gold gradient 'Start 7-day free trial' button (dark label), with a small 'Free for 7 days, then $X/year' line beneath."},
      {"part": "Trust + footer", "prompt": "A 'loved by 200k+' trust line with a small icon; a footer row of muted links: Terms · Privacy · Restore."}
    ]
  },
  "special_ui_components": [
    {"component": "Free-vs-Pro matrix", "description": "Feature comparison.", "prompt": "A two-column comparison table (Free / Pro) with gold check glyphs on the Pro side and muted marks on Free."},
    {"component": "Plan toggle cards", "description": "Yearly vs monthly.", "prompt": "Two bordered plan cards with radio selectors; the yearly card carries a 'Best value' badge and a selected gold ring."}
  ],
  "special_notes": "Gold is the only accent. Keep pricing math consistent (per-month = annual/12; verify the 'save %'). Editorial serif for the one headline, clean sans elsewhere. Responsive at 360/768."
}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Champagne Noir Paywall

- **Source:** `sergiomonteiro-atlas/design-prompts` (`champagne-noir-paywall-65a2fd`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A premium dark subscription paywall: champagne/gold accents on near-black, an italic-serif value headline, a Free-vs-Pro feature table, a yearly(best-value)/monthly plan toggle, and a gold "Start free trial" CTA.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#080706`, `#0c0b0a`, `#161412`, `#211d18`, `#f6e6bd`, `#d9b25f`, `#b98f3e`, `#f4ecdd`, `#9b8f7c`
- **Fonts:** `Champagne Noir`, `Start free trial` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Champagne Noir Paywall

> Category: Pricing Pages  ·  Industry: General
> Auto-scaffolded from prompt [`champagne-noir-paywall-65a2fd`](../../prompts/champagne-noir-paywall-65a2fd/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Premium champagne / 'Champagne Noir': deep charcoal near-black + gold-to-champagne gradient accent, editorial serif display.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#080706`
- `#0c0b0a`
- `#161412`
- `#211d18`
- `#f6e6bd`
- `#d9b25f`
- `#b98f3e`
- `#f4ecdd`
- `#9b8f7c`

## 3. Typography

- `Champagne Noir`
- `Start free trial`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Deep charcoal near-black frame (#080706 / #0c0b0a / #161412 / #211d18 layers) with a warm gold→champagne gradient accent (champagne #f6e6bd → gold #d9b25f → brass #b98f3e); cream text #f4ecdd, warm-neutral mute #9b8f7c; gold-hairline dividers + a subtle gold radial top glow; the CTA carries a metallic top sheen (brushed-gold feel). Fonts: Cormorant Garamond (refined serif display, italic accent on a key word) + Plus Jakarta Sans (body/CTA). NO orange, NO green, NO slop-indigo — gold is the only accent.

## 5. Layout

Single mobile paywall, vertical: top bar, headline + subhead, comparison table, plan cards, CTA, trust line, footer links.

## 6. Components

- **Free-vs-Pro matrix** — Feature comparison.
- **Plan toggle cards** — Yearly vs monthly.

## 7. Motion

_REVIEW: none captured._

## 8. Voice & Brand

A premium dark subscription paywall: champagne/gold accents on near-black, an italic-serif value headline, a Free-vs-Pro feature table, a yearly(best-value)/monthly plan toggle, and a gold "Start free trial" CTA.

## 9. Anti-patterns

Gold is the only accent. Keep pricing math consistent (per-month = annual/12; verify the 'save %'). Editorial serif for the one headline, clean sans elsewhere. Responsive at 360/768.

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
