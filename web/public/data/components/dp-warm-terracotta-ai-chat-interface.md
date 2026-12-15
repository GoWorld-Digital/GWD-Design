# Warm Terracotta AI Chat Interface (`dp-warm-terracotta-ai-chat-interface`)

> A warm, editorial AI chat interface (chatbot UI) that ditches the default dark-purple AI look for a cream-paper canvas, near-black ink, and a single terracotta accent. A collapsible left…

## Metadata
- **ID:** `dp-warm-terracotta-ai-chat-interface`
- **Slug:** `warm-terracotta-ai-chat-interface`
- **Status:** `REFERENCE`
- **Section:** `components` (components)
- **Category:** UI Components
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/warm-terracotta-ai-chat-interface/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
A warm, editorial AI chat interface (chatbot UI) that ditches the default dark-purple AI look for a cream-paper canvas, near-black ink, and a single terracotta accent. A collapsible left sidebar holds a terracotta "New conversation" button, a search field, and date-grouped chat history (Today / Yesterday) with an active-item pill and a user account row. The main column is a single scroll container: a sticky glass top bar with the conversation title in an editorial serif, a centered max-width message thread, and a sticky bottom composer. User turns are right-aligned soft-terracotta cards; assistant turns are left-aligned, frameless, with a serif-italic "Terra" name, editorial paragraphs, a serif-numeral ordered list, a dark warm code block with a filename + Copy header, a check-icon bullet list, and a hover action row. The composer is a rounded card with an auto-grow textarea, an attach button, a model chip ("Terra 1.5 · Editorial"), a "return to send" hint, and a round terracotta send button. Fraunces serif display + Inter body + JetBrains Mono code, warm cream + ink + terracotta only, frameless and responsive (the sidebar collapses to a hamburger on mobile). Reusable for any AI assistant, chatbot, LLM playground, or conversational product.

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/warm-terracotta-ai-chat-interface/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/warm-terracotta-ai-chat-interface/DESIGN.md`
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
{
  "summary": "A warm, editorial AI chat interface for an AI assistant / chatbot named 'Terra'. Two columns. LEFT: a 264px sidebar on a paper background (hidden below md, collapses to a hamburger toggle) with a terracotta feather brand mark + serif 'Terra' wordmark, a full-width terracotta 'New conversation' button (with a ⌘N hint), a search field, a scrollable chat history grouped by date (Today / Yesterday) where the active conversation is a soft-terracotta pill with a terracotta chat icon, and a bottom account row (ink initial avatar + name + plan + a gear). RIGHT: a single scroll container holding (1) a sticky top bar (glass) with the current conversation title in an editorial serif on the left and history / share / more icons on the right over a hairline, (2) a centered max-width (~760px) message thread that opens with a small 'TODAY · 2:14 PM' date separator, and (3) a sticky bottom composer (glass). A user turn is a right-aligned soft-terracotta card (rounded, with a small tail, max ~85% width). An assistant turn is left-aligned and frameless (no bubble): a small terracotta mark + serif-italic 'Terra' name above editorial paragraphs, a serif-terracotta-numeral ordered list, a dark warm code block (filename + Copy in its header, syntax-toned tokens), a check-icon bullet list, and a subtle hover action row (copy / thumbs / regenerate). A three-dot terracotta typing indicator covers the loading state. The composer is a rounded bordered card on cream with an auto-grow 'Reply to Terra…' textarea and a bottom row: an attach (paperclip) button, a model chip (terracotta dot · 'Terra 1.5 · Editorial' · caret), a '⏎ to send' hint, and a round terracotta send button; a centered 'Terra can make mistakes. Double-check important info.' disclaimer sits below.",
  "style": {
    "description": "Warm terracotta editorial, the deliberate opposite of the default dark-indigo/violet AI-chat cliché. A cream/paper canvas (#FAF6F0) with near-black ink (#1A1A1A) and ONE warm accent, terracotta (#C4552F, deep #A8421F on hover / inline code), used sparingly for the brand mark, active states, links, list numerals, and the send button. Three typefaces with clear jobs: Fraunces (serif display, some italic) for the brand wordmark, conversation title, assistant name, and list numerals; Inter for all body and UI; JetBrains Mono for code. Hairline dividers (#E7DCCC), soft paper surfaces (#F4ECE1) for the sidebar and inline code, and soft-terracotta (#F0E3D5, border #EAD6C4) for the user bubble and active history pill. The code block is a warm charcoal (#262019, header #1F1A15) with muted syntax tones (keyword #E39B6E, string #C9B78E, comment #8A7E6C, function #EAD9BE), not neon. Generous whitespace and an editorial, restrained rhythm rather than a dense dashboard. Light mode; frameless (a real full-viewport app screen, no browser or device chrome).",
    "prompt": "Design a warm, editorial AI chat interface. Canvas is cream #FAF6F0, text near-black #1A1A1A, with ONE accent, terracotta #C4552F (deep #A8421F for hover and inline code), used sparingly. Use Fraunces (serif, some italic) for the brand wordmark, conversation title, assistant name, and ordered-list numerals; Inter for all body and UI; JetBrains Mono for code. Sidebar and inline-code surfaces are paper #F4ECE1; the user bubble and active history item are soft-terracotta #F0E3D5 with a #EAD6C4 border; dividers are hairline #E7DCCC. The code block is warm charcoal #262019 with muted syntax tones, never neon. Keep it light-mode, frameless (the app screen fills the viewport, no browser/device frame), with generous whitespace and an editorial rhythm. Do NOT use any purple / indigo / violet, do NOT use a dark background for the whole app, and do NOT center everything."
  },
  "layout_and_structure": {
    "description": "A classic two-pane chat app: a fixed 264px left conversation sidebar and a flex main column. The main column is a single scroll container with a sticky top bar, a centered ~760px message thread, and a sticky bottom composer, so content scrolls between two pinned chrome bars. On mobile the sidebar collapses behind a hamburger and the thread + composer go full-width.",
    "prompts": [
      {
        "part": "Sidebar",
        "prompt": "A 264px left column on paper (#F4ECE1) with a right hairline; hidden below md and toggled by a hamburger. Top: a terracotta feather/brand mark + serif 'Terra' wordmark, then a full-width terracotta 'New conversation' button with a right-aligned ⌘N hint, then a search field ('Search chats'). Middle: a scrollable history grouped by tracked-caps date headers ('TODAY', 'YESTERDAY'); each row is a chat icon + truncated title; the active row is a soft-terracotta (#F0E3D5) pill with a terracotta icon. Bottom: an account row pinned to the base, an ink initial avatar ('TL') + name + plan label + a gear icon."
      },
      {
        "part": "Top bar",
        "prompt": "A sticky (top-0) glass bar over the thread: the current conversation

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Warm Terracotta AI Chat Interface

- **Source:** `sergiomonteiro-atlas/design-prompts` (`warm-terracotta-ai-chat-interface`, pinned `6c609069`)
- **Category:** AI Chat (mapped: `UI Components`)
- **Industry:** AI & Tech
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
A warm, editorial AI chat interface (chatbot UI) that ditches the default dark-purple AI look for a cream-paper canvas, near-black ink, and a single terracotta accent. A collapsible left sidebar holds a terracotta "New conversation" button, a search field, and date-grouped chat history (Today / Yesterday) with an active-item pill and a user account row. The main column is a single scroll container: a sticky glass top bar with the conversation title in an editorial serif, a centered max-width message thread, and a sticky bottom composer. User turns are right-aligned soft-terracotta cards; assistant turns are left-aligned, frameless, with a serif-italic "Terra" name, editorial paragraphs, a serif-numeral ordered list, a dark warm code block with a filename + Copy header, a check-icon bullet list, and a hover action row. The composer is a rounded card with an auto-grow textarea, an attach button, a model chip ("Terra 1.5 · Editorial"), a "return to send" hint, and a round terracotta send button. Fraunces serif display + Inter body + JetBrains Mono code, warm cream + ink + terracotta only, frameless and responsive (the sidebar collapses to a hamburger on mobile). Reusable for any AI assistant, chatbot, LLM playground, or conversational product.

## Extracted System Tokens (Draft — Verify Before Production)
- **Colors:** `#FAF6F0`, `#1A1A1A`, `#C4552F`, `#A8421F`, `#E7DCCC`, `#F4ECE1`, `#F0E3D5`, `#EAD6C4`, `#262019`, `#1F1A15`
- **Fonts:** `New conversation`, `Terra` (verify font licensing or replace with open OFL fonts)

## Upstream DESIGN.md Excerpt
# Design System — Warm Terracotta AI Chat Interface

> Category: AI Chat  ·  Industry: AI & Tech
> Auto-scaffolded from prompt [`warm-terracotta-ai-chat-interface`](../../prompts/warm-terracotta-ai-chat-interface/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Warm terracotta editorial, the deliberate opposite of the default dark-indigo/violet AI-chat cliché. A cream/paper canvas (#FAF6F0) with near-black ink (#1A1A1A) and ONE warm accent, terracotta (#C4552F, deep #A8421F on hover / inline code), used sparingly for the brand mark, active states, links, list numerals, and the send button. Three typefaces with clear jobs: Fraunces (serif display, some italic) for the brand wordmark, conversation title, assistant name, and list numerals; Inter for all body and UI; JetBrains Mono for code. Hairline dividers (#E7DCCC), soft paper surfaces (#F4ECE1) for the sidebar and inline code, and soft-terracotta (#F0E3D5, border #EAD6C4) for the user bubble and active history pill. The code block is a warm charcoal (#262019, header #1F1A15) with muted syntax tones (keyword #E39B6E, string #C9B78E, comment #8A7E6C, function #EAD9BE), not neon. Generous whitespace and an editorial, restrained rhythm rather than a dense dashboard. Light mode; frameless (a real full-viewport app screen, no browser or device chrome).

## 2. Color Palette & Roles

Colors used in this style (the prompt has their exact roles):

- `#FAF6F0`
- `#1A1A1A`
- `#C4552F`
- `#A8421F`
- `#E7DCCC`
- `#F4ECE1`
- `#F0E3D5`
- `#EAD6C4`
- `#262019`
- `#1F1A15`
- `#E39B6E`
- `#C9B78E`
- `#8A7E6C`
- `#EAD9BE`

## 3. Typography

- `New conversation`
- `Terra`

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

Design a warm, editorial AI chat interface. Canvas is cream #FAF6F0, text near-black #1A1A1A, with ONE accent, terracotta #C4552F (deep #A8421F for hover and inline code), used sparingly. Use Fraunces (serif, some italic) for the brand wordmark, conversation title, assistant name, and ordered-list numerals; Inter for all body and UI; JetBrains Mono for code. Sidebar and inline-code surfaces are paper #F4ECE1; the use
