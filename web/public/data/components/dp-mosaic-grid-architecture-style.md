# Mosaic Grid Architecture Style (`dp-mosaic-grid-architecture-style`)

> An architectural, technical-blueprint style design system featuring a minimalist mosaic grid, forest green (#1A3C2B) and light-gray paper-textured (#F7F7F5) palette. Optimized for B2B SaaS,…

## Metadata
- **ID:** `dp-mosaic-grid-architecture-style`
- **Slug:** `mosaic-grid-architecture-style`
- **Status:** `REFERENCE`
- **Section:** `design-systems` (design-systems, components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/mosaic-grid-architecture-style/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
An architectural, technical-blueprint style design system featuring a minimalist mosaic grid, forest green (#1A3C2B) and light-gray paper-textured (#F7F7F5) palette. Optimized for B2B SaaS, developer tools, and high-end agency portfolios. Key features include editorial typography with Space Grotesk, JetBrains Mono labels, bento grid layouts, and 2D flat wireframe aesthetics with zero shadows.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/mosaic-grid-architecture-style/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/mosaic-grid-architecture-style/DESIGN.md`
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
  "summary": "A sophisticated, structural design system inspired by technical blueprints and high-end UI wireframes. It utilizes a large-scale mosaic background of interlocking rectangular panels, razor-thin hairlines, and a prestige-green primary color. The aesthetic is flat, 2D, and emphasizes high negative space and structural precision.",
  "style": {
    "description": "The style is 'Technical Minimalist'. It pairs a sans-serif header (Space Grotesk) with a monospaced functional font (JetBrains Mono). The color scheme revolves around 'Paper' (#F7F7F5), 'Forest' (#1A3C2B), and 'Grid' (#3A3A38). It avoids all depth effects (shadows, gradients) in favor of 1px border-lines and flat color blocks. Micro-interactions are snappy with linear or standard ease-out curves.",
    "prompt": "Create a design system using a 'Paper' background (#F7F7F5) and 'Forest Green' (#1A3C2B) as the primary brand color. Typography: Use 'Space Grotesk' for bold, tight-tracking headers (font-size: 64px-96px, line-height: 0.9); 'General Sans' for body text; and 'JetBrains Mono' for all labels, tags, and small technical metadata (font-size: 10px-12px, tracking: 0.1em). Borders: Use 1px hairlines in #3A3A38 at 20% opacity for all dividers. Palette: Primary Forest (#1A3C2B), Coral (#FF8C69), Mint (#9EFFBF), and Gold (#F4D35E). Styling: No box shadows. All components must have 0px or 2px (sm) border-radius. Images should use 'mix-blend-luminosity' with a 90% opacity and shift to full color on hover."
  },
  "layout_and_structure": {
    "description": "A vertical-scroll structure characterized by section-wide dividers and a background mosaic grid. Sections are divided by explicit 1px horizontal lines. Components often sit in a 'Bento Grid' format where blocks are separated by 1px gaps.",
    "prompts": [
      {
        "part": "Mosaic Background",
        "prompt": "Implement a full-page background pattern using an SVG mosaic of interlocking rectangular panels. Panels should have varying sizes (large squares, horizontal strips, vertical blocks) divided by 0.5px hairlines (#3A3A38 at 0.3 opacity). Fill all panels with #F7F7F5. The pattern should repeat seamlessly."
      },
      {
        "part": "Technical Navigation",
        "prompt": "Fixed top header with a 1px border-bottom (#3A3A38/20). Left side: square logo box (32x32px) in #1A3C2B with a white icon. Center: Nav links in JetBrains Mono, 10px, uppercase, prefixed with numerical indices (e.g., '01. Pricing'). Right side: Ghost button (1px border) and a solid Forest green button."
      },
      {
        "part": "Hero Section",
        "prompt": "Large typography layout. Header text 'Space Grotesk' 8xl, tracking-tight, forest green. Subtext in JetBrains Mono, 14px, all-caps, with a vertical 1px line on the left. Include an abstract wireframe graphic on the right: a square container with a dashed circular orbit and a luminosity-blended image."
      },
      {
        "part": "Bento Feature Grid",
        "prompt": "A 2x2 grid layout with a 1px 'Grid' color gap separating the cells. Each cell has a 'Paper' (#F7F7F5) background, 32px padding, and a monospaced header label with a colored left-border accent (Coral, Mint, Gold). Include internal 'mockup' boxes that simulate code snippets or UI errors using monospaced text and flat color chips."
      },
      {
        "part": "Technical Form CTA",
        "prompt": "A centered 640px wide form box. Background: #F7F7F5, Border: 1px hairline. Add four L-shaped 'corner markers' (10px x 10px) in #1A3C2B at each corner of the container. Form fields use solid white backgrounds with 1px borders and monospaced labels positioned directly above inputs."
      }
    ]
  },
  "special_ui_components": [
    {
      "component": "Status Badge",
      "description": "A minimalist indicator for system status.",
      "prompt": "Create an inline-flex container with 1px border (#1A3C2B/20). Inside, place a 8px x 8px square dot of solid #1A3C2B followed by JetBrains Mono text at 10px, uppercase, tracking-widest. Padding: 4px 12px."
    },
    {
      "component": "Network Topology Graph",
      "description": "An abstract SVG visualization of a design system network.",
      "prompt": "A circular container (max-width: 450px) with 1px border. Central 16px solid forest green node. Three orbiting nodes on dashed paths (140px radius). Connect nodes to center using 1px solid lines at 0.2 opacity. Animate orbiting nodes with a linear 20s infinite rotation."
    },
    {
      "component": "Monospaced Testimonial Card",
      "description": "Flat testimonial card with technical metadata.",
      "prompt": "1px bordered square card. Top: Quote icon and star ratings (5 icons, 10px each). Body: Monospaced text at 12px, line-height 1.6. Bottom: 1px top border with user avatar (square, no radius) and name/title in JetBrains Mono."
    }
  ]
}
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Mosaic Grid Architecture Style

- **Source:** `sergiomonteiro-atlas/design-prompts` (`mosaic-grid-architecture-style`, pinned `6c609069`)
- **Category:** Design Systems & Styles (mapped: `Layouts`)
- **Industry:** AI & Tech
- **Author:** Shirley Lou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
An architectural, technical-blueprint style design system featuring a minimalist mosaic grid, forest green (#1A3C2B) and light-gray paper-textured (#F7F7F5) palette. Optimized for B2B SaaS, developer tools, and high-end agency portfolios. Key features include editorial typography with Space Grotesk, JetBrains Mono labels, bento grid layouts, and 2D flat wireframe aesthetics with zero shadows.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#F7F7F5`, `#1A3C2B`, `#3A3A38`, `#FF8C69`, `#9EFFBF`, `#F4D35E`
- **Fonts:** `Technical Minimalist`, `Paper`, `Forest`, `Grid`, `Forest Green`, `Space Grotesk` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Mosaic Grid Architecture Style

> Category: Design Systems & Styles  ·  Industry: AI & Tech
> Auto-scaffolded from prompt [`mosaic-grid-architecture-style`](../../prompts/mosaic-grid-architecture-style/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

The style is 'Technical Minimalist'. It pairs a sans-serif header (Space Grotesk) with a monospaced functional font (JetBrains Mono). The color scheme revolves around 'Paper' (#F7F7F5), 'Forest' (#1A3C2B), and 'Grid' (#3A3A38). It avoids all depth effects (shadows, gradients) in favor of 1px border-lines and flat color blocks. Micro-interactions are snappy with linear or standard ease-out curves.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#F7F7F5`
- `#1A3C2B`
- `#3A3A38`
- `#FF8C69`
- `#9EFFBF`
- `#F4D35E`

## 3. Typography

- `Technical Minimalist`
- `Paper`
- `Forest`
- `Grid`
- `Forest Green`
- `Space Grotesk`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Create a design system using a 'Paper' background (#F7F7F5) and 'Forest Green' (#1A3C2B) as the primary brand color. Typography: Use 'Space Grotesk' for bold, tight-tracking headers (font-size: 64px-96px, line-height: 0.9); 'General Sans' for body text; and 'JetBrains Mono' for all labels, tags, and small technical metadata (font-size: 10px-12px, tracking: 0.1em). Borders: Use 1px hairlines in #3A3A38 at 20% opacity for all dividers. Palette: Primary Forest (#1A3C2B), Coral (#FF8C69), Mint (#9EFFBF), and Gold (#F4D35E). Styling: No box shadows. All components must have 0px or 2px (sm) border-radius. Images should use 'mix-blend-luminosity' with a 90% opacity and shift to full color on hover.

## 5. Layout

A vertical-scroll structure characterized by section-wide dividers and a background mosaic grid. Sections are divided by explicit 1px horizontal lines. Components often sit in a 'Bento Grid' format where blocks are separated by 1px gaps.

## 6. Components

- **Status Badge** — A minimalist indicator for system status.
- **Network Topology Graph** — An abstract SVG visualization of a desig
