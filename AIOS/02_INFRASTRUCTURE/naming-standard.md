# Naming Standard

## Document Metadata

| Field | Value |
|---|---|
| Document ID | ARCH-NAME-STD-001 |
| Version | V1.0 |
| Status | Draft |
| Owner | AIOS Core |
| Scope | AIOS V0.1 Repository |
| Related Task | AIOS-TASK-0002 |

## Purpose

This specification defines the naming and coding standard for AIOS documents, tasks, decisions, logs, and system assets.

The goal is to make future additions easy to identify, search, reference, and manage through GitHub, Codex, knowledge systems, and local AI.

## Scope

This standard applies to future AIOS documents, tasks, decisions, knowledge records, memory records, execution records, and system logs.

It does not require renaming existing V0.1 placeholder files.

## Prefix Standard

All future AIOS records should use the following prefix system when an ID is required:

| Prefix | Meaning | Usage |
|---|---|---|
| `NS-` | North Star | Vision, principles, long-term direction |
| `ARCH-` | Architecture | Architecture, infrastructure, repository, system standards |
| `CAP-` | Capability | Capability definitions, capability workflows, capability records |
| `DEC-` | Decision | Decision records and decision logs |
| `KNOW-` | Knowledge | Knowledge assets and knowledge records |
| `MEM-` | Memory | Organizational memory and learning records |
| `TASK-` | Task | Engineering, governance, or execution tasks |
| `EXEC-` | Execution | Execution engine records, execution contracts, execution traces |
| `LOG-` | System Log | System logs, audit logs, lifecycle logs |

## ID Format

Recommended ID format:

```text
PREFIX-DOMAIN-NNN
```

Examples:

```text
ARCH-REPO-001
ARCH-NAME-001
CAP-GROWTH-001
DEC-CYCLE-001
TASK-AIOS-0002
LOG-SYSTEM-001
```

Where:

| Segment | Meaning |
|---|---|
| `PREFIX` | Standard prefix from this naming standard |
| `DOMAIN` | Short domain or subject name |
| `NNN` | Sequential number |

## File Naming Rules

Markdown files must use lowercase kebab-case unless a directory-specific convention already exists.

Recommended:

```text
repository-standard.md
naming-standard.md
lifecycle-standard.md
decision-format.md
role-definition.md
```

Avoid:

```text
Repository Standard.md
repositoryStandard.md
repo_std_final.md
new document.md
```

## Directory Naming Rules

The AIOS V0.1 directory structure currently uses uppercase numbered directories.

Existing directory convention:

```text
NN_DIRECTORY_NAME/
```

Examples:

```text
00_NORTH_STAR/
02_INFRASTRUCTURE/
08_DECISION_SYSTEM/
```

This convention must remain unchanged for V0.1 compatibility.

## Document Title Rules

Document titles should be clear, stable, and aligned with file purpose.

Recommended title format:

```markdown
# Document Title
```

For specification files, use a concise title matching the standard name.

## Decision Naming Rules

Decision records must use `DEC-` or an approved cycle ID when created by an AIOS cycle.

Examples:

```text
DEC-GROWTH-001
AIOS-CYCLE-001
```

Cycle-based decisions must still be stored in the Decision System.

## Task Naming Rules

Tasks must use `TASK-` or an approved task ID format.

Examples:

```text
TASK-AIOS-0002
AIOS-TASK-0002
```

If a user provides a task ID, preserve the user-provided ID.

## Cross-reference Rules

When referencing documents, use exact relative file paths where practical.

Example:

```text
02_INFRASTRUCTURE/repository-standard.md
```

When referencing a record, include its ID.

Example:

```text
Decision Record: AIOS-CYCLE-001
```

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0002.

