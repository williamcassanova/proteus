import assert from 'node:assert/strict';import {cameraModes,cameraShot,cinematicPose} from '../src/cinematic-camera.mjs';
for(const mode of cameraModes){const p=cinematicPose({mode},3,[5,4,12],[0,1,0],[1,1,0]);assert.ok([...p.position,...p.target,p.fov].every(Number.isFinite))}
assert.equal(cameraShot([{start:5},{start:0}],6).start,5);assert.ok(cinematicPose({mode:'dollyZoom'},10,[5,4,12],[0,1,0]).fov>45);console.log('Cinematic camera PASS: '+cameraModes.length);
