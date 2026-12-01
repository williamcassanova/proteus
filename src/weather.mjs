export const weatherPresets=['clear','rain','snow','fog','storm'];
export function weatherState(config={},t=0){
 const mode=weatherPresets.includes(config.mode)?config.mode:'clear';
 const strength=Math.max(0,Math.min(1,Number(config.strength??.5)||0));
 const hour=((Number(config.hour??12)+(config.cycle?t/Math.max(1,Number(config.period)||60)*24:0))%24+24)%24;
 const daylight=Math.max(.12,Math.sin((hour-6)*Math.PI/12));
 const flash=mode==='storm'&&t%7>6.8?Math.sin((t%7-6.8)*Math.PI/.2)*strength:0;
 return {mode,strength,daylight,flash,count:['rain','snow','storm'].includes(mode)?Math.round(600*strength):0,fog:mode==='fog'?.025+.09*strength:mode==='storm'?.025*strength:0};
}
export function particleAt(i,t,mode,wind=0){const f=n=>((Math.sin(n*127.1+311.7)*43758.5453)%1+1)%1;const speed=mode==='snow'?1.1:9;return [((f(i+1)*30+t*wind)%30+30)%30-15,((f(i+2)*12-t*speed)%12+12)%12, f(i+3)*30-15]}
