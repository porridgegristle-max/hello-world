import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {topics} from '../public/content.js';
import {diagram} from '../public/diagrams.js';
import {ask} from '../public/bot.js';

test('every lesson has a matching diagram, video and captions',()=>{
  assert.equal(topics.length,10);
  for(const t of topics){
    const parts=[...diagram(t.id).matchAll(/data-part="(\d+)"/g)].map(m=>Number(m[1])).sort();
    assert.deepEqual(parts,t.parts.map((_,i)=>i),t.id);
    for(const ext of ['mp4','jpg','vtt'])assert.ok(fs.statSync(new URL(`../public/videos/${t.id}.${ext}`,import.meta.url)).size>0);
    assert.ok(t.quiz.options[t.quiz.answer]);
  }
});
test('bot opens requested media and explains electrical terms',()=>{
  assert.equal(ask('play the rewiring video').navigate.topic,'rewiring');
  assert.equal(ask('show me the bathroom diagram').navigate.section,'diagram');
  assert.match(ask('What is an RCBO?').text,/residual current/i);
});
test('bot prioritises safety and handles unknown questions',()=>{
  assert.equal(ask('my socket is sparking').urgent,true);
  assert.match(ask('Can I install a socket myself?').text,/qualified electrician/);
  assert.match(ask('weather tomorrow').text,/only answer/);
});
test('bot understands every suggested video command',()=>{
  for(const t of topics)assert.equal(ask(`Play the ${t.short.toLowerCase()} video`).navigate?.topic,t.id,t.short);
});
