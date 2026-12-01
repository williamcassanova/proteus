export const cameraModes=['static','orbit','dolly','dollyZoom','tracking','shake','pan'];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function cameraShot(shots,t){return [...(shots||[])].filter(s=>Number.isFinite(s.start)&&s.start<=t).sort((a,b)=>b.start-a.start)[0]}
export function cinematicPose(cfg,t,base,target,follow){
 const p=[...base],q=[...(follow||target)],fov=Math.max(15,Math.min(100,Number(cfg.fov)||45)),duration=Math.max(.1,Number(cfg.duration)||10),u=Math.max(0,Math.min(1,t/duration)),s=u*u*(3-2*u),amount=Math.max(0,Math.min(10,Number(cfg.amount??1)||0));let pos=p,look=q,zoom=fov;
 if(cfg.mode==='orbit'){const x=p[0]-q[0],z=p[2]-q[2],a=t*.25*amount;pos=[q[0]+x*Math.cos(a)+z*Math.sin(a),p[1],q[2]+z*Math.cos(a)-x*Math.sin(a)]}
 if(cfg.mode==='dolly'||cfg.mode==='dollyZoom'){const factor=1-.65*s*Math.min(1,amount);pos=mix(q,p,factor);if(cfg.mode==='dollyZoom')zoom=Math.min(100,2*Math.atan(Math.tan(fov*Math.PI/360)/factor)*180/Math.PI)}
 if(cfg.mode==='tracking'&&follow)pos=p.map((v,i)=>v+follow[i]-target[i]);
 if(cfg.mode==='shake')pos=p.map((v,i)=>v+Math.sin(t*(17+i*7)+i)*.035*amount);
 if(cfg.mode==='pan')look=[q[0]+(s-.5)*amount*2,q[1],q[2]];
 return {position:pos,target:look,fov:zoom};
}
