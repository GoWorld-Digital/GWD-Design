# Page Type Blueprint — Auth & Login (`page-type-auth-login`)

> CC0 structural page-type blueprint aggregated from 11 design-prompts specs (12 common sections).

## Metadata
- **ID:** `page-type-auth-login`
- **Slug:** `page-type-auth-login`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, ai-design)
- **Category:** Forms
- **Source:** `design-prompts/page-types/auth-login` (https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/page-types/auth-login)
- **License:** CC0-1.0 / MIT
- **Commercial Use:** `cleared`
- **Frameworks:** html, css, tailwind, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** CC0-1.0 prompt structure / MIT repository docs from pinned design-prompts@6c609069

## Description
Style-agnostic structural page-type specification for Auth & Login, derived from pinned submodule sources/design-prompts/page-types/auth-login/README.md (aggregated from 11 prompts). Pair with any GWD DesignSystemEntry to synthesize consistent sections and components.

## Installation & Integration
```bash
# Structural blueprint — pair sources/design-prompts/page-types/auth-login/README.md with a GWD Design System
```
**Imports:** `// Source: sources/design-prompts/page-types/auth-login/README.md`
**Configuration:** Bind tokens from catalog/design-systems/gwd-core-dark.json (or any DesignSystemEntry).

### Usage Example
```tsx
// Sections: Sticky nav, Footer, Trust strip, Responsive reflow, Left form column, Sticky nav (full-bleed)
```

### Requirements
- Combine with a cleared DesignSystemEntry and GWD craft rules

## AI Implementation Prompt
```text
Build a Auth & Login interface combining a selected GWD DesignSystemEntry with this CC0 structural blueprint. Recommended sections: Sticky nav, Footer, Trust strip, Responsive reflow, Left form column, Sticky nav (full-bleed), Social auth row, Divider. Common components: Wireframe Logo Box, Industrial Input Field, Two-panel side-panel sign-in card, Auth form fields, Primary submit + social auth, Floating ambient decoration. Enforce WCAG 2.2 AA contrast, keyboard operability, reduced-motion fallbacks, and responsive 375/768/1440px grids.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Page type — Auth & Login

> Structure axis. Style-agnostic: pair with any [system](../../systems/) to render.
> Aggregated from 11 prompts in this repo.

## What this page type is

A reusable Auth & Login generator. Bring a design system (colors, type, motion) and this
skill supplies the structure — sections, layout, and the components users expect.

## Common sections

- Sticky nav  _(in 3 prompts)_
- Footer  _(in 3 prompts)_
- Trust strip  _(in 2 prompts)_
- Responsive reflow  _(in 2 prompts)_
- Left form column  _(in 2 prompts)_
- Sticky nav (full-bleed)  _(in 2 prompts)_
- Social auth row  _(in 2 prompts)_
- Divider  _(in 2 prompts)_
- Sticky glass nav  _(in 2 prompts)_
- Eyebrow + heading  _(in 2 prompts)_
- Hero / sign-in grid  _(in 1 prompts)_
- Left pitch column  _(in 1 prompts)_

## Common components

- Wireframe Logo Box  _(in 1 prompts)_
- Industrial Input Field  _(in 1 prompts)_
- Two-panel side-panel sign-in card  _(in 1 prompts)_
- Auth form fields  _(in 1 prompts)_
- Primary submit + social auth  _(in 1 prompts)_
- Floating ambient decoration  _(in 1 prompts)_

## Example — render in a chosen style

```text
Build a Auth & Login using the "<system-id>" design system
(see systems/<system-id>/DESIGN.md). Include the common sections above.
```

## Reference prompts (best-designed first)

- [Aurora Glass — Sign in to the canvas](../../prompts/aurora-glass-sign-in-to-the-canvas/) · design 9/10 · 2,495 runs
- [Palette — Social-first friendly sign-up](../../prompts/palette-social-first-friendly-sign-up/) · design 8/10 · 2,486 runs
- [Design at the Speed of Thought — Editorial Split Sign-Up](../../prompts/design-at-the-speed-of-thought-editorial-split-sign-up/) · design 8/10 · 2,378 runs
- [Atlas Studio — Charting Your Account, Step One of Three](../../prompts/atlas-studio-charting-your-account-step-one-of-three/) · design 8/10 · 2,336 runs
- [Create your account · Promptly — split-image emerald sign-up](../../prompts/create-your-account-promptly-split-image-emerald-sign-up/) · design 7/10 · 2,378 runs
- [Plume · Sign in to your design canvas](../../prompts/plume-sign-in-to-your-design-canvas/) · design 7/10 · 2,144 runs
- [Sign in to Verdant — Classic Split (Emerald)](../../prompts/sign-in-to-verdant-classic-split-emerald/) · design 7/10 · 2,084 runs
- [Welcome back · Lumen — centered-card (true cobalt)](../../prompts/welcome-back-lumen-centered-card-true-cobalt/) · design 6/10 · 2,335 runs
- [Atelier · Early Access (waitlist-minimal-graphite)](../../prompts/atelier-early-access-waitlist-minimal-graphite/) · design 6/10 · 2,282 runs
- [Verify it's you · Aperture (OTP / 2FA, graphite-platinum)](../../prompts/verify-its-you-aperture-otp-2fa-graphite-platinum/) · design 6/10 · 2,176 runs
- [Minimalist Wireframe Login](../../prompts/minimalist-wireframe-login/) · design 5/10 · 2,349 runs
