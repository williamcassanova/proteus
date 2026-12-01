export const motions=['idle','walk','talk','run','jump','sit','stand','sleep','dance','wave','clap','think','read','write','pickup','carry','push'];
export function motionPose(mode,t,speed=1){t*=Math.max(.1,Math.min(3,Number(speed)||1));const a=Math.sin(t*7),b=Math.sin(t*12),p={};const set=(k,x=0,y=0,z=0)=>p[k]=[x,y,z];
switch(mode){
case 'run':set('spine',.25);set('thighL',b*.9);set('thighR',-b*.9);set('shinL',Math.max(0,-b));set('shinR',Math.max(0,b));set('upperArmL',-b*.8);set('upperArmR',b*.8);break;
case 'jump':set('thighL',-.5*Math.abs(a));set('thighR',-.5*Math.abs(a));set('shinL',Math.abs(a));set('shinR',Math.abs(a));set('upperArmL',0,0,-.8);set('upperArmR',0,0,.8);break;
case 'sit':set('thighL',-1.5);set('thighR',-1.5);set('shinL',1.5);set('shinR',1.5);break;
case 'sleep':set('hips',0,0,1.57);set('thighL',-.35);set('shinL',.6);break;
case 'dance':set('spine',0,a*.2,a*.18);set('upperArmL',0,0,-1+a*.4);set('upperArmR',0,0,1+a*.4);set('thighL',a*.3);set('thighR',-a*.3);break;
case 'wave':set('upperArmR',0,0,2.1);set('forearmR',0,0,a*.5);break;
case 'clap':set('upperArmL',-1.1,0,-.2);set('upperArmR',-1.1,0,.2);set('forearmL',-.6,0,.35+a*.25);set('forearmR',-.6,0,-.35-a*.25);break;
case 'think':set('head',.15,0,.15);set('upperArmR',-.8,0,.2);set('forearmR',-1.5);break;
case 'read':case 'write':set('head',.35);set('upperArmL',-.65);set('upperArmR',-.65);set('forearmL',-1);set('forearmR',-1+(mode==='write'?b*.12:0));break;
case 'pickup':set('spine',.65*(1+a)/2);set('thighL',-.45);set('thighR',-.45);set('shinL',.6);set('shinR',.6);break;
case 'carry':case 'push':set('spine',mode==='push'?.25:0);set('upperArmL',-1);set('upperArmR',-1);set('forearmL',mode==='carry'?-1:0);set('forearmR',mode==='carry'?-1:0);break;
}return p}
