# Movie-Poster Film Premiere Invite Email (`dp-movie-poster-film-premiere-invite-email`)

> A dramatic film-premiere invitation email that acts as a digital movie poster, in a centered 600px column: a crimson-to-black field, a four-name cast row, a condensed Anton title ('EMPIRE…

## Metadata
- **ID:** `dp-movie-poster-film-premiere-invite-email`
- **Slug:** `movie-poster-film-premiere-invite-email`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/movie-poster-film-premiere-invite-email/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A dramatic film-premiere invitation email that acts as a digital movie poster, in a centered 600px column: a crimson-to-black field, a four-name cast row, a condensed Anton title ('EMPIRE OF SHADOWS') over a red-duotoned figure, the premiere date, two evenly-weighted CTAs (Claim tickets / Watch trailer), a line-separated 'Screenings' itinerary, and a dense movie-billing credit block. Reusable for premieres, VIP launches, and entertainment event invites.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/movie-poster-film-premiere-invite-email/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/movie-poster-film-premiere-invite-email/DESIGN.md`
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
{"summary": "A dramatic film-premiere invitation email, built like a digital movie poster, in a centered ~600px column on a cinematic crimson field. A four-name cast row sits above the hero: a condensed Anton title ('Empire of Shadows') centered over a red-duotoned portrait with a crimson-to-black gradient. Below: a 'you're invited to the premiere' line + date/venue, two evenly-weighted CTA buttons (Claim tickets / Watch trailer), a line-separated 'Screenings' itinerary (event + right-aligned time), and a dark movie-billing credit block with unsubscribe.", "style": {"description": "Highly dramatic, thriller-poster energy. A crimson-to-black gradient field with a warm bone ink and a condensed heavyweight display face (Anton) for the title. The portrait is duotoned into the red so photo and field are one palette. Two-colour system (bone + crimson) plus a near-black billing footer; tracked-caps micro-copy; classic movie-poster 'furniture' (cast row + billing block) sells the genre.", "prompt": "Design a film-premiere invitation email in a centered max-width 600px column on a cinematic red field (#c8102e) over a deep-red body (#7c0a1c). Fonts: Anton (condensed heavyweight display) for the title, Oswald for everything else. Two-colour palette: warm bone #e0ddcd ink + crimson field, with a near-black (#1a0608) billing footer. The hero portrait is red-duotoned (grayscale image + a red multiply overlay + a faint bone lighten) so it blends into the field, with a crimson-to-black bottom gradient. Title in Anton ~62px UPPERCASE, tight leading, centered over the figure for depth. Micro-copy is tracked UPPERCASE bone. Two evenly-weighted CTAs: a solid-bone button (crimson label) + a bone-outline button. The billing block is 8px tracked-caps bone/70 on near-black, like a film one-sheet credit block. Email-safe: centered column, no sticky nav."}, "layout_and_structure": {"description": "Centered ~600px column: (1) four-name cast row, (2) title over a duotone hero with a gradient base, (3) 'you're invited' line + date/venue, (4) two side-by-side CTAs, (5) 'Screenings' hairline itinerary, (6) near-black billing block + unsubscribe. Reflows to one column at ~380px (cast row 2x2).", "prompts": [{"part": "Cast row", "prompt": "A 2-column (2x2) grid of four cast names in tracked-caps bone at ~9.5px, centered."}, {"part": "Title over duotone hero", "prompt": "A ~300px red-duotoned portrait; centered over it, a 3-line Anton title (~62px, e.g. 'Empire / of / Shadows') in bone; a crimson-to-transparent gradient rises from the bottom edge."}, {"part": "Premiere line + CTAs", "prompt": "Centered: a tracked-caps 'You're invited to the premiere', an Anton ~22px date/venue line, then two evenly-weighted buttons side by side, a solid-bone 'Claim tickets' (crimson label) + a bone-outline 'Watch trailer'."}, {"part": "Screenings", "prompt": "A tracked-caps 'The screenings' label over a hairline (bone/25) list; each row = an uppercase event name left + a tracked time right (Premiere night / Q&A / Wide release)."}, {"part": "Billing block + footer", "prompt": "A near-black band with an 8px tracked-caps bone/70 movie-billing paragraph (presents \u00b7 a film \u00b7 cast \u00b7 music by \u00b7 DoP \u00b7 screenplay \u00b7 directed by), then bone/45 fine print with Unsubscribe + Add to calendar links."}]}, "special_ui_components": "Four-name cast row; condensed Anton title centered over a red-duotoned portrait (title-behind-figure depth); two evenly-weighted invite CTAs; line-separated 'Screenings' itinerary; dense movie-billing credit block.", "special_notes": "Email layout: centered ~600px column, no sticky nav. Generic placeholder film ('Empire of Shadows', Vermillion Pictures) and stock duotoned portrait so the spec is reusable; swap the title, figure, cast, and dates. The reusable value is the movie-poster invitation system (duotone title hero + cast row + screenings itinerary + billing block) in a bone + crimson two-colour palette. Source system: reverse-engineered from a Canva vintage action-movie poster (measured Impact ~165pt, bone #e0ddcd + red #c8102e, red-duotone portrait, cast row + billing block)."}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Movie-Poster Film Premiere Invite Email

- **Source:** `sergiomonteiro-atlas/design-prompts` (`movie-poster-film-premiere-invite-email`, pinned `6c609069`)
- **Category:** Email & Newsletter (mapped: `Forms`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A dramatic film-premiere invitation email that acts as a digital movie poster, in a centered 600px column: a crimson-to-black field, a four-name cast row, a condensed Anton title ('EMPIRE OF SHADOWS') over a red-duotoned figure, the premiere date, two evenly-weighted CTAs (Claim tickets / Watch trailer), a line-separated 'Screenings' itinerary, and a dense movie-billing credit block. Reusable for premieres, VIP launches, and entertainment event invites.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#c8102e`, `#7c0a1c`, `#e0ddcd`, `#1a0608`
- **Fonts:** `EMPIRE OF SHADOWS`, `Screenings` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Movie-Poster Film Premiere Invite Email

> Category: Email & Newsletter  ·  Industry: General
> Auto-scaffolded from prompt [`movie-poster-film-premiere-invite-email`](../../prompts/movie-poster-film-premiere-invite-email/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Highly dramatic, thriller-poster energy. A crimson-to-black gradient field with a warm bone ink and a condensed heavyweight display face (Anton) for the title. The portrait is duotoned into the red so photo and field are one palette. Two-colour system (bone + crimson) plus a near-black billing footer; tracked-caps micro-copy; classic movie-poster 'furniture' (cast row + billing block) sells the genre.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#c8102e`
- `#7c0a1c`
- `#e0ddcd`
- `#1a0608`

## 3. Typography

- `EMPIRE OF SHADOWS`
- `Screenings`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a film-premiere invitation email in a centered max-width 600px column on a cinematic red field (#c8102e) over a deep-red body (#7c0a1c). Fonts: Anton (condensed heavyweight display) for the title, Oswald for everything else. Two-colour palette: warm bone #e0ddcd ink + crimson field, with a near-black (#1a0608) billing footer. The hero portrait is red-duotoned (grayscale image + a red multiply overlay + a faint bone lighten) so it blends into the field, with a crimson-to-black bottom gradient. Title in Anton ~62px UPPERCASE, tight leading, centered over the figure for depth. Micro-copy is tracked UPPERCASE bone. Two evenly-weighted CTAs: a solid-bone button (crimson label) + a bone-outline button. The billing block is 8px tracked-caps bone/70 on near-black, like a film one-sheet credit block. Email-safe: centered column, no sticky nav.

## 5. Layout

Centered ~600px column: (1) four-name cast row, (2) title over a duotone hero with a gradient base, (3) 'you're invited' line + date/venue, (4) two side-by-side CTAs, (5) 'Screenings' hairline itinerary, (6) near-black billing block + unsubscribe. Reflows to one column at ~380px (cast row
