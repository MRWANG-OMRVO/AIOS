# Product Versioning

## Purpose
Define version management for Product Studio Execution Layer V1.

## Versioned Objects
Version control applies to:
- Product definition
- SKU
- Formula
- BOM
- Specification
- Packaging Input
- Listing Input
- Release record

## Version Fields
Each versioned object must record:
- Object ID
- Object type
- Version
- Version status
- Effective date
- Deprecated date
- Change reason
- Source request
- Reviewer
- Approval status
- Linked dependencies

## Version Status
Supported version status:
- Draft
- In Review
- Approved
- Released
- Deprecated
- Archived

## Version Relationship
Each version must identify:
- Previous version
- Next version
- Replacement version
- Dependent versions
- Impacted SKU
- Impacted Formula
- Impacted BOM
- Impacted Specification

## Versioning Rules
- Do not overwrite released versions.
- Do not reuse archived IDs.
- Create new version for structural changes.
- Preserve change reason.
- Preserve approval status.
- Preserve dependency impact.

## Change Types

### Minor Change
Clarifies text, metadata, or non-structural field without changing SKU, Formula, BOM, or Specification behavior.

### Major Change
Changes SKU definition, formula percentage, material dependency, packaging dependency, specification, lifecycle status, or release readiness.

## Version
V1.0 Draft
