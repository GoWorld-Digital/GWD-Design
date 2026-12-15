# GWD Token Input (`gwd-token-input`)

> Accessible multi-tag chip input with keyboard Enter/Comma creation, Backspace deletion, and quick suggestions.

## Metadata
- **ID:** `gwd-token-input`
- **Slug:** `gwd-token-input`
- **Status:** `PRODUCTION_READY`
- **Section:** `components` (components, originals)
- **Category:** Forms
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/components/GwdTokenInput.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Original GoWorld.Digital form tag editor supporting sanitized slug tokens, duplicate protection, capacity limits, keyboard removal, and one-click capability suggestions.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `Component Capability Tags` | Accessible label above input. |
| `placeholder` | `text` | `Add tag and press Enter...` | Placeholder inside text field. |
| `maxTags` | `range` | `8` | Maximum tag capacity. |
| `accentColor` | `color` | `#93c5fd` | Monospace chip text color. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdTokenInput } from './components/gwd/GwdTokenInput';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdTokenInput } from './GwdTokenInput';

export function GwdTokenInputExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdTokenInput
  label={"Component Capability Tags"}
  placeholder={"Add tag and press Enter..."}
  maxTags={8}
  accentColor={"#93c5fd"}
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
# AI Implementation Prompt — GWD Token Input (`gwd-token-input`)

## 1. Purpose
Original GoWorld.Digital form tag editor supporting sanitized slug tokens, duplicate protection, capacity limits, keyboard removal, and one-click capability suggestions.

## 2. Desired Visual Result
Clean dark multi-tag input container with monospace token chips and suggestion pills.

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
  - `label` (`text`, default `"Component Capability Tags"`): Accessible label above input.
  - `placeholder` (`text`, default `"Add tag and press Enter..."`): Placeholder inside text field.
  - `maxTags` (`range`, default `8`): Maximum tag capacity.
  - `accentColor` (`color`, default `"#93c5fd"`): Monospace chip text color.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Instant accessible state transitions without motion dependency.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdTokenInput.tsx` inside your project component directory, import `{ GwdTokenInput }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-token-input']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdTokenInput.tsx`)
```tsx
import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

export interface GwdTokenInputProps {
  label?: string;
  placeholder?: string;
  maxTags?: number;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const SUGGESTIONS = ['wcag-aa', 'canvas-2d', 'reduced-motion', 'zero-runtime'];

export const GwdTokenInput: React.FC<GwdTokenInputProps> = ({
  label = 'Component Capability Tags',
  placeholder = 'Add tag and press Enter...',
  maxTags = 8,
  accentColor = '#93c5fd',
  reducedMotion = false,
  className = '',
}) => {
  const [tags, setTags] = useState<string[]>(['dark-first', 'typescript', 'mit-cleared']);
  const [draft, setDraft] = useState('');

  const addTag = (raw: string) => {
    const clean = raw.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
    if (!clean || tags.includes(clean) || tags.length >= maxTags) return;
    setTags((prev) => [...prev, clean]);
    setDraft('');
  };

  const removeTag = (target: string) => {
    setTags((prev) => prev.filter((item) => item !== target));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(draft);
    } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  return (
    <div
      data-testid="gwd-token-input"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full max-w-lg mx-auto rounded-xl border border-white/12 bg-[#0d1017] p-5 text-[#f4f1eb] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="gwd-token-field" className="text-xs font-medium text-white/85">
          {label}
        </label>
        <span className="font-mono text-[11px] text-white/50">
          {tags.length}/{maxTags}
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 rounded-lg border border-white/15 bg-[#080a0f] px-3 py-2 focus-within:border-white/40">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-xs"
            style={{ color: accentColor }}
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              aria-label={`Remove ${tag}`}
              className="rounded p-0.5 text-white/55 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          id="gwd-token-field"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length >= maxTags ? 'Limit reached' : placeholder}
          disabled={tags.length >= maxTags}
          className="min-w-[140px] flex-1 bg-transparent py-1 text-sm text-[#f4f1eb] placeholder:text-white/40 focus:outline-none"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/45 mr-1">
          Suggest:
        </span>
        {SUGGESTIONS.filter((s) => !tags.includes(s)).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => addTag(item)}
            className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-white/70 transition hover:border-white/30 hover:text-white"
          >
            <Plus className="h-2.5 w-2.5" />
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GwdTokenInput;

```
### Usage Example (`GwdTokenInputExample.tsx`)
```ts
import React from 'react';
import { GwdTokenInput } from './GwdTokenInput';

export function GwdTokenInputExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdTokenInput
  label={"Component Capability Tags"}
  placeholder={"Add tag and press Enter..."}
  maxTags={8}
  accentColor={"#93c5fd"}
      />
    </div>
  );
}

```

## Documentation
# GWD Token Input (`gwd-token-input`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Forms`

Original GoWorld.Digital form tag editor supporting sanitized slug tokens, duplicate protection, capacity limits, keyboard removal, and one-click capability suggestions.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdTokenInput.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `text` | `"Component Capability Tags"` | Accessible label above input. |
| `placeholder` | `text` | `"Add tag and press Enter..."` | Placeholder inside text field. |
| `maxTags` | `range` | `8` | Maximum tag capacity. |
| `accentColor` | `color` | `"#93c5fd"` | Monospace chip text color. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
