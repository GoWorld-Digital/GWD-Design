# Electric-Blue Studio Pricing (`dp-electric-blue-studio-pricing-188a8f`)

> A frameless, near-black dev-tool SaaS pricing page with one electric-blue accent, oversized outlined-type headline, and a single-plan card (monthly/annual toggle + optional power-up…

## Metadata
- **ID:** `dp-electric-blue-studio-pricing-188a8f`
- **Slug:** `electric-blue-studio-pricing-188a8f`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Pricing
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/electric-blue-studio-pricing-188a8f/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A frameless, near-black dev-tool SaaS pricing page with one electric-blue accent, oversized outlined-type headline, and a single-plan card (monthly/annual toggle + optional power-up add-ons) instead of a tier wall.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/electric-blue-studio-pricing-188a8f/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/electric-blue-studio-pricing-188a8f/DESIGN.md`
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
{"summary": "A single-screen, frameless responsive pricing page for a dev-tool / prompt-library SaaS, built around a radical 'one plan, no tiers' message. An electric-blue accent pops against a near-black ink background; an oversized statement headline (half solid white, half hairline-outlined ghost type) anchors the top, and the pricing itself is a two-column grid: a large primary plan card with a monthly/annual toggle on the left and a stacked, slightly-rotated accent panel + optional power-up add-on toggles on the right. A clean two-column FAQ accordion and a mono-typeset footer close the page.", "style": {"description": "Electric, high-contrast dark dev-tool aesthetic: near-black ink canvas, one saturated electric-blue accent used surgically for CTAs, glows, knobs and checkmarks, and a typographic system that pairs a tight geometric grotesk for display with an all-caps tracked monospace for labels/metadata. Subtle dotted grain texture and a blue glow shadow give it a 'terminal meets premium product' feel.", "prompt": "Dark, electric, terminal-grade SaaS aesthetic. Palette: background ink #08090c (near-black), panel #0e1016, card surfaces #13161f, hairline borders/dividers #21242f (very low-contrast lines). Single accent: electric blue elec #2563ff (CTAs, knobs, focus glow), bright variant elecbright #4d7bff (hover, checkmarks, small accents), deep variant elecdeep #163fb0 (filled accent panel), and an icy tint ice #bcd1ff for soft highlights. Text is white at graded opacities: headlines pure white, body white/55, muted labels white/40-45, micro-print white/30-35. Typography: 'Space Grotesk' (weights 400-700) for all display and UI copy, set very tight (letter-spacing -0.04em, line-height ~0.9 on the giant headline); 'JetBrains Mono' (400-700) for ALL small labels, eyebrows, price-billing notes, nav items, footer links, and badges, always uppercase with wide tracking (0.1em-0.28em). Signature 'outline-type' treatment: transparent fill with a ~1.6px stroke in #4a5168 for the second line of big headlines (ghost/outlined word). Effects: a reusable 'elec-glow' = box-shadow 0 0 0 1px rgba(37,99,255,0.4), 0 24px 80px -28px rgba(37,99,255,0.65) on the accent button/card/logo; a faint dotted 'grain' = radial-gradient dots rgba(255,255,255,0.045) at 5px spacing over hero/accent panel; rounded-[26px] large radii on cards, rounded-full pills for buttons/nav/toggles; electric blue ::selection. Antialiased, smooth scroll. Overall mood: confident, premium, engineered, not playful."}, "layout_and_structure": {"description": "Frameless, single-column responsive web page (max content width 1280px, padded 20-32px) that flows top to bottom: sticky translucent nav, a centered hero headline + sub, a two-column pricing grid (primary plan card | accent panel + add-on power-ups) that collapses to one column on mobile, a fine-print tax note with an FAQ jump pill, a social-proof strip, a two-column FAQ accordion, and a footer. The pricing card grid is the visual + functional centerpiece. Cards reflow from the 2-column (1fr + fixed 360px) desktop layout down to a single stacked column on small screens; the feature checklist inside the card goes 2-col to 1-col.", "prompts": [{"part": "Sticky nav", "prompt": "Sticky top nav (z-50) with translucent ink background (bg-ink/85) + backdrop-blur and a hairline bottom border (#21242f), 68px tall, inner max-width 1280px. Left: brand lockup = an 8x8 rounded-lg electric-blue tile with elec-glow holding a white lightning icon, beside the wordmark 'PROMPTYARD' in bold tight grotesk (~17px). Center (hidden on mobile): mono uppercase nav links (~12px, tracking 0.14em, white/55) as rounded-full hover pills \u2014 'LIBRARY' with a small elecbright count badge (842), 'PRICING', 'FAQ', 'SHOWCASE'. Right: a ghost mono 'SIGN IN' link and a primary rounded-full electric-blue 'START FREE' button with elec-glow and an up-right arrow icon."}, {"part": "Hero / statement headline", "prompt": "Centered hero on a grain-textured section, generous vertical padding (pt-16 to 24, pb-20 to 28). Eyebrow row: mono 'PRICING' in elecbright, a short 10px hairline rule, then mono 'ONE PLAN. NO TIERS.' in white/45 \u2014 all uppercase, wide tracking. Massive two-line statement headline in tight grotesk (clamp(2.9rem,9.2vw,8.2rem), line-height 0.9): line 1 'Unlock the whole' in solid white, line 2 'prompt library' in the outline/ghost stroke style (transparent fill, #4a5168 stroke). Below, a centered max-w-xl subhead in white/55 (~15-16px) selling the value: '842 production-grade design prompts. One membership. Pour an idea in, ship a UI out, on the infinite canvas.'"}, {"part": "Pricing layout (the centerpiece)", "prompt": "Two-column responsive grid, max-w-[940px] centered, items-start, gap-6: lg:grid-cols-[minmax(0,1fr)_360px], collapsing to one column on mobile. LEFT = the primary plan card: rounded-[26px], bg #13161f, hairline border, elec-glow, with a thin electric gradient hairline along its top edge (transparent->e

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Electric-Blue Studio Pricing

- **Source:** `sergiomonteiro-atlas/design-prompts` (`electric-blue-studio-pricing-188a8f`, pinned `6c609069`)
- **Category:** Pricing Pages (mapped: `Pricing`)
- **Industry:** Dev Tools
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A frameless, near-black dev-tool SaaS pricing page with one electric-blue accent, oversized outlined-type headline, and a single-plan card (monthly/annual toggle + optional power-up add-ons) instead of a tier wall.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#08090c`, `#0e1016`, `#13161f`, `#21242f`, `#2563ff`, `#4d7bff`, `#163fb0`, `#bcd1ff`, `#4a5168`
- **Fonts:** `Space Grotesk`, `JetBrains Mono` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Electric-Blue Studio Pricing

> Category: Pricing Pages  ·  Industry: Dev Tools
> Auto-scaffolded from prompt [`electric-blue-studio-pricing-188a8f`](../../prompts/electric-blue-studio-pricing-188a8f/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Electric, high-contrast dark dev-tool aesthetic: near-black ink canvas, one saturated electric-blue accent used surgically for CTAs, glows, knobs and checkmarks, and a typographic system that pairs a tight geometric grotesk for display with an all-caps tracked monospace for labels/metadata. Subtle dotted grain texture and a blue glow shadow give it a 'terminal meets premium product' feel.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#08090c`
- `#0e1016`
- `#13161f`
- `#21242f`
- `#2563ff`
- `#4d7bff`
- `#163fb0`
- `#bcd1ff`
- `#4a5168`

## 3. Typography

- `Space Grotesk`
- `JetBrains Mono`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Dark, electric, terminal-grade SaaS aesthetic. Palette: background ink #08090c (near-black), panel #0e1016, card surfaces #13161f, hairline borders/dividers #21242f (very low-contrast lines). Single accent: electric blue elec #2563ff (CTAs, knobs, focus glow), bright variant elecbright #4d7bff (hover, checkmarks, small accents), deep variant elecdeep #163fb0 (filled accent panel), and an icy tint ice #bcd1ff for soft highlights. Text is white at graded opacities: headlines pure white, body white/55, muted labels white/40-45, micro-print white/30-35. Typography: 'Space Grotesk' (weights 400-700) for all display and UI copy, set very tight (letter-spacing -0.04em, line-height ~0.9 on the giant headline); 'JetBrains Mono' (400-700) for ALL small labels, eyebrows, price-billing notes, nav items, footer links, and badges, always uppercase with wide tracking (0.1em-0.28em). Signature 'outline- …

## 5. Layout

Frameless, single-column responsive web page (max content width 1280px, padded 20-32px) that flows top to bottom: sticky translucent nav, a centered hero headline + sub, a two-column pricing grid (primary plan card |
