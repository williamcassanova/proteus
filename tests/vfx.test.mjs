import assert from 'node:assert/strict';import {effects,particle} from '../src/vfx.mjs';
assert.equal(Object.keys(effects).length,7);for(const k of Object.keys(effects)){assert.ok(particle(k,1,2).every(Number.isFinite));assert.deepEqual(particle(k,1,2),particle(k,1,2))}console.log('VFX presets PASS: 7');
