import {speechEnvelope} from './lipsync.mjs';
import {clipGain,waveform} from './audio-mix.mjs';
export class AudioStudio{
 constructor(){this.clips=[];this.media=new Map()}
 async add(file,start){if(this.clips.length>=12)throw Error('Maximum 12 clips');if(file.size>50*1024*1024)throw Error('Maximum 50 MB per file');const ctx=new AudioContext();let buffer;try{buffer=await ctx.decodeAudioData(await file.arrayBuffer())}finally{await ctx.close()}const c={id:'audio_'+Date.now(),name:file.name,url:URL.createObjectURL(file),start,duration:buffer.duration,volume:1,fadeIn:0,fadeOut:0,envelope:speechEnvelope(buffer.getChannelData(0),buffer.sampleRate),wave:waveform(buffer.getChannelData(0))};this.clips.push(c);this.media.set(c.id,new Audio(c.url));return c}
 sync(t,playing){for(const c of this.clips){const m=this.media.get(c.id),local=t-c.start;m.volume=clipGain(c,t);if(!playing||local<0||local>=c.duration){m.pause();continue}if(Math.abs(m.currentTime-local)>.25)m.currentTime=local;if(m.paused)m.play().catch(()=>{})}}
 restore(clips){for(const c of [...this.clips])this.remove(c);for(const {blob,...meta} of clips){const c={...meta,url:URL.createObjectURL(blob)};this.clips.push(c);this.media.set(c.id,new Audio(c.url))}}
 remove(c){this.media.get(c.id)?.pause();this.media.delete(c.id);URL.revokeObjectURL(c.url);this.clips=this.clips.filter(x=>x!==c)}
}
