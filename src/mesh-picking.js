import * as T from '../three.module.js';
import {edges} from './mesh-model.mjs';
export function pickComponent(mesh,node,camera,rect,x,y,mode){
 node.updateWorldMatrix(true,false);camera.updateMatrixWorld();
 const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((x-rect.left)/rect.width*2-1,1-(y-rect.top)/rect.height*2),camera);
 const hit=ray.intersectObject(node,false)[0];if(!hit)return null;
 let offset=0,face=-1;for(let i=0;i<mesh.faces.length;i++){offset+=mesh.faces[i].length-2;if(hit.faceIndex<offset){face=i;break}}
 if(face<0)return null;if(mode==='face')return face;
 const project=i=>{const p=new T.Vector3(...mesh.vertices[i]).applyMatrix4(node.matrixWorld).project(camera);return new T.Vector2(rect.left+(p.x+1)*rect.width/2,rect.top+(1-p.y)*rect.height/2)};
 const p=new T.Vector2(x,y),f=mesh.faces[face];let best=-1,dist=Infinity;
 if(mode==='vertex'){for(const i of f){const d=project(i).distanceTo(p);if(d<dist){dist=d;best=i}}}
 else{const es=edges(mesh);for(let i=0;i<f.length;i++){const a=f[i],b=f[(i+1)%f.length],u=project(a),v=project(b),d=v.clone().sub(u),t=Math.max(0,Math.min(1,p.clone().sub(u).dot(d)/Math.max(1e-9,d.lengthSq()))),distance=p.distanceTo(u.addScaledVector(d,t));if(distance<dist){dist=distance;best=es.findIndex(e=>e.includes(a)&&e.includes(b))}}}
 return best<0?null:best
}
export function highlightComponent(mesh,node,mode,index){
 const old=node.getObjectByName('__mesh_selection');if(old){old.removeFromParent();old.geometry.dispose();old.material.dispose()}
 const ids=mode==='vertex'?[index]:mode==='edge'?edges(mesh)[index]:mesh.faces[index];if(!ids||ids.some(i=>!mesh.vertices[i]))return;
 const geo=new T.BufferGeometry().setFromPoints(ids.map(i=>new T.Vector3(...mesh.vertices[i])));let marker;
 if(mode==='vertex')marker=new T.Points(geo,new T.PointsMaterial({color:0xffa500,size:12,sizeAttenuation:false,depthTest:false}));
 else marker=new (mode==='face'?T.LineLoop:T.Line)(geo,new T.LineBasicMaterial({color:0xffa500,depthTest:false}));
 marker.name='__mesh_selection';marker.renderOrder=999;node.add(marker)
}
