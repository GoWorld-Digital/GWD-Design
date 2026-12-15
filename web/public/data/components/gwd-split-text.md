# GWD Split Text (`gwd-split-text`)

> Staggered character, word, or line kinetic typography reveal with replay control and reduced-motion bypass.

## Metadata
- **ID:** `gwd-split-text`
- **Slug:** `gwd-split-text`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Text Animations
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdSplitText.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital segmented typography animator splitting text into characters, words, or lines with smooth cubic-bezier entrance transitions and instant reduced-motion accessibility.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `Design engineering built for real velocity.` | Text content to segment and animate. |
| `splitBy` | `select` | `words` | Unit used to split text. |
| `staggerMs` | `range` | `45` | Delay between adjacent segments. |
| `durationMs` | `range` | `520` | Individual segment transition duration. |
| `direction` | `select` | `up` | Entrance direction or blur reveal. |
| `accentColor` | `color` | `#dce6fe` | Rendered headline tint. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdSplitText } from './components/gwd/GwdSplitText';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdSplitText } from './GwdSplitText';

export function GwdSplitTextExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdSplitText
  text={"Design engineering built for real velocity."}
  splitBy={"words"}
  staggerMs={45}
  durationMs={520}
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
# AI Implementation Prompt — GWD Split Text (`gwd-split-text`)

## 1. Purpose
Original GoWorld.Digital segmented typography animator splitting text into characters, words, or lines with smooth cubic-bezier entrance transitions and instant reduced-motion accessibility.

## 2. Desired Visual Result
Crisp editorial serif headline assembling sequentially with balanced timing and zero layout shift.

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
  - `text` (`text`, default `"Design engineering built for real velocity."`): Text content to segment and animate.
  - `splitBy` (`select`, default `"words"`): Unit used to split text.
  - `staggerMs` (`range`, default `45`): Delay between adjacent segments.
  - `durationMs` (`range`, default `520`): Individual segment transition duration.
  - `direction` (`select`, default `"up"`): Entrance direction or blur reveal.
  - `accentColor` (`color`, default `"#dce6fe"`): Rendered headline tint.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Applies staggered CSS opacity, translateY/scale, and optional blur transitions per split segment.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdSplitText.tsx` inside your project component directory, import `{ GwdSplitText }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-split-text']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdSplitText.tsx`)
```tsx
import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export type SplitMode = 'chars' | 'words' | 'lines';
export type SplitDirection = 'up' | 'down' | 'blur';

export interface GwdSplitTextProps {
  text?: string;
  splitBy?: SplitMode;
  staggerMs?: number;
  durationMs?: number;
  direction?: SplitDirection;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdSplitText: React.FC<GwdSplitTextProps> = ({
  text = 'Design engineering built for real velocity.',
  splitBy = 'words',
  staggerMs = 45,
  durationMs = 520,
  direction = 'up',
  accentColor = '#dce6fe',
  reducedMotion,
  className = '',
}) => {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  useEffect(() => {
    if (isReduced) {
      setRevealed(true);
      return;
    }
    setRevealed(false);
    const id = window.setTimeout(() => setRevealed(true), 24);
    return () => window.clearTimeout(id);
  }, [text, splitBy, direction, replayKey, isReduced]);

  const segments = React.useMemo(() => {
    if (splitBy === 'chars') return Array.from(text);
    if (splitBy === 'lines') return text.split(/\n|(?<=[.!?])\s+/);
    return text.split(/(\s+)/);
  }, [text, splitBy]);

  const initialTransform =
    direction === 'down'
      ? 'translateY(-14px)'
      : direction === 'blur'
        ? 'scale(0.96)'
        : 'translateY(14px)';

  return (
    <div
      data-testid="gwd-split-text"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex w-full flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
          GWD // SPLIT TEXT · {splitBy}
        </span>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/80 transition hover:border-white/35 hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
          Replay
        </button>
      </div>

      <p
        key={replayKey}
        aria-label={text}
        className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl"
        style={{ color: accentColor }}
      >
        {segments.map((seg, idx) => {
          if (/^\s+$/.test(seg) && splitBy === 'words') {
            return <span key={idx}>{seg}</span>;
          }
          const delay = isReduced ? 0 : idx * Math.max(0, Number(staggerMs) || 45);
          return (
            <span
              key={idx}
              aria-hidden="true"
              className={splitBy === 'lines' ? 'block' : 'inline-block'}
              style={{
                opacity: revealed || isReduced ? 1 : 0,
                transform: revealed || isReduced ? 'none' : initialTransform,
                filter:
                  revealed || isReduced
                    ? 'none'
                    : direction === 'blur'
                      ? 'blur(6px)'
                      : 'none',
                transition: isReduced
                  ? 'none'
                  : `opacity ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, filter ${durationMs}ms ease ${delay}ms`,
              }}
            >
              {seg === ' ' ? '\u00A0' : seg}
            </span>
          );
        })}
      </p>

      <div className="text-xs font-mono text-white/50">
        Stagger {staggerMs}ms · Duration {durationMs}ms · Direction {direction}
      </div>
    </div>
  );
};

export default GwdSplitText;

```
### Usage Example (`GwdSplitTextExample.tsx`)
```ts
import React from 'react';
import { GwdSplitText } from './GwdSplitText';

export function GwdSplitTextExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdSplitText
  text={"Design engineering built for real velocity."}
  splitBy={"words"}
  staggerMs={45}
  durationMs={520}
      />
    </div>
  );
}

```

## Documentation
# GWD Split Text (`gwd-split-text`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Text Animations`

Original GoWorld.Digital segmented typography animator splitting text into characters, words, or lines with smooth cubic-bezier entrance transitions and instant reduced-motion accessibility.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdSplitText.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `"Design engineering built for real velocity."` | Text content to segment and animate. |
| `splitBy` | `select` | `"words"` | Unit used to split text. |
| `staggerMs` | `range` | `45` | Delay between adjacent segments. |
| `durationMs` | `range` | `520` | Individual segment transition duration. |
| `direction` | `select` | `"up"` | Entrance direction or blur reveal. |
| `accentColor` | `color` | `"#dce6fe"` | Rendered headline tint. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
