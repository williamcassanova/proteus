export function cube(){return {vertices:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]],faces:[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]}}
export function extrude(mesh,index,distance=.25,inset=0){
 const m=JSON.parse(JSON.stringify(mesh)),f=m.faces[index];if(!f||!Number.isFinite(distance)||!Number.isFinite(inset)||inset<0||inset>=1)throw Error('Invalid face operation');
 const a=m.vertices[f[0]],b=m.vertices[f[1]],c=m.vertices[f[2]],u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n);if(len<1e-9)throw Error('Degenerate face');
 const center=a.map((_,i)=>f.reduce((s,j)=>s+m.vertices[j][i],0)/f.length);
 const top=f.map(j=>{const p=m.vertices[j];return m.vertices.push(p.map((x,i)=>x+(center[i]-x)*inset+n[i]/len*distance))-1});
 m.faces[index]=top;f.forEach((j,i)=>{const k=(i+1)%f.length;m.faces.push([j,f[k],top[k],top[i]])});return m
}
export function triangles(m){return m.faces.flatMap(f=>f.slice(1,-1).flatMap((v,i)=>[f[0],v,f[i+2]]))}
export function moveVertex(m,index,axis,value){if(!m.vertices[index]||![0,1,2].includes(axis)||!Number.isFinite(value))throw Error('Invalid vertex');const out=JSON.parse(JSON.stringify(m));out.vertices[index][axis]=value;return out}
export function edges(m){const map=new Map();for(const f of m.faces)f.forEach((a,i)=>{const b=f[(i+1)%f.length],k=[Math.min(a,b),Math.max(a,b)].join(':');map.set(k,[Math.min(a,b),Math.max(a,b)])});return [...map.values()]}
export function subdivide(m){if(m.faces.length>10000)throw Error('Subdivision limit');const vertices=m.vertices.map(v=>[...v]),faces=[],mid=new Map();function midpoint(a,b){const k=[Math.min(a,b),Math.max(a,b)].join(':');if(!mid.has(k))mid.set(k,vertices.push(vertices[a].map((x,i)=>(x+vertices[b][i])/2))-1);return mid.get(k)}for(const f of m.faces){const c=vertices.push([0,1,2].map(i=>f.reduce((s,j)=>s+vertices[j][i],0)/f.length))-1;f.forEach((a,i)=>faces.push([a,midpoint(a,f[(i+1)%f.length]),c,midpoint(f[(i+f.length-1)%f.length],a)]))}return {vertices,faces}}
export function translateEdge(m,index,axis,delta){const edge=edges(m)[index];if(!edge||![0,1,2].includes(axis)||!Number.isFinite(delta))throw Error('Invalid edge');let out=m;for(const i of edge)out=moveVertex(out,i,axis,out.vertices[i][axis]+delta);return out}
export function smoothSubdivision(m){
 const out=subdivide(m),adj=Array.from({length:m.vertices.length},()=>[]),emap=new Map();
 m.faces.forEach((f,fi)=>{const center=[0,1,2].map(i=>f.reduce((s,j)=>s+m.vertices[j][i],0)/f.length);f.forEach((a,i)=>{adj[a].push(center);const b=f[(i+1)%f.length],k=[Math.min(a,b),Math.max(a,b)].join(':');if(!emap.has(k))emap.set(k,{a,b,centers:[]});emap.get(k).centers.push(center)})});
 const incident=adj.map(()=>[]);for(const e of emap.values()){incident[e.a].push(e);incident[e.b].push(e)}
 const avg=ps=>[0,1,2].map(i=>ps.reduce((s,p)=>s+p[i],0)/ps.length);
 m.vertices.forEach((p,i)=>{const es=incident[i],boundary=es.filter(e=>e.centers.length===1);if(boundary.length===2){const q=avg(boundary.map(e=>m.vertices[e.a===i?e.b:e.a]));out.vertices[i]=p.map((x,k)=>.75*x+.25*q[k])}else if(!boundary.length&&es.length&&adj[i].length===es.length){const n=es.length,F=avg(adj[i]),R=avg(es.map(e=>avg([m.vertices[e.a],m.vertices[e.b]])));out.vertices[i]=p.map((x,k)=>(F[k]+2*R[k]+(n-3)*x)/n)}});
 // subdivision emits each face center, then first-seen edge midpoints
 let cursor=m.vertices.length;const seen=new Set();for(const f of m.faces){cursor++;f.forEach((a,i)=>{for(const b of [f[(i+1)%f.length],f[(i+f.length-1)%f.length]]){const k=[Math.min(a,b),Math.max(a,b)].join(':');if(seen.has(k))continue;seen.add(k);const e=emap.get(k);if(e.centers.length===2)out.vertices[cursor]=avg([m.vertices[a],m.vertices[b],...e.centers]);cursor++}})}
 return out
}
export function mirror(m,axis=0){if(![0,1,2].includes(axis))throw Error('Invalid axis');const vertices=m.vertices.map(v=>[...v]),faces=m.faces.map(f=>[...f]),map=m.vertices.map(v=>{const p=[...v];p[axis]*=-1;return vertices.push(p)-1});for(const f of m.faces)faces.push(f.map(i=>map[i]).reverse());return {vertices,faces}}
export function evaluateModifiers(mesh,mods=[]){let m=mesh;for(const mod of mods){if(mod.enabled===false)continue;if(mod.type==='mirror')m=mirror(m,mod.axis??0);else if(mod.type==='subdivision')for(let i=0;i<Math.min(2,Math.max(1,mod.level||1));i++)m=smoothSubdivision(m);if(m.vertices.length>100000)throw Error('Modifier mesh limit')}return m}
export function transformComponents(m,mode,indices,axis,delta,snap=0){
 if(![0,1,2].includes(axis)||!Number.isFinite(delta)||!Number.isFinite(snap)||snap<0)throw Error('Invalid transform');
 const es=mode==='edge'?edges(m):null,ids=new Set();
 for(const i of indices){const v=mode==='vertex'?[i]:mode==='edge'?es[i]:m.faces[i];if(!v||v.some(j=>!m.vertices[j]))throw Error('Invalid selection');v.forEach(j=>ids.add(j))}
 const out=JSON.parse(JSON.stringify(m));for(const i of ids){let v=out.vertices[i][axis]+delta;out.vertices[i][axis]=snap?Math.round(v/snap)*snap:v}return out
}
