# GWD Floating Dock (`gwd-floating-dock`)

> Adaptive bottom navigation dock with pointer-proximity scaling, keyboard focus tooltips, and active indicator.

## Metadata
- **ID:** `gwd-floating-dock`
- **Slug:** `gwd-floating-dock`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Navigation
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdFloatingDock.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital compact navigation dock providing smooth focus and hover scale amplification across studio destinations while collapsing scale transforms under reducedMotion.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `magnification` | `range` | `1.38` | Peak scale factor for hovered icon. |
| `accentColor` | `color` | `#93c5fd` | Active icon border and dot color. |
| `showLabels` | `boolean` | `True` | Shows floating destination labels on hover/focus. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdFloatingDock } from './components/gwd/GwdFloatingDock';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdFloatingDock } from './GwdFloatingDock';

export function GwdFloatingDockExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdFloatingDock
  magnification={1.38}
  accentColor={"#93c5fd"}
  showLabels={true}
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
# AI Implementation Prompt — GWD Floating Dock (`gwd-floating-dock`)

## 1. Purpose
Original GoWorld.Digital compact navigation dock providing smooth focus and hover scale amplification across studio destinations while collapsing scale transforms under reducedMotion.

## 2. Desired Visual Result
Translucent pill dock with subtly magnified active icon tiles and crisp hover labels.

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
  - `magnification` (`range`, default `1.38`): Peak scale factor for hovered icon.
  - `accentColor` (`color`, default `"#93c5fd"`): Active icon border and dot color.
  - `showLabels` (`boolean`, default `true`): Shows floating destination labels on hover/focus.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Computes neighbor distance scaling on hover/focus; falls back to static uniform sizing when reducedMotion is enabled.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdFloatingDock.tsx` inside your project component directory, import `{ GwdFloatingDock }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-floating-dock']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdFloatingDock.tsx`)
```tsx
import React, { useEffect, useState } from 'react';
import { Compass, Cpu, Layers, Palette, Sparkles, Terminal } from 'lucide-react';

export interface GwdFloatingDockProps {
  magnification?: number;
  accentColor?: string;
  showLabels?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const DOCK_ITEMS = [
  { id: 'discover', label: 'Discover', Icon: Compass },
  { id: 'components', label: 'Components', Icon: Layers },
  { id: 'backgrounds', label: 'Effects', Icon: Sparkles },
  { id: 'tokens', label: 'Tokens', Icon: Palette },
  { id: 'ai', label: 'AI Studio', Icon: Cpu },
  { id: 'cli', label: 'CLI', Icon: Terminal },
];

export const GwdFloatingDock: React.FC<GwdFloatingDockProps> = ({
  magnification = 1.38,
  accentColor = '#93c5fd',
  showLabels = true,
  reducedMotion,
  className = '',
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeId, setActiveId] = useState('components');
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
  const maxScale = Math.max(1, Math.min(1.6, Number(magnification) || 1.38));

  return (
    <div
      data-testid="gwd-floating-dock"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex min-h-[220px] w-full flex-col items-center justify-end gap-5 rounded-xl border border-white/10 bg-[#0b0d12] p-6 ${className}`}
    >
      <div className="font-mono text-xs text-white/60">
        Active destination: <span style={{ color: accentColor }}>{activeId}</span>
      </div>

      <nav
        aria-label="Floating Studio Dock"
        onMouseLeave={() => setHoveredIdx(null)}
        className="flex flex-wrap items-end justify-center gap-2 rounded-2xl border border-white/15 bg-[#141822]/90 px-3 py-2.5 backdrop-blur-md"
      >
        {DOCK_ITEMS.map(({ id, label, Icon }, idx) => {
          const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
          const scale =
            isReduced || dist > 2
              ? 1
              : dist === 0
                ? maxScale
                : 1 + (maxScale - 1) * (dist === 1 ? 0.45 : 0.16);
          const isActive = activeId === id;

          return (
            <button
              key={id}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              onClick={() => setActiveId(id)}
              aria-label={label}
              aria-pressed={isActive}
              style={{
                transform: isReduced ? 'none' : `scale(${scale.toFixed(2)})`,
                transformOrigin: 'bottom center',
                borderColor: isActive ? accentColor : 'rgba(255,255,255,0.12)',
                transition: isReduced ? 'none' : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="group relative flex h-11 w-11 items-center justify-center rounded-xl border bg-[#1c2130] text-[#f4f1eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <Icon className="h-4 w-4" style={{ color: isActive ? accentColor : '#cbd5e1' }} />
              {showLabels && (
                <span className="pointer-events-none absolute -top-7 rounded bg-black/90 px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  {label}
                </span>
              )}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 h-1 w-1 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default GwdFloatingDock;

```
### Usage Example (`GwdFloatingDockExample.tsx`)
```ts
import React from 'react';
import { GwdFloatingDock } from './GwdFloatingDock';

export function GwdFloatingDockExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdFloatingDock
  magnification={1.38}
  accentColor={"#93c5fd"}
  showLabels={true}
      />
    </div>
  );
}

```

## Documentation
# GWD Floating Dock (`gwd-floating-dock`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Navigation`

Original GoWorld.Digital compact navigation dock providing smooth focus and hover scale amplification across studio destinations while collapsing scale transforms under reducedMotion.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdFloatingDock.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `magnification` | `range` | `1.38` | Peak scale factor for hovered icon. |
| `accentColor` | `color` | `"#93c5fd"` | Active icon border and dot color. |
| `showLabels` | `boolean` | `true` | Shows floating destination labels on hover/focus. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
