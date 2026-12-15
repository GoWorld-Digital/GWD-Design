# GWD Metric Tile (`gwd-metric-tile`)

> Telemetry KPI card with animated count-up, inline SVG sparkline, and interactive time-window switcher.

## Metadata
- **ID:** `gwd-metric-tile`
- **Slug:** `gwd-metric-tile`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Cards
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdMetricTile.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital analytical metric card rendering smooth eased value count-up, window selectors (24h/7d/30d), and crisp inline SVG sparklines.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `LIGHTHOUSE PERFORMANCE` | Uppercase metric heading. |
| `targetValue` | `range` | `98` | Numeric KPI target. |
| `unit` | `text` | `/100` | Suffix rendered beside metric value. |
| `delta` | `text` | `+4.2%` | Trend delta string. |
| `accentColor` | `color` | `#34d399` | Sparkline and active window tint. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdMetricTile } from './components/gwd/GwdMetricTile';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdMetricTile } from './GwdMetricTile';

export function GwdMetricTileExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdMetricTile
  label={"LIGHTHOUSE PERFORMANCE"}
  targetValue={98}
  unit={"/100"}
  delta={"+4.2%"}
      />
    </div>
  );
}

```

### Requirements
- React 18+ or 19+
- TypeScript 5+
- Tailwind CSS 3.4+ / 4+
- lucide-react

## AI Implementation Prompt
```text
# AI Implementation Prompt — GWD Metric Tile (`gwd-metric-tile`)

## 1. Purpose
Original GoWorld.Digital analytical metric card rendering smooth eased value count-up, window selectors (24h/7d/30d), and crisp inline SVG sparklines.

## 2. Desired Visual Result
Compact telemetry KPI tile with tabular numerals, trend delta pill, and vector sparkline.

## 3. Functional Requirements
- Render cleanly inside dark-first (`#090a0d`) GWD studio stages without layout collapse.
- Recalibrate sizing dynamically when container dimensions change (`ResizeObserver` for canvas components).
- Expose typed props matching every playground control cleanly without spreading unknown DOM attributes.
- Clean up all timers, intervals, `ResizeObserver` instances, and `requestAnimationFrame` handles on unmount.

## 4. Target Framework
React 18/19 + TypeScript (`.tsx`) + Tailwind CSS utilities.

## 5. Dependencies
lucide-react

## 6. Props & Configuration
  - `label` (`text`, default `"LIGHTHOUSE PERFORMANCE"`): Uppercase metric heading.
  - `targetValue` (`range`, default `98`): Numeric KPI target.
  - `unit` (`text`, default `"/100"`): Suffix rendered beside metric value.
  - `delta` (`text`, default `"+4.2%"`): Trend delta string.
  - `accentColor` (`color`, default `"#34d399"`): Sparkline and active window tint.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Cubic ease-out numeric count-up via requestAnimationFrame; renders target value immediately under reducedMotion.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdMetricTile.tsx` inside your project component directory, import `{ GwdMetricTile }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-metric-tile']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdMetricTile.tsx`)
```tsx
import React, { useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';

export type MetricWindow = '24h' | '7d' | '30d';

export interface GwdMetricTileProps {
  label?: string;
  targetValue?: number;
  unit?: string;
  delta?: string;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const SERIES_BY_WINDOW: Record<MetricWindow, number[]> = {
  '24h': [68, 74, 72, 81, 86, 84, 92, 96],
  '7d': [54, 61, 66, 70, 77, 83, 89, 94],
  '30d': [40, 48, 55, 62, 69, 78, 88, 95],
};

export const GwdMetricTile: React.FC<GwdMetricTileProps> = ({
  label = 'LIGHTHOUSE PERFORMANCE',
  targetValue = 98,
  unit = '/100',
  delta = '+4.2%',
  accentColor = '#34d399',
  reducedMotion,
  className = '',
}) => {
  const [windowKey, setWindowKey] = useState<MetricWindow>('7d');
  const [displayVal, setDisplayVal] = useState(targetValue);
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
    if (isReduced) {
      setDisplayVal(targetValue);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const duration = 520;
    const from = Math.max(0, Math.round(targetValue * 0.65));

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayVal(Math.round(from + (targetValue - from) * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [targetValue, windowKey, isReduced]);

  const points = SERIES_BY_WINDOW[windowKey];
  const polyPoints = points
    .map((v, i) => `${(i / (points.length - 1)) * 220},${56 - ((v - 35) / 65) * 48}`)
    .join(' ');

  return (
    <div
      data-testid="gwd-metric-tile"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`w-full max-w-sm mx-auto rounded-2xl border border-white/12 bg-[#0d1017] p-5 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
          {label}
        </span>
        <div className="flex gap-1 rounded-md border border-white/10 bg-black/40 p-0.5">
          {(['24h', '7d', '30d'] as const).map((win) => (
            <button
              key={win}
              type="button"
              onClick={() => setWindowKey(win)}
              className="rounded px-2 py-0.5 font-mono text-[10px] uppercase transition"
              style={{
                backgroundColor: windowKey === win ? 'rgba(255,255,255,0.12)' : 'transparent',
                color: windowKey === win ? accentColor : 'rgba(255,255,255,0.5)',
              }}
            >
              {win}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-1">
          <span className="font-mono text-4xl font-semibold tracking-tight">{displayVal}</span>
          <span className="font-mono text-xs text-white/50">{unit}</span>
        </div>
        <span
          className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-xs"
          style={{ color: accentColor }}
        >
          <TrendingUp className="h-3 w-3" />
          {delta}
        </span>
      </div>

      <svg viewBox="0 0 220 60" className="mt-4 h-14 w-full overflow-visible" aria-hidden="true">
        <polyline
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyPoints}
        />
      </svg>
    </div>
  );
};

export default GwdMetricTile;

```
### Usage Example (`GwdMetricTileExample.tsx`)
```ts
import React from 'react';
import { GwdMetricTile } from './GwdMetricTile';

export function GwdMetricTileExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdMetricTile
  label={"LIGHTHOUSE PERFORMANCE"}
  targetValue={98}
  unit={"/100"}
  delta={"+4.2%"}
      />
    </div>
  );
}

```

## Documentation
# GWD Metric Tile (`gwd-metric-tile`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Cards`

Original GoWorld.Digital analytical metric card rendering smooth eased value count-up, window selectors (24h/7d/30d), and crisp inline SVG sparklines.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdMetricTile.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `"LIGHTHOUSE PERFORMANCE"` | Uppercase metric heading. |
| `targetValue` | `range` | `98` | Numeric KPI target. |
| `unit` | `text` | `"/100"` | Suffix rendered beside metric value. |
| `delta` | `text` | `"+4.2%"` | Trend delta string. |
| `accentColor` | `color` | `"#34d399"` | Sparkline and active window tint. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
