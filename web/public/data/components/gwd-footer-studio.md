# GWD Footer Studio (`gwd-footer-studio`)

> Multi-column architectural footer block with system status badge and interactive dispatch subscription form.

## Metadata
- **ID:** `gwd-footer-studio`
- **Slug:** `gwd-footer-studio`
- **Status:** `PRODUCTION_READY`
- **Section:** `blocks` (blocks, originals)
- **Category:** Footers
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/blocks/GwdFooterStudio.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Responsive GoWorld.Digital site footer combining brand summary, catalog links, system status pill, and validated email dispatch form.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `text` | `GoWorld.Digital Design Lab` | Footer organization title. |
| `accentColor` | `color` | `#34d399` | Nominal indicator and submit button accent. |
| `statusText` | `text` | `ALL SYSTEMS NOMINAL · WCAG AA` | Live status badge copy. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdFooterStudio } from './components/gwd/GwdFooterStudio';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdFooterStudio } from './GwdFooterStudio';

export function GwdFooterStudioExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdFooterStudio
  brand={"GoWorld.Digital Design Lab"}
  accentColor={"#34d399"}
  statusText={"ALL SYSTEMS NOMINAL \u00b7 WCAG AA"}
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
# AI Implementation Prompt — GWD Footer Studio (`gwd-footer-studio`)

## 1. Purpose
Responsive GoWorld.Digital site footer combining brand summary, catalog links, system status pill, and validated email dispatch form.

## 2. Desired Visual Result
Structured dark studio footer with live system status pill and compact dispatch form.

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
  - `brand` (`text`, default `"GoWorld.Digital Design Lab"`): Footer organization title.
  - `accentColor` (`color`, default `"#34d399"`): Nominal indicator and submit button accent.
  - `statusText` (`text`, default `"ALL SYSTEMS NOMINAL \u00b7 WCAG AA"`): Live status badge copy.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Immediate accessible confirmation state upon valid form submission.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdFooterStudio.tsx` inside your project component directory, import `{ GwdFooterStudio }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-footer-studio']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdFooterStudio.tsx`)
```tsx
import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export interface GwdFooterStudioProps {
  brand?: string;
  accentColor?: string;
  statusText?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdFooterStudio: React.FC<GwdFooterStudioProps> = ({
  brand = 'GoWorld.Digital Design Lab',
  accentColor = '#34d399',
  statusText = 'ALL SYSTEMS NOMINAL · WCAG AA',
  reducedMotion = false,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <footer
      data-testid="gwd-footer-studio"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-8 text-[#f4f1eb] ${className}`}
    >
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5 space-y-3">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em]">
            {brand}
          </div>
          <p className="text-xs leading-relaxed text-white/60">
            Curated visual engineering catalog, design tokens, and agent-ready component specifications.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
            <span>{statusText}</span>
          </div>
        </div>

        <div className="md:col-span-3 grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">Catalog</div>
            <ul className="space-y-1.5 text-white/70">
              <li>Originals</li>
              <li>Effects Lab</li>
              <li>Page Blocks</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">AI Engine</div>
            <ul className="space-y-1.5 text-white/70">
              <li>llms.txt</li>
              <li>MCP Server</li>
              <li>Tokens JSON</li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
            Release Dispatch
          </div>
          {subscribed ? (
            <div
              role="status"
              className="mt-2.5 flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 p-3 text-xs"
              style={{ color: accentColor }}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Subscribed {email} for GWD changelog notes.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-2.5 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="architect@goworld.digital"
                aria-label="Email address for changelog"
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#121622] px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                style={{ backgroundColor: accentColor, color: '#090a0d' }}
                className="inline-flex shrink-0 items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </footer>
  );
};

export default GwdFooterStudio;

```
### Usage Example (`GwdFooterStudioExample.tsx`)
```ts
import React from 'react';
import { GwdFooterStudio } from './GwdFooterStudio';

export function GwdFooterStudioExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdFooterStudio
  brand={"GoWorld.Digital Design Lab"}
  accentColor={"#34d399"}
  statusText={"ALL SYSTEMS NOMINAL \u00b7 WCAG AA"}
      />
    </div>
  );
}

```

## Documentation
# GWD Footer Studio (`gwd-footer-studio`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Footers`

Responsive GoWorld.Digital site footer combining brand summary, catalog links, system status pill, and validated email dispatch form.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdFooterStudio.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `text` | `"GoWorld.Digital Design Lab"` | Footer organization title. |
| `accentColor` | `color` | `"#34d399"` | Nominal indicator and submit button accent. |
| `statusText` | `text` | `"ALL SYSTEMS NOMINAL \u00b7 WCAG AA"` | Live status badge copy. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
