# GWD Gradient Motion (`gwd-gradient-motion`)

> Multi-stop animated aurora and mesh gradient stage with curated color presets, softness, grain, and cursor drift.

## Metadata
- **ID:** `gwd-gradient-motion`
- **Slug:** `gwd-gradient-motion`
- **Status:** `GWD_ORIGINAL`
- **Section:** `originals` (originals, backgrounds, components)
- **Category:** Backgrounds
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/flagships/GwdGradientMotion.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`shader-canvas`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital atmospheric dark-first backdrop rendering soft composited light fields on Canvas 2D with optional film grain and pointer light drift.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `palette` | `select` | `obsidian-ice` | Curated dark-first chromatic theme. |
| `speed` | `range` | `0.7` | Orb drift velocity. |
| `softness` | `range` | `68` | Radial falloff softness. |
| `grain` | `range` | `0.08` | Subtle dithered grain overlay intensity. |
| `cursorDrift` | `boolean` | `True` | Shifts primary light orbs gently with pointer coordinates. |
| `showOverlayLabel` | `boolean` | `True` | Displays editorial overlay typography inside stage. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdGradientMotion.tsx into src/components/gwd/
```
**Imports:** `import { GwdGradientMotion } from './components/gwd/GwdGradientMotion';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdGradientMotion } from './GwdGradientMotion';

export function GwdGradientMotionExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdGradientMotion
  palette={"obsidian-ice"}
  speed={0.7}
  softness={68}
  grain={0.08}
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
# AI Implementation Prompt — GWD Gradient Motion (`gwd-gradient-motion`)

## 1. Purpose
Original GoWorld.Digital atmospheric dark-first backdrop rendering soft composited light fields on Canvas 2D with optional film grain and pointer light drift.

## 2. Desired Visual Result
Restrained deep obsidian stage layered with smoothly drifting multi-stop chromatic orbs and micro grain.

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
  - `palette` (`select`, default `"obsidian-ice"`): Curated dark-first chromatic theme.
  - `speed` (`range`, default `0.7`): Orb drift velocity.
  - `softness` (`range`, default `68`): Radial falloff softness.
  - `grain` (`range`, default `0.08`): Subtle dithered grain overlay intensity.
  - `cursorDrift` (`boolean`, default `true`): Shifts primary light orbs gently with pointer coordinates.
  - `showOverlayLabel` (`boolean`, default `true`): Displays editorial overlay typography inside stage.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Three screen-composited radial gradients orbit gently on harmonic trajectories with optional cursor parallax.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdGradientMotion.tsx` inside your project component directory, import `{ GwdGradientMotion }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-gradient-motion']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdGradientMotion.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export type GradientPalettePreset =
  | 'obsidian-ice'
  | 'emerald-telemetry'
  | 'amber-noir'
  | 'studio-violet';

export interface GwdGradientMotionProps {
  palette?: GradientPalettePreset;
  speed?: number;
  softness?: number;
  grain?: number;
  cursorDrift?: boolean;
  showOverlayLabel?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const PALETTES: Record<GradientPalettePreset, { base: string; stops: [string, string, string] }> = {
  'obsidian-ice': {
    base: '#07090e',
    stops: ['#1d4ed8', '#38bdf8', '#6366f1'],
  },
  'emerald-telemetry': {
    base: '#060b0a',
    stops: ['#059669', '#34d399', '#0ea5e9'],
  },
  'amber-noir': {
    base: '#0c0907',
    stops: ['#d97706', '#fbbf24', '#e11d48'],
  },
  'studio-violet': {
    base: '#09070e',
    stops: ['#7c3aed', '#c084fc', '#3b82f6'],
  },
};

function usePrefersReducedMotion(override?: boolean): boolean {
  const [prefers, setPrefers] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefers(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  return Boolean(override || prefers);
}

export const GwdGradientMotion: React.FC<GwdGradientMotionProps> = ({
  palette = 'obsidian-ice',
  speed = 0.7,
  softness = 68,
  grain = 0.08,
  cursorDrift = true,
  showOverlayLabel = true,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const isReduced = usePrefersReducedMotion(reducedMotion);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const theme = PALETTES[palette] ?? PALETTES['obsidian-ice'];
    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(200, container.clientHeight || 360);
    let rafId = 0;
    let time = 0;

    const configureCanvas = () => {
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(200, container.clientHeight || 360);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawStage = (t: number) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = theme.base;
      ctx.fillRect(0, 0, width, height);

      const blurFactor = Math.max(0.25, Math.min(1.5, (Number(softness) || 68) / 70));
      const pxShift = cursorDrift ? (pointerRef.current.x - 0.5) * width * 0.22 : 0;
      const pyShift = cursorDrift ? (pointerRef.current.y - 0.5) * height * 0.22 : 0;

      ctx.globalCompositeOperation = 'screen';
      const nodes = [
        {
          x: width * (0.3 + 0.18 * Math.sin(t * 0.7)) + pxShift * 0.7,
          y: height * (0.38 + 0.16 * Math.cos(t * 0.55)) + pyShift * 0.7,
          r: Math.max(width, height) * 0.45 * blurFactor,
          color: theme.stops[0],
        },
        {
          x: width * (0.72 + 0.16 * Math.cos(t * 0.6)) - pxShift * 0.5,
          y: height * (0.45 + 0.2 * Math.sin(t * 0.5)) - pyShift * 0.5,
          r: Math.max(width, height) * 0.4 * blurFactor,
          color: theme.stops[1],
        },
        {
          x: width * (0.5 + 0.22 * Math.sin(t * 0.45 + 1.2)) + pxShift * 0.35,
          y: height * (0.68 + 0.15 * Math.cos(t * 0.8 + 0.8)) + pyShift * 0.35,
          r: Math.max(width, height) * 0.42 * blurFactor,
          color: theme.stops[2],
        },
      ];

      for (const orb of nodes) {
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        grad.addColorStop(0, `${orb.color}aa`);
        grad.addColorStop(0.5, `${orb.color}38`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.globalCompositeOperation = 'source-over';

      const grainAlpha = Math.max(0, Math.min(0.4, Number(grain) || 0));
      if (grainAlpha > 0.01) {
        ctx.fillStyle = `rgba(255,255,255,${(grainAlpha * 0.28).toFixed(3)})`;
        const step = 6;
        for (let y = 0; y < height; y += step) {
          for (let x = ((y + Math.floor(t * 17)) % 2) * 3; x < width; x += step * 2) {
            if (((x * 13 + y * 7) % 11) > 7) {
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
      }
    };

    configureCanvas();
    drawStage(0.4);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) drawStage(0.4);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt * Math.max(0.05, Number(speed) || 0.7);
        drawStage(time);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [palette, speed, softness, grain, cursorDrift, isReduced]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (!cursorDrift) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect || !rect.width || !rect.height) return;
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        };
      }}
      data-testid="gwd-gradient-motion"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      {showOverlayLabel && (
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5">
          <span className="inline-flex w-fit items-center rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-[#f4f1eb]/90 backdrop-blur-md">
            GWD // AURORA STAGE · {palette}
          </span>
          <div className="max-w-md">
            <p className="font-serif text-3xl text-[#f4f1eb] tracking-tight">
              Restrained chromatic depth.
            </p>
            <p className="mt-1 text-xs text-white/70">
              Multi-stop procedural light stage with cursor drift &amp; zero external shader blobs.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GwdGradientMotion;

```
### Usage Example (`GwdGradientMotionExample.tsx`)
```ts
import React from 'react';
import { GwdGradientMotion } from './GwdGradientMotion';

export function GwdGradientMotionExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdGradientMotion
  palette={"obsidian-ice"}
  speed={0.7}
  softness={68}
  grain={0.08}
      />
    </div>
  );
}

```

## Documentation
# GWD Gradient Motion (`gwd-gradient-motion`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital atmospheric dark-first backdrop rendering soft composited light fields on Canvas 2D with optional film grain and pointer light drift.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdGradientMotion.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `palette` | `select` | `"obsidian-ice"` | Curated dark-first chromatic theme. |
| `speed` | `range` | `0.7` | Orb drift velocity. |
| `softness` | `range` | `68` | Radial falloff softness. |
| `grain` | `range` | `0.08` | Subtle dithered grain overlay intensity. |
| `cursorDrift` | `boolean` | `true` | Shifts primary light orbs gently with pointer coordinates. |
| `showOverlayLabel` | `boolean` | `true` | Displays editorial overlay typography inside stage. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
