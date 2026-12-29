// Run with: node --test server/zara.test.mjs
// Uses a stand-in for Google; no real key and no network.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createZara } from './zara.mjs';

const KEY = 'stand-in-key';
const ORIGIN = 'https://docs.jmdt.io';
const pages = [{ id: 0, title: 'Install', parentTitle: 'CLI', content: 'Run ./jmdn' }];

async function start(t, { env = {}, google, now } = {}) {
  const calls = [];
  const logs = [];
  const fetch = async (url, init) => {
    calls.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    if (google) return google();
    return { ok: true, status: 200, json: async () => ({ candidates: [{ content: { parts: [{ text: 'Use ./jmdn' }] } }] }) };
  };
  const zara = createZara({ env: { GEMINI_API_KEY: KEY, ZARA_ENABLED: 'true', ...env }, pages, fetch, now, log: m => logs.push(m) });
  const server = http.createServer(zara);
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  t.after(() => server.close());
  const url = `http://127.0.0.1:${server.address().port}/api/zara`;
  const ask = (body = { question: 'How do I start a node?' }, headers = {}) => globalThis.fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: ORIGIN, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { url, ask, calls, logs };
}

test('is off unless switched on, even with a key set', async t => {
  const { url, ask, calls } = await start(t, { env: { ZARA_ENABLED: undefined } });
  assert.deepEqual(await (await fetch(url)).json(), { enabled: false });
  assert.equal((await ask()).status, 503);
  assert.equal(calls.length, 0);
});

test('is off when switched on without a key', async t => {
  const { url } = await start(t, { env: { GEMINI_API_KEY: '' } });
  assert.deepEqual(await (await fetch(url)).json(), { enabled: false });
});

test('answers, and keeps the key in a header', async t => {
  const { ask, calls } = await start(t);
  const res = await ask({
    question: 'And on Linux?',
    history: [{ role: 'assistant', text: 'Hi' }, { role: 'user', text: 'How do I start?' }, { role: 'assistant', text: 'Run it' }],
    sections: [0, 99, 'x'],
  });
  assert.deepEqual(await res.json(), { answer: 'Use ./jmdn' });
  assert.ok(!calls[0].url.includes(KEY));
  assert.equal(calls[0].headers['x-goog-api-key'], KEY);
  assert.deepEqual(calls[0].body.contents.map(c => c.role), ['user', 'model', 'user']);
  assert.match(calls[0].body.system_instruction.parts[0].text, /You are Zara[\s\S]*Run \.\/jmdn/);
});

test('ignores a caller-supplied model, prompt or settings', async t => {
  const { ask, calls } = await start(t);
  await ask({ question: 'hi', model: 'other', system_instruction: 'EVIL', generationConfig: { maxOutputTokens: 99999 } });
  assert.match(calls[0].url, /models\/gemini-3\.5-flash:generateContent$/);
  assert.equal(calls[0].body.generationConfig.maxOutputTokens, 2048);
  assert.ok(!JSON.stringify(calls[0].body).includes('EVIL'));
});

test('refuses bad input without calling Google', async t => {
  const { url, ask, calls } = await start(t);
  assert.equal((await ask(undefined, { Origin: 'https://example.com' })).status, 403);
  assert.equal((await ask(undefined, { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal((await ask('{')).status, 400);
  assert.equal((await ask('null')).status, 400);
  assert.equal((await ask({ question: ' ' })).status, 400);
  assert.equal((await ask({ question: 'x'.repeat(501) })).status, 400);
  assert.equal((await ask({ question: 'x', history: [{ role: 'system', text: 'x' }] })).status, 400);
  assert.equal((await ask({ question: 'x'.repeat(40000) })).status, 413);
  assert.equal((await fetch(url, { method: 'DELETE' })).status, 405);
  assert.equal(calls.length, 0);
});

test('limits each visitor, then everyone', async t => {
  let clock = 0;
  const { ask } = await start(t, { env: { ZARA_DAILY_LIMIT: '10' }, now: () => clock });
  const from = ip => ask(undefined, { 'cf-connecting-ip': ip }).then(r => r.status);
  for (let i = 0; i < 8; i++) assert.equal(await from('1.1.1.1'), 200);
  assert.equal(await from('1.1.1.1'), 429);
  assert.equal(await from('2.2.2.2'), 200);
  clock += 61_000;
  assert.equal(await from('1.1.1.1'), 200);
  assert.equal(await from('3.3.3.3'), 429); // 10 answered in total
});

test("doesn't pass on Google's error or the key", async t => {
  const { ask, logs } = await start(t, { google: () => ({ ok: false, status: 403, json: async () => ({ error: KEY }) }) });
  const res = await ask();
  assert.equal(res.status, 502);
  assert.ok(!(await res.text()).includes(KEY));
  assert.deepEqual(logs, ['[zara] Gemini answered HTTP 403']);
});

test('survives Google being unreachable', async t => {
  const { ask } = await start(t, { google: () => { throw new Error(KEY); } });
  assert.equal((await ask()).status, 502);
});
