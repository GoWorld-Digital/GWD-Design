# Craft Rulebook — Form validation craft rules (`craft-form-validation`)

> Apache-2.0 UI engineering craft standard (form-validation) adapted from OpenDesign / Refero.

## Metadata
- **ID:** `craft-form-validation`
- **Slug:** `craft-form-validation`
- **Status:** `ADAPTED`
- **Section:** `ai-design` (ai-design, design-systems)
- **Category:** Craft Rules
- **Source:** `open-design` (https://github.com/sergiomonteiro-atlas/open-design/blob/main/craft/form-validation.md)
- **License:** Apache-2.0 (adapted from MIT refero_skill)
- **Commercial Use:** `attribution-required`
- **Frameworks:** react, html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Adapted under Apache-2.0 from sergiomonteiro-atlas/open-design; Refero & OpenDesign notices preserved.

## Description
Brand-agnostic UI engineering craft rulebook (craft/form-validation.md) adapted under Apache-2.0 from sergiomonteiro-atlas/open-design.

## Installation & Integration
```bash
# Consult craft rulebook in catalog/external-index/open-design-craft.json (craft/form-validation.md)
```
**Imports:** `// Governance & prompt rulebook (no runtime package)`
**Configuration:** Apply rules during component design, state coverage, and WCAG audits.

### Usage Example
```tsx
// Inject aiPrompt into coding agent system or task instructions.
```

### Requirements
- Retain Apache-2.0 / Refero MIT attribution

## AI Implementation Prompt
```text
Apply the Form validation craft rules craft rulebook (craft/form-validation.md):

# Form validation craft rules Universal rules for form validation lifecycle, error wiring beyond the accessibility baseline, and the schema-as-contract layer that makes the same validation work on the server and the client. The active `DESIGN.md` decides how the field looks; this file decides *when* the field tells the user it's wrong, *how* the error reaches assistive tech, and *where* the rule lives. > Grounded in primary sources: WHATWG HTML Living Standard > (Constraint Validation section under "Form control infrastructure"), > CSS Selectors L4 (`:user-invalid`), WCAG 2.2 SC 3.3.x > Understanding pages, ARIA APG forms patterns, Standard Schema spec > (`@standard-schema/spec`), Baymard 2024 inline-validation research > checkout-UX benchmark, WebAIM Million 2026 forms findings. ## Prior art and scope Existing OSS forms guidance for AI agents pins to one layer at a time — `szilu/ux-designer-skill` is UX-opinion grade with no spec anchors, `Community-Access/accessibility-agents/forms-specialist` is WCAG-anchored but AT-only and doesn't reach the platform validity layer or the schema contract. This file connects the four layers a real form spans: **WHATWG Constraint Validation as the platform floor, validation timing as a state machine on the input, WCAG 3.3.x as the announcement and recovery contract, schema as the cross-stack truth.** A11y wiring lives next door in `accessibility-baseline.md` (label + describedby + invalid + `role="alert"` for inline errors); this file p
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Form validation craft rules

Universal rules for form validation lifecycle, error wiring beyond the
accessibility baseline, and the schema-as-contract layer that makes
the same validation work on the server and the client. The active
`DESIGN.md` decides how the field looks; this file decides *when* the
field tells the user it's wrong, *how* the error reaches assistive
tech, and *where* the rule lives.

> Grounded in primary sources: WHATWG HTML Living Standard
> (Constraint Validation section under "Form control infrastructure"),
> CSS Selectors L4 (`:user-invalid`), WCAG 2.2 SC 3.3.x
> Understanding pages, ARIA APG forms patterns, Standard Schema spec
> (`@standard-schema/spec`), Baymard 2024 inline-validation research
> checkout-UX benchmark, WebAIM Million 2026 forms findings.

## Prior art and scope

Existing OSS forms guidance for AI agents pins to one layer at a time
— `szilu/ux-designer-skill` is UX-opinion grade with no spec anchors,
`Community-Access/accessibility-agents/forms-specialist` is
WCAG-anchored but AT-only and doesn't reach the platform validity
layer or the schema contract. This file connects the four layers a
real form spans: **WHATWG Constraint Validation as the platform
floor, validation timing as a state machine on the input, WCAG 3.3.x
as the announcement and recovery contract, schema as the cross-stack
truth.** A11y wiring lives next door in `accessibility-baseline.md`
(label + describedby + invalid + `role="alert"` for inline errors);
this file picks up where that ends.

## The input state machine

Every input passes through these states. The names trace back to RHF /
Formik vocabulary on web; the *shape* applies regardless of stack.
Drive error chrome off the state, not off raw `:invalid` or
focus/blur booleans.

| State | Meaning | UI |
|---|---|---|
| `pristine` | User has not interacted | No error chrome, no green check |
| `dirty` | User has typed but not committed (still focused) | No error chrome yet |
| `touched` | User has blurred at least once after editing | Field-level constraint runs |
| `invalid-after-touched` | Constraint failed after blur | Show error, link via `aria-describedby` |
| `invalid-after-submit` | Submit attempted, field still invalid | Same plus focus management to summary or first invalid field |
| `recovering` | User editing an already-invalid field | Re-validate on `input`, not on next blur |
| `submitting` | Action in flight | Disable submit, announce status via a polite live region |
| `server-error` | Server returned an error for this field | Use server's message text; treat as `invalid-after-submit` |

Decision rule that collapses validation-timing debates: errors appear
on transition into `invalid-after-touched`, clear on transition out
of any invalid state, and never appear from `pristine` or plain
`dirty`. CSS `:user-invalid` matches the `invalid-after-touched` /
`invalid-after-submit` states for free.

## Validation timing

Baymard's checkout-UX benchmark (2024-01-09 inline-validation article):
**31% of sites have no inline validation, and most of the rest fire
too early.** The participant quote that anchors the research: *"Why
are you telling me my email address is wrong, I haven't had a chance
to fill it all out yet?"* Premature firing is the loudest UX failure
in this space.

The four rules:

1. **First blur after edit** runs the field-level constraint. Not on focus, not on first keystroke, not on every keystroke.
2. **Once a field is invalid, switch to `input`-event re-validation** so the error clears the moment input becomes valid. Don't make the user blur again to dismiss it.
3. **On submit**, run the schema parse. Move focus to the error summary at the top of the form (a heading-led container with `tabindex="-1"`, no `role="alert"` — see the wiring section), or to the first invalid field if no summary exists. Don't move focus on every keystroke.
4. **Async checks** split into two paths. *Background preflight* (uniqueness while typing, address lookup) debounces 250-500 ms, announces via a polite live region, and never gates typing or keeps the submit button disabled indefinitely. *Authoritative server validation on submit* is different: the submit path must await the server's response and surface field errors from it, since the server is the truth. Don't conflate the two — the rule is "don't let a slow background check freeze the form," not "don't ever wait for the server."

CSS gets you most of timing rule 1 for free: style off `:user-invalid`
not `:invalid`. The `:user-invalid` selector is Baseline Newly
available 2023 (Chrome 119, Firefox 88, Safari 16.5; Firefox shipped
the prefixed `:-moz-ui-invalid` years earlier and unprefixed in v88)
and matches only after the user has either submitted the form or
blurred the field with bad input.

## Constraint Validation API as the platform floor

Native HTML constraints are not an alternative to JS validation; they
are the substrate the rest of the layers run on. They survive JS
failure, t
