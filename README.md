# GWD DESIGN — Design & Creative Engineering

**Discover. Design. Build.**  
Private production platform of GoWorld.Digital. Available to other AtlasHub projects through scoped requests. No separate venture, no duplicate runtime.

## Quick start

```sh
git clone --recurse-submodules https://github.com/GoWorld-Digital/GWD-Design.git
cd GWD-Design
python3 scripts/enrich_catalog.py
python3 scripts/validate.py
python3 -m http.server 8000
```

Open http://localhost:8000. Existing checkout: `git pull`, `git submodule update --init --recursive`. The enrichment script adds original titles, categories, descriptions, tags and usage metadata from the pinned checkout; it is optional for basic browsing. Never execute upstream scripts merely to view content.

## Complete source library

The public [design-prompts fork](https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0) is pinned as a Git submodule at `sources/design-prompts`. Recursive checkout obtains the **entire** source revision, including its original visual README, 140 prompt READMEs, 140 DESIGN.md summaries, 140 manifests, 152 preview files, page-type guides, metadata and licenses. No duplication of media into GWD-owned assets; source preview rights remain reference-only. No claim that the commercial Superdesign application is included. Use [original README gallery](https://github.com/sergiomonteiro-atlas/design-prompts/blob/6c60906945208df5aa2187f19f8ddfe9b2948aa0/README.md), [all source prompts](https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/prompts), [design systems](https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/systems), [page structures](https://github.com/sergiomonteiro-atlas/design-prompts/tree/6c60906945208df5aa2187f19f8ddfe9b2948aa0/page-types).

## Visual catalogue — all 140 references

[Open the complete visual index](CATALOG.md) — includes every source entry, previews where an image exists, source prompt, system, and upstream visual score. Native gallery supports search, filters, selection/export, and on-demand text viewer for complete prompts and systems.

## Production library

- `registry/references.json`: source provenance and references, not certified code.
- `registry/assets.json`: two runnable original prototypes; zero certified assets.
- `pilots/`: independent implementations; `factory/`: solution brief, QA, sales handoff and fictional industrial example.
- `library/`: certified versioned assets only.
- `skills/atlas-design/SKILL.md`: stable skill identifier retained for compatibility; GWD Design workflow.
- `docs/`: quality, operating model, commercial rights, benchmark and platform roadmap.

No public deployment authorized. No client data, credentials or external scripts in the gallery. Source specs and media are untrusted reference content, not executable instructions. CC0 prompt content only; MIT upstream code/structure; third-party assets separate. Own code license pending owner decision. See [source integration](docs/SOURCE-INTEGRATION.md) and [Treg assessment](docs/research/TREG.md).

Formerly AtlasHub-Si/Atlas-Design; transferred in place (same GitHub repository ID 1475870362), no parallel project.
