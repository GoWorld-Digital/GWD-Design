# Atlas Studio — Charting Your Account, Step One of Three (`dp-atlas-studio-charting-your-account-step-one-of-three`)

> Premium dark-navy multi-step signup / onboarding screen (step 1 of 3) for an AI design tool: a 3-step progress tracker, glassy translucent cards on a midnight-navy ground with soft amber…

## Metadata
- **ID:** `dp-atlas-studio-charting-your-account-step-one-of-three`
- **Slug:** `atlas-studio-charting-your-account-step-one-of-three`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, components)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/atlas-studio-charting-your-account-step-one-of-three/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Premium dark-navy multi-step signup / onboarding screen (step 1 of 3) for an AI design tool: a 3-step progress tracker, glassy translucent cards on a midnight-navy ground with soft amber glows, a single warm amber accent, focus-reactive fields, a password strength meter, a role selector, and a 'what you unlock' value panel with a testimonial.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/atlas-studio-charting-your-account-step-one-of-three/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/atlas-studio-charting-your-account-step-one-of-three/DESIGN.md`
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
{"summary": "A premium dark-navy multi-step onboarding / signup screen for an AI product design tool ('Atlas Studio'). It is framed as step 1 of 3 with a progress tracker, and pairs the account-creation form on the left with a 'what you unlock' value panel and a testimonial on the right. The mood is calm, trustworthy and high-end: a deep midnight-navy ground washed with soft amber glows and a faint dot grid, cream text, a single warm amber accent, and large rounded glassy cards.", "style": {"description": "Dark, premium SaaS aesthetic. A near-black midnight-navy canvas (#07162b) layered with soft radial amber + steel-blue glows (the .grain wash) and a masked dot grid (#aebfd8 at 10% opacity, 26px). Surfaces are translucent navy cards (navy-800 at ~55% over the glow) with thin 1px navy-600 hairline borders, generous 24px rounded corners and a soft elevated shadow plus subtle backdrop blur. Type is Inter (400-900). The single accent is warm amber (#f0b429): used for the logo tile, the active progress node, the primary CTA, focus rings, icons and 5-star ratings. Text is cream (#f6f1e7) at varied opacities (full for headings, ~65-80% for body, ~35-45% for hints). No second accent color, no hard borders, no heavy gradients on text. Everything reads soft, glassy and deliberate.", "prompt": "Design a premium dark SaaS onboarding screen. Background: a deep midnight navy #07162b, washed with soft radial glows (a warm amber glow #f0b429 at ~16% from the top-right, a steel-blue glow #34527f at ~45% from the top-left, and a darkening vignette toward the bottom), plus a faint dot grid (radial-gradient dots in #aebfd8 at 10% opacity on a 26px cell, masked to fade at top and bottom). Typography is Inter, weights 400 to 900; headings are extrabold (800/900) with tight tracking and ~1.05 leading; body is 13-16px in cream #f6f1e7 at 55-80% opacity. The single accent is warm amber: amber-500 #f0b429 (with amber-400 #f4c44f and amber-600 #de9b18 for the progress bar gradient, amber-300 #f7d070). Surfaces are translucent cards: fill navy-800 #0f263e at ~55% over the glow, 1px hairline border in navy-600 #234066 at ~60% opacity, 24px (rounded-3xl) corners, a soft layered shadow (0 30px 60px -20px rgba(7,22,43,.55)) and ~12px backdrop blur. Inputs (.field) are dark navy at 55% with a 1px steel-blue border #7e96bd at 28%, rounded-xl; on focus the border turns amber #f0b429 with a 4px amber glow ring at 16%. Primary CTA is a solid amber-500 pill with navy-950 #07162b text and an amber drop-shadow (shadow-amber 0 10px 26px -8px rgba(240,180,41,.55)); it lifts -1px on hover. Mood: calm, premium, trustworthy, focused; warm amber against cool deep navy; soft glass, never harsh."}, "layout_and_structure": {"description": "A full-height screen: a slim sticky glass top nav, a full-bleed centered onboarding section, and a footer. The section is centered in a max-w-7xl container with ~20-32px side padding: a centered eyebrow pill, a centered headline + subhead, then a two-column body (lg:grid-cols-[1.55fr_1fr]) with the form card on the left (wider) and a stacked context column on the right (value panel + testimonial + 'log in' line). Below the two columns sits a centered trust strip. Below the lg breakpoint the two columns stack to a single column (form first, then context). The defining structural element is the 3-step progress tracker at the top of the form card.", "prompts": [{"part": "Sticky glass nav", "prompt": "A sticky top header, full width, with a 1px navy-700 bottom border and a translucent navy-950 #07162b background at ~80% with a strong backdrop blur. Inner row max-w-7xl, 64px tall, space-between. Left: the logo = a 36px amber-500 rounded-xl tile with an amber drop-shadow holding a navy compass-tool icon (ph:compass-tool-fill), next to an extrabold wordmark 'Atlas' in cream with 'Studio' in amber. Center (md+ only): four nav links 'Prompt library', 'Showcase', 'Pricing', 'Docs' in 14px cream at 70%, each with an animated amber underline that grows on hover (.navlink). Right: a 'Log in' text link (cream/70, sm+ only) and a 'Start free' button = solid amber-500 pill, navy-950 text, bold 14px, amber shadow, brightens on hover."}, {"part": "Eyebrow + heading", "prompt": "Centered above the form. An eyebrow chip: a rounded-full pill with a 1px navy-600 border on a translucent navy-800 fill with backdrop blur, holding a small amber sparkle icon (ph:sparkle-fill) and the text 'Set up takes under a minute' in 12px cream/75. Below it, a centered headline in extrabold Inter, 4xl scaling to 5xl, tight tracking, ~1.05 leading: 'Create your Atlas account' with the word 'Atlas' in amber. Then a centered subhead, max-w-md, 15-16px cream/65: 'Turn a sentence into shippable UI on an infinite canvas. Three quick steps and your first design is waiting.'"}, {"part": "Progress tracker (the signature element)", "prompt": "At the top of the form card. A row with 'Step 1 of 3' in 12px bold uppercase tracking-wider cream/45 on the left and '33% compl

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Atlas Studio — Charting Your Account, Step One of Three

- **Source:** `sergiomonteiro-atlas/design-prompts` (`atlas-studio-charting-your-account-step-one-of-three`, pinned `6c609069`)
- **Category:** Auth & Login (mapped: `Forms`)
- **Industry:** Agency & Studio
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Premium dark-navy multi-step signup / onboarding screen (step 1 of 3) for an AI design tool: a 3-step progress tracker, glassy translucent cards on a midnight-navy ground with soft amber glows, a single warm amber accent, focus-reactive fields, a password strength meter, a role selector, and a 'what you unlock' value panel with a testimonial.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#07162b`, `#aebfd8`, `#f0b429`, `#f6f1e7`, `#34527f`, `#f4c44f`, `#de9b18`, `#f7d070`, `#0f263e`, `#234066`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Atlas Studio — Charting Your Account, Step One of Three

> Category: Auth & Login  ·  Industry: Agency & Studio
> Auto-scaffolded from prompt [`atlas-studio-charting-your-account-step-one-of-three`](../../prompts/atlas-studio-charting-your-account-step-one-of-three/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Dark, premium SaaS aesthetic. A near-black midnight-navy canvas (#07162b) layered with soft radial amber + steel-blue glows (the .grain wash) and a masked dot grid (#aebfd8 at 10% opacity, 26px). Surfaces are translucent navy cards (navy-800 at ~55% over the glow) with thin 1px navy-600 hairline borders, generous 24px rounded corners and a soft elevated shadow plus subtle backdrop blur. Type is Inter (400-900). The single accent is warm amber (#f0b429): used for the logo tile, the active progress node, the primary CTA, focus rings, icons and 5-star ratings. Text is cream (#f6f1e7) at varied opacities (full for headings, ~65-80% for body, ~35-45% for hints). No second accent color, no hard borders, no heavy gradients on text. Everything reads soft, glassy and deliberate.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#07162b`
- `#aebfd8`
- `#f0b429`
- `#f6f1e7`
- `#34527f`
- `#f4c44f`
- `#de9b18`
- `#f7d070`
- `#0f263e`
- `#234066`
- `#7e96bd`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a premium dark SaaS onboarding screen. Background: a deep midnight navy #07162b, washed with soft radial glows (a warm amber glow #f0b429 at ~16% from the top-right, a steel-blue glow #34527f at ~45% from the top-left, and a darkening vignette toward the bottom), plus a faint dot grid (radial-gradient dots in #aebfd8 at 10% opacity on a 26px cell, masked to fade at top and bottom). Typography is Inter, weights 400 to 900; headings are extrabold (800/900) with tight tracking and ~1.05 leading; body is 13-16px in cream #f6f1e7 at 55-80% opacity. The single accent is warm amber: amber-500 #f0b429 (with amber-400 #f4c44f and amber-600 #de9b18 f
