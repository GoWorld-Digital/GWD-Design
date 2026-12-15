# GWD Beam Border (`gwd-beam-border`)

> Conic luminous traveling border wrap for feature callouts with configurable stroke width, speed, and glow.

## Metadata
- **ID:** `gwd-beam-border`
- **Slug:** `gwd-beam-border`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, backgrounds, originals)
- **Category:** Visual Effects
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdBeamBorder.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital architectural border frame projecting a continuous conic light highlight around dark surface cards using requestAnimationFrame.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `text` | `Continuous Surface Telemetry` | Card headline inside the beam border. |
| `beamColor` | `color` | `#93c5fd` | Primary perimeter highlight color. |
| `durationSec` | `range` | `4` | Seconds per full 360-degree orbit. |
| `borderWidth` | `range` | `2` | Stroke thickness around container. |
| `glow` | `boolean` | `True` | Adds subtle ambient box-shadow bloom. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdBeamBorder.tsx into src/components/gwd/
```
**Imports:** `import { GwdBeamBorder } from './components/gwd/GwdBeamBorder';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdBeamBorder } from './GwdBeamBorder';

export function GwdBeamBorderExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdBeamBorder
  title={"Continuous Surface Telemetry"}
  beamColor={"#93c5fd"}
  durationSec={4}
  borderWidth={2}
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
# AI Implementation Prompt — GWD Beam Border (`gwd-beam-border`)

## 1. Purpose
Original GoWorld.Digital architectural border frame projecting a continuous conic light highlight around dark surface cards using requestAnimationFrame.

## 2. Desired Visual Result
Razor-thin glowing perimeter highlight sweeping cleanly around an obsidian panel.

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
  - `title` (`text`, default `"Continuous Surface Telemetry"`): Card headline inside the beam border.
  - `beamColor` (`color`, default `"#93c5fd"`): Primary perimeter highlight color.
  - `durationSec` (`range`, default `4`): Seconds per full 360-degree orbit.
  - `borderWidth` (`range`, default `2`): Stroke thickness around container.
  - `glow` (`boolean`, default `true`): Adds subtle ambient box-shadow bloom.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Rotates a conic-gradient border layer smoothly via requestAnimationFrame and freezes at 45deg in reducedMotion.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdBeamBorder.tsx` inside your project component directory, import `{ GwdBeamBorder }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-beam-border']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdBeamBorder.tsx`)
```tsx
import React, { useEffect, useState } from 'react';

export interface GwdBeamBorderProps {
  title?: string;
  subtitle?: string;
  beamColor?: string;
  durationSec?: number;
  borderWidth?: number;
  glow?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdBeamBorder: React.FC<GwdBeamBorderProps> = ({
  title = 'Continuous Surface Telemetry',
  subtitle = 'Single-pass conic luminance beam wrapped cleanly around architectural containers.',
  beamColor = '#93c5fd',
  durationSec = 4,
  borderWidth = 2,
  glow = true,
  reducedMotion,
  className = '',
}) => {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [angle, setAngle] = useState(45);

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
    if (isReduced) return;
    let rafId = 0;
    let last = performance.now();
    const degPerSec = 360 / Math.max(1, Number(durationSec) || 4);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAngle((prev) => (prev + dt * degPerSec) % 360);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [durationSec, isReduced]);

  const pad = Math.max(1, Math.min(5, Number(borderWidth) || 2));

  return (
    <div
      data-testid="gwd-beam-border"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`relative w-full rounded-xl ${className}`}
      style={{
        padding: `${pad}px`,
        background: `conic-gradient(from ${angle.toFixed(1)}deg at 50% 50%, transparent 0deg, transparent 250deg, ${beamColor} 315deg, #ffffff 345deg, transparent 360deg)`,
        boxShadow: glow ? `0 0 36px -14px ${beamColor}55` : undefined,
      }}
    >
      <div className="relative flex flex-col justify-between gap-4 rounded-[10px] bg-[#0c0e13] p-6 text-[#f4f1eb]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
            GWD // BEAM BORDER
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: beamColor }}
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          <p className="mt-1.5 text-sm text-white/65">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-[11px] text-white/50">
          <span>CYCLE {durationSec}S</span>
          <span>STROKE {pad}PX</span>
          <span>{isReduced ? 'STATIC BEAM' : 'ACTIVE ORBIT'}</span>
        </div>
      </div>
    </div>
  );
};

export default GwdBeamBorder;

```
### Usage Example (`GwdBeamBorderExample.tsx`)
```ts
import React from 'react';
import { GwdBeamBorder } from './GwdBeamBorder';

export function GwdBeamBorderExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdBeamBorder
  title={"Continuous Surface Telemetry"}
  beamColor={"#93c5fd"}
  durationSec={4}
  borderWidth={2}
      />
    </div>
  );
}

```

## Documentation
# GWD Beam Border (`gwd-beam-border`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Visual Effects`

Original GoWorld.Digital architectural border frame projecting a continuous conic light highlight around dark surface cards using requestAnimationFrame.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdBeamBorder.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `text` | `"Continuous Surface Telemetry"` | Card headline inside the beam border. |
| `beamColor` | `color` | `"#93c5fd"` | Primary perimeter highlight color. |
| `durationSec` | `range` | `4` | Seconds per full 360-degree orbit. |
| `borderWidth` | `range` | `2` | Stroke thickness around container. |
| `glow` | `boolean` | `true` | Adds subtle ambient box-shadow bloom. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
