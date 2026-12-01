export const plants={tropical:['#785139','#397e42',1.5],pine:['#654a34','#315d45',1.8],desert:['#756044','#739653',.8],oak:['#795238','#658d40',1.2]};
export function scatter(mesh,{seed=42,count=15,preset='tropical',id='plants',position=[0,0,0],scale=[1,1,1]}={}){
 const [bark,leaf,ratio]=plants[preset]||plants.tropical;let state=seed>>>0;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);const out=[];
 if(!mesh.vertices.length)return out;
 const obj=(i,k,type,p,s,color)=>({id:id+'_'+i+'_'+k,name:preset+' '+k,type,position:p,scale:s,rotation:[0,0,0],color});
 for(let i=0;i<Math.min(60,Math.max(0,count));i++){const v=mesh.vertices[Math.floor(rand()*mesh.vertices.length)];const [x,y,z]=v.map((a,j)=>a*scale[j]+position[j]);const h=(.8+rand()*1.5)*ratio;if(y<-.3)continue;out.push(obj(i,'trunk','cylinder',[x,y+h*.5,z],[.14,h,.14],bark));for(let j=0;j<3;j++){const a=j*2.094+rand()*.4,r=h*.22;out.push(obj(i,'leaf'+j,preset==='pine'?'cone':'sphere',[x+Math.cos(a)*r,y+h*(.8+j*.12),z+Math.sin(a)*r],[h*.65,h*.6,h*.65],leaf))}}
 return out;
}
