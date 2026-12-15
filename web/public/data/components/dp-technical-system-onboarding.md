# Technical System Onboarding (`dp-technical-system-onboarding`)

> A technical, research-backed onboarding system design using a dark slate palette with high-visibility signal orange accents. Optimized for high-fidelity AI systems, data science dashboards,…

## Metadata
- **ID:** `dp-technical-system-onboarding`
- **Slug:** `technical-system-onboarding`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Landing page sections
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/technical-system-onboarding/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A technical, research-backed onboarding system design using a dark slate palette with high-visibility signal orange accents. Optimized for high-fidelity AI systems, data science dashboards, fintech terminals, and developer tools. Features editorial modern grotesk typography, monospace metadata, grid-based layouts, and a modular 'Capabilities Matrix' structure. Emphasizes reliability, transparency, and deterministic control through structured information hierarchy and a professional, no-nonsense aesthetic.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/technical-system-onboarding/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/technical-system-onboarding/DESIGN.md`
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
  "summary": "A serious, enterprise-grade technical onboarding flow for complex AI or data systems. It utilizes a layered dark-mode interface with a rigid grid system, technical framing elements, and a high-contrast 'Signal Orange' accent color for primary actions. The layout is split between descriptive high-level overviews and granular 'Can/Cannot' matrices to establish system trust and boundaries.",
  "style": {
    "description": "Industrial/technical theme with a heavy emphasis on typography hierarchy. Primary font is Space Grotesk for geometric display headers, Inter for readable sans-serif body text, and JetBrains Mono for system-level metadata. Color palette is dominated by Slate-950 (#020617) backgrounds with accent color Signal Orange (#FF4F00). Animations are minimal and functional, utilizing cubic-bezier curves for 'slide-up' and 'fade-in' transitions.",
    "prompt": "### Visual Language & Style Guide\n\n**1. Colors:**\n- **Primary Background:** Slate-950 (#020617)\n- **Secondary Panels:** Slate-925 (#0a0f1c) and Slate-900 (#0f172a)\n- **Primary Accent (CTA):** Signal Orange (#FF4F00), Hover: #FF6A26\n- **Borders/Dividers:** Slate-800 (#1e293b) at 60% opacity\n- **Status Colors:** Online: Emerald-500; Warning/Limit: Deep Orange-900\n\n**2. Typography:**\n- **Display/Headers:** 'Space Grotesk', Medium (500) or Bold (700). Characterized by geometric shapes. \n- **Body Text:** 'Inter', Light (300) or Regular (400). Line height: 1.625.\n- **Technical Metadata:** 'JetBrains Mono', Regular (400). Used for versions, step counts, and system status.\n\n**3. Effects & UI Elements:**\n- **Grid Background:** 40px x 40px grid pattern in Slate-800, opacity 7%, with a radial mask fade.\n- **Borders:** 1px solid Slate-800. Use 'Tech Borders' (simulated by L-shaped corner strokes) in Slate-600 to frame containers.\n- **Buttons:** Sharp corners or very subtle 2px radius. High contrast text (White on Signal Orange).\n- **Animations:** Fade-in (0.6s, cubic-bezier(0.16, 1, 0.3, 1)) and Slide-up (0.5s, translateY(10px))."
  },
  "layout_and_structure": {
    "description": "The interface follows a 'Locked Terminal' layout with a fixed header and footer, and a scrolling central content panel. The main interaction area is a centered 12-column grid container with a 5/7 ratio split between high-level description and technical parameters.",
    "prompts": [
      {
        "part": "System Header",
        "prompt": "A fixed 64px (h-16) header with a Slate-950 background and 60% opacity backdrop blur. Left side features a small 32px square system icon (hexagon) and dual-line text: 'SYSTEM' (Mono, 10px) and 'PRODUCT NAME' (Display, 14px). Center-right contains a 128px horizontal progress bar in Slate-800 with a glowing Signal Orange fill representing step completion. Right side shows a pulse-animated 'Online' status indicator with a green dot."
      },
      {
        "part": "Central Narrative Panel",
        "prompt": "A 12-column grid layout inside a container with a maximum width of 1024px. \n- **Left Column (5 Cols):** 'Intro Section'. Large display header (48px-64px), descriptive body text (18px), and a boxed 'Transparency Note' using a Slate-950 background and info icon.\n- **Right Column (7 Cols):** 'Technical Parameters'. Separated by a 1px Slate-800 vertical divider. Contains two sub-columns for 'Capabilities' and 'Limitations'. Each list item is a 3-line card (title + description) with a 1px border that shifts from Slate-800 to Slate-600 on hover."
      },
      {
        "part": "Control Footer",
        "prompt": "A fixed 80px (h-20) footer. Left side has a 'Back' button using monospace text and a simple arrow icon. Right side features a 'Press Enter to Continue' micro-copy (hidden on mobile) and the primary 'Signal Orange' CTA button. The button must include a subtle white shimmer animation effect that travels across the surface every few seconds."
      }
    ]
  },
  "special_ui_components": [
    {
      "component": "Signal CTA Button",
      "description": "A high-visibility primary action button with an internal shimmer effect.",
      "prompt": "Rectangle button; background: #FF4F00; color: #FFFFFF; font-family: Inter; font-weight: 500; font-size: 14px; letter-spacing: 0.05em; padding: 12px 32px; transition: transform 0.2s; Includes a span with absolute positioning and an overflow-hidden parent that runs a 1.5s linear shimmer animation using a white-transparent-white gradient at a 45-degree angle."
    },
    {
      "component": "Capabilities Matrix Card",
      "description": "A technical listing card for system parameters.",
      "prompt": "Border: 1px solid #1e293b; background: rgba(15, 23, 42, 0.5); padding: 12px; transition: border-color 0.2s ease; Hover-state: border-color #475569; Internal Title: Text-slate-200, font-weight 500, size 14px; Internal Description: Text-slate-500, size 12px, line-height 1.5."
    }
  ],
  "special_notes": "MUST maintain high information density without clutter

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Technical System Onboarding

- **Source:** `sergiomonteiro-atlas/design-prompts` (`technical-system-onboarding`, pinned `6c609069`)
- **Category:** Onboarding (mapped: `Landing page sections`)
- **Industry:** AI & Tech
- **Author:** Shirley Lou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A technical, research-backed onboarding system design using a dark slate palette with high-visibility signal orange accents. Optimized for high-fidelity AI systems, data science dashboards, fintech terminals, and developer tools. Features editorial modern grotesk typography, monospace metadata, grid-based layouts, and a modular 'Capabilities Matrix' structure. Emphasizes reliability, transparency, and deterministic control through structured information hierarchy and a professional, no-nonsense aesthetic.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#020617`, `#FF4F00`, `#0a0f1c`, `#0f172a`, `#FF6A26`, `#1e293b`
- **Fonts:** `Space Grotesk`, `Inter`, `JetBrains Mono`, `Tech Borders`, `Capabilities Matrix` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Technical System Onboarding

> Category: Onboarding  ·  Industry: AI & Tech
> Auto-scaffolded from prompt [`technical-system-onboarding`](../../prompts/technical-system-onboarding/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Industrial/technical theme with a heavy emphasis on typography hierarchy. Primary font is Space Grotesk for geometric display headers, Inter for readable sans-serif body text, and JetBrains Mono for system-level metadata. Color palette is dominated by Slate-950 (#020617) backgrounds with accent color Signal Orange (#FF4F00). Animations are minimal and functional, utilizing cubic-bezier curves for 'slide-up' and 'fade-in' transitions.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#020617`
- `#FF4F00`
- `#0a0f1c`
- `#0f172a`
- `#FF6A26`
- `#1e293b`

## 3. Typography

- `Space Grotesk`
- `Inter`
- `JetBrains Mono`
- `Tech Borders`
- `Capabilities Matrix`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

### Visual Language & Style Guide

**1. Colors:**
- **Primary Background:** Slate-950 (#020617)
- **Secondary Panels:** Slate-925 (#0a0f1c) and Slate-900 (#0f172a)
- **Primary Accent (CTA):** Signal Orange (#FF4F00), Hover: #FF6A26
- **Borders/Dividers:** Slate-800 (#1e293b) at 60% opacity
- **Status Colors:** Online: Emerald-500; Warning/Limit: Deep Orange-900

**2. Typography:**
- **Display/Headers:** 'Space Grotesk', Medium (500) or Bold (700). Characterized by geometric shapes. 
- **Body Text:** 'Inter', Light (300) or Regular (400). Line height: 1.625.
- **Technical Metadata:** 'JetBrains Mono', Regular (400). Used for versions, step counts, and system status.

**3. Effects & UI Elements:**
- **Grid Background:** 40px x 40px grid pattern in Slate-800, opacity 7%, with a radial mask fade.
- **Borders:** 1px solid Slate-800. Use 'Tech Borders' (simulated by L-shaped corner strokes) in …

## 5. Layout

The interface follows a 'Locked Terminal' layout with a fixed header and footer, and a scrolling central content panel. The main interaction area is a centered 12-column grid
