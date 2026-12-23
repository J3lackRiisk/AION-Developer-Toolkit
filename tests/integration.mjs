import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const publish = resolve(process.argv[2] || 'artifacts/app');
const model = process.env.AION_TEST_REAL_MODEL || 'test-small';
const dir = await mkdtemp(join(tmpdir(), 'aion-e2e-'));
const fake = createServer(async (req, res) => {
  res.setHeader('content-type', 'application/json');
  if (req.url === '/api/tags') return res.end(JSON.stringify({ models: [{ name: model, size: 125 }] }));
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = JSON.parse(Buffer.concat(chunks).toString());
  if (body.messages.at(-1).content.includes('cancel immediately')) {
    const timer = setTimeout(() => res.end(JSON.stringify({ message: { content: 'late result' } })), 10_000);
    res.on('close', () => clearTimeout(timer));
    return;
  }
  if (!body.options || !body.model) return res.writeHead(400).end('{}');
  res.end(JSON.stringify({ message: { content: 'Hello from the model fixture' } }));
});
const listen = server => new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));
const fakePort = await listen(fake);
const reservation = createServer();
const port = await listen(reservation);
await new Promise(resolve => reservation.close(resolve));
const root = 'http://127.0.0.1:' + port;
let processHandle;

async function start() {
  const executable = process.env.AION_TEST_EXECUTABLE;
  processHandle = spawn(executable ? join(publish, executable) : 'dotnet', executable ? [] : ['Aion.dll'], { cwd: publish, stdio: 'inherit', env: { ...process.env,
    AION_PORT: String(port), AION_DATA_DIR: dir,
    AION_OLLAMA_URL: process.env.AION_TEST_REAL_MODEL ? 'http://127.0.0.1:11434/' : 'http://127.0.0.1:' + fakePort + '/' } });
  for (let retry = 0; retry < 100; retry++) {
    try { if ((await fetch(root)).ok) return; } catch {}
    if (processHandle.exitCode !== null) throw new Error('AION exited on startup.');
    await sleep(100);
  }
  throw new Error('AION did not start.');
}
async function stop() {
  if (!processHandle || processHandle.exitCode !== null || processHandle.signalCode !== null) return;
  await new Promise(resolve => { processHandle.once('exit', resolve); processHandle.kill(); });
}
async function json(path) {
  const response = await fetch(root + '/api/' + path);
  assert.equal(response.status, 200);
  return response.json();
}
function post(path, body, signal, origin = root) {
  return fetch(root + '/api/' + path, { method: 'POST', signal, body: JSON.stringify(body),
    headers: { Origin: origin, 'X-AION-Request': '1', 'Content-Type': 'application/json' } });
}
try {
  await start();
  assert.match(await (await fetch(root)).text(), /AION/);
  assert.match(await (await fetch(root + '/app.js')).text(), /loadModels/);
  assert.deepEqual((await json('state')).notes, []);
  assert.equal((await post('notes', {}, undefined, 'http://example.test')).status, 403);
  assert.equal((await post('notes', { title: 'Release notes', text: 'Windows local toolkit', confirmed: false })).status, 400);
  assert.equal((await post('notes', { title: 'Release notes', text: 'Windows local toolkit', confirmed: true })).status, 200);
  assert.equal((await post('projects', { name: 'Release', goal: 'Test locally' })).status, 200);
  let state = await json('state');
  assert.equal((await post('tasks', { projectId: state.projects[0].id, text: 'Check the package' })).status, 200);
  state = await json('state');
  assert.equal((await post('tasks/' + state.tasks[0].id, { done: true })).status, 200);
  assert.equal((await post('toolkit/inspect', { name: 'example.cs', text: 'int x = 1;' })).status, 200);
  assert.ok((await json('models')).some(item => item.name === model));
  const chat = { conversationId: '51af3c88-239b-4524-8222-5790dac03119', model, text: 'Say hello in one short sentence about this release.', useNotes: true, cpu: process.env.AION_TEST_REAL_CPU === '1', review: false };
  assert.equal((await post('chat', { ...chat, model: 'not-installed' })).status, 400);
  const response = await post('chat', chat);
  assert.equal(response.status, 200);
  assert.ok((await response.json()).exchange.reply.trim());
  if (!process.env.AION_TEST_REAL_MODEL) {
    const controller = new AbortController();
    const pending = post('chat', { ...chat, text: 'cancel immediately' }, controller.signal);
    setTimeout(() => controller.abort(), 150);
    await assert.rejects(pending, { name: 'AbortError' });
    await sleep(200);
    assert.equal((await json('state')).chat.length, 1);
  }
  await stop();
  await start();
  state = await json('state');
  assert.equal(state.notes.length, 1);
  assert.equal(state.tasks[0].done, true);
  assert.equal(state.chat.length, 1);
  console.log('PASS isolated startup, UI delivery, origin guard, notes, projects, tasks, source inspection, model selection, chat and restart' +
    (process.env.AION_TEST_REAL_MODEL ? ' with installed Ollama model' : ', including cancellation'));
} finally {
  await stop();
  fake.closeAllConnections();
  await new Promise(resolve => fake.close(resolve));
  await rm(dir, { recursive: true, force: true });
}
