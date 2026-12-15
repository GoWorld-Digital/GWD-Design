# Folded-Paper Club Invite Email (`dp-folded-paper-club-invite-email`)

> An edgy, underground event RSVP email in a centered 600px column: a deep-black surface framing a bright-red hero panel that reads like a folded-paper flyer or ticket stub, with fold-crease…

## Metadata
- **ID:** `dp-folded-paper-club-invite-email`
- **Slug:** `folded-paper-club-invite-email`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/folded-paper-club-invite-email/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
An edgy, underground event RSVP email in a centered 600px column: a deep-black surface framing a bright-red hero panel that reads like a folded-paper flyer or ticket stub, with fold-crease grid lines and flat near-black type. The flyer embeds the key info (host, music, doors, date, location) plus an RSVP button; brief 'The Night' / 'Entry' text blocks sit below on black. Reusable for nightclubs, secret gigs, limited-capacity events, and streetwear drops.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/folded-paper-club-invite-email/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/folded-paper-club-invite-email/DESIGN.md`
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
{"summary": "An edgy underground club / event RSVP email in a centered ~600px column on deep black. A small header (series name + volume) sits above the centerpiece: a bright-red hero panel styled like a folded-paper flyer, complete with fold-crease grid lines, holding an italic overline ('you're on the list'), a big flat near-black headline ('Stay out late.'), a rotated credits grid (Hosted by / Music by / Doors / Date), a location line, and an RSVP button, all embedded in the flyer. Below the flyer, brief 'The Night' and 'Entry' text blocks on black, then a footer with unsubscribe.", "style": {"description": "Edgy, industrial, underground. Extreme contrast between a deep-black canvas and a bright-red hero panel that simulates a creased, folded sheet of paper (a grid of fold lines + soft crease shadows + paper grain). Flat near-black type is 'printed' on the red paper, with microcopy slightly rotated to follow the folds. Minimal, no-nonsense: Inter Tight sans, italics to differentiate data points, tracked-caps micro-labels.", "prompt": "Design an underground club / event RSVP email in a centered max-width 600px column on a near-black surface (#0a0a0a) over a black body (#050505). Typeface: Inter Tight. The centerpiece is a bright-red (#e5342b) hero panel that reads as a FOLDED SHEET OF PAPER, built purely in CSS: a base red, per-cell tonal shading (so each folded rectangle catches light differently), a grid of fold creases (each a dark valley + a light ridge), a subtle SVG fractal-noise grain, and an inset shadow. Flat near-black (#141210) type is printed on the paper; microcopy is slightly rotated (-2deg to +1deg) to sit on the folds. A ~64px font-800 uppercase headline, a rotated credits grid, and a solid near-black RSVP button (red label). Below the flyer, brief text blocks on black use a red tracked-caps kicker + white/60 body. Email-safe: centered column, no sticky nav."}, "layout_and_structure": {"description": "Centered ~600px column: (1) header (series name + volume), (2) folded red-paper flyer panel holding all key info + RSVP, (3) two brief text blocks ('The Night' / 'Entry') on black, (4) footer with unsubscribe. Reflows to one column at ~380px (credits grid stays 2-up).", "prompts": [{"part": "Header", "prompt": "A row on black: tracked-caps series name left ('Basement Series'), tracked-caps volume right ('Vol. 07'), both white/70."}, {"part": "Folded-paper flyer", "prompt": "A red folded-paper panel (see style) ~560px tall, flex column: top = a rotated italic overline ('(you're on the list)') + a tracked-caps 'One night only'; middle = a ~64px font-800 uppercase headline stacked ('Stay / out / late.'); bottom = a 2-column credits grid (Hosted by / Music by / Doors / Date, each a tracked-caps label + an italic-or-bold value, slightly rotated), a rotated location line, and a solid near-black 'RSVP now' button with a red label."}, {"part": "Detail blocks", "prompt": "On black, a 2-column set of brief blocks, each a red tracked-caps kicker ('The Night' / 'Entry') over a ~13px white/60 paragraph."}, {"part": "Footer", "prompt": "Tracked-caps white/40 fine print (series \u00b7 location \u00b7 why-received) with an Unsubscribe link."}]}, "special_ui_components": "CSS folded-paper panel (fold-crease grid + per-cell shading + grain) used as a flyer/ticket hero; rotated 'printed' microcopy following the folds; embedded credits grid; near-black RSVP button on red.", "special_notes": "Email layout: centered ~600px column, no sticky nav. IMPORTANT for implementers: keep the flyer's vital info (host, music, doors, date, location, RSVP) as LIVE HTML TEXT layered over the CSS paper texture, do NOT rasterize the flyer into a single background image, so the info still shows when a client blocks images; if a texture image is used, provide a real fallback text block + alt text. Generic placeholder event ('Basement Series') and sample details so the spec is reusable. The reusable value is the folded-paper 'printed flyer' email system (CSS crease texture + flat rotated type) and the intimate RSVP structure. Source system: reverse-engineered from a Canva typographic club-flyer (measured black + crumpled red-paper #e5342b, Helvetica Now, rotated microcopy)."}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Folded-Paper Club Invite Email

- **Source:** `sergiomonteiro-atlas/design-prompts` (`folded-paper-club-invite-email`, pinned `6c609069`)
- **Category:** Email & Newsletter (mapped: `Forms`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
An edgy, underground event RSVP email in a centered 600px column: a deep-black surface framing a bright-red hero panel that reads like a folded-paper flyer or ticket stub, with fold-crease grid lines and flat near-black type. The flyer embeds the key info (host, music, doors, date, location) plus an RSVP button; brief 'The Night' / 'Entry' text blocks sit below on black. Reusable for nightclubs, secret gigs, limited-capacity events, and streetwear drops.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#0a0a0a`, `#050505`, `#e5342b`, `#141210`
- **Fonts:** `The Night`, `Entry` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Folded-Paper Club Invite Email

> Category: Email & Newsletter  ·  Industry: General
> Auto-scaffolded from prompt [`folded-paper-club-invite-email`](../../prompts/folded-paper-club-invite-email/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Edgy, industrial, underground. Extreme contrast between a deep-black canvas and a bright-red hero panel that simulates a creased, folded sheet of paper (a grid of fold lines + soft crease shadows + paper grain). Flat near-black type is 'printed' on the red paper, with microcopy slightly rotated to follow the folds. Minimal, no-nonsense: Inter Tight sans, italics to differentiate data points, tracked-caps micro-labels.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#0a0a0a`
- `#050505`
- `#e5342b`
- `#141210`

## 3. Typography

- `The Night`
- `Entry`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design an underground club / event RSVP email in a centered max-width 600px column on a near-black surface (#0a0a0a) over a black body (#050505). Typeface: Inter Tight. The centerpiece is a bright-red (#e5342b) hero panel that reads as a FOLDED SHEET OF PAPER, built purely in CSS: a base red, per-cell tonal shading (so each folded rectangle catches light differently), a grid of fold creases (each a dark valley + a light ridge), a subtle SVG fractal-noise grain, and an inset shadow. Flat near-black (#141210) type is printed on the paper; microcopy is slightly rotated (-2deg to +1deg) to sit on the folds. A ~64px font-800 uppercase headline, a rotated credits grid, and a solid near-black RSVP button (red label). Below the flyer, brief text blocks on black use a red tracked-caps kicker + white/60 body. Email-safe: centered column, no sticky nav.

## 5. Layout

Centered ~600px column: (1) header (series name + volume), (2) folded red-paper flyer panel holding all key info + RSVP, (3) two brief text blocks ('The Night' / 'Entry') on black, (4) footer with unsubscribe. Reflows to one column at ~380px (credits grid stays 2-up).

## 6. Components

_REVIEW: no components c
