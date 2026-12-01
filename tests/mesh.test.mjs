import assert from 'node:assert/strict';
import {cube,extrude,triangles,moveVertex,edges,subdivide,translateEdge} from '../src/mesh-model.mjs';
const c=cube();assert.equal(edges(c).length,12);assert.equal(triangles(c).length,36);const s=subdivide(c);assert.equal(s.vertices.length,26);assert.equal(s.faces.length,24);assert.equal(edges(s).length,48);assert.equal(extrude(c,1,.5).vertices[8][2],1);assert.equal(moveVertex(c,0,0,2).vertices[0][0],2);const e=edges(c)[0];assert.equal(translateEdge(c,0,1,2).vertices[e[0]][1],c.vertices[e[0]][1]+2);assert.equal(c.vertices.length,8);console.log('Mesh regression PASS');
import {smoothSubdivision,mirror,evaluateModifiers} from '../src/mesh-model.mjs';
const smooth=smoothSubdivision(c);assert.equal(smooth.vertices.length,26);assert.equal(smooth.faces.length,24);assert.ok(Math.abs(smooth.vertices[0][0]+5/18)<1e-9);assert.equal(mirror(c).faces.length,12);assert.equal(evaluateModifiers(c,[{type:'subdivision',enabled:false}]).vertices.length,8);console.log('Modifier regression PASS');
import {transformComponents} from '../src/mesh-model.mjs';
const moved=transformComponents(c,'face',[0,1],0,.3,.25);assert.equal(moved.vertices[0][0],-.25);assert.equal(moved.vertices[4][0],-.25);assert.equal(c.vertices[0][0],-.5);assert.equal(transformComponents(c,'vertex',[0,0],0,1).vertices[0][0],.5);console.log('Transform regression PASS');
