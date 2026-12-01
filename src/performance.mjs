export const qualityPresets={low:{scale:.5,shadows:false},medium:{scale:.75,shadows:true},high:{scale:1,shadows:true},ultra:{scale:1,shadows:true}};
export function nextScale(scale,fps,target=30){return Math.max(.35,Math.min(1,scale+(fps<target*.8?-.1:fps>target*1.15?.05:0)))}
export function resourceKey(kind,repeat){return JSON.stringify([kind,repeat])}
