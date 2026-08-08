import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const STATUSES = ['To-Do', 'In Progress', 'Done'];

const members = [
  { name: 'Ada' },
  { name: 'Grace' },
  { name: 'Alan' },
  { name: 'Margaret' },
];

const tasks = [];
let nextId = 1;

export const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/members', (req, res) => {
  res.json(members);
});

function isKnownMember(name) {
  return members.some((m) => m.name === name);
}

app.get('/api/tasks', (req, res) => {
  const { assignee, status } = req.query;

  let result = tasks;
  if (assignee !== undefined) {
    result = result.filter((t) =>
      assignee === 'unassigned' ? t.assignee === null : t.assignee === assignee
    );
  }
  if (status !== undefined) {
    result = result.filter((t) => t.status === status);
  }

  res.json(result);
});

app.post('/api/tasks', (req, res) => {
  const { title, assignee = null, dueDate = null } = req.body ?? {};

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title is required' });
  }
  if (assignee !== null && !isKnownMember(assignee)) {
    return res.status(400).json({ error: `unknown assignee: ${assignee}` });
  }

  const task = {
    id: String(nextId++),
    title: title.trim(),
    assignee,
    dueDate,
    status: 'To-Do',
  };
  tasks.push(task);
  res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'task not found' });
  }

  const { title, assignee, dueDate, status } = req.body ?? {};

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'title cannot be blank' });
    }
    task.title = title.trim();
  }
  if (assignee !== undefined) {
    if (assignee !== null && !isKnownMember(assignee)) {
      return res.status(400).json({ error: `unknown assignee: ${assignee}` });
    }
    task.assignee = assignee;
  }
  if (dueDate !== undefined) {
    task.dueDate = dueDate;
  }
  if (status !== undefined) {
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ error: `invalid status: ${status}` });
    }
    task.status = status;
  }

  res.json(task);
});

if (import.meta.url === `file://${process.argv[1]}`) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`TaskFlow listening on http://localhost:${PORT}`);
  });
}
