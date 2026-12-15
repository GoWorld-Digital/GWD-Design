# GWD Noise Overlay (`gwd-noise-overlay`)

> Procedural Canvas 2D film grain generator adding zero-asset analog surface texture over dark gradients.

## Metadata
- **ID:** `gwd-noise-overlay`
- **Slug:** `gwd-noise-overlay`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, backgrounds, originals)
- **Category:** Visual Effects
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdNoiseOverlay.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`shader-canvas`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital deterministic LCG Canvas 2D noise texture layer with configurable grain pixel resolution, opacity, and refresh cadence.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `opacity` | `range` | `0.14` | Overlay blend opacity. |
| `grainSize` | `range` | `2` | Pixel scale multiplier per noise texel. |
| `refreshFps` | `range` | `12` | Frames per second for animated grain (0 for static). |
| `tintColor` | `color` | `#e2e8f0` | Foreground status pill ink color. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdNoiseOverlay.tsx into src/components/gwd/
```
**Imports:** `import { GwdNoiseOverlay } from './components/gwd/GwdNoiseOverlay';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdNoiseOverlay } from './GwdNoiseOverlay';

export function GwdNoiseOverlayExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdNoiseOverlay
  opacity={0.14}
  grainSize={2}
  refreshFps={12}
  tintColor={"#e2e8f0"}
      />
    </div>
  );
}

```

### Requirements
- React 18+ or 19+
- TypeScript 5+
- Tailwind CSS 3.4+ / 4+

## AI Implementation Prompt
```text
# AI Implementation Prompt — GWD Noise Overlay (`gwd-noise-overlay`)

## 1. Purpose
Original GoWorld.Digital deterministic LCG Canvas 2D noise texture layer with configurable grain pixel resolution, opacity, and refresh cadence.

## 2. Desired Visual Result
Fine monochrome film grain blended over an obsidian gradient stage with zero image downloads.

## 3. Functional Requirements
- Render cleanly inside dark-first (`#090a0d`) GWD studio stages without layout collapse.
- Recalibrate sizing dynamically when container dimensions change (`ResizeObserver` for canvas components).
- Expose typed props matching every playground control cleanly without spreading unknown DOM attributes.
- Clean up all timers, intervals, `ResizeObserver` instances, and `requestAnimationFrame` handles on unmount.

## 4. Target Framework
React 18/19 + TypeScript (`.tsx`) + Tailwind CSS utilities.

## 5. Dependencies
None (pure React + TypeScript + Web APIs)

## 6. Props & Configuration
  - `opacity` (`range`, default `0.14`): Overlay blend opacity.
  - `grainSize` (`range`, default `2`): Pixel scale multiplier per noise texel.
  - `refreshFps` (`range`, default `12`): Frames per second for animated grain (0 for static).
  - `tintColor` (`color`, default `"#e2e8f0"`): Foreground status pill ink color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Generates deterministic ImageData noise buffers at configurable FPS; renders static grain when reducedMotion is active.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdNoiseOverlay.tsx` inside your project component directory, import `{ GwdNoiseOverlay }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-noise-overlay']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdNoiseOverlay.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export interface GwdNoiseOverlayProps {
  opacity?: number;
  grainSize?: number;
  refreshFps?: number;
  tintColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdNoiseOverlay: React.FC<GwdNoiseOverlayProps> = ({
  opacity = 0.14,
  grainSize = 2,
  refreshFps = 12,
  tintColor = '#e2e8f0',
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pixel = Math.max(1, Math.min(6, Math.round(Number(grainSize) || 2)));
    let width = Math.max(200, container.clientWidth || 560);
    let height = Math.max(200, container.clientHeight || 300);
    let timerId = 0;

    const resize = () => {
      width = Math.max(200, container.clientWidth || 560);
      height = Math.max(200, container.clientHeight || 300);
      canvas.width = Math.max(32, Math.floor(width / pixel));
      canvas.height = Math.max(32, Math.floor(height / pixel));
    };

    const paintNoise = (seed: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const image = ctx.createImageData(w, h);
      const data = image.data;
      let state = (seed * 1664525 + 1013904223) >>> 0;
      for (let i = 0; i < data.length; i += 4) {
        state = (state * 1664525 + 1013904223) >>> 0;
        const val = (state >>> 24) & 0xff;
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = val > 128 ? 200 : 80;
      }
      ctx.putImageData(image, 0, 0);
    };

    resize();
    paintNoise(42);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        resize();
        paintNoise(42);
      });
      observer.observe(container);
    }

    if (!isReduced && refreshFps > 0) {
      let frame = 1;
      const intervalMs = Math.max(40, Math.round(1000 / Math.min(30, refreshFps)));
      timerId = window.setInterval(() => {
        frame += 1;
        paintNoise(frame * 17);
      }, intervalMs);
    }

    return () => {
      if (timerId) window.clearInterval(timerId);
      observer?.disconnect();
    };
  }, [grainSize, refreshFps, isReduced]);

  return (
    <div
      ref={containerRef}
      data-testid="gwd-noise-overlay"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative flex min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#121622] via-[#0b0e16] to-[#08090d] p-6 text-[#f4f1eb] ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
        style={{ opacity: Math.max(0, Math.min(0.6, Number(opacity) || 0.14)), imageRendering: 'pixelated' }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/65">
          GWD // PROCEDURAL GRAIN
        </span>
        <span
          className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[11px]"
          style={{ color: tintColor }}
        >
          {Math.round(opacity * 100)}% OPACITY
        </span>
      </div>
      <div className="relative z-10 max-w-md">
        <h3 className="font-serif text-3xl tracking-tight text-[#f4f1eb]">
          Tactile micro-texture without image assets.
        </h3>
        <p className="mt-2 text-sm text-white/65">
          Deterministic Canvas 2D LCG film grain that adds atmospheric depth across dark-first surfaces.
        </p>
      </div>
    </div>
  );
};

export default GwdNoiseOverlay;

```
### Usage Example (`GwdNoiseOverlayExample.tsx`)
```ts
import React from 'react';
import { GwdNoiseOverlay } from './GwdNoiseOverlay';

export function GwdNoiseOverlayExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdNoiseOverlay
  opacity={0.14}
  grainSize={2}
  refreshFps={12}
  tintColor={"#e2e8f0"}
      />
    </div>
  );
}

```

## Documentation
# GWD Noise Overlay (`gwd-noise-overlay`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Visual Effects`

Original GoWorld.Digital deterministic LCG Canvas 2D noise texture layer with configurable grain pixel resolution, opacity, and refresh cadence.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdNoiseOverlay.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `opacity` | `range` | `0.14` | Overlay blend opacity. |
| `grainSize` | `range` | `2` | Pixel scale multiplier per noise texel. |
| `refreshFps` | `range` | `12` | Frames per second for animated grain (0 for static). |
| `tintColor` | `color` | `"#e2e8f0"` | Foreground status pill ink color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
