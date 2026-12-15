# Skeuomorphism Music Player: Tactile Leather and Brass Now Playing UI (`dp-skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui`)

> A dark, tactile skeuomorphism mobile now-playing music player ("RESONANT"). A brushed graphite and gunmetal chassis frames an inset screen: an embossed metal back and options chip flank a…

## Metadata
- **ID:** `dp-skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui`
- **Slug:** `skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A dark, tactile skeuomorphism mobile now-playing music player ("RESONANT"). A brushed graphite and gunmetal chassis frames an inset screen: an embossed metal back and options chip flank a brass "NOW PLAYING" label; a glossy dusk-gradient album panel (copper to oxblood) has a real diagonal sheen, a thin brass frame, and a vinyl disc peeking from the edge; the track title sits in warm off-white over a muted artist and a brass-lit heart chip. A debossed dark scrubber carries a brass fill and a knurled metal thumb between amber LED-style elapsed and remaining digits. The transport row lives on a cognac-leather panel with a dashed brass stitch: embossed metal shuffle, previous, next, and repeat buttons around a large raised brass play knob. Everything is top-lit with real drop and inset shadows, subtle grain, and machined bevels: unmistakably skeuomorphic, and deliberately not flat, not pastel, not glassmorphism, not neumorphism. Reusable for any tactile player (music, podcast, audiobook, radio).

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui/DESIGN.md`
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
  "summary": "A polished DARK SKEUOMORPHISM mobile now-playing music player ('RESONANT') built entirely from realistic physical materials and depth, the opposite of flat design. Real ~400px phone proportions: a brushed graphite/gunmetal chassis (radius 34px, one top light source, big ambient shadow) frames an inset dark screen. Top bar = an embossed brushed-metal back chevron chip and an options (three-dot) chip flanking a centered tracked-caps 'NOW PLAYING' label in warm brass over a small muted subtitle. A glossy album-art panel shows a warm dusk gradient (copper -> oxblood -> near-black) with a thin brass frame, a real diagonal white sheen, a bottom reflection fade, a faint vinyl disc peeking from the right edge, and an embossed album name. Below: the track title in warm off-white (Inter 700), a muted artist line, and a brass-lit heart favorite chip. The scrubber is a debossed dark channel with a brass fill (inset highlight + amber glow) and a raised knurled metal thumb, with elapsed time (left) and remaining time (right) as amber LED-style monospace digits that glow. The transport row sits on a cognac/oxblood LEATHER panel (grain, inset top highlight, dashed brass stitch border): shuffle and repeat as small embossed metal buttons (brass-lit when active), previous and next as medium brushed-metal circles with engraved glyphs, and a large RAISED BRASS play knob in the center that clearly looks pressable. A physical volume control is a routed debossed metal channel with a brass fill and a knurled metal thumb between speaker-down and brass speaker-up icons. A tactile dark-metal bottom bar carries AirPlay, Lyrics, Queue (active, brass-lit), and Devices as embossed chips. Everything is top-lit with real drop + inset shadows, subtle grain, and machined bevels. Deliberately NOT flat, NOT light pastel, NOT glassmorphism, NOT neumorphism.",
  "style": {
    "description": "Dark, tactile skeuomorphism / real-material UI. A graphite-and-gunmetal brushed-metal chassis, a cognac/oxblood leather transport panel, embossed (raised) and debossed (pressed) surfaces, a warm brass/amber accent, and legible warm off-white text. One top light source drives every highlight and shade so pixels read as machined physical objects: brushed metal, dark leather, glossy album art, knurled thumbs, LED digits. Never flat, never pastel, never glass.",
    "prompt": "Design a DARK skeuomorphism mobile screen where every surface is a realistic physical material, top-lit by a single light source. Chassis / screen ground: graphite gradient #262a31 -> #1b1e24 -> #111318, radius 34px, with faint vertical brushed-metal striations (a 1px repeating-linear-gradient at ~4% white) and a big ambient outer shadow plus a thin inset rim light. Palette: gunmetal #2b2f38 / graphite #20232a for metal, cognac leather #4a2c1e -> #351d14 -> #23110b for the transport panel (with a #c99a5b brass stitch), brass accent #e0a94e with #ffdd9a highlight and #a9772f deep, warm off-white text #efe7d8 with muted #a89a86. Fonts: Inter (700 titles, 600 tracked caps for labels, 500 meta); Share Tech Mono in brass for LED time digits. THE CORE recipes: (1) RAISED embossed metal button = radial-gradient(120% 120% at 50% 0%, #464b54, #30343c 46%, #1c1f25) + box-shadow: 0 6px 12px rgba(0,0,0,.55), inset 0 1.5px 0 rgba(255,255,255,.22) (top bevel), inset 0 -3px 6px rgba(0,0,0,.55) (bottom inner shade), inset 0 0 0 1px rgba(0,0,0,.6) (machined edge). (2) BRASS raised knob = radial-gradient(#ffe6ad, #e5ad50 42%, #a9772f) + inset 0 2px 0 rgba(255,255,255,.65), inset 0 -5px 9px rgba(120,70,10,.6), plus an outer brass glow. (3) DEBOSSED well (scrubber/volume channel) = linear-gradient(180deg,#0f1015,#20232a) + inset 0 3px 6px rgba(0,0,0,.75), inset 0 -1px 0 rgba(255,255,255,.06). (4) KNURLED metal thumb = radial-gradient(circle at 50% 30%, #f4f6f9, #c2c6cd 45%, #6c7078) + inset 0 1px 0 rgba(255,255,255,.95) with a tiny vertical-line knurl. (5) LEATHER panel = radial-gradient(140% 130% at 50% -10%, #4d2f20, #361e14 55%, #22110b) + feTurbulence grain at ~6% + inset top highlight + a dashed brass stitch border. Engrave glyphs with text-shadow: 0 1px 0 rgba(255,255,255,.15), 0 -1px 1px rgba(0,0,0,.6). Everything legible (functional text/icons ~4.5:1). Deliberately NOT flat, NOT pastel, NOT glassmorphism, NOT neumorphism.",
    "prompts": []
  },
  "layout_and_structure": {
    "description": "A single vertical mobile now-playing screen inside a dark brushed-metal chassis: top bar (back / NOW PLAYING / options), glossy album art, track meta + heart, debossed scrubber with LED times, a leather transport row, a physical volume slider, and a tactile bottom bar. Real ~400px phone width, ~18px screen padding, top-lit throughout.",
    "prompts": [
      {
        "part": "Chassis + top bar",
        "prompt": "Wrap everything in a dark graphite brushed-metal chassis (radius 34px, ambient outer shadow, thin inset rim light) around an inset darker screen. Top bar: an embossed brushed-metal ba

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Skeuomorphism Music Player: Tactile Leather and Brass Now Playing UI

- **Source:** `sergiomonteiro-atlas/design-prompts` (`skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui`, pinned `6c609069`)
- **Category:** Mobile Apps (mapped: `Layouts`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A dark, tactile skeuomorphism mobile now-playing music player ("RESONANT"). A brushed graphite and gunmetal chassis frames an inset screen: an embossed metal back and options chip flank a brass "NOW PLAYING" label; a glossy dusk-gradient album panel (copper to oxblood) has a real diagonal sheen, a thin brass frame, and a vinyl disc peeking from the edge; the track title sits in warm off-white over a muted artist and a brass-lit heart chip. A debossed dark scrubber carries a brass fill and a knurled metal thumb between amber LED-style elapsed and remaining digits. The transport row lives on a cognac-leather panel with a dashed brass stitch: embossed metal shuffle, previous, next, and repeat buttons around a large raised brass play knob. Everything is top-lit with real drop and inset shadows, subtle grain, and machined bevels: unmistakably skeuomorphic, and deliberately not flat, not pastel, not glassmorphism, not neumorphism. Reusable for any tactile player (music, podcast, audiobook, radio).

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#262a31`, `#1b1e24`, `#111318`, `#2b2f38`, `#20232a`, `#4a2c1e`, `#351d14`, `#23110b`, `#c99a5b`, `#e0a94e`
- **Fonts:** `RESONANT`, `NOW PLAYING` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Skeuomorphism Music Player: Tactile Leather and Brass Now Playing UI

> Category: Mobile Apps  ·  Industry: General
> Auto-scaffolded from prompt [`skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui`](../../prompts/skeuomorphism-music-player-tactile-leather-and-brass-now-playing-ui/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Dark, tactile skeuomorphism / real-material UI. A graphite-and-gunmetal brushed-metal chassis, a cognac/oxblood leather transport panel, embossed (raised) and debossed (pressed) surfaces, a warm brass/amber accent, and legible warm off-white text. One top light source drives every highlight and shade so pixels read as machined physical objects: brushed metal, dark leather, glossy album art, knurled thumbs, LED digits. Never flat, never pastel, never glass.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#262a31`
- `#1b1e24`
- `#111318`
- `#2b2f38`
- `#20232a`
- `#4a2c1e`
- `#351d14`
- `#23110b`
- `#c99a5b`
- `#e0a94e`
- `#ffdd9a`
- `#a9772f`
- `#efe7d8`
- `#a89a86`
- `#464b54`
- `#30343c`

## 3. Typography

- `RESONANT`
- `NOW PLAYING`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a DARK skeuomorphism mobile screen where every surface is a realistic physical material, top-lit by a single light source. Chassis / screen ground: graphite gradient #262a31 -> #1b1e24 -> #111318, radius 34px, with faint vertical brushed-metal striations (a 1px repeating-linear-gradient at ~4% white) and a big ambient outer shadow plus a thin inset rim light. Palette: gunmetal #2b2f38 / graphite #20232a for metal, cognac leather #4a2c1e -> #351d14 -> #23110b for the transport panel (with a #c99a5b brass stitch), brass accent #e0a94e with #ffdd9a highlight and #a9772f deep, warm off-white text #efe7d8 with muted #a89a86. Fonts: Inter (700 titles, 600 tracked caps for labels, 500 meta); Share Tech Mono in brass for LED time digits. THE CORE recipes: (1) RAISED embossed metal button = radial-gradient(120% 120% at 50% 0%, #464b54, #30343c 46%, #1c1f25) + box-shadow: 0 6px 1
