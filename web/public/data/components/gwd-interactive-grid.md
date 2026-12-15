# GWD Interactive Grid (`gwd-interactive-grid`)

> Coordinate dot and hairline grid with magnetic spotlight illumination, click shockwave ripples, and live HUD.

## Metadata
- **ID:** `gwd-interactive-grid`
- **Slug:** `gwd-interactive-grid`
- **Status:** `GWD_ORIGINAL`
- **Section:** `originals` (originals, backgrounds, components)
- **Category:** Backgrounds
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/flagships/GwdInteractiveGrid.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`shader-canvas`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital precision coordinate grid canvas featuring pointer radial illumination, propagating click shockwaves, and live coordinate cell readout.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `spacing` | `range` | `32` | Distance between grid vertices. |
| `dotRadius` | `range` | `1.6` | Base radius of each grid vertex. |
| `spotlightRadius` | `range` | `190` | Pointer illumination falloff distance. |
| `showLines` | `boolean` | `True` | Draws subtle architectural crosslines. |
| `showHud` | `boolean` | `True` | Shows live X/Y pixel and cell index HUD. |
| `accentColor` | `color` | `#93c5fd` | Illuminated vertex tint. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdInteractiveGrid.tsx into src/components/gwd/
```
**Imports:** `import { GwdInteractiveGrid } from './components/gwd/GwdInteractiveGrid';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdInteractiveGrid } from './GwdInteractiveGrid';

export function GwdInteractiveGridExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdInteractiveGrid
  spacing={32}
  dotRadius={1.6}
  spotlightRadius={190}
  showLines={true}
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
# AI Implementation Prompt — GWD Interactive Grid (`gwd-interactive-grid`)

## 1. Purpose
Original GoWorld.Digital precision coordinate grid canvas featuring pointer radial illumination, propagating click shockwaves, and live coordinate cell readout.

## 2. Desired Visual Result
Crisp engineering blueprint lattice that brightens dynamically under cursor spotlight and click shockwaves.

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
  - `spacing` (`range`, default `32`): Distance between grid vertices.
  - `dotRadius` (`range`, default `1.6`): Base radius of each grid vertex.
  - `spotlightRadius` (`range`, default `190`): Pointer illumination falloff distance.
  - `showLines` (`boolean`, default `true`): Draws subtle architectural crosslines.
  - `showHud` (`boolean`, default `true`): Shows live X/Y pixel and cell index HUD.
  - `accentColor` (`color`, default `"#93c5fd"`): Illuminated vertex tint.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Evaluates distance from pointer spotlight and active radial ripple rings per grid vertex on Canvas 2D.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdInteractiveGrid.tsx` inside your project component directory, import `{ GwdInteractiveGrid }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-interactive-grid']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdInteractiveGrid.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export interface GwdInteractiveGridProps {
  spacing?: number;
  dotRadius?: number;
  spotlightRadius?: number;
  showLines?: boolean;
  showHud?: boolean;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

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

export const GwdInteractiveGrid: React.FC<GwdInteractiveGridProps> = ({
  spacing = 32,
  dotRadius = 1.6,
  spotlightRadius = 190,
  showLines = true,
  showHud = true,
  accentColor = '#93c5fd',
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const ripplesRef = useRef<RippleWave[]>([]);
  const [coords, setCoords] = useState<{ x: number; y: number; cell: string }>({
    x: 0,
    y: 0,
    cell: '00:00',
  });
  const isReduced = usePrefersReducedMotion(reducedMotion);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gap = Math.max(16, Math.min(64, Number(spacing) || 32));
    const baseRadius = Math.max(0.8, Math.min(5, Number(dotRadius) || 1.6));
    const spotR = Math.max(60, Math.min(360, Number(spotlightRadius) || 190));

    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(200, container.clientHeight || 360);
    let rafId = 0;

    const configureCanvas = () => {
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(200, container.clientHeight || 360);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawGrid = (dt: number) => {
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, width, height);

      if (!isReduced) {
        const waves = ripplesRef.current;
        for (let i = waves.length - 1; i >= 0; i--) {
          waves[i].radius += dt * 320;
          waves[i].alpha -= dt * 0.9;
          if (waves[i].alpha <= 0) waves.splice(i, 1);
        }
      }

      if (showLines) {
        ctx.strokeStyle = 'rgba(255,255,255,0.045)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = gap * 0.5; x < width; x += gap) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
        }
        for (let y = gap * 0.5; y < height; y += gap) {
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
        }
        ctx.stroke();
      }

      const px = pointerRef.current.active ? pointerRef.current.x : width * 0.5;
      const py = pointerRef.current.active ? pointerRef.current.y : height * 0.5;

      for (let y = gap * 0.5; y < height; y += gap) {
        for (let x = gap * 0.5; x < width; x += gap) {
          const d = Math.hypot(x - px, y - py);
          const spotlight = pointerRef.current.active ? Math.max(0, 1 - d / spotR) : 0.15;

          let rippleBoost = 0;
          for (const wave of ripplesRef.current) {
            const wd = Math.abs(Math.hypot(x - wave.x, y - wave.y) - wave.radius);
            if (wd < 28) {
              rippleBoost = Math.max(rippleBoost, (1 - wd / 28) * wave.alpha);
            }
          }

          const energy = Math.min(1, spotlight * 0.85 + rippleBoost);
          ctx.fillStyle = energy > 0.18 ? accentColor : '#6b7282';
          ctx.globalAlpha = 0.25 + energy * 0.75;
          ctx.beginPath();
          ctx.arc(x, y, baseRadius + energy * 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    configureCanvas();
    drawGrid(0);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) drawGrid(0);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        drawGrid(dt);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [spacing, dotRadius, spotlightRadius, showLines, accentColor, isReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    pointerRef.current = { x, y, active: true };
    const col = String(Math.floor(x / Math.max(16, spacing))).padStart(2, '0');
    const row = String(Math.floor(y / Math.max(16, spacing))).padStart(2, '0');
    setCoords({ x, y, cell: `${col}:${row}` });
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isReduced) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    ripplesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      radius: 4,
      alpha: 1,
    });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      onClick={handleClick}
      data-testid="gwd-interactive-grid"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] cursor-crosshair ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      {showHud && (
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-white/70">
          <span>GWD // COORDINATE GRID · {spacing}PX</span>
          <span>
            X:{coords.x} Y:{coords.y} CELL {coords.cell} · CLICK RIPPLE
          </span>
        </div>
      )}
    </div>
  );
};

export default GwdInteractiveGrid;

```
### Usage Example (`GwdInteractiveGridExample.tsx`)
```ts
import React from 'react';
import { GwdInteractiveGrid } from './GwdInteractiveGrid';

export function GwdInteractiveGridExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdInteractiveGrid
  spacing={32}
  dotRadius={1.6}
  spotlightRadius={190}
  showLines={true}
      />
    </div>
  );
}

```

## Documentation
# GWD Interactive Grid (`gwd-interactive-grid`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital precision coordinate grid canvas featuring pointer radial illumination, propagating click shockwaves, and live coordinate cell readout.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdInteractiveGrid.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `spacing` | `range` | `32` | Distance between grid vertices. |
| `dotRadius` | `range` | `1.6` | Base radius of each grid vertex. |
| `spotlightRadius` | `range` | `190` | Pointer illumination falloff distance. |
| `showLines` | `boolean` | `true` | Draws subtle architectural crosslines. |
| `showHud` | `boolean` | `true` | Shows live X/Y pixel and cell index HUD. |
| `accentColor` | `color` | `"#93c5fd"` | Illuminated vertex tint. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
