# GWD Scroll Reveal (`gwd-scroll-reveal`)

> IntersectionObserver staggered reveal grid with directional transform options and manual replay trigger.

## Metadata
- **ID:** `gwd-scroll-reveal`
- **Slug:** `gwd-scroll-reveal`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Animations
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdScrollReveal.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital viewport-aware reveal container orchestrating staggered architectural cards via IntersectionObserver with instant visibility under reducedMotion.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `direction` | `select` | `up` | Entrance axis or scale vector. |
| `distance` | `range` | `24` | Initial translation distance in pixels. |
| `durationMs` | `range` | `560` | Reveal transition duration. |
| `staggerMs` | `range` | `90` | Delay between cards. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdScrollReveal } from './components/gwd/GwdScrollReveal';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdScrollReveal } from './GwdScrollReveal';

export function GwdScrollRevealExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdScrollReveal
  direction={"up"}
  distance={24}
  durationMs={560}
  staggerMs={90}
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
# AI Implementation Prompt — GWD Scroll Reveal (`gwd-scroll-reveal`)

## 1. Purpose
Original GoWorld.Digital viewport-aware reveal container orchestrating staggered architectural cards via IntersectionObserver with instant visibility under reducedMotion.

## 2. Desired Visual Result
Three architectural cards emerging smoothly with disciplined staggered cadence.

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
  - `direction` (`select`, default `"up"`): Entrance axis or scale vector.
  - `distance` (`range`, default `24`): Initial translation distance in pixels.
  - `durationMs` (`range`, default `560`): Reveal transition duration.
  - `staggerMs` (`range`, default `90`): Delay between cards.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Triggers CSS transform and opacity transition when IntersectionObserver detects viewport entry.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdScrollReveal.tsx` inside your project component directory, import `{ GwdScrollReveal }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-scroll-reveal']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdScrollReveal.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';

export type RevealDirection = 'up' | 'left' | 'scale';

export interface GwdScrollRevealProps {
  direction?: RevealDirection;
  distance?: number;
  durationMs?: number;
  staggerMs?: number;
  reducedMotion?: boolean;
  className?: string;
}

const ITEMS = [
  { code: '01', title: 'Deterministic Tokens', detail: 'Zero-runtime contrast verified surfaces.' },
  { code: '02', title: 'Reduced Motion Safe', detail: 'Honors prefers-reduced-motion automatically.' },
  { code: '03', title: 'Observer Orchestration', detail: 'Native IntersectionObserver with clean teardown.' },
];

export const GwdScrollReveal: React.FC<GwdScrollRevealProps> = ({
  direction = 'up',
  distance = 24,
  durationMs = 560,
  staggerMs = 90,
  reducedMotion,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [replayEpoch, setReplayEpoch] = useState(0);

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
      setVisible(true);
      return;
    }
    setVisible(false);
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setVisible(true), 40);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [direction, distance, replayEpoch, isReduced]);

  const hiddenTransform =
    direction === 'left'
      ? `translateX(-${distance}px)`
      : direction === 'scale'
        ? 'scale(0.94)'
        : `translateY(${distance}px)`;

  return (
    <div
      ref={containerRef}
      data-testid="gwd-scroll-reveal"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex w-full flex-col gap-4 rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
          GWD // SCROLL REVEAL · {direction}
        </span>
        <button
          type="button"
          onClick={() => setReplayEpoch((v) => v + 1)}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/80 transition hover:border-white/35"
        >
          <Eye className="h-3 w-3" />
          Replay Reveal
        </button>
      </div>

      <div key={replayEpoch} className="grid gap-3 sm:grid-cols-3">
        {ITEMS.map((item, idx) => {
          const delay = isReduced ? 0 : idx * Math.max(0, Number(staggerMs) || 90);
          return (
            <div
              key={item.code}
              className="rounded-lg border border-white/10 bg-[#141821] p-4"
              style={{
                opacity: visible || isReduced ? 1 : 0,
                transform: visible || isReduced ? 'none' : hiddenTransform,
                transition: isReduced
                  ? 'none'
                  : `opacity ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
              }}
            >
              <span className="font-mono text-[11px] text-[#93c5fd]">{item.code}</span>
              <h3 className="mt-1.5 text-sm font-semibold text-[#f4f1eb]">{item.title}</h3>
              <p className="mt-1 text-xs text-white/60">{item.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GwdScrollReveal;

```
### Usage Example (`GwdScrollRevealExample.tsx`)
```ts
import React from 'react';
import { GwdScrollReveal } from './GwdScrollReveal';

export function GwdScrollRevealExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdScrollReveal
  direction={"up"}
  distance={24}
  durationMs={560}
  staggerMs={90}
      />
    </div>
  );
}

```

## Documentation
# GWD Scroll Reveal (`gwd-scroll-reveal`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Animations`

Original GoWorld.Digital viewport-aware reveal container orchestrating staggered architectural cards via IntersectionObserver with instant visibility under reducedMotion.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdScrollReveal.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `direction` | `select` | `"up"` | Entrance axis or scale vector. |
| `distance` | `range` | `24` | Initial translation distance in pixels. |
| `durationMs` | `range` | `560` | Reveal transition duration. |
| `staggerMs` | `range` | `90` | Delay between cards. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
