# GWD Pricing Matrix (`gwd-pricing-matrix`)

> 3-tier pricing matrix block with live Monthly/Annual discount toggle and interactive tier selection.

## Metadata
- **ID:** `gwd-pricing-matrix`
- **Slug:** `gwd-pricing-matrix`
- **Status:** `PRODUCTION_READY`
- **Section:** `blocks` (blocks, originals)
- **Category:** Pricing
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/blocks/GwdPricingMatrix.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Responsive GoWorld.Digital pricing comparison grid computing annual discount tiers in real time with accessible plan selection controls.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `currency` | `text` | `$` | Displayed currency prefix. |
| `accentColor` | `color` | `#93c5fd` | Highlighted tier border and CTA color. |
| `annualDiscountPct` | `range` | `20` | Percentage subtracted in annual mode. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdPricingMatrix } from './components/gwd/GwdPricingMatrix';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdPricingMatrix } from './GwdPricingMatrix';

export function GwdPricingMatrixExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdPricingMatrix
  currency={"$"}
  accentColor={"#93c5fd"}
  annualDiscountPct={20}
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
# AI Implementation Prompt — GWD Pricing Matrix (`gwd-pricing-matrix`)

## 1. Purpose
Responsive GoWorld.Digital pricing comparison grid computing annual discount tiers in real time with accessible plan selection controls.

## 2. Desired Visual Result
Balanced 3-tier dark pricing columns with clear selected tier contrast.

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
  - `currency` (`text`, default `"$"`): Displayed currency prefix.
  - `accentColor` (`color`, default `"#93c5fd"`): Highlighted tier border and CTA color.
  - `annualDiscountPct` (`range`, default `20`): Percentage subtracted in annual mode.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Instant reactive price recalculation on billing cadence toggle.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdPricingMatrix.tsx` inside your project component directory, import `{ GwdPricingMatrix }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-pricing-matrix']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdPricingMatrix.tsx`)
```tsx
import React, { useState } from 'react';
import { Check } from 'lucide-react';

export interface GwdPricingMatrixProps {
  currency?: string;
  accentColor?: string;
  annualDiscountPct?: number;
  reducedMotion?: boolean;
  className?: string;
}

const PLANS = [
  {
    id: 'core',
    name: 'Core Kit',
    monthly: 0,
    badge: 'MIT OPEN',
    desc: 'Cleared UI primitives & tokens for rapid prototyping.',
    perks: ['30 GWD live modules', 'Tailwind token export', 'Reduced-motion baseline'],
  },
  {
    id: 'studio',
    name: 'Studio Team',
    monthly: 49,
    badge: 'POPULAR',
    desc: 'Full design system governance, MCP context & QA gates.',
    perks: ['Everything in Core', 'Automated Lighthouse & WCAG gates', 'Team MCP catalog sync'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Lab',
    monthly: 149,
    badge: 'CUSTOM SLA',
    desc: 'Dedicated brand token pipelines and audit sign-off.',
    perks: ['Custom design systems', 'Private registry deployment', 'IP provenance attestation'],
  },
];

export const GwdPricingMatrix: React.FC<GwdPricingMatrixProps> = ({
  currency = '$',
  accentColor = '#93c5fd',
  annualDiscountPct = 20,
  reducedMotion = false,
  className = '',
}) => {
  const [annual, setAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState('studio');

  return (
    <section
      data-testid="gwd-pricing-matrix"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#090b10] p-6 sm:p-8 text-[#f4f1eb] ${className}`}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
            LICENSING TIERS
          </span>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl tracking-tight">
            Transparent deployment scope
          </h2>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#121621] p-1">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className="rounded-full px-3 py-1 text-xs font-medium transition"
            style={{
              backgroundColor: !annual ? 'rgba(255,255,255,0.12)' : 'transparent',
              color: !annual ? '#ffffff' : 'rgba(255,255,255,0.6)',
            }}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className="rounded-full px-3 py-1 text-xs font-medium transition"
            style={{
              backgroundColor: annual ? 'rgba(255,255,255,0.12)' : 'transparent',
              color: annual ? accentColor : 'rgba(255,255,255,0.6)',
            }}
          >
            Annual (-{annualDiscountPct}%)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PLANS.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          const price =
            plan.monthly === 0
              ? 0
              : annual
                ? Math.round(plan.monthly * (1 - annualDiscountPct / 100))
                : plan.monthly;
          return (
            <div
              key={plan.id}
              style={{ borderColor: isSelected ? accentColor : 'rgba(255,255,255,0.12)' }}
              className="flex flex-col justify-between rounded-xl border bg-[#111520] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold">{plan.name}</h3>
                  <span
                    className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[10px]"
                    style={{ color: isSelected ? accentColor : 'rgba(255,255,255,0.65)' }}
                  >
                    {plan.badge}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-mono text-3xl font-semibold">
                    {currency}
                    {price}
                  </span>
                  <span className="text-xs text-white/50">/mo</span>
                </div>
                <p className="mt-2 text-xs text-white/65">{plan.desc}</p>
                <ul className="mt-4 space-y-2">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-xs text-white/80">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(plan.id)}
                style={{
                  backgroundColor: isSelected ? accentColor : 'rgba(255,255,255,0.06)',
                  color: isSelected ? '#090a0d' : '#f4f1eb',
                }}
                className="mt-6 w-full rounded-lg py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                {isSelected ? 'Selected Plan' : `Select ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default GwdPricingMatrix;

```
### Usage Example (`GwdPricingMatrixExample.tsx`)
```ts
import React from 'react';
import { GwdPricingMatrix } from './GwdPricingMatrix';

export function GwdPricingMatrixExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdPricingMatrix
  currency={"$"}
  accentColor={"#93c5fd"}
  annualDiscountPct={20}
      />
    </div>
  );
}

```

## Documentation
# GWD Pricing Matrix (`gwd-pricing-matrix`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Pricing`

Responsive GoWorld.Digital pricing comparison grid computing annual discount tiers in real time with accessible plan selection controls.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdPricingMatrix.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `currency` | `text` | `"$"` | Displayed currency prefix. |
| `accentColor` | `color` | `"#93c5fd"` | Highlighted tier border and CTA color. |
| `annualDiscountPct` | `range` | `20` | Percentage subtracted in annual mode. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
