export const presets={
 plastic:{color:'#8265cf',roughness:.35,metalness:0},
 steel:{color:'#aab5c2',roughness:.24,metalness:1},
 gold:{color:'#e8b64f',roughness:.22,metalness:1},
 wood:{color:'#89532d',roughness:.85,metalness:0},
 glass:{color:'#d7efff',roughness:.08,metalness:0,transmission:.95,ior:1.45,thickness:.2},
 neon:{color:'#b17aff',emissive:'#9b50ff',emissiveIntensity:3,roughness:.4},
 ceramic:{color:'#e9e5df',roughness:.18,metalness:0,clearcoat:.8}
};
const clamp=(x,a,b,d)=>Number.isFinite(x)?Math.max(a,Math.min(b,x)):d;
export function materialOptions(o){return {color:o.color||'#ffffff',roughness:clamp(o.roughness,0,1,.8),metalness:clamp(o.metalness,0,1,0),wireframe:!!o.wireframe,emissive:o.emissive||'#000000',emissiveIntensity:clamp(o.emissiveIntensity,0,20,0),opacity:clamp(o.opacity,0,1,1),transparent:(o.opacity??1)<1,depthWrite:(o.opacity??1)>=1,transmission:clamp(o.transmission,0,1,0),ior:clamp(o.ior,1,2.333,1.5),thickness:clamp(o.thickness,0,10,0),clearcoat:clamp(o.clearcoat,0,1,0)}}
export function applyPreset(o,name){if(!presets[name])throw Error('Unknown material');return {...o,emissive:'#000000',emissiveIntensity:0,opacity:1,transmission:0,ior:1.5,thickness:0,clearcoat:0,...presets[name]}}
