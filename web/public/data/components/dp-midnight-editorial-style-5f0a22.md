# Midnight Editorial Style (`dp-midnight-editorial-style-5f0a22`)

> A premium, ultra-modern dark aesthetic featuring deep black backgrounds (#050505), massive 'Satoshi' typography for impact, and striking coral (#FF6B50) accents. Designed for high-end…

## Metadata
- **ID:** `dp-midnight-editorial-style-5f0a22`
- **Slug:** `midnight-editorial-style-5f0a22`
- **Status:** `REFERENCE`
- **Section:** `design-systems` (design-systems, components)
- **Category:** Layouts
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/midnight-editorial-style-5f0a22/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A premium, ultra-modern dark aesthetic featuring deep black backgrounds (#050505), massive 'Satoshi' typography for impact, and striking coral (#FF6B50) accents. Designed for high-end agencies and portfolios that prioritize storytelling and visual drama.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/midnight-editorial-style-5f0a22/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/midnight-editorial-style-5f0a22/DESIGN.md`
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
This is a reference implementation of Midnight Editorial Style

~~~html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Acme | AI Product Designer</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        @font-face {
            font-family: 'Satoshi';
            src: url('https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/uploads/4aed2f49-a476-436f-bae8-f31aa18f46fa/1767920861040-60c1c779/Satoshi-Variable.woff2') format('woff2');
            font-weight: 300 900;
            font-display: swap;
            font-style: normal;
        }

        :root {
            --font-satoshi: 'Satoshi', 'Inter', sans-serif;
            --color-bg: #050505;
            --color-accent: #FF6B50;
        }

        body {
            font-family: var(--font-satoshi);
            background-color: var(--color-bg);
            color: #ebebeb;
            scroll-behavior: smooth;
        }

        .selection-coral::selection {
            background-color: var(--color-accent);
            color: white;
        }

        .glass-nav {
            background: rgba(17, 17, 17, 0.8);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .hero-text {
            font-size: 13vw;
            line-height: 0.9;
            letter-spacing: -0.05em;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }

        .animate-float {
            animation: float 4s ease-in-out infinite;
        }

        /* Scroll reveal simulation via intersection observer is typical but here we use utility classes for layout */
    </style>
</head>
<body>
    <div class="min-h-screen bg-[#050505] selection-coral overflow-x-hidden">
        
        <!-- Top Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-[100] px-6 py-6 flex items-center justify-between text-sm font-medium tracking-tight">
            <div class="flex items-center gap-10">
                <a href="/" id="nav-logo" class="flex items-center group">
                    <div class="w-8 h-8 bg-white rounded flex items-center justify-center text-black font-extrabold text-xl transition-transform group-hover:rotate-12">S.</div>
                </a>
                
                <div class="hidden lg:flex items-center gap-8 text-[#888888]">
                    <a href="#" id="nav-home-link" class="hover:text-white transition-colors">Home</a>
                    <a href="#" id="nav-about-link" class="hover:text-white transition-colors">About</a>
                    <a href="#" id="nav-work-link" class="hover:text-white transition-colors">Our Work</a>
                    <a href="#" id="nav-contact-link" class="hover:text-white transition-colors">Contact</a>
                </div>
            </div>

            <div class="flex items-center gap-8">
                <a href="#" id="nav-journal-link" class="hidden md:block text-[#888888] hover:text-white transition-colors">Our journal</a>
                <a href="#" id="nav-cta-btn" class="px-5 py-2.5 bg-[#1a1a1a] hover:bg-white hover:text-black border border-[#333333] rounded-lg transition-all duration-300">
                    Get started
                </a>
            </div>
        </nav>

        <!-- Floating Bottom Navigation -->
        <div class="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] hidden md:flex items-center gap-2 p-2 glass-nav rounded-2xl shadow-2xl">
            <div class="flex items-center gap-1 pr-4 border-r border-[#333333]">
                <button class="p-3 hover:bg-[#222222] rounded-xl transition-all group relative" title="Dashboard">
                    <iconify-icon icon="lucide:layout-grid" class="text-xl text-white"></iconify-icon>
                </button>
                <button class="p-3 hover:bg-[#222222] rounded-xl transition-all group relative" title="Global">
                    <iconify-icon icon="lucide:globe" class="text-xl text-white"></iconify-icon>
                </button>
                <button class="p-3 hover:bg-[#222222] rounded-xl transition-all group relative" title="Mobile">
                    <iconify-icon icon="lucide:smartphone" class="text-xl text-white"></iconify-icon>
                </button>
                <button class="p-3 hover:bg-[#222222] rounded-xl transition-all group relative" title="Services">
                    <iconify-icon icon="lucide:package" class="text-xl text-white"></iconify-icon>
                </button>
                <button class="p-3 hover:bg-[#222222] rounded-xl transition-all group relative" title="Announcements">

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Midnight Editorial Style

- **Source:** `sergiomonteiro-atlas/design-prompts` (`midnight-editorial-style-5f0a22`, pinned `6c609069`)
- **Category:** Design Systems & Styles (mapped: `Layouts`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A premium, ultra-modern dark aesthetic featuring deep black backgrounds (#050505), massive 'Satoshi' typography for impact, and striking coral (#FF6B50) accents. Designed for high-end agencies and portfolios that prioritize storytelling and visual drama.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#050505`, `#FF6B50`, `#ebebeb`, `#888888`, `#1a1a1a`, `#333333`, `#222222`, `#E55A40`, `#666666`, `#111111`
- **Fonts:** `Satoshi`, `Inter`, `Dashboard`, `Global`, `Mobile`, `Services` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Midnight Editorial Style

> Category: Design Systems & Styles  ·  Industry: General
> Auto-scaffolded from prompt [`midnight-editorial-style-5f0a22`](../../prompts/midnight-editorial-style-5f0a22/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

A premium, ultra-modern dark aesthetic featuring deep black backgrounds (#050505), massive 'Satoshi' typography for impact, and striking coral (#FF6B50) accents. Designed for high-end agencies and portfolios that prioritize storytelling and visual drama.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#050505`
- `#FF6B50`
- `#ebebeb`
- `#888888`
- `#1a1a1a`
- `#333333`
- `#222222`
- `#E55A40`
- `#666666`
- `#111111`
- `#161616`
- `#444444`
- `#4F46E5`
- `#7C3AED`
- `#e5e5e5`
- `#f5f5f5`

## 3. Typography

- `Satoshi`
- `Inter`
- `Dashboard`
- `Global`
- `Mobile`
- `Services`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- animation: float 4s ease-in-out infinite;
- <div class="w-8 h-8 bg-white rounded flex items-center justify-center text-black font-extrabold text-xl transition-transform group-hover:rotate-12">S
- <a href="#" id="nav-home-link" class="hover:text-white transition-colors">Home</a>
- <a href="#" id="nav-about-link" class="hover:text-white transition-colors">About</a>
- <a href="#" id="nav-work-link" class="hover:text-white transition-colors">Our Work</a>

## 8. Voice & Brand

A premium, ultra-modern dark aesthetic featuring deep black backgrounds (#050505), massive 'Satoshi' typography for impact, and striking coral (#FF6B50) accents. Designed for high-end agencies and portfolios that prioritize storytelling and visual drama.

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
