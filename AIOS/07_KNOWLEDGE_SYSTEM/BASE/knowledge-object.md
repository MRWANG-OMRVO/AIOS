---
id: KNOW-BASE-0001
title: Knowledge Object Definition
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-06-30
updated: 2026-06-30
depends_on:
  - ARCH-META-STD-001
related:
  - 02_INFRASTRUCTURE/metadata-standard.md
  - 02_INFRASTRUCTURE/naming-standard.md
  - 02_INFRASTRUCTURE/lifecycle-standard.md
  - 03_CAPABILITY/BASE/capability-template.md
tags:
  - knowledge
  - object-definition
  - base-object
---

# Knowledge Object Definition

## Document Metadata

| Field | Value |
|---|---|
| Document ID | KNOW-BASE-0001 |
| Version | V1.0 |
| Status | Draft |
| Owner | AIOS Core |
| Scope | Base object definition for AIOS Knowledge Objects |
| Related Task | AIOS-TASK-0005 |

## Purpose

This document defines the base Knowledge Object for AIOS.

A Knowledge Object is the foundational object used by all AIOS capabilities, workflows, decisions, and executive systems when they need to reference, store, verify, update, or reuse knowledge.

This file defines the object structure only. It does not create concrete knowledge and does not create a Knowledge Capability.

## Scope

This object definition applies to future knowledge used by:

1. Growth
2. Brand
3. Product
4. Supply
5. Workflow
6. Decision
7. Executive systems
8. Other future AIOS capabilities

This document does not modify Infrastructure standards, Capability Template, or existing repository structure.

## 1. Object Definition

A Knowledge Object is a structured unit of reusable knowledge.

It may represent a fact, rule, assumption, insight, source summary, decision context, failed case, successful pattern, strategy note, or operational learning.

Every Knowledge Object must be:

1. Identifiable
2. Traceable
3. Verifiable where possible
4. Connected to related objects or decisions
5. Maintained through a clear lifecycle
6. Safe to reference by future capabilities

## 2. Required Metadata

Every Knowledge Object must use a YAML Header compatible with the Metadata Standard.

Required fields:

| Field | Required | Type | Rule |
|---|---|---|---|
| `id` | Yes | String | Must use `KNOW-` prefix. |
| `title` | Yes | String | Must clearly describe the knowledge object. |
| `version` | Yes | String | Must use `Vx.x` or `Vx.x.x`. |
| `status` | Yes | String | Must follow Lifecycle Standard. |
| `owner` | Yes | String | Must be a stable owner role or group. |
| `reviewer` | Optional | String | Required when object enters Review. |
| `created` | Yes | Date String | Must use `YYYY-MM-DD`. |
| `updated` | Yes | Date String | Must use `YYYY-MM-DD`. |
| `depends_on` | Optional | List | Upstream standards, sources, or decisions. |
| `related` | Optional | List | Related knowledge, decisions, workflows, or capabilities. |
| `tags` | Optional | List | Stable search and classification tags. |

Recommended YAML Header:

```yaml
---
id: KNOW-EXAMPLE-0001
title: Example Knowledge Object
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: YYYY-MM-DD
updated: YYYY-MM-DD
depends_on: []
related: []
tags: []
---
```

## 3. Knowledge Type

Each Knowledge Object must declare its knowledge type.

Allowed types:

| Type | Definition |
|---|---|
| Fact | A factual statement or observed condition. |
| Rule | A reusable rule or operating constraint. |
| Assumption | A belief or working hypothesis that requires validation. |
| Insight | A synthesized understanding from signals, data, or experience. |
| Source Summary | A summarized reference from an internal or external source. |
| Decision Context | Knowledge used to support or explain a decision. |
| Failed Case | A recorded failure and its learning value. |
| Successful Pattern | A repeated or reusable success pattern. |
| Strategy Note | Strategic knowledge that informs future direction. |
| Operational Learning | Knowledge learned from execution or workflow feedback. |

Knowledge type must be stable. If the type changes, the object must be reviewed and updated.

## 4. Source

Every Knowledge Object must declare its source.

Source fields:

| Field | Required | Definition |
|---|---|---|
| Source Name | Yes | Name of the source. |
| Source Type | Yes | Internal / External / Decision / Workflow / Observation / User Feedback |
| Source Location | Optional | File path, link, system location, or reference note. |
| Source Date | Optional | Date the source was created or observed. |
| Source Owner | Optional | Owner of the source. |

Source rules:

1. A Knowledge Object must not hide its source.
2. If the source is unknown, mark it as `Unknown` and set confidence accordingly.
3. External sources should be verified before becoming Approved knowledge.
4. Decision-derived knowledge must reference the Decision ID.

## 5. Confidence

Every Knowledge Object must declare confidence level.

Allowed confidence levels:

| Confidence | Meaning |
|---|---|
| High | Strong evidence, reliable source, or repeated validation. |
| Medium | Reasonable evidence but not fully validated. |
| Low | Weak evidence, early signal, or uncertain source. |
| Unknown | Source or reliability is unclear. |

Confidence rules:

1. Confidence must match source quality and verification status.
2. Low or Unknown confidence objects must not be used as final decision truth without review.
3. Confidence can be upgraded or downgraded through verification.

## 6. Verification

Verification defines how a Knowledge Object is checked.

Verification fields:

| Field | Required | Definition |
|---|---|---|
| Verification Status | Yes | Unverified / Partially Verified / Verified / Rejected |
| Verification Method | Optional | How the knowledge was checked. |
| Verified By | Optional | Role or reviewer. |
| Verified Date | Optional | Date of verification. |
| Verification Notes | Optional | Notes about uncertainty, conflicts, or limitations. |

Verification rules:

1. Draft knowledge may remain Unverified.
2. Approved knowledge should be Verified or have a clear reason for partial verification.
3. Rejected knowledge must not be used as an active source of truth.
4. Conflicting knowledge must be linked through Relationships.

## 7. Relationships

Knowledge Objects must support relationships to other AIOS assets.

Relationship types:

| Relationship | Definition |
|---|---|
| Depends On | This object requires another object to be valid. |
| Supports | This object supports another object, decision, workflow, or capability. |
| Conflicts With | This object conflicts with another object. |
| Replaces | This object replaces an older object. |
| Derived From | This object was derived from another source or object. |
| Related To | General non-blocking relationship. |

Relationship rules:

1. Use IDs when available.
2. Use relative paths when IDs are not available.
3. Conflicts must not be hidden.
4. Replacements must preserve historical traceability.

## 8. Lifecycle

Knowledge Objects must follow lifecycle states from the Lifecycle Standard.

Allowed states:

```text
Draft
  ↓
Review
  ↓
Approved
  ↓
Running
  ↓
Completed
  ↓
Archived
```

Knowledge-specific interpretation:

| Status | Meaning for Knowledge Object |
|---|---|
| Draft | Knowledge has been captured but not reviewed. |
| Review | Knowledge is being checked for source, confidence, verification, and relationships. |
| Approved | Knowledge is approved for reference. |
| Running | Knowledge is actively used by a workflow, capability, or decision process. |
| Completed | Knowledge has completed its active use cycle but remains valid as history. |
| Archived | Knowledge is no longer active and is preserved for historical reference. |

## 9. Update Rules

Knowledge Objects must be updated when source, confidence, verification, or relationships change.

Update rules:

1. Do not overwrite historical meaning without recording the change.
2. Update `updated` when content changes.
3. Version must change for meaningful content updates.
4. Confidence changes must include a reason.
5. Verification changes must include reviewer or method when available.
6. If the object becomes misleading or obsolete, mark it for archival or replacement.

## 10. Archive Rules

Knowledge Objects must be archived when they are no longer valid, no longer active, or replaced by a better object.

Archive rules:

1. Archived knowledge must remain readable.
2. Archived knowledge must preserve original metadata.
3. Archived knowledge must explain why it was archived.
4. If replaced, the replacement object must be linked.
5. Archived knowledge must not be used as active decision truth.

## Object Template

Recommended structure for future Knowledge Objects:

```markdown
---
id: KNOW-EXAMPLE-0001
title: Example Knowledge Object
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: YYYY-MM-DD
updated: YYYY-MM-DD
depends_on: []
related: []
tags: []
---

# Example Knowledge Object

## Object Definition

TBD

## Knowledge Type

TBD

## Source

TBD

## Confidence

TBD

## Verification

TBD

## Relationships

TBD

## Lifecycle

TBD

## Update Rules

TBD

## Archive Rules

TBD
```

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0005.

This file is an Object Definition only. It does not create concrete knowledge and does not create a Knowledge Capability.

