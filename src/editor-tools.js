import * as T from '../three.module.js';
export function installViewport(engine,canvas,onSelect){
 const ray=new T.Raycaster(),pointer=new T.Vector2();
 let mode=false,drag=null,selection=null,transform="orbit",axis="x";
 const grid=new T.GridHelper(40,40,0x777777,0x444444);
 grid.visible=false;engine.scene.add(grid);
 const axes=new T.AxesHelper(2);axes.visible=false;engine.scene.add(axes);
 const camera=new T.PerspectiveCamera(45,engine.camera.aspect,.1,500);
 const target=new T.Vector3(0,1,0);camera.position.set(7,5,10);
 const original=engine.renderer.render.bind(engine.renderer);
 engine.renderer.render=(scene,cam)=>{if(mode){camera.aspect=cam.aspect;camera.updateProjectionMatrix();camera.lookAt(target);original(scene,camera)}else original(scene,cam)};
 function toggle(){mode=!mode;grid.visible=axes.visible=mode;return mode}
 canvas.style.touchAction='none';
 canvas.addEventListener('pointerdown',ev=>{if(!mode)return;drag={x:ev.clientX,y:ev.clientY,startX:ev.clientX,startY:ev.clientY,pan:ev.button===1||ev.button===2||ev.shiftKey};if(transform!=='orbit'&&selection){const n=engine.nodes.get(selection);if(n){drag.node=n;drag.original=n[transform].clone()}}canvas.setPointerCapture(ev.pointerId)});
 canvas.addEventListener('pointermove',ev=>{if(!drag||!mode)return;const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;drag.x=ev.clientX;drag.y=ev.clientY;if(drag.node){const v=drag.node[transform];v[axis]+=(dx-dy)*.01;if(transform==='scale')v[axis]=Math.max(.01,v[axis]);return}const offset=camera.position.clone().sub(target);if(drag.pan){const right=new T.Vector3().crossVectors(offset,new T.Vector3(0,1,0)).normalize();const up=new T.Vector3().crossVectors(right,offset).normalize();const delta=right.multiplyScalar(-dx*offset.length()*.002).addScaledVector(up,dy*offset.length()*.002);target.add(delta);camera.position.add(delta)}else{const s=new T.Spherical().setFromVector3(offset);s.theta-=dx*.008;s.phi=Math.max(.05,Math.min(Math.PI-.05,s.phi-dy*.008));camera.position.copy(target).add(new T.Vector3().setFromSpherical(s))}});
 canvas.addEventListener('pointerup',ev=>{if(!drag)return;if(drag.node){const v=drag.node[transform].toArray().slice(0,3);drag=null;onSelect(selection,{property:transform,value:v});return}const click=Math.hypot(ev.clientX-drag.startX,ev.clientY-drag.startY)<5;drag=null;if(!mode||!click)return;const r=canvas.getBoundingClientRect();pointer.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const nodes=[...engine.nodes.entries()].filter(([id,n])=>id!=='$camera'&&n.visible);const hits=ray.intersectObjects(nodes.map(x=>x[1]),true);for(const hit of hits){let n=hit.object;while(n){const found=nodes.find(x=>x[1]===n);if(found){onSelect(found[0]);return}n=n.parent}}});
 canvas.addEventListener('pointercancel',()=>drag=null);
 canvas.addEventListener('contextmenu',ev=>{if(mode)ev.preventDefault()});
 canvas.addEventListener('wheel',ev=>{if(!mode)return;ev.preventDefault();const off=camera.position.clone().sub(target);off.setLength(Math.max(.5,Math.min(150,off.length()*Math.exp(ev.deltaY*.001))));camera.position.copy(target).add(off)},{passive:false});
 return {toggle,setSelection(id){selection=id},setTransform(p,a){transform=p;axis=a},focus(id){const n=engine.nodes.get(id);if(n){const p=n.getWorldPosition(new T.Vector3());camera.position.add(p.clone().sub(target));target.copy(p)}},get active(){return mode}};
}
