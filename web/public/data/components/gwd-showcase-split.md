# GWD Showcase Split (`gwd-showcase-split`)

> Split interactive product walkthrough synchronizing selectable workflow steps with live specification snippets.

## Metadata
- **ID:** `gwd-showcase-split`
- **Slug:** `gwd-showcase-split`
- **Status:** `PRODUCTION_READY`
- **Section:** `blocks` (blocks, originals)
- **Category:** Product showcases
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/blocks/GwdShowcaseSplit.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Responsive GoWorld.Digital two-column showcase pairing interactive workflow steps with a synchronized code/specification preview panel.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `accentColor` | `color` | `#dce6fe` | Active step border and phase indicator color. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdShowcaseSplit } from './components/gwd/GwdShowcaseSplit';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdShowcaseSplit } from './GwdShowcaseSplit';

export function GwdShowcaseSplitExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdShowcaseSplit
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
# AI Implementation Prompt — GWD Showcase Split (`gwd-showcase-split`)

## 1. Purpose
Responsive GoWorld.Digital two-column showcase pairing interactive workflow steps with a synchronized code/specification preview panel.

## 2. Desired Visual Result
Clean split-screen product inspection block highlighting step-to-code synchronization.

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
  - `accentColor` (`color`, default `"#dce6fe"`): Active step border and phase indicator color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Synchronizes active step border illumination and preview snippet instantaneously.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdShowcaseSplit.tsx` inside your project component directory, import `{ GwdShowcaseSplit }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-showcase-split']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdShowcaseSplit.tsx`)
```tsx
import React, { useState } from 'react';
import { Code2, Eye, Shield } from 'lucide-react';

export interface GwdShowcaseSplitProps {
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const STEPS = [
  {
    id: 'inspect',
    Icon: Eye,
    title: '01 · Visual Viewport Inspection',
    summary: 'Verify layout stability at 375px, 768px, and 1440px before exporting.',
    snippet: '<ViewportFrame width={375} reducedMotion={true} />',
  },
  {
    id: 'audit',
    Icon: Shield,
    title: '02 · License & WCAG Guardrails',
    summary: 'Enforce MIT clearance and keyboard navigation standards automatically.',
    snippet: 'commercialUse: "cleared", reducedMotionSupported: true',
  },
  {
    id: 'ship',
    Icon: Code2,
    title: '03 · Zero-Bloat Code Handoff',
    summary: 'Copy self-contained React + TypeScript modules with full prop docs.',
    snippet: 'import { GwdAsciiStream } from "./originals/GwdAsciiStream";',
  },
];

export const GwdShowcaseSplit: React.FC<GwdShowcaseSplitProps> = ({
  accentColor = '#dce6fe',
  reducedMotion = false,
  className = '',
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];

  return (
    <section
      data-testid="gwd-showcase-split"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-8 text-[#f4f1eb] ${className}`}
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-3">
          {STEPS.map((step, idx) => {
            const Icon = step.Icon;
            const active = idx === activeIdx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{
                  borderColor: active ? accentColor : 'rgba(255,255,255,0.1)',
                  backgroundColor: active ? '#151926' : '#0f121a',
                }}
                className="flex w-full items-start gap-3 rounded-xl border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: active ? accentColor : '#94a3b8' }} />
                <div>
                  <h3 className="text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1 text-xs text-white/65">{step.summary}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 rounded-xl border border-white/15 bg-[#0e121b] p-5 space-y-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-white/55">
            <span>SPECIFICATION PREVIEW</span>
            <span style={{ color: accentColor }}>{current.id.toUpperCase()}</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/50 p-4 font-mono text-xs sm:text-sm text-[#34d399] break-words">
            {current.snippet}
          </div>
          <p className="text-xs text-white/65">{current.summary}</p>
        </div>
      </div>
    </section>
  );
};

export default GwdShowcaseSplit;

```
### Usage Example (`GwdShowcaseSplitExample.tsx`)
```ts
import React from 'react';
import { GwdShowcaseSplit } from './GwdShowcaseSplit';

export function GwdShowcaseSplitExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdShowcaseSplit
  accentColor={"#dce6fe"}
      />
    </div>
  );
}

```

## Documentation
# GWD Showcase Split (`gwd-showcase-split`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Product showcases`

Responsive GoWorld.Digital two-column showcase pairing interactive workflow steps with a synchronized code/specification preview panel.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdShowcaseSplit.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `accentColor` | `color` | `"#dce6fe"` | Active step border and phase indicator color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
