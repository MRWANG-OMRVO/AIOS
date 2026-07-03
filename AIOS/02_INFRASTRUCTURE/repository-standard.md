# Repository Standard

## Document Metadata

| Field | Value |
|---|---|
| Document ID | ARCH-REPO-STD-001 |
| Version | V1.0 |
| Status | Draft |
| Owner | AIOS Core |
| Scope | AIOS V0.1 Repository |
| Related Task | AIOS-TASK-0002 |

## Purpose

This specification defines the repository standard for AIOS V0.1.

Its purpose is to keep the repository clear, maintainable, compatible with Codex, compatible with GitHub, and suitable for future knowledge system and local AI usage.

## Scope

This standard applies to the existing AIOS V0.1 repository structure.

It does not create new capabilities, does not change the architecture, and does not modify the Charter.

## Directory Responsibilities

| Directory | Responsibility |
|---|---|
| `00_NORTH_STAR/` | Stores the highest-level vision and principles for AIOS. |
| `01_AI_OS_CORE/` | Stores core AIOS definition and system boundary documents. |
| `02_INFRASTRUCTURE/` | Stores repository, execution, interface, naming, lifecycle, and engineering standards. |
| `03_CAPABILITY/` | Stores capability-level definitions and workflows. |
| `04_DIGITAL_EXECUTIVE/` | Stores digital executive role definitions. |
| `05_EXECUTIVE_EXPERIENCE/` | Stores executive experience specifications and related interface documents. |
| `06_EXECUTION_ENGINE/` | Stores execution engine interface and routing documents. |
| `07_KNOWLEDGE_SYSTEM/` | Stores knowledge system entry documents and future knowledge standards. |
| `08_DECISION_SYSTEM/` | Stores decision format and decision records. |
| `09_GOVERNANCE/` | Stores freeze rules, governance rules, and repository governance documents. |

## Allowed Files

The repository currently allows Markdown specification files only.

Allowed file types:

| File Type | Rule |
|---|---|
| `.md` | Allowed for specifications, definitions, records, logs, and placeholders. |

Files not currently allowed unless explicitly approved by AIOS Core:

| File Type | Rule |
|---|---|
| Source code files | Not allowed in V0.1 unless a future execution cycle approves code creation. |
| Binary files | Not allowed unless explicitly required for documentation. |
| Generated artifacts | Not allowed unless approved by AIOS Core. |
| Secrets or credentials | Never allowed. |

## Directories Restricted from Business Content

The following directories must not contain direct business execution content:

| Directory | Restriction |
|---|---|
| `00_NORTH_STAR/` | Must contain vision and principles only. |
| `01_AI_OS_CORE/` | Must contain core definitions and boundaries only. |
| `02_INFRASTRUCTURE/` | Must contain engineering and infrastructure standards only. |
| `06_EXECUTION_ENGINE/` | Must contain execution interface documents only. |
| `09_GOVERNANCE/` | Must contain governance rules only. |

Business content must be placed only in an approved capability, executive, experience, knowledge, or decision area according to its purpose.

## Document Placement Rules

Documents must be placed according to their primary function.

| Document Type | Location |
|---|---|
| Vision or principle | `00_NORTH_STAR/` |
| AIOS definition or boundary | `01_AI_OS_CORE/` |
| Repository or engineering standard | `02_INFRASTRUCTURE/` |
| Capability definition or workflow | `03_CAPABILITY/<CAPABILITY_NAME>/` |
| Digital executive role definition | `04_DIGITAL_EXECUTIVE/<ROLE>/` |
| Executive experience document | `05_EXECUTIVE_EXPERIENCE/<EXPERIENCE_NAME>/` |
| Execution interface | `06_EXECUTION_ENGINE/` |
| Knowledge system document | `07_KNOWLEDGE_SYSTEM/` |
| Decision format or decision record | `08_DECISION_SYSTEM/` |
| Governance rule | `09_GOVERNANCE/` |

If a document could fit multiple locations, it must be placed where its source of truth belongs.

## Decision Log Storage Rules

Decision records must be stored under:

```text
08_DECISION_SYSTEM/decision-log/
```

Decision records must use a stable Decision ID.

Required minimum fields:

- Decision ID
- Input Summary
- Recommendation or Analysis
- Final Outcome
- Status

No other directory should maintain a parallel long-term decision log.

## Archive Rules

Archived documents must remain readable and traceable.

Archive rules:

1. Do not delete historical standards unless explicitly approved.
2. Deprecated files should be marked as deprecated before archival.
3. Archived files must preserve original title, version, status, and owner.
4. Future archive folders must be created only when approved by AIOS Core.
5. Active documents must not point to archived files as their primary source of truth.

## Compatibility Rules

This standard must remain compatible with AIOS V0.1.

It does not require moving existing files, renaming existing files, or changing the current repository structure.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0002.

