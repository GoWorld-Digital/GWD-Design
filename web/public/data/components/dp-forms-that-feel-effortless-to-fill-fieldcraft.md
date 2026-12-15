# Forms that feel effortless to fill — Fieldcraft (`dp-forms-that-feel-effortless-to-fill-fieldcraft`)

> A stacked, multi-section account-settings form on a white card: top-aligned labels, helper text, a 6-column responsive grid, custom checkboxes and radios, and one disciplined emerald accent…

## Metadata
- **ID:** `dp-forms-that-feel-effortless-to-fill-fieldcraft`
- **Slug:** `forms-that-feel-effortless-to-fill-fieldcraft`
- **Status:** `REFERENCE`
- **Section:** `components` (components, blocks)
- **Category:** Forms
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/forms-that-feel-effortless-to-fill-fieldcraft/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A stacked, multi-section account-settings form on a white card: top-aligned labels, helper text, a 6-column responsive grid, custom checkboxes and radios, and one disciplined emerald accent for focus and the primary action.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/forms-that-feel-effortless-to-fill-fieldcraft/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/forms-that-feel-effortless-to-fill-fieldcraft/DESIGN.md`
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
{"summary": "A stacked, multi-section account-settings form on a single white card: top-aligned semibold labels, helper text under the fields that need it, a 6-column responsive grid for name/address rows, custom checkboxes and radios, and a single emerald accent reserved for focus rings, the primary button, and selected states. Wrapped in a marketing-style landing page (sticky nav, gradient hero, anatomy cards, dark prompt-CTA section, footer) that frames the form as a reusable pattern.", "style": {"description": "Calm, editorial SaaS aesthetic on a white canvas with a slate-900 ink palette and one disciplined emerald accent (#10b981). Inter typeface, generous whitespace, soft rounded corners, faint dotted grain texture, and large blurred emerald glow blobs behind the hero and dark CTA.", "prompt": "Use a light, calm SaaS visual style. Background white (#ffffff); body text and headings in slate (#0f172a text-slate-900, secondary text #64748b text-slate-500, muted #94a3b8 text-slate-400). Single accent color emerald #10b981 (hover #059669, focus ring rgba(16,185,129,0.12), darker text #047857/#065f46). Borders #e2e8f0 (slate-200) and inputs #cbd5e1 (slate-300); field fill #f8fafc / slate-50. Typeface Inter (weights 400/500/600/700/800), system-ui fallback, antialiased, -webkit-font-smoothing. Headings extrabold with tight tracking and 1.05 line-height; eyebrow labels uppercase, bold, letter-spacing 0.18em, emerald-600. Rounded corners: lg (8px) on inputs/buttons, xl (12px) on icon tiles, 2xl (16px) on the form card and anatomy cards. Soft elevation: shadow-sm on chips/buttons, shadow-xl with a 5% slate tint on the form card, colored shadow-emerald-500/25 under primary buttons. Add a faint dotted grain (radial-gradient rgba(15,23,42,0.035) 1px dots on a 22px grid) and large blurred emerald glow blobs (bg-emerald-200/40, blur-3xl) behind hero and the dark CTA. Keep emerald rare: only focus, primary action, and selected states."}, "layout_and_structure": {"description": "Single-column, centered max-w-6xl page. Sticky translucent nav, gradient hero with centered headline, a slate-50 showcase band holding the form on a max-w-3xl white card, a 3-up anatomy grid on white, a dark emerald-glow prompt CTA with a code block, then a footer. The form itself is divided into stacked sections separated by hairline dividers, each section using a vertical stack or a 6-column responsive grid that collapses to one column on mobile.", "prompts": [{"part": "Sticky nav", "prompt": "Sticky top nav, full width, white at 85% opacity with backdrop-blur and a bottom border (slate-200/80). Inside a max-w-6xl row (px-6 py-4): left = emerald square-pen logo tile (h-8 w-8, rounded-lg, bg-emerald-500, white lucide:square-pen icon) plus extrabold 'Fieldcraft' wordmark; center = hidden-on-mobile links 'Showcase / Anatomy / Prompt' in slate-500 medium that darken on hover; right = a text 'Sign in' link and a slate-900 pill button 'Use this prompt' with a lucide:arrow-right icon."}, {"part": "Hero", "prompt": "Centered hero (max-w-2xl, py-20 to py-28) over a gradient from emerald-50/60 to white, with dotted grain and two blurred emerald blobs. Top: a rounded-full white pill badge with an emerald dot and 'FORM DESIGN PATTERN' in emerald-700. Then an extrabold 5xl/6xl two-line headline 'Forms that feel effortless to fill', a slate-500 lg subhead, and a button row: primary emerald 'See the form' (lucide:arrow-down) + secondary white outline 'Read the anatomy' (lucide:layout-list). Below, a centered row of three slate-400 trust items each prefixed with an emerald lucide:check: 'Accessible labels', 'Responsive grid', 'WCAG-ready focus'."}, {"part": "Showcase form card", "prompt": "Showcase band on slate-50/70 with faint grain. Centered eyebrow 'THE COMPONENT' (emerald-600), an 'Account settings form' h2, and a subhead. The form sits on a max-w-3xl white card: rounded-2xl, border slate-200, shadow-xl, with sections separated by divide-y divide-slate-100. Section padding px-6 py-8 (sm:px-10 sm:py-10). Each section opens with a bold base-size title and a slate-500 description line."}, {"part": "Profile section", "prompt": "First form section 'Profile' (helper: 'This information is displayed publicly...'). Fields, vertically stacked with space-y-6: (1) Username input with a left prefix 'fieldcraft.app/' inside a single bordered group; (2) 'About' textarea, 4 rows, with helper text 'Write a few sentences about yourself. Markdown is supported.'; (3) 'Photo' row = a 12x12 emerald-100 avatar circle with a person glyph plus a white outline 'Change' button; (4) 'Cover photo' dashed-border dropzone (border-2 border-dashed, rounded-xl) with a lucide:image-up icon, 'Upload a file or drag and drop' (the 'Upload a file' part emerald-600), and 'PNG, JPG, GIF up to 10MB'."}, {"part": "Personal information section", "prompt": "Second section 'Personal information' (helper: 'Use a permanent address...') laid out on a 6-column grid (grid-cols-1 sm:grid-cols-6, gap-x-5

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Forms that feel effortless to fill — Fieldcraft

- **Source:** `sergiomonteiro-atlas/design-prompts` (`forms-that-feel-effortless-to-fill-fieldcraft`, pinned `6c609069`)
- **Category:** Forms & Contact (mapped: `Forms`)
- **Industry:** SaaS
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A stacked, multi-section account-settings form on a white card: top-aligned labels, helper text, a 6-column responsive grid, custom checkboxes and radios, and one disciplined emerald accent for focus and the primary action.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#10b981`, `#ffffff`, `#0f172a`, `#64748b`, `#94a3b8`, `#059669`, `#047857`, `#065f46`, `#e2e8f0`, `#cbd5e1`
- **Fonts:** None extracted (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Forms that feel effortless to fill — Fieldcraft

> Category: Forms & Contact  ·  Industry: SaaS
> Auto-scaffolded from prompt [`forms-that-feel-effortless-to-fill-fieldcraft`](../../prompts/forms-that-feel-effortless-to-fill-fieldcraft/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Calm, editorial SaaS aesthetic on a white canvas with a slate-900 ink palette and one disciplined emerald accent (#10b981). Inter typeface, generous whitespace, soft rounded corners, faint dotted grain texture, and large blurred emerald glow blobs behind the hero and dark CTA.

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#10b981`
- `#ffffff`
- `#0f172a`
- `#64748b`
- `#94a3b8`
- `#059669`
- `#047857`
- `#065f46`
- `#e2e8f0`
- `#cbd5e1`
- `#f8fafc`

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Use a light, calm SaaS visual style. Background white (#ffffff); body text and headings in slate (#0f172a text-slate-900, secondary text #64748b text-slate-500, muted #94a3b8 text-slate-400). Single accent color emerald #10b981 (hover #059669, focus ring rgba(16,185,129,0.12), darker text #047857/#065f46). Borders #e2e8f0 (slate-200) and inputs #cbd5e1 (slate-300); field fill #f8fafc / slate-50. Typeface Inter (weights 400/500/600/700/800), system-ui fallback, antialiased, -webkit-font-smoothing. Headings extrabold with tight tracking and 1.05 line-height; eyebrow labels uppercase, bold, letter-spacing 0.18em, emerald-600. Rounded corners: lg (8px) on inputs/buttons, xl (12px) on icon tiles, 2xl (16px) on the form card and anatomy cards. Soft elevation: shadow-sm on chips/buttons, shadow-xl with a 5% slate tint on the form card, colored shadow-emerald-500/25 under primary buttons. Add a  …

## 5. Layout

Single-column, centered max-w-6xl page. Sticky translucent nav, gradient hero with centered headline, a slate-50 showcase band holding the form on a max-w-3xl white card, a 3-up anatomy grid on white, a dark emerald-glow prompt CTA with a code block, then a footer. The
