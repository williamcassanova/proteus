export function environmentTexture(T,kind,repeat=[1,1]){
 const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');let seed=12345;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 ctx.fillStyle='#dedede';ctx.fillRect(0,0,128,128);
 for(let i=0;i<2400;i++){const x=rnd()*128,y=rnd()*128,v=Math.floor(120+rnd()*135);ctx.fillStyle='rgb('+v+','+v+','+v+')';ctx.globalAlpha=.35+rnd()*.4;ctx.fillRect(x,y,1+rnd()*3,kind==='bark'?5+rnd()*22:1+rnd()*3)}
 ctx.globalAlpha=.65;
 if(kind==='bark'){for(let i=0;i<30;i++){let x=rnd()*128;ctx.strokeStyle=i%2?'#777':'#aaa';ctx.lineWidth=1+rnd()*2;ctx.beginPath();ctx.moveTo(x,0);for(let y=0;y<=128;y+=8)ctx.lineTo(x+Math.sin(y*.08+i)*2,y);ctx.stroke()}}
 if(kind==='grass'||kind==='leaf'){for(let i=0;i<400;i++){let x=rnd()*128,y=rnd()*128;ctx.strokeStyle=i%2?'#888':'#f5f5f5';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rnd()*4-2,y-2-rnd()*5);ctx.stroke()}}
 if(kind==='stone'||kind==='dirt'){for(let i=0;i<160;i++){ctx.fillStyle=i%2?'#999':'#eee';ctx.beginPath();ctx.ellipse(rnd()*128,rnd()*128,1+rnd()*3,1+rnd()*2,rnd()*6,0,Math.PI*2);ctx.fill()}}
 if(kind==='brick'||kind==='tile'){ctx.strokeStyle='#777';ctx.lineWidth=2;for(let y=0;y<128;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(128,y);ctx.stroke();for(let x=kind==='brick'&&y%64?16:0;x<128;x+=32){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+32);ctx.stroke()}}}if(kind==='wood'){for(let i=0;i<35;i++){ctx.strokeStyle=i%2?'#999':'#eee';ctx.beginPath();ctx.moveTo(0,i*4);ctx.bezierCurveTo(40,i*4+3,80,i*4-3,128,i*4);ctx.stroke()}}if(kind==='fabric'){ctx.strokeStyle='#aaa';ctx.lineWidth=.5;for(let i=0;i<128;i+=3){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,128);ctx.moveTo(0,i);ctx.lineTo(128,i);ctx.stroke()}}ctx.globalAlpha=1;const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.fromArray(repeat);return tex
}
