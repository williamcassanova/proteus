from pathlib import Path
import shutil
root=Path(__file__).resolve().parents[1]
out=root/'android-web'
if out.exists(): shutil.rmtree(out)
out.mkdir()
for name in ('index.html','three.module.js'):
 shutil.copy2(root/name,out/name)
shutil.copytree(root/'src',out/'src',ignore=shutil.ignore_patterns('*.bak','__pycache__'))
(out/'projects').mkdir()
for name in ('basic.json','demo.json','workshop.json','showcase.json','forest-cinematic.json'):
 shutil.copy2(root/'projects'/name,out/'projects'/name)
html=out/'index.html'
s=html.read_text().replace("['IQ 400 — Cinematic','iq400-cinematic.json'],","")
s=s.replace('camping.v4.json','demo.json')
html.write_text(s)
print('Android web bundle:',sum(p.stat().st_size for p in out.rglob('*') if p.is_file()),'bytes')
