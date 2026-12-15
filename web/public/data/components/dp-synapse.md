# Synapse (`dp-synapse`)

> A high-performance 'neural' dark mode design system characterized by deep black backgrounds (#030303), vibrant neon accents in violet (#8B5CF6) and cyan (#06B6D4), and a sophisticated blend…

## Metadata
- **ID:** `dp-synapse`
- **Slug:** `synapse`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Landing page sections
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/synapse/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A high-performance 'neural' dark mode design system characterized by deep black backgrounds (#030303), vibrant neon accents in violet (#8B5CF6) and cyan (#06B6D4), and a sophisticated blend of editorial serif typography (Instrument Serif) with functional sans-serif (Inter). The style utilizes glassmorphism, animated mesh gradients, and 'shimmer' text effects to evoke a sense of advanced intelligence, encryption, and institutional-grade technology. Ideal for Fintech, AI, Cybersecurity, and Web3 verticals where speed, security, and technical sophistication are core values.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/synapse/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/synapse/DESIGN.md`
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
  "summary": "The Synapse design system is a futuristic, dark-themed interface that combines large-scale editorial typography with intricate micro-interactions, floating ambient orbs, and high-contrast color accents to create a premium, high-tech user experience.",
  "style": {
    "description": "The style essence relies on a 'Vantablack' foundation with layers of transparency and glowing blurs. Typography pairings utilize 'Instrument Serif' for high-impact headings and 'Inter' for crisp readability. Motion is central, featuring infinite tickers, floating orbs, and subtle bounce animations.",
    "prompt": "### Visual Theme\n- **Base Background:** #030303 (Solid Black).\n- **Accent Colors:** Violet (#8B5CF6), Cyan (#06B6D4), Emerald (#10B981 for status).\n- **Typography:** \n  - Headings: 'Instrument Serif', Weight: 400-500, Tracking: -0.02em to -0.05em.\n  - Body/UI: 'Inter', Weights: 300, 400, 600. \n  - Data/Metrics: 'Inter' or Monospace, Tracking: Widest (0.2em) for labels.\n- **Gradients:** \n  - Violet Glow: `rgba(139, 92, 246, 0.4)` blur(40px to 120px).\n  - Cyan Glow: `rgba(6, 182, 212, 0.4)` blur(40px to 120px).\n  - Text Shimmer: Linear gradient (90deg, #a78bfa 0%, #ffffff 40%, #ffffff 60%, #22d3ee 100%) background-size 200%.\n- **Effects:** \n  - Glassmorphism: `rgba(10, 10, 10, 0.7)` with `backdrop-filter: blur(16px)` and `border: 1px solid rgba(255, 255, 255, 0.1)`.\n  - Shadows: Violet/Cyan outer glows (`box-shadow: 0 0 20px -10px #8b5cf6`).\n- **Animations:** \n  - Floating Orbs: `translateY(-20px) scale(1.05)` over 6-15s.\n  - Staggered Entrances: `opacity: 0; transform: translateY(20px)` to `opacity: 1; transform: translateY(0)` with 0.2s delay increments."
  },
  "layout_and_structure": {
    "description": "The layout follows a modular vertical stack with a centered fixed-navigation pill. It transitions from a massive centered hero to a high-density horizontal ticker, then into a grid of feature cards, followed by a dark code integration block.",
    "prompts": [
      {
        "part": "Fixed Navigation Pill",
        "prompt": "Create a floating glass navigation bar. Width: 95% max-width 672px. Position: top-6, left-1/2, -translate-x-1/2. Style: rounded-full, glass background (#0a0a0a/0.7), 1px white/10 border. Content: Left-aligned logo (4px gradient circle + 'Instrument Serif' text), center-aligned links (12px uppercase Inter, neutral-400), right-aligned CTA (White background, black text, rounded-full)."
      },
      {
        "part": "Hero Section",
        "prompt": "Large centered hero section. Background: Radial gradient at top-center (#8b5cf6/40) and left-center (#06b6d4/0.08). Heading: Massive font-serif (text-6xl to text-9xl), leading-0.9, white text with the last word featuring a 'shimmer' animation. Subtext: Max-width 2xl, Inter font, neutral-400, text-lg. Interactive: Centered primary 'Shiny Border' button and secondary text link with 1s delay staggered entry animation."
      },
      {
        "part": "Metrics Ticker",
        "prompt": "Full-width infinite horizontal scroll bar. Height: ~60px. Background: #000/40, border-y 1px white/5. Content: Pairs of labels (text-10px mono, uppercase, neutral-500) and values (text-base mono, white or accent colors). Speed: 40s linear loop."
      },
      {
        "part": "Feature Grid",
        "prompt": "3-column grid of cards. Cards: Border #ffffff/5, Background #ffffff/2, padding 40px, rounded-3xl. Hover State: Lift translateY(-12px), border-color violet/40, background intensity increase. Layout: Top icon in a 48px square tinted box, font-serif title, neutral-400 body text."
      },
      {
        "part": "Code Integration Block",
        "prompt": "Dark IDE-style window. Background: #080808/80, 1px white/10 border, 24px border-radius. Toolbar: Top bar with 3 decorative window controls (red/yellow/green low-opacity), file name in mono font, and copy icon. Code: Monospaced font with syntax highlighting (Violet for imports/const, Cyan for classes, Emerald for strings, Grey for comments)."
      },
      {
        "part": "Footer",
        "prompt": "Background #050505, top border white/5. Layout: 4-column grid. Branding: Large font-serif logo. Content: Category headings in 10px uppercase tracking-widest Inter. Bottom Bar: copyright on left, 'All Systems Operational' emerald status indicator with pulsing dot on right."
      }
    ]
  },
  "special_ui_components": [
    {
      "component": "Shiny Border Button",
      "description": "A button with a continuously spinning conic gradient border that creates a thin neon line effect.",
      "prompt": "Outer container: `padding: 1px`, `border-radius: 9999px`, `overflow: hidden`. Inner Content: `background: #0a0a0a`, `padding: 16px 40px`, `z-index: 1`. Animation: A pseudo-element `::before` with `background: conic-gradient(from 0deg, transparent 0%, #8b5cf6 40%, #06b6d4 50%, transparent 60%)`, sizing 200%x200%, rotating infinitely at 4s per loop."
    },
    {
      "component": "

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Synapse

- **Source:** `sergiomonteiro-atlas/design-prompts` (`synapse`, pinned `6c609069`)
- **Category:** Landing Pages (mapped: `Landing page sections`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A high-performance 'neural' dark mode design system characterized by deep black backgrounds (#030303), vibrant neon accents in violet (#8B5CF6) and cyan (#06B6D4), and a sophisticated blend of editorial serif typography (Instrument Serif) with functional sans-serif (Inter). The style utilizes glassmorphism, animated mesh gradients, and 'shimmer' text effects to evoke a sense of advanced intelligence, encryption, and institutional-grade technology. Ideal for Fintech, AI, Cybersecurity, and Web3 verticals where speed, security, and technical sophistication are core values.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#030303`, `#8B5CF6`, `#06B6D4`, `#10B981`, `#a78bfa`, `#ffffff`, `#22d3ee`
- **Fonts:** `Vantablack`, `Instrument Serif`, `Inter` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Synapse

> Category: Landing Pages  ·  Industry: General
> Auto-scaffolded from prompt [`synapse`](../../prompts/synapse/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

The style essence relies on a 'Vantablack' foundation with layers of transparency and glowing blurs. Typography pairings utilize 'Instrument Serif' for high-impact headings and 'Inter' for crisp readability. Motion is central, featuring infinite tickers, floating orbs, and subtle bounce animations.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#030303`
- `#8B5CF6`
- `#06B6D4`
- `#10B981`
- `#a78bfa`
- `#ffffff`
- `#22d3ee`

## 3. Typography

- `Vantablack`
- `Instrument Serif`
- `Inter`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

### Visual Theme
- **Base Background:** #030303 (Solid Black).
- **Accent Colors:** Violet (#8B5CF6), Cyan (#06B6D4), Emerald (#10B981 for status).
- **Typography:** 
  - Headings: 'Instrument Serif', Weight: 400-500, Tracking: -0.02em to -0.05em.
  - Body/UI: 'Inter', Weights: 300, 400, 600. 
  - Data/Metrics: 'Inter' or Monospace, Tracking: Widest (0.2em) for labels.
- **Gradients:** 
  - Violet Glow: `rgba(139, 92, 246, 0.4)` blur(40px to 120px).
  - Cyan Glow: `rgba(6, 182, 212, 0.4)` blur(40px to 120px).
  - Text Shimmer: Linear gradient (90deg, #a78bfa 0%, #ffffff 40%, #ffffff 60%, #22d3ee 100%) background-size 200%.
- **Effects:** 
  - Glassmorphism: `rgba(10, 10, 10, 0.7)` with `backdrop-filter: blur(16px)` and `border: 1px solid rgba(255, 255, 255, 0.1)`.
  - Shadows: Violet/Cyan outer glows (`box-shadow: 0 0 20px -10px #8b5cf6`).
- **Animations:** 
  - Floating Orbs: `translate …

## 5. Layout

The layout follows a modular vertical stack with a centered fixed-navigation pill. It transitions from a massive centered hero to a high-density horizontal ticker, then into a grid of feature cards, followed by a dark code integration block.

## 6. Components

- **Shiny Border Button** — A button with a continuously spinning conic gradient border that creates a thin neon line effect.
- **Interactive
