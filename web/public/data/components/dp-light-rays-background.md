# Light Rays Background (`dp-light-rays-background`)

> A minimalist showcase of a high-end WebGL light rays background effect with mouse interaction and atmospheric motion.

## Metadata
- **ID:** `dp-light-rays-background`
- **Slug:** `light-rays-background`
- **Status:** `REFERENCE`
- **Section:** `backgrounds` (backgrounds, components)
- **Category:** Backgrounds
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/light-rays-background/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A minimalist showcase of a high-end WebGL light rays background effect with mouse interaction and atmospheric motion.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/light-rays-background/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/light-rays-background/DESIGN.md`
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
You are given a task to integrate an existing React component in the codebase

~~~/README.md
# LightRays

A high-end, high-performance WebGL light ray background effect. It creates cinematic, atmospheric lighting that responds to mouse movement and animates organically.

## Features
- **WebGL Accelerated**: Smooth 60fps performance using OGL.
- **Interactive**: Rays can tilt and follow mouse movement.
- **Customizable**: Control origin, color, spread, speed, distortion, and more.
- **Lightweight**: Zero external heavy dependencies (uses OGL).

## Dependencies
- `ogl`: ^1.0.11
- `framer-motion`: latest
- `lucide-react`: latest

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `raysOrigin` | `RaysOrigin` | `'top-center'` | The starting point of the rays |
| `raysColor` | `string` | `'#ffffff'` | The hex color of the light rays |
| `raysSpeed` | `number` | `1` | Animation speed multiplier |
| `lightSpread` | `number` | `1` | Width of the light beam |
| `rayLength` | `number` | `2` | Length of rays relative to container |
| `pulsating` | `boolean` | `false` | Enable breathing intensity effect |
| `followMouse` | `boolean` | `true` | Whether rays tilt towards mouse |
| `mouseInfluence` | `number` | `0.1` | Intensity of mouse tracking |
| `noiseAmount` | `number` | `0.0` | Amount of film grain/noise |
| `distortion` | `number` | `0.0` | Wave distortion amount |

## Usage

```tsx
import { LightRays } from '@/sd-components/f0a75623-66d9-49e2-a9a9-aacf9ca7fe87';

function MyPage() {
  return (
    <div className="relative w-full h-[600px] bg-slate-950 overflow-hidden">
      <LightRays
        raysOrigin="top-center"
        raysColor="#00ffff"
        raysSpeed={1.5}
        lightSpread={0.8}
        rayLength={1.2}
        followMouse={true}
      />
      <div className="relative z-10">
        <h1>Cinematic Lighting</h1>
      </div>
    </div>
  );
}
```
~~~

~~~/src/App.tsx
import { LightRays } from './Component';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

/**
 * Demo application for LightRays component.
 * Showcases a high-end atmospheric background with a minimalist interface.
 */

export default function App() {
  return (
    <main className="relative w-full h-screen bg-[#1A1A1B] flex items-center justify-center overflow-hidden">
      {/* The background effect */}
      <LightRays
        raysOrigin="top-center"
        raysColor="#00ffff"
        raysSpeed={1.5}
        lightSpread={1.2}
        rayLength={1.8}
        followMouse={true}
        mouseInfluence={0.3}
        noiseAmount={0.03}
        distortion={0.08}
      />

      {/* Minimalist Overlay */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-white/90">
            LightRays
          </h1>
          
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#00ffff]/50 to-transparent mx-auto" />
          
          <p className="text-white/40 text-lg md:text-xl font-light max-w-md mx-auto">
            High-end WebGL atmospheric lighting. Interactive, lightweight, and cinematic.
          </p>
        </motion.div>
      </div>

      {/* Required Reply Button as per instructions */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() => window.history.back()}
        className="fixed bottom-12 right-12 z-20 flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all backdrop-blur-md group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Reply</span>
      </motion.button>

      {/* Subtle floating shadow container as per style guide */}
      <div className="fixed inset-24 pointer-events-none rounded-[40px] shadow-[0_0_80px_rgba(0,0,0,0.2)] border border-white/5" />
    </main>
  );
}
~~~

~~~/package.json
{
  "name": "light-rays-showcase",
  "description": "Atmospheric WebGL light rays background effect",
  "dependencies": {
    "ogl": "^1.0.11",
    "lucide-react": "latest",
    "framer-motion": "latest",
    "clsx": "latest",
    "tailwind-merge": "latest"
  }
}
~~~

~~~/src/Component.tsx
import { useRef, useEffect, useState } from 'react';
import { Renderer, Program, Triangle, Mesh } from 'ogl';

/**
 * LightRays Background Component
 * 
 * A high-performance WebGL-based light ray effect that simulates atmospheric lighting.
 * Supports various origins, mouse following, and organic movement.
 */

export type RaysOrigin =
  | 'top-center'
  | 'top-left'

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Light Rays Background

- **Source:** `sergiomonteiro-atlas/design-prompts` (`light-rays-background`, pinned `6c609069`)
- **Category:** Animations & Backgrounds (mapped: `Backgrounds`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A minimalist showcase of a high-end WebGL light rays background effect with mouse interaction and atmospheric motion.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#ffffff`, `#00ffff`, `#1A1A1B`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Light Rays Background

> Category: Animations & Backgrounds  ·  Industry: General
> Auto-scaffolded from prompt [`light-rays-background`](../../prompts/light-rays-background/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A minimalist showcase of a high-end WebGL light rays background effect with mouse interaction and atmospheric motion.

Source: ReactBits

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#ffffff`
- `#00ffff`
- `#1A1A1B`

## 3. Typography

- `Atmospheric WebGL light rays background effect`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- - `framer-motion`: latest
- import { motion } from 'framer-motion';
- <motion
- transition={{ duration: 0
- 8, ease: [0

## 8. Voice & Brand

A minimalist showcase of a high-end WebGL light rays background effect with mouse interaction and atmospheric motion.

Source: ReactBits

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
