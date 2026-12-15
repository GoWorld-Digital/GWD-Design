# GWD Typewriter Stream (`gwd-typewriter-stream`)

> Multi-phrase AI console streaming typewriter with configurable cursor style, cadence, and looping.

## Metadata
- **ID:** `gwd-typewriter-stream`
- **Slug:** `gwd-typewriter-stream`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Text Animations
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdTypewriterStream.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital terminal-inspired multi-phrase streaming text component supporting pipe-delimited phrases, customizable cursor shapes, and instant full-text rendering under reducedMotion.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production` | Pipe-separated sequence of phrases. |
| `charDelayMs` | `range` | `36` | Typing cadence in milliseconds. |
| `pauseMs` | `range` | `1200` | Dwell time before advancing to next phrase. |
| `cursorStyle` | `select` | `bar` | Caret shape. |
| `loop` | `boolean` | `True` | Loops continuously through all phrases. |
| `accentColor` | `color` | `#93c5fd` | Foreground stream ink color. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdTypewriterStream } from './components/gwd/GwdTypewriterStream';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdTypewriterStream } from './GwdTypewriterStream';

export function GwdTypewriterStreamExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdTypewriterStream
  text={"Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production"}
  charDelayMs={36}
  pauseMs={1200}
  cursorStyle={"bar"}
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
# AI Implementation Prompt — GWD Typewriter Stream (`gwd-typewriter-stream`)

## 1. Purpose
Original GoWorld.Digital terminal-inspired multi-phrase streaming text component supporting pipe-delimited phrases, customizable cursor shapes, and instant full-text rendering under reducedMotion.

## 2. Desired Visual Result
Clean CLI command strip streaming sequential engineering status phrases.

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
  - `text` (`text`, default `"Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production"`): Pipe-separated sequence of phrases.
  - `charDelayMs` (`range`, default `36`): Typing cadence in milliseconds.
  - `pauseMs` (`range`, default `1200`): Dwell time before advancing to next phrase.
  - `cursorStyle` (`select`, default `"bar"`): Caret shape.
  - `loop` (`boolean`, default `true`): Loops continuously through all phrases.
  - `accentColor` (`color`, default `"#93c5fd"`): Foreground stream ink color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Timed character indexing with configurable inter-phrase dwell pause and pulsing caret.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdTypewriterStream.tsx` inside your project component directory, import `{ GwdTypewriterStream }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-typewriter-stream']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdTypewriterStream.tsx`)
```tsx
import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

export type CursorStyle = 'bar' | 'block' | 'underscore';

export interface GwdTypewriterStreamProps {
  text?: string;
  charDelayMs?: number;
  pauseMs?: number;
  cursorStyle?: CursorStyle;
  loop?: boolean;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const GwdTypewriterStream: React.FC<GwdTypewriterStreamProps> = ({
  text = 'Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production',
  charDelayMs = 36,
  pauseMs = 1200,
  cursorStyle = 'bar',
  loop = true,
  accentColor = '#93c5fd',
  reducedMotion,
  className = '',
}) => {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const phrases = React.useMemo(
    () =>
      text
        .split('|')
        .map((part) => part.trim())
        .filter(Boolean),
    [text],
  );
  const safePhrases = phrases.length > 0 ? phrases : ['Ready for production'];

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);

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
    setPhraseIdx(0);
    setCharCount(0);
  }, [text]);

  useEffect(() => {
    const active = safePhrases[phraseIdx % safePhrases.length];
    if (isReduced) {
      setCharCount(active.length);
      return;
    }

    if (charCount < active.length) {
      const id = window.setTimeout(
        () => setCharCount((c) => c + 1),
        Math.max(10, Math.min(140, Number(charDelayMs) || 36)),
      );
      return () => window.clearTimeout(id);
    }

    if (!loop && phraseIdx >= safePhrases.length - 1) {
      return;
    }

    const pauseId = window.setTimeout(() => {
      setCharCount(0);
      setPhraseIdx((idx) => (idx + 1) % safePhrases.length);
    }, Math.max(400, Number(pauseMs) || 1200));

    return () => window.clearTimeout(pauseId);
  }, [charCount, phraseIdx, safePhrases, charDelayMs, pauseMs, loop, isReduced]);

  const activePhrase = safePhrases[phraseIdx % safePhrases.length];
  const visible = isReduced ? activePhrase : activePhrase.slice(0, charCount);

  const cursorChar = cursorStyle === 'block' ? '█' : cursorStyle === 'underscore' ? '_' : '|';

  return (
    <div
      data-testid="gwd-typewriter-stream"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`flex w-full flex-col justify-between gap-5 rounded-xl border border-white/10 bg-[#0c0e13] p-6 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
          <Terminal className="h-3.5 w-3.5" style={{ color: accentColor }} />
          GWD // TYPEWRITER STREAM
        </span>
        <span className="font-mono text-[11px] text-white/45">
          {phraseIdx + 1}/{safePhrases.length}
        </span>
      </div>

      <div className="min-h-[3.5rem] rounded-lg border border-white/10 bg-black/50 px-4 py-3 font-mono text-base sm:text-lg">
        <span className="text-white/40 mr-2">$</span>
        <span style={{ color: accentColor }}>{visible}</span>
        <span
          aria-hidden="true"
          className={isReduced ? 'opacity-60 ml-0.5' : 'ml-0.5 animate-pulse'}
          style={{ color: accentColor }}
        >
          {cursorChar}
        </span>
      </div>

      <div className="text-xs font-mono text-white/50">
        Separate segments with <code className="text-white/80">|</code> · Delay {charDelayMs}ms
      </div>
    </div>
  );
};

export default GwdTypewriterStream;

```
### Usage Example (`GwdTypewriterStreamExample.tsx`)
```ts
import React from 'react';
import { GwdTypewriterStream } from './GwdTypewriterStream';

export function GwdTypewriterStreamExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdTypewriterStream
  text={"Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production"}
  charDelayMs={36}
  pauseMs={1200}
  cursorStyle={"bar"}
      />
    </div>
  );
}

```

## Documentation
# GWD Typewriter Stream (`gwd-typewriter-stream`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Text Animations`

Original GoWorld.Digital terminal-inspired multi-phrase streaming text component supporting pipe-delimited phrases, customizable cursor shapes, and instant full-text rendering under reducedMotion.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdTypewriterStream.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `text` | `"Synthesizing design tokens | Validating WCAG 2.2 AA | Ready for production"` | Pipe-separated sequence of phrases. |
| `charDelayMs` | `range` | `36` | Typing cadence in milliseconds. |
| `pauseMs` | `range` | `1200` | Dwell time before advancing to next phrase. |
| `cursorStyle` | `select` | `"bar"` | Caret shape. |
| `loop` | `boolean` | `true` | Loops continuously through all phrases. |
| `accentColor` | `color` | `"#93c5fd"` | Foreground stream ink color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Decorative/canvas surface keeps focus unobtrusive while supporting optional pointer inspection.
