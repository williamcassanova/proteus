import {spawn} from 'node:child_process';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const [url,scenePath,folder,fpsArg,limitArg]=process.argv.slice(2);
const scene=JSON.parse(await readFile(scenePath,'utf8')),fps=Number(fpsArg),frames=Math.ceil(Math.min(scene.duration,Number(limitArg))*fps);
const profile=await mkdtemp(join(tmpdir(),'stickworld-'));
const child=spawn('chromium-browser',['--headless','--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','ignore']});
let ws;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
try{
 let port;
 for(let i=0;i<150;i++){try{port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0];break}catch{await sleep(200)}}
 if(!port)throw Error('Chromium CDP startup failed');
 const pages=await fetch('http://127.0.0.1:'+port+'/json/list').then(r=>r.json());
 ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
 let seq=0;const pending=new Map();
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')console.error(JSON.stringify(m.params.exceptionDetails));if(pending.has(m.id)){const [r,j]=pending.get(m.id);pending.delete(m.id);m.error?j(Error(m.error.message)):r(m.result)}};
 function call(method,params={}){return new Promise((r,j)=>{const id=++seq;pending.set(id,[r,j]);ws.send(JSON.stringify({id,method,params}));setTimeout(()=>{if(pending.delete(id))j(Error(method+' timeout'))},30000).unref()})}
 async function evaluate(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value}
 await call('Runtime.enable');await call('Page.navigate',{url});
 let ready=false;for(let i=0;i<150;i++){try{if(await evaluate('!!window.studio')){ready=true;break}}catch{}await sleep(200)}
 if(!ready)throw Error('Studio failed to initialize');
 await evaluate('studio.loadScene('+JSON.stringify(scene)+')');
 for(let i=0;i<frames;i++){const png=await evaluate('studio.seek('+i/fps+');studio.capture()');await writeFile(join(folder,String(i).padStart(6,'0')+'.png'),Buffer.from(png.split(',')[1],'base64'));console.log(i+1+'/'+frames)}
}finally{ws?.close();child.kill();await sleep(500);await rm(profile,{recursive:true,force:true}).catch(()=>{})}
