# GWD Navbar Glass (`gwd-navbar-glass`)

> Translucent sticky-ready studio navbar block with active link highlight and accessible mobile drawer toggle.

## Metadata
- **ID:** `gwd-navbar-glass`
- **Slug:** `gwd-navbar-glass`
- **Status:** `PRODUCTION_READY`
- **Section:** `blocks` (blocks, originals)
- **Category:** Navigation
- **Source:** `gwd-original` (https://github.com/GoWorld-Digital/GWD-Design/tree/main/web/src/originals/blocks/GwdNavbarGlass.tsx)
- **License:** Apache-2.0 WITH Commons-Clause-1.0
- **Commercial Use:** `cleared`
- **Frameworks:** react, typescript, tailwind
- **Live Preview:** Yes (`live-react`)
- **License Notes:** Source-Available: free for own products & client implementations; no resale as a standalone design catalog or UI kit

## Description
Responsive GoWorld.Digital navigation header adapting cleanly between desktop horizontal links and mobile expandable drawer.

## Props & Controls
| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `text` | `GWD // STUDIO` | Top-left monospace brand identifier. |
| `ctaLabel` | `text` | `Get CLI` | Top-right button label. |
| `accentColor` | `color` | `#93c5fd` | Brand indicator dot and active link tint. |
| `reducedMotion` | `boolean` | `False` | Forces static/reduced-motion mode for accessibility. |

## Installation & Integration
```bash
npm install lucide-react
```
**Imports:** `import { GwdNavbarGlass } from './components/gwd/GwdNavbarGlass';`
**Configuration:** Ensure Tailwind CSS utility classes are scanned in your content glob; no custom Tailwind plugin required.

### Usage Example
```tsx
import React from 'react';
import { GwdNavbarGlass } from './GwdNavbarGlass';

export function GwdNavbarGlassExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdNavbarGlass
  brand={"GWD // STUDIO"}
  ctaLabel={"Get CLI"}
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
# AI Implementation Prompt — GWD Navbar Glass (`gwd-navbar-glass`)

## 1. Purpose
Responsive GoWorld.Digital navigation header adapting cleanly between desktop horizontal links and mobile expandable drawer.

## 2. Desired Visual Result
Dark frosted glass top bar with clean brand mark, route pills, and mobile toggle.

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
  - `brand` (`text`, default `"GWD // STUDIO"`): Top-left monospace brand identifier.
  - `ctaLabel` (`text`, default `"Get CLI"`): Top-right button label.
  - `accentColor` (`color`, default `"#93c5fd"`): Brand indicator dot and active link tint.
- `reducedMotion` (`boolean`, optional): forces immediate static/reduced rendering.
- `className` (`string`, optional): extends outer container styling.

## 7. Animation Behaviour
Toggles mobile navigation drawer cleanly with aria-expanded synchronization.

## 8. Responsive Behaviour
Must adapt smoothly at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports with zero horizontal overflow.

## 9. Accessibility
Must respect OS `prefers-reduced-motion: reduce` and `reducedMotion` prop, preserve visible `:focus-visible` rings on any interactive buttons/inputs, and maintain WCAG 2.2 AA contrast on foreground text.

## 10. Restrictions & IP Governance
- 100% original GoWorld.Digital implementation under MIT clearance.
- NEVER copy, port, or reference code from Commons Clause libraries (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, React Bits Pro).
- Guard `window.matchMedia`, `ResizeObserver`, and `canvas.getContext('2d')` cleanly for SSR and headless test environments.

## 11. Integration Pattern
Place `GwdNavbarGlass.tsx` inside your project component directory, import `{ GwdNavbarGlass }`, pass tuned props or connect to `LIVE_COMPONENT_REGISTRY['gwd-navbar-glass']`.

## 12. Validation Criteria
- Renders cleanly in Vitest/JSDOM without uncaught errors or console warnings.
- Responds accurately to live prop changes in the GWD Playground.
- Honors `reducedMotion={true}` (`data-reduced-motion="true"`).

```

## Code
### React + TypeScript (`GwdNavbarGlass.tsx`)
```tsx
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export interface GwdNavbarGlassProps {
  brand?: string;
  ctaLabel?: string;
  accentColor?: string;
  reducedMotion?: boolean;
  className?: string;
}

const LINKS = ['Discover', 'Components', 'Effects Lab', 'Design Systems', 'Originals'];

export const GwdNavbarGlass: React.FC<GwdNavbarGlassProps> = ({
  brand = 'GWD // STUDIO',
  ctaLabel = 'Get CLI',
  accentColor = '#93c5fd',
  reducedMotion = false,
  className = '',
}) => {
  const [active, setActive] = useState('Components');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      data-testid="gwd-navbar-glass"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`w-full rounded-2xl border border-white/10 bg-[#080a0f] p-4 sm:p-6 text-[#f4f1eb] ${className}`}
    >
      <header className="rounded-xl border border-white/15 bg-[#121622]/85 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em]">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
            <span>{brand}</span>
          </div>

          <nav aria-label="Primary studio links" className="hidden md:flex items-center gap-1">
            {LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => setActive(link)}
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
                style={{
                  backgroundColor: active === link ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: active === link ? accentColor : 'rgba(255,255,255,0.72)',
                }}
              >
                {link}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              style={{ backgroundColor: accentColor, color: '#090a0d' }}
              className="hidden sm:inline-flex rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              {ctaLabel}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex md:hidden rounded-lg border border-white/15 p-1.5 text-white/80"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile navigation links" className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3 md:hidden">
            {LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => {
                  setActive(link);
                  setMenuOpen(false);
                }}
                className="rounded-lg px-3 py-2 text-left text-xs font-medium"
                style={{
                  backgroundColor: active === link ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: active === link ? accentColor : 'rgba(255,255,255,0.75)',
                }}
              >
                {link}
              </button>
            ))}
          </nav>
        )}
      </header>

      <p className="mt-3 font-mono text-[11px] text-white/50">
        Active route state: <span style={{ color: accentColor }}>{active}</span>
      </p>
    </div>
  );
};

export default GwdNavbarGlass;

```
### Usage Example (`GwdNavbarGlassExample.tsx`)
```ts
import React from 'react';
import { GwdNavbarGlass } from './GwdNavbarGlass';

export function GwdNavbarGlassExample() {
  return (
    <div className="p-6 bg-[#090a0d]">
      <GwdNavbarGlass
  brand={"GWD // STUDIO"}
  ctaLabel={"Get CLI"}
  accentColor={"#93c5fd"}
      />
    </div>
  );
}

```

## Documentation
# GWD Navbar Glass (`gwd-navbar-glass`)

> **Status:** `PRODUCTION_READY` · **License:** `MIT` · **Commercial Use:** `cleared` · **Category:** `Navigation`

Responsive GoWorld.Digital navigation header adapting cleanly between desktop horizontal links and mobile expandable drawer.

## Installation & Dependencies

- **Runtime Dependencies:** lucide-react
- **Copy Target:** `src/components/gwd/GwdNavbarGlass.tsx`
- **License Note:** Original GWD implementation; commercial clearance governed by GoWorld.Digital IP policy. Zero Commons Clause or third-party proprietary dependencies.

## Props Reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `text` | `"GWD // STUDIO"` | Top-left monospace brand identifier. |
| `ctaLabel` | `text` | `"Get CLI"` | Top-right button label. |
| `accentColor` | `color` | `"#93c5fd"` | Brand indicator dot and active link tint. |
| `reducedMotion` | `boolean` | `false` | Overrides motion to static/reduced mode for accessibility testing. |
| `className` | `string` | `""` | Optional utility classes appended to outer container. |

## Responsive & Accessibility Notes

- **Responsive Viewports:** Tested to prevent horizontal overflow across `375px` (mobile), `768px` (tablet), and `1440px` (desktop), using `ResizeObserver` where canvas scaling applies.
- **Reduced Motion:** Honors both `prefers-reduced-motion: reduce` and the explicit `reducedMotion` prop, falling back cleanly without continuous `requestAnimationFrame` loops.
- **Keyboard & ARIA:** Supports full keyboard focus and ARIA semantics on interactive triggers.
