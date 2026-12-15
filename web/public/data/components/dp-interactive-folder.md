# Interactive Folder (`dp-interactive-folder`)

> An interactive, premium folder component with a playful opening animation and drifting paper elements. Features smooth CSS transitions and mouse-tracking interactions.

## Metadata
- **ID:** `dp-interactive-folder`
- **Slug:** `interactive-folder`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** UI Components
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/interactive-folder/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
An interactive, premium folder component with a playful opening animation and drifting paper elements. Features smooth CSS transitions and mouse-tracking interactions.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/interactive-folder/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/interactive-folder/DESIGN.md`
**Configuration:** Verify or replace any commercial font names with open OFL fonts; replace reference preview media with GWD-rendered captures.

### Usage Example
```tsx
// Feed aiPrompt into a GWD coding agent paired with an approved DesignSystemEntry.
```

### Requirements
- Implement independently in clean-room code
- Do not redistribute upstream preview.* media in commercial packs

## AI Implementation Prompt
```text
You are given a task to integrate an existing React component in the codebase

~~~/README.md
# InteractiveFolder

A premium, interactive folder component with a playful opening animation and "drifting" paper elements that respond to mouse movement.

## Dependencies
- `react`: ^18.2.0
- `framer-motion`: ^11.0.8
- `lucide-react`: ^0.344.0
- `clsx`: ^2.1.0
- `tailwind-merge`: ^2.2.1

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `color` | `string` | `"#5227FF"` | The main brand color for the folder flap. |
| `size` | `number` | `1` | Scale factor for the component. |
| `label` | `string` | `undefined` | Optional text label displayed on the folder when closed. |
| `items` | `React.ReactNode[]` | `[]` | Array of elements (icons, text, etc.) to show as papers inside. |
| `className` | `string` | `""` | Additional CSS classes for the wrapper. |

## Usage Example

```tsx
import { InteractiveFolder } from '@/sd-components/1f6b23dd-a749-47ba-ba67-0451c5edd13a';
import { FileText, Image, Code } from 'lucide-react';

export default function MyGallery() {
  return (
    <InteractiveFolder 
      size={1.5}
      color="#5227FF"
      label="DOCUMENTS"
      items={[
        <FileText className="w-6 h-6 text-slate-400" />,
        <Image className="w-6 h-6 text-slate-400" />,
        <Code className="w-6 h-6 text-slate-400" />
      ]}
    />
  );
}
```
~~~

~~~/src/App.tsx
import React from 'react';
import { InteractiveFolder } from './Component';
import { FileText, Image as ImageIcon, Music, Code, Mail } from 'lucide-react';

export default function App() {
  return (
    <div className="w-full min-h-screen bg-[#F9F9F9] flex flex-col items-center justify-center p-20 gap-24">
      {/* Centered Showcase Section */}
      <div className="relative group">
        <div className="absolute -inset-20 bg-gradient-to-tr from-primary/5 via-transparent to-primary/5 rounded-full blur-3xl opacity-50" />
        <InteractiveFolder 
          size={2} 
          color="#5227FF" 
          label="RESOURCES"
          items={[
            <FileText key="1" className="w-6 h-6 text-slate-400" />,
            <ImageIcon key="2" className="w-6 h-6 text-slate-400" />,
            <Code key="3" className="w-6 h-6 text-slate-400" />
          ]}
        />
      </div>

      {/* Variation Section */}
      <div className="flex flex-wrap items-center justify-center gap-20">
        <div className="flex flex-col items-center gap-4">
          <InteractiveFolder 
            size={1} 
            color="#FF3366" 
            label="ARTSETS"
            items={[
              <ImageIcon key="1" className="w-5 h-5 text-pink-400" />,
              <ImageIcon key="2" className="w-5 h-5 text-pink-300" />
            ]}
          />
        </div>

        <div className="flex flex-col items-center gap-4">
          <InteractiveFolder 
            size={1} 
            color="#00D1FF" 
            label="TUNES"
            items={[
              <Music key="1" className="w-5 h-5 text-cyan-400" />
            ]}
          />
        </div>

        <div className="flex flex-col items-center gap-4">
          <InteractiveFolder 
            size={1} 
            color="#1A1A1B" 
            label="MAILS"
            items={[
              <Mail key="1" className="w-5 h-5 text-slate-500" />
            ]}
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-8 text-center">
        <h1 className="text-xl font-medium text-foreground tracking-tight">Interactive Folder</h1>
        <p className="text-muted-foreground text-sm mt-1">Click to reveal and hover to drift</p>
      </div>
    </div>
  );
}
~~~

~~~/package.json
{
  "name": "interactive-folder",
  "description": "A playful interactive folder component with drift animation",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.344.0",
    "framer-motion": "^11.0.8",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.1"
  }
}
~~~

~~~/src/Component.tsx
/**
 * InteractiveFolder Component
 * A premium, interactive folder UI element that opens on click
 * to reveal contents with a "drifting" animation effect.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface FolderProps {
  /** Main color of the folder */
  color?: string;
  /** Scale factor for the folder */
  size?: number;
  /** Array of React elements to display as "papers" inside the folder */
  items?: React.ReactNode[];
  /** Optional CSS class for the wrapper */
  className?: string;
  /** Title or label to display on the folder */
  label?: string;
}

const darkenColor = (hex: string, percent: number): string => {
  let color = hex.startsWith('#') ? hex.slice(1) : hex;
  if (color.length === 3) {
    color = color.split('').map(c => c + c).join('');
  }
  const num = parseInt(color, 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Interactive Folder

- **Source:** `sergiomonteiro-atlas/design-prompts` (`interactive-folder`, pinned `6c609069`)
- **Category:** Components (mapped: `UI Components`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
An interactive, premium folder component with a playful opening animation and drifting paper elements. Features smooth CSS transitions and mouse-tracking interactions.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#5227FF`, `#F9F9F9`, `#FF3366`, `#00D1FF`, `#1A1A1B`, `#ffffff`
- **Fonts:** `DOCUMENTS`, `RESOURCES`, `ARTSETS`, `TUNES`, `MAILS` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Interactive Folder

> Category: Components  ·  Industry: General
> Auto-scaffolded from prompt [`interactive-folder`](../../prompts/interactive-folder/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

An interactive, premium folder component with a playful opening animation and drifting paper elements. Features smooth CSS transitions and mouse-tracking interactions.

Source: ReactBits

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#5227FF`
- `#F9F9F9`
- `#FF3366`
- `#00D1FF`
- `#1A1A1B`
- `#ffffff`

## 3. Typography

- `DOCUMENTS`
- `RESOURCES`
- `ARTSETS`
- `TUNES`
- `MAILS`
- `A playful interactive folder component with drift animation`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- - `framer-motion`: ^11
- <p className="text-muted-foreground text-sm mt-1">Click to reveal and hover to drift</p>
- "framer-motion": "^11
- import { motion, AnimatePresence } from 'framer-motion';
- className="relative w-[110px] h-[85px] transition-all duration-500 rounded-tr-[12px] rounded-br-[12px] rounded-bl-[12px]"

## 8. Voice & Brand

An interactive, premium folder component with a playful opening animation and drifting paper elements. Features smooth CSS transitions and mouse-tracking interactions.

Source: ReactBits

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
