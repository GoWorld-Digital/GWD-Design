# Sunset Glow Wordmark Mega Footer (`dp-sunset-glow-wordmark-mega-footer`)

> A dark mega footer with a radial orange-to-magenta sunset glow, a giant gradient wordmark, newsletter capture, three link columns, and a legal bar.

## Metadata
- **ID:** `dp-sunset-glow-wordmark-mega-footer`
- **Slug:** `sunset-glow-wordmark-mega-footer`
- **Status:** `REFERENCE`
- **Section:** `components` (components, blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/sunset-glow-wordmark-mega-footer/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A dark mega footer with a radial orange-to-magenta sunset glow, a giant gradient wordmark, newsletter capture, three link columns, and a legal bar.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/sunset-glow-wordmark-mega-footer/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/sunset-glow-wordmark-mega-footer/DESIGN.md`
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
{"summary": "Build a dark, full-bleed website mega-footer with a radial sunset glow, an oversized gradient wordmark, an email newsletter capture, three sitelink columns, and a legal/social bar.", "style": "Near-black ink base #0a0608. Signature radial 'sunset glow' anchored low-center: warm core #ffa23a fading through #ff7322, #ff4a2a, magenta #ed2a7e, deep plum #7a1648, into #1b0a14 then #0a0608. Accent gradients use ember #ff6a2c, flare #ff8a3d, rose #ff4d8d, magenta #e8228e (subscribe button is a flare->rose linear gradient; link underlines sweep #ff8a3d->#ff4d8d). Fonts via Google Fonts: Space Grotesk (display, headings, wordmark) + Inter (body, links). Mood: cinematic, warm, premium. Text is white at graded opacities (white/90 body, white/65 muted, white/60 column heads). Subtle 5% fractal-noise grain over the glow; a soft blurred glow-bloom highlight behind the wordmark.", "layout_and_structure": "Frameless, full-width footer; inner content centered in a max-width 1280px container with px-6 (sm px-10) gutters. Top region is a 12-col grid: brand+newsletter block spans 5 cols on the left, three sitelink columns span the remaining 7 cols (each column is one third). Below that, a giant centered/left wordmark spanning the width. At the bottom, a legal bar separated by a top hairline (white/15). Desktop: brand-left, 3 columns right, wordmark large left-aligned, legal bar as a single horizontal row. Tablet (sm): newsletter full width, the 3 columns become a 3-up row. Mobile (<640px): single column; the 3 sitelink groups collapse into tap-to-expand accordions (plus/minus icons), first column open by default for crawlability; wordmark center-aligned and fluid (18.5vw); legal items stack. A dark gradient scrim sits under the legal bar (transparent->ink) so the divider and legal text stay legible over the bright glow and wordmark descenders.", "special_ui_components": "Newsletter: pill-shaped capture with an envelope icon, email input (italic placeholder you@studio.com), and a gradient 'Subscribe' button with an arrow icon, plus a 'No spam. Unsubscribe anytime.' microcopy line and a 'New prompts, every Friday.' label. Three link columns with uppercase wide-tracked heads (Product, Resources, Company), each link with an animated gradient underline on hover. Oversized gradient-clipped wordmark (white->cream fade) over the glow. Legal bar: copyright, Privacy/Terms/Status links, and a row of four circular social chips (X, GitHub, Discord, YouTube) that lift on hover. A small top context bar with logo, nav, and an 'Open canvas' pill.", "special_notes": "Frameless: render the bare footer section only, no browser chrome or device mockup. Full-bleed background glow edge to edge while content stays in the 1280px container. The radial glow must be anchored low-center (at 50% 120%) so the brightest point sits below the fold and blooms upward. Keep all legal/footer text WCAG-legible by darkening the area beneath it with the ink scrim. Use the warm ember/magenta sunset palette exactly; do NOT default to generic indigo/violet AI-slop gradients. No em-dashes in any copy."}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Sunset Glow Wordmark Mega Footer

- **Source:** `sergiomonteiro-atlas/design-prompts` (`sunset-glow-wordmark-mega-footer`, pinned `6c609069`)
- **Category:** Forms & Contact (mapped: `Forms`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A dark mega footer with a radial orange-to-magenta sunset glow, a giant gradient wordmark, newsletter capture, three link columns, and a legal bar.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#0a0608`, `#ffa23a`, `#ff7322`, `#ff4a2a`, `#ed2a7e`, `#7a1648`, `#1b0a14`, `#ff6a2c`, `#ff8a3d`, `#ff4d8d`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Sunset Glow Wordmark Mega Footer

> Category: Forms & Contact  ·  Industry: General
> Auto-scaffolded from prompt [`sunset-glow-wordmark-mega-footer`](../../prompts/sunset-glow-wordmark-mega-footer/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Near-black ink base #0a0608. Signature radial 'sunset glow' anchored low-center: warm core #ffa23a fading through #ff7322, #ff4a2a, magenta #ed2a7e, deep plum #7a1648, into #1b0a14 then #0a0608. Accent gradients use ember #ff6a2c, flare #ff8a3d, rose #ff4d8d, magenta #e8228e (subscribe button is a flare->rose linear gradient; link underlines sweep #ff8a3d->#ff4d8d). Fonts via Google Fonts: Space Grotesk (display, headings, wordmark) + Inter (body, links). Mood: cinematic, warm, premium. Text is white at graded opacities (white/90 body, white/65 muted, white/60 column heads). Subtle 5% fractal-noise grain over the glow; a soft blurred glow-bloom highlight behind the wordmark.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#0a0608`
- `#ffa23a`
- `#ff7322`
- `#ff4a2a`
- `#ed2a7e`
- `#7a1648`
- `#1b0a14`
- `#ff6a2c`
- `#ff8a3d`
- `#ff4d8d`
- `#e8228e`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

_REVIEW: none captured._

## 8. Voice & Brand

A dark mega footer with a radial orange-to-magenta sunset glow, a giant gradient wordmark, newsletter capture, three link columns, and a legal bar.

## 9. Anti-patterns

Frameless: render the bare footer section only, no browser chrome or device mockup. Full-bleed background glow edge to edge while content stays in the 1280px container. The radial glow must be anchored low-center (at 50% 120%) so the brightest point sits below the fold and blooms upward. Keep all legal/footer text WCAG-legible by darkening the area beneath it with the ink scrim. Use the warm ember/magenta sunset palette exactly; do NOT default to generic indigo/violet AI-slop gradients. No
