export const animalMotions=['idle','walk','run','eat','fly','swim'];
export function animalPose(kind,motion,t,index,position){
 const [x,y,z]=position;const speed=motion==='run'?12:6;const a=Math.sin(t*speed);let offset=[0,0,0],rotation=[0,0,0];
 if(['walk','run'].includes(motion)){offset[1]=Math.abs(a)*.035;if(['Cat','Dog','Rabbit','Cow','Sheep','Pig','Horse'].includes(kind)&&index>=2&&index<=5)rotation[0]=a*((index===2||index===5)?1:-1)*.45;else if(kind==='Chicken'&&index>=3)rotation[0]=a*(index%2?1:-1)*.4;}
 if(motion==='idle')offset[1]=Math.sin(t*2)*.008;
 if(motion==='eat'&&index===1){offset[1]=-.15*(1+Math.sin(t*3));rotation[0]=.3;}
 if(motion==='fly'&&kind==='Butterfly'&&index>0)rotation[1]=Math.sin(t*18)*(x<0?-1:1)*.9;
 if(motion==='swim'&&kind==='Fish'){rotation[1]=Math.sin(t*7)*(index===1?.7:.12);offset[0]=Math.sin(t*7)*.025;}
 return {offset,rotation};
}
