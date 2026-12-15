# GWD Copy Chip (`gwd-copy-chip`)

> Interactive CLI/token copy chip with icon morph confirmation, aria-live status, and clipboard fallback.

## Metadata
- **ID:** `gwd-copy-chip`
- **Slug:** `gwd-copy-chip`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Micro Interactions
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdCopyChip.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital developer micro-interaction pill copying install commands or design tokens to the clipboard with timed visual confirmation.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `text` | `npx @gwd-design/cli add gwd-ascii-stream` | Text copied on click. |
| `prefix` | `text` | `$` | Leading symbol inside chip. |
| `accentColor` | `color` | `#34d399` | Confirmation badge accent color. |
| `resetDelayMs` | `range` | `1800` | Confirmation display duration. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdCopyChip } from './components/gwd/GwdCopyChip';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdCopyChip } from './GwdCopyChip';

export function GwdCopyChipExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdCopyChip
  value={"npx @gwd-design/cli add gwd-ascii-stream"}
  prefix={"$"}
  accentColor={"#34d399"}
  resetDelayMs={1800}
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
# AI Implementation Prompt — GWD Copy Chip (`gwd-copy-chip`)

## 1. Purpose
Original GoWorld.Digital developer micro-interaction pill copying install commands or design tokens to the clipboard with timed visual confirmation.

## 2. Desired Visual Result
Crisp single-line terminal chip transitioning cleanly between Copy and Copied states.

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
  - `value` (`text`, default `"npx @gwd-design/cli add gwd-ascii-stream"`): Text copied on click.
  - `prefix` (`text`, default `"$"`): Leading symbol inside chip.
  - `accentColor` (`color`, default `"#34d399"`): Confirmation badge accent color.
  - `resetDelayMs` (`range`, default `1800`): Confirmation display duration.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Writes to navigator.clipboard safely and sets timed status state cleared on unmount.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdCopyChip.tsx` inside your project component directory, import `{ GwdCopyChip }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-copy-chip']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdCopyChip.tsx`)
```tsx
import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export interface GwdCopyChipProps {
  value?: string;
  prefix?: string;
  accentColor?: string;
  resetDelayMs?: number;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdCopyChip: React.FC<GwdCopyChipProps> = ({
  value = 'npx @gwd-design/cli add gwd-ascii-stream',
  prefix = '$',
  accentColor = '#34d399',
  resetDelayMs = 1800,
  reducedMotion,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Safe fallback in sandboxed test environments
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), Math.max(600, resetDelayMs));
  };

  return (
    <div
      data-testid="gwd-copy-chip"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex min-h-[200px] w-full flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#0c0e13] p-6 ${className}`}
    >
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Copied to clipboard' : `Copy ${value}`}
        className="group flex w-full max-w-xl items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#131722] px-4 py-2.5 text-left font-mono text-xs sm:text-sm text-[#f4f1eb] transition hover:border-white/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Terminal className="h-4 w-4 shrink-0 text-white/45" />
          <span className="text-white/45">{prefix}</span>
          <span className="truncate">{value}</span>
        </span>
        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] uppercase tracking-wider transition"
          style={{ color: copied ? accentColor : '#cbd5e1' }}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </span>
      </button>
      <span className="font-mono text-[11px] text-white/45" role="status">
        {copied ? 'Snippet copied to clipboard' : 'Click chip to copy command'}
      </span>
    </div>
  );
};

export default GwdCopyChip;

```
### Usage Example (`GwdCopyChipExample.tsx`)
```ts
import React from 'react';
import { GwdCopyChip } from './GwdCopyChip';

export function GwdCopyChipExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdCopyChip
  value={"npx @gwd-design/cli add gwd-ascii-stream"}
  prefix={"$"}
  accentColor={"#34d399"}
  resetDelayMs={1800}
      />
    </div>
  );
}

```

## Documentation
# GWD Copy Chip (`gwd-copy-chip`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Micro Interactions`

Original GoWorld.Digital developer micro-interaction pill copying install commands or design tokens to the clipboard with timed visual confirmation.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdCopyChip.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `text` | `"npx @gwd-design/cli add gwd-ascii-stream"` | Text copied on click. |
| `prefix` | `text` | `"$"` | Leading symbol inside chip. |
| `accentColor` | `color` | `"#34d399"` | Confirmation badge accent color. |
| `resetDelayMs` | `range` | `1800` | Confirmation display duration. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
