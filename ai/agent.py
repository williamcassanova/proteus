"""9Router scene drafting CLI; validates before writing, never executes model code."""
import argparse,json,os,urllib.request,subprocess,tempfile,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('prompt');p.add_argument('--model',required=True);p.add_argument('--output',default='ai-scene.json');a=p.parse_args()
assert pathlib.Path(a.output).name==a.output and a.output.endswith('.json')
base=os.environ.get('ROUTER_URL','http://127.0.0.1:20128/v1')
skill=(ROOT/'skills/cinematic-stickworld-director/SKILL.md').read_text()
example=(ROOT/'projects/basic.json').read_text()
payload={'model':a.model,'messages':[{'role':'system','content':'Return only valid scene JSON matching this example. No executable code. '+example+'\n'+skill},{'role':'user','content':a.prompt}],'temperature':0.3}
req=urllib.request.Request(base+'/chat/completions',data=json.dumps(payload).encode(),headers={'Content-Type':'application/json','Authorization':'Bearer '+os.environ.get('ROUTER_API_KEY','')})
with urllib.request.urlopen(req,timeout=180) as r: result=json.load(r)
scene=json.loads(result['choices'][0]['message']['content'])
with tempfile.NamedTemporaryFile(mode='w',suffix='.json') as f:
 json.dump(scene,f);f.flush();subprocess.run(['python',str(ROOT/'tools/validate.py'),f.name],check=True)
(ROOT/'projects'/a.output).write_text(json.dumps(scene,indent=2))
print('Saved',a.output)
