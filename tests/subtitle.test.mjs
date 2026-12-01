import assert from 'node:assert/strict';import {parseSubtitles,subtitleAt} from '../src/subtitle.mjs';
const c=parseSubtitles('1\n00:00:01,000 --> 00:00:03,000\nHalo dunia');assert.equal(c.length,1);assert.equal(subtitleAt(c,2.1,true),'dunia');assert.equal(subtitleAt(c,0),'');console.log('Subtitle PASS');
