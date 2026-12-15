# Loop · Say hello, we don't bite (friendly illustrated sky) (`dp-loop-say-hello-we-dont-bite-friendly-illustrated-sky`)

> A warm, playful illustrated contact page (Loop) in a sky-blue + coral two-accent palette on a cloud-white canvas: a sticky blurred nav, a centered two-tone "Let's chat about anything you're…

## Metadata
- **ID:** `dp-loop-say-hello-we-dont-bite-friendly-illustrated-sky`
- **Slug:** `loop-say-hello-we-dont-bite-friendly-illustrated-sky`
- **Status:** `REFERENCE`
- **Section:** `components` (components, blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/loop-say-hello-we-dont-bite-friendly-illustrated-sky/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A warm, playful illustrated contact page (Loop) in a sky-blue + coral two-accent palette on a cloud-white canvas: a sticky blurred nav, a centered two-tone "Let's chat about anything you're building" hero with a pulsing reply-time pill, and one giant rounded white card splitting a hand-drawn CSS+SVG illustration panel (floating sun, clouds, channel bubbles, grass) and copy on the left against a multi-field form with icon-prefixed sky-ring inputs, emoji topic chips and a gradient send button on the right, then a row of three alt-contact cards and a deep sky-ink footer. Heavy rounded Nunito (up to black 900), bubbly corners, cheerful and human, never a cold corporate form.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/loop-say-hello-we-dont-bite-friendly-illustrated-sky/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/loop-say-hello-we-dont-bite-friendly-illustrated-sky/DESIGN.md`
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
{"summary": "A warm, playful, illustrated LIGHT contact page for a friendly maker brand (Loop), built around one signature pairing: a left COPY + HAND-DRAWN ILLUSTRATION column beside a right multi-field CONTACT FORM, all wrapped inside one giant rounded-5xl white card that floats on a soft sky-and-coral cloud background. The page stacks as a sticky blurred cloud-tinted nav, then a full-bleed centered HERO band (a pulsing 'reply within a few hours' status pill + a big two-tone display headline 'Let's chat about anything you're building' + a one-line sub), then THE CONTACT CARD section (a single huge rounded-5xl bg-white shadow-card ring-1 ring-sky-soft card, topped by a thin sky->cyan->coral gradient seam, split into a left copy/illustration column and a right form via grid lg:grid-cols-2 gap-16 p-16), then a full-row of three alt-contact cards (Email us / Live chat / Community), then a full-bleed sky-ink footer. The reusable signature is the FRIENDLY-ILLUSTRATED-SKY contact system: a soft sky-blue cloud canvas (#f0f9ff) dotted with blurred sky/coral orbs + a faint sky polka grain, a sky (#38bdf8) + coral (#fb7185) two-accent palette over deep sky-ink (#0c4a6e) text, a heavy rounded Nunito type ramp (weights up to 900/black), a hand-built CSS+SVG illustration panel (a coral sun, floating white clouds, three channel bubbles compass/envelope/phone, a row of grass blades and a horizon line, all gently float-animated), pill-shaped chips and rounded-2xl inputs with a sky focus ring, and a gradient sky-ink 'Send message' button with a paper-plane glyph. Nunito throughout (rounded, friendly, black weights), inline hand-coded SVG icons, mood cheerful/approachable/human/2am-friendly, never a cold corporate form.", "style": {"description": "A warm, playful, friendly LIGHT aesthetic on a soft sky-blue cloud canvas (cloud #f0f9ff) decorated with big blurred orbs (sky-soft #bae6fd at /40-/60 and coral-soft #fecdd3 at /50) and a faint .grain polka wash (radial-gradient rgba(56,189,248,0.16) 1px dots on a 22px grid). The palette is a friendly two-accent system over a deep sea-ink: register a custom Tailwind theme of sky DEFAULT #38bdf8 / sky.soft #bae6fd / sky.deep #0ea5e9 / sky.ink #0c4a6e, coral DEFAULT #fb7185 / coral.soft #fecdd3 / coral.deep #f43f5e / coral.ink #be123c, cloud #f0f9ff and slatey #475569, plus borderRadius tokens 4xl = 2.25rem and 5xl = 3rem, plus three named boxShadows: card (0 30px 80px -30px rgba(56,189,248,0.45), 0 10px 30px -20px rgba(15,23,42,0.22)), soft (0 12px 30px -12px rgba(2,132,199,0.35)) and pill (0 12px 24px -8px rgba(251,113,133,0.55)). sky-ink #0c4a6e carries headings + primary text + the footer band; sky #38bdf8 / sky-deep #0ea5e9 / a mid #0369a1 do the cool accents (logo gradient, input icons, hovers, one headline word); coral #fb7185 / coral-deep #f43f5e / coral-ink #be123c do the warm accents (the pulsing status dot, one headline word, the inline 'say hi on email' link underline, the bug-report chip, hearts); slatey #475569 carries body + labels + placeholders. The signature DECORATION is a hand-built CSS+SVG illustration panel inside a rounded-4xl bg-gradient-to-br from-cloud to-sky-soft/40 box: a coral gradient sun (from-coral to-coral-deep) in the top-right, two white cloud SVG puffs, a center row of three circular channel bubbles (a sky compass, a big sky-ink envelope ringed in white, a coral phone), a row of six rounded grass blades in alternating sky/coral, and a white horizon bar; the sun + clouds + bubbles all drift on float-a/float-b/float-c keyframe animations (translateY -9..-16px over 6-8s ease-in-out infinite). Form .field controls are rounded-2xl bg-cloud with a 2px border-sky-soft/70 and a slatey placeholder, that on :focus drop outline, turn the border sky #38bdf8, go bg-white and punch a soft 4px sky ring (box-shadow 0 0 0 4px rgba(56,189,248,0.18)), eased .2s. The primary button is a gradient bg-gradient-to-r from-[#0369a1] to-sky-ink rounded-2xl with shadow-soft that on :hover gains shadow-pill and lifts -translate-y-0.5. Topic chips are rounded-full pills (sky-soft/60 sky-ink, the coral one coral-soft coral-ink) that fill solid sky/coral with white text on hover. The sticky nav uses bg-cloud/80 backdrop-blur-md over a border-b border-sky-soft/60, and the nav CTA is a rounded-full bg-sky-ink pill ringed in coral/50 (ring-2). Type is Nunito only (Google Fonts, weights 400/600/700/800/900 + italic 700, mapped to fontFamily.sans), rendered -webkit-font-smoothing antialiased, leaning hard on the black 900 weight for the wordmark + headlines and extrabold/bold for nav, labels and chips. Corners are soft and bubbly throughout (rounded-2xl logo tile + inputs + button, rounded-4xl illustration panel + alt cards, rounded-5xl the main card, rounded-full pills + bubbles + status pill + chips). Mood: cheerful, approachable, hand-made, human and a little playful (the '2am idea', 'we don't bite', 'No spam, ever. We hate it too.'), never a cold corporate contact form.", "prompt

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Loop · Say hello, we don't bite (friendly illustrated sky)

- **Source:** `sergiomonteiro-atlas/design-prompts` (`loop-say-hello-we-dont-bite-friendly-illustrated-sky`, pinned `6c609069`)
- **Category:** Forms & Contact (mapped: `Forms`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A warm, playful illustrated contact page (Loop) in a sky-blue + coral two-accent palette on a cloud-white canvas: a sticky blurred nav, a centered two-tone "Let's chat about anything you're building" hero with a pulsing reply-time pill, and one giant rounded white card splitting a hand-drawn CSS+SVG illustration panel (floating sun, clouds, channel bubbles, grass) and copy on the left against a multi-field form with icon-prefixed sky-ring inputs, emoji topic chips and a gradient send button on the right, then a row of three alt-contact cards and a deep sky-ink footer. Heavy rounded Nunito (up to black 900), bubbly corners, cheerful and human, never a cold corporate form.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f0f9ff`, `#bae6fd`, `#fecdd3`, `#38bdf8`, `#0ea5e9`, `#0c4a6e`, `#fb7185`, `#f43f5e`, `#be123c`, `#475569`
- **Fonts:** `Let`, `Loop`, `Contact`, `Log in`, `Fast replies` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Loop · Say hello, we don't bite (friendly illustrated sky)

> Category: Forms & Contact  ·  Industry: General
> Auto-scaffolded from prompt [`loop-say-hello-we-dont-bite-friendly-illustrated-sky`](../../prompts/loop-say-hello-we-dont-bite-friendly-illustrated-sky/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A warm, playful, friendly LIGHT aesthetic on a soft sky-blue cloud canvas (cloud #f0f9ff) decorated with big blurred orbs (sky-soft #bae6fd at /40-/60 and coral-soft #fecdd3 at /50) and a faint .grain polka wash (radial-gradient rgba(56,189,248,0.16) 1px dots on a 22px grid). The palette is a friendly two-accent system over a deep sea-ink: register a custom Tailwind theme of sky DEFAULT #38bdf8 / sky.soft #bae6fd / sky.deep #0ea5e9 / sky.ink #0c4a6e, coral DEFAULT #fb7185 / coral.soft #fecdd3 / coral.deep #f43f5e / coral.ink #be123c, cloud #f0f9ff and slatey #475569, plus borderRadius tokens 4xl = 2.25rem and 5xl = 3rem, plus three named boxShadows: card (0 30px 80px -30px rgba(56,189,248,0.45), 0 10px 30px -20px rgba(15,23,42,0.22)), soft (0 12px 30px -12px rgba(2,132,199,0.35)) and pill (0 12px 24px -8px rgba(251,113,133,0.55)). sky-ink #0c4a6e carries headings + primary text + the footer band; sky #38bdf8 / sky-deep #0ea5e9 / a mid #0369a1 do the cool accents (logo gradient, input icons, hovers, one headline word); coral #fb7185 / coral-deep #f43f5e / coral-ink #be123c do the warm accents (the pulsing status dot, one headline word, the inline 'say hi on email' link underline, the bug-report chip, hearts); slatey #475569 carries body + labels + placeholders. The signature DECORATION is a hand-built CSS+SVG illustration panel inside a rounded-4xl bg-gradient-to-br from-cloud to-sky-soft/40 box: a coral gradient sun (from-coral to-coral-deep) in the top-right, two white cloud SVG puffs, a center row of three circular channel bubbles (a sky compass, a big sky-ink envelope ringed in white, a coral phone), a row of six rounded grass blades in alternating sky/coral, and a white horizon bar; the sun + clouds + bubbles all drift on float-a/float-b/float-c keyframe animations (tran
