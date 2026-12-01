import {applyOperations} from './agent-ops.mjs';
export function validatePlugin(p){
 if(!p||p.apiVersion!==1||typeof p.id!=='string'||!/^[-a-z0-9.]{1,80}$/.test(p.id)||typeof p.name!=='string'||p.name.length>100)throw Error('Invalid plugin manifest');
 if(!Array.isArray(p.tools)||p.tools.length>30)throw Error('Invalid tools');
 for(const t of p.tools){if(typeof t.name!=='string'||!Array.isArray(t.operations)||t.operations.length>100)throw Error('Invalid tool');if(t.operations.some(o=>!['add','set','preset','key'].includes(o.action)))throw Error('Unsupported operation')}
 return structuredClone(p)
}
export function runPlugin(scene,p,index){const plugin=validatePlugin(p);if(!plugin.tools[index])throw Error('Unknown tool');return applyOperations(scene,plugin.tools[index].operations)}
