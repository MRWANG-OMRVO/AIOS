# Release Unit Definition

## Purpose

Define AIOS release units and release boundaries.

## Release Unit Principle

A release unit is a coherent system boundary that can be versioned, frozen, reviewed, and released.

AIOS releases must be organized by Layer or system boundary, not by random file state.

## Release Units

| Release Unit | Scope | Boundary |
|---|---|---|
| AIOS Kernel V1.0 | Kernel rules, core contracts, architecture baseline. | Architecture-level release. |
| AIOS Runtime V1.0 | Runtime behavior, runtime binding, execution readiness. | Runtime-level release. |
| AIOS Enterprise V1.0 | Enterprise operating system, repositories, libraries, governance, platform references. | Enterprise-level release. |

## Release Requirements

Every release must define:

1. Release Unit.
2. Version.
3. Scope.
4. Included commit units.
5. Excluded areas.
6. Compatibility note.
7. Freeze status.
8. Rollback reference.

## Release Boundary Rule

AIOS must release by Layer or system boundary:

```text
Kernel Release
-> Runtime Release
-> Enterprise Release
```

Application releases must reference the appropriate Kernel, Runtime, and Enterprise versions.

## Release Freeze

A release may be marked Frozen only when:

1. Scope is complete.
2. Commit units are traceable.
3. Version is assigned.
4. Boundary is declared.
5. Governance approval is recorded when required.

## Boundary Confirmation

Release Unit Definition defines release strategy only.

It does not tag releases, modify Git history, or modify Kernel, Runtime, or Capability.

