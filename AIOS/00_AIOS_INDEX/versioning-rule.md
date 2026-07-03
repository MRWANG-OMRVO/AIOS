# Versioning Rule

## Purpose

Define AIOS version numbering rules.

## Version Format

AIOS uses semantic version meaning:

```text
Major.Minor.Patch
```

## Version Meaning

| Version Part | Meaning |
|---|---|
| Major | Architecture change. |
| Minor | Capability addition. |
| Patch | Fix / refinement. |

## Major Version

Major version changes are required when:

1. Architecture changes.
2. Kernel contracts change.
3. Release boundary changes.
4. System-level compatibility changes.
5. New architecture governance approval is required.

## Minor Version

Minor version changes are used when:

1. Capability is added.
2. Existing system remains compatible.
3. Release boundary remains stable.
4. No architecture expansion occurs.

## Patch Version

Patch version changes are used when:

1. Fixes are applied.
2. Documentation is refined.
3. Naming is clarified.
4. Existing behavior is preserved.
5. No new Capability or architecture change is introduced.

## Versioning Rule

```text
Major = Architecture change
Minor = Capability addition
Patch = Fix / refinement
```

## System Versioning

AIOS must version by system:

1. AIOS Kernel.
2. AIOS Runtime.
3. AIOS Enterprise.

Each system version must identify the release unit and included commit units.

## Boundary Confirmation

Versioning Rule defines version policy only.

It does not modify Kernel, Runtime, or Capability and does not create a release tag.

