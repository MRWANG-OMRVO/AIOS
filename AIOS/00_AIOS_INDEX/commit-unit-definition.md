# Commit Unit Definition

## Purpose

Define AIOS Git commit units.

## Commit Unit Principle

A commit unit is the smallest structured unit that may be committed as one coherent Git change.

AIOS commits must be organized by unit, not by random file changes.

## Kernel Unit

Kernel Unit covers changes to the AIOS kernel definition, kernel rules, core contracts, and kernel-level architecture decisions.

Commit requirements:

1. Must have approved architecture reason.
2. Must not be mixed with application or service changes.
3. Must reference affected kernel scope.
4. Must require Major version consideration when architecture changes.

## Framework Unit

Framework Unit covers changes to AIOS framework definitions, governance frameworks, lifecycle frameworks, validation frameworks, and structural system rules.

Commit requirements:

1. Must be ordered according to framework dependency.
2. Must not be committed out of sequence.
3. Must identify affected framework.
4. Must include release or compatibility note when needed.

## Service Unit

Service Unit covers service-level definitions, reusable service rules, integration support, and service-facing configuration or documentation.

Commit requirements:

1. Must identify service boundary.
2. Must not modify Kernel or Runtime unless separately approved.
3. Must include dependency and compatibility notes.

## Application Unit

Application Unit covers application-level implementation, application documentation, application templates, and application-specific configuration.

Commit requirements:

1. Must identify application boundary.
2. Must reference official Repository / Library / Platform where applicable.
3. Must not introduce new AIOS architecture.

## Cross-unit Change

Cross-unit changes require a planned sequence:

```text
Architecture / Governance Approval
-> Kernel or Framework Commit
-> Runtime or Service Commit
-> Application Commit
-> Release Note
```

## Boundary Confirmation

Commit Unit Definition defines Git commit grouping only.

It does not modify Kernel, Runtime, or Capability.

