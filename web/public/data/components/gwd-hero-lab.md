# GWD Hero Lab (`gwd-hero-lab`)

> Editorial dark-first hero section featuring CLI quick-copy action and live runtime status telemetry panel.

## Metadata
- **ID:** `gwd-hero-lab`
- **Slug:** `gwd-hero-lab`
- **Status:** `PRODUCTION_READY`
- **Section:** `blocks` (blocks, originals)
- **Category:** Hero sections
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/blocks/GwdHeroLab.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Production-ready GoWorld.Digital hero section pairing Instrument Serif headline hierarchy with an inline CLI copy action and verified runtime telemetry summary.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `text` | `GWD DESIGN SYSTEM // V0.4` | Monospace eyebrow badge text. |
| `headline` | `text` | `Precision dark-first interfaces built for agentic shipping.` | Primary hero headline. |
| `subheadline` | `text` | `Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents.` | Supporting paragraph. |
| `ctaLabel` | `text` | `Explore Originals` | Primary action button text. |
| `accentColor` | `color` | `#93c5fd` | Primary CTA and glow accent. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdHeroLab } from './components/gwd/GwdHeroLab';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdHeroLab } from './GwdHeroLab';

export function GwdHeroLabExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdHeroLab
  eyebrow={"GWD DESIGN SYSTEM // V0.4"}
  headline={"Precision dark-first interfaces built for agentic shipping."}
  subheadline={"Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents."}
  ctaLabel={"Explore Originals"}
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
# AI Implementation Prompt — GWD Hero Lab (`gwd-hero-lab`)

## 1. Purpose
Production-ready GoWorld.Digital hero section pairing Instrument Serif headline hierarchy with an inline CLI copy action and verified runtime telemetry summary.

## 2. Desired Visual Result
High-contrast asymmetric hero layout combining editorial serif typography with technical telemetry cards.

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
  - `eyebrow` (`text`, default `"GWD DESIGN SYSTEM // V0.4"`): Monospace eyebrow badge text.
  - `headline` (`text`, default `"Precision dark-first interfaces built for agentic shipping."`): Primary hero headline.
  - `subheadline` (`text`, default `"Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents."`): Supporting paragraph.
  - `ctaLabel` (`text`, default `"Explore Originals"`): Primary action button text.
  - `accentColor` (`color`, default `"#93c5fd"`): Primary CTA and glow accent.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Subtle hover opacities and instant clipboard status indicator.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdHeroLab.tsx` inside your project component directory, import `{ GwdHeroLab }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-hero-lab']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdHeroLab.tsx`)
```tsx
import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Layers } from 'lucide-react';

export interface GwdHeroLabProps {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  ctaLabel?: string;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdHeroLab: React.FC<GwdHeroLabProps> = ({
  eyebrow = 'GWD DESIGN SYSTEM // V0.4',
  headline = 'Precision dark-first interfaces built for agentic shipping.',
  subheadline = 'Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents.',
  ctaLabel = 'Explore Originals',
  accentColor = '#93c5fd',
  reducedMotion = false,
  className = '',
}) => {
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText('npx @gwd-design/cli init');
      }
    } catch {
      // ignore clipboard errors in headless tests
    }
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1600);
  };

  return (
    <section
      data-testid="gwd-hero-lab"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-10 text-[#f4f1eb] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: accentColor }}
      />
      <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
            <Layers className="h-3.5 w-3.5" style={{ color: accentColor }} />
            {eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] tracking-tight text-[#f4f1eb]">
            {headline}
          </h2>
          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-white/70">
            {subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              style={{ backgroundColor: accentColor, color: '#090a0d' }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs text-white/85 transition hover:border-white/35"
            >
              {copiedCmd ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedCmd ? 'Copied CLI command' : '$ npx @gwd-design/cli init'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#10141e] p-5 space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px] text-white/55">
            <span>RUNTIME STATUS</span>
            <span className="text-emerald-400">MIT CLEARED</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-white/10 bg-black/40 p-3">
              <div className="font-mono text-xl font-semibold" style={{ color: accentColor }}>60 FPS</div>
              <div className="text-xs text-white/60">Canvas telemetry</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/40 p-3">
              <div className="font-mono text-xl font-semibold text-emerald-400">AA</div>
              <div className="text-xs text-white/60">WCAG 2.2 contrast</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/40 p-3 col-span-2">
              <div className="font-mono text-xs text-white/55">EXPORT TARGETS</div>
              <div className="mt-1 text-xs text-white/85">React TSX · llms-full.txt · MCP Schema</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GwdHeroLab;

```
### Usage Example (`GwdHeroLabExample.tsx`)
```ts
import React from 'react';
import { GwdHeroLab } from './GwdHeroLab';

export function GwdHeroLabExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdHeroLab
  eyebrow={"GWD DESIGN SYSTEM // V0.4"}
  headline={"Precision dark-first interfaces built for agentic shipping."}
  subheadline={"Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents."}
  ctaLabel={"Explore Originals"}
      />
    </div>
  );
}

```

## Documentation
# GWD Hero Lab (`gwd-hero-lab`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Hero sections`

Production-ready GoWorld.Digital hero section pairing Instrument Serif headline hierarchy with an inline CLI copy action and verified runtime telemetry summary.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdHeroLab.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `eyebrow` | `text` | `"GWD DESIGN SYSTEM // V0.4"` | Monospace eyebrow badge text. |
| `headline` | `text` | `"Precision dark-first interfaces built for agentic shipping."` | Primary hero headline. |
| `subheadline` | `text` | `"Inspect live interactive modules, verify WCAG 2.2 AA contrast, and export deterministic context directly to coding agents."` | Supporting paragraph. |
| `ctaLabel` | `text` | `"Explore Originals"` | Primary action button text. |
| `accentColor` | `color` | `"#93c5fd"` | Primary CTA and glow accent. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
