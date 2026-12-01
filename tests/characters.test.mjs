import assert from 'node:assert/strict';import {characters,instantiateCharacter} from '../src/characters.mjs';
assert.equal(characters.length,10);assert.equal(new Set(characters.map(c=>c.name)).size,10);for(let i=0;i<10;i++){const c=instantiateCharacter(i,'c'+i,[1,0,2]);assert.equal(c.type,'character');assert.deepEqual(c.position,[1,0,2]);assert.ok(c.variant>=0&&c.variant<=2)}console.log('Character library PASS');
import {characters3D,instantiate3D} from '../src/characters.mjs';
assert.equal(characters3D.length,10);assert.equal(new Set(characters3D.map(c=>c.style)).size,9);for(let i=0;i<10;i++)assert.equal(instantiate3D(i,'rig'+i).type,'rigCharacter');console.log('3D presets PASS');
