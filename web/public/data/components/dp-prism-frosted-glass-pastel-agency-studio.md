# Prism — Frosted-Glass Pastel Agency Studio (`dp-prism-frosted-glass-pastel-agency-studio`)

> A light, frosted-glass pastel agency studio homepage on a soft mesh-gradient canvas (off-white #fbfcff washed with peach #ffd8c2, sky #cfe3ff, and mint #d3f5e3 radial blooms): a floating…

## Metadata
- **ID:** `dp-prism-frosted-glass-pastel-agency-studio`
- **Slug:** `prism-frosted-glass-pastel-agency-studio`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Product showcases
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/prism-frosted-glass-pastel-agency-studio/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A light, frosted-glass pastel agency studio homepage on a soft mesh-gradient canvas (off-white #fbfcff washed with peach #ffd8c2, sky #cfe3ff, and mint #d3f5e3 radial blooms): a floating pill-shaped glass sticky nav, a centered black-on-pastel hero (huge Inter-black headline, glass pill badges, a dark pill CTA + a glass 'See the work' pill) over fanned, overlapping translucent glass UI cards, a faded trust logo strip, a frosted bento work grid with one dark stat card (+240%), a big glass services panel with a dark featured 'Most loved' card, a three-up testimonial row with a dark feature quote, a frosted closing CTA, and a clean glass-divided footer. Award-winning soft-pastel glassmorphism with near-black #15161b ink.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/prism-frosted-glass-pastel-agency-studio/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/prism-frosted-glass-pastel-agency-studio/DESIGN.md`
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
{"summary": "A light, airy agency studio homepage built on soft-pastel glassmorphism: a #fbfcff mesh-gradient canvas blooming with peach #ffd8c2, sky #cfe3ff and mint #d3f5e3 radial clouds, layered with frosted-glass surfaces (translucent white sheets, backdrop-blur, 1px white borders, soft colored shadows, faint grain). A floating pill-shaped glass sticky nav sits above a centered hero (three glass pill badges, a huge near-black Inter-black headline 'Websites that make brands look inevitable', a slate lead, a dark pill CTA + a glass secondary pill) staged over a band of three fanned, overlapping translucent UI mock cards (mint -6deg, sky +6deg, and an upright frosted browser card on top). Below: a faded trust logo strip; a frosted bento WORK grid (a 4x2 feature, a dark +240% stat tile, and tinted small/wide cards); a large glass-deep SERVICES panel with three cards (one dark 'Most loved'); a three-up testimonial row with a dark feature quote; a frosted closing CONTACT CTA; and a glass-divided footer. The signature is the contrast of soft pastel frosted glass against a single near-black #15161b ink accent on CTAs and one card per section, all in tight Inter black type.", "style": {"description": "Soft, premium, light-mode glassmorphism. The page floats on a #fbfcff canvas washed by four overlapping pastel radial glows (peach #ffd8c2, sky #cfe3ff, mint #d3f5e3) so the background is always softly colored, never flat white. On top sit translucent frosted-glass surfaces: a lighter .glass (rgba(255,255,255,0.55) + blur(22px) saturate(140%)) for the nav, pills and bento tiles, and a heavier .glass-deep (rgba(255,255,255,0.42) + blur(28px) saturate(150%)) for the big hero cards and services/CTA panels, each ringed by a bright 1px white border. Depth is soft and colored: shadow-soft and shadow-float use blue-violet-tinted, heavily-feathered drop shadows (rgba(60,70,110,..) / rgba(50,60,105,..)), and a faint dotted .grain overlay (mix-blend overlay, opacity .18) gives the glass a frosted, photographic texture. The single high-contrast accent is near-black ink #15161b: it fills the primary pill CTAs, the logo square, and exactly one dark card per section (the +240% stat tile, the 'Most loved' service card, the feature testimonial). Pastel tints (peach/sky/mint) appear only as gentle gradient washes on glass cards, traffic-light dots, status dots, avatars, mini-chart bars and icon chips. Everything is heavily rounded (rounded-full pills + rounded-[26-40px] cards) and the type is tight Inter black, which keeps the whole thing premium, friendly and engineered rather than toy-like.", "prompt": "Light, premium glassmorphism agency site on a soft pastel mesh-gradient canvas. Load Tailwind via CDN and register exact custom colors in tailwind.config theme.extend.colors: ink '#15161b', slate2 '#5c606e', peach '#ffd8c2', sky '#cfe3ff', mint '#d3f5e3'; fontFamily.sans = ['Inter','system-ui','sans-serif']; letterSpacing.tightest '-0.045em'. Body is class 'mesh font-sans text-ink antialiased overflow-x-hidden'. The .mesh background = background-color:#fbfcff with four layered radial-gradients of the pastel tints: radial-gradient(58% 52% at 12% 8%, rgba(255,216,194,0.9) 0%, transparent 60%), radial-gradient(55% 50% at 88% 14%, rgba(207,227,255,0.95) 0%, transparent 62%), radial-gradient(60% 55% at 78% 72%, rgba(211,245,227,0.9) 0%, transparent 60%), radial-gradient(48% 44% at 30% 88%, rgba(255,216,194,0.55) 0%, transparent 60%). A .mesh-band variant (mint-left / sky-right / peach-bottom radials) tints the large panels. The signature surface is frosted glass: .glass = background rgba(255,255,255,0.55) + backdrop-filter blur(22px) saturate(140%) + 1px border rgba(255,255,255,0.75); .glass-deep = rgba(255,255,255,0.42) + blur(28px) saturate(150%) + 1px border rgba(255,255,255,0.7). Depth is soft and colored, never harsh: .shadow-soft = 0 24px 60px -28px rgba(60,70,110,0.35), 0 4px 16px -8px rgba(60,70,110,0.12); .shadow-float = 0 40px 90px -36px rgba(50,60,105,0.45). The one solid control is .btn-dark = background #15161b + box-shadow 0 10px 26px -10px rgba(21,22,27,0.5) with white text. A faint .grain overlay (::after radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px) background-size 4px 4px, opacity .18, mix-blend overlay) sits on glass cards. ::selection is background #ffd8c2 / color #15161b. html { scroll-behavior:smooth }. Icons are Iconify Phosphor (ph:) fill glyphs; accent icon tints are peach-orange #e88a5a/#d9743f, sky-blue #4f8cd6/#3f72c4, mint-green #3fae7a. Everything rounded heavily (rounded-full nav/pills/buttons, rounded-[26px]/[28px]/[36px]/[40px] cards/panels).", "prompt_typography": "Inter only (Google Fonts, weights 400;500;600;700;800;900) as font-sans with system-ui fallback, antialiased + optimizeLegibility. Display headings are Inter black (font-black, 800-900) with tracking-tightest (-0.045em) and tight leading: hero H1 text-[52px] -> sm:text-[68px] -> md:text-[88px] leading-[0.96]; section H2s text-[

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Prism — Frosted-Glass Pastel Agency Studio

- **Source:** `sergiomonteiro-atlas/design-prompts` (`prism-frosted-glass-pastel-agency-studio`, pinned `6c609069`)
- **Category:** Portfolios (mapped: `Product showcases`)
- **Industry:** Agency & Studio
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A light, frosted-glass pastel agency studio homepage on a soft mesh-gradient canvas (off-white #fbfcff washed with peach #ffd8c2, sky #cfe3ff, and mint #d3f5e3 radial blooms): a floating pill-shaped glass sticky nav, a centered black-on-pastel hero (huge Inter-black headline, glass pill badges, a dark pill CTA + a glass 'See the work' pill) over fanned, overlapping translucent glass UI cards, a faded trust logo strip, a frosted bento work grid with one dark stat card (+240%), a big glass services panel with a dark featured 'Most loved' card, a three-up testimonial row with a dark feature quote, a frosted closing CTA, and a clean glass-divided footer. Award-winning soft-pastel glassmorphism with near-black #15161b ink.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#fbfcff`, `#ffd8c2`, `#cfe3ff`, `#d3f5e3`, `#15161b`, `#5c606e`, `#e88a5a`, `#d9743f`, `#4f8cd6`, `#3f72c4`
- **Fonts:** `Most loved`, `Inter`, `See the work` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Prism — Frosted-Glass Pastel Agency Studio

> Category: Portfolios  ·  Industry: Agency & Studio
> Auto-scaffolded from prompt [`prism-frosted-glass-pastel-agency-studio`](../../prompts/prism-frosted-glass-pastel-agency-studio/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Soft, premium, light-mode glassmorphism. The page floats on a #fbfcff canvas washed by four overlapping pastel radial glows (peach #ffd8c2, sky #cfe3ff, mint #d3f5e3) so the background is always softly colored, never flat white. On top sit translucent frosted-glass surfaces: a lighter .glass (rgba(255,255,255,0.55) + blur(22px) saturate(140%)) for the nav, pills and bento tiles, and a heavier .glass-deep (rgba(255,255,255,0.42) + blur(28px) saturate(150%)) for the big hero cards and services/CTA panels, each ringed by a bright 1px white border. Depth is soft and colored: shadow-soft and shadow-float use blue-violet-tinted, heavily-feathered drop shadows (rgba(60,70,110,..) / rgba(50,60,105,..)), and a faint dotted .grain overlay (mix-blend overlay, opacity .18) gives the glass a frosted, photographic texture. The single high-contrast accent is near-black ink #15161b: it fills the primary pill CTAs, the logo square, and exactly one dark card per section (the +240% stat tile, the 'Most loved' service card, the feature testimonial). Pastel tints (peach/sky/mint) appear only as gentle gradient washes on glass cards, traffic-light dots, status dots, avatars, mini-chart bars and icon chips. Everything is heavily rounded (rounded-full pills + rounded-[26-40px] cards) and the type is tight Inter black, which keeps the whole thing premium, friendly and engineered rather than toy-like.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#fbfcff`
- `#ffd8c2`
- `#cfe3ff`
- `#d3f5e3`
- `#15161b`
- `#5c606e`
- `#e88a5a`
- `#d9743f`
- `#4f8cd6`
- `#3f72c4`
- `#3fae7a`

## 3. Typography

- `Most loved`
- `Inter`
- `See the work`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Light, premium glassmorphism agency site on a soft pastel mesh-gradient
