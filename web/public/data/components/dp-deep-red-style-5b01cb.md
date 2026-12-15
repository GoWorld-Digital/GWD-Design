# Deep Red Style (`dp-deep-red-style-5b01cb`)

> A deep red/orange atmospheric gradients, elegant serif typography, and complex scroll-triggered animations, with floating parallax cards and a dot-grid background.

## Metadata
- **ID:** `dp-deep-red-style-5b01cb`
- **Slug:** `deep-red-style-5b01cb`
- **Status:** `REFERENCE`
- **Section:** `design-systems` (design-systems, components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/deep-red-style-5b01cb/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A deep red/orange atmospheric gradients, elegant serif typography, and complex scroll-triggered animations, with floating parallax cards and a dot-grid background.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/deep-red-style-5b01cb/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/deep-red-style-5b01cb/DESIGN.md`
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
You are given a task to integrate the below html page into the current page.

~~~html

<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Acme | The Design Agent</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg: #050505;
            --accent: #FF4500;
            --card: #111111;
        }

        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg);
            color: white;
            margin: 0;
            overflow-x: hidden;
        }

        .font-serif {
            font-family: 'Playfair Display', serif;
        }

        /* Reveal Animation Styles */
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }

        /* Custom Floating Animations */
        @keyframes float-hand-left {
            0%, 100% { transform: translateY(0) rotate(0); }
            50% { transform: translateY(-20px) rotate(2deg); }
        }

        @keyframes float-hand-right {
            0%, 100% { transform: translateY(0) rotate(0); }
            50% { transform: translateY(20px) rotate(-2deg); }
        }

        .animate-float-left {
            animation: float-hand-left 12s ease-in-out infinite;
        }

        .animate-float-right {
            animation: float-hand-right 14s ease-in-out infinite;
        }

        /* Noise Texture Overlay */
        .noise-overlay {
            position: fixed;
            inset: 0;
            z-index: 50;
            pointer-events: none;
            opacity: 0.05;
            mix-blend-mode: overlay;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E");
        }

        /* Parallax Container Effect */
        .parallax-card-up {
            transform: translateY(var(--scroll-offset-up, 0px));
        }

        .parallax-card-down {
            transform: translateY(var(--scroll-offset-down, 0px));
        }
    </style>
</head>
<body>
    <div class="min-h-screen bg-[#050505] selection:bg-[#FF4500] selection:text-white">
        <!-- Global Noise Overlay -->
        <div class="noise-overlay"></div>

        <!-- Navigation -->
        <nav id="main-nav" class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-8">
            <div class="container mx-auto px-6 flex items-center justify-between">
                <a href="#" id="nav-logo-link" class="text-2xl font-bold tracking-tighter font-serif">
                    Acme.
                </a>
                
                <div class="hidden md:flex items-center space-x-8">
                    <a href="#expertise" id="nav-expertise-link" class="text-sm text-gray-400 hover:text-white transition-colors duration-300">Expertise</a>
                    <a href="#works" id="nav-works-link" class="text-sm text-gray-400 hover:text-white transition-colors duration-300">Selected Works</a>
                    <a href="#perspectives" id="nav-perspectives-link" class="text-sm text-gray-400 hover:text-white transition-colors duration-300">Perspectives</a>
                </div>

                <a href="#contact" id="nav-cta-link" class="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium bg-white text-black hover:scale-105 hover:bg-gray-100 transition-all duration-300">
                    Start Project
                </a>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20 bg-[#050505]">
            <!-- Background Atmosphere -->
            <div class="absolute inset-0 z-0 pointer-events-none select-none">
                <div class="absolute top-0 left-0 w-full h-full opacity-60 mix-blend-screen">
                    <img src="https://placehold.co/1536x1024" alt="Atmosphere" class="w-full h-full object-cover object-center opacity-80">
                </div>
                <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505] z-10"></div>
            </div>

            <!-- Floating S

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Deep Red Style

- **Source:** `sergiomonteiro-atlas/design-prompts` (`deep-red-style-5b01cb`, pinned `6c609069`)
- **Category:** Design Systems & Styles (mapped: `Layouts`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A deep red/orange atmospheric gradients, elegant serif typography, and complex scroll-triggered animations, with floating parallax cards and a dot-grid background.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#050505`, `#FF4500`, `#111111`, `#ffe0e0`, `#111`, `#333`
- **Fonts:** `Inter`, `Playfair Display`, `Atmosphere`, `Hand Reaching`, `Hand Receiving` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Deep Red Style

> Category: Design Systems & Styles  ·  Industry: General
> Auto-scaffolded from prompt [`deep-red-style-5b01cb`](../../prompts/deep-red-style-5b01cb/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A deep red/orange atmospheric gradients, elegant serif typography, and complex scroll-triggered animations, with floating parallax cards and a dot-grid background.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#050505`
- `#FF4500`
- `#111111`
- `#ffe0e0`
- `#111`
- `#333`

## 3. Typography

- `Inter`
- `Playfair Display`
- `Atmosphere`
- `Hand Reaching`
- `Hand Receiving`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- transition: all 0
- animation: float-hand-left 12s ease-in-out infinite;
- animation: float-hand-right 14s ease-in-out infinite;
- <nav id="main-nav" class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-8">
- <a href="#expertise" id="nav-expertise-link" class="text-sm text-gray-400 hover:text-white transition-colors duration-300">Expertise</a>

## 8. Voice & Brand

A deep red/orange atmospheric gradients, elegant serif typography, and complex scroll-triggered animations, with floating parallax cards and a dot-grid background.

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
