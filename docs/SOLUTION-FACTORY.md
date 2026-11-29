# Website Solution Factory — v0.1
Status: workflow and generic templates, not autonomous runtime. 2026-11-28.

Scope: landing pages and institutional websites only. Existing Atlas-Intelligence PSI taskforce and GWD engineering roles; no new team, platform, CRM integration or commercial outreach. GWD Design stores generic knowledge; all actual lead records and client-specific deliverables stay in the authorized PSI/engineering workspace.

## Pipeline
1. PSI hands over a qualified dossier (see PSI-HANDOFF-TEMPLATE.md). Verify official URL, evidence date, business context and gaps. Missing facts remain unknown. Reject or return incomplete dossiers.
2. Write SOLUTION-BRIEF.md using factory/templates/SOLUTION-BRIEF.md. Decide whether landing page, institutional redesign or no build is appropriate. Define primary CTA, audience, factual content, sections, scope and assumptions. Keep price and commercial commitments for authorized sales.
3. Choose 2–3 pinned references in registry/references.json. Read actual prompt/spec, check rights, describe why selected. Provide two visual directions as quick wireframes or mini style boards, select one based on the brief; do not build three full sites for every lead.
4. Implement one original responsive prototype in an isolated workspace/branch. Start from a certified asset if available (none certified at time of writing), otherwise independently implement. Use approved or original imagery and fonts, not upstream preview images in the client deliverable. No third-party trackers, live payments or external forms. For unsolicited demos, use neutral/authorized branding and clearly label "Conceito independente — não é o website oficial". Public business facts only; no fabricated testimonials, certifications, client logos or claims. CTA and form simulate locally, no transmission.
5. Render on desktop/mobile; collect actual screenshots, verify navigation, CTA simulation, keyboard, focus, contrast, responsive layout, reduced motion, console errors, dependencies and rights. Follow docs/QUALITY.md and report failures. Review with an independent reviewer before handing over. Concept QA is not production certification.
6. Prepare a commercial handoff using factory/templates/SALES-HANDOFF.md. Include private demo location, comparison with observed current site, proposed deliverables, limitations, indicative effort and approval status. Only authorized sales may contact leads after approval; no automatic outreach.
7. After acceptance, extract generic reusable components separately under the existing asset lifecycle. No client material, personal data, lead IDs or private links in GWD Design. Maintain project ownership and licensing boundaries.

## Batch strategy
Start with first 3 qualified dossiers representing different types of business. Develop one demo per dossier and evaluate actual time, costs and quality; improve templates before processing the remaining leads. Rank by opportunity score and readiness. No obligation to build 50 demos immediately. A lightweight direction board can be enough for lower-priority opportunities. Track separately: received, needs evidence, brief ready, design selected, prototype, review, approved for sales, returned/blocked.

## Definition of done for concept
One clear business outcome, source-traceable content, rationale for design references, independently implemented navigable demo, screenshots and test evidence, honest limitations, private handoff and approval. A concept is not the official site, not a production deploy, and not a claim of proven conversion uplift.

## Tooling
Use existing Antigravity/Codex/Claude execution environments and local HTTP preview. Store outputs in authorized project workspace; no secrets or actual lead dossiers in this repository. A generic demonstration is available under factory/example-industrial/ (fictional, untested in browser at initial commit).
