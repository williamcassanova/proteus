import * as T from '../three.module.js';
// Analytic two-link solver. Targets and poles are in rig-local coordinates.
export function solveLimb(root,upper,lower,target,pole){
 root.updateMatrixWorld(true);
 const a=upper.getWorldPosition(new T.Vector3()),b=lower.getWorldPosition(new T.Vector3());
 const end=lower.localToWorld(new T.Vector3(0,-lower.position.length(),0));
 const goal=root.localToWorld(new T.Vector3(...target)),hint=root.localToWorld(new T.Vector3(...pole));
 const l1=a.distanceTo(b),l2=b.distanceTo(end),dir=goal.clone().sub(a);
 if(l1<1e-6||l2<1e-6||dir.length()<1e-6)return;
 const dist=T.MathUtils.clamp(dir.length(),Math.abs(l1-l2)+.0001,l1+l2-.0001);dir.normalize();
 const bend=hint.sub(a);bend.addScaledVector(dir,-bend.dot(dir));
 if(bend.lengthSq()<1e-8){bend.set(0,0,1);bend.addScaledVector(dir,-bend.dot(dir));if(bend.lengthSq()<1e-8)bend.set(0,1,0)}bend.normalize();
 const along=(l1*l1-l2*l2+dist*dist)/(2*dist),height=Math.sqrt(Math.max(0,l1*l1-along*along));
 const elbow=a.clone().addScaledVector(dir,along).addScaledVector(bend,height),tip=a.clone().addScaledVector(dir,dist);
 function aim(joint,from,to){const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),to.clone().sub(from).normalize());const parent=joint.parent.getWorldQuaternion(new T.Quaternion());joint.quaternion.copy(parent.invert().multiply(q));joint.updateMatrixWorld(true)}
 aim(upper,a,elbow);aim(lower,elbow,tip);
}
