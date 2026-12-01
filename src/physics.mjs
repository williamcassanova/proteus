export function bakePhysics(scene,{gravity=-9.81,fps=30}={}){
 const dt=1/fps,steps=Math.ceil(scene.duration*fps);if(steps>18000)throw Error('Physics duration limit');
 const bodies=scene.objects.filter(o=>o.physics?.enabled&&o.type==='box'&&!o.parent).map(o=>({id:o.id,p:[...(o.position||[0,0,0])],v:[0,0,0],h:(o.scale||[1,1,1]).map(x=>Math.abs(x)/2),fixed:o.physics.static===true,r:Math.max(0,Math.min(1,o.physics.restitution??.3)),keys:[]}));
 if(bodies.length>100)throw Error('Physics body limit');
 const dynamic=bodies.filter(b=>!b.fixed);
 for(let step=0;step<=steps;step++){
 const t=Math.min(scene.duration,step*dt);
 for(const b of dynamic){if(step){b.v[1]+=gravity*dt;for(let i=0;i<3;i++)b.p[i]+=b.v[i]*dt;if(b.p[1]<b.h[1]){b.p[1]=b.h[1];b.v[1]=Math.abs(b.v[1])*b.r;if(b.v[1]<.1)b.v[1]=0;b.v[0]*=.95;b.v[2]*=.95}}}
 for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){const a=bodies[i],b=bodies[j];if(a.fixed&&b.fixed)continue;const overlap=a.h.map((h,k)=>h+b.h[k]-Math.abs(a.p[k]-b.p[k]));if(overlap.some(x=>x<=0))continue;const k=overlap.indexOf(Math.min(...overlap)),sign=a.p[k]>=b.p[k]?1:-1,wa=a.fixed?0:1,wb=b.fixed?0:1,sum=wa+wb;a.p[k]+=sign*overlap[k]*wa/sum;b.p[k]-=sign*overlap[k]*wb/sum;const rel=(a.v[k]-b.v[k])*sign;if(rel<0){const impulse=-(1+Math.min(a.r,b.r))*rel/sum;a.v[k]+=sign*impulse*wa;b.v[k]-=sign*impulse*wb}}
 for(const b of dynamic)b.keys.push({t,v:[...b.p]});
 }
 const ids=new Set(dynamic.map(b=>b.id));return {...scene,tracks:[...(scene.tracks||[]).filter(tr=>!(ids.has(tr.id)&&tr.property==='position')),...dynamic.map(b=>({id:b.id,property:'position',interpolation:'linear',keys:b.keys}))]}
}
