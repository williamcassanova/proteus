import assert from 'node:assert/strict';import {postPresets,postSettings} from '../src/postfx.mjs';
assert.equal(Object.keys(postPresets).length,4);assert.equal(postSettings({grain:5}).grain,.2);assert.equal(postSettings({contrast:-1}).contrast,0);for(const p of Object.values(postPresets))assert.deepEqual(postSettings(p),{enabled:false,...p});console.log('Post FX PASS: 4 presets');
