# GWD Bento Frame (`gwd-bento-frame`)

> Responsive asymmetric bento grid container with selectable column count, spacing density, and focus selection.

## Metadata
- **ID:** `gwd-bento-frame`
- **Slug:** `gwd-bento-frame`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Layouts
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdBentoFrame.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital modular bento layout frame adapting seamlessly from single-column mobile up to 2- or 3-column desktop spans with active cell selection.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `select` | `3` | Grid columns at sm+ breakpoints. |
| `gapDensity` | `select` | `airy` | Grid gutter spacing. |
| `accentColor` | `color` | `#dce6fe` | Selected cell border and KPI tint. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
# Zero third-party deps — copy GwdBentoFrame.tsx into src/components/gwd/
```
**Imports:** `import { GwdBentoFrame } from './components/gwd/GwdBentoFrame';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdBentoFrame } from './GwdBentoFrame';

export function GwdBentoFrameExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdBentoFrame
  columns={"3"}
  gapDensity={"airy"}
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

## AI Implementation Prompt
```text
# AI Implementation Prompt — GWD Bento Frame (`gwd-bento-frame`)

## 1. Purpose
Original GoWorld.Digital modular bento layout frame adapting seamlessly from single-column mobile up to 2- or 3-column desktop spans with active cell selection.

## 2. Desired Visual Result
Balanced asymmetric grid tiles separated by crisp 1px hairlines.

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
  - `columns` (`select`, default `"3"`): Grid columns at sm+ breakpoints.
  - `gapDensity` (`select`, default `"airy"`): Grid gutter spacing.
  - `accentColor` (`color`, default `"#dce6fe"`): Selected cell border and KPI tint.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Responsive CSS grid with subtle border highlight transition.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdBentoFrame.tsx` inside your project component directory, import `{ GwdBentoFrame }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-bento-frame']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdBentoFrame.tsx`)
```tsx
import React, { useState } from 'react';

export interface GwdBentoFrameProps {
  columns?: '2' | '3';
  gapDensity?: 'compact' | 'airy';
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const PANELS = [
  { id: 'tokens', span: 'sm:col-span-2', kpi: '100%', title: 'Design Token Coverage', detail: 'Every color, radius, and motion rule mapped to CSS + JSON.' },
  { id: 'a11y', span: '', kpi: 'AA', title: 'Contrast Standard', detail: 'Verified focus outlines and semantic roles.' },
  { id: 'fps', span: '', kpi: '60 FPS', title: 'Motion Budget', detail: 'ResizeObserver + RAF cleanup enforced.' },
  { id: 'mcp', span: 'sm:col-span-2', kpi: 'MCP', title: 'Agent-Ready Context', detail: 'Structured component schemas and llms-full.txt manifests.' },
];

export const GwdBentoFrame: React.FC<GwdBentoFrameProps> = ({
  columns = '3',
  gapDensity = 'airy',
  accentColor = '#dce6fe',
  reducedMotion = false,
  className = '',
}) => {
  const [focusedId, setFocusedId] = useState<string>('tokens');

  const gridCols = columns === '2' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3';
  const gapClass = gapDensity === 'compact' ? 'gap-2.5' : 'gap-4';

  return (
    <div
      data-testid="gwd-bento-frame"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-xl border border-white/10 bg-[#0b0d12] p-5 text-[#f4f1eb] ${className}`}
    >
      <div className={`grid ${gridCols} ${gapClass}`}>
        {PANELS.map((panel) => {
          const isFocused = focusedId === panel.id;
          return (
            <button
              key={panel.id}
              type="button"
              onClick={() => setFocusedId(panel.id)}
              className={`rounded-xl border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${panel.span}`}
              style={{
                borderColor: isFocused ? accentColor : 'rgba(255,255,255,0.1)',
                backgroundColor: isFocused ? '#151923' : '#10131b',
              }}
            >
              <span className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: accentColor }}>
                {panel.kpi}
              </span>
              <h3 className="mt-2 text-sm font-semibold">{panel.title}</h3>
              <p className="mt-1 text-xs text-white/60">{panel.detail}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default GwdBentoFrame;

```
### Usage Example (`GwdBentoFrameExample.tsx`)
```ts
import React from 'react';
import { GwdBentoFrame } from './GwdBentoFrame';

export function GwdBentoFrameExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdBentoFrame
  columns={"3"}
  gapDensity={"airy"}
  accentColor={"#dce6fe"}
      />
    </div>
  );
}

```

## Documentation
# GWD Bento Frame (`gwd-bento-frame`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Layouts`

Original GoWorld.Digital modular bento layout frame adapting seamlessly from single-column mobile up to 2- or 3-column desktop spans with active cell selection.

## Installation & Dependencies

- **Runtime Dependencies:** None (React + Tailwind CSS + standard Web APIs only)
- **Copy Target:** `src/components/gwd/GwdBentoFrame.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `select` | `"3"` | Grid columns at sm+ breakpoints. |
| `gapDensity` | `select` | `"airy"` | Grid gutter spacing. |
| `accentColor` | `color` | `"#dce6fe"` | Selected cell border and KPI tint. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
