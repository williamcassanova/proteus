import * as T from '../three.module.js';
import {solveLimb} from './ik.js';
export function createRig(o){
 const root=new T.Group(),bones={};
 const mat=new T.MeshStandardMaterial({color:o.color||'#876449'}),skin=new T.MeshStandardMaterial({color:'#dfa477'}),dark=new T.MeshStandardMaterial({color:'#302337'});
 function joint(name,parent,pos){const g=new T.Group();g.name=name;g.position.set(...pos);parent.add(g);bones[name]=g;return g}
 function mesh(parent,geo,material,pos){const m=new T.Mesh(geo,material);m.position.set(...pos);m.castShadow=true;parent.add(m);return m}
 const hips=joint('hips',root,[0,1,0]),spine=joint('spine',hips,[0,0,0]);mesh(spine,new T.CapsuleGeometry(.23,.48,4,12),mat,[0,.34,0]);
 const head=joint('head',spine,[0,.85,0]);mesh(head,new T.SphereGeometry(.32,24,16),skin,[0,.2,0]);
 for(const side of [-1,1]){const k=side<0?'L':'R';mesh(head,new T.SphereGeometry(.035,8,8),dark,[side*.11,.24,.29]);const shoulder=joint('upperArm'+k,spine,[side*.27,.65,0]);mesh(shoulder,new T.CapsuleGeometry(.065,.27,4,8),mat,[0,-.19,0]);const elbow=joint('forearm'+k,shoulder,[0,-.4,0]);mesh(elbow,new T.CapsuleGeometry(.055,.24,4,8),skin,[0,-.17,0]);const thigh=joint('thigh'+k,hips,[side*.14,0,0]);mesh(thigh,new T.CapsuleGeometry(.08,.32,4,8),dark,[0,-.23,0]);const shin=joint('shin'+k,thigh,[0,-.48,0]);mesh(shin,new T.CapsuleGeometry(.065,.28,4,8),dark,[0,-.2,0]);mesh(shin,new T.BoxGeometry(.16,.1,.25),dark,[0,-.44,.07]);}
 root.userData.bones=bones;
 root.userData.draw=t=>{const local=t-(o.activeRange?.[0]||0);for(const [name,b] of Object.entries(bones))b.rotation.fromArray(o.pose?.[name]||[0,0,0]);if(o.motion==='walk'){for(const [k,s] of [['L',1],['R',-1]]){const a=Math.sin(local*7)*s;bones['thigh'+k].rotation.x+=a*.55;bones['shin'+k].rotation.x+=Math.max(0,-a)*.65;bones['upperArm'+k].rotation.x-=a*.5}}else if(o.motion==='talk'){bones.upperArmR.rotation.z+=.5+Math.sin(local*3)*.3;bones.forearmR.rotation.x-=.8}bones.head.rotation.y+=Math.sin(local*1.4)*.08;for(const [name,cfg] of Object.entries(o.ik||{})){const pair={handL:['upperArmL','forearmL'],handR:['upperArmR','forearmR'],footL:['thighL','shinL'],footR:['thighR','shinR']}[name];if(pair&&cfg.enabled!==false)solveLimb(root,bones[pair[0]],bones[pair[1]],cfg.target,cfg.pole||[0,1,1])}};
 return root;
}
