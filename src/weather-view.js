import {weatherState,particleAt} from './weather.mjs';
export function createWeather(T,scene,config,ambient){
 const base=ambient.intensity,background=scene.background?.clone?.(),oldFog=scene.fog;
 const geometry=new T.BufferGeometry(),positions=new Float32Array(1800);geometry.setAttribute('position',new T.BufferAttribute(positions,3));
 const material=new T.PointsMaterial({color:config.mode==='snow'?0xffffff:0xa8cde5,size:config.mode==='snow'?.09:.045,transparent:true,opacity:.75,depthWrite:false});
 const points=new T.Points(geometry,material);points.frustumCulled=false;scene.add(points);
 return {update(t){const s=weatherState(config,t);geometry.setDrawRange(0,s.count);for(let i=0;i<s.count;i++)positions.set(particleAt(i,t,s.mode,Number(config.wind)||0),i*3);geometry.attributes.position.needsUpdate=true;
 ambient.intensity=base*(s.daylight+s.flash);if(background&&scene.background?.isColor)scene.background.copy(background).multiplyScalar(Math.min(1.4,s.daylight+s.flash));if(s.fog){if(!scene.fog?.isFogExp2)scene.fog=new T.FogExp2(0xaab9c5,s.fog);scene.fog.density=s.fog;}
 },dispose(){scene.remove(points);geometry.dispose();material.dispose();scene.fog=oldFog;if(background&&scene.background?.isColor)scene.background.copy(background);ambient.intensity=base}};
}
