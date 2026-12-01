export function sequenceDuration(shots){return shots.reduce((n,s)=>n+s.duration,0)}
export function sceneAt(shots,t){let start=0;for(let i=0;i<shots.length;i++){const s=shots[i];if(t>=start&&t<start+s.duration)return {index:i,local:t-start,shot:s};start+=s.duration}return null}
export function makeShot(scene,name){return {name:String(name||'Scene').slice(0,80),duration:Math.max(.1,Number(scene.duration)||1),scene:structuredClone(scene)}}
