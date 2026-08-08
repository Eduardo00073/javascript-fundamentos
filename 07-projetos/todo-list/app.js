// =====================================================================
// TODO LIST — JavaScript com localStorage
// =====================================================================

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
let currentFilter = 'all';

// Data atual
document.getElementById('dateDisplay').textContent = new Date().toLocaleDateString('pt-BR', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
});

// Enter para adicionar
document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (!text) return;

  const task = { id: Date.now(), text, done: false, createdAt: new Date().toISOString() };
  tasks.unshift(task);
  save();
  input.value = '';
  input.focus();
  render();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

function clearDone() {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  render();
}

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render() {
  const list = document.getElementById('taskList');
  const filtered = tasks.filter(t => {
    if (currentFilter === 'active') return !t.done;
    if (currentFilter === 'done') return t.done;
    return true;
  });

  const active = tasks.filter(t => !t.done).length;
  document.getElementById('countInfo').textContent =
    `${active} tarefa${active !== 1 ? 's' : ''} pendente${active !== 1 ? 's' : ''}`;

  if (!filtered.length) {
    list.innerHTML = `<div class="empty">${currentFilter === 'done' ? '🎉 Nenhuma tarefa concluída' : '📝 Nenhuma tarefa aqui'}</div>`;
    return;
  }

  list.innerHTML = filtered.map(task => `
    <li class="task-item ${task.done ? 'done' : ''}" id="task-${task.id}">
      <div class="checkbox" onclick="toggleTask(${task.id})">${task.done ? '✓' : ''}</div>
      <span class="task-text">${escapeHtml(task.text)}</span>
      <button class="delete-btn" onclick="deleteTask(${task.id})" title="Excluir">🗑</button>
    </li>
  `).join('');
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// Adicionar tarefas de exemplo se vazio
if (!tasks.length) {
  ['Estudar JavaScript ES2024', 'Criar projeto com Fetch API', 'Revisar CSS Grid e Flexbox'].forEach(text => {
    tasks.push({ id: Date.now() + Math.random(), text, done: false, createdAt: new Date().toISOString() });
  });
  save();
}

render();
