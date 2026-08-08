# Data Model: Team Task Board

## Task

In-memory object, one per array entry in `server.js`.

| Field      | Type                              | Required | Notes |
|------------|------------------------------------|----------|-------|
| `id`       | string                              | yes (system-generated) | Assigned on create; opaque, unique. |
| `title`    | string                              | yes      | Must be non-empty after trimming whitespace (FR-002). |
| `assignee` | string \| null                     | no       | Must match a known member `name`, or `null` for unassigned (FR-003). Displayed as "Unassigned" when `null` (FR-012). |
| `dueDate`  | string (ISO `YYYY-MM-DD`) \| null   | no       | Any valid date, including past dates (edge case). |
| `status`   | `"To-Do"` \| `"In Progress"` \| `"Done"` | yes | Defaults to `"To-Do"` on create (FR-005). Can move to any of the three values, in any order (FR-006). |

**Validation rules**:
- Reject create/update when `title` is missing, empty, or whitespace-only (FR-002, SC-003).
- Reject create/update when `assignee` is provided but doesn't match a known member name.
- Reject update when `status` is provided but isn't one of the three allowed values.

**State transitions**: Unrestricted among the three status values (no
enforced forward-only workflow) — confirmed by spec User Story 2,
Acceptance Scenario 3 (Done → To-Do is allowed).

## Member

Static, read-only for this feature (per spec Assumptions — member
management is out of scope).

| Field  | Type   | Notes |
|--------|--------|-------|
| `name` | string | Seed list defined in `server.js`; used to populate assignee choices and validate `Task.assignee`. |

## Relationships

- `Task.assignee` optionally references a `Member.name`. No cascading
  behavior needed since members aren't created/deleted by this feature.
