# GWD ASCII Stream (`gwd-ascii-stream`)

> Real-time procedural ASCII glyph flow canvas with pointer turbulence and reduced-motion static rendering.

## Metadata
- **ID:** `gwd-ascii-stream`
- **Slug:** `gwd-ascii-stream`
- **Status:** `GWD_ORIGINAL`
- **Section:** `originals` (originals, backgrounds, components)
- **Category:** Backgrounds
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/flagships/GwdAsciiStream.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`shader-canvas`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital Canvas 2D ASCII glyph field driven by layered harmonic waves, adjustable character presets, pointer ripple turbulence, and ResizeObserver DPR calibration.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `charset` | `select` | `telemetry` | Glyph ramp mapped from low to peak wave energy. |
| `speed` | `range` | `1` | Time multiplier for harmonic wave drift. |
| `density` | `range` | `14` | Pixel grid pitch per glyph cell. |
| `color` | `color` | `#93c5fd` | Foreground ink color for rendered glyphs. |
| `turbulence` | `range` | `0.85` | Spatial wave frequency multiplier. |
| `interactive` | `boolean` | `True` | Injects cursor ripple bloom within 150px radius. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdAsciiStream.tsx into src/components/gwd/
```
**Imports:** `import { GwdAsciiStream } from './components/gwd/GwdAsciiStream';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdAsciiStream } from './GwdAsciiStream';

export function GwdAsciiStreamExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdAsciiStream
  charset={"telemetry"}
  speed={1}
  density={14}
  color={"#93c5fd"}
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
# AI Implementation Prompt — GWD ASCII Stream (`gwd-ascii-stream`)

## 1. Purpose
Original GoWorld.Digital Canvas 2D ASCII glyph field driven by layered harmonic waves, adjustable character presets, pointer ripple turbulence, and ResizeObserver DPR calibration.

## 2. Desired Visual Result
Continuous monochrome-or-tinted monospace glyph waves flowing across a dark studio canvas with luminous cursor disturbance.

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
  - `charset` (`select`, default `"telemetry"`): Glyph ramp mapped from low to peak wave energy.
  - `speed` (`range`, default `1`): Time multiplier for harmonic wave drift.
  - `density` (`range`, default `14`): Pixel grid pitch per glyph cell.
  - `color` (`color`, default `"#93c5fd"`): Foreground ink color for rendered glyphs.
  - `turbulence` (`range`, default `0.85`): Spatial wave frequency multiplier.
  - `interactive` (`boolean`, default `true`): Injects cursor ripple bloom within 150px radius.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Multi-harmonic sine/cosine field evaluated per cell on requestAnimationFrame; freezes to a legible static frame when reducedMotion or prefers-reduced-motion is active.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdAsciiStream.tsx` inside your project component directory, import `{ GwdAsciiStream }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-ascii-stream']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdAsciiStream.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export type AsciiCharsetPreset = 'telemetry' | 'binary' | 'matrix' | 'blocks';

export interface GwdAsciiStreamProps {
  charset?: AsciiCharsetPreset;
  speed?: number;
  density?: number;
  color?: string;
  turbulence?: number;
  interactive?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const CHARSETS: Record<AsciiCharsetPreset, string> = {
  telemetry: ' .:-=+*#%@',
  binary: ' 01011001',
  matrix: ' .,:;ox#%$',
  blocks: ' ░▒▓█',
};

function usePrefersReducedMotion(override?: boolean): boolean {
  const [prefers, setPrefers] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefers(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  return Boolean(override || prefers);
}

export const GwdAsciiStream: React.FC<GwdAsciiStreamProps> = ({
  charset = 'telemetry',
  speed = 1,
  density = 14,
  color = '#93c5fd',
  turbulence = 0.85,
  interactive = true,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const isReduced = usePrefersReducedMotion(reducedMotion);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const glyphs = CHARSETS[charset] ?? CHARSETS.telemetry;
    const cellSize = Math.max(8, Math.min(28, Number(density) || 14));
    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(200, container.clientHeight || 360);
    let rafId = 0;
    let time = 0;

    const configureCanvas = () => {
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(200, container.clientHeight || 360);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `600 ${Math.max(10, Math.floor(cellSize * 0.82))}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / cellSize);
      const rows = Math.ceil(height / cellSize);
      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      for (let row = 0; row < rows; row++) {
        const y = row * cellSize + cellSize * 0.5;
        for (let col = 0; col < cols; col++) {
          const x = col * cellSize + cellSize * 0.5;
          const nx = col / Math.max(1, cols);
          const ny = row / Math.max(1, rows);

          let wave =
            Math.sin(nx * 6.5 * turbulence + t * 1.35) +
            Math.cos(ny * 5.2 * turbulence - t * 0.95) +
            Math.sin((nx + ny) * 4.5 - t * 0.7);

          let energy = (wave + 3) / 6;

          if (interactive && pointerRef.current.active) {
            const dx = x - px;
            const dy = y - py;
            const dist = Math.hypot(dx, dy);
            const radius = 150;
            if (dist < radius) {
              const influence = 1 - dist / radius;
              energy = Math.min(1, energy + influence * 0.65 * (0.6 + 0.4 * Math.sin(dist * 0.08 - t * 4)));
            }
          }

          const clamped = Math.max(0, Math.min(0.999, energy));
          const charIndex = Math.floor(clamped * glyphs.length);
          const ch = glyphs[charIndex] ?? ' ';
          if (ch === ' ') continue;

          ctx.globalAlpha = 0.14 + clamped * 0.82;
          ctx.fillStyle = color;
          ctx.fillText(ch, x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    configureCanvas();
    drawFrame(0.6);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) drawFrame(0.6);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt * Math.max(0.05, Number(speed) || 1);
        drawFrame(time);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [charset, speed, density, color, turbulence, interactive, isReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      data-testid="gwd-ascii-stream"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] select-none ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
        <span>GWD // ASCII STREAM · {charset}</span>
        <span>{isReduced ? 'STATIC REDUCED MOTION' : '60FPS FLOW'}</span>
      </div>
    </div>
  );
};

export default GwdAsciiStream;

```
### Usage Example (`GwdAsciiStreamExample.tsx`)
```ts
import React from 'react';
import { GwdAsciiStream } from './GwdAsciiStream';

export function GwdAsciiStreamExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdAsciiStream
  charset={"telemetry"}
  speed={1}
  density={14}
  color={"#93c5fd"}
      />
    </div>
  );
}

```

## Documentation
# GWD ASCII Stream (`gwd-ascii-stream`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital Canvas 2D ASCII glyph field driven by layered harmonic waves, adjustable character presets, pointer ripple turbulence, and ResizeObserver DPR calibration.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdAsciiStream.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `charset` | `select` | `"telemetry"` | Glyph ramp mapped from low to peak wave energy. |
| `speed` | `range` | `1` | Time multiplier for harmonic wave drift. |
| `density` | `range` | `14` | Pixel grid pitch per glyph cell. |
| `color` | `color` | `"#93c5fd"` | Foreground ink color for rendered glyphs. |
| `turbulence` | `range` | `0.85` | Spatial wave frequency multiplier. |
| `interactive` | `boolean` | `true` | Injects cursor ripple bloom within 150px radius. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
