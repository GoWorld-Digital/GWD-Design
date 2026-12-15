# Brutalist E-commerce Page (`dp-brutalist-e-commerce-page`)

> A brutalist editorial e-commerce style guide inspired by poster-campaign aesthetics. Characterized by massive grotesque typography (Clash Display), soft-blurred gradient forms in red-orange…

## Metadata
- **ID:** `dp-brutalist-e-commerce-page`
- **Slug:** `brutalist-e-commerce-page`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Product showcases
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/brutalist-e-commerce-page/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A brutalist editorial e-commerce style guide inspired by poster-campaign aesthetics. Characterized by massive grotesque typography (Clash Display), soft-blurred gradient forms in red-orange tones (#DB4A2B, #F8A348), and a warm cream background (#E4E2DD). This aesthetic is optimized for high-end fashion, architecture, or lifestyle brands that want a 'poster-first' digital presence. Features include scroll-triggered entrance animations, mix-blend-mode interactions, and a clean, borderless grid structure.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/brutalist-e-commerce-page/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/brutalist-e-commerce-page/DESIGN.md`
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
  "summary": "Raw Form is a high-contrast, brutalist design system that prioritizes typographic drama and atmospheric depth. It replaces traditional container-heavy UI with massive type breaks, soft organic gradients, and a sharp, grid-based hierarchy.",
  "style": {
    "description": "The style blends the raw energy of Swiss Brutalism with a refined, warm color palette. It uses 'Clash Display' for heavy headlines and 'Satoshi' for functional sans-serif body text. The color scheme is anchored by #E4E2DD (Base), #1E1E1E (Primary), and #DB4A2B (Accent Red). Animations are smooth, utilizing cubic-bezier curves for a premium feel.",
    "prompt": "Apply a Brutalist Poster aesthetic. Background: #E4E2DD; Primary Text: #1E1E1E. Typography: Use 'Clash Display' for headings (700 weight, tight tracking -0.05em, leading 0.75) and 'Satoshi' for body (400-500 weight). Accent Colors: #DB4A2B (Red-Orange), #F8A348 (Warm Orange), #FF89A9 (Soft Pink). Gradients: Use large, soft-blurred radial blobs (100px+ blur) with `mix-blend-mode: multiply` behind typography. Global Animations: Implement a slide-up entrance for all elements using `cubic-bezier(0.16, 1, 0.3, 1)` over 0.8s. Selection Color: #DB4A2B with white text. Scrollbar: 8px width, #DB4A2B thumb, #E4E2DD track."
  },
  "layout_and_structure": {
    "description": "A vertically-oriented layout featuring full-viewport typographic heroes, massive category dividers, and borderless product grids.",
    "prompts": [
      {
        "part": "Navigation",
        "prompt": "Minimalist fixed navigation. Left: Brand logo in 'Clash Display' (bold, uppercase, 2xl). Center: Text links in Satoshi (medium, 14px, tracked out 0.1em). Right: Icon set (Search, Bag) using 20px Lucide icons. Apply `mix-blend-difference` on mobile; standard dark text on desktop."
      },
      {
        "part": "Hero Section",
        "prompt": "Full viewport height. Background features three large, blurred blobs in #DB4A2B and #F8A348 pulsing slowly. Headline: 'Clash Display', 18vw size, uppercase, line-height 0.75, with second line indented 15vw. Subtext: Max-width 400px, 20px font size. CTA: Primary solid black button with white hover slide-in effect; Secondary text link in #DB4A2B with arrow icon."
      },
      {
        "part": "Product Grid",
        "prompt": "Responsive grid (1 col mobile, 3 col desktop) with 16px horizontal and 64px vertical gap. Items: 3/4 aspect ratio images with subtle hover scale (1.05). Metadata: Product names in bold uppercase Satoshi, 14px, tracking 0.15em. Price in #444444. Hover state triggers an #FF89A9 color shift on title."
      },
      {
        "part": "Category Divider",
        "prompt": "Full-width section with 128px vertical padding. Background contains a faint radial gradient (#F8A348/20%). Headline: 'Clash Display', 12vw, uppercase, tracking-tighter, slightly transparent (opacity 0.9). Right-aligned or left-aligned depending on section sequence."
      },
      {
        "part": "Campaign Block",
        "prompt": "Section background #D9D6D0. 12-column grid. Left 8 cols: 'Clash Display' headline at 6vw, leading 0.9. Right 4 cols: Vertical stack featuring thin dividers (#1E1E1E/20%) and 'Read More' links with arrow-up-right icons inside circular borders."
      },
      {
        "part": "Footer",
        "prompt": "Background #1E1E1E, text #E4E2DD. 4-column layout. Column 1: Large brand logo and social icons. Columns 2-3: Link lists in 14px Satoshi. Bottom section: Massive year indicator ('2024') in background-style text (#FFFFFF/10%) at 10vw size, right-aligned copyright notice."
      }
    ]
  },
  "special_ui_components": [
    {
      "component": "Interactive CTA Button",
      "description": "A high-contrast button with a directional fill animation.",
      "prompt": "Rectangular button, no border-radius. Background #1E1E1E, text #E4E2DD. On hover, a white background (#FFFFFF) slides from left-to-right (transform -100% to 0) behind the text. Text color transitions to #DB4A2B on hover. Duration: 0.3s ease-out."
    },
    {
      "component": "Animated Gradient Blobs",
      "description": "Soft organic shapes that provide depth behind text.",
      "prompt": "Position absolute divs with `width: 60vw; height: 60vw;`. Colors: #DB4A2B and #F8A348. Apply `filter: blur(140px)` and `mix-blend-mode: multiply`. Animate using a slow pulse (opacity 0.6 to 0.9) and slight translation over 10-15 seconds."
    }
  ]
}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Brutalist E-commerce Page

- **Source:** `sergiomonteiro-atlas/design-prompts` (`brutalist-e-commerce-page`, pinned `6c609069`)
- **Category:** E-commerce (mapped: `Product showcases`)
- **Industry:** E-commerce & Retail
- **Author:** Shirley Lou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A brutalist editorial e-commerce style guide inspired by poster-campaign aesthetics. Characterized by massive grotesque typography (Clash Display), soft-blurred gradient forms in red-orange tones (#DB4A2B, #F8A348), and a warm cream background (#E4E2DD). This aesthetic is optimized for high-end fashion, architecture, or lifestyle brands that want a 'poster-first' digital presence. Features include scroll-triggered entrance animations, mix-blend-mode interactions, and a clean, borderless grid structure.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#E4E2DD`, `#1E1E1E`, `#DB4A2B`, `#F8A348`, `#FF89A9`
- **Fonts:** `Clash Display`, `Satoshi` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Brutalist E-commerce Page

> Category: E-commerce  ·  Industry: E-commerce & Retail
> Auto-scaffolded from prompt [`brutalist-e-commerce-page`](../../prompts/brutalist-e-commerce-page/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

The style blends the raw energy of Swiss Brutalism with a refined, warm color palette. It uses 'Clash Display' for heavy headlines and 'Satoshi' for functional sans-serif body text. The color scheme is anchored by #E4E2DD (Base), #1E1E1E (Primary), and #DB4A2B (Accent Red). Animations are smooth, utilizing cubic-bezier curves for a premium feel.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#E4E2DD`
- `#1E1E1E`
- `#DB4A2B`
- `#F8A348`
- `#FF89A9`

## 3. Typography

- `Clash Display`
- `Satoshi`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Apply a Brutalist Poster aesthetic. Background: #E4E2DD; Primary Text: #1E1E1E. Typography: Use 'Clash Display' for headings (700 weight, tight tracking -0.05em, leading 0.75) and 'Satoshi' for body (400-500 weight). Accent Colors: #DB4A2B (Red-Orange), #F8A348 (Warm Orange), #FF89A9 (Soft Pink). Gradients: Use large, soft-blurred radial blobs (100px+ blur) with `mix-blend-mode: multiply` behind typography. Global Animations: Implement a slide-up entrance for all elements using `cubic-bezier(0.16, 1, 0.3, 1)` over 0.8s. Selection Color: #DB4A2B with white text. Scrollbar: 8px width, #DB4A2B thumb, #E4E2DD track.

## 5. Layout

A vertically-oriented layout featuring full-viewport typographic heroes, massive category dividers, and borderless product grids.

## 6. Components

- **Interactive CTA Button** — A high-contrast button with a directional fill animation.
- **Animated Gradient Blobs** — Soft organic shapes that provide depth behind text.

## 7. Motion

_REVIEW: none captured._

## 8. Voice & Brand

A brutalist editorial e-commerce style guide inspired by poster-campaign aesthetics. Characterized by massive grotesque typography (Clash Display), soft-blurred gradient forms in red-orange tones (#DB4A2B, #F8A348), and a warm cre
