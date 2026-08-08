# API Contract: Team Task Board

JSON over HTTP, served by the same Express app that serves the static SPA.
No authentication layer in this version (per spec Assumptions).

## `GET /api/members`

Returns the fixed list of team members, for populating assignee choices.

**Response** `200`:
```json
[{ "name": "Ada" }, { "name": "Grace" }]
```

## `GET /api/tasks`

Returns tasks, optionally filtered.

**Query params** (both optional, combinable — FR-009, FR-010, FR-011):
- `assignee`: exact member name, or `unassigned` to match tasks with no assignee.
- `status`: one of `To-Do`, `In Progress`, `Done`.

**Response** `200`: array of Task objects (see data-model.md). Empty
array (not an error) when nothing matches (spec edge case).

## `POST /api/tasks`

Creates a task (FR-001–FR-005).

**Request body**:
```json
{ "title": "Write report", "assignee": "Ada", "dueDate": "2026-08-15" }
```
`title` required (non-empty after trim). `assignee` and `dueDate` optional.

**Response**:
- `201` with the created Task (status defaults to `"To-Do"`).
- `400` if `title` is missing/blank, or `assignee` doesn't match a known
  member.

## `PATCH /api/tasks/:id`

Edits a task's title, assignee, due date, and/or status (FR-006, FR-007).
Partial updates — only the provided fields change.

**Request body** (all fields optional, at least one expected):
```json
{ "status": "In Progress" }
```

**Response**:
- `200` with the updated Task.
- `400` if `title` is provided but blank, `assignee` doesn't match a known
  member, or `status` isn't one of the three allowed values.
- `404` if `id` doesn't match an existing task.
