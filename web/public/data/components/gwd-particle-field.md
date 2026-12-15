# GWD Particle Field (`gwd-particle-field`)

> High-FPS procedural flow-field and constellation particle canvas with repel, attract, and orbit pointer modes.

## Metadata
- **ID:** `gwd-particle-field`
- **Slug:** `gwd-particle-field`
- **Status:** `GWD_ORIGINAL`
- **Section:** `originals` (originals, backgrounds, components)
- **Category:** Backgrounds
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/flagships/GwdParticleField.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`shader-canvas`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital Canvas 2D particle swarm combining smooth trigonometric curl-style steering with constellation linking and configurable cursor physics.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `particleCount` | `range` | `85` | Active particle count. |
| `speed` | `range` | `1` | Particle drift velocity multiplier. |
| `particleSize` | `range` | `2.2` | Base particle dot radius in pixels. |
| `linkOpacity` | `range` | `0.25` | Maximum opacity of short-range particle links. |
| `pointerMode` | `select` | `repel` | Interaction field applied around pointer. |
| `color` | `color` | `#93c5fd` | Fill and link color. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdParticleField.tsx into src/components/gwd/
```
**Imports:** `import { GwdParticleField } from './components/gwd/GwdParticleField';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdParticleField } from './GwdParticleField';

export function GwdParticleFieldExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdParticleField
  particleCount={85}
  speed={1}
  particleSize={2.2}
  linkOpacity={0.25}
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
# AI Implementation Prompt — GWD Particle Field (`gwd-particle-field`)

## 1. Purpose
Original GoWorld.Digital Canvas 2D particle swarm combining smooth trigonometric curl-style steering with constellation linking and configurable cursor physics.

## 2. Desired Visual Result
Fluid constellation of glowing particles drifting along continuous vector currents.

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
  - `particleCount` (`range`, default `85`): Active particle count.
  - `speed` (`range`, default `1`): Particle drift velocity multiplier.
  - `particleSize` (`range`, default `2.2`): Base particle dot radius in pixels.
  - `linkOpacity` (`range`, default `0.25`): Maximum opacity of short-range particle links.
  - `pointerMode` (`select`, default `"repel"`): Interaction field applied around pointer.
  - `color` (`color`, default `"#93c5fd"`): Fill and link color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Trigonometric flow field with toroidal screen wrapping and pointer force vector modes (repel, attract, orbit).

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdParticleField.tsx` inside your project component directory, import `{ GwdParticleField }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-particle-field']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdParticleField.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export type ParticlePointerMode = 'repel' | 'attract' | 'orbit';

export interface GwdParticleFieldProps {
  particleCount?: number;
  speed?: number;
  particleSize?: number;
  linkOpacity?: number;
  pointerMode?: ParticlePointerMode;
  color?: string;
  reducedMotion?: boolean;
  className?: string;
}

interface FlowParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  sizeOffset: number;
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

export const GwdParticleField: React.FC<GwdParticleFieldProps> = ({
  particleCount = 85,
  speed = 1.0,
  particleSize = 2.2,
  linkOpacity = 0.25,
  pointerMode = 'repel',
  color = '#93c5fd',
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const isReduced = usePrefersReducedMotion(reducedMotion);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = Math.max(15, Math.min(200, Math.round(Number(particleCount) || 85)));
    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(200, container.clientHeight || 360);
    let rafId = 0;
    let time = 0;

    const particles: FlowParticle[] = Array.from({ length: count }, (_, idx) => ({
      x: ((idx * 73) % 997) / 997 * width,
      y: ((idx * 137) % 991) / 991 * height,
      vx: 0,
      vy: 0,
      sizeOffset: (idx % 4) * 0.35,
    }));

    const configureCanvas = () => {
      const prevW = width;
      const prevH = height;
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(200, container.clientHeight || 360);
      if (prevW > 0 && prevH > 0) {
        const sx = width / prevW;
        const sy = height / prevH;
        for (const p of particles) {
          p.x *= sx;
          p.y *= sy;
        }
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (dt: number) => {
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, width, height);

      const moveSpeed = Math.max(0.1, Number(speed) || 1);
      const baseSize = Math.max(0.8, Number(particleSize) || 2.2);
      const maxLinkAlpha = Math.max(0, Math.min(1, Number(linkOpacity) || 0));

      if (!isReduced) {
        time += dt * moveSpeed;
        for (const p of particles) {
          const angle =
            Math.sin((p.x / width) * Math.PI * 2 + time * 0.6) +
            Math.cos((p.y / height) * Math.PI * 2 - time * 0.45);
          p.vx = p.vx * 0.92 + Math.cos(angle) * 26 * moveSpeed * 0.08;
          p.vy = p.vy * 0.92 + Math.sin(angle) * 26 * moveSpeed * 0.08;

          if (pointerRef.current.active) {
            const dx = p.x - pointerRef.current.x;
            const dy = p.y - pointerRef.current.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 4 && dist < 140) {
              const force = (1 - dist / 140) * 140 * dt;
              if (pointerMode === 'repel') {
                p.vx += (dx / dist) * force;
                p.vy += (dy / dist) * force;
              } else if (pointerMode === 'attract') {
                p.vx -= (dx / dist) * force;
                p.vy -= (dy / dist) * force;
              } else {
                p.vx += (-dy / dist) * force;
                p.vy += (dx / dist) * force;
              }
            }
          }

          p.x += p.vx * dt * 2.4;
          p.y += p.vy * dt * 2.4;
          if (p.x < 0) p.x += width;
          if (p.x > width) p.x -= width;
          if (p.y < 0) p.y += height;
          if (p.y > height) p.y -= height;
        }
      }

      if (maxLinkAlpha > 0.01) {
        const threshold = 95;
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.8;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[j].x - particles[i].x;
            const dy = particles[j].y - particles[i].y;
            const d = Math.hypot(dx, dy);
            if (d < threshold) {
              ctx.globalAlpha = (1 - d / threshold) * maxLinkAlpha;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }

      ctx.fillStyle = color;
      for (const p of particles) {
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.arc(p.x, p.y, baseSize + p.sizeOffset, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    configureCanvas();
    draw(0);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) draw(0);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        draw(dt);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [particleCount, speed, particleSize, linkOpacity, pointerMode, color, isReduced]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      data-testid="gwd-particle-field"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
        <span>GWD // PARTICLE FIELD · {pointerMode}</span>
        <span>{particleCount} PARTICLES</span>
      </div>
    </div>
  );
};

export default GwdParticleField;

```
### Usage Example (`GwdParticleFieldExample.tsx`)
```ts
import React from 'react';
import { GwdParticleField } from './GwdParticleField';

export function GwdParticleFieldExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdParticleField
  particleCount={85}
  speed={1}
  particleSize={2.2}
  linkOpacity={0.25}
      />
    </div>
  );
}

```

## Documentation
# GWD Particle Field (`gwd-particle-field`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital Canvas 2D particle swarm combining smooth trigonometric curl-style steering with constellation linking and configurable cursor physics.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdParticleField.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `particleCount` | `range` | `85` | Active particle count. |
| `speed` | `range` | `1` | Particle drift velocity multiplier. |
| `particleSize` | `range` | `2.2` | Base particle dot radius in pixels. |
| `linkOpacity` | `range` | `0.25` | Maximum opacity of short-range particle links. |
| `pointerMode` | `select` | `"repel"` | Interaction field applied around pointer. |
| `color` | `color` | `"#93c5fd"` | Fill and link color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
