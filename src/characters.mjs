export const characters=[
 ['Camper Blue','#66899b',0,'#59402e'],['Camper Orange','#b97955',1,'#29262a'],['Camper Green','#71865a',2,'#855333'],
 ['Explorer','#b59a52',1,'#65432e'],['Student','#7865a6',0,'#29262a'],['Artist','#bd6988',2,'#a14d32'],['Engineer','#547f83',0,'#525052'],['Athlete','#ad514b',1,'#34241e'],['Traveler','#5473ad',2,'#dfc581'],['Scientist','#d5dce1',1,'#77777d']
].map(([name,color,variant,hairColor])=>({name,color,variant,hairColor}));
export function instantiateCharacter(index,id,position=[0,0,0]){const c=characters[index];if(!c)throw Error('Unknown character');return {...c,id,type:'character',position:[...position],scale:[1,1,1],walk:false}}
export const characters3D=[
 ['Casual Human','#547fa6','human','#59402e'],['Explorer 3D','#a58a53','hat','#62432e'],['Robot','#849ca9','robot','#344653'],['Astronaut','#e5e7eb','helmet','#465b78'],['Knight','#8d969f','armor','#414b55'],['Worker','#db963e','hat','#d5aa39'],['Scientist 3D','#e2e5e8','glasses','#66666b'],['Ninja','#363344','hood','#262530'],['Alien','#7da969','alien','#527c47'],['Voxel Hero','#6d87b5','voxel','#805333']
].map(([name,color,style,hairColor])=>({name,color,style,hairColor}));
export function instantiate3D(index,id,position=[0,0,0]){const c=characters3D[index];if(!c)throw Error('Unknown 3D character');return {...c,id,type:'rigCharacter',position:[...position],scale:[1,1,1],motion:'idle'}}
