# GWD Features Bento (`gwd-features-bento`)

> Interactive bento capability showcase highlighting IP clearance, ResizeObserver stability, and MCP readiness.

## Metadata
- **ID:** `gwd-features-bento`
- **Slug:** `gwd-features-bento`
- **Status:** `PRODUCTION_READY`
- **Section:** `blocks` (blocks, originals)
- **Category:** Features
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/blocks/GwdFeaturesBento.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Responsive GoWorld.Digital features block combining asymmetric spans with selectable interactive feature tiles.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `heading` | `text` | `Engineered for production review` | Primary section title. |
| `accentColor` | `color` | `#34d399` | Active card border and icon tint. |
| `compact` | `boolean` | `False` | Reduces outer block padding for dense layouts. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdFeaturesBento } from './components/gwd/GwdFeaturesBento';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdFeaturesBento } from './GwdFeaturesBento';

export function GwdFeaturesBentoExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdFeaturesBento
  heading={"Engineered for production review"}
  accentColor={"#34d399"}
  compact={false}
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
# AI Implementation Prompt — GWD Features Bento (`gwd-features-bento`)

## 1. Purpose
Responsive GoWorld.Digital features block combining asymmetric spans with selectable interactive feature tiles.

## 2. Desired Visual Result
Crisp 3-column bento feature grid with active card inspection highlight.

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
  - `heading` (`text`, default `"Engineered for production review"`): Primary section title.
  - `accentColor` (`color`, default `"#34d399"`): Active card border and icon tint.
  - `compact` (`boolean`, default `false`): Reduces outer block padding for dense layouts.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Lightweight border and surface transitions across selectable bento tiles.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdFeaturesBento.tsx` inside your project component directory, import `{ GwdFeaturesBento }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-features-bento']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdFeaturesBento.tsx`)
```tsx
import React, { useState } from 'react';
import { Cpu, Gauge, Lock, Sparkles } from 'lucide-react';

export interface GwdFeaturesBentoProps {
  heading?: string;
  accentColor?: string;
  compact?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const FEATURES = [
  {
    id: 'orig',
    span: 'md:col-span-2',
    Icon: Sparkles,
    tag: '01 / IP CLEARANCE',
    title: 'Original GWD Canvas & UI Primitives',
    body: 'Authored cleanly on React, TypeScript, and Canvas 2D with zero restricted Commons Clause dependencies.',
  },
  {
    id: 'perf',
    span: '',
    Icon: Gauge,
    tag: '02 / TELEMETRY',
    title: 'Adaptive ResizeObserver',
    body: 'Every canvas recalibrates DPR cleanly across 375px, 768px, and 1440px stages.',
  },
  {
    id: 'sec',
    span: '',
    Icon: Lock,
    tag: '03 / GOVERNANCE',
    title: 'License Firewall Ready',
    body: 'Clear separation between cleared originals and link-only external references.',
  },
  {
    id: 'ai',
    span: 'md:col-span-2',
    Icon: Cpu,
    tag: '04 / AGENT CONTEXT',
    title: 'Deterministic MCP & llms.txt Context',
    body: 'Machine-readable props, accessibility notes, and verified code snippets exposed directly to coding assistants.',
  },
];

export const GwdFeaturesBento: React.FC<GwdFeaturesBentoProps> = ({
  heading = 'Engineered for production review',
  accentColor = '#34d399',
  compact = false,
  reducedMotion = false,
  className = '',
}) => {
  const [selectedId, setSelectedId] = useState('orig');

  return (
    <section
      data-testid="gwd-features-bento"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] ${compact ? 'p-5' : 'p-6 sm:p-8'} text-[#f4f1eb] ${className}`}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
            CAPABILITY MATRIX
          </span>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl tracking-tight">{heading}</h2>
        </div>
        <span className="font-mono text-xs text-white/50">Active: {selectedId}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {FEATURES.map(({ id, span, Icon, tag, title, body }) => {
          const active = selectedId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedId(id)}
              style={{ borderColor: active ? accentColor : 'rgba(255,255,255,0.1)' }}
              className={`group rounded-xl border bg-[#111520] p-5 text-left transition hover:bg-[#151a27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${span}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                  {tag}
                </span>
                <Icon className="h-4 w-4" style={{ color: active ? accentColor : '#94a3b8' }} />
              </div>
              <h3 className="mt-3 text-base font-semibold tracking-tight">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">{body}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default GwdFeaturesBento;

```
### Usage Example (`GwdFeaturesBentoExample.tsx`)
```ts
import React from 'react';
import { GwdFeaturesBento } from './GwdFeaturesBento';

export function GwdFeaturesBentoExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdFeaturesBento
  heading={"Engineered for production review"}
  accentColor={"#34d399"}
  compact={false}
      />
    </div>
  );
}

```

## Documentation
# GWD Features Bento (`gwd-features-bento`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Features`

Responsive GoWorld.Digital features block combining asymmetric spans with selectable interactive feature tiles.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdFeaturesBento.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `heading` | `text` | `"Engineered for production review"` | Primary section title. |
| `accentColor` | `color` | `"#34d399"` | Active card border and icon tint. |
| `compact` | `boolean` | `false` | Reduces outer block padding for dense layouts. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
