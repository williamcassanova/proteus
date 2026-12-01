import {GLTFLoader} from './vendor/GLTFLoader.js';
import * as T from '../three.module.js';
export async function parseModel(buffer){
 const bytes=new Uint8Array(buffer),view=new DataView(buffer);
 let json;
 if(bytes.length>=20&&view.getUint32(0,true)===0x46546c67){const len=view.getUint32(12,true);if(len>bytes.length-20)throw Error('Invalid GLB');json=JSON.parse(new TextDecoder().decode(bytes.slice(20,20+len)))}
 else json=JSON.parse(new TextDecoder().decode(bytes));
 for(const item of [...(json.buffers||[]),...(json.images||[])])if(item.uri&&!item.uri.startsWith('data:'))throw Error('Gunakan GLB atau glTF dengan resource tertanam');
 const gltf=await new GLTFLoader().parseAsync(buffer,'');
 const root=gltf.scene;root.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true}});
 return {root,animations:gltf.animations};
}
export function modelBuffer(encoded){const raw=atob(encoded),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return bytes.buffer}
export function encodeModel(buffer){const bytes=new Uint8Array(buffer);let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(raw)}
export function populateModel(group,o){parseModel(modelBuffer(o.model)).then(({root,animations})=>{if(!group.parent)return;group.add(root);if(animations.length){const mixer=new T.AnimationMixer(root);mixer.clipAction(animations[0]).play();group.userData.draw=t=>mixer.setTime(t)}}).catch(err=>console.error('Model import',err))}
