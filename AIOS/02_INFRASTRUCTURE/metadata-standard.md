# Metadata Standard

## Document Metadata

| Field | Value |
|---|---|
| Document ID | ARCH-META-STD-001 |
| Version | V1.0 |
| Status | Draft |
| Owner | AIOS Core |
| Scope | AIOS V0.1 Repository |
| Related Task | AIOS-TASK-0003 |

## Purpose

This specification defines the global metadata standard for AIOS.

The goal is to make AIOS documents, tasks, decisions, capabilities, knowledge assets, workflows, executive roles, and documentation easier to identify, search, review, version, connect, and maintain.

## Scope

This standard applies to the following AIOS asset types:

1. North Star
2. Architecture
3. Capability
4. Decision
5. Knowledge
6. Workflow
7. Task
8. Executive
9. Documentation

This standard does not modify the existing repository structure, Repository Standard, Naming Standard, or Lifecycle Standard.

## Metadata Field Standard

All future AIOS specification-style documents should use the following metadata fields when applicable.

| Field | Purpose | Required | Data Type | Naming Rule |
|---|---|---|---|---|
| `id` | Unique identifier for the asset or document. | Required | String | Must follow the AIOS prefix system such as `ARCH-`, `CAP-`, `DEC-`, `TASK-`. |
| `title` | Human-readable title of the asset or document. | Required | String | Use clear title case or stable descriptive naming. |
| `version` | Version of the document or asset. | Required | String | Use `Vx.x` or `Vx.x.x` format. |
| `status` | Current lifecycle status. | Required | String | Must use approved lifecycle values. |
| `owner` | Role or group responsible for maintaining the asset. | Required | String | Use stable role names such as `AIOS Core`, `CGO`, `CTO`, or approved owner names. |
| `reviewer` | Role or group responsible for review. | Optional | String | Use stable role names. Leave blank only if not yet assigned. |
| `created` | Date the asset or document was created. | Required | Date String | Use `YYYY-MM-DD`. |
| `updated` | Date the asset or document was last updated. | Required | Date String | Use `YYYY-MM-DD`. |
| `depends_on` | Documents or assets that must exist before this item is valid. | Optional | List of Strings | Use IDs or relative paths. Empty list allowed. |
| `related` | Related documents, assets, decisions, tasks, or capabilities. | Optional | List of Strings | Use IDs or relative paths. Empty list allowed. |
| `tags` | Search and classification tags. | Optional | List of Strings | Use lowercase kebab-case where possible. Empty list allowed. |

## Field Definitions

### id

`id` is the unique identifier for an AIOS asset.

Rules:

1. Must be unique within its asset type.
2. Must follow the Naming Standard prefix system.
3. Must remain stable after creation.
4. Must not be reused after archival.

Examples:

```yaml
id: CAP-GROWTH-0001
id: DEC-CYCLE-0001
id: ARCH-META-STD-001
```

### title

`title` is the readable name of the asset.

Rules:

1. Must clearly describe the asset.
2. Must not include temporary words such as `final`, `new`, or `latest`.
3. Should match the document title when possible.

### version

`version` identifies the current version.

Rules:

1. Must use `Vx.x` for major and minor versions.
2. May use `Vx.x.x` for patch versions.
3. Must change when the asset receives a governed update.

Examples:

```yaml
version: V1.0
version: V1.1
version: V1.0.1
```

### status

`status` identifies the current lifecycle state.

Allowed values:

1. Draft
2. Review
3. Approved
4. Running
5. Completed
6. Archived

Rules:

1. Must match the Lifecycle Standard.
2. Must not use informal status names.
3. Must be updated when the asset moves through lifecycle stages.

### owner

`owner` identifies the role or group responsible for maintaining the asset.

Rules:

1. Must use a stable role or group name.
2. Should not use personal names unless explicitly required.
3. Must be updated if ownership changes.

Examples:

```yaml
owner: AIOS Core
owner: CGO
owner: CTO
```

### reviewer

`reviewer` identifies the role or group responsible for review.

Rules:

1. Required when status is `Review`.
2. Recommended when status is `Approved`.
3. May be empty in early Draft documents.

### created

`created` identifies the creation date.

Rules:

1. Must use `YYYY-MM-DD`.
2. Must not change after creation.

### updated

`updated` identifies the most recent update date.

Rules:

1. Must use `YYYY-MM-DD`.
2. Must be updated when content changes.
3. Should not change for read-only review unless content is modified.

### depends_on

`depends_on` lists required upstream assets.

Rules:

1. Use an empty list if there are no dependencies.
2. Use IDs when referencing governed assets.
3. Use relative paths when referencing repository files without IDs.

Example:

```yaml
depends_on:
  - ARCH-REPO-STD-001
  - 02_INFRASTRUCTURE/naming-standard.md
```

### related

`related` lists relevant but non-blocking assets.

Rules:

1. Use an empty list if there are no related assets.
2. Do not use `related` as a substitute for `depends_on`.
3. Keep references stable and searchable.

### tags

`tags` are used for search, classification, and future AI retrieval.

Rules:

1. Use lowercase kebab-case where possible.
2. Avoid duplicate tags with the same meaning.
3. Use stable tags, not temporary notes.

Examples:

```yaml
tags:
  - infrastructure
  - metadata
  - standard
```

## YAML Header Standard

Future AIOS specification-style documents should use a YAML header when metadata needs to be machine-readable.

The YAML header must appear at the top of the document before the main title.

Standard format:

```yaml
---
id: CAP-GROWTH-0001
title: Growth Capability
version: V1.0
status: Approved
owner: CGO
reviewer: CTO
created: YYYY-MM-DD
updated: YYYY-MM-DD
depends_on: []
related: []
tags: []
---
```

## YAML Header Example

```yaml
---
id: ARCH-META-STD-001
title: Metadata Standard
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-06-30
updated: 2026-06-30
depends_on:
  - ARCH-REPO-STD-001
  - ARCH-NAME-STD-001
  - ARCH-LIFE-STD-001
related:
  - 02_INFRASTRUCTURE/repository-standard.md
  - 02_INFRASTRUCTURE/naming-standard.md
  - 02_INFRASTRUCTURE/lifecycle-standard.md
tags:
  - infrastructure
  - metadata
  - standard
---
```

## Compatibility Rules

This standard is compatible with AIOS V0.1.

Rules:

1. Existing placeholder files do not need to be rewritten immediately.
2. New specification-style documents should use this metadata standard.
3. Existing documents should migrate to this metadata standard during future major or minor updates.
4. Metadata must not conflict with the Naming Standard or Lifecycle Standard.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0003.

This completes the initial Infrastructure V1.0 foundation standard set:

1. Repository Standard
2. Naming Standard
3. Lifecycle Standard
4. Metadata Standard

