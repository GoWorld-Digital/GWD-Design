"""Enrich the pinned reference index from the local source checkout; no network or upstream execution."""
from pathlib import Path
import json, re, subprocess
root=Path(__file__).resolve().parents[1]
src=root/'sources/design-prompts'
registry=root/'registry/references.json'
data=json.loads(registry.read_text(encoding='utf-8'))
if not (src/'LICENSE-DATA').is_file():
    raise SystemExit('Run git submodule update --init --recursive first.')
head=subprocess.check_output(['git','-C',str(src),'rev-parse','HEAD'],text=True).strip()
if head != data['revision']:
    raise SystemExit('Submodule revision mismatch; review source update first.')
def scalar(s):
    s=s.strip()
    try: return json.loads(s)
    except ValueError: return s.strip('"\'')
for e in data['entries']:
    text=(src/e['promptPath']).read_text(encoding='utf-8')
    parts=text.split('---',2)
    if len(parts)!=3 or parts[0].strip(): raise SystemExit('Missing front matter: '+e['slug'])
    fields={}
    for line in parts[1].splitlines():
        if ':' in line:
            k,v=line.split(':',1)
            fields[k.strip()]=scalar(v)
    for key in ('title','industry','tags','copyCount','tryCount','author','try_url'):
        if key in fields: e[key]=fields[key]
    if isinstance(fields.get('category'),str):
        e['category']=fields['category']
        e['categorySource']='upstream prompt front matter'
    if not isinstance(e.get('tags',[]),list): e['tags']=[]
    # The source description is the first non-heading paragraph after front matter.
    body=parts[2]
    paragraphs=re.split(r'\n\s*\n',body.strip())
    desc=next((p.strip() for p in paragraphs if p.strip() and not p.lstrip().startswith(('#','<','!','```'))),'')
    if desc: e['description']=desc
    for key in ('copyCount','tryCount'):
        if key in e and not isinstance(e[key],int): e.pop(key)
    for key in ('systemPath','systemManifestPath'):
        assert (src/e[key]).is_file(), e[key]
    manifest=json.loads((src/e['systemManifestPath']).read_text(encoding='utf-8'))
    e['systemStatus']=str(manifest.get('status','unknown'))+' (upstream; verify)'
    for m in e['previews']: assert (src/m['path']).is_file(),m['path']
registry.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Enriched',len(data['entries']),'references from',head)
