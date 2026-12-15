# Page Type Blueprint — AI Chat (`page-type-ai-chat`)

> CC0 structural page-type blueprint aggregated from 1 design-prompts specs (5 common sections).

## Metadata
- **ID:** `page-type-ai-chat`
- **Slug:** `page-type-ai-chat`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks, ai-design)
- **Category:** UI Components
- **Source:** `design-prompts/page-types/ai-chat` (https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/page-types/ai-chat)
- **License:** CC0-1.0 / MIT
- **Commercial Use:** `cleared`
- **Frameworks:** html, css, tailwind, react
- **Live Preview:** No (`reference-media`)
- **License Notes:** CC0-1.0 prompt structure / MIT repository docs from pinned design-prompts@6c609069

## Description
Style-agnostic structural page-type specification for AI Chat, derived from pinned submodule sources/design-prompts/page-types/ai-chat/README.md (aggregated from 1 prompts). Pair with any GWD DesignSystemEntry to synthesize consistent sections and components.

## Installation & Integration
```bash
# Structural blueprint — pair sources/design-prompts/page-types/ai-chat/README.md with a GWD Design System
```
**Imports:** `// Source: sources/design-prompts/page-types/ai-chat/README.md`
**Configuration:** Bind tokens from catalog/design-systems/gwd-core-dark.json (or any DesignSystemEntry).

### Usage Example
```tsx
// Sections: Sidebar, Top bar, Message thread, Code block, Composer
```

### Requirements
- Combine with a cleared DesignSystemEntry and GWD craft rules

## AI Implementation Prompt
```text
Build a AI Chat interface combining a selected GWD DesignSystemEntry with this CC0 structural blueprint. Recommended sections: Sidebar, Top bar, Message thread, Code block, Composer. Common components: Frameless message thread (user card + frameless assistant), Model chip in the composer, Warm code block with filename + Copy header, Date-grouped chat history with active pill, Serif-numeral ordered list, Terracotta typing indicator. Enforce WCAG 2.2 AA contrast, keyboard operability, reduced-motion fallbacks, and responsive 375/768/1440px grids.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Page type — AI Chat

> Structure axis. Style-agnostic: pair with any [system](../../systems/) to render.
> Aggregated from 1 prompts in this repo.

## What this page type is

A reusable AI Chat generator. Bring a design system (colors, type, motion) and this
skill supplies the structure — sections, layout, and the components users expect.

## Common sections

- Sidebar  _(in 1 prompts)_
- Top bar  _(in 1 prompts)_
- Message thread  _(in 1 prompts)_
- Code block  _(in 1 prompts)_
- Composer  _(in 1 prompts)_

## Common components

- Frameless message thread (user card + frameless assistant)  _(in 1 prompts)_
- Model chip in the composer  _(in 1 prompts)_
- Warm code block with filename + Copy header  _(in 1 prompts)_
- Date-grouped chat history with active pill  _(in 1 prompts)_
- Serif-numeral ordered list  _(in 1 prompts)_
- Terracotta typing indicator  _(in 1 prompts)_

## Example — render in a chosen style

```text
Build a AI Chat using the "<system-id>" design system
(see systems/<system-id>/DESIGN.md). Include the common sections above.
```

## Reference prompts (best-designed first)

- [Warm Terracotta AI Chat Interface](../../prompts/warm-terracotta-ai-chat-interface/) · design 5/10 · 0 runs
