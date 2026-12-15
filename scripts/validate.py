from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]

# --- Preserved original structural checks on registry/references.json & registry/assets.json ---
refs = json.loads((root / 'registry/references.json').read_text(encoding='utf-8'))['entries']
assets = json.loads((root / 'registry/assets.json').read_text(encoding='utf-8'))['assets']
assert len({x['slug'] for x in refs}) == len(refs), 'duplicate reference'
assert len({(x['id'], x['version']) for x in assets}) == len(assets), 'duplicate asset version'
for a in assets:
    assert a['slug'] in {x['slug'] for x in refs}
    assert a['status'] in {'prototype', 'review', 'certified', 'deprecated'}
    for key in ('entry', 'spec'):
        p = (root / a[key]).resolve()
        assert p.is_relative_to(root) and p.is_file(), (a['id'], key)
    if a['status'] == 'certified':
        assert a['evidence'] and a['review']['approvedBy']
        assert all(a['review'][k] is not None for k in ('visual', 'accessibility', 'performance', 'security'))
        assert a['entry'].startswith('library/')
    if a['commercialClearance']:
        assert a['status'] == 'certified' and a['codeLicense'] != 'pending owner decision'
print(f'OK: {len(refs)} reference pointers, {len(assets)} implementation records; structural checks only')

# --- Extended GWD-Design unified catalog, license firewall & AI index checks ---
VALID_STATUSES = {
    'REFERENCE',
    'EVALUATED',
    'APPROVED',
    'ADAPTED',
    'GWD_ORIGINAL',
    'PRODUCTION_READY',
    'DEPRECATED',
    'REQUIRES_REVIEW',
}
VALID_COMMERCIAL_USE = {
    'cleared',
    'attribution-required',
    'restricted-no-redistribution',
    'pending-owner-decision',
}

schema_path = root / 'catalog/schema.json'
assert schema_path.is_file(), 'missing catalog/schema.json'
schema_doc = json.loads(schema_path.read_text(encoding='utf-8'))
assert '$defs' in schema_doc and 'CatalogResource' in schema_doc['$defs'], 'invalid catalog/schema.json'

comp_root = root / 'catalog/components'
assert comp_root.is_dir(), 'missing catalog/components directory'
component_dirs = sorted([d for d in comp_root.iterdir() if d.is_dir()], key=lambda p: p.name)
authored_ids = []
for comp_dir in component_dirs:
    manifest_path = comp_dir / 'component.json'
    readme_path = comp_dir / 'README.md'
    ai_prompt_path = comp_dir / 'AI_PROMPT.md'
    assert manifest_path.is_file(), f'missing component.json in {comp_dir.name}'
    assert readme_path.is_file() and readme_path.read_text(encoding='utf-8').strip(), f'missing README.md in {comp_dir.name}'
    assert ai_prompt_path.is_file() and ai_prompt_path.read_text(encoding='utf-8').strip(), f'missing AI_PROMPT.md in {comp_dir.name}'
    comp = json.loads(manifest_path.read_text(encoding='utf-8'))
    assert isinstance(comp.get('id'), str) and comp['id'], f'invalid id in {comp_dir.name}'
    assert comp.get('status') in VALID_STATUSES, f'invalid status in {comp_dir.name}: {comp.get("status")}'
    assert isinstance(comp.get('license'), str) and comp['license'].strip(), f'invalid license in {comp_dir.name}'
    assert comp.get('commercialUse') in VALID_COMMERCIAL_USE, f'invalid commercialUse in {comp_dir.name}: {comp.get("commercialUse")}'
    if comp['commercialUse'] == 'restricted-no-redistribution':
        assert len(comp.get('codeVariants', [])) == 0, f'restricted component has codeVariants: {comp["id"]}'
    authored_ids.append(comp['id'])

# Validate curated references & design systems
for ref_path in sorted((root / 'catalog/references').glob('*.json')):
    ref = json.loads(ref_path.read_text(encoding='utf-8'))
    assert ref.get('status') in VALID_STATUSES, f'invalid status in {ref_path.name}'
    assert isinstance(ref.get('license'), str) and ref['license'].strip(), f'invalid license in {ref_path.name}'
    assert ref.get('commercialUse') in VALID_COMMERCIAL_USE, f'invalid commercialUse in {ref_path.name}'
    if ref['commercialUse'] == 'restricted-no-redistribution':
        assert len(ref.get('codeVariants', [])) == 0, f'restricted reference has codeVariants: {ref_path.name}'

for ds_path in sorted((root / 'catalog/design-systems').glob('*.json')):
    ds = json.loads(ds_path.read_text(encoding='utf-8'))
    assert ds.get('status') in VALID_STATUSES, f'invalid design system status in {ds_path.name}'
    assert isinstance(ds.get('tokens'), dict) and 'colors' in ds['tokens'], f'invalid tokens in {ds_path.name}'

# Validate generated web/public outputs
catalog_json_path = root / 'web/public/data/catalog.json'
llms_txt_path = root / 'web/public/llms.txt'
llms_full_path = root / 'web/public/llms-full.txt'
assert catalog_json_path.is_file(), 'missing web/public/data/catalog.json (run python scripts/build_catalog.py)'
assert llms_txt_path.is_file() and llms_txt_path.read_text(encoding='utf-8').strip(), 'missing web/public/llms.txt'
assert llms_full_path.is_file() and llms_full_path.read_text(encoding='utf-8').strip(), 'missing web/public/llms-full.txt'

catalog_payload = json.loads(catalog_json_path.read_text(encoding='utf-8'))
resources = catalog_payload.get('resources', [])
assert catalog_payload.get('counts', {}).get('authoredComponents') == len(component_dirs), (
    f"catalog.json authoredComponents ({catalog_payload.get('counts', {}).get('authoredComponents')}) "
    f"!= catalog/components/ count ({len(component_dirs)})"
)
assert len({r['id'] for r in resources}) == len(resources), 'duplicate resource id in catalog.json'
assert len({r['slug'] for r in resources}) == len(resources), 'duplicate resource slug in catalog.json'

resource_by_id = {r['id']: r for r in resources}
llms_txt = llms_txt_path.read_text(encoding='utf-8')
llms_full = llms_full_path.read_text(encoding='utf-8')
for cid in authored_ids:
    assert cid in resource_by_id, f'authored component {cid} missing from catalog.json'
    assert (root / f'web/public/data/components/{cid}.json').is_file(), f'missing per-component JSON for {cid}'
    assert (root / f'web/public/data/components/{cid}.md').is_file(), f'missing per-component MD for {cid}'
    assert cid in llms_txt, f'authored component {cid} missing from llms.txt'
    assert cid in llms_full, f'authored component {cid} missing from llms-full.txt'

for r in resources:
    assert r.get('status') in VALID_STATUSES, f'invalid status in catalog.json: {r.get("id")}'
    assert r.get('commercialUse') in VALID_COMMERCIAL_USE, f'invalid commercialUse in catalog.json: {r.get("id")}'
    if r['commercialUse'] == 'restricted-no-redistribution':
        assert len(r.get('codeVariants', [])) == 0, f'restricted resource has codeVariants in catalog.json: {r["id"]}'

print(
    f"OK: unified catalog validated — {len(component_dirs)} authored components, "
    f"{len(resources)} total resources, {len(catalog_payload.get('designSystems', []))} design systems, "
    f"{len(catalog_payload.get('aiRecipes', []))} AI recipes, llms.txt & llms-full.txt verified"
)
