import assert from 'node:assert/strict';import {renderSettings} from '../src/render-settings.mjs';
assert.equal(renderSettings({quality:'low'}).shadow,512);assert.equal(renderSettings({quality:'medium'}).shadow,1024);assert.equal(renderSettings({density:5}).density,.2);assert.equal(renderSettings({environment:true}).environment,true);console.log('Render settings PASS');
