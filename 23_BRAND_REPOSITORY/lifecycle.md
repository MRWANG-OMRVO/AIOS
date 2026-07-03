# Lifecycle

## Purpose

Define unified object lifecycle for Brand Repository.

## Unified Lifecycle

```text
Draft
-> Review
-> Approved
-> Released
-> Deprecated
-> Archived
```

## Lifecycle States

### Draft

Object is being created or revised.

Allowed actions:

- Create object draft.
- Add inputs.
- Define dependencies.
- Prepare review.

### Review

Object is under review.

Allowed actions:

- Validate object fields.
- Validate dependencies.
- Validate references.
- Return or approve.

### Approved

Object is approved for controlled use by downstream objects or release preparation.

Allowed actions:

- Reference in dependent objects.
- Lock approved version.
- Prepare release.

### Released

Object is used in released brand data.

Allowed actions:

- Reference for active brand use.
- Track issue feedback.
- Create next version.

### Deprecated

Object is no longer preferred for new use but remains traceable.

Allowed actions:

- Reference for history.
- Link replacement object.
- Block default new use.

### Archived

Object is closed for active use and preserved for historical traceability.

Allowed actions:

- Read historical data.
- Audit references.
- Prevent ID reuse.

## Lifecycle Rules

- All Brand Repository objects use the unified lifecycle.
- Lifecycle changes must be versioned.
- Released objects must not be overwritten.
- Deprecated and Archived objects must remain traceable.
- Archived object IDs must not be reused.
- Released Brand Media Reference records must remain reference-only and must not embed media files.

## Version

V1.0 Draft
