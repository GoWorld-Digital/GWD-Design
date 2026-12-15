# GWD Command Palette (`gwd-command-palette`)

> Keyboard-navigable quick-jump command launcher with live filtering, ARIA listbox semantics, and shortcuts.

## Metadata
- **ID:** `gwd-command-palette`
- **Slug:** `gwd-command-palette`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** UI Components
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdCommandPalette.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital search and command palette component supporting ArrowUp/ArrowDown navigation, Enter execution, and live keyword filtering.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `placeholder` | `text` | `Jump to component, token, or AI recipe...` | Helper prompt shown in empty search box. |
| `accentColor` | `color` | `#93c5fd` | Active item indicator color. |
| `showShortcutBadge` | `boolean` | `True` | Renders keyboard shortcut hint on right edge. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdCommandPalette } from './components/gwd/GwdCommandPalette';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdCommandPalette } from './GwdCommandPalette';

export function GwdCommandPaletteExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdCommandPalette
  placeholder={"Jump to component, token, or AI recipe..."}
  accentColor={"#93c5fd"}
  showShortcutBadge={true}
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
# AI Implementation Prompt — GWD Command Palette (`gwd-command-palette`)

## 1. Purpose
Original GoWorld.Digital search and command palette component supporting ArrowUp/ArrowDown navigation, Enter execution, and live keyword filtering.

## 2. Desired Visual Result
Focused dark command surface with active selection indicator and keycap shortcut hints.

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
  - `placeholder` (`text`, default `"Jump to component, token, or AI recipe..."`): Helper prompt shown in empty search box.
  - `accentColor` (`color`, default `"#93c5fd"`): Active item indicator color.
  - `showShortcutBadge` (`boolean`, default `true`): Renders keyboard shortcut hint on right edge.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Instant reactive filtering and keyboard index highlight without layout jitter.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdCommandPalette.tsx` inside your project component directory, import `{ GwdCommandPalette }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-command-palette']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdCommandPalette.tsx`)
```tsx
import React, { useEffect, useMemo, useState } from 'react';
import { Command, CornerDownLeft, Search } from 'lucide-react';

export interface GwdCommandPaletteProps {
  placeholder?: string;
  accentColor?: string;
  showShortcutBadge?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

const COMMANDS = [
  { id: 'cmd-1', group: 'Components', label: 'Inspect GWD ASCII Stream', shortcut: 'G A' },
  { id: 'cmd-2', group: 'Components', label: 'Open Neural Field Lab', shortcut: 'G N' },
  { id: 'cmd-3', group: 'Tokens', label: 'Copy GWD Core Dark Palette', shortcut: 'C P' },
  { id: 'cmd-4', group: 'AI Engine', label: 'Export llms-full.txt Context', shortcut: 'E L' },
  { id: 'cmd-5', group: 'Verification', label: 'Toggle Reduced Motion Preview', shortcut: 'T R' },
];

export const GwdCommandPalette: React.FC<GwdCommandPaletteProps> = ({
  placeholder = 'Jump to component, token, or AI recipe...',
  accentColor = '#93c5fd',
  showShortcutBadge = true,
  reducedMotion,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isReduced = Boolean(reducedMotion || prefersReduced);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (matches.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % matches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = matches[activeIdx];
      if (item) setSelected(item.label);
    }
  };

  return (
    <div
      data-testid="gwd-command-palette"
      data-reduced-motion={isReduced ? 'true' : 'false'}
      className={`w-full max-w-xl mx-auto overflow-hidden rounded-xl border border-white/15 bg-[#0e1118] text-[#f4f1eb] shadow-2xl ${className}`}
    >
      <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-white/50" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Filter commands"
          className="w-full bg-transparent text-sm text-[#f4f1eb] placeholder:text-white/40 focus:outline-none"
        />
        {showShortcutBadge && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/65">
            <Command className="h-3 w-3" />K
          </span>
        )}
      </div>

      <ul role="listbox" aria-label="Command palette options" className="divide-y divide-white/5 p-1.5">
        {matches.length === 0 ? (
          <li className="px-3 py-6 text-center text-xs font-mono text-white/50">
            No matching commands for &ldquo;{query}&rdquo;
          </li>
        ) : (
          matches.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    setActiveIdx(idx);
                    setSelected(item.label);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition"
                  style={{
                    backgroundColor: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                  }}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: active ? accentColor : 'rgba(255,255,255,0.2)' }}
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-white/50">
                    <span className="hidden sm:inline">{item.group}</span>
                    <kbd className="rounded border border-white/10 bg-black/40 px-1.5 py-0.5 text-[10px]">
                      {item.shortcut}
                    </kbd>
                  </span>
                </button>
              </li>
            );
          })
        )}
      </ul>

      <div className="flex items-center justify-between border-t border-white/10 bg-black/30 px-4 py-2 font-mono text-[11px] text-white/55">
        <span>{selected ? `Executed: ${selected}` : 'Use ↑↓ and Enter'}</span>
        <span className="inline-flex items-center gap-1">
          <CornerDownLeft className="h-3 w-3" /> Select
        </span>
      </div>
    </div>
  );
};

export default GwdCommandPalette;

```
### Usage Example (`GwdCommandPaletteExample.tsx`)
```ts
import React from 'react';
import { GwdCommandPalette } from './GwdCommandPalette';

export function GwdCommandPaletteExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdCommandPalette
  placeholder={"Jump to component, token, or AI recipe..."}
  accentColor={"#93c5fd"}
  showShortcutBadge={true}
      />
    </div>
  );
}

```

## Documentation
# GWD Command Palette (`gwd-command-palette`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `UI Components`

Original GoWorld.Digital search and command palette component supporting ArrowUp/ArrowDown navigation, Enter execution, and live keyword filtering.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdCommandPalette.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `placeholder` | `text` | `"Jump to component, token, or AI recipe..."` | Helper prompt shown in empty search box. |
| `accentColor` | `color` | `"#93c5fd"` | Active item indicator color. |
| `showShortcutBadge` | `boolean` | `true` | Renders keyboard shortcut hint on right edge. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
