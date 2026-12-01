export const attachmentBones=['head','spine','forearmL','forearmR','hips'];
export function attachmentAt(a,t){return !!a&&attachmentBones.includes(a.bone)&&typeof a.character==='string'&&t>=(a.start??0)&&t<(a.end??Infinity)}
export function validAttachment(a,id){return !!a&&a.character!==id&&attachmentBones.includes(a.bone)&&Array.isArray(a.offset)&&a.offset.length===3&&a.offset.every(Number.isFinite)&&Number.isFinite(a.start)&&Number.isFinite(a.end)&&a.end>a.start}
