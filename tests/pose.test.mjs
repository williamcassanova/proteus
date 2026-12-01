import assert from 'node:assert/strict';import {poseAt,setBoneKey,boneNames} from '../src/pose.mjs';
let o={pose:{head:[0,0,0]}};o.boneTracks=setBoneKey(o,'head',0,[0,0,0]);o.boneTracks=setBoneKey(o,'head',2,[0,2,0]);assert.deepEqual(poseAt(o,1).head,[0,1,0]);assert.equal(boneNames.length,11);assert.throws(()=>setBoneKey(o,'bad',0,[0,0,0]));console.log('Pose regression PASS');
