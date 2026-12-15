# Ghost Cursor (`dp-ghost-cursor`)

> A fluid, smoky cursor trail effect using Three.js shader materials and post-processing bloom.

## Metadata
- **ID:** `dp-ghost-cursor`
- **Slug:** `ghost-cursor`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** UI Components
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/ghost-cursor/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A fluid, smoky cursor trail effect using Three.js shader materials and post-processing bloom.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/ghost-cursor/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/ghost-cursor/DESIGN.md`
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
# GhostCursor

A fluid, smoky cursor trail effect using Three.js shader materials and post-processing bloom. This component adds a cinematic, ghostly trail that follows the cursor with organic movement.

## Usage

```tsx
import { GhostCursor } from '@/sd-components/72b3d7f3-3ac5-4819-9e63-117cebf79200';

const MyComponent = () => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '500px' }}>
      {/* Content here */}
      
      <GhostCursor 
        color="#B19EEF"
        trailLength={20}
      />
    </div>
  );
};
```

**Note**: The parent container should have `position: relative` or similar positioning context, as the GhostCursor uses `absolute inset-0`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `color` | `string` | `'#B19EEF'` | Base color of the trail |
| `brightness` | `number` | `1` | Brightness multiplier |
| `trailLength` | `number` | `50` | Length of the motion trail (number of previous positions) |
| `inertia` | `number` | `0.5` | Movement inertia (0-1), higher means more lag/fluidity |
| `bloomStrength` | `number` | `0.1` | Intensity of the glow effect |
| `bloomRadius` | `number` | `1.0` | Radius of the bloom blur |
| `bloomThreshold` | `number` | `0.025` | Brightness threshold for bloom |
| `grainIntensity` | `number` | `0.05` | Film grain intensity (0-1) |
| `edgeIntensity` | `number` | `0` | Edge accentuation intensity |
| `mixBlendMode` | `CSSProperties['mixBlendMode']` | `'screen'` | CSS blend mode for the canvas |
| `fadeDelayMs` | `number` | `1000` (desktop) | Delay before trail fades out when idle |
| `fadeDurationMs` | `number` | `1500` (desktop) | Duration of fade out animation |
| `zIndex` | `number` | `10` | CSS z-index of the canvas |
| `className` | `string` | `undefined` | Additional CSS classes |

## Dependencies

- `three`: Required for WebGL rendering
~~~

~~~/src/App.tsx
import React from 'react';
import { GhostCursor } from './Component';

const App = () => {
  return (
    <div style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      backgroundColor: '#111', 
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden'
    }}>
      <div className="z-20 text-center pointer-events-none select-none">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter">Ghost Cursor</h1>
        <p className="text-gray-400 text-lg">Move your cursor to see the effect</p>
      </div>

      <GhostCursor
        // Visuals
        color="#B19EEF"
        brightness={1.2}
        edgeIntensity={0}
        // Trail and motion
        trailLength={20}
        inertia={0.4}
        // Post-processing
        grainIntensity={0.05}
        bloomStrength={0.5}
        bloomRadius={0.7}
        bloomThreshold={0}
        // Fade-out behavior
        fadeDelayMs={200}
        fadeDurationMs={1000}
      />
      
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 bg-gradient-to-tr from-purple-900/10 to-blue-900/10" />
    </div>
  );
};

export default App;
~~~

~~~/package.json
{
  "name": "ghost-cursor",
  "version": "1.0.0",
  "description": "A fluid, smoky cursor trail effect using Three.js",
  "main": "src/Component.tsx",
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "three": "^0.160.0",
    "@types/three": "^0.160.0"
  }
}
~~~

~~~/src/Component.tsx
import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

type GhostCursorProps = {
  className?: string;
  style?: React.CSSProperties;
  trailLength?: number;
  inertia?: number;
  grainIntensity?: number;
  bloomStrength?: number;
  bloomRadius?: number;
  bloomThreshold?: number;
  brightness?: number;
  color?: string;
  mixBlendMode?: React.CSSProperties['mixBlendMode'];
  edgeIntensity?: number;
  maxDevicePixelRatio?: number;
  targetPixels?: number;
  fadeDelayMs?: number;
  fadeDurationMs?: number;
  zIndex?: number;
};

/**
 * GhostCursor component creates a fluid, smoky cursor trail effect using Three.js.
 * It uses custom shaders for the fluid simulation and post-processing for bloom/grain.
 */
export const GhostCursor: React.FC<GhostCursorProps> = ({
  className,
  style,
  trailLength = 50,
  inertia = 0.5,
  grainIntensity = 0.05,
  bloomStrength = 0.1,
  bloomRadius = 1.0,
  bloomThreshold = 0.025,
  brightness = 1,
  color = '#B19EEF',
  mixBlendMode = 'screen',
  edgeIntensity = 0,
  maxDevicePixelRatio = 0.5,
  ta

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Ghost Cursor

- **Source:** `sergiomonteiro-atlas/design-prompts` (`ghost-cursor`, pinned `6c609069`)
- **Category:** Components (mapped: `UI Components`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A fluid, smoky cursor trail effect using Three.js shader materials and post-processing bloom.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#B19EEF`, `#111`, `#fff`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Ghost Cursor

> Category: Components  ·  Industry: General
> Auto-scaffolded from prompt [`ghost-cursor`](../../prompts/ghost-cursor/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A fluid, smoky cursor trail effect using Three.js shader materials and post-processing bloom.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#B19EEF`
- `#111`
- `#fff`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- | `trailLength` | `number` | `50` | Length of the motion trail (number of previous positions) |
- | `fadeDurationMs` | `number` | `1500` (desktop) | Duration of fade out animation |
- // Trail and motion

## 8. Voice & Brand

A fluid, smoky cursor trail effect using Three.js shader materials and post-processing bloom.

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
