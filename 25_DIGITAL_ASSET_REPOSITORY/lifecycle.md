# Lifecycle

## Purpose

Define unified object lifecycle for Digital Asset Repository.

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

Asset metadata is being created or revised.

Allowed actions:

- Create asset metadata draft.
- Add asset type.
- Add owner and usage.
- Add reference path and storage location reference.
- Prepare review.

### Review

Asset metadata is under review.

Allowed actions:

- Validate required metadata.
- Validate storage references.
- Validate copyright and usage rights.
- Validate related object references.
- Return or approve.

### Approved

Asset metadata is approved for controlled use by downstream surfaces.

Allowed actions:

- Reference in Official Website, Amazon, Brand Center, Packaging, Product Library, or future systems.
- Lock approved version.
- Prepare release.

### Released

Asset metadata is used in released business surfaces.

Allowed actions:

- Reference for active use.
- Track issue feedback.
- Create next version.

### Deprecated

Asset metadata is no longer preferred for new use but remains traceable.

Allowed actions:

- Reference for history.
- Link replacement asset.
- Block default new use.

### Archived

Asset metadata is closed for active use and preserved for historical traceability.

Allowed actions:

- Read historical metadata.
- Audit references.
- Prevent ID reuse.

## Lifecycle Rules

- All Digital Asset Repository objects use the unified lifecycle.
- Lifecycle changes must be versioned.
- Released asset metadata must not be overwritten.
- Deprecated and Archived asset records must remain traceable.
- Archived Canonical Asset IDs must not be reused.
- Lifecycle status controls metadata use only; it does not move, delete, or store actual files.

## Version

V1.0 Draft
