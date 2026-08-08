# Quickstart: Team Task Board

## Prerequisites

- Node.js 18+ (for built-in `fetch` and `node:test`)

## Setup

```bash
npm install
```

## Run

```bash
npm start
# Board available at http://localhost:3000
```

## Run tests

```bash
npm test
# equivalent to: node --test tests/
```

## Manual validation (maps to spec.md acceptance scenarios)

1. **Create a task (US1)**: Open the board, submit the create-task form
   with only a title. Confirm the task appears with status "To-Do", no
   assignee, no due date. Submit again with title + assignee + due date
   filled in; confirm all three show. Submit with an empty title; confirm
   it's rejected and no new task appears.
2. **Move a task (US2)**: On an existing task, change its status to "In
   Progress", then "Done", then back to "To-Do". Confirm the board
   reflects each change immediately.
3. **Filter the board (US3)**: With several tasks across assignees and
   statuses, filter by one assignee (only their tasks show), by one
   status (only matching tasks show), and by both together (intersection
   only). Filter by an assignee with no tasks and confirm an empty board,
   not an error.

See `contracts/api.md` for the exact request/response shapes and
`data-model.md` for validation rules underlying each check above.
