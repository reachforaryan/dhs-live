# Feature Specification: Team Task Board

**Feature Branch**: `001-task-board`

**Created**: 2026-08-08

**Status**: Draft

**Input**: User description: "Build TaskFlow, a team task-tracker. A member can create a task with a title (required), an assignee, and a due date. A task has a status of To-Do, In Progress, or Done and can move between them. Anyone can view the board and filter it by assignee or by status."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create and Track Tasks (Priority: P1)

A team member creates a new task with a title, and optionally an assignee
and due date, so the work is visible to the whole team on a shared board.

**Why this priority**: Without the ability to create and see tasks, there is
no board and no product. This is the minimum slice that delivers value.

**Independent Test**: Can be fully tested by creating a task with just a
title and confirming it appears on the board with a default status of
To-Do.

**Acceptance Scenarios**:

1. **Given** an empty board, **When** a member creates a task with only a
   title, **Then** the task appears on the board with status "To-Do", no
   assignee, and no due date.
2. **Given** an empty board, **When** a member creates a task with a title,
   an assignee, and a due date, **Then** the task appears on the board with
   all three values set and status "To-Do".
3. **Given** the task creation form, **When** a member submits it without a
   title, **Then** the task is rejected and no task is added to the board.

---

### User Story 2 - Move a Task Through Statuses (Priority: P2)

A team member updates a task's status as work progresses, moving it between
To-Do, In Progress, and Done.

**Why this priority**: Tracking progress is the core promise of a task
tracker, but it depends on User Story 1 existing first (a task must exist
before its status can change).

**Independent Test**: Can be fully tested by taking an existing task and
moving it to each of the three statuses, confirming the board reflects the
current status after each change.

**Acceptance Scenarios**:

1. **Given** a task with status "To-Do", **When** a member moves it to "In
   Progress", **Then** the board shows the task with status "In Progress".
2. **Given** a task with status "In Progress", **When** a member moves it to
   "Done", **Then** the board shows the task with status "Done".
3. **Given** a task with status "Done", **When** a member moves it back to
   "To-Do", **Then** the board shows the task with status "To-Do" (status
   changes are not restricted to a forward-only order).

---

### User Story 3 - Filter the Board (Priority: P3)

Any user narrows the board down to the tasks they care about by filtering
on assignee, status, or both together.

**Why this priority**: Filtering is a usability improvement on top of an
already-functional board (Stories 1 and 2); the board is usable without it.

**Independent Test**: Can be fully tested by populating the board with
tasks across multiple assignees and statuses, then applying an assignee
filter, a status filter, and both together, and confirming only matching
tasks are shown each time.

**Acceptance Scenarios**:

1. **Given** a board with tasks assigned to several members, **When** a user
   filters by one assignee, **Then** only that assignee's tasks are shown.
2. **Given** a board with tasks in multiple statuses, **When** a user
   filters by one status, **Then** only tasks with that status are shown.
3. **Given** a board with tasks across assignees and statuses, **When** a
   user applies both an assignee filter and a status filter, **Then** only
   tasks matching both conditions are shown.
4. **Given** an active filter with no matching tasks, **When** the filter is
   applied, **Then** the board shows an empty state rather than an error.

---

### Edge Cases

- Creating a task with a title consisting only of whitespace is treated the
  same as an empty title and rejected.
- A task with no assignee is labeled "Unassigned" on the board and is
  included under an "Unassigned" filter option.
- A due date may be set in the past (e.g., for a task logged after the
  fact); the system does not reject it.
- Filtering by an assignee who currently has no tasks shows an empty board
  rather than an error.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow a member to create a task with a title.
- **FR-002**: System MUST require a non-empty title to create a task and
  reject creation attempts that omit one.
- **FR-003**: System MUST allow a member to optionally set an assignee on a
  task, chosen from the team's members.
- **FR-004**: System MUST allow a member to optionally set a due date on a
  task.
- **FR-005**: System MUST set a newly created task's status to "To-Do" by
  default.
- **FR-006**: System MUST allow a member to change a task's status to any
  of To-Do, In Progress, or Done, in any order.
- **FR-007**: System MUST allow a member to edit an existing task's title,
  assignee, and due date.
- **FR-008**: System MUST allow any user to view all tasks on the board.
- **FR-009**: System MUST allow any user to filter the board by assignee.
- **FR-010**: System MUST allow any user to filter the board by status.
- **FR-011**: System MUST allow any user to apply an assignee filter and a
  status filter together, showing only tasks matching both.
- **FR-012**: System MUST display a task with no assignee as "Unassigned".

### Key Entities

- **Task**: A unit of work on the board. Attributes: title (required),
  assignee (optional, references a team member), due date (optional),
  status (one of To-Do / In Progress / Done, defaults to To-Do).
- **Member**: A person on the team who can create and edit tasks and be
  assigned to them.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A member can create a task with just a title in under 15
  seconds.
- **SC-002**: A user can filter the board down to one assignee's tasks in
  under 10 seconds.
- **SC-003**: 100% of task creation attempts with an empty or
  whitespace-only title are rejected.
- **SC-004**: A task's status change is reflected on the board immediately,
  with no perceptible delay to the user making the change.
- **SC-005**: The board remains usable (view and filter without noticeable
  slowdown) with at least 500 tasks.

## Assumptions

- "Anyone" who can view the board refers to any authenticated team member;
  the board is an internal tool, not a publicly accessible page.
- Any team member can edit or change the status of any task, not only the
  task's creator or assignee — this is a small-team collaborative tool with
  no role-based permissions in this version.
- Task deletion is out of scope for this version; tasks are created, edited,
  and moved between statuses, but not removed from the board.
- The set of team members (available as assignees) already exists and is
  not managed by this feature.
- Assignee is chosen from existing team members rather than free-text entry.
