# Versioning

## Purpose
Define version rules for Product Objects Framework V1.

## Version Standard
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
SKU-2026-0001-1.0.0
FOR-2026-0001-1.0.0
BOM-2026-0001-1.0.0
SPEC-2026-0001-1.0.0
```

## Major
Use when object structure, dependency, relationship, lifecycle behavior, release readiness, or compliance impact changes.

## Minor
Use when adding non-breaking fields, optional references, or clarifying object structure.

## Patch
Use for correction, wording, metadata cleanup, or non-structural clarification.

## Deprecated
Use when an object should no longer be used for new product composition.

## Archive
Use when an object is closed for active use and retained only for historical traceability.

## Version Rules
- Released object versions must not be overwritten.
- Archived object IDs must not be reused.
- Version changes must preserve change reason.
- Relationship changes require version review.
- Dependency changes require version review.

## Version
V1.0 Draft
