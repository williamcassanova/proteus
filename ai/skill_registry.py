"""Discover installed skill documents and select relevant references."""
import pathlib,re,json
ROOT=pathlib.Path(__file__).resolve().parents[1]
def catalog():
 items=[{'id':str(p.parent.relative_to(ROOT/'skills')),'path':p} for p in sorted((ROOT/'skills').rglob('SKILL.md'))]
 import os
 upstream=pathlib.Path(os.environ.get('OPUSCAR_HOME',str(ROOT.parent/'lemo-opuscar-reference')))
 items.extend({'id':'opuscar/'+p.parent.name,'path':p} for p in sorted((upstream/'styles').glob('*/STYLE.md')) if not p.parent.name.startswith('_'))
 return items
def select(prompt,requested=(),limit=4):
 items=catalog()
 if requested:
  found=[x for x in items if x['id'] in requested]
  if len(found)!=len(set(requested)):raise ValueError('Unknown skill ID; use --list-skills')
  return found
 words=set(re.findall(r'\w+',prompt.lower()))
 def score(x):
  return len(words & set(re.findall(r'\w+', (x['id']+' '+x['path'].read_text(errors='replace')[:2000]).lower())))
 return sorted(items,key=score,reverse=True)[:limit]
if __name__=='__main__':
 print(json.dumps([x['id'] for x in catalog()],indent=2))
