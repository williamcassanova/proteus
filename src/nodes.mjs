export function evaluateGraph(graph){
 const nodes=new Map(graph.nodes.map(n=>[n.id,n])),cache=new Map(),active=new Set();
 if(nodes.size!==graph.nodes.length||nodes.size>128)throw Error('Invalid graph size or duplicate ID');
 function get(id){if(cache.has(id))return cache.get(id);if(active.has(id))throw Error('Node cycle');const n=nodes.get(id);if(!n)throw Error('Missing node '+id);active.add(id);
 const input=(k,d)=>n.inputs?.[k]?get(n.inputs[k]):d;let v;
 switch(n.type){case 'number':v=Number(n.value);break;case 'color':v=n.value;if(!/^#[0-9a-f]{6}$/i.test(v))throw Error('Invalid color');break;case 'add':v=input('a',0)+input('b',0);break;case 'multiply':v=input('a',1)*input('b',1);break;case 'clamp':v=Math.max(0,Math.min(1,input('a',0)));break;case 'material':v={color:input('color','#ffffff'),roughness:input('roughness',.5),metalness:input('metalness',0),emissive:input('emissive','#000000'),emissiveIntensity:input('intensity',0)};if(typeof v.color!=='string'||typeof v.emissive!=='string'||![v.roughness,v.metalness,v.emissiveIntensity].every(Number.isFinite))throw Error('Invalid material socket type');break;default:throw Error('Unknown node type')}
 if(typeof v==='number'&&!Number.isFinite(v))throw Error('Invalid numeric output');active.delete(id);cache.set(id,v);return v}
 const result=get(graph.output);if(nodes.get(graph.output)?.type!=='material')throw Error('Material output required');return result
}
export function defaultGraph(){return {output:'out',nodes:[{id:'color',type:'color',value:'#8265cf'},{id:'rough',type:'number',value:.4},{id:'out',type:'material',inputs:{color:'color',roughness:'rough'}}]}}
