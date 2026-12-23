'use strict';

const byId = id => document.getElementById(id);
let workspace = { chat: [], notes: [], projects: [], tasks: [], activity: [] };
let conversation = crypto.randomUUID();
let activeRequest;

function node(tag, value, className) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  if (className) element.className = className;
  return element;
}

function status(message, error = false) {
  byId('status').textContent = message;
  byId('status').classList.toggle('error', error);
}

async function api(path, payload, signal) {
  const request = payload === undefined ? { signal } : {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-AION-Request': '1' },
    body: JSON.stringify(payload), signal,
  };
  const response = await fetch('/api/' + path, request);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || 'Local request failed (' + response.status + ').');
  }
  return response.headers.get('Content-Type')?.includes('json') ? response.json() : null;
}

function show(page, button) {
  for (const section of document.querySelectorAll('.view')) section.hidden = section.id !== page;
  for (const item of document.querySelectorAll('[data-nav]')) item.removeAttribute('aria-current');
  button.setAttribute('aria-current', 'page');
  byId('page-title').textContent = button.textContent;
  if (page === 'system') void loadSystem();
}

function renderChat() {
  const groups = new Map();
  for (const exchange of workspace.chat) groups.set(exchange.conversationId, exchange.prompt);
  const threads = byId('threads');
  threads.replaceChildren();
  for (const [id, label] of [...groups].reverse()) {
    const button = node('button', label.slice(0, 60));
    button.type = 'button';
    button.setAttribute('aria-pressed', String(id === conversation));
    button.disabled = Boolean(activeRequest);
    button.addEventListener('click', () => { conversation = id; renderChat(); });
    threads.append(button);
  }
  const transcript = byId('transcript');
  transcript.replaceChildren();
  const turns = workspace.chat.filter(exchange => exchange.conversationId === conversation);
  if (!turns.length) transcript.append(node('p', 'Start a conversation using a model installed in Ollama.'));
  for (const exchange of turns) {
    transcript.append(node('div', exchange.prompt, 'turn question'));
    const answer = node('article', undefined, 'turn answer');
    answer.append(node('h3', exchange.model), node('div', exchange.reply));
    transcript.append(answer);
  }
  transcript.scrollTop = transcript.scrollHeight;
}

function renderWorkspace() {
  const notes = byId('note-list');
  notes.replaceChildren();
  if (!workspace.notes.length) notes.append(node('p', 'No approved notes yet.'));
  for (const note of [...workspace.notes].reverse()) {
    const item = node('article', undefined, 'item');
    item.append(node('h3', note.title), node('div', note.text));
    notes.append(item);
  }
  const projects = byId('project-list');
  projects.replaceChildren();
  const projectSelect = byId('task-form').elements.projectId;
  const selected = projectSelect.value;
  projectSelect.replaceChildren();
  if (!workspace.projects.length) projects.append(node('p', 'Create a project to organise tasks.'));
  for (const project of workspace.projects) {
    projectSelect.add(new Option(project.name, project.id));
    const item = node('article', undefined, 'item');
    item.append(node('h3', project.name), node('div', project.goal));
    for (const task of workspace.tasks.filter(entry => entry.projectId === project.id)) {
      const label = node('label', undefined, 'check'), check = node('input');
      check.type = 'checkbox';
      check.checked = task.done;
      check.addEventListener('change', async () => {
        check.disabled = true;
        try { await api('tasks/' + task.id, { done: check.checked }); await loadWorkspace(); }
        catch (error) { check.checked = task.done; status(error.message, true); }
        finally { check.disabled = false; }
      });
      label.append(check, document.createTextNode(task.text));
      item.append(label);
    }
    projects.append(item);
  }
  if ([...projectSelect.options].some(option => option.value === selected)) projectSelect.value = selected;
  byId('task-form').querySelector('button').disabled = !workspace.projects.length;
  byId('events').replaceChildren(...[...workspace.activity].reverse().map(event =>
    node('li', new Date(event.time).toLocaleString() + ' · ' + event.action)));
  renderChat();
}

async function loadWorkspace() {
  workspace = await api('state');
  renderWorkspace();
}

async function loadModels() {
  const select = byId('model'), selected = select.value;
  byId('connection').textContent = 'Checking Ollama…';
  try {
    const models = await api('models');
    select.replaceChildren(...models.map(model => new Option(model.name, model.name)));
    if (models.some(model => model.name === selected)) select.value = selected;
    byId('connection').textContent = models.length ? models.length + ' local models' : 'No models installed';
  } catch (error) {
    select.replaceChildren();
    byId('connection').textContent = 'Ollama unavailable';
    status(error.message, true);
  }
}

async function loadSystem() {
  try {
    const host = await api('system'), list = byId('host-info');
    list.replaceChildren();
    const gib = (host.availableMemoryBytes / 1024 ** 3).toFixed(1);
    for (const [label, value] of [['OS', host.platform], ['Architecture', host.architecture],
      ['Logical processors', host.logicalProcessors], ['Runtime memory budget', gib + ' GiB'], ['Inference', host.inference]]) {
      list.append(node('dt', label), node('dd', value));
    }
    await loadWorkspace();
  } catch (error) { status(error.message, true); }
}

for (const button of document.querySelectorAll('[data-nav]')) button.addEventListener('click', () => show(button.dataset.nav, button));
byId('reload-models').addEventListener('click', loadModels);
byId('reload-system').addEventListener('click', loadSystem);
byId('new-chat').addEventListener('click', () => { conversation = crypto.randomUUID(); byId('prompt').value = ''; renderChat(); });
byId('stop').addEventListener('click', () => activeRequest?.abort());

byId('chat-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (activeRequest) return;
  const form = event.currentTarget, values = new FormData(form);
  const controls = [...form.querySelectorAll('button[value]'), byId('new-chat')];
  const controller = new AbortController();
  activeRequest = controller;
  controls.forEach(button => button.disabled = true);
  byId('stop').disabled = false;
  status('Waiting for the local model…');
  renderChat();
  try {
    const response = await api('chat', {
      conversationId: conversation, model: values.get('model'), text: values.get('text').trim(),
      cpu: values.has('cpu'), useNotes: values.has('useNotes'), review: event.submitter?.value === 'review',
    }, controller.signal);
    if (form.elements.text.value === values.get('text')) form.elements.text.value = '';
    await loadWorkspace();
    status([response.cpuRetry ? 'CPU retry completed.' : 'Saved locally.',
      response.context.length ? 'Notes used: ' + response.context.join(', ') : ''].filter(Boolean).join(' '));
  } catch (error) {
    status(error.name === 'AbortError' ? 'Generation stopped.' : error.message, error.name !== 'AbortError');
  } finally {
    activeRequest = undefined;
    controls.forEach(button => button.disabled = false);
    byId('stop').disabled = true;
    renderChat();
  }
});

for (const [id, route] of [['note-form', 'notes'], ['project-form', 'projects'], ['task-form', 'tasks']]) {
  byId(id).addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget, values = Object.fromEntries(new FormData(form));
    if (route === 'notes') values.confirmed = form.elements.confirmed.checked;
    event.submitter.disabled = true;
    try { await api(route, values); form.reset(); await loadWorkspace(); status('Saved locally.'); }
    catch (error) { status(error.message, true); }
    finally { event.submitter.disabled = route === 'tasks' && !workspace.projects.length; }
  });
}

byId('tool-form').addEventListener('submit', async event => {
  event.preventDefault();
  const file = event.currentTarget.elements.file.files[0];
  if (!file || file.size > 400_000) { status('Select a small source file.', true); return; }
  event.submitter.disabled = true;
  try {
    const text = await file.text();
    if (text.includes('\0')) throw new Error('Choose a text file.');
    const report = await api('toolkit/inspect', { name: file.name, text });
    byId('report').replaceChildren(node('h3', file.name),
      node('p', report.lines + ' lines · ' + report.nonEmpty + ' nonempty · ' + report.characters + ' characters'),
      ...report.observations.map(item => node('p', item)));
    status('Local inspection complete.');
  } catch (error) { status(error.message, true); }
  finally { event.submitter.disabled = false; }
});

void loadWorkspace().catch(error => status(error.message, true));
void loadModels();
