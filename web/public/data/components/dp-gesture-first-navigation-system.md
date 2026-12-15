# Gesture First Navigation System (`dp-gesture-first-navigation-system`)

> A content-first navigation system that minimizes visible chrome and relies primarily on swipe gestures to move between major sections, creating an immersive and fluid experience.

## Metadata
- **ID:** `dp-gesture-first-navigation-system`
- **Slug:** `gesture-first-navigation-system`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/gesture-first-navigation-system/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A content-first navigation system that minimizes visible chrome and relies primarily on swipe gestures to move between major sections, creating an immersive and fluid experience.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/gesture-first-navigation-system/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/gesture-first-navigation-system/DESIGN.md`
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
Here is a reference implementation:

~~~html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Gesture Navigation System</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"></script>
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Manrope', sans-serif;
            overscroll-behavior: none;
            background-color: #f3f4f6;
        }
        /* Hide scrollbars for clean look */
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        /* Physics-based transitions */
        .snap-transition {
            transition: transform 0.5s cubic-bezier(0.19, 1, 0.22, 1);
        }

        /* Animation for gesture hints */
        @keyframes hint-bounce-x {
            0%, 100% { transform: translateX(0); opacity: 0; }
            20% { opacity: 0.6; }
            50% { transform: translateX(-12px); opacity: 0; }
        }
        @keyframes hint-bounce-y {
            0%, 100% { transform: translateY(0); opacity: 0; }
            20% { opacity: 0.6; }
            50% { transform: translateY(12px); opacity: 0; }
        }
        .hint-x { animation: hint-bounce-x 2.5s ease-in-out infinite; }
        .hint-y { animation: hint-bounce-y 2.5s ease-in-out infinite 1s; }

        /* Glass morphism */
        .glass {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
        }
    </style>
</head>
<body>
    <!-- Main App Container -->
    <!-- touch-action: pan-y allows vertical scroll on children but we capture horizontal -->
    <div id="app" class="w-full h-screen bg-white overflow-hidden relative text-gray-900 shadow-2xl mx-auto" style="touch-action: none; max-width: 100%;">
        
        <!-- TOP ACTION LAYER (Hidden initially) -->
        <div id="action-layer" class="absolute inset-0 bg-gray-900 z-50 transform -translate-y-full text-white pt-14 pb-[34px] px-6 flex flex-col justify-between shadow-2xl" style="will-change: transform;">
            <div class="opacity-0 transition-opacity duration-500 delay-100" id="action-content">
                <div class="flex items-center justify-between mb-12">
                    <h2 class="text-3xl font-light tracking-tight">Quick Actions</h2>
                    <button id="close-actions" class="w-12 h-12 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 active:scale-95 transition-all">
                        <iconify-icon icon="lucide:x" class="text-2xl"></iconify-icon>
                    </button>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <button class="h-32 bg-white/5 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-white/10 active:scale-95 transition-all group">
                        <iconify-icon icon="lucide:filter" class="text-3xl text-gray-400 group-hover:text-white transition-colors"></iconify-icon>
                        <span class="font-medium text-sm text-gray-300">Filter Feed</span>
                    </button>
                    <button class="h-32 bg-white/5 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-white/10 active:scale-95 transition-all group">
                        <iconify-icon icon="lucide:search" class="text-3xl text-gray-400 group-hover:text-white transition-colors"></iconify-icon>
                        <span class="font-medium text-sm text-gray-300">Search</span>
                    </button>
                    <button class="h-32 bg-white/5 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-white/10 active:scale-95 transition-all group">
                        <iconify-icon icon="lucide:bell" class="text-3xl text-gray-400 group-hover:text-white transition-colors"></iconify-icon>
                        <span class="font-medium text-sm text-gray-300">Notifications</span>
                    </button>
                    <button class="h-32 bg-white/5 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-white/10 active:scale-95 transition-all group">
                        <iconify-icon icon="lucide:settings-2" class="text-3xl text-gray-400 group-hover:text-white transition-colors"></iconify-icon>
                        <span class="font-medium text-sm text-gray-300">Preferences</span>
                    </button>
                </div>
            </div>
            
            <div class="flex flex-col items-center gap-2 pb-8 opacity-50">
                <iconify-icon icon="lucide:chevron-up" class="text-2

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Gesture First Navigation System

- **Source:** `sergiomonteiro-atlas/design-prompts` (`gesture-first-navigation-system`, pinned `6c609069`)
- **Category:** Mobile Apps (mapped: `Layouts`)
- **Industry:** General
- **Author:** Shirley Lou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A content-first navigation system that minimizes visible chrome and relies primarily on swipe gestures to move between major sections, creating an immersive and fluid experience.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#f3f4f6`
- **Fonts:** `Manrope` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Gesture First Navigation System

> Category: Mobile Apps  ·  Industry: General
> Auto-scaffolded from prompt [`gesture-first-navigation-system`](../../prompts/gesture-first-navigation-system/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A content-first navigation system that minimizes visible chrome and relies primarily on swipe gestures to move between major sections, creating an immersive and fluid experience.

Best Suitable For
Media apps, reading apps, gallery-style products, experimental consumer experiences.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#f3f4f6`

## 3. Typography

- `Manrope`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
- snap-transition {
- transition: transform 0
- 5s ease-in-out infinite; }
- 5s ease-in-out infinite 1s; }

## 8. Voice & Brand

A content-first navigation system that minimizes visible chrome and relies primarily on swipe gestures to move between major sections, creating an immersive and fluid experience.

Best Suitable For
Media apps, reading apps, gallery-style products, experimental consumer experiences.

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
