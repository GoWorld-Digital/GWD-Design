# GWD Portal (`gwd-portal`)

> Layered geometric depth portal with pointer perspective parallax, glow bloom, and interactive warp toggle.

## Metadata
- **ID:** `gwd-portal`
- **Slug:** `gwd-portal`
- **Status:** `GWD_ORIGINAL`
- **Section:** `originals` (originals, backgrounds, components)
- **Category:** Visual Effects
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/flagships/GwdPortal.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`shader-canvas`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital geometric tunnel stage projecting concentric circular, hexagonal, or octagonal depth rings with interactive pointer parallax and an accessible Enter/Exit Portal Dive trigger.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `ringCount` | `range` | `16` | Number of depth layers rendered simultaneously. |
| `rotationSpeed` | `range` | `0.9` | Base angular velocity of depth layers. |
| `glowIntensity` | `range` | `0.7` | Opacity of radial core illumination. |
| `geometry` | `select` | `rings` | Ring silhouette profile. |
| `color` | `color` | `#dce6fe` | Primary ring stroke color. |
| `accentColor` | `color` | `#34d399` | Radial core and highlight ring color. |
| `diving` | `boolean` | `False` | Engages accelerated dive traversal. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdPortal.tsx into src/components/gwd/
```
**Imports:** `import { GwdPortal } from './components/gwd/GwdPortal';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdPortal } from './GwdPortal';

export function GwdPortalExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdPortal
  ringCount={16}
  rotationSpeed={0.9}
  glowIntensity={0.7}
  geometry={"rings"}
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
# AI Implementation Prompt — GWD Portal (`gwd-portal`)

## 1. Purpose
Original GoWorld.Digital geometric tunnel stage projecting concentric circular, hexagonal, or octagonal depth rings with interactive pointer parallax and an accessible Enter/Exit Portal Dive trigger.

## 2. Desired Visual Result
Hypnotic precision wireframe depth vortex converging toward a luminous central focal core.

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
  - `ringCount` (`range`, default `16`): Number of depth layers rendered simultaneously.
  - `rotationSpeed` (`range`, default `0.9`): Base angular velocity of depth layers.
  - `glowIntensity` (`range`, default `0.7`): Opacity of radial core illumination.
  - `geometry` (`select`, default `"rings"`): Ring silhouette profile.
  - `color` (`color`, default `"#dce6fe"`): Primary ring stroke color.
  - `accentColor` (`color`, default `"#34d399"`): Radial core and highlight ring color.
  - `diving` (`boolean`, default `false`): Engages accelerated dive traversal.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Power-curved depth scaling per ring with pointer offset parallax and 2.4x velocity dive state; renders static architectural aperture when reducedMotion is true.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdPortal.tsx` inside your project component directory, import `{ GwdPortal }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-portal']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdPortal.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export type PortalGeometry = 'rings' | 'hex' | 'octagon';

export interface GwdPortalProps {
  ringCount?: number;
  rotationSpeed?: number;
  glowIntensity?: number;
  geometry?: PortalGeometry;
  color?: string;
  accentColor?: string;
  diving?: boolean;
  reducedMotion?: boolean;
  className?: string;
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

export const GwdPortal: React.FC<GwdPortalProps> = ({
  ringCount = 16,
  rotationSpeed = 0.9,
  glowIntensity = 0.7,
  geometry = 'rings',
  color = '#dce6fe',
  accentColor = '#34d399',
  diving = false,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [localDiving, setLocalDiving] = useState(diving);
  const isReduced = usePrefersReducedMotion(reducedMotion);

  useEffect(() => {
    setLocalDiving(diving);
  }, [diving]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rings = Math.max(4, Math.min(32, Math.round(Number(ringCount) || 16)));
    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(200, container.clientHeight || 360);
    let rafId = 0;
    let phase = 0;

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

    const drawPolygon = (cx: number, cy: number, radius: number, sides: number, rot: number) => {
      ctx.beginPath();
      for (let s = 0; s <= sides; s++) {
        const angle = rot + (s / sides) * Math.PI * 2;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    };

    const renderPortal = (t: number) => {
      ctx.fillStyle = '#06080d';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxRadius = Math.min(width, height) * 0.46;
      const glow = Math.max(0.05, Math.min(1, Number(glowIntensity) || 0.7));

      // Ambient portal core glow
      const radial = ctx.createRadialGradient(
        cx + pointerRef.current.x * 18,
        cy + pointerRef.current.y * 18,
        4,
        cx,
        cy,
        maxRadius * 1.15,
      );
      radial.addColorStop(0, `${accentColor}44`);
      radial.addColorStop(0.35, `${color}1f`);
      radial.addColorStop(1, 'transparent');
      ctx.fillStyle = radial;
      ctx.globalAlpha = glow;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;

      const diveBoost = localDiving ? 2.4 : 1;

      for (let i = 0; i < rings; i++) {
        const rawDepth = ((i / rings) + (isReduced ? 0 : t * 0.22 * diveBoost)) % 1;
        const perspective = Math.pow(rawDepth, 1.55);
        const radius = Math.max(4, perspective * maxRadius);
        const offsetX = pointerRef.current.x * (1 - perspective) * 34;
        const offsetY = pointerRef.current.y * (1 - perspective) * 34;
        const rot = t * (0.25 + (i % 3) * 0.08) * (i % 2 === 0 ? 1 : -1);

        ctx.strokeStyle = i % 3 === 0 ? accentColor : color;
        ctx.globalAlpha = Math.max(0.08, Math.sin(rawDepth * Math.PI) * (0.35 + glow * 0.55));
        ctx.lineWidth = 0.8 + perspective * 1.6;

        if (geometry === 'hex') {
          drawPolygon(cx + offsetX, cy + offsetY, radius, 6, rot);
        } else if (geometry === 'octagon') {
          drawPolygon(cx + offsetX, cy + offsetY, radius, 8, rot);
        } else {
          ctx.beginPath();
          ctx.ellipse(
            cx + offsetX,
            cy + offsetY,
            radius,
            radius * (0.94 + Math.abs(pointerRef.current.y) * 0.06),
            rot,
            0,
            Math.PI * 2,
          );
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx + pointerRef.current.x * 16, cy + pointerRef.current.y * 16, localDiving ? 14 : 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    configureCanvas();
    renderPortal(0.3);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) renderPortal(0.3);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        phase += dt * Math.max(0, Number(rotationSpeed) || 0.9);
        renderPortal(phase);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [ringCount, rotationSpeed, glowIntensity, geometry, color, accentColor, localDiving, isReduced]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect || !rect.width || !rect.height) return;
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      data-testid="gwd-portal"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#06080d] ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <button
          type="button"
          onClick={() => setLocalDiving((prev) => !prev)}
          className="pointer-events-auto rounded-full border border-white/25 bg-black/55 px-5 py-2 text-xs font-mono uppercase tracking-[0.2em] text-[#f4f1eb] backdrop-blur-md transition hover:border-white/60 hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {localDiving ? 'Exit Portal Dive' : 'Enter Portal'}
        </button>
      </div>
      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
        <span>GWD // PORTAL · {geometry}</span>
        <span>{localDiving ? 'WARP ENGAGED' : 'PARALLAX READY'}</span>
      </div>
    </div>
  );
};

export default GwdPortal;

```
### Usage Example (`GwdPortalExample.tsx`)
```ts
import React from 'react';
import { GwdPortal } from './GwdPortal';

export function GwdPortalExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdPortal
  ringCount={16}
  rotationSpeed={0.9}
  glowIntensity={0.7}
  geometry={"rings"}
      />
    </div>
  );
}

```

## Documentation
# GWD Portal (`gwd-portal`)

> **Status:** `GWD_ORIGINAL` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Visual Effects`

Original GoWorld.Digital geometric tunnel stage projecting concentric circular, hexagonal, or octagonal depth rings with interactive pointer parallax and an accessible Enter/Exit Portal Dive trigger.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdPortal.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `ringCount` | `range` | `16` | Number of depth layers rendered simultaneously. |
| `rotationSpeed` | `range` | `0.9` | Base angular velocity of depth layers. |
| `glowIntensity` | `range` | `0.7` | Opacity of radial core illumination. |
| `geometry` | `select` | `"rings"` | Ring silhouette profile. |
| `color` | `color` | `"#dce6fe"` | Primary ring stroke color. |
| `accentColor` | `color` | `"#34d399"` | Radial core and highlight ring color. |
| `diving` | `boolean` | `false` | Engages accelerated dive traversal. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
