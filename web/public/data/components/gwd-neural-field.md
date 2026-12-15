# GWD Neural Field (`gwd-neural-field`)

> Interactive synaptic graph canvas with dynamic node drift, edge threshold, click pulse firing, and pointer attraction.

## Metadata
- **ID:** `gwd-neural-field`
- **Slug:** `gwd-neural-field`
- **Status:** `GWD_ORIGINAL`
- **Section:** `originals` (originals, backgrounds, components)
- **Category:** Backgrounds
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/flagships/GwdNeuralField.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`shader-canvas`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital Canvas 2D synaptic network visualization featuring deterministic phyllotaxis seeding, distance-threshold edges, traveling signal pulses, and interactive click-triggered synapse cascades.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `nodeCount` | `range` | `48` | Number of synaptic nodes seeded across the canvas. |
| `linkDistance` | `range` | `135` | Maximum distance in pixels to draw synaptic edges. |
| `speed` | `range` | `0.8` | Velocity multiplier for node movement. |
| `pulseRate` | `range` | `0.45` | Spontaneous signal firing probability. |
| `color` | `color` | `#34d399` | Color of nodes and edge connections. |
| `pointerAttract` | `boolean` | `True` | Gently steers nearby nodes toward the cursor. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdNeuralField.tsx into src/components/gwd/
```
**Imports:** `import { GwdNeuralField } from './components/gwd/GwdNeuralField';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdNeuralField } from './GwdNeuralField';

export function GwdNeuralFieldExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdNeuralField
  nodeCount={48}
  linkDistance={135}
  speed={0.8}
  pulseRate={0.45}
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
# AI Implementation Prompt — GWD Neural Field (`gwd-neural-field`)

## 1. Purpose
Original GoWorld.Digital Canvas 2D synaptic network visualization featuring deterministic phyllotaxis seeding, distance-threshold edges, traveling signal pulses, and interactive click-triggered synapse cascades.

## 2. Desired Visual Result
Dark technical network graph with hairline glowing connections and luminous traveling inference pulses.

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
  - `nodeCount` (`range`, default `48`): Number of synaptic nodes seeded across the canvas.
  - `linkDistance` (`range`, default `135`): Maximum distance in pixels to draw synaptic edges.
  - `speed` (`range`, default `0.8`): Velocity multiplier for node movement.
  - `pulseRate` (`range`, default `0.45`): Spontaneous signal firing probability.
  - `color` (`color`, default `"#34d399"`): Color of nodes and edge connections.
  - `pointerAttract` (`boolean`, default `true`): Gently steers nearby nodes toward the cursor.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Bounded velocity drift with wall reflection, probabilistic edge firing, and click-to-cascade pulse propagation; freezes cleanly under reducedMotion.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdNeuralField.tsx` inside your project component directory, import `{ GwdNeuralField }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-neural-field']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdNeuralField.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export interface GwdNeuralFieldProps {
  nodeCount?: number;
  linkDistance?: number;
  speed?: number;
  pulseRate?: number;
  color?: string;
  pointerAttract?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

interface SynapticNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  energy: number;
  radius: number;
}

interface SignalPulse {
  from: number;
  to: number;
  progress: number;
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

export const GwdNeuralField: React.FC<GwdNeuralFieldProps> = ({
  nodeCount = 48,
  linkDistance = 135,
  speed = 0.8,
  pulseRate = 0.45,
  color = '#34d399',
  pointerAttract = true,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const triggerFireRef = useRef<((x: number, y: number) => void) | null>(null);
  const isReduced = usePrefersReducedMotion(reducedMotion);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = Math.max(10, Math.min(110, Math.round(Number(nodeCount) || 48)));
    const maxDist = Math.max(50, Math.min(240, Number(linkDistance) || 135));
    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(200, container.clientHeight || 360);
    let rafId = 0;

    // Deterministic seeded layout for clean initial geometry
    const nodes: SynapticNode[] = Array.from({ length: count }, (_, idx) => {
      const angle = idx * 2.3999632;
      const r = Math.sqrt((idx + 0.5) / count);
      return {
        x: width * (0.5 + 0.42 * r * Math.cos(angle)),
        y: height * (0.5 + 0.42 * r * Math.sin(angle)),
        vx: Math.cos(angle * 1.7) * 28,
        vy: Math.sin(angle * 1.3) * 28,
        energy: idx % 7 === 0 ? 0.8 : 0.15,
        radius: 1.8 + (idx % 3) * 0.65,
      };
    });

    const pulses: SignalPulse[] = [];

    const fireNear = (px: number, py: number) => {
      let nearestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < nodes.length; i++) {
        const d = Math.hypot(nodes[i].x - px, nodes[i].y - py);
        if (d < bestDist) {
          bestDist = d;
          nearestIdx = i;
        }
      }
      nodes[nearestIdx].energy = 1;
      for (let j = 0; j < nodes.length; j++) {
        if (j === nearestIdx) continue;
        if (Math.hypot(nodes[j].x - nodes[nearestIdx].x, nodes[j].y - nodes[nearestIdx].y) < maxDist) {
          if (pulses.length < 48) {
            pulses.push({ from: nearestIdx, to: j, progress: 0 });
          }
        }
      }
    };

    triggerFireRef.current = fireNear;

    const configureCanvas = () => {
      const prevW = width;
      const prevH = height;
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(200, container.clientHeight || 360);
      if (prevW > 0 && prevH > 0) {
        const sx = width / prevW;
        const sy = height / prevH;
        for (const n of nodes) {
          n.x *= sx;
          n.y *= sy;
        }
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderScene = (dt: number) => {
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, width, height);

      const moveScale = Math.max(0.05, Number(speed) || 0.8);
      if (!isReduced) {
        for (const node of nodes) {
          if (pointerAttract && pointerRef.current.active) {
            const dx = pointerRef.current.x - node.x;
            const dy = pointerRef.current.y - node.y;
            const d = Math.hypot(dx, dy);
            if (d > 14 && d < 190) {
              node.vx += (dx / d) * 18 * dt;
              node.vy += (dy / d) * 18 * dt;
            }
          }
          node.x += node.vx * dt * moveScale;
          node.y += node.vy * dt * moveScale;
          node.vx *= 0.997;
          node.vy *= 0.997;
          const speedMag = Math.hypot(node.vx, node.vy);
          if (speedMag < 14) {
            node.vx *= 1.02;
            node.vy *= 1.02;
          }
          if (node.x < 12 || node.x > width - 12) {
            node.vx *= -1;
            node.x = Math.max(12, Math.min(width - 12, node.x));
          }
          if (node.y < 12 || node.y > height - 12) {
            node.vy *= -1;
            node.y = Math.max(12, Math.min(height - 12, node.y));
          }
          node.energy = Math.max(0.15, node.energy - dt * 0.45);
        }

        if (Math.random() < Math.min(1, Math.max(0, pulseRate)) * 0.08 && nodes.length > 1) {
          const from = Math.floor(Math.random() * nodes.length);
          for (let j = 0; j < nodes.length; j++) {
            if (j === from) continue;
            if (Math.hypot(nodes[j].x - nodes[from].x, nodes[j].y - nodes[from].y) < maxDist) {
              if (pulses.length < 40) {
                nodes[from].energy = 0.95;
                pulses.push({ from, to: j, progress: 0 });
              }
              break;
            }
          }
        }
      }

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.42;
            ctx.strokeStyle = color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw traveling pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        if (!isReduced) {
          pulse.progress += dt * (1.2 + moveScale * 0.5);
        }
        if (pulse.progress >= 1) {
          nodes[pulse.to].energy = 0.95;
          pulses.splice(p, 1);
          continue;
        }
        const a = nodes[pulse.from];
        const b = nodes[pulse.to];
        const px = a.x + (b.x - a.x) * pulse.progress;
        const py = a.y + (b.y - a.y) * pulse.progress;
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#f4f1eb';
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw nodes
      for (const node of nodes) {
        ctx.globalAlpha = 0.25 + node.energy * 0.7;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + node.energy * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    configureCanvas();
    renderScene(0);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) renderScene(0);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const loop = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        renderScene(dt);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [nodeCount, linkDistance, speed, pulseRate, color, pointerAttract, isReduced]);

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
      onClick={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        triggerFireRef.current?.(e.clientX - rect.left, e.clientY - rect.top);
      }}
      data-testid="gwd-neural-field"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] cursor-crosshair ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
        <span>GWD // NEURAL FIELD · {nodeCount} NODES</span>
        <span>CLICK TO FIRE SYNAPSE</span>
      </div>
    </div>
  );
};

export default GwdNeuralField;

```
### Usage Example (`GwdNeuralFieldExample.tsx`)
```ts
import React from 'react';
import { GwdNeuralField } from './GwdNeuralField';

export function GwdNeuralFieldExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdNeuralField
  nodeCount={48}
  linkDistance={135}
  speed={0.8}
  pulseRate={0.45}
      />
    </div>
  );
}

```

## Documentation
# GWD Neural Field (`gwd-neural-field`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Backgrounds`

Original GoWorld.Digital Canvas 2D synaptic network visualization featuring deterministic phyllotaxis seeding, distance-threshold edges, traveling signal pulses, and interactive click-triggered synapse cascades.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdNeuralField.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `nodeCount` | `range` | `48` | Number of synaptic nodes seeded across the canvas. |
| `linkDistance` | `range` | `135` | Maximum distance in pixels to draw synaptic edges. |
| `speed` | `range` | `0.8` | Velocity multiplier for node movement. |
| `pulseRate` | `range` | `0.45` | Spontaneous signal firing probability. |
| `color` | `color` | `"#34d399"` | Color of nodes and edge connections. |
| `pointerAttract` | `boolean` | `true` | Gently steers nearby nodes toward the cursor. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
