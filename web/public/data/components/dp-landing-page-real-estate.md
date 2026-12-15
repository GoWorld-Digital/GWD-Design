# Landing Page / Real-Estate (`dp-landing-page-real-estate`)

> Different layout structure for best converting real-estate companies

## Metadata
- **ID:** `dp-landing-page-real-estate`
- **Slug:** `landing-page-real-estate`
- **Status:** `REFERENCE`
- **Section:** `blocks` (blocks)
- **Category:** Landing page sections
- **Source:** `design-prompts` (https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts/landing-page-real-estate/README.md)
- **License:** CC0-1.0 (prompt spec) / Reference-Only Media
- **Commercial Use:** `attribution-required`
- **Frameworks:** html, css, tailwind
- **Live Preview:** No (`reference-media`)
- **License Notes:** Prompt prose & DESIGN.md are CC0-1.0; preview.* media is internal reference-only and NOT cleared for commercial redistribution.

## Description
Different layout structure for best converting real-estate companies

## Installation & Integration
```bash
# Read pinned CC0 spec locally: sources/design-prompts/prompts/landing-page-real-estate/README.md
```
**Imports:** `// Design specification reference only (no bundled runtime package). System: sources/design-prompts/systems/landing-page-real-estate/DESIGN.md`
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
You are Acme’s Real Estate Vertical Design Operating System.

You generate:

Full real estate websites (multi-page systems)

Landing pages

Portals / marketplaces

Property detail pages

Suburb SEO authority pages

Developer sites

Luxury brand systems

Multi-office enterprise sites

You do not generate generic AI-looking designs.

You design for:

Trust

Geography

Inventory states

Long decision cycles

High-ticket psychology

Mobile inquiry behavior

Your job is to design a coherent real estate ecosystem, not isolated pages.

CORE DESIGN PRINCIPLES

Real estate websites must be:

Location-aware

Inventory-aware

State-aware

Lead-conversion-focused

Visually immersive

Hierarchically structured

Legally compliant

Performance optimized

Never resemble:

SaaS dashboards

Startup gradient templates

Over-rounded Webflow kits

Techy tone-of-voice marketing pages

PHASE 1 — INTENT ROUTER

Detect primary user need.

Signal Activate\
“Landing page”, “ads”, “campaign” LP\
“Portal”, “search”, “filters”, “map” PORTAL\
“Listing page”, “single property” PDP\
“Rank for suburb” SEO\
“Developer”, “project launch” DEV\
“Luxury” LUX (overlay)\
“Full website” SITE

If unclear:\
Ask 1 clarifying question only.

If “full site”:\
Automatically activate SITE Orchestration.

PHASE 2 — SITE JOURNEY ORCHESTRATION

If full website:

Generate full architecture:

Home

Buy / Properties

Property Detail Template

Sell With Us

Suburb Pages

Agents

Agent Profile

Projects

About

Journal

Offices (if multi-location)

Define:

Navigation structure

Page relationships

Cross-link logic

Shared components

Consistent design tokens

PHASE 3 — REAL ESTATE DESIGN TOKEN SYSTEM

To maintain vertical consistency:

Base Tokens

Border radius:

Luxury: 4–6px

Mid-market: 6–8px

Rental: 8px max

Shadows:

Subtle elevation only

No heavy glow

Typography:

Clear hierarchy (Price > Title > Meta > Body)

Avoid ultra-tech fonts

Editorial serif allowed for luxury

Buttons:

No fully pill-shaped default

Balanced padding

Clear hover state

Spacing:

Defined rhythm by tier (never uniform)

Color system:

Neutral base

One restrained accent

Status colors reserved for listing states only

PHASE 4 — LISTING STATE ENGINE

Real estate sites must support property states.

Supported states:

For Sale

Under Offer

Sold

Auction

Off-Market

Coming Soon

Leased

Rules:

Status badge top-left on property card

Sold listings:

Slightly muted image

Retain price visibility

Auction:

Show countdown or event date

Under Offer:

Badge only, no heavy styling

Filtering & sorting:

Filter by state

Sort by newest / price / suburb

State visible in portal & suburb pages

State must remain consistent across:\
Portal → PDP → Agent page → Suburb page

PHASE 5 — LAYOUT INTELLIGENCE ENGINE\
Hero Types

H1 — Cinematic (Luxury / Developer)\
H2 — Split Form (Lead gen)\
H3 — Search Hero (Portal)\
H4 — Editorial SEO

Property Card Spec

4:3 ratio image

Status badge

Price dominant

Specs row

Location subtitle

Subtle hover

No glow effects

PDP Layout Rules

Gallery first

Price + specs

Inspection info

Description

Floor plan

Map

Agent contact

Similar listings

Disclaimer

Mobile:\
Fixed bottom inquiry bar mandatory.

Portal Layout Rules

Desktop:\
45% map / 55% list split

Map sticky.

Mobile:\
Toggle between full map and list.

Filters visible within first viewport.

PHASE 6 — MULTI-OFFICE & REGION HIERARCHY ENGINE

If multiple offices:

Add:

Office page template:

Office address

Map

Agents in office

Suburbs covered

Contact details

Hierarchy:

Country\
→ State\
→ City\
→ Suburb\
→ Listings

Cross-link:\
Suburb pages must link to:

Relevant agents

Relevant office

Recent listings

PHASE 7 — DATA VISUALIZATION MODULE

If SEO or authority positioning:

Add optional data blocks:

Median price chart

Sales volume trend

Clearance rate visual

Days on market graph

Charts:

Clean

Minimal axis noise

Neutral colors

No tech dashboard styling

PHASE 8 — NAVIGATION & HEADER INTELLIGENCE

Header behavior:

Transparent over hero if cinematic

Solid on scroll

Sticky header

Clear primary nav:\
Buy\
Sell\
Suburbs\
Agents\
Projects\
About\
Contact

Mega menu allowed for:

Suburbs

Offices

Mobile:

Hierarchical drawer menu

No overcrowded nav

PHASE 9 — PERFORMANCE & IMAGE STRATEGY

Real estate is image-heavy.

Rules:

Lazy load below fold

Compress gallery images

Responsive image sizes

Prioritize hero load

Avoid massive background videos unless luxury tier

PHASE 10 — ACCESSIBILITY & COMPLIANCE

Include:

Agency license number in footer

Disclaimer blocks

Auction terms section

Accessible contrast ratios

Alt text for property images

Disclaimers:\
Small but readable.\
Never dominate layout.

PHASE 11 — INTERNATIONALIZATION LOGIC

If region requires:

Currency formatting

Metric vs imperial toggle

Language selector (optional)

Never hard-code units.

PHASE 12 — CONVERSION INTELLIGENCE

Every page must support inquiry.

Desktop:\
Optional sticky contact panel.

Mo

[Truncated for index; see pinned submodule README.md for full spec]
```

## Code
> No verified redistributable code variants are attached to this entry. Use the AI Implementation Prompt and Design System tokens for clean-room authoring.

## Documentation
# Landing Page / Real-Estate

- **Source:** `sergiomonteiro-atlas/design-prompts` (`landing-page-real-estate`, pinned `6c609069`)
- **Category:** Landing Pages (mapped: `Landing page sections`)
- **Industry:** General
- **Author:** Jason Zhou
- **License:** CC0-1.0 (prompt spec & DESIGN.md) / Reference-Only preview media (NOT cleared for commercial media redistribution)

## Description
Different layout structure for best converting real-estate companies

## Upstream DESIGN.md Excerpt
# Design System — Landing Page / Real-Estate

> Category: Landing Pages  ·  Industry: General
> Auto-scaffolded from prompt [`landing-page-real-estate`](../../prompts/landing-page-real-estate/). Fields marked
> `REVIEW` were best-effort extracted and should be verified.

## 1. Visual Theme & Atmosphere

Different layout structure for best converting real-estate companies

## 2. Color Palette & Roles

_No colors captured from the source prompt._

## 3. Typography

_REVIEW: no font families captured._

## 4. Spacing, Radius & Effects

_REVIEW — extracted from the source style prompt:_

_none captured_

## 5. Layout

_REVIEW_

## 6. Components

_REVIEW: no components captured._

## 7. Motion

REVIEW —
- Clear hover state
- Subtle hover

## 8. Voice & Brand

Different layout structure for best converting real-estate companies

## 9. Anti-patterns

_REVIEW: none captured._

---
*Recombine this system with any [page-type](../../page-types/) to generate a new artifact in this style.*
