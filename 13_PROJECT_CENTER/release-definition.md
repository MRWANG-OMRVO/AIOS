---
id: PROJECT-0001-RELEASE
title: Release Definition V1
version: V1.0
status: Established
owner: Project Center
department: 13 Project Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - release-definition
  - project-object
  - release-governance
---

# Release Definition V1

## Object Definition

Release defines an approved output package or version published from a Project.

A Release captures version, release notes, approval, and project traceability so enterprise outputs can be accepted, reused, audited, and archived.

## Required Fields

| Field | Definition |
|---|---|
| Release ID | Stable unique identifier for the Release. Format: `REL-YYYY-NNNN`. |
| Project | Parent Project reference. |
| Version | Release version identifier. |
| Release Notes | Summary of output, changes, scope, known limits, and references. |
| Approval | Approval status, approver, date, and decision reference when applicable. |

## Status Values

| Status | Meaning |
|---|---|
| Draft | Release package is being prepared. |
| Review | Release package is under review. |
| Pending Approval | Release requires approval before publication. |
| Approved | Release is approved. |
| Released | Release is published or made effective. |
| Rejected | Release approval failed. |
| Archived | Release is retained for history and reference only. |

## Version Rule

Release Version should use the standard format:

```text
VMAJOR.MINOR.PATCH
```

Example:

```text
V1.0.0
```

## Governance Rules

1. Release must belong to one Project.
2. Release must reference the approved Project version or Project state used for publication.
3. Release Notes must describe scope, changes, references, and known limitations.
4. Approval must be recorded before Released status.
5. Release must not change Workflow, Kernel, or Capability.
6. Release may reference Repository evidence but must not duplicate Repository source data.

## Quality Rule

Release is valid only when Release ID, Project, Version, Release Notes, and Approval are present or explicitly marked as not applicable.

