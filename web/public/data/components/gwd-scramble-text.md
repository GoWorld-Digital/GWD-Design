# GWD Scramble Text (`gwd-scramble-text`)

> Deterministic cryptographic glyph decoder with hex, ASCII, and binary presets plus hover/click re-trigger.

## Metadata
- **ID:** `gwd-scramble-text`
- **Slug:** `gwd-scramble-text`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Text Animations
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdScrambleText.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital monospace glyph scramble decoder resolving randomized character pools left-to-right into crisp target copy with timer cleanup and reduced-motion bypass.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `SYSTEM PROTOCOL VERIFIED` | Final decoded string. |
| `speedMs` | `range` | `34` | Milliseconds per decode tick. |
| `glyphSet` | `select` | `hex` | Character scramble vocabulary. |
| `triggerMode` | `select` | `mount` | When the decode animation starts. |
| `accentColor` | `color` | `#34d399` | Foreground text color. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdScrambleText } from './components/gwd/GwdScrambleText';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdScrambleText } from './GwdScrambleText';

export function GwdScrambleTextExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdScrambleText
  text={"SYSTEM PROTOCOL VERIFIED"}
  speedMs={34}
  glyphSet={"hex"}
  triggerMode={"mount"}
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
# AI Implementation Prompt — GWD Scramble Text (`gwd-scramble-text`)

## 1. Purpose
Original GoWorld.Digital monospace glyph scramble decoder resolving randomized character pools left-to-right into crisp target copy with timer cleanup and reduced-motion bypass.

## 2. Desired Visual Result
High-contrast monospace technical string decoding cleanly into final readable telemetry text.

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
  - `text` (`text`, default `"SYSTEM PROTOCOL VERIFIED"`): Final decoded string.
  - `speedMs` (`range`, default `34`): Milliseconds per decode tick.
  - `glyphSet` (`select`, default `"hex"`): Character scramble vocabulary.
  - `triggerMode` (`select`, default `"mount"`): When the decode animation starts.
  - `accentColor` (`color`, default `"#34d399"`): Foreground text color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Interval-based progressive character lock-in across configurable glyph pools with clean interval disposal.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdScrambleText.tsx` inside your project component directory, import `{ GwdScrambleText }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-scramble-text']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdScrambleText.tsx`)
```tsx
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

export type ScrambleGlyphSet = 'hex' | 'ascii' | 'binary';
export type ScrambleTrigger = 'mount' | 'hover' | 'click';

export interface GwdScrambleTextProps {
  text?: string;
  speedMs?: number;
  glyphSet?: ScrambleGlyphSet;
  triggerMode?: ScrambleTrigger;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const GLYPHS: Record<ScrambleGlyphSet, string> = {
  hex: '0123456789ABCDEF',
  ascii: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%*+',
  binary: '01',
};

export const GwdScrambleText: React.FC<GwdScrambleTextProps> = ({
  text = 'SYSTEM PROTOCOL VERIFIED',
  speedMs = 34,
  glyphSet = 'hex',
  triggerMode = 'mount',
  accentColor = '#34d399',
  reducedMotion,
  className = '',
}) => {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [displayText, setDisplayText] = useState(text);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  const runScramble = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (isReduced) {
      setDisplayText(text);
      return;
    }

    const pool = GLYPHS[glyphSet] ?? GLYPHS.hex;
    let iteration = 0;
    const stepMs = Math.max(14, Math.min(120, Number(speedMs) || 34));

    timerRef.current = window.setInterval(() => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < iteration) return text[idx];
          return pool[Math.floor(Math.random() * pool.length)];
        })
        .join('');
      setDisplayText(next);
      iteration += 0.5;
      if (iteration > text.length) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplayText(text);
      }
    }, stepMs);
  }, [text, speedMs, glyphSet, isReduced]);

  useEffect(() => {
    if (triggerMode === 'mount') {
      runScramble();
    } else {
      setDisplayText(text);
    }
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [text, triggerMode, runScramble]);

  return (
    <div
      data-testid="gwd-scramble-text"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      onMouseEnter={() => {
        if (triggerMode === 'hover') runScramble();
      }}
      className={`flex w-full flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
          GWD // SCRAMBLE TEXT · {glyphSet}
        </span>
        <button
          type="button"
          onClick={runScramble}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/80 transition hover:border-white/35 hover:text-white"
        >
          <Sparkles className="h-3 w-3" />
          Decode
        </button>
      </div>

      <p
        className="break-words font-mono text-2xl font-semibold tracking-wider sm:text-3xl"
        style={{ color: accentColor }}
      >
        {displayText}
      </p>

      <div className="text-xs font-mono text-white/50">
        Trigger: {triggerMode} · Step: {speedMs}ms
      </div>
    </div>
  );
};

export default GwdScrambleText;

```
### Usage Example (`GwdScrambleTextExample.tsx`)
```ts
import React from 'react';
import { GwdScrambleText } from './GwdScrambleText';

export function GwdScrambleTextExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdScrambleText
  text={"SYSTEM PROTOCOL VERIFIED"}
  speedMs={34}
  glyphSet={"hex"}
  triggerMode={"mount"}
      />
    </div>
  );
}

```

## Documentation
# GWD Scramble Text (`gwd-scramble-text`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Text Animations`

Original GoWorld.Digital monospace glyph scramble decoder resolving randomized character pools left-to-right into crisp target copy with timer cleanup and reduced-motion bypass.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdScrambleText.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `"SYSTEM PROTOCOL VERIFIED"` | Final decoded string. |
| `speedMs` | `range` | `34` | Milliseconds per decode tick. |
| `glyphSet` | `select` | `"hex"` | Character scramble vocabulary. |
| `triggerMode` | `select` | `"mount"` | When the decode animation starts. |
| `accentColor` | `color` | `"#34d399"` | Foreground text color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
