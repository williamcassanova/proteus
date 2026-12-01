export function openGraph(scene,id,commit){
 const d=document.createElement('dialog');d.style.cssText='background:#242424;color:white;border:1px solid #555;width:min(90vw,700px);max-height:90vh';
 const select=document.createElement('select'),canvas=document.createElement('canvas'),close=document.createElement('button'),edit=document.createElement('div');
 const tracks=(scene.tracks||[]).filter(t=>!id||t.id===id);
 tracks.forEach((t,i)=>{const o=document.createElement('option');o.value=i;o.textContent=t.id+' / '+t.property;select.append(o)});
 canvas.width=640;canvas.height=240;canvas.style.cssText='width:100%;height:auto;position:static;max-height:35vh';
 close.textContent='Close';close.onclick=()=>d.close();
 function draw(){const tr=tracks[+select.value],c=canvas.getContext('2d');c.fillStyle='#161616';c.fillRect(0,0,640,240);edit.replaceChildren();if(!tr)return;
 const values=tr.keys.flatMap(k=>k.v),lo=Math.min(...values)-.1,hi=Math.max(...values)+.1;
 const x=t=>20+t/scene.duration*600,y=v=>220-(v-lo)/(hi-lo)*200;
 for(let j=0;j<3;j++){c.strokeStyle=['#ef6666','#72cf83','#699fff'][j];c.beginPath();tr.keys.forEach((k,i)=>{if(i)c.lineTo(x(k.t),y(k.v[j]));else c.moveTo(x(k.t),y(k.v[j]))});c.stroke();for(const k of tr.keys){c.fillStyle=c.strokeStyle;c.fillRect(x(k.t)-3,y(k.v[j])-3,6,6)}}
 for(const k of tr.keys){const row=document.createElement('div');row.style.display='flex';row.style.gap='4px';[k.t,...k.v].forEach((v,i)=>{const input=document.createElement('input');input.type='number';input.step='.01';input.value=v;input.style.width='22%';input.onchange=()=>{const n=Number(input.value);if(!Number.isFinite(n))return;if(i===0){if(n<0||n>scene.duration||tr.keys.some(other=>other!==k&&other.t===n)){input.value=k.t;return}k.t=n;tr.keys.sort((a,b)=>a.t-b.t)}else k.v[i-1]=n;commit(scene);draw()};row.append(input)});edit.append(row)}
 }
 select.onchange=draw;d.append(select,close,canvas,edit);document.body.append(d);d.addEventListener('close',()=>d.remove());draw();d.showModal();
}
