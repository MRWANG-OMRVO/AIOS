# Repository Versioning

## Purpose
Define unified version standard for Product Repository.

## Version Standard
Repository uses:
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

Example:

```text
PRD-0001-1.0.0
SKU-0001-1.0.0
FOR-0001-1.0.0
BOM-0001-1.0.0
```

## Version Types

### Major
Use for structural changes that affect object relationships, lifecycle use, release readiness, compliance status, or downstream dependency.

### Minor
Use for non-breaking additions or refinements that do not invalidate existing approved references.

### Patch
Use for correction, wording, metadata cleanup, or non-structural clarification.

### Deprecated
Use when an object version should no longer be used for new development or release.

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

## Version
V1.0 Draft
