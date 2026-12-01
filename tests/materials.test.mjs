import assert from 'node:assert/strict';
import {materialOptions,applyPreset,presets} from '../src/materials.mjs';
assert.equal(Object.keys(presets).length,7);assert.equal(materialOptions({roughness:2}).roughness,1);assert.equal(materialOptions({opacity:.5}).transparent,true);assert.equal(materialOptions(applyPreset({},'glass')).transmission,.95);assert.equal(applyPreset(applyPreset({},'neon'),'steel').emissiveIntensity,0);console.log('Material regression PASS');
