# AIOS Version Control Strategy V1

## Metadata

| Field | Value |
|---|---|
| Task ID | VERSION-0001 |
| Owner Center | 00 AIOS INDEX |
| Status | Strategy Defined |
| Scope | Git-based AIOS version control strategy |

## Purpose

Define how AIOS uses Git for whole-system version management.

This strategy defines commit unit, release boundary, branch strategy, and version rules.

## Strategy Summary

AIOS version control follows three principles:

1. Commit by Unit.
2. Release by Layer.
3. Version by System.

AIOS does not allow random file-level commits, unordered Framework commits, or unstructured commits.

## Commit Units

AIOS commits must be grouped by unit:

1. Kernel Unit.
2. Framework Unit.
3. Service Unit.
4. Application Unit.

Each commit must represent a coherent change within one unit unless a Governance-approved cross-unit release requires a coordinated commit sequence.

## Release Units

AIOS release units:

1. AIOS Kernel V1.0.
2. AIOS Runtime V1.0.
3. AIOS Enterprise V1.0.

Release boundaries must be explicit and traceable.

## Branch Strategy

AIOS branch strategy:

1. `main`.
2. `dev`.
3. `kernel`.
4. `runtime`.
5. `service`.
6. `application`.

## Version Rule

```text
Major = Architecture change
Minor = Capability addition
Patch = Fix / refinement
```

## Git Rules

AIOS must:

1. Commit by Unit.
2. Release by Layer.
3. Version by System.
4. Keep commits structured and traceable.
5. Align releases with approved boundaries.

AIOS must not:

1. Commit random file-level changes.
2. Commit unordered Framework changes.
3. Use unstructured commits.
4. Mix unrelated units in one commit.
5. Release without a defined release unit.

## Boundary Confirmation

This task only establishes AIOS Version Control Strategy V1.

It does not modify Kernel, Runtime, or Capability.

It does not execute Git changes, create branches, commit files, tag releases, or modify repository history.

