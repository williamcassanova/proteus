export const brushes=['raise','lower','smooth','flatten'];
export function sculpt(mesh,{mode='raise',center=[0,0,0],radius=2,strength=.3}={}){
 radius=Math.max(.05,Math.min(30,Number(radius)||2));strength=Math.max(0,Math.min(1,Number(strength)||0));
 const vertices=mesh.vertices.map(v=>[...v]),neighbors=new Map();
 if(mode==='smooth')for(const f of mesh.faces)for(let i=0;i<f.length;i++){const a=f[i],b=f[(i+1)%f.length];if(!neighbors.has(a))neighbors.set(a,new Set());if(!neighbors.has(b))neighbors.set(b,new Set());neighbors.get(a).add(b);neighbors.get(b).add(a)}
 for(let i=0;i<vertices.length;i++){const v=vertices[i],d=Math.hypot(v[0]-center[0],v[2]-center[2]);if(d>=radius)continue;const w=(1-d/radius)**2*strength;if(mode==='raise')v[1]+=w;else if(mode==='lower')v[1]-=w;else if(mode==='flatten')v[1]+=(center[1]-v[1])*w;else if(mode==='smooth'){const ns=[...(neighbors.get(i)||[])];if(ns.length)v[1]+=(ns.reduce((a,j)=>a+mesh.vertices[j][1],0)/ns.length-v[1])*w}}
 return {...mesh,vertices};
}
