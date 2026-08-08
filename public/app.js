const STATUSES = ['To-Do', 'In Progress', 'Done'];

const board = document.getElementById('board');
const createForm = document.getElementById('create-form');
const titleInput = document.getElementById('title-input');
const assigneeInput = document.getElementById('assignee-input');
const dueDateInput = document.getElementById('due-date-input');
const titleError = document.getElementById('title-error');
const assigneeFilter = document.getElementById('assignee-filter');
const statusFilter = document.getElementById('status-filter');

async function fetchJSON(url, options) {
  const res = await fetch(url, options);
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const message = (body && body.error) || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return body;
}

function renderBoard(tasks) {
  board.innerHTML = '';
  for (const status of STATUSES) {
    const column = document.createElement('section');
    column.className = 'column';
    column.innerHTML = `<h2>${status}</h2>`;

    const inColumn = tasks.filter((t) => t.status === status);
    if (inColumn.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'No tasks';
      column.appendChild(empty);
    } else {
      for (const task of inColumn) {
        column.appendChild(renderCard(task));
      }
    }

    board.appendChild(column);
  }
}

function renderCard(task) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="title"></div>
    <div class="meta">
      <span class="assignee"></span>
      <span class="due-date"></span>
    </div>
    <select class="status-input"></select>
  `;
  card.querySelector('.title').textContent = task.title;
  card.querySelector('.assignee').textContent = task.assignee || 'Unassigned';
  card.querySelector('.due-date').textContent = task.dueDate || '';

  const statusSelect = card.querySelector('.status-input');
  for (const status of STATUSES) {
    const option = document.createElement('option');
    option.value = status;
    option.textContent = status;
    option.selected = status === task.status;
    statusSelect.appendChild(option);
  }
  statusSelect.addEventListener('change', async () => {
    await fetchJSON(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: statusSelect.value }),
    });
    await loadTasks();
  });

  return card;
}

async function loadTasks() {
  const params = new URLSearchParams();
  if (assigneeFilter.value) params.set('assignee', assigneeFilter.value);
  if (statusFilter.value) params.set('status', statusFilter.value);

  const tasks = await fetchJSON(`/api/tasks?${params.toString()}`);
  renderBoard(tasks);
}

async function loadMembers() {
  const members = await fetchJSON('/api/members');
  for (const member of members) {
    const option = document.createElement('option');
    option.value = member.name;
    option.textContent = member.name;
    assigneeInput.appendChild(option.cloneNode(true));
    assigneeFilter.appendChild(option);
  }
}

for (const status of STATUSES) {
  const option = document.createElement('option');
  option.value = status;
  option.textContent = status;
  statusFilter.appendChild(option);
}

assigneeFilter.addEventListener('change', loadTasks);
statusFilter.addEventListener('change', loadTasks);

createForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();

  if (title === '') {
    titleError.hidden = false;
    return;
  }
  titleError.hidden = true;

  await fetchJSON('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title,
      assignee: assigneeInput.value || null,
      dueDate: dueDateInput.value || null,
    }),
  });

  createForm.reset();
  await loadTasks();
});

loadMembers();
loadTasks();
