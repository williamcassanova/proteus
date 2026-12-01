"""Render scene JSON to MP4 using Chromium screenshots and FFmpeg."""
import argparse,json,pathlib,subprocess,tempfile,threading,http.server,functools,shutil,math
from schema import validate
ROOT=pathlib.Path(__file__).resolve().parents[1]
def main():
 p=argparse.ArgumentParser();p.add_argument('scene',type=pathlib.Path);p.add_argument('output',type=pathlib.Path);p.add_argument('--fps',type=int,default=24);p.add_argument('--audio',type=pathlib.Path);p.add_argument('--limit',type=float);a=p.parse_args()
 d=json.loads(a.scene.read_text());validate(d)
 if not 1<=a.fps<=60:p.error('fps must be 1..60')
 browser=shutil.which('chromium-browser') or shutil.which('chromium')
 if not browser:raise RuntimeError('Chromium missing')
 server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT)))
 threading.Thread(target=server.serve_forever,daemon=True).start()
 try:
  with tempfile.TemporaryDirectory() as tmp:
   subprocess.run(['node',str(ROOT/'tools/capture.mjs'),f'http://127.0.0.1:{server.server_port}/',str(a.scene.resolve()),tmp,str(a.fps),str(a.limit or d['duration'])],check=True)
   cmd=['ffmpeg','-y','-framerate',str(a.fps),'-i',tmp+'/%06d.png']
   if a.audio:cmd+=['-i',str(a.audio),'-c:a','aac','-shortest']
   subprocess.run(cmd+['-vf','pad=ceil(iw/2)*2:ceil(ih/2)*2','-c:v','libx264','-pix_fmt','yuv420p',str(a.output)],check=True)
 finally:server.shutdown();server.server_close()
if __name__=='__main__':main()
