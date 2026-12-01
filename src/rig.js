import {behaviorAt,pathAt} from './behavior.mjs';
import {motionPose} from './motions.mjs';
import {poseAt} from './pose.mjs';
import * as T from '../three.module.js';
import {solveLimb} from './ik.js';
export function createRig(o){
 const root=new T.Group(),bones={};
 const mat=new T.MeshStandardMaterial({color:o.color||'#876449'}),skin=new T.MeshStandardMaterial({color:o.skinColor||(o.style==='alien'?'#8fc477':o.style==='robot'?'#a9b9c2':'#dfa477')}),dark=new T.MeshStandardMaterial({color:'#302337'});
 function joint(name,parent,pos){const g=new T.Group();g.name=name;g.position.set(...pos);parent.add(g);bones[name]=g;return g}
 function mesh(parent,geo,material,pos){const m=new T.Mesh(geo,material);m.position.set(...pos);m.castShadow=true;parent.add(m);return m}
 const hips=joint('hips',root,[0,1,0]),spine=joint('spine',hips,[0,0,0]);mesh(spine,new T.CapsuleGeometry(.23,.48,4,12),mat,[0,.34,0]);
 const head=joint('head',spine,[0,.85,0]);mesh(head,new T.SphereGeometry(.32,24,16),skin,[0,.2,0]);
 for(const side of [-1,1]){const k=side<0?'L':'R';mesh(head,new T.SphereGeometry(.035,8,8),dark,[side*.11,.24,.29]);const shoulder=joint('upperArm'+k,spine,[side*.27,.65,0]);mesh(shoulder,new T.CapsuleGeometry(.065,.27,4,8),mat,[0,-.19,0]);const elbow=joint('forearm'+k,shoulder,[0,-.4,0]);mesh(elbow,new T.CapsuleGeometry(.055,.24,4,8),skin,[0,-.17,0]);const thigh=joint('thigh'+k,hips,[side*.14,0,0]);mesh(thigh,new T.CapsuleGeometry(.08,.32,4,8),dark,[0,-.23,0]);const shin=joint('shin'+k,thigh,[0,-.48,0]);mesh(shin,new T.CapsuleGeometry(.065,.28,4,8),dark,[0,-.2,0]);mesh(shin,new T.BoxGeometry(.16,.1,.25),dark,[0,-.44,.07]);}
 const pants=new T.MeshStandardMaterial({color:o.pantsColor||'#302337'});for(const k of ['L','R']){bones['thigh'+k].children[0].material=pants;bones['shin'+k].children[0].material=pants;}
 const style=o.style||'human',hair=new T.MeshStandardMaterial({color:o.hairColor||'#59402e'}),visor=new T.MeshStandardMaterial({color:'#354b64',metalness:.35,roughness:.25});
 if(['human','glasses','hat'].includes(style))mesh(head,new T.SphereGeometry(.325,16,12,0,Math.PI*2,0,Math.PI*.43),hair,[0,.2,0]);
 if(style==='hat'){mesh(head,new T.CylinderGeometry(.37,.37,.045,20),hair,[0,.43,0]);mesh(head,new T.CylinderGeometry(.24,.28,.18,16),hair,[0,.53,0]);}
 if(style==='helmet'||style==='armor'||style==='hood'){mesh(head,new T.SphereGeometry(.36,20,14),style==='hood'?dark:mat,[0,.2,0]);mesh(head,new T.BoxGeometry(.43,.19,.14),visor,[0,.23,.29]);}
 if(style==='robot'||style==='voxel'){mesh(head,new T.BoxGeometry(.62,.59,.58),style==='robot'?mat:skin,[0,.2,0]);for(const k of [-1,1])mesh(head,new T.BoxGeometry(.1,.07,.035),style==='robot'?new T.MeshStandardMaterial({color:'#70e7ff',emissive:'#249dbb'}):dark,[k*.13,.24,.31]);mesh(spine,new T.BoxGeometry(.5,.65,.32),mat,[0,.35,0]);}
 if(style==='glasses'){for(const k of [-1,1])mesh(head,new T.TorusGeometry(.085,.012,6,16),dark,[k*.11,.24,.31]);mesh(head,new T.BoxGeometry(.07,.015,.02),dark,[0,.24,.32]);}
 if(style==='alien'){for(const k of [-1,1]){mesh(head,new T.SphereGeometry(.065,12,8),dark,[k*.12,.26,.29]);mesh(head,new T.CylinderGeometry(.015,.025,.23,8),skin,[k*.15,.59,0]);mesh(head,new T.SphereGeometry(.055,10,8),skin,[k*.15,.72,0]);}}
 if(style==='armor'){for(const k of ['L','R'])mesh(bones['upperArm'+k],new T.SphereGeometry(.15,12,8),mat,[0,-.04,0]);}
 if(style==='helmet')mesh(spine,new T.BoxGeometry(.38,.48,.22),mat,[0,.36,-.25]);
 if(['human','hat','glasses','alien'].includes(style)){const mouth=mesh(head,new T.SphereGeometry(.045,12,8),dark,[0,.12,.30]);mouth.scale.set(1.3,o.expression==='surprised'?1:o.expression==='happy'?.45:.18,.25)}
 root.userData.bones=bones;
 root.userData.draw=t=>{const path=pathAt(o.motionPath,t),behavior=behaviorAt(o.behaviors,t);if(path){root.position.fromArray(path.position);root.rotation.y=path.yaw}const motion=behavior?.motion||(path?(path.moving?'walk':'idle'):o.motion);const local=t-(behavior?.start??o.activeRange?.[0]??0);const pose=poseAt(o,t);for(const [name,b] of Object.entries(bones))b.rotation.fromArray(pose[name]||[0,0,0]);if(motion==='walk'){for(const [k,s] of [['L',1],['R',-1]]){const a=Math.sin(local*7*(o.motionSpeed||1))*s;bones['thigh'+k].rotation.x+=a*.55;bones['shin'+k].rotation.x+=Math.max(0,-a)*.65;bones['upperArm'+k].rotation.x-=a*.5}}else if(motion==='talk'){bones.upperArmR.rotation.z+=.5+Math.sin(local*3*(o.motionSpeed||1))*.3;bones.forearmR.rotation.x-=.8}if(motion==='walk'||motion==='talk')bones.head.rotation.y+=Math.sin(local*1.4)*.08;for(const [name,v] of Object.entries(motionPose(motion,local,behavior?.speed??o.motionSpeed))){const b=bones[name];if(b){b.rotation.x+=v[0];b.rotation.y+=v[1];b.rotation.z+=v[2]}}for(const [name,cfg] of Object.entries(o.ik||{})){const pair={handL:['upperArmL','forearmL'],handR:['upperArmR','forearmR'],footL:['thighL','shinL'],footR:['thighR','shinR']}[name];if(pair&&cfg.enabled!==false)solveLimb(root,bones[pair[0]],bones[pair[1]],cfg.target,cfg.pole||[0,1,1])}};
 return root;
}
