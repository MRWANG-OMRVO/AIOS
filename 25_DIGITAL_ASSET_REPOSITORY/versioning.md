# Versioning

## Purpose

Define unified version strategy for Digital Asset Repository.

## Version Strategy

Digital Asset Repository uses:

- Major
- Minor
- Patch
- Deprecated
- Archive

## Version Format

Recommended format:

```text
AssetID-MAJOR.MINOR.PATCH
```

Examples:

```text
AST-2026-0001-1.0.0
IMG-2026-0001-1.0.0
VID-2026-0001-1.0.0
DOC-2026-0001-1.0.0
ART-2026-0001-1.0.0
```

## Version Types

### Major

Use for structural changes that affect asset usage, ownership, copyright, approval status, channel eligibility, related object references, or release readiness.

### Minor

Use for non-breaking additions or refinements that do not invalidate existing approved references.

### Patch

Use for correction, wording, metadata cleanup, reference clarification, or non-structural update.

### Deprecated

Use when an asset version should no longer be used for new release or channel publication.

### Archive

Use when an asset metadata version is permanently closed for active use and retained for historical traceability.

## Version Required Fields

- Version ID
- Canonical Asset ID
- Asset Type
- Version Type
- Version Number
- Change Reason
- Previous Version
- Replacement Version
- Effective Date
- Approval Status
- Reviewer
- Approval Record

## Version Rules

- Released versions must not be overwritten.
- Version history must be preserved.
- Major changes require review.
- Deprecated versions must identify replacement when available.
- Archived versions are read-only.
- Reference Path or Storage Location Reference changes require version impact review.
- Version changes update asset metadata only and do not copy or move actual files.

## Version

V1.0 Draft
