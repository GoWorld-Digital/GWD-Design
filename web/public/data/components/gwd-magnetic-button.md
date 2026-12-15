# GWD Magnetic Button (`gwd-magnetic-button`)

> Tactile pointer-tracking CTA button with configurable pull physics, optional pulse halo, and style variants.

## Metadata
- **ID:** `gwd-magnetic-button`
- **Slug:** `gwd-magnetic-button`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Buttons
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdMagneticButton.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital magnetic call-to-action button that translates smoothly toward cursor offset within bounds and resets cleanly on pointer leave or blur.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `Launch Workspace` | Action text rendered inside button. |
| `strength` | `range` | `0.35` | Cursor displacement factor. |
| `variant` | `select` | `primary` | Visual button treatment. |
| `accentColor` | `color` | `#dce6fe` | Fill or border accent color. |
| `pulseRing` | `boolean` | `True` | Toggles ambient ping ring around CTA. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdMagneticButton } from './components/gwd/GwdMagneticButton';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdMagneticButton } from './GwdMagneticButton';

export function GwdMagneticButtonExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdMagneticButton
  label={"Launch Workspace"}
  strength={0.35}
  variant={"primary"}
  accentColor={"#dce6fe"}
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
# AI Implementation Prompt — GWD Magnetic Button (`gwd-magnetic-button`)

## 1. Purpose
Original GoWorld.Digital magnetic call-to-action button that translates smoothly toward cursor offset within bounds and resets cleanly on pointer leave or blur.

## 2. Desired Visual Result
High-contrast pill CTA with magnetic spring displacement and subtle perimeter pulse ring.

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
  - `label` (`text`, default `"Launch Workspace"`): Action text rendered inside button.
  - `strength` (`range`, default `0.35`): Cursor displacement factor.
  - `variant` (`select`, default `"primary"`): Visual button treatment.
  - `accentColor` (`color`, default `"#dce6fe"`): Fill or border accent color.
  - `pulseRing` (`boolean`, default `true`): Toggles ambient ping ring around CTA.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Tracks relative pointer offset to compute damped translate3d coordinates; snaps back with cubic-bezier easing.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdMagneticButton.tsx` inside your project component directory, import `{ GwdMagneticButton }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-magnetic-button']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdMagneticButton.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export type MagneticVariant = 'primary' | 'outline' | 'ghost';

export interface GwdMagneticButtonProps {
  label?: string;
  strength?: number;
  variant?: MagneticVariant;
  accentColor?: string;
  pulseRing?: boolean;
  reducedMotion?: boolean;
  onClick?: () => void;
  className?: string;
}

export const GwdMagneticButton: React.FC<GwdMagneticButtonProps> = ({
  label = 'Launch Workspace',
  strength = 0.35,
  variant = 'primary',
  accentColor = '#dce6fe',
  pulseRing = true,
  reducedMotion,
  onClick,
  className = '',
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState(0);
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

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isReduced || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const pull = Math.max(0, Math.min(0.75, Number(strength) || 0.35));
    setOffset({ x: dx * pull, y: dy * pull });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const buttonStyle: React.CSSProperties =
    variant === 'primary'
      ? { backgroundColor: accentColor, color: '#090a0d', borderColor: accentColor }
      : variant === 'outline'
        ? { backgroundColor: 'transparent', color: accentColor, borderColor: `${accentColor}88` }
        : { backgroundColor: 'rgba(255,255,255,0.06)', color: '#f4f1eb', borderColor: 'transparent' };

  return (
    <div
      data-testid="gwd-magnetic-button"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex min-h-[240px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-white/10 bg-[#0c0e13] p-6 ${className}`}
    >
      <div className="relative inline-flex items-center justify-center">
        {pulseRing && !isReduced && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full opacity-35 animate-ping"
            style={{ border: `1px solid ${accentColor}` }}
          />
        )}
        <button
          ref={btnRef}
          type="button"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetOffset}
          onBlur={resetOffset}
          onClick={() => {
            setClicks((c) => c + 1);
            onClick?.();
          }}
          style={{
            ...buttonStyle,
            transform: isReduced
              ? 'none'
              : `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
            transition:
              offset.x === 0 && offset.y === 0
                ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 60ms linear',
          }}
          className="relative inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span>{label}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
        Variant: {variant} · Pull {strength} · Activations: {clicks}
      </span>
    </div>
  );
};

export default GwdMagneticButton;

```
### Usage Example (`GwdMagneticButtonExample.tsx`)
```ts
import React from 'react';
import { GwdMagneticButton } from './GwdMagneticButton';

export function GwdMagneticButtonExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdMagneticButton
  label={"Launch Workspace"}
  strength={0.35}
  variant={"primary"}
  accentColor={"#dce6fe"}
      />
    </div>
  );
}

```

## Documentation
# GWD Magnetic Button (`gwd-magnetic-button`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Buttons`

Original GoWorld.Digital magnetic call-to-action button that translates smoothly toward cursor offset within bounds and resets cleanly on pointer leave or blur.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdMagneticButton.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `"Launch Workspace"` | Action text rendered inside button. |
| `strength` | `range` | `0.35` | Cursor displacement factor. |
| `variant` | `select` | `"primary"` | Visual button treatment. |
| `accentColor` | `color` | `"#dce6fe"` | Fill or border accent color. |
| `pulseRing` | `boolean` | `true` | Toggles ambient ping ring around CTA. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
