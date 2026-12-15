# GWD Orbit Telemetry (`gwd-orbit-telemetry`)

> Interactive 3D perspective wireframe sphere and satellite orbit canvas using pure rotation matrix math.

## Metadata
- **ID:** `gwd-orbit-telemetry`
- **Slug:** `gwd-orbit-telemetry`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, backgrounds, originals)
- **Category:** 3D and Canvas
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdOrbitTelemetry.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`shader-canvas`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital lightweight 3D orbital projection engine rendered directly onto Canvas 2D with pointer drag yaw/pitch controls and orbiting telemetry nodes — zero Three.js dependency.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `rings` | `range` | `5` | Number of horizontal wireframe parallels. |
| `speed` | `range` | `0.75` | Orbital rotation velocity. |
| `tiltDeg` | `range` | `26` | Default pitch tilt in degrees. |
| `satelliteCount` | `range` | `6` | Orbiting telemetry markers. |
| `accentColor` | `color` | `#93c5fd` | Latitude ring and primary marker color. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdOrbitTelemetry.tsx into src/components/gwd/
```
**Imports:** `import { GwdOrbitTelemetry } from './components/gwd/GwdOrbitTelemetry';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdOrbitTelemetry } from './GwdOrbitTelemetry';

export function GwdOrbitTelemetryExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdOrbitTelemetry
  rings={5}
  speed={0.75}
  tiltDeg={26}
  satelliteCount={6}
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
# AI Implementation Prompt — GWD Orbit Telemetry (`gwd-orbit-telemetry`)

## 1. Purpose
Original GoWorld.Digital lightweight 3D orbital projection engine rendered directly onto Canvas 2D with pointer drag yaw/pitch controls and orbiting telemetry nodes — zero Three.js dependency.

## 2. Desired Visual Result
Crisp geodesic wireframe globe surrounded by inclined orbiting telemetry satellites.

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
  - `rings` (`range`, default `5`): Number of horizontal wireframe parallels.
  - `speed` (`range`, default `0.75`): Orbital rotation velocity.
  - `tiltDeg` (`range`, default `26`): Default pitch tilt in degrees.
  - `satelliteCount` (`range`, default `6`): Orbiting telemetry markers.
  - `accentColor` (`color`, default `"#93c5fd"`): Latitude ring and primary marker color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Continuous yaw rotation and orbital trajectories computed via 3D perspective projection; static projection under reducedMotion.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdOrbitTelemetry.tsx` inside your project component directory, import `{ GwdOrbitTelemetry }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-orbit-telemetry']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdOrbitTelemetry.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export interface GwdOrbitTelemetryProps {
  rings?: number;
  speed?: number;
  tiltDeg?: number;
  accentColor?: string;
  satelliteCount?: number;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdOrbitTelemetry: React.FC<GwdOrbitTelemetryProps> = ({
  rings = 5,
  speed = 0.75,
  tiltDeg = 26,
  accentColor = '#93c5fd',
  satelliteCount = 6,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ yaw: number; pitch: number; dragging: boolean; lastX: number; lastY: number }>({
    yaw: 0.4,
    pitch: (tiltDeg * Math.PI) / 180,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });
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
    dragRef.current.pitch = (Number(tiltDeg) * Math.PI) / 180;
  }, [tiltDeg]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = Math.max(240, container.clientWidth || 640);
    let height = Math.max(220, container.clientHeight || 340);
    let rafId = 0;
    let time = 0;

    const configureCanvas = () => {
      width = Math.max(240, container.clientWidth || 640);
      height = Math.max(220, container.clientHeight || 340);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (x: number, y: number, z: number, yaw: number, pitch: number, radius: number) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = y * cosP - z1 * sinP;
      const z2 = y * sinP + z1 * cosP;

      const fov = 3.2;
      const scale = fov / (fov + z2);
      return {
        sx: width * 0.5 + x1 * radius * scale,
        sy: height * 0.5 + y2 * radius * scale,
        depth: z2,
      };
    };

    const drawOrbit = (t: number) => {
      ctx.fillStyle = '#07090e';
      ctx.fillRect(0, 0, width, height);

      const radius = Math.min(width, height) * 0.34;
      const yaw = dragRef.current.yaw + (isReduced ? 0 : t * 0.65);
      const pitch = dragRef.current.pitch;
      const ringTotal = Math.max(2, Math.min(10, Math.round(Number(rings) || 5)));

      // Latitude wireframe rings
      for (let r = 1; r <= ringTotal; r++) {
        const lat = ((r / (ringTotal + 1)) - 0.5) * Math.PI;
        const ringR = Math.cos(lat);
        const y = Math.sin(lat);
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = 0.24;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const theta = (s / 48) * Math.PI * 2;
          const pt = project(Math.cos(theta) * ringR, y, Math.sin(theta) * ringR, yaw, pitch, radius);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      }

      // Longitude meridians
      for (let m = 0; m < 6; m++) {
        const lon = (m / 6) * Math.PI;
        ctx.strokeStyle = '#dce6fe';
        ctx.globalAlpha = 0.16;
        ctx.beginPath();
        for (let s = 0; s <= 40; s++) {
          const theta = (s / 40) * Math.PI * 2;
          const x = Math.cos(theta) * Math.cos(lon);
          const y = Math.sin(theta);
          const z = Math.cos(theta) * Math.sin(lon);
          const pt = project(x, y, z, yaw, pitch, radius);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      }

      // Orbiting telemetry satellites
      const sats = Math.max(1, Math.min(12, Math.round(Number(satelliteCount) || 6)));
      for (let s = 0; s < sats; s++) {
        const orbitAngle = t * (0.9 + s * 0.14) + s * 1.1;
        const inc = (s - sats / 2) * 0.28;
        const rOrbit = 1.24;
        const x = Math.cos(orbitAngle) * rOrbit;
        const y = Math.sin(orbitAngle) * Math.sin(inc) * rOrbit;
        const z = Math.sin(orbitAngle) * Math.cos(inc) * rOrbit;
        const pt = project(x, y, z, yaw * 0.4, pitch, radius);
        ctx.globalAlpha = pt.depth < 0 ? 0.95 : 0.45;
        ctx.fillStyle = s % 2 === 0 ? '#34d399' : accentColor;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.depth < 0 ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    configureCanvas();
    drawOrbit(0.5);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        configureCanvas();
        if (isReduced) drawOrbit(0.5);
      });
      observer.observe(container);
    }

    if (!isReduced) {
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt * Math.max(0.05, Number(speed) || 0.75);
        drawOrbit(time);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [rings, speed, tiltDeg, accentColor, satelliteCount, isReduced]);

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        dragRef.current.dragging = true;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.dragging) return;
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        dragRef.current.yaw += dx * 0.008;
        dragRef.current.pitch = Math.max(-1.2, Math.min(1.2, dragRef.current.pitch + dy * 0.008));
      }}
      onPointerUp={() => {
        dragRef.current.dragging = false;
      }}
      onPointerLeave={() => {
        dragRef.current.dragging = false;
      }}
      data-testid="gwd-orbit-telemetry"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10 bg-[#07090e] cursor-grab active:cursor-grabbing ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
        <span>GWD // 3D ORBIT TELEMETRY · {satelliteCount} SATS</span>
        <span>DRAG TO ROTATE</span>
      </div>
    </div>
  );
};

export default GwdOrbitTelemetry;

```
### Usage Example (`GwdOrbitTelemetryExample.tsx`)
```ts
import React from 'react';
import { GwdOrbitTelemetry } from './GwdOrbitTelemetry';

export function GwdOrbitTelemetryExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdOrbitTelemetry
  rings={5}
  speed={0.75}
  tiltDeg={26}
  satelliteCount={6}
      />
    </div>
  );
}

```

## Documentation
# GWD Orbit Telemetry (`gwd-orbit-telemetry`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `3D and Canvas`

Original GoWorld.Digital lightweight 3D orbital projection engine rendered directly onto Canvas 2D with pointer drag yaw/pitch controls and orbiting telemetry nodes — zero Three.js dependency.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdOrbitTelemetry.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `rings` | `range` | `5` | Number of horizontal wireframe parallels. |
| `speed` | `range` | `0.75` | Orbital rotation velocity. |
| `tiltDeg` | `range` | `26` | Default pitch tilt in degrees. |
| `satelliteCount` | `range` | `6` | Orbiting telemetry markers. |
| `accentColor` | `color` | `"#93c5fd"` | Latitude ring and primary marker color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
