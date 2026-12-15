# The Atelier Brief — an editorial intake form, set like a letter (`dp-the-atelier-brief-an-editorial-intake-form-set-like-a-letter`)

> An editorial intake form set like a letter: a warm cream page in Fraunces serif + Inter with a single burgundy accent, borderless underline inputs with serif labels (Name / E-mail, Project…

## Metadata
- **ID:** `dp-the-atelier-brief-an-editorial-intake-form-set-like-a-letter`
- **Slug:** `the-atelier-brief-an-editorial-intake-form-set-like-a-letter`
- **Status:** `REFERENCE`
- **Section:** `components` (components, blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/the-atelier-brief-an-editorial-intake-form-set-like-a-letter/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
An editorial intake form set like a letter: a warm cream page in Fraunces serif + Inter with a single burgundy accent, borderless underline inputs with serif labels (Name / E-mail, Project / Budget, Message), structured by full-bleed cream/ink/cream bands and hairline rules instead of cards, and a quiet ink 'Submit the brief' button.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/the-atelier-brief-an-editorial-intake-form-set-like-a-letter/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/the-atelier-brief-an-editorial-intake-form-set-like-a-letter/DESIGN.md`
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
{"summary": "An editorial intake form ('The Atelier Brief') for a by-correspondence design studio, built around THE underline-input form set like a letter, not a queue. A warm cream paper ground (#faf6ef) carried by a refined two-typeface system, Fraunces (an optical serif, the editorial voice) for every display word and field label, and Inter (sans) for body and UI text, over near-black ink (#1c1815) with a single burgundy accent (#7b2d3b). A faint dotted 'grain' texture sits over the whole page. A sticky translucent nav, a tall serif hero ('Forms that read like a letter, not a queue.' where 'letter' is italic burgundy), a full-bleed cream trust strip, then the form: a two-column editorial layout pairing a left intro column (chapter eyebrow, serif heading, hairline rule, contact lines) with a right form of borderless underline inputs (Name / E-mail paired, Project type / Budget paired, then a full-width Message textarea), closed by a privacy line and an ink 'Submit the brief' button. Below it, a full-bleed dark ink 'Selected work' band of three numbered articles, a light 'Process' section of three roman-numeral steps, and a cream footer. Quiet, literary, and confident; reflows from two columns / paired fields to a single stacked column on mobile.", "style": {"description": "Editorial, literary form UI that reads like a page in a quiet book. A warm cream paper ground (#faf6ef, deeper panels #f3ecdf) under a faint dotted 'grain' radial-dot texture (rgba(28,24,21,0.025), 4px tile). A near-black warm ink (#1c1815) for primary text and a softer ink (#54493f) for secondary, with a single muted burgundy accent (DEFAULT #7b2d3b, deep #5e1f2b, light #c98a93, bright #e3aab2 for use on dark grounds). A two-typeface system: Fraunces (an optical-size variable serif, weights 300-700, used at large opsz for display and 'opsz' 24 for field labels) is the editorial voice for headlines, labels and accents; Inter (sans, 300-600) carries body copy and small UI text. Generous whitespace, tight negative letter-spacing on the big serif display (tracking -0.01em) and wide uppercase tracking (0.22-0.28em) on eyebrows, links and buttons. No card chrome and almost no borders: structure comes from hairline rules (a 1px center-fading gradient rule), full-bleed color bands (cream / deep-ink / cream) and rhythm, not boxes. Inputs are borderless underline fields (transparent, only a 1px bottom border) that on focus deepen to burgundy with a soft 1px burgundy shadow under the line. Interactions are restrained and typographic: quiet links draw a burgundy underline left-to-right on hover (.link-quiet), the ink submit button darkens to burgundy, lifts 1px and widens its letter-spacing on hover; arrow icons nudge right. Calm, refined, human, unhurried, never busy or sterile.", "prompt": "Design a warm, editorial form UI that reads like a letter set in a quiet book. Palette: cream paper background #faf6ef and a slightly deeper panel cream #f3ecdf; warm near-black ink #1c1815 for primary text and a softer ink #54493f for secondary text; a single muted burgundy accent #7b2d3b (deep #5e1f2b for hovers, light #c98a93 and bright #e3aab2 for accents on dark grounds). Lay a very faint dotted 'grain' texture over the whole body: background-image radial-gradient(rgba(28,24,21,0.025) 1px, transparent 1px) with background-size 4px 4px. Typography is a strict two-typeface system: Fraunces (a variable optical-size serif, weights 300-700, italic available) for every display word, section heading and form label (set big at high optical size with font-variation-settings 'opsz' 144 for the hero clamp and 'opsz' 24 for labels) and Inter (sans, weights 300-600) for body copy and small UI/eyebrow/button text. Use tight negative tracking (-0.01em) on the large serif headlines and wide uppercase tracking (0.22em-0.28em) on eyebrows, nav links, the trust strip and buttons. Avoid cards and visible borders: build structure from generous whitespace, hairline rules (a 1px tall divider that is a horizontal gradient fading to transparent at both ends), and full-bleed horizontal color bands (cream body, a near-black ink 'Selected work' band, cream again). Form inputs are borderless underline fields: transparent background, no border except a 1px bottom border rgba(28,24,21,0.42), no border-radius, a light-weight 16px value and a 300-weight placeholder at rgba(28,24,21,0.42); on :focus the underline turns burgundy #7b2d3b and gains a soft box-shadow 0 1px 0 0 rgba(123,45,59,0.55), no outline. Interactions are quiet and typographic (all CSS): a '.link-quiet' underline animates from width 0 to 100% in burgundy on hover (an ::after 1px bar); the primary button is an ink-filled #1c1815 rectangle with cream text and 0.22em uppercase tracking that on hover goes burgundy-deep #5e1f2b, translateY(-1px) and widens letter-spacing to 0.26em; arrow icons (lucide arrow-right / arrow-up-right) translate-x on hover. Smooth scroll-behavior. Calm, literary, editorial, confident, human, lots

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# The Atelier Brief — an editorial intake form, set like a letter

- **Source:** `sergiomonteiro-atlas/design-prompts` (`the-atelier-brief-an-editorial-intake-form-set-like-a-letter`, pinned `6c609069`)
- **Category:** Forms & Contact (mapped: `Forms`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
An editorial intake form set like a letter: a warm cream page in Fraunces serif + Inter with a single burgundy accent, borderless underline inputs with serif labels (Name / E-mail, Project / Budget, Message), structured by full-bleed cream/ink/cream bands and hairline rules instead of cards, and a quiet ink 'Submit the brief' button.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#faf6ef`, `#f3ecdf`, `#1c1815`, `#54493f`, `#7b2d3b`, `#5e1f2b`, `#c98a93`, `#e3aab2`
- **Fonts:** `Selected work`, `Submit the brief` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — The Atelier Brief — an editorial intake form, set like a letter

> Category: Forms & Contact  ·  Industry: General
> Auto-scaffolded from prompt [`the-atelier-brief-an-editorial-intake-form-set-like-a-letter`](../../prompts/the-atelier-brief-an-editorial-intake-form-set-like-a-letter/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Editorial, literary form UI that reads like a page in a quiet book. A warm cream paper ground (#faf6ef, deeper panels #f3ecdf) under a faint dotted 'grain' radial-dot texture (rgba(28,24,21,0.025), 4px tile). A near-black warm ink (#1c1815) for primary text and a softer ink (#54493f) for secondary, with a single muted burgundy accent (DEFAULT #7b2d3b, deep #5e1f2b, light #c98a93, bright #e3aab2 for use on dark grounds). A two-typeface system: Fraunces (an optical-size variable serif, weights 300-700, used at large opsz for display and 'opsz' 24 for field labels) is the editorial voice for headlines, labels and accents; Inter (sans, 300-600) carries body copy and small UI text. Generous whitespace, tight negative letter-spacing on the big serif display (tracking -0.01em) and wide uppercase tracking (0.22-0.28em) on eyebrows, links and buttons. No card chrome and almost no borders: structure comes from hairline rules (a 1px center-fading gradient rule), full-bleed color bands (cream / deep-ink / cream) and rhythm, not boxes. Inputs are borderless underline fields (transparent, only a 1px bottom border) that on focus deepen to burgundy with a soft 1px burgundy shadow under the line. Interactions are restrained and typographic: quiet links draw a burgundy underline left-to-right on hover (.link-quiet), the ink submit button darkens to burgundy, lifts 1px and widens its letter-spacing on hover; arrow icons nudge right. Calm, refined, human, unhurried, never busy or sterile.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#faf6ef`
- `#f3ecdf`
- `#1c1815`
- `#54493f`
- `#7b2d3b`
- `#5e1f2b`
- `#c98a93`
- `#e3aab2`

## 3. Typography

- `Selected work`
- `Submit the brief`

## 4. Spacing, Radius & Effects

_REVIEW —
