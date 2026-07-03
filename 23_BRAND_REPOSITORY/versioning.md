# Versioning

## Purpose

Define unified version strategy for Brand Repository.

## Version Strategy

Brand Repository uses:

- Major
- Minor
- Patch
- Deprecated
- Archive

## Version Format

Recommended format:

```text
ObjectID-MAJOR.MINOR.PATCH
```

Examples:

```text
BRD-2026-0001-1.0.0
BRD-STR-2026-0001-1.0.0
BRD-VI-2026-0001-1.0.0
BRD-MED-2026-0001-1.0.0
```

## Version Types

### Major

Use for structural changes that affect object relationships, lifecycle use, release readiness, governance status, marketplace eligibility, or downstream dependency.

### Minor

Use for non-breaking additions or refinements that do not invalidate existing approved references.

### Patch

Use for correction, wording, metadata cleanup, reference clarification, or non-structural update.

### Deprecated

Use when an object version should no longer be used for new brand release or channel publication.

### Archive

Use when an object version is permanently closed for active use and retained for historical traceability.

## Version Required Fields

- Version ID
- Object ID
- Object Type
- Version Type
- Version Number
- Change Reason
- Previous Version
- Replacement Version
- Effective Date
- Status
- Reviewer
- Approval Record

## Version Rules

- Released versions must not be overwritten.
- Version history must be preserved.
- Major changes require review.
- Deprecated versions must identify replacement when available.
- Archived versions are read-only.
- Version changes that affect references must trigger reference integrity review.
- Media reference version changes do not store media files; they only update reference metadata.

## Version

V1.0 Draft
