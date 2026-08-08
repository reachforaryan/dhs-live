---

description: "Task list template for feature implementation"
---

# Tasks: Team Task Board

**Input**: Design documents from `/specs/001-task-board/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.md, quickstart.md

**Tests**: Per the project constitution (Test-First Core Path, NON-NEGOTIABLE), every user story below includes a core-path test task using Node's built-in `node:test` runner. Extra coverage (edge cases beyond the core path) is optional and not included here.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Single small project (see plan.md Project Structure): `server.js` and
`package.json` at the repo root, `public/` for the static SPA, `tests/`
for `node:test` files.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization

- [X] T001 Create project directories `public/` and `tests/` at the repository root
- [X] T002 Create `package.json` at the repository root: add `express` as a dependency, set `"type": "module"`, add `"start": "node server.js"` and `"test": "node --test tests/"` scripts, then run `npm install`

**Checkpoint**: `npm install` succeeds; project skeleton exists.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared app/server scaffolding that every user story builds on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T003 Create `server.js`: set up the Express app, serve `public/` as static files via `express.static`, define the in-memory `tasks` array and a seeded `members` array (e.g. a handful of names) per data-model.md, and start listening on a port
- [X] T004 [P] Implement `GET /api/members` in `server.js`: return the seeded members list as JSON, per contracts/api.md
- [X] T005 [P] Create `public/index.html`: page shell with a linked `style.css` and `app.js`, and an empty board container element (columns/regions for To-Do, In Progress, Done)
- [X] T006 [P] Create `public/style.css`: base layout for the board (three status columns) and task card styling
- [X] T007 [P] Create `public/app.js` skeleton: DOM reference to the board container, a small `fetchJSON` helper for calling the API, and a `renderBoard(tasks)` stub that will be filled in by later stories

**Checkpoint**: Server starts (`npm start`), serves the empty board page, and `GET /api/members` returns the seeded list — user story implementation can now begin.

---

## Phase 3: User Story 1 - Create and Track Tasks (Priority: P1) 🎯 MVP

**Goal**: A member creates a task (title required, assignee/due date optional) and it appears on the board.

**Independent Test**: Create a task with just a title via the API/UI and confirm it appears on the board with status "To-Do", no assignee, no due date.

### Tests for User Story 1 (core-path test REQUIRED; extra coverage optional) ⚠️

> **NOTE: Write this test FIRST, ensure it FAILS before implementation**

- [X] T008 [P] [US1] Core-path test in `tests/tasks.test.js`: start the app on an ephemeral port, `POST /api/tasks` with only `{ "title": "..." }`, assert `201` and a returned task with `status: "To-Do"`, `assignee: null`, `dueDate: null`; then `GET /api/tasks` and assert it includes that task (spec User Story 1, Acceptance Scenario 1)

### Implementation for User Story 1

- [X] T009 [US1] Implement `POST /api/tasks` in `server.js`: trim and validate `title` (reject blank/whitespace-only with `400`), validate `assignee` against the seeded members list if provided (`400` if unknown), accept optional `dueDate`, generate an `id`, default `status` to `"To-Do"`, push to the in-memory `tasks` array, return `201` with the created task (FR-001–FR-005)
- [X] T010 [US1] Implement `GET /api/tasks` in `server.js`: return the full in-memory `tasks` array as JSON (no filtering yet — added in User Story 3) (FR-008)
- [X] T011 [US1] Build the create-task form and board rendering in `public/index.html` and `public/app.js`: form fields for title (required), assignee (`<select>` populated from `GET /api/members`, plus an empty/unassigned option), and due date; on submit, `POST /api/tasks`, then re-fetch and re-render the board grouped by status; render a task with no assignee as "Unassigned" (FR-012)
- [X] T012 [US1] Add client-side validation feedback in `public/app.js`: show an inline message and skip the request when the title field is blank/whitespace-only on submit, mirroring the server-side rule

**Checkpoint**: User Story 1 is fully functional and testable independently — `npm test` passes T008, and the board shows created tasks.

---

## Phase 4: User Story 2 - Move a Task Through Statuses (Priority: P2)

**Goal**: A member moves a task between To-Do, In Progress, and Done, in any order.

**Independent Test**: Take an existing task (seeded via `POST /api/tasks` from User Story 1) and move it through each of the three statuses, confirming the board reflects the current status after each change.

### Tests for User Story 2 (core-path test REQUIRED; extra coverage optional) ⚠️

> **NOTE: Write this test FIRST, ensure it FAILS before implementation**

- [X] T013 [P] [US2] Core-path test in `tests/tasks.test.js`: `POST /api/tasks` to create a task, then `PATCH /api/tasks/:id` to move it To-Do → In Progress → Done → back to To-Do, asserting `200` and the updated `status` after each step via the response and a follow-up `GET /api/tasks` (spec User Story 2, Acceptance Scenarios 1–3)

### Implementation for User Story 2

- [X] T014 [US2] Implement `PATCH /api/tasks/:id` in `server.js`: `404` if the id doesn't exist; validate `status` is one of `To-Do`/`In Progress`/`Done` if provided (`400` otherwise), validate `title` is non-blank if provided, validate `assignee` against the members list if provided; apply the provided fields to the matching in-memory task and return `200` with the updated task (FR-006, FR-007)
- [X] T015 [US2] Add a status control to each task card in `public/app.js` (e.g. a `<select>` of the three statuses): on change, `PATCH /api/tasks/:id` with the new status, then re-fetch and re-render the board

**Checkpoint**: User Stories 1 AND 2 both work independently — `npm test` passes T008 and T013.

---

## Phase 5: User Story 3 - Filter the Board (Priority: P3)

**Goal**: Any user filters the board by assignee, status, or both together.

**Independent Test**: With tasks across multiple assignees/statuses (seeded via User Story 1), apply an assignee filter, a status filter, and both together, confirming only matching tasks are shown each time.

### Tests for User Story 3 (core-path test REQUIRED; extra coverage optional) ⚠️

> **NOTE: Write this test FIRST, ensure it FAILS before implementation**

- [X] T016 [P] [US3] Core-path test in `tests/tasks.test.js`: seed a few tasks with different assignees/statuses via `POST /api/tasks`, then assert `GET /api/tasks?assignee=<name>` returns only that assignee's tasks, `GET /api/tasks?status=<status>` returns only matching-status tasks, and combining both query params returns only the intersection (spec User Story 3, Acceptance Scenarios 1–3)

### Implementation for User Story 3

- [X] T017 [US3] Extend `GET /api/tasks` in `server.js` to support optional `assignee` and `status` query params, combinable (AND), where `assignee=unassigned` matches tasks with `assignee: null` (FR-009, FR-010, FR-011, per contracts/api.md)
- [X] T018 [US3] Add assignee and status filter controls to `public/index.html`/`public/app.js` (dropdowns populated from members + the three statuses, plus "All" and "Unassigned" options): on change, re-fetch `GET /api/tasks` with the selected query params and re-render; show an empty-state message (not an error) when nothing matches (spec edge case)

**Checkpoint**: All three user stories are independently functional — `npm test` passes T008, T013, and T016.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation against the quickstart guide

- [X] T019 [P] Run through `quickstart.md` end-to-end (`npm install`, `npm start`, the manual validation steps, `npm test`) and fix any discrepancies found between the app's behavior and spec.md's acceptance scenarios

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup — BLOCKS all user stories
- **User Stories (Phase 3–5)**: All depend on Foundational; implement in
  priority order (P1 → P2 → P3) since each story's manual/independent test
  relies on tasks created by User Story 1 existing in the board
- **Polish (Phase 6)**: Depends on all three user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational — no dependency on
  other stories; this is the MVP.
- **User Story 2 (P2)**: Its endpoint (`PATCH`) and code have no dependency
  on User Story 1's code, but its independent test needs a task to exist,
  which in practice comes from User Story 1's `POST /api/tasks`.
- **User Story 3 (P3)**: Same relationship — its filtering code is
  independent, but its independent test needs seeded tasks from User Story 1.

### Within Each User Story

- Test task MUST be written and FAIL before the implementation tasks
- Server-side endpoint before client-side UI that calls it
- Story complete before moving to the next priority

### Parallel Opportunities

- T004–T007 (Foundational) can run in parallel — different files
- Each story's test task ([P]) can be written in parallel with other
  stories' test tasks, but within a story, write the test before its
  implementation tasks
- T009/T010 (US1 server) and T011/T012 (US1 client) are sequential within
  the story (client calls the server endpoints), not parallel

---

## Parallel Example: Foundational Phase

```bash
# Launch T004-T007 together (different files, no dependencies on each other):
Task: "Implement GET /api/members in server.js"
Task: "Create public/index.html shell"
Task: "Create public/style.css"
Task: "Create public/app.js skeleton"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Run `npm test` (T008 passes) and manually create a
   task through the UI
5. Demo if ready — a working create-and-view board is a usable MVP

### Incremental Delivery

1. Setup + Foundational → server runs, empty board renders
2. Add User Story 1 → test independently → demo (MVP!)
3. Add User Story 2 → test independently → demo
4. Add User Story 3 → test independently → demo
5. Polish (Phase 6) → final quickstart validation pass

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Verify each story's test FAILS before implementing that story
- Commit after each task or logical group
- Stop at any checkpoint to validate a story independently
- Total: 19 tasks (2 Setup, 5 Foundational, 5 US1, 3 US2, 3 US3, 1 Polish)
