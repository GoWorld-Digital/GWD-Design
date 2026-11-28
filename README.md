# ATLAS DESIGN — Design & Creative Engineering

Design once. Validate. Reuse everywhere.

Private foundation v0.1. A shared design engineering capability for AtlasHub ventures, not a new legal entity or a clone of Superdesign. Git is canonical; the catalog is a derived view.

## Quick start
From the repository root: `python3 -m http.server 8000` then open http://localhost:8000/ . No API key, npm or external runtime needed. `python3 scripts/validate.py` checks catalog invariants. Do not expose this private catalog publicly without an access and licensing review.

## Structure
- `registry/references.json`: 140 pinned upstream reference pointers (not production code).
- `registry/assets.json`: implementation records; prototypes are not certified.
- `references/`: selected CC0 specs (third-party assets excluded).
- `pilots/`: independent runnable prototype code.
- `library/`: reserved for certified releases only.
- `skills/atlas-design/SKILL.md`: agent workflow.
- `docs/`: charter, operating model, certification, sources, benchmark, commercial policy.

Initial pilots: editorial landing and AI operating console. Both are original implementations inspired by the selected specs, with synthetic content; no fidelity, accessibility or commercial certification has yet been granted. The hyperspeed reference is intentionally not imported as it contains third-party code.
