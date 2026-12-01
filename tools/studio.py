"""Deterministic scene editing CLI for human and AI agents."""
import argparse,json,pathlib,copy,os,tempfile,subprocess,sys
ROOT=pathlib.Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('project');p.add_argument('action',choices=['inspect','apply','validate','create']);p.add_argument('--ops');a=p.parse_args()
if pathlib.Path(a.project).name!=a.project or not a.project.endswith('.json'):p.error('Use a project JSON filename')
f=ROOT/'projects'/a.project
from schema import validate
def apply(d,ops):
 d=copy.deepcopy(d)
 for op in ops:
  action=op['op'];id=op.get('id')
  if action=='add':d['objects'].append(op['object'])
  elif action=='remove':
   for child in d['objects']:
    if child.get('parent')==id:child.pop('parent')
   d['objects']=[o for o in d['objects'] if o['id']!=id];d['tracks']=[t for t in d.get('tracks',[]) if t['id']!=id]
  elif action=='update':
   o=next(o for o in d['objects'] if o['id']==id)
   if 'id' in op['values']:raise ValueError('Cannot change ID')
   o.update(op['values'])
  elif action=='keyframe':
   tracks=d.setdefault('tracks',[]);prop=op['property'];tr=next((t for t in tracks if t['id']==id and t['property']==prop),None)
   if tr is None:tr={'id':id,'property':prop,'keys':[]};tracks.append(tr)
   tr['keys']=[k for k in tr['keys'] if k['t']!=op['t']]+[{'t':op['t'],'v':op['v']}];tr['keys'].sort(key=lambda k:k['t'])
  elif action=='settings':
   for k,v in op['values'].items():
    if k not in ['duration','width','height','background','camera']:raise ValueError(k)
    d[k]=v
  else:raise ValueError(action)
 validate(d);return d
def save(d):
 validate(d)
 with tempfile.NamedTemporaryFile(mode='w',dir=f.parent,delete=False) as tmp:json.dump(d,tmp,indent=2,allow_nan=False);name=tmp.name
 os.replace(name,f)
if __name__=='__main__':
 if a.action=='create':
  if f.exists():raise FileExistsError(f)
  save({'duration':20,'width':1280,'height':720,'objects':[],'tracks':[]})
 else:
  d=json.loads(f.read_text());validate(d)
  if a.action=='inspect':print(json.dumps(d,indent=2))
  elif a.action=='apply':save(apply(d,json.loads(pathlib.Path(a.ops).read_text())))
  else:print('PASS')
