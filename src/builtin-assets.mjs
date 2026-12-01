const part=(type,position,scale,color,kind,rotation)=>({type,position,scale,color,...(kind?{surface:{kind,repeat:[2,2]}}:{}),...(rotation?{rotation}:{})});
const box=(p,s,c,k)=>part('box',p,s,c,k);
const wood='#956a46',wall='#e3d5bf',metal='#555c65';
export const catalog={
 Nature:{
 'Oak tree':[part('cylinder',[0,1,0],[.25,2,.25],wood,'bark'),part('sphere',[0,2.7,0],[1.5,1.3,1.5],'#527d3c','leaf'),part('sphere',[.6,2.3,0],[.9,.8,.9],'#72954b','leaf')],
 'Pine tree':[part('cylinder',[0,.8,0],[.2,1.6,.2],wood,'bark'),...Array.from({length:3},(_,i)=>part('cone',[0,1.4+i*.7,0],[1.4-i*.35,1.5,1.4-i*.35],'#416d48','leaf'))],
 'Bush':[part('sphere',[0,.4,0],[1,.8,.8],'#527a40','leaf')],
 'Rock':[part('sphere',[0,.3,0],[1,.6,.8],'#85847e','stone')],
 'Flower':[part('cylinder',[0,.2,0],[.035,.4,.035],'#527d3c'),part('sphere',[0,.43,0],[.23,.13,.23],'#eab65a')]},
 Architecture:{
 'House':[box([0,1.25,0],[3,2.5,3],wall,'plaster'),part('cone',[0,3,0],[2.5,1.5,2.5],'#a14e38','tile'),box([0,.9,1.52],[.7,1.8,.08],wood,'wood'),box([1,1.5,1.53],[.65,.65,.08],'#83b8cc')],
 'Brick wall':[box([0,1,0],[3,2,.2],'#a96b50','brick')],
 'Concrete wall':[box([0,1,0],[3,2,.2],'#a5a4a0','concrete')],
 'Window':[box([0,1,0],[1.2,1.2,.12],wood,'wood'),box([0,1,.08],[1,.98,.08],'#8abed0')],
 'Door':[box([0,1,0],[.9,2,.12],wood,'wood'),part('sphere',[.32,1,.1],[.08,.08,.08],'#c9aa64')],
 'Floor tile':[box([0,.04,0],[3,.08,3],'#c6c0b6','tile')]},
 Furniture:{
 'Table':[box([0,.85,0],[1.5,.12,.85],wood,'wood'),...[-.6,.6].flatMap(x=>[-.3,.3].map(z=>box([x,.4,z],[.1,.8,.1],wood,'wood')))],
 'Chair':[box([0,.5,0],[.55,.1,.55],wood,'wood'),box([0,.85,-.24],[.55,.65,.09],wood,'wood'),...[-.2,.2].flatMap(x=>[-.2,.2].map(z=>box([x,.24,z],[.07,.48,.07],wood,'wood')))],
 'Bed':[box([0,.25,0],[1.4,.5,2.1],wood,'wood'),box([0,.55,0],[1.35,.2,2],'#e8e3d8','fabric'),box([0,.7,-.65],[.65,.15,.45],'#fff5e6','fabric'),box([0,.7,-1],[1.4,1.4,.12],wood,'wood')],
 'Sofa':[box([0,.3,0],[2,.6,.85],'#6e8294','fabric'),box([0,.8,-.36],[2,.8,.2],'#6e8294','fabric'),...[-.9,.9].map(x=>box([x,.65,0],[.2,.5,.85],'#6e8294','fabric'))],
 'Cabinet':[box([0,.9,0],[1.1,1.8,.5],wood,'wood'),...[-.27,.27].map(x=>box([x,.9,.27],[.51,1.65,.05],'#b78c62','wood'))],
 'Bookshelf':[...[-.55,.55].map(x=>box([x,1,0],[.1,2,.4],wood,'wood')),...[.1,.7,1.3,1.95].map(y=>box([0,y,0],[1.1,.1,.4],wood,'wood'))],
 'Lamp':[part('cylinder',[0,.05,0],[.35,.1,.35],metal),part('cylinder',[0,.8,0],[.05,1.5,.05],metal),part('cone',[0,1.55,0],[.45,.4,.45],'#ead7aa','fabric')]},
 Outdoor:{
 'Fence':[...[-.9,0,.9].map(x=>box([x,.6,0],[.12,1.2,.12],wood,'wood')),...[.35,.85].map(y=>box([0,y,0],[2,.12,.1],wood,'wood'))],
 'Bench':[box([0,.5,0],[1.6,.12,.5],wood,'wood'),box([0,.85,-.2],[1.6,.4,.1],wood,'wood'),...[-.6,.6].map(x=>box([x,.25,0],[.12,.5,.45],metal))],
 'Street lamp':[part('cylinder',[0,1.5,0],[.08,3,.08],metal),box([0,3,0],[.45,.2,.45],'#f6d98c')],
 'Road':[box([0,.02,0],[3,.04,6],'#44474a','concrete'),...[ -2,0,2].map(z=>box([0,.05,z],[.08,.01,.9],'#eee'))]}
};
export function instantiateBuiltin(category,name,id,origin=[0,0,0]){const parts=catalog[category]?.[name];if(!parts)throw Error('Unknown asset');return [{id,type:'group',name,position:origin.slice(),rotation:[0,0,0],scale:[1,1,1],assetRoot:true},...parts.map((p,i)=>({...structuredClone(p),id:id+'_'+i,parent:id,name:name+' '+(i+1),position:p.position.slice(),...(category==='Animals'?{animal:{kind:name,index:i,motion:'idle',local:p.position}}:{})}))]}
export const surfaces=['grass','leaf','bark','stone','dirt','wood','brick','plaster','concrete','tile','fabric'];
const b=(p,s,c,k='wood')=>box(p,s,c,k);
const ball=(p,s,c,k)=>part('sphere',p,s,c,k);
const pole=(p,s,c,k)=>part('cylinder',p,s,c,k);
Object.assign(catalog.Nature,{
 'Mushroom':[pole([0,.15,0],[.1,.3,.1],'#e7d5b5'),ball([0,.35,0],[.4,.18,.4],'#ad5840')],
 'Cactus':[pole([0,.7,0],[.3,1.4,.3],'#527c46'),pole([.25,.65,0],[.15,.6,.15],'#527c46')],
 'Log':[part('cylinder',[0,.25,0],[.4,1.6,.4],wood,'bark',[0,0,Math.PI/2])],
 'Boulder':[ball([0,.6,0],[1.6,1.2,1.3],'#797b78','stone')],
 'Reeds':Array.from({length:7},(_,i)=>pole([(i%3-1)*.12,.35,Math.floor(i/3)*.12],[.035,.7,.035],'#788a43')),
 'Palm tree':[pole([0,1.5,0],[.2,3,.2],wood,'bark'),...Array.from({length:6},(_,i)=>part('sphere',[Math.cos(i*Math.PI/3)*.65,3,Math.sin(i*Math.PI/3)*.65],[1.4,.16,.35],'#528344','leaf',[0,-i*Math.PI/3,0]))]
});
Object.assign(catalog.Architecture,{
 'Column':[pole([0,1,0],[.35,2,.35],'#c8c2b5','concrete'),b([0,.1,0],[.6,.2,.6],'#bbb5a9','stone')],
 'Stairs':Array.from({length:5},(_,i)=>b([0,(i+1)*.12,i*.3],[1.2,(i+1)*.24,.3],'#aaa49a','concrete')),
 'Wood wall':[b([0,1,0],[3,2,.2],wood)],
 'Roof panel':[part('box',[0,1,0],[3,.15,2],'#a4513b','tile',[.4,0,0])],
 'Shop stall':[b([0,.5,0],[1.8,1,.8],wood),...[-.8,.8].map(x=>b([x,1.5,0],[.1,2,.1],wood)),b([0,2.4,0],[2,.15,1.2],'#c05c43','fabric')],
 'Tower':[b([0,2,0],[1.6,4,1.6],'#b1a99c','stone'),b([0,4,0],[2,.3,2],'#88847b','stone')]
});
Object.assign(catalog.Furniture,{
 'Desk':[...catalog.Furniture.Table,b([.5,.55,0],[.4,.5,.65],wood)],
 'Stool':[pole([0,.5,0],[.55,.12,.55],wood,'wood'),pole([0,.24,0],[.12,.48,.12],wood)],
 'Coffee table':[b([0,.45,0],[1,.1,.6],wood),...[-.4,.4].map(x=>b([x,.2,0],[.1,.4,.5],wood))],
 'TV':[b([0,.75,0],[1.4,.8,.1],'#24262a','concrete'),b([0,.75,.06],[1.28,.68,.02],'#415568','concrete'),b([0,.28,0],[.6,.1,.3],metal)],
 'Refrigerator':[b([0,.9,0],[.75,1.8,.75],'#e1e3e4','concrete'),b([.25,1,.39],[.06,.5,.08],metal)],
 'Kitchen counter':[b([0,.45,0],[1.5,.9,.65],wood),b([0,.94,0],[1.6,.08,.72],'#a9a6a1','stone')],
 'Rug':[b([0,.015,0],[2,.03,1.3],'#a45e62','fabric')],
 'Plant pot':[pole([0,.2,0],[.4,.4,.4],'#b66c49'),ball([0,.65,0],[.6,.7,.6],'#527b43','leaf')],
 'Nightstand':[b([0,.3,0],[.55,.6,.5],wood),b([0,.4,.27],[.45,.06,.05],metal)],
 'Mirror':[b([0,.8,0],[.8,1.5,.08],wood),b([0,.8,.05],[.7,1.4,.03],'#a4c3cd','concrete')]
});
Object.assign(catalog.Outdoor,{
 'Trash bin':[pole([0,.4,0],[.5,.8,.5],'#52695b'),pole([0,.82,0],[.55,.08,.55],metal)],
 'Planter':[b([0,.25,0],[1,.5,.6],wood),ball([0,.65,0],[.9,.6,.55],'#64834b','leaf')],
 'Traffic cone':[part('cone',[0,.35,0],[.4,.7,.4],'#ef8239'),b([0,.04,0],[.5,.08,.5],metal)],
 'Bridge':[b([0,.3,0],[2,.2,4],wood),...[-.9,.9].map(x=>b([x,.8,0],[.1,.1,4],wood))],
 'Signpost':[pole([0,.8,0],[.1,1.6,.1],wood),b([0,1.5,0],[.8,.35,.08],wood)],
 'Tent':[part('cone',[0,.8,0],[1.7,1.6,1.7],'#c49a55','fabric')]
});
catalog.Props={
 'Book':[b([0,.08,0],[.4,.16,.6],'#704f86','fabric'),b([0,.08,.02],[.37,.11,.56],'#eee5d5','plaster')],
 'Crate':[b([0,.4,0],[.8,.8,.8],wood)],
 'Barrel':[pole([0,.5,0],[.65,1,.65],wood,'wood'),... [.2,.8].map(y=>pole([0,y,0],[.69,.08,.69],metal))],
 'Cup':[pole([0,.12,0],[.22,.24,.22],'#e2e0d8')],
 'Laptop':[b([0,.05,0],[.65,.1,.45],metal),part('box',[0,.28,-.2],[.65,.45,.05],'#353c48',null,[-.2,0,0])],
 'Monitor':[b([0,.6,0],[.9,.55,.1],'#303741','concrete'),pole([0,.23,0],[.09,.4,.09],metal),b([0,.04,0],[.5,.08,.3],metal)],
 'Clock':[part('cylinder',[0,.5,0],[.6,.08,.6],'#e8e0ce',null,[Math.PI/2,0,0]),b([0,.62,.05],[.025,.23,.025],metal)],
 'Vase':[pole([0,.3,0],[.3,.6,.3],'#688a9a')],
 'Basket':[pole([0,.2,0],[.5,.4,.5],wood,'fabric')],
 'Suitcase':[b([0,.35,0],[.65,.7,.3],'#596b83','fabric'),b([0,.74,0],[.25,.08,.08],metal)]
};
catalog.Transport={
 'Car':[b([0,.45,0],[1.5,.55,2.7],'#537caa','concrete'),b([0,.9,-.15],[1.25,.5,1.3],'#9bc2d1'),...[-.8,.8].flatMap(x=>[-.8,.8].map(z=>part('cylinder',[x,.3,z],[.5,.2,.5],'#292929',null,[0,0,Math.PI/2])))],
 'Truck':[b([0,.55,0],[1.7,.65,3.5],metal),b([0,1.15,1],[1.6,1.1,1.2],'#b75c45'),b([0,1.2,-.7],[1.6,1.2,1.8],'#d0c8b6'),...[-.9,.9].flatMap(x=>[-1,1].map(z=>part('cylinder',[x,.35,z],[.65,.25,.65],'#292929',null,[0,0,Math.PI/2])))],
 'Boat':[b([0,.25,0],[1.2,.5,2.5],wood),b([0,.55,0],[1.1,.1,.4],wood)],
 'Cart':[b([0,.5,0],[1,.15,1.4],wood),...[-.6,.6].map(x=>part('cylinder',[x,.35,0],[.65,.15,.65],metal,null,[0,0,Math.PI/2]))]
};
function quadruped(c,head,ear, size=1){return [ball([0,.65*size,0],[.65*size,.65*size,1.1*size],c),ball([0,.95*size,.65*size],[.48*size,.48*size,.48*size],head),...[-1,1].flatMap(x=>[-1,1].map(z=>pole([x*.22*size,.28*size,z*.36*size],[.13*size,.56*size,.13*size],c))),...[-1,1].map(x=>ball([x*.16*size,1.2*size,.65*size],[.15*size,ear*size,.14*size],head)),...[-1,1].map(x=>ball([x*.11*size,1*size,.87*size],[.045*size,.045*size,.045*size],'#222222'))]}
catalog.Animals={
 Cat:quadruped('#bc8757','#bc8757',.25,.65),
 Dog:quadruped('#956e4e','#b58a60',.32,.85),
 Rabbit:quadruped('#e3ddd1','#e3ddd1',.55,.5),
 Cow:[...quadruped('#eee7dc','#eee7dc',.15,1.5),ball([.43,1,-.2],[.2,.45,.5],'#39332e'),ball([0,1.2,1.25],[.55,.3,.3],'#d6a6a0')],
 Sheep:[...quadruped('#ddd7c9','#5b5149',.15),ball([0,.75,0],[.85,.85,1.2],'#eee8db')],
 Pig:[...quadruped('#d99a98','#d99a98',.22),ball([0,.9,.88],[.28,.22,.18],'#eab5b1')],
 Horse:[...quadruped('#80573e','#80573e',.25,1.6),ball([0,1.7,.65],[.45,.9,.5],'#80573e')],
 Chicken:[ball([0,.4,0],[.5,.6,.65],'#eee5d4'),ball([0,.8,.25],[.3,.3,.3],'#eee5d4'),part('cone',[0,.8,.45],[.14,.2,.14],'#e9a43e',null,[Math.PI/2,0,0]),...[-1,1].map(x=>pole([x*.12,.12,0],[.04,.24,.04],'#d8a04a'))],
 Duck:[ball([0,.35,0],[.55,.45,.8],'#e9d483'),ball([0,.65,.3],[.32,.32,.32],'#e9d483'),b([0,.6,.52],[.25,.09,.25],'#e3a34c',null)],
 Fish:[ball([0,.3,0],[.4,.5,.85],'#5e9bb3'),part('cone',[0,.3,-.5],[.45,.4,.15],'#497e99',null,[-Math.PI/2,0,0])],
 Turtle:[ball([0,.25,0],[.7,.4,.9],'#527a49'),ball([0,.2,.55],[.25,.25,.3],'#8ba65d'),...[-1,1].flatMap(x=>[-1,1].map(z=>ball([x*.35,.12,z*.25],[.25,.15,.25],'#8ba65d')))],
 Butterfly:[pole([0,.5,0],[.05,.3,.05],'#343039'),...[-1,1].map(x=>ball([x*.22,.5,0],[.45,.35,.06],'#bd79bd'))]
};
catalog.Food={Apple:[ball([0,.15,0],[.3,.3,.3],'#c84e45'),pole([0,.32,0],[.025,.1,.025],wood)],Orange:[ball([0,.15,0],[.3,.3,.3],'#e99832')],Bread:[ball([0,.15,0],[.65,.3,.4],'#bb8952')],Cake:[pole([0,.2,0],[.65,.4,.65],'#e3b0ad'),pole([0,.42,0],[.65,.06,.65],'#f5e6d4')],Plate:[pole([0,.04,0],[.55,.08,.55],'#e5e4df')],Bottle:[pole([0,.25,0],[.2,.5,.2],'#679e8c'),pole([0,.55,0],[.09,.12,.09],'#dad9ce')]};
catalog.Electronics={Phone:[b([0,.08,0],[.16,.05,.3],'#30343c',null)],Keyboard:[b([0,.04,0],[.65,.08,.24],'#343740',null),...Array.from({length:24},(_,i)=>b([(i%8-3.5)*.07,.09,(Math.floor(i/8)-1)*.06],[.055,.025,.045],'#777b80',null))],Speaker:[b([0,.3,0],[.35,.6,.3],metal,null),ball([0,.35,.16],[.24,.24,.04],'#24252a')],Camera:[b([0,.2,0],[.4,.3,.22],metal,null),ball([0,.2,.18],[.22,.22,.18],'#293e50')]};
catalog.Vegetation={Hedge:[ball([0,.5,0],[2,1,.7],'#557c42','leaf')], 'Garden grass':Array.from({length:12},(_,i)=>part('cone',[(i%4-1.5)*.13,.15,(Math.floor(i/4)-1)*.13],[.09,.3,.09],'#739449')), 'Flower bed':[b([0,.1,0],[1,.2,.7],wood),...Array.from({length:6},(_,i)=>ball([(i%3-1)*.25,.3,(Math.floor(i/3)-.5)*.3],[.2,.2,.2],i%2?'#e4b64d':'#c66c8e'))]};
catalog.Buildings={ 'Apartment':[b([0,2,0],[2.5,4,2],wall,'plaster'),...Array.from({length:9},(_,i)=>b([(i%3-1)*.7,.7+Math.floor(i/3)*1.2,1.02],[.45,.6,.06],'#7aa4b5',null))], 'Barn':[b([0,1,0],[3,2,3],'#a45a46','wood'),part('cone',[0,2.6,0],[2.5,1.3,2.5],'#634b40','tile')], 'Greenhouse':[b([0,1,0],[2,2,3],'#a3c6b9',null),...[-1,1].flatMap(x=>[-1,1].map(z=>pole([x*.95,1,z*1.45],[.08,2,.08],metal)))]};

// Detailed stylized animals, facing +Z. Distinct silhouettes and facial features.
function mammal({body='#b98a62',belly='#e4c5a0',size=1,length=1.1,height=.65,head=.46,ear='point',tail='long',snout=.22,hoof=false}={}){
 const a=[ball([0,height,0],[.62,.58,length],body),ball([0,height-.12,.08],[.49,.39,length*.83],belly),ball([0,height+.24,length*.48],[head,head,head],body),ball([0,height+.16,length*.48+head*.43],[head*.72,head*.45,snout],belly),ball([0,height+.22,length*.48+head*.43+snout*.43],[.11,.075,.06],'#48322e')];
 for(const x of [-1,1]){
 a.push(ball([x*head*.29,height+.31,length*.48+head*.39],[.085,.095,.055],'#f6e8d6'),ball([x*head*.29,height+.31,length*.48+head*.44],[.046,.063,.025],'#242526'));
 const ep=[x*head*.35,height+.24+head*.48,length*.48];a.push(ear==='point'?part('cone',ep,[.19,.28,.16],body):ball(ep,[.16,ear==='long'?.55:.24,.13],body));
 for(const z of [-length*.31,length*.31]){a.push(ball([x*.21,height-.17,z],[.23,.34,.26],body),pole([x*.21,(height-.28)/2,z],[.12,height-.28,.13],body),ball([x*.21,.065,z+.04],[.17,.13,.23],hoof?'#453a32':belly))}
 }
 if(tail==='long')for(let i=0;i<5;i++)a.push(ball([0,height+.04+i*.09,-length*.48-i*.105],[.15-i*.014,.18,.22],body));
 else a.push(ball([0,height+.1,-length*.53],[.22,.23,.25],belly));
 return a.map(p=>({...p,position:p.position.map(v=>v*size),scale:p.scale.map(v=>v*size)}))
}
Object.assign(catalog.Animals,{
 Cat:mammal({body:'#b77b46',belly:'#f1d2a8',size:.65,head:.46}),
 Dog:mammal({body:'#96633e',belly:'#d8b78b',size:.85,ear:'round',snout:.32}),
 Rabbit:mammal({body:'#c9c0b5',belly:'#eee5da',size:.55,ear:'long',tail:'short',length:.8}),
 Pig:mammal({body:'#c98980',belly:'#e9aaa0',ear:'point',tail:'short',head:.53,snout:.28}),
 Cow:mammal({body:'#e5ded0',belly:'#b9a99a',size:1.5,height:.92,length:1.45,head:.5,ear:'round',hoof:true,snout:.32}),
 Sheep:mammal({body:'#d8cfc0',belly:'#eee7d9',ear:'round',tail:'short',hoof:true}),
 Horse:mammal({body:'#815238',belly:'#aa7955',size:1.6,height:1.15,length:1.35,head:.44,hoof:true,snout:.36})
});
for(const [name,c] of [['Chicken','#f1e6d2'],['Duck','#d6b85c']]){
 const a=catalog.Animals[name];for(const x of [-1,1]){a.push(ball([x*.15,name==='Chicken'?.83:.69,.36],[.06,.06,.05],'#252525'),ball([x*.22,.39,0],[.14,.32,.48],c));if(name==='Duck')a.push(b([x*.12,.055,.12],[.16,.07,.23],'#d9913b'))}if(name==='Chicken')for(let i=0;i<3;i++)a.push(ball([0,.97-i*.015,.16+i*.09],[.08,.15,.09],'#b84236'))
}
function detailedHouse(color='#d8c5a8',roof='#934a37'){
 const a=[b([0,.12,0],[3.3,.24,3.3],'#827d70','stone'),b([0,1.35,0],[3,2.4,3],color,'plaster')];
 for(const x of [-1,1]){a.push(part('box',[x*.8,2.94,0],[1.92,.17,3.5],roof,'tile',[0,0,-x*.46]));for(const z of [-1,1])a.push(b([x*1.48,1.35,z*1.48],[.13,2.4,.13],wood,'wood'))}
 a.push(b([0,3.37,0],[.18,.16,3.55],roof,'tile'),b([0,1.02,1.53],[.85,1.85,.12],wood,'wood'),b([0,.1,1.8],[1.1,.18,.55],'#9a9383','stone'),ball([.29,1.02,1.62],[.07,.07,.07],'#d4b16a'),b([.9,3.05,-.7],[.4,1.25,.45],'#a66c54','brick'));
 for(const x of [-.95,.95]){a.push(b([x,1.65,1.54],[.72,.85,.12],wood,'wood'),b([x,1.65,1.61],[.59,.72,.04],'#7299a9'),b([x,1.65,1.65],[.055,.72,.035],wood),b([x,1.65,1.65],[.59,.055,.035],wood),b([x,1.18,1.64],[.83,.1,.22],wood))}
 return a
}
catalog.Architecture.House=detailedHouse();
catalog.Buildings.Barn=detailedHouse('#a65d49','#59443a');

// Architectural and prop detail pass.
for(const [name,parts] of Object.entries(catalog.Furniture)){
 if(name==='Chair'||name==='Table'||name==='Desk'){
 const w=name==='Chair'?.55:1.5,z=name==='Chair'?.55:.85,y=name==='Chair'?.38:.72;
 for(const side of [-1,1])parts.push(b([side*(w/2-.08),y,0],[.065,.09,z-.1],wood,'wood'));
 }
}
catalog.Furniture.Sofa=[
 b([0,.28,0],[1.85,.3,.82],'#46576b','fabric'),
 b([0,.68,-.32],[1.85,.65,.24],'#52677e','fabric'),
 ...[-.86,.86].map(x=>b([x,.58,0],[.22,.48,.84],'#46576b','fabric')),
 ...[-.5,0,.5].flatMap(x=>[b([x,.48,.08],[.48,.16,.64],'#71859a','fabric'),b([x,.77,-.17],[.48,.48,.17],'#657b92','fabric')]),
 ...[-.75,.75].flatMap(x=>[-.3,.3].map(z=>b([x,.08,z],[.12,.16,.12],wood,'wood')))
];
catalog.Furniture.Bed=[
 b([0,.27,0],[1.55,.3,2.15],wood,'wood'),b([0,.55,0],[1.45,.25,2.05],'#e7dfce','fabric'),
 b([0,.8,-1.03],[1.6,1,.15],wood,'wood'),b([0,.71,.32],[1.46,.12,1.36],'#557b83','fabric'),
 ...[-.36,.36].map(x=>ball([x,.75,-.68],[.62,.18,.43],'#f2eee4','fabric')),
 ...[-.65,.65].flatMap(x=>[-.9,.9].map(z=>b([x,.1,z],[.12,.2,.12],wood,'wood')))
];
for(const name of ['Car','Truck']){
 const a=catalog.Transport[name],truck=name==='Truck',w=truck?1.7:1.5,l=truck?3.5:2.7;
 for(const x of [-1,1]){
 a.push(b([x*w*.32,.55,l/2+.02],[.32,.17,.08],'#f4e5b4'),b([x*w*.32,.55,-l/2-.02],[.25,.14,.08],'#a63b32'));
 for(const z of truck?[-1,1]:[-.8,.8])a.push(part('cylinder',[x*(truck?1.03:.92),truck?.35:.3,z],[.29,.07,.29],'#a9adb0',null,[0,0,Math.PI/2]));
 }
 a.push(b([0,.32,l/2+.04],[w,.13,.12],metal),b([0,.32,-l/2-.04],[w,.13,.12],metal),b([0,.52,l/2+.06],[.52,.15,.04],'#30343a'));
}
for(const name of ['Oak tree','Pine tree']){
 const a=catalog.Nature[name];
 if(name==='Oak tree')for(let i=0;i<7;i++){const t=i*2.39996;a.push(ball([Math.cos(t)*.65,2.45+(i%3)*.28,Math.sin(t)*.65],[.75,.65,.75],['#466e38','#628448','#78994f'][i%3],'leaf'))}
 else for(let i=0;i<3;i++)a.push(part('cone',[0,1.25+i*.7,0],[1.5-i*.35,.55,1.5-i*.35],['#355b3c','#416d48','#527e50'][i],'leaf'));
}
catalog.Props.Crate=[b([0,.4,0],[.78,.78,.78],wood,'wood'),...[-.39,.39].flatMap(x=>[-.39,.39].map(z=>b([x,.4,z],[.09,.8,.09],'#795436','wood'))),...[-.39,.39].flatMap(z=>[.12,.68].map(y=>b([0,y,z],[.8,.12,.06],'#b0875e','wood')))];
catalog.Props.Cup=[pole([0,.12,0],[.24,.24,.24],'#e1ded4'),pole([0,.245,0],[.19,.012,.19],'#594335'),...Array.from({length:7},(_,i)=>ball([.13+Math.sin(i*Math.PI/6)*.09,.12+Math.cos(i*Math.PI/6)*.085,0],[.045,.045,.045],'#e1ded4'))];
