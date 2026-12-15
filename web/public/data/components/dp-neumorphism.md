# Neumorphism (`dp-neumorphism`)

> Neumorphism creates the illusion of physical depth through carefully balanced dual shadows

## Metadata
- **ID:** `dp-neumorphism`
- **Slug:** `neumorphism`
- **Status:** `REFERENCE`
- **Section:** `design-systems` (design-systems, components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/neumorphism/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Neumorphism creates the illusion of physical depth through carefully balanced dual shadows
Source: designprompts.dev

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/neumorphism/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/neumorphism/DESIGN.md`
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
<design-system>

# Neumorphism (Soft UI) Design System

## Design Philosophy

**Core Principles**: Neumorphism creates the illusion of physical depth through carefully balanced dual shadows—one light source from the top-left, one dark shadow falling bottom-right—on monochromatic backgrounds. Elements appear to either extrude from the surface (convex/raised) or be pressed into it (concave/inset). The effect mimics soft, pillowed physical objects with realistic lighting, creating a "molded from the same material" aesthetic. Every element feels like it's part of the same continuous surface, either raised or pressed, never flat.

**Vibe**: Tactile, calm, modern, and physically grounded. This is UI that feels like cooler matte plastic or soft ceramic. It is satisfying and tangible. The aesthetic is deliberately restrained, utilizing a cooler grey palette to feel fresh and distinct from "warm" legacy neumorphism. The design prioritizes accessibility with WCAG AA compliant contrast ratios while maintaining the soft aesthetic.

**Unique Visual Signatures**:

- **Dual opposing RGB shadows** (top-left light, bottom-right dark) using alpha transparency for smoother, more realistic blending than solid hex shadows.

- **Monochromatic "Cool Grey" discipline** `#E0E5EC`) where shadows and highlights do all the visual heavy lifting. No flat backgrounds.

- **Same-surface illusion**: Elements appear to be part of the same material as the background—molded, not placed.

- **Deep Inset States**: Wells for icons and inputs that feel significantly deeper `insetDeep`) than standard pressed states, creating true 3D depth.

- **Soft, Hyper-Rounded Corners**: `32px` for containers and `16px` for smaller elements, reinforcing the pillowed, organic aesthetic.

- **Complex Nested Depth**: Visuals formed by nesting elements (Extruded → Inset → Extruded) to showcase the physics of the system.

- **Smooth Micro-interactions**: 300ms transitions with scale, rotation, and shadow depth changes. Floating animations for ambient motion.

- **Mobile-First Responsive**: Fully responsive with touch-friendly targets (44px minimum), hamburger menu, and maintained neumorphic aesthetic on all screen sizes.

---

## Design Token System (The DNA)

### Colors (Light Mode - Cool Monochromatic)

The entire palette is built around a single base cool grey. **All visual interest comes from shadow play, not color variety.**

- **Background**: `#E0E5EC` — The base "cool clay" surface. Everything is molded from this.

- **Foreground**: `#3D4852` — Dark blue-grey for primary text. Excellent contrast (7.5:1 ratio) for optimal readability.

- **Muted**: `#6B7280` — Cool grey for secondary text with WCAG AA compliant contrast (4.6:1 ratio on the background).

- **Accent**: `#6C63FF` — Soft violet for interactive highlights. Used sparingly for CTAs and focus states.

- **Accent Light**: `#8B84FF` — Lighter violet for gradients and hover states.

- **Accent Secondary**: `#38B2AC` — Teal for success states, checkmarks, and positive indicators.

- **Border**: `transparent` — Neumorphism **never** uses borders; shadows define all edges.

**Shadow Colors** (CRITICAL - RGBA for Smoothness):

- **Shadow Light**: `rgba(255, 255, 255, 0.5-0.6)` — Pure white with transparency for the light-source shadow (top-left).

- **Shadow Dark**: `rgb(163, 177, 198, 0.6-0.7)` — A specific cool blue-grey shadow color that matches the background tone perfectly (bottom-right).

### Typography

- **Display Font**: **"Plus Jakarta Sans"** (500, 600, 700, 800) — Modern geometric sans for headlines. Applied via `.font-display` class.

- **Body Font**: **"DM Sans"** (400, 500, 700) — Clean, highly legible sans-serif for all body text and UI elements.

- **Weights**:

- Display Headings: `font-extrabold` (800) with `tracking-tight`

- Headings: `font-bold` (700) with `tracking-tight`

- Body: `font-normal` (400) to `font-medium` (500)

- **Colors**:

- Primary: `#3D4852` (excellent contrast)

- Secondary/Muted: `#6B7280` (WCAG AA compliant)

- **Scale**: Responsive scale from `text-sm` (14px) to `text-7xl` (72px) for hero headlines

### Radius

- **Container / Card**: `32px` `rounded-[32px]`) — Very soft, friendly corners.

- **Base / Button**: `16px` `rounded-2xl`).

- **Inner Elements**: `12px` `rounded-xl`) or `9999px` `rounded-full`).

### Shadows & Effects (The Physics)

Shadows are defined using `rgba` for a premium, smooth finish.

**Extruded (Standard)** — The default resting state:

~~~css

box-shadow: 9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5);
~~~

- **Tailwind**: `shadow-[9px_9px_16px_rgb(163,177,198,0.6),-9px_-9px_16px_rgba(255,255,255,0.5)]`

**Extruded Hover (Lifted)** — For hover states:

~~~css

box-shadow: 12px 12px 20px rgb(163,177,198,0.7), -12px -12px 20px rgba(255,255,255,0.6);
~~~

- **Tailwind**: `shadow-[12px_12px_20px_rgb(163,177,198,0.7),-12px_-12px_20px_rgba(255,255,255,0.6)]`

**Extruded Small** — For smaller elements:

~~~css

box-shadow:

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Neumorphism

- **Source:** `sergiomonteiro-atlas/design-prompts` (`neumorphism`, pinned `6c609069`)
- **Category:** Design Systems & Styles (mapped: `Layouts`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Neumorphism creates the illusion of physical depth through carefully balanced dual shadows
Source: designprompts.dev

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#E0E5EC`, `#3D4852`, `#6B7280`, `#6C63FF`, `#8B84FF`, `#38B2AC`, `#A0AEC0`, `#A3B1C6`, `#8B95A5`
- **Fonts:** `Cool Grey`, `Plus Jakarta Sans`, `DM Sans` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Neumorphism

> Category: Design Systems & Styles  ·  Industry: General
> Auto-scaffolded from prompt [`neumorphism`](../../prompts/neumorphism/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Neumorphism creates the illusion of physical depth through carefully balanced dual shadows
Source: designprompts.dev

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#E0E5EC`
- `#3D4852`
- `#6B7280`
- `#6C63FF`
- `#8B84FF`
- `#38B2AC`
- `#A0AEC0`
- `#A3B1C6`
- `#8B95A5`

## 3. Typography

- `Cool Grey`
- `Plus Jakarta Sans`
- `DM Sans`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- Floating animations for ambient motion
- - **Accent Light**: `#8B84FF` — Lighter violet for gradients and hover states
- **Extruded Hover (Lifted)** — For hover states:
- - **Transition**: `duration-300 ease-out`
- - **Hover State**: `translate-y-[-1px]` (slight lift) + `Extruded Hover` shadow

## 8. Voice & Brand

Neumorphism creates the illusion of physical depth through carefully balanced dual shadows
Source: designprompts.dev

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
