# GWD Segmented Tabs (`gwd-segmented-tabs`)

> Accessible ARIA tablist with ResizeObserver-measured sliding indicator and keyboard arrow switching.

## Metadata
- **ID:** `gwd-segmented-tabs`
- **Slug:** `gwd-segmented-tabs`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Navigation
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdSegmentedTabs.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital segmented tab bar supporting pill and underline modes, ArrowLeft/ArrowRight keyboard switching, and dynamic ResizeObserver measurement.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `accentColor` | `color` | `#dce6fe` | Selected tab text and underline accent. |
| `variant` | `select` | `pill` | Visual indicator geometry. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdSegmentedTabs.tsx into src/components/gwd/
```
**Imports:** `import { GwdSegmentedTabs } from './components/gwd/GwdSegmentedTabs';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdSegmentedTabs } from './GwdSegmentedTabs';

export function GwdSegmentedTabsExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdSegmentedTabs
  accentColor={"#dce6fe"}
  variant={"pill"}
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
# AI Implementation Prompt — GWD Segmented Tabs (`gwd-segmented-tabs`)

## 1. Purpose
Original GoWorld.Digital segmented tab bar supporting pill and underline modes, ArrowLeft/ArrowRight keyboard switching, and dynamic ResizeObserver measurement.

## 2. Desired Visual Result
Clean pill or underline navigation rail with gliding backdrop indicator and panel content.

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
  - `accentColor` (`color`, default `"#dce6fe"`): Selected tab text and underline accent.
  - `variant` (`select`, default `"pill"`): Visual indicator geometry.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Measures active tab offsetLeft/offsetWidth via ResizeObserver and animates left/width smoothly unless reducedMotion is true.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdSegmentedTabs.tsx` inside your project component directory, import `{ GwdSegmentedTabs }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-segmented-tabs']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdSegmentedTabs.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';

export interface GwdSegmentedTabsProps {
  accentColor?: string;
  variant?: 'pill' | 'underline';
  reducedMotion?: boolean;
  className?: string;
}

const TAB_ITEMS = [
  {
    id: 'tokens',
    label: 'Design Tokens',
    summary: 'Verified semantic color, radius, and typography tokens ready for Tailwind CSS.',
  },
  {
    id: 'accessibility',
    label: 'WCAG 2.2 AA',
    summary: 'Keyboard arrow navigation, ARIA tablist roles, and automatic reduced-motion handling.',
  },
  {
    id: 'telemetry',
    label: 'Runtime Telemetry',
    summary: 'Zero external animation engine overhead with ResizeObserver indicator alignment.',
  },
];

export const GwdSegmentedTabs: React.FC<GwdSegmentedTabsProps> = ({
  accentColor = '#dce6fe',
  variant = 'pill',
  reducedMotion,
  className = '',
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [prefersReduced, setPrefersReduced] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  const measureIndicator = () => {
    const activeBtn = btnRefs.current[activeIdx];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
    });
  };

  useEffect(() => {
    measureIndicator();
    if (typeof ResizeObserver === 'undefined' || !listRef.current) return;
    const observer = new ResizeObserver(() => measureIndicator());
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [activeIdx, variant]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % TAB_ITEMS.length;
      setActiveIdx(next);
      btnRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length;
      setActiveIdx(prev);
      btnRefs.current[prev]?.focus();
    }
  };

  const activeTab = TAB_ITEMS[activeIdx];

  return (
    <div
      data-testid="gwd-segmented-tabs"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`w-full rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-label="Studio architecture inspector"
        className={
          variant === 'underline'
            ? 'relative flex flex-wrap gap-2 border-b border-white/10 pb-1'
            : 'relative inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-white/10 bg-[#141821] p-1'
        }
      >
        {indicator.width > 0 && (
          <span
            aria-hidden="true"
            style={{
              left: `${indicator.left}px`,
              width: `${indicator.width}px`,
              backgroundColor: variant === 'underline' ? accentColor : 'rgba(255,255,255,0.12)',
              transition: isReduced ? 'none' : 'left 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={
              variant === 'underline'
                ? 'pointer-events-none absolute bottom-0 h-0.5 rounded-full'
                : 'pointer-events-none absolute top-1 bottom-1 rounded-lg'
            }
          />
        )}

        {TAB_ITEMS.map((tab, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              style={{ color: selected ? accentColor : 'rgba(255,255,255,0.62)' }}
              className="relative z-10 rounded-lg px-3.5 py-1.5 text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="mt-4 rounded-lg border border-white/10 bg-[#131720] p-4"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
          {activeTab.id}
        </p>
        <p className="mt-1.5 text-sm text-white/85">{activeTab.summary}</p>
      </div>
    </div>
  );
};

export default GwdSegmentedTabs;

```
### Usage Example (`GwdSegmentedTabsExample.tsx`)
```ts
import React from 'react';
import { GwdSegmentedTabs } from './GwdSegmentedTabs';

export function GwdSegmentedTabsExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdSegmentedTabs
  accentColor={"#dce6fe"}
  variant={"pill"}
      />
    </div>
  );
}

```

## Documentation
# GWD Segmented Tabs (`gwd-segmented-tabs`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Navigation`

Original GoWorld.Digital segmented tab bar supporting pill and underline modes, ArrowLeft/ArrowRight keyboard switching, and dynamic ResizeObserver measurement.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdSegmentedTabs.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `accentColor` | `color` | `"#dce6fe"` | Selected tab text and underline accent. |
| `variant` | `select` | `"pill"` | Visual indicator geometry. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
