import {sampleTrack} from './animation.mjs';
export const boneNames=['hips','spine','head','upperArmL','forearmL','upperArmR','forearmR','thighL','shinL','thighR','shinR'];
export const posePresets={rest:{},wave:{upperArmR:[0,0,1.8],forearmR:[-.8,0,.5]},sit:{thighL:[-1.5,0,0],thighR:[-1.5,0,0],shinL:[1.5,0,0],shinR:[1.5,0,0]},reach:{upperArmL:[-1.4,0,0],upperArmR:[-1.4,0,0]}};
export function poseAt(o,t){const pose={...o.pose};for(const [name,keys] of Object.entries(o.boneTracks||{})){if(boneNames.includes(name)&&keys.length)pose[name]=sampleTrack({keys,interpolation:'linear'},t)}return pose}
export function setBoneKey(o,name,t,v){if(!boneNames.includes(name)||!Number.isFinite(t)||t<0||v.length!==3||!v.every(Number.isFinite))throw Error('Invalid bone key');const keys=(o.boneTracks?.[name]||[]).filter(k=>Math.abs(k.t-t)>1e-6);keys.push({t,v:[...v]});return {...o.boneTracks,[name]:keys.sort((a,b)=>a.t-b.t)}}
