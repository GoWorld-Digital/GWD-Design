# Bold Editorial Style (`dp-bold-editorial-style`)

> A high-contrast, editorial-style SaaS landing page design optimized for designers and creative tools. It features bold Anton display typography, a sophisticated palette of golden yellow…

## Metadata
- **ID:** `dp-bold-editorial-style`
- **Slug:** `bold-editorial-style`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Hero sections
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/bold-editorial-style/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A high-contrast, editorial-style SaaS landing page design optimized for designers and creative tools. It features bold Anton display typography, a sophisticated palette of golden yellow (#ffe17c) and deep charcoal (#171e19), and a structured layout combining grid patterns and bento-box feature blocks. This style is characterized by aggressive visual hierarchy, oversized headlines, and a minimalist yet punchy aesthetic suitable for high-velocity startups, fintech, or creative agency portfolios.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/bold-editorial-style/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/bold-editorial-style/DESIGN.md`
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
  "summary": "Create a bold, modern B2C SaaS landing page with a high-contrast editorial feel. The design uses aggressive display typography (Anton) paired with clean sans-serif body text (Satoshi), employing a color palette of golden yellow highlights against charcoal and white backgrounds. It features a grid-patterned hero section, high-contrast problem/solution blocks, and a bento-style feature grid.",
  "style": {
    "description": "Brutalist-lite SaaS aesthetic. Key elements include massive display fonts (8xl-9xl), a grid-based background (linear-gradient with 40px spacing), and a strategic use of #ffe17c (golden yellow) for highlights and primary CTAs. Typography pairs the heavy weight of 'Anton' with the sophisticated versatility of 'Satoshi'. Colors include #171e19 (charcoal), #272727 (dark gray), #b7c6c2 (sage), and #ffffff (white).",
    "prompt": "Apply a high-contrast design system. Typography: Use 'Anton' for all primary headlines (uppercase, letter-spacing: normal, line-height: 0.9) and 'Satoshi' for body text (weights 400, 500, 700). Color Palette: Backgrounds should alternate between #ffffff and #171e19. Use #ffe17c as the primary accent color for buttons and text-highlights. Highlights: Use 15-degree rotated rectangle overlays in #ffe17c behind key words in headlines. Borders: Use 1px #171e19/10% opacity for light sections and #b7c6c2/10% for dark sections. Grid Background: Implement a background-size: 40px 40px pattern using linear-gradient(to right, #b7c6c220 1px, transparent 1px). Micro-interactions: Cards should have 300ms cubic-bezier(0.4, 0, 0.2, 1) transitions for transforms and shadows."
  },
  "layout_and_structure": {
    "description": "The layout follows a logical conversion funnel: Hero for immediate value prop, social proof for trust, a high-contrast split-section for problem/solution, a flexible bento grid for features, a numerical step-by-step process, and a high-energy final CTA.",
    "prompts": [
      {
        "part": "Navigation",
        "prompt": "Fixed header (h-20) with #ffffff/90% backdrop-blur. Logo on left in 'Anton' (3xl, uppercase) with a yellow period. Center nav links in 'Satoshi' (sm, font-medium). Right side features a text-only 'Login' link and a pill-shaped button (bg-#171e19, text-white, px-6, rounded-full)."
      },
      {
        "part": "Hero Section",
        "prompt": "Centered layout on a grid pattern background. Feature a badge (caps, tracking-widest, text-xs) with a yellow dot indicator. Headline: 'Anton' (text-6xl to 9xl) with a yellow highlight bar behind the final word. Subheadline: 'Satoshi' (text-lg, text-charcoal/70%, max-w-xl). Waitlist form: side-by-side input (border-charcoal/20, px-6, rounded-lg) and a massive 'Anton' button (bg-yellow, text-xl, px-8)."
      },
      {
        "part": "Problem-Solution Contrast",
        "prompt": "Full-width section with two distinct halves. Left half (Problem): bg-#charcoal, text-white, features 'THE OLD WAY' in Anton with muted sage text and red 'x' icons. Right half (Solution): bg-#272727 with a yellow accent border, features 'THE FLUX WAY' in Anton with yellow 'check-circle' icons and crisp white text. Layout uses flex-start vertical alignment."
      },
      {
        "part": "Bento Feature Grid",
        "prompt": "3-column grid layout with auto-rows (400px). Feature 1 & 4 span 2 columns. Cards use #f8f9fa backgrounds or #171e19 for contrast. Include abstract UI elements inside cards (e.g., animated pulse blocks, code snippets in bg-dark, avatar stacks). Card headers use 'Anton' 3xl."
      },
      {
        "part": "How It Works",
        "prompt": "Two-column layout (1:2 ratio). Left column: Sticky 'Anton' title (text-7xl). Right column: Vertical stack of three steps. Each step features a massive 8xl numeral in #ffe17c/20% that changes to full opacity on hover, paired with 'Anton' titles and 'Satoshi' descriptions."
      },
      {
        "part": "Final CTA",
        "prompt": "High-impact section with bg-#ffe17c. Include background decorative elements: massive 'Anton' text overlays with 10% opacity. Centralized stack: Anton headline (8xl, leading-0.9), Satoshi subtext (2xl, max-w-2xl), and a large centered form with input and button (bg-charcoal, shadow-xl, hover:scale-105)."
      }
    ]
  },
  "special_ui_components": [
    {
      "component": "Abstract UI Mockup",
      "description": "A browser-style mockup frame used to showcase software interface without high-fidelity images.",
      "prompt": "Create a container with border-charcoal/10 and shadow-2xl. Header: gray traffic light buttons (red, yellow, green) and centered mockup title. Body: Grid layout (Sidebar, Main Canvas, Properties Panel). Properties panel must include specific controls: font-display titles, mini alignment icons, and a hex color swatch (#FFE17C). Main canvas includes a centered white card with subtle shadows and a floating cursor icon with a user name label."
    },
    {
      "component": "Testimonial H

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Bold Editorial Style

- **Source:** `sergiomonteiro-atlas/design-prompts` (`bold-editorial-style`, pinned `6c609069`)
- **Category:** Waitlist & Coming Soon (mapped: `Hero sections`)
- **Industry:** SaaS
- **Author:** Shirley Lou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A high-contrast, editorial-style SaaS landing page design optimized for designers and creative tools. It features bold Anton display typography, a sophisticated palette of golden yellow (#ffe17c) and deep charcoal (#171e19), and a structured layout combining grid patterns and bento-box feature blocks. This style is characterized by aggressive visual hierarchy, oversized headlines, and a minimalist yet punchy aesthetic suitable for high-velocity startups, fintech, or creative agency portfolios.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#ffe17c`, `#171e19`, `#272727`, `#b7c6c2`, `#ffffff`, `#b7c6c220`
- **Fonts:** `Anton`, `Satoshi` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Bold Editorial Style

> Category: Waitlist & Coming Soon  ·  Industry: SaaS
> Auto-scaffolded from prompt [`bold-editorial-style`](../../prompts/bold-editorial-style/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Brutalist-lite SaaS aesthetic. Key elements include massive display fonts (8xl-9xl), a grid-based background (linear-gradient with 40px spacing), and a strategic use of #ffe17c (golden yellow) for highlights and primary CTAs. Typography pairs the heavy weight of 'Anton' with the sophisticated versatility of 'Satoshi'. Colors include #171e19 (charcoal), #272727 (dark gray), #b7c6c2 (sage), and #ffffff (white).

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#ffe17c`
- `#171e19`
- `#272727`
- `#b7c6c2`
- `#ffffff`
- `#b7c6c220`

## 3. Typography

- `Anton`
- `Satoshi`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Apply a high-contrast design system. Typography: Use 'Anton' for all primary headlines (uppercase, letter-spacing: normal, line-height: 0.9) and 'Satoshi' for body text (weights 400, 500, 700). Color Palette: Backgrounds should alternate between #ffffff and #171e19. Use #ffe17c as the primary accent color for buttons and text-highlights. Highlights: Use 15-degree rotated rectangle overlays in #ffe17c behind key words in headlines. Borders: Use 1px #171e19/10% opacity for light sections and #b7c6c2/10% for dark sections. Grid Background: Implement a background-size: 40px 40px pattern using linear-gradient(to right, #b7c6c220 1px, transparent 1px). Micro-interactions: Cards should have 300ms cubic-bezier(0.4, 0, 0.2, 1) transitions for transforms and shadows.

## 5. Layout

The layout follows a logical conversion funnel: Hero for immediate value prop, social proof for trust, a high-contrast split-section for problem/solution, a flexible bento grid for features, a numerical step-by-step process, and a high-energy final CTA.

## 6. Components

- **Abstract UI Mockup** — A browser-style mockup frame used to showcase software interface without high-fidelity images.
- **Testimonial Hi
