# Implementation Plan: Team Task Board

**Branch**: `001-task-board` | **Date**: 2026-08-08 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-task-board/spec.md`

## Summary

A shared team task board: members create tasks (title required, optional
assignee and due date), move them through To-Do / In Progress / Done, and
anyone can view and filter the board by assignee and/or status. Built as a
single small web app — a vanilla HTML/CSS/JS single-page frontend talking to
a small Express JSON API, with tasks held in an in-memory array (no
database, no persistence across restarts, for now).

## Technical Context

**Language/Version**: JavaScript (Node.js 18+, ES modules), no build step

**Primary Dependencies**: Express (only runtime dependency). No frontend
framework, bundler, or ORM.

**Storage**: In-memory JSON array of tasks held in the server process. Not
persisted to disk or a database; data resets when the server restarts. This
is an explicit, requested scope limit ("for now"), not an oversight.

**Testing**: Node.js built-in test runner (`node:test` + `node:assert`),
invoked via `node --test`. No test framework dependency — the standard
library covers what this project needs.

**Target Platform**: Server: any host that runs Node.js. Client: any modern
evergreen browser (no transpilation/polyfills).

**Project Type**: Single small web app — Express serves both the static SPA
and the JSON API from one project (not a separate frontend/backend
deployment).

**Performance Goals**: Board stays responsive (view/filter with no
noticeable lag) at the scale in SC-005 (≥500 tasks) — trivial for an
in-memory array with client-side rendering, no special tuning needed.

**Constraints**: No database. No authentication/authorization system
(single shared board, no roles — per spec Assumptions). No build tooling
(vanilla JS/CSS/HTML only).

**Scale/Scope**: Small internal team tool; single board; one Node process;
in-memory data only, so scope is intentionally capped, not built to scale
beyond a small team.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Simplicity & Single-File Bias**: PASS. Backend logic (routes + the
  in-memory task/member store) lives in one `server.js` file rather than
  split into layers. The frontend's three files (`index.html`, `app.js`,
  `style.css`) are the platform-minimum split for a browser SPA, not an
  invented abstraction. No framework, ORM, or build pipeline is introduced.
- **II. Acceptance Criteria Required**: PASS. All three user stories in
  spec.md have explicit Given/When/Then acceptance scenarios; this plan
  does not add scope beyond them.
- **III. Readability Over Cleverness**: PASS. Plan calls for plain Express
  routes and direct DOM updates — no metaprogramming, no clever
  abstractions for a board this small.
- **IV. Test-First Core Path (NON-NEGOTIABLE)**: PASS. Each user story's
  core path gets a `node:test` case (see quickstart.md and the Setup/
  Foundational tasks to follow in tasks.md), using only the standard
  library test runner.

No violations. Complexity Tracking table is omitted (nothing to justify).

## Project Structure

### Documentation (this feature)

```text
specs/001-task-board/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md         # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
taskflow/
├── server.js             # Express app: API routes + in-memory task/member
│                          # store + serves public/ as static files
├── package.json           # Express dependency + npm start/test scripts
├── public/                 # Vanilla SPA served statically by Express
│   ├── index.html
│   ├── app.js              # Fetches API, renders board, handles filters
│   └── style.css
└── tests/
    └── tasks.test.js       # node:test — core path per user story
```

**Structure Decision**: Single small project, no frontend/backend split
into separate deployables. Express serves the static SPA from `public/`
and exposes the JSON API directly from `server.js`, which also owns the
in-memory task/member arrays (no separate storage/model layer — the data
is a couple of plain arrays with a few helper functions, which doesn't
earn its own file per Principle I).

## Complexity Tracking

*No Constitution Check violations — this section intentionally left empty.*
