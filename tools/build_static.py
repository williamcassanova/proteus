"""Build only public browser assets, never local projects or credentials."""
from pathlib import Path
import shutil
root=Path(__file__).resolve().parents[1]
out=root/'dist'
if out.exists(): shutil.rmtree(out)
out.mkdir()
for name in ['index.html','three.module.js']:
 shutil.copy2(root/name,out/name)
for name in ['src','assets','skills']:
 shutil.copytree(root/name,out/name,ignore=shutil.ignore_patterns('*.bak','__pycache__','.env*'))
(out/'projects').mkdir()
for name in ['basic.json','demo.json','showcase.json','workshop.json']:
 shutil.copy2(root/'projects'/name,out/'projects'/name)
p=out/'index.html'
s=p.read_text().replace("iq:'iq.json'","showcase:'showcase.json',basic:'basic.json'").replace("new URLSearchParams(location.search).get('project')==='iq'?new Audio('./audio/iq-hanif.mp3'):null","null")
p.write_text(s)
print('Static Proteus build:',out)
