<!--
Sync Impact Report
- Version change: [TEMPLATE] → 1.0.0 (initial ratification)
- Modified principles: n/a (first fill of template)
- Added sections: Core Principles (4: Simplicity & Single-File Bias,
  Acceptance Criteria Required, Readability Over Cleverness,
  Test-First Core Path), Governance
- Removed sections: Additional Constraints / Development Workflow
  placeholder sections (no content supplied; omitted rather than
  filled with invented governance — see Deferred Items below)
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md (generic "[Gates determined
    based on constitution file]" placeholder already defers to this
    file; no edit needed)
  - ✅ .specify/templates/spec-template.md (no principle-specific
    references to reconcile)
  - ✅ .specify/templates/tasks-template.md (updated: tests header and
    per-story "Tests for User Story N" sections now state the
    core-path test is REQUIRED per Principle IV, with extra coverage
    optional, replacing the old blanket "OPTIONAL" wording)
- Deferred items:
  - TODO(SECTION_2): No project-specific constraints (tech stack,
    compliance, deployment) supplied yet — add when they exist.
  - TODO(SECTION_3): No workflow/review-process specifics supplied
    yet — add when they exist.
-->

# TaskFlow Constitution

## Core Principles

### I. Simplicity & Single-File Bias
Keep implementations as simple as the problem allows. Default to a
single file per feature or module unless splitting is required for
correctness, testability, or an existing pattern in the codebase.
Do not introduce abstractions, layers, or config for needs that are
speculative rather than present.

**Rationale**: A single-file, simple-first default keeps the codebase
navigable and cheap to change; splitting is a cost that must be earned,
not a default posture.

### II. Acceptance Criteria Required
Every feature MUST have explicit, written acceptance criteria before
it is considered ready to build. Acceptance criteria MUST be
verifiable (a reviewer or test can check pass/fail without guessing
intent).

**Rationale**: Undocumented intent leads to scope drift and disputes
about "done." Written criteria make review and testing objective.

### III. Readability Over Cleverness
Code MUST favor clarity over compactness or cleverness. Prefer
straightforward control flow, descriptive names, and obvious data
flow over clever one-liners, indirection, or "smart" tricks that
require the reader to decode intent.

**Rationale**: Code is read far more often than it is written; a
clever solution that saves a few lines but costs a future reader
minutes is a net loss.

### IV. Test-First Core Path (NON-NEGOTIABLE)
No feature ships without a test covering its core path (the primary
success scenario tied to its acceptance criteria). Additional
coverage (edge cases, error paths) is encouraged but not mandatory
unless the feature's acceptance criteria call for it.

**Rationale**: A single core-path test is the minimum bar that
catches regressions on the behavior users actually depend on, without
mandating exhaustive test suites for every change.

## Governance

This constitution supersedes ad hoc practice. Any pull request or
review that conflicts with these principles MUST either be brought
into compliance or justify the exception explicitly in the PR/plan
(see Complexity Tracking in the plan template).

**Amendment procedure**: Amendments are made by editing this file.
Each amendment MUST update the Sync Impact Report at the top of this
file and bump the version per the policy below.

**Versioning policy** (semantic versioning for governance):
- MAJOR: Backward-incompatible removal or redefinition of a principle.
- MINOR: A new principle or materially expanded guidance is added.
- PATCH: Wording, typo, or clarification fixes with no semantic change.

**Compliance review**: Plans and PRs are expected to self-check against
the Core Principles above (see "Constitution Check" in the plan
template) before implementation begins.

**Version**: 1.0.0 | **Ratified**: 2026-08-08 | **Last Amended**: 2026-08-08
