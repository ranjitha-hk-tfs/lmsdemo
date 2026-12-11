import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { retrievePrd, answerPrd, installChat } from '../server/chat.js';

test('MCP retrieves actual PRD pages without accepting a path', async () => {
  const result = await retrievePrd('MVP deferred features');
  assert.equal(result.document, 'LMSPRD.pdf');
  assert.ok(result.passages.length);
  assert.ok(result.passages.every(p => Number.isInteger(p.page) && p.text.length));
});

test('model output is constrained to retrieved page references', async () => {
  const fetchImpl = async () => ({ ok: true, json: async () => ({ choices: [{ message: { content: JSON.stringify({ answer: 'Example', pages: [99] }) } }] }) });
  await assert.rejects(answerPrd('test', [{ page: 1, text: 'example' }], { apiKey: 'test', model: 'test', fetchImpl }));
  await assert.rejects(answerPrd('test', [], { apiKey: '', model: '' }), /MODEL_UNAVAILABLE/);
});

test('chat validates requests and handles retrieval and model failures', async () => {
  const app = express(); app.use(express.json());
  installChat(app, { retrieve: async question => { if (question === 'failure') throw Error('private'); return { passages: question === 'none' ? [] : [{ page: 1, text: 'draft' }] }; }, modelConfigured: () => true, answer: async () => { throw Error('secret'); } });
  const server = app.listen(0, '127.0.0.1'); await new Promise(resolve => server.once('listening', resolve));
  const url = `http://127.0.0.1:${server.address().port}/api/prd-chat`;
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  try {
    assert.equal((await post({ question: '' })).status, 400);
    assert.equal((await post({ question: 'test', path: 'private' })).status, 400);
    assert.equal((await post({ question: 'failure' })).status, 503);
    assert.match((await (await post({ question: 'none' })).json()).answer, /not provide enough/);
    const model = await post({ question: 'test' }); assert.equal(model.status, 503); assert.doesNotMatch(JSON.stringify(await model.json()), /secret/);
  } finally { await new Promise(resolve => server.close(resolve)); }
});

test('without a model, chat returns actual PRD excerpts with page references', async () => {
  const app = express(); app.use(express.json()); installChat(app, { modelConfigured: () => false });
  const server = app.listen(0, '127.0.0.1'); await new Promise(resolve => server.once('listening', resolve));
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/prd-chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: 'What features are deferred from the MVP?' }) });
    const data = await response.json();
    assert.equal(response.status, 200); assert.match(data.answer, /not configured/);
    assert.equal(data.extracts[0].page, 2); assert.match(data.extracts[0].text, /Live classes/); assert.match(data.extracts[0].text, /deferred/);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
