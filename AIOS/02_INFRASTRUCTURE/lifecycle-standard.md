# Lifecycle Standard

## Document Metadata

| Field | Value |
|---|---|
| Document ID | ARCH-LIFE-STD-001 |
| Version | V1.0 |
| Status | Draft |
| Owner | AIOS Core |
| Scope | AIOS V0.1 Repository |
| Related Task | AIOS-TASK-0002 |

## Purpose

This specification defines the lifecycle states for AIOS documents, tasks, decisions, and system assets.

The goal is to make status visible, controlled, and consistent across the repository.

## Scope

This standard applies to AIOS V0.1 documents and future repository-managed assets.

It does not change existing architecture, does not add capabilities, and does not modify the Charter.

## Lifecycle States

AIOS uses the following lifecycle states:

```text
Draft
  ↓
Review
  ↓
Approved
  ↓
Running
  ↓
Completed
  ↓
Archived
```

## State Definitions

| Status | Meaning |
|---|---|
| Draft | Initial working state. Content may be incomplete and can be modified. |
| Review | Under review for structure, correctness, scope, or approval readiness. |
| Approved | Approved for use, execution, or reference. |
| Running | Active execution or active operational use. |
| Completed | Work is finished and the output is recorded. |
| Archived | Preserved for historical reference and no longer active. |

## State Transition Rules

Allowed transitions:

| From | To | Rule |
|---|---|---|
| Draft | Review | Submit when the document or task is ready for review. |
| Review | Draft | Return when changes are required. |
| Review | Approved | Move when review passes and approval is granted. |
| Approved | Running | Move when execution or active use begins. |
| Running | Completed | Move when execution or active use is finished. |
| Completed | Archived | Move when the item is no longer actively referenced. |
| Approved | Archived | Allowed when an approved item is replaced before execution. |

Disallowed transitions:

| From | To | Reason |
|---|---|---|
| Draft | Running | Requires review and approval first. |
| Review | Running | Requires approval first. |
| Archived | Running | Archived items must not be reactivated directly. |
| Completed | Draft | Completed history must not be rewritten as a draft. |

## Modification Rules

| Status | Modification Rule |
|---|---|
| Draft | Content and structure may be modified. |
| Review | Changes may be made only as part of review feedback. |
| Approved | Substantive changes require a new version or return to Review. |
| Running | Do not change core scope; record operational updates separately. |
| Completed | Do not modify core content; only append correction notes if needed. |
| Archived | Do not modify except for archive metadata or broken reference repair. |

## States That Allow Modification

The following states allow modification:

1. Draft
2. Review

Approved items allow only minor metadata correction unless a new version is created.

## States That Prohibit Modification

The following states prohibit substantive modification:

1. Running
2. Completed
3. Archived

If a substantive change is required, create a new version or new record.

## Decision Record Lifecycle

Decision records must preserve history.

Minimum decision lifecycle:

```text
Draft
  ↓
Review
  ↓
Approved
  ↓
Completed
  ↓
Archived
```

If a decision is pending CEO approval, its status should remain `Review` or a clearly stated pending state inside the decision record until approved.

## Task Lifecycle

Tasks may use:

```text
Draft
Review
Approved
Running
Completed
Archived
```

Tasks must not be marked `Completed` until the requested output has been created and verified.

## Status Field Rule

Every standard document should include a status field.

Recommended format:

```markdown
## Status
Draft
```

or:

```markdown
| Status | Draft |
```

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0002.

