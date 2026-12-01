export const quality={low:{shadow:512,scale:.5},medium:{shadow:1024,scale:.75},high:{shadow:2048,scale:1}};
export function renderSettings(d={}){const q=quality[d.quality]||quality.high;return {...q,fog:!!d.fog,fogColor:d.fogColor||'#aab9a4',density:Number.isFinite(d.density)?Math.max(0,Math.min(.2,d.density)):.025,environment:!!d.environment}}
