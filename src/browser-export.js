export async function exportVideo(engine,scene,{fps=24,onProgress=()=>{},audio=null}={}){
 const canvas=engine.renderer.domElement;
 if(!canvas.captureStream||!globalThis.MediaRecorder)throw Error('Browser tidak mendukung perekaman canvas');
 const stream=canvas.captureStream(fps);
 let context,source,media;
 try{
 if(audio){context=new AudioContext();await context.resume();media=new Audio(audio);source=context.createMediaElementSource(media);const dest=context.createMediaStreamDestination();source.connect(dest);for(const track of dest.stream.getAudioTracks())stream.addTrack(track)}
 const mime=['video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
 if(!mime)throw Error('Codec video tidak tersedia');
 const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4000000}),chunks=[];
 const done=new Promise((resolve,reject)=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onerror=e=>reject(e.error);recorder.onstop=()=>resolve(new Blob(chunks,{type:recorder.mimeType}))});
 engine.renderAt(0);recorder.start(1000);if(media)await media.play();
 const start=performance.now();
 await new Promise(resolve=>{function tick(now){const t=Math.min(scene.duration,(now-start)/1000);engine.renderAt(t);onProgress(t/scene.duration);if(t>=scene.duration)resolve();else requestAnimationFrame(tick)}requestAnimationFrame(tick)});
 recorder.stop();const blob=await done;return {blob,extension:mime.includes('mp4')?'mp4':'webm'};
 }finally{media?.pause();stream.getTracks().forEach(t=>t.stop());await context?.close()}
}
