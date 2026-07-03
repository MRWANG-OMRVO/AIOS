---
id: LIFECYCLE-VER-0001
title: Lifecycle Versioning
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0003
tags:
  - lifecycle-versioning
  - governance-only
---

# Lifecycle Versioning

## Purpose

This document defines versioning for all future Lifecycle definitions.

## Version Format

Lifecycle Version must use:

```text
Major.Minor.Revision
```

Example:

```text
1.0.0
```

## Major Version

Major Version changes when Lifecycle meaning, Lifecycle Type, Owner Department, standard status set, entry criteria, exit criteria, lifecycle rule, or required workflow relationship materially changes.

Major Version changes require full governance review.

## Minor Version

Minor Version changes when the Lifecycle remains compatible but gains clarification, optional workflow references, additional review requirements, expanded criteria, or improved documentation.

Minor Version changes require owner review and Business Workflow Center approval.

## Revision

Revision changes when wording, formatting, metadata, links, examples, or non-behavioral corrections are updated.

Revision changes require owner approval and change log entry.

## Change Log Standard

Every Lifecycle definition must maintain a change log with:

| Field | Requirement |
|---|---|
| Date | Date of change. |
| Version | Lifecycle version after the change. |
| Change Type | Major, Minor, or Revision. |
| Summary | Short description of the change. |
| Reason | Business or governance reason. |
| Owner Department | Department approving the lifecycle change. |
| Reviewer | Governance reviewer. |
| Impact | Impact on status set, criteria, related workflows, references, or archival. |

## Compatibility Rule

A new Lifecycle version must declare whether it is:

1. Compatible with the previous version.
2. Partially compatible with migration requirements.
3. Incompatible and requiring workflow or reference review.

## Workflow Impact Rule

Any Lifecycle version change that affects Related Workflow eligibility, status mapping, entry criteria, or exit criteria must trigger review of affected Workflow references.

This review does not modify Workflow Foundation files.

## Version Freeze Rule

An approved Lifecycle version must not be silently overwritten.

Every material change must create a new version and update the change log.

