import { test } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../server.js';

async function withServer(fn) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();
  const baseUrl = `http://localhost:${port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

// User Story 1: Create and Track Tasks (core path — Acceptance Scenario 1)
test('creating a task with only a title puts it on the board as To-Do', async () => {
  await withServer(async (baseUrl) => {
    const created = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Write report' }),
    });
    assert.equal(created.status, 201);
    const task = await created.json();
    assert.equal(task.title, 'Write report');
    assert.equal(task.status, 'To-Do');
    assert.equal(task.assignee, null);
    assert.equal(task.dueDate, null);

    const listRes = await fetch(`${baseUrl}/api/tasks`);
    const list = await listRes.json();
    assert.ok(list.some((t) => t.id === task.id));
  });
});

// User Story 2: Move a Task Through Statuses (core path — Acceptance Scenarios 1-3)
test('a task moves through To-Do -> In Progress -> Done -> To-Do', async () => {
  await withServer(async (baseUrl) => {
    const createRes = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Track me' }),
    });
    const task = await createRes.json();

    for (const status of ['In Progress', 'Done', 'To-Do']) {
      const patchRes = await fetch(`${baseUrl}/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      assert.equal(patchRes.status, 200);
      const updated = await patchRes.json();
      assert.equal(updated.status, status);

      const listRes = await fetch(`${baseUrl}/api/tasks`);
      const list = await listRes.json();
      assert.equal(list.find((t) => t.id === task.id).status, status);
    }
  });
});

// User Story 3: Filter the Board (core path — Acceptance Scenarios 1-3)
test('the board filters by assignee, by status, and by both together', async () => {
  await withServer(async (baseUrl) => {
    async function create(body) {
      const res = await fetch(`${baseUrl}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      return res.json();
    }

    const adaTodo = await create({ title: 'Ada To-Do', assignee: 'Ada' });
    await create({ title: 'Grace To-Do', assignee: 'Grace' });
    const adaDone = await create({ title: 'Ada Done', assignee: 'Ada' });
    await fetch(`${baseUrl}/api/tasks/${adaDone.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Done' }),
    });

    const byAssignee = await (await fetch(`${baseUrl}/api/tasks?assignee=Ada`)).json();
    assert.equal(byAssignee.length, 2);
    assert.ok(byAssignee.every((t) => t.assignee === 'Ada'));

    const byStatus = await (await fetch(`${baseUrl}/api/tasks?status=To-Do`)).json();
    assert.ok(byStatus.every((t) => t.status === 'To-Do'));
    assert.ok(byStatus.some((t) => t.id === adaTodo.id));

    const byBoth = await (
      await fetch(`${baseUrl}/api/tasks?assignee=Ada&status=To-Do`)
    ).json();
    assert.equal(byBoth.length, 1);
    assert.equal(byBoth[0].id, adaTodo.id);
  });
});
