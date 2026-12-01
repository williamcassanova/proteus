export const biomes={grassland:['#75964c','#397a38'],desert:['#d4b477','#849052'],snow:['#e1e8ed','#47665d'],forest:['#526f38','#284f31'],volcanic:['#65534d','#53443d']};
export function terrain({seed=42,size=30,resolution=32,height=4,biome='grassland',water=true,vegetation=12,id='world'}={}){
 size=Math.max(8,Math.min(80,Number(size)||30));resolution=Math.max(8,Math.min(64,Math.floor(resolution)||32));height=Math.max(0,Math.min(15,Number(height)||0));const colors=biomes[biome]||biomes.grassland;
 let state=Number(seed)>>>0;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);const phase=rand()*6.28,phase2=rand()*6.28;
 const elevation=(x,z)=>height*(.45*Math.sin(x*.18+phase)*Math.cos(z*.16+phase2)+.2*Math.sin((x+z)*.43+phase2));
 const vertices=[],faces=[];for(let z=0;z<=resolution;z++)for(let x=0;x<=resolution;x++){const a=(x/resolution-.5)*size,b=(z/resolution-.5)*size;vertices.push([a,elevation(a,b),b])}
 for(let z=0;z<resolution;z++)for(let x=0;x<resolution;x++){const a=z*(resolution+1)+x;faces.push([a,a+resolution+1,a+resolution+2,a+1])}
 const obj=(suffix,type,position,scale,color)=>({id:id+'_'+suffix,name:suffix,type,position,scale,rotation:[0,0,0],color});
 const objects=[{...obj('terrain','mesh',[0,0,0],[1,1,1],colors[0]),mesh:{vertices,faces}}];
 if(water)objects.push({...obj('water','box',[0,-.35,0],[size,.08,size],'#438eae'),roughness:.2,metalness:.1,opacity:.8});
 for(let i=0;i<Math.min(40,Math.max(0,vegetation));i++){const x=(rand()-.5)*size*.9,z=(rand()-.5)*size*.9,y=elevation(x,z);if(water&&y<0)continue;const h=.8+rand()*1.4;objects.push(obj('trunk'+i,'cylinder',[x,y+h*.5,z],[.18,h,.18],'#76543b'),obj('crown'+i,'sphere',[x,y+h,z],[h*.65,h*.85,h*.65],colors[1]))}
 return objects;
}
