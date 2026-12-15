# Hyperspeed Background (`dp-hyperspeed-background`)

> A high-performance, Three.js-based warp speed/hyperspeed background effect with customizable distortions, colors, and motion parameters. Supports multiple presets for different visual…

## Metadata
- **ID:** `dp-hyperspeed-background`
- **Slug:** `hyperspeed-background`
- **Status:** `REFERENCE`
- **Section:** `backgrounds` (backgrounds, components)
- **Category:** Backgrounds
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/hyperspeed-background/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A high-performance, Three.js-based warp speed/hyperspeed background effect with customizable distortions, colors, and motion parameters. Supports multiple presets for different visual styles.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/hyperspeed-background/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/hyperspeed-background/DESIGN.md`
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
# Hyperspeed Background

A high-performance warp speed/hyperspeed background effect built with Three.js and React. Features dynamic distortions, customizable color palettes, and interactive speed-up mechanics.

## Features
- **6 Built-in Presets**: From "Turbulent" to "Deep" space distortions.
- **Interactive Speed**: Press and hold interaction to trigger warp speed.
- **Three.js Powered**: Efficient WebGL rendering for smooth 60fps performance.
- **Fully Customizable**: Control road width, island size, lane count, and complex color schemes.

## Dependencies
- `three`: ^0.160.0
- `lucide-react`: latest
- `framer-motion`: latest

## Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `effectOptions` | `HyperspeedOptions` | `DEFAULT_OPTIONS` | Configuration object for the Three.js effect |
| `className` | `string` | `""` | Additional CSS classes for the container |

### HyperspeedOptions
```typescript
interface HyperspeedOptions {
  onSpeedUp?: () => void;
  onSlowDown?: () => void;
  distortion?: 'turbulentDistortion' | 'mountainDistortion' | 'xyDistortion' | 'LongRaceDistortion' | 'deepDistortion' | 'none';
  length?: number;
  roadWidth?: number;
  islandWidth?: number;
  lanesPerRoad?: number;
  fov?: number;
  fovSpeedUp?: number;
  speedUp?: number;
  colors?: {
    roadColor: number;
    islandColor: number;
    background: number;
    shoulderLines: number;
    brokenLines: number;
    leftCars: number[];
    rightCars: number[];
    sticks: number;
  };
  // ... and more geometric parameters
}
```

## Usage
```tsx
import { Hyperspeed, hyperspeedPresets } from '@/sd-components/a56948cd-644e-4457-bfed-94a964ee5903';

function Example() {
  return (
    <div className="w-full h-screen">
      <Hyperspeed effectOptions={hyperspeedPresets.one} />
    </div>
  );
}
```
~~~

~~~/src/App.tsx
import React, { useState } from 'react';
import { Hyperspeed, hyperspeedPresets } from './Component';
import { RefreshCw, Play, FastForward, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * App Demo for Hyperspeed Background
 * Shows the background with a minimalist interface to switch presets
 * and demonstrate the speed-up interaction.
 */
export default function App() {
  const [presetKey, setPresetKey] = useState<keyof typeof hyperspeedPresets>('one');
  const [isSpeeding, setIsSpeeding] = useState(false);

  return (
    <div className="relative w-full h-screen bg-[#1A1A1B] text-[#F9F9F9] font-sans overflow-hidden">
      {/* The Hyperspeed Background */}
      <Hyperspeed 
        effectOptions={{
          ...hyperspeedPresets[presetKey],
          onSpeedUp: () => setIsSpeeding(true),
          onSlowDown: () => setIsSpeeding(false),
        }} 
      />

      {/* Minimalist Overlay UI */}
      <div className="absolute inset-0 flex flex-col items-center justify-between p-12 pointer-events-none">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-2 uppercase italic font-black">
            Hyperspeed
          </h1>
          <p className="text-sm text-[#F9F9F9]/50 tracking-[0.2em] uppercase">
            Warp Speed Simulation • {presetKey.toUpperCase()}
          </p>
        </motion.div>

        {/* Center Hint */}
        <AnimatePresence mode="wait">
          {!isSpeeding && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex flex-col items-center gap-4 bg-black/20 backdrop-blur-sm px-8 py-6 rounded-3xl border border-white/5 shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                <Play size={20} fill="white" className="ml-1" />
              </div>
              <p className="text-sm font-medium opacity-80 uppercase tracking-widest">
                Press & Hold to Speed Up
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Preset Selector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-full max-w-2xl pointer-events-auto"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {(Object.keys(hyperspeedPresets) as Array<keyof typeof hyperspeedPresets>).map((key) => (
              <button
                key={key}
                onClick={() => setPresetKey(key)}
                className={`

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Hyperspeed Background

- **Source:** `sergiomonteiro-atlas/design-prompts` (`hyperspeed-background`, pinned `6c609069`)
- **Category:** Animations & Backgrounds (mapped: `Backgrounds`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A high-performance, Three.js-based warp speed/hyperspeed background effect with customizable distortions, colors, and motion parameters. Supports multiple presets for different visual styles.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#1A1A1B`, `#F9F9F9`
- **Fonts:** `Turbulent`, `Deep`, `LongRaceDistortion` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Hyperspeed Background

> Category: Animations & Backgrounds  ·  Industry: General
> Auto-scaffolded from prompt [`hyperspeed-background`](../../prompts/hyperspeed-background/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A high-performance, Three.js-based warp speed/hyperspeed background effect with customizable distortions, colors, and motion parameters. Supports multiple presets for different visual styles.

Source: ReactBits

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#1A1A1B`
- `#F9F9F9`

## 3. Typography

- `Turbulent`
- `Deep`
- `LongRaceDistortion`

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
- import { motion, AnimatePresence } from 'framer-motion';
- <motion
- transition={{ duration: 0
- 6, ease: [0

## 8. Voice & Brand

A high-performance, Three.js-based warp speed/hyperspeed background effect with customizable distortions, colors, and motion parameters. Supports multiple presets for different visual styles.

Source: ReactBits

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
