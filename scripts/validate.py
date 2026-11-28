from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
refs=json.loads((root/'registry/references.json').read_text())['entries']
assets=json.loads((root/'registry/assets.json').read_text())['assets']
assert len({x['slug'] for x in refs})==len(refs), 'duplicate reference'
assert len({(x['id'],x['version']) for x in assets})==len(assets), 'duplicate asset version'
for a in assets:
    assert a['slug'] in {x['slug'] for x in refs}
    assert a['status'] in {'prototype','review','certified','deprecated'}
    for key in ('entry','spec'):
        p=(root/a[key]).resolve()
        assert p.is_relative_to(root) and p.is_file(), (a['id'],key)
    if a['status']=='certified':
        assert a['evidence'] and a['review']['approvedBy']
        assert all(a['review'][k] is not None for k in ('visual','accessibility','performance','security'))
        assert a['entry'].startswith('library/')
    if a['commercialClearance']:
        assert a['status']=='certified' and a['codeLicense']!='pending owner decision'
print(f'OK: {len(refs)} reference pointers, {len(assets)} implementation records; structural checks only')
