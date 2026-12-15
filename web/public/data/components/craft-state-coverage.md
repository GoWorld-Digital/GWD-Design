# Five-State Coverage & Recovery Craft Rules (`craft-state-coverage`)

> Mandatory Loading, Empty, Error (what/why/retry), Edge, and Interactive states with ARIA live regions and retry backoff.

## Metadata
- **ID:** `craft-state-coverage`
- **Slug:** `craft-state-coverage`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, components)
- **Category:** UI Components
- **Source:** `open-design/craft/state-coverage.md` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/state-coverage.md)
- **License:** Apache-2.0
- **Commercial Use:** `attribution-required`
- **Frameworks:** react, typescript, html, css
- **Live Preview:** No (`reference-media`)
- **License Notes:** Apache-2.0 OpenDesign craft rulebook. Attribution preserved.

## Description
Universal state-coverage craft rulebook adapted from Apache-2.0 OpenDesign craft/state-coverage.md. Eliminates populated-only UI prototypes by requiring deterministic loading thresholds, informative empty states, recoverable errors, and live-region focus rules.

## Installation & Integration
```bash
# Reference state-coverage specification
```
**Imports:** `// Guidance rulebook adapted with OpenDesign Apache-2.0 attribution.`
**Configuration:** Ensure every stateful route implements Loading, Empty, Error, and Populated views.

### Usage Example
```tsx
// Pair with PreviewErrorBoundary and CatalogStates in GWD web views.
```

### Requirements
- Preserve OpenDesign (Apache-2.0) attribution

## AI Implementation Prompt
```text
Apply OpenDesign State Coverage Craft Rules (Apache-2.0): never ship populated-only UI. Implement (1) Loading with skeleton/spinner and 15s slow notice + 60s timeout cap, (2) Empty with headline + explanation + primary reset CTA, (3) Error answering what happened, why, and retry/recovery action while preserving user input, (4) ARIA role='status'/'alert' live regions mounted prior to injection.
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# State Coverage Craft Rules

> **Attribution:** Adapted from `sergiomonteiro-atlas/open-design` (`craft/state-coverage.md`, Apache-2.0, Copyright 2026 Open Design contributors).

## Required States
1. **Loading:** Skeleton/spinner (300ms–10s), progress bar with cancel (10–60s), hard stop + retry at 60s.
2. **Empty:** Clear headline, plain explanation, actionable reset CTA.
3. **Error:** What happened + why + retry button while preserving user input.
