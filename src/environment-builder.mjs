import {instantiateBuiltin} from './builtin-assets.mjs';
export const environments=['Forest','City','Village','Interior','Mountains','Lake','Beach','Farm'];
export function buildEnvironment({preset='Forest',seed=42,density=12,size=20,night=false,id='environment'}={}){
 if(!environments.includes(preset))throw Error('Unknown environment');
 density=Math.max(1,Math.min(40,Math.floor(Number(density)||12)));size=Math.max(8,Math.min(60,Number(size)||20));let state=Number(seed)>>>0;
 const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 const objects=[];let count=0;
 const primitive=(type,position,scale,color,surface)=>objects.push({id:id+'_'+count++,type,position,scale,color,...(surface?{surface:{kind:surface,repeat:[8,8]}}:{})});
 const asset=(c,n,x,z)=>objects.push(...instantiateBuiltin(c,n,id+'_asset_'+count++,[x,0,z]));
 primitive('box',[0,-.12,0],[size,.24,size],preset==='Beach'?'#d8c49a':preset==='City'?'#85888a':preset==='Interior'?'#a88968':'#718c50',preset==='Interior'?'wood':preset==='City'?'concrete':preset==='Beach'?'dirt':'grass');
 for(let i=0;i<density;i++){
 const x=(rand()-.5)*size*.85,z=(rand()-.5)*size*.85;
 if(preset==='Forest'){if(Math.abs(x)>1.5)asset('Nature',i%3===0?'Pine tree':i%3===1?'Oak tree':'Bush',x,z)}
 if(preset==='City'||preset==='Village'){const side=i%2?1:-1;asset(preset==='City'?'Buildings':'Architecture',preset==='City'?'Apartment':'House',side*size*.27,(Math.floor(i/2)%Math.max(1,Math.floor(size/4)))*4-size*.35)}
 if(preset==='Mountains')primitive('cone',[x,1,z],[3+rand()*5,3+rand()*7,3+rand()*5],'#82918a','stone');
 if(preset==='Lake'||preset==='Beach'){if(Math.abs(x)>size*.3)asset('Nature',preset==='Beach'?'Palm tree':'Reeds',x,z)}
 if(preset==='Farm')asset(i%4===0?'Buildings':'Vegetation',i%4===0?'Barn':'Garden grass',x,z);
 }
 if(['City','Village','Forest'].includes(preset))primitive('box',[0,.015,0],[2.8,.03,size],preset==='City'?'#42464b':'#bba17b',preset==='City'?'concrete':'dirt');
 if(['Lake','Beach'].includes(preset))primitive('box',[0,.025,0],[size*.55,.05,size*.85],'#589bb5');
 if(preset==='Interior'){primitive('box',[0,1.5,-size/2],[size,3,.2],'#e4d8c4','plaster');primitive('box',[-size/2,1.5,0],[.2,3,size],'#e4d8c4','plaster');for(const [n,x,z] of [['Sofa',-2,-2],['Coffee table',-2,0],['Bookshelf',2,-3],['Bed',3,2],['Lamp',0,-3]])asset('Furniture',n,x,z)}
 return {objects,background:night?'#202b48':'#b8d5dc',render:{fog:true,fogColor:night?'#202b48':'#b8d5dc',density:.012},lighting:{ambient:night?.3:.8}};
}
