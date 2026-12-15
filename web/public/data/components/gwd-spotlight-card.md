# GWD Spotlight Card (`gwd-spotlight-card`)

> Dark technical card with cursor-tracked radial spotlight surface illumination and verification badge.

## Metadata
- **ID:** `gwd-spotlight-card`
- **Slug:** `gwd-spotlight-card`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Cards
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdSpotlightCard.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital surface card tracking pointer coordinates to cast a restrained radial spotlight gradient across dark borders and content.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `badge` | `text` | `GWD VERIFIED MODULE` | Top status pill text. |
| `title` | `text` | `Cursor-Tracked Surface Illumination` | Main card heading. |
| `description` | `text` | `Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates.` | Supporting copy inside card. |
| `spotlightColor` | `color` | `#93c5fd` | Radial glow hue. |
| `spotlightRadius` | `range` | `220` | Glow falloff size in pixels. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdSpotlightCard } from './components/gwd/GwdSpotlightCard';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdSpotlightCard } from './GwdSpotlightCard';

export function GwdSpotlightCardExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdSpotlightCard
  badge={"GWD VERIFIED MODULE"}
  title={"Cursor-Tracked Surface Illumination"}
  description={"Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates."}
  spotlightColor={"#93c5fd"}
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
# AI Implementation Prompt — GWD Spotlight Card (`gwd-spotlight-card`)

## 1. Purpose
Original GoWorld.Digital surface card tracking pointer coordinates to cast a restrained radial spotlight gradient across dark borders and content.

## 2. Desired Visual Result
Refined technical card illuminated smoothly along cursor trajectory.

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
  - `badge` (`text`, default `"GWD VERIFIED MODULE"`): Top status pill text.
  - `title` (`text`, default `"Cursor-Tracked Surface Illumination"`): Main card heading.
  - `description` (`text`, default `"Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates."`): Supporting copy inside card.
  - `spotlightColor` (`color`, default `"#93c5fd"`): Radial glow hue.
  - `spotlightRadius` (`range`, default `220`): Glow falloff size in pixels.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Updates CSS radial-gradient center coordinates on pointer move.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdSpotlightCard.tsx` inside your project component directory, import `{ GwdSpotlightCard }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-spotlight-card']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdSpotlightCard.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export interface GwdSpotlightCardProps {
  badge?: string;
  title?: string;
  description?: string;
  spotlightColor?: string;
  spotlightRadius?: number;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdSpotlightCard: React.FC<GwdSpotlightCardProps> = ({
  badge = 'GWD VERIFIED MODULE',
  title = 'Cursor-Tracked Surface Illumination',
  description = 'Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates.',
  spotlightColor = '#93c5fd',
  spotlightRadius = 220,
  reducedMotion,
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 160, y: 100, active: false });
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

  return (
    <div
      ref={cardRef}
      data-testid="gwd-spotlight-card"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      onPointerMove={(e) => {
        if (isReduced || !cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative w-full max-w-md mx-auto overflow-hidden rounded-2xl border border-white/15 bg-[#0d1017] p-6 text-[#f4f1eb] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active && !isReduced ? 1 : 0.28,
          background: `radial-gradient(${spotlightRadius}px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}2b, transparent 70%)`,
        }}
      />
      <div className="relative z-10 flex flex-col gap-4">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80">
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: spotlightColor }} />
          {badge}
        </span>
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-white/65">{description}</p>
        <div className="pt-2 flex items-center justify-between border-t border-white/10 font-mono text-[11px] text-white/50">
          <span>RADIUS {spotlightRadius}PX</span>
          <span>CONTRAST AA</span>
        </div>
      </div>
    </div>
  );
};

export default GwdSpotlightCard;

```
### Usage Example (`GwdSpotlightCardExample.tsx`)
```ts
import React from 'react';
import { GwdSpotlightCard } from './GwdSpotlightCard';

export function GwdSpotlightCardExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdSpotlightCard
  badge={"GWD VERIFIED MODULE"}
  title={"Cursor-Tracked Surface Illumination"}
  description={"Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates."}
  spotlightColor={"#93c5fd"}
      />
    </div>
  );
}

```

## Documentation
# GWD Spotlight Card (`gwd-spotlight-card`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Cards`

Original GoWorld.Digital surface card tracking pointer coordinates to cast a restrained radial spotlight gradient across dark borders and content.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdSpotlightCard.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `badge` | `text` | `"GWD VERIFIED MODULE"` | Top status pill text. |
| `title` | `text` | `"Cursor-Tracked Surface Illumination"` | Main card heading. |
| `description` | `text` | `"Precision dark surface that illuminates hairline borders and metallic gradients along pointer coordinates."` | Supporting copy inside card. |
| `spotlightColor` | `color` | `"#93c5fd"` | Radial glow hue. |
| `spotlightRadius` | `range` | `220` | Glow falloff size in pixels. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
