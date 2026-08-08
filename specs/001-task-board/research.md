# Research: Team Task Board

All Technical Context items were specified by the user; no
`NEEDS CLARIFICATION` markers remained. This document records the
rationale for the choices made and the alternatives rejected.

## Backend framework

- **Decision**: Express, serving both the JSON API and the static SPA
  (`express.static`) from one process.
- **Rationale**: Explicitly requested. Express's routing is enough for
  ~4 endpoints; nothing else is needed.
- **Alternatives considered**: Plain Node `http` module (rejected — would
  reinvent routing/body parsing that Express already provides cleanly);
  a full framework like Nest/Fastify with a plugin system (rejected —
  unjustified complexity for 4 routes, violates Principle I).

## Storage

- **Decision**: A plain in-memory array of task objects (plus a small
  fixed array of member names) held as module-level state in `server.js`.
- **Rationale**: Explicitly requested ("in-memory storage (a JSON array)
  for now — no database"). A board this size doesn't need query
  capabilities a database provides.
- **Alternatives considered**: SQLite/file-backed JSON (rejected — adds
  persistence machinery the user explicitly deferred); a separate
  `store.js` module (rejected — the array and its handful of helper
  functions are small enough to stay in `server.js` per Principle I;
  revisit only if `server.js` grows unwieldy).

## Frontend approach

- **Decision**: Vanilla HTML/CSS/JS, no framework, no bundler. `app.js`
  fetches from the API and renders the board via direct DOM manipulation;
  filters are plain `<select>` elements that re-fetch with query params.
- **Rationale**: Explicitly requested. A board with a handful of DOM
  regions doesn't need a component framework or virtual DOM.
- **Alternatives considered**: React/Vue + build step (rejected — adds a
  toolchain for a UI this simple); server-rendered HTML via templating
  (rejected — user explicitly asked for an SPA).

## Filtering strategy

- **Decision**: Filters are server-side query params (`GET
  /api/tasks?assignee=&status=`); the client re-fetches on filter change
  rather than filtering an already-loaded list in the browser.
- **Rationale**: Keeps a single source of truth for "what matches the
  filter" and keeps `app.js` simple (no client-side filter logic to keep
  in sync with the server's data). At the scale in SC-005 (≤500 tasks)
  the round trip has no perceptible cost.
- **Alternatives considered**: Client-side filtering of a full task list
  fetched once (rejected — adds client-side state/sync logic for no
  measurable benefit at this scale).

## Testing approach

- **Decision**: Node's built-in `node:test` + `node:assert`, run with
  `node --test`. Tests start the Express app on an ephemeral port and use
  the built-in `fetch` to exercise the API for each story's core path.
- **Rationale**: Node 18+ ships both a test runner and `fetch` — no
  Jest/Mocha/Supertest dependency needed for a suite this small
  (Principle I; ladder rung "stdlib does it").
- **Alternatives considered**: Jest (rejected — extra dependency and
  config for capability the stdlib already covers); Supertest (rejected
  — built-in `fetch` against a real listening server does the same job).

## Member list

- **Decision**: A small fixed array of member names seeded in
  `server.js`, exposed read-only via `GET /api/members` for the assignee
  dropdown/filter.
- **Rationale**: Spec Assumptions state member management is out of
  scope for this feature, but the assignee field must be chosen from
  "existing team members" (FR-003) — a seed list is the minimal thing
  that satisfies that without building member CRUD.
- **Alternatives considered**: Free-text assignee field (rejected —
  spec assumption explicitly calls for choosing from existing members);
  a full member-management feature (rejected — out of scope per spec).
