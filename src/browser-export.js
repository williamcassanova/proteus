import {subtitleAt} from './subtitle.mjs';
import {clipGain} from './audio-mix.mjs';
export async function exportVideo(engine,scene,{fps=24,bitrate=4000000,width=scene.width||1280,height=scene.height||720,onProgress=()=>{},audio=null,clips=[]}={}){
 const canvas=engine.renderer.domElement;
 if(!canvas.captureStream||!globalThis.MediaRecorder)throw Error('Browser tidak mendukung perekaman canvas');
 const oldWidth=canvas.width,oldHeight=canvas.height;engine.renderer.setSize(width,height,false);
 const output=document.createElement('canvas');output.width=width;output.height=height;const ctx=output.getContext('2d',{alpha:false});if(!ctx)throw Error('Canvas compositing unavailable');
 function frame(t){engine.renderAt(t);ctx.drawImage(canvas,0,0,width,height);const cfg=scene.subtitleConfig||{},text=subtitleAt(scene.subtitleCues||[],t,cfg.mode==='word');if(!text)return;ctx.save();ctx.font='700 '+Math.round(width*.075)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=Math.max(2,width*.005);ctx.strokeStyle='#171717';ctx.fillStyle=cfg.color||'#ffffff';ctx.strokeText(text,width*.5,height*.82,width*.88);ctx.fillText(text,width*.5,height*.82,width*.88);ctx.restore()}
 const stream=output.captureStream(fps);
 let context,source,media;const mixed=[];
 const previousClean=engine.cleanRender;engine.cleanRender=true;
 try{
 if(audio||clips.length){context=new AudioContext();await context.resume();const dest=context.createMediaStreamDestination();if(audio){media=new Audio(audio);source=context.createMediaElementSource(media);source.connect(dest)}for(const c of clips){const m=new Audio(c.url),g=context.createGain();context.createMediaElementSource(m).connect(g);g.connect(dest);mixed.push({c,m,g})}for(const track of dest.stream.getAudioTracks())stream.addTrack(track)}
 const mime=['video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
 if(!mime)throw Error('Codec video tidak tersedia');
 const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:bitrate}),chunks=[];
 const done=new Promise((resolve,reject)=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onerror=e=>reject(e.error);recorder.onstop=()=>resolve(new Blob(chunks,{type:recorder.mimeType}))});
 frame(0);recorder.start(1000);if(media)await media.play();
 const start=performance.now();
 await new Promise(resolve=>{function tick(now){const t=Math.min(scene.duration,(now-start)/1000);for(const {c,m,g} of mixed){const local=t-c.start;g.gain.value=clipGain(c,t);if(local>=0&&local<c.duration){if(m.paused){m.currentTime=local;m.play().catch(()=>{})}}else m.pause()}frame(t);onProgress(t/scene.duration);if(t>=scene.duration)resolve();else requestAnimationFrame(tick)}requestAnimationFrame(tick)});
 recorder.stop();const blob=await done;return {blob,extension:mime.includes('mp4')?'mp4':'webm'};
 }finally{engine.cleanRender=previousClean;for(const {m} of mixed)m.pause();media?.pause();stream.getTracks().forEach(t=>t.stop());await context?.close();engine.renderer.setSize(oldWidth,oldHeight,false)}
}
