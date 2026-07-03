# Commit Policy

## Genesis Commit

The first repository commit is:

```text
AIOS Foundation V1.0 Released
```

## Commit Standard

Each commit should express one complete engineering intent. Prefer concise,
auditable messages that include the task number when available.

Recommended format:

```text
<TASK-ID>: <engineering change summary>
```

Example:

```text
GIT-0001: Establish AIOS Git engineering baseline
```

## Commit Rules

- Keep commits focused.
- Avoid committing dependencies, caches, temporary exports, and local previews.
- Update documentation when behavior, structure, ownership, or policy changes.
- Do not rewrite published release history without explicit approval.

## Commit Acceptance

A commit is acceptable when it has clear scope, can be reviewed independently,
and does not weaken the AIOS Foundation V1.0 baseline.
