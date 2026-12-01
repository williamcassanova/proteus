from pathlib import Path
import shutil
from PIL import Image
root=Path(__file__).resolve().parents[1]
app=root/'android/app/src/main'
for p in (root/'android-build/native').glob('*.java'):
 shutil.copy2(p,app/'java/com/proteus/studio'/p.name)
im=Image.open(root/'assets/proteus-icon.png').convert('RGBA')
for density,size in [('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)]:
 folder=app/'res'/('mipmap-'+density);folder.mkdir(exist_ok=True)
 for name in ['ic_launcher','ic_launcher_round','ic_launcher_foreground']:
  im.resize((size,size),Image.Resampling.LANCZOS).save(folder/(name+'.png'))
for p in (app/'res/mipmap-anydpi-v26').glob('ic_launcher*.xml'):p.unlink()
