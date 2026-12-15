# Editorial Music Player (Now Playing) (`dp-editorial-music-player-now-playing`)

> A high-contrast editorial "Now Playing" mobile music player: a light cream top with a warm sunset gradient album art, bold track title + scrubber, dark high-contrast transport controls on…

## Metadata
- **ID:** `dp-editorial-music-player-now-playing`
- **Slug:** `editorial-music-player-now-playing`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/editorial-music-player-now-playing/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A high-contrast editorial "Now Playing" mobile music player: a light cream top with a warm sunset gradient album art, bold track title + scrubber, dark high-contrast transport controls on cream circles, over a deep forest-green "Up Next" playlist with a coral now-playing highlight.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/editorial-music-player-now-playing/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/editorial-music-player-now-playing/DESIGN.md`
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
  "summary": "A high-contrast editorial 'Now Playing' mobile music player: a light cream top half with a warm sunset-gradient album art, a bold track title, a scrubber, and dark high-contrast transport controls on cream circles, sitting over a deep forest-green 'Up Next' playlist with a coral now-playing highlight. Warm, legible, and deliberately not the cliche dark-neumorphic-purple player.",
  "style": {
    "description": "Warm editorial duotone: light cream 'now playing' over a deep forest-green playlist, one warm-coral accent, flat with restrained depth (no neumorphism).",
    "prompt": "Two stacked zones: a light cream top (#fbf6ec / sand #efe6d3) for 'now playing', and a deep forest-green panel (#16261f / moss #1f3a2e) for the playlist. ONE warm accent: coral #ff6a4d (-> #ff8a6e), with a gold #f2b441 highlight; NO indigo/violet/blue. Controls are solid and HIGH-CONTRAST (dark glyphs on cream circles, white on the dark play button) — never dark-on-dark. Flat with restrained shadow depth, not neumorphism. Fonts: Sora (display, track title) + Inter (UI/body). Every control clearly readable and optically centered."
  },
  "layout_and_structure": {
    "description": "Single mobile screen, two zones: status bar + top nav, album art, track meta, scrubber, transport controls, volume, then a dark 'Up Next' playlist.",
    "prompts": [
      {"part": "Top bar", "prompt": "Status bar; a row with a circular chevron-down (collapse), a centered 'PLAYING FROM' eyebrow + playlist name, and a circular '...' menu."},
      {"part": "Album art", "prompt": "A large rounded square with a warm sunset gradient (coral -> deep) and faint concentric rings radiating from a center dot — distinctive, ties to the coral accent."},
      {"part": "Track meta", "prompt": "Bold Sora track title (~24px, dark) + a muted artist/album subtitle; a circular coral like button on the right."},
      {"part": "Scrubber", "prompt": "A thin track with a filled coral portion and a draggable knob at the playhead; elapsed (left) and total (right) times below."},
      {"part": "Transport controls", "prompt": "A centered row on cream circles: shuffle, previous, a large dark circular play/pause (white triangle, intentional optical offset), next, repeat. All high-contrast and readable."},
      {"part": "Volume", "prompt": "A volume row with a low/high speaker icon at each end and a coral-thumb slider."},
      {"part": "Up Next playlist", "prompt": "A deep forest-green panel with an 'Up Next' header + a coral 'Queue' action; rows of upcoming tracks (thumbnail + title + artist + duration), the now-playing row highlighted with a coral title + subtle tint."}
    ]
  },
  "special_ui_components": [
    {"component": "Sunset gradient album art", "description": "The warm hero artwork.", "prompt": "A rounded-square album cover built from a warm coral-to-deep radial/linear gradient with faint concentric rings and a center dot; no photo needed."},
    {"component": "High-contrast transport row", "description": "Readable playback controls.", "prompt": "Transport icons as dark glyphs on cream circles, with a single large dark play button (white triangle); every control must read at a glance — no low-contrast or dark-on-dark."}
  ],
  "special_notes": "High contrast everywhere (no dark-on-dark controls). Keep the accent warm coral, never indigo/violet/blue. Optically center every icon. Real mobile-screen proportions (~390px-wide phone)."
}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Editorial Music Player (Now Playing)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`editorial-music-player-now-playing`, pinned `6c609069`)
- **Category:** Mobile Apps (mapped: `Layouts`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A high-contrast editorial "Now Playing" mobile music player: a light cream top with a warm sunset gradient album art, bold track title + scrubber, dark high-contrast transport controls on cream circles, over a deep forest-green "Up Next" playlist with a coral now-playing highlight.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#fbf6ec`, `#efe6d3`, `#16261f`, `#1f3a2e`, `#ff6a4d`, `#ff8a6e`, `#f2b441`
- **Fonts:** `Now Playing`, `Up Next` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Editorial Music Player (Now Playing)

> Category: Mobile Apps  ·  Industry: General
> Auto-scaffolded from prompt [`editorial-music-player-now-playing`](../../prompts/editorial-music-player-now-playing/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm editorial duotone: light cream 'now playing' over a deep forest-green playlist, one warm-coral accent, flat with restrained depth (no neumorphism).

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#fbf6ec`
- `#efe6d3`
- `#16261f`
- `#1f3a2e`
- `#ff6a4d`
- `#ff8a6e`
- `#f2b441`

## 3. Typography

- `Now Playing`
- `Up Next`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Two stacked zones: a light cream top (#fbf6ec / sand #efe6d3) for 'now playing', and a deep forest-green panel (#16261f / moss #1f3a2e) for the playlist. ONE warm accent: coral #ff6a4d (-> #ff8a6e), with a gold #f2b441 highlight; NO indigo/violet/blue. Controls are solid and HIGH-CONTRAST (dark glyphs on cream circles, white on the dark play button) — never dark-on-dark. Flat with restrained shadow depth, not neumorphism. Fonts: Sora (display, track title) + Inter (UI/body). Every control clearly readable and optically centered.

## 5. Layout

Single mobile screen, two zones: status bar + top nav, album art, track meta, scrubber, transport controls, volume, then a dark 'Up Next' playlist.

## 6. Components

- **Sunset gradient album art** — The warm hero artwork.
- **High-contrast transport row** — Readable playback controls.

## 7. Motion

_REVIEW: none captured._

## 8. Voice & Brand

A high-contrast editorial "Now Playing" mobile music player: a light cream top with a warm sunset gradient album art, bold track title + scrubber, dark high-contrast transport controls on cream circles, over a deep forest-green "Up Next" playlist with a coral now-playing highlight.

## 9. Anti-patterns

High contrast everywhere (no dark-on-dark controls). Keep the accent warm coral, never indigo/violet/blue. Optically center every icon. Real mobile-screen proportions (~390px-wide phone).

---
*Recom
