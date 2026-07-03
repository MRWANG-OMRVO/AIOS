---
id: SERVICE-0001-VERSIONING
title: Service Versioning
version: V1.0
status: Established
owner: Enterprise Service Center
department: 17 Enterprise Service Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - SERVICE-0001-DEFINITION
  - SERVICE-0001-CONTRACT
tags:
  - service-versioning
  - lifecycle
  - compatibility
  - release-governance
---

# Service Versioning

## Purpose

This document defines versioning, lifecycle, compatibility, release, and deprecation governance for Service.

## Version Principle

Service versioning governs Service-owned definitions only.

It does not version Runtime, Workflow, Capability, Atomic Capability, Repository, Project, or Object definitions.

## Version Format

Service Version must use:

```text
V<major>.<minor>
```

Examples:

1. `V1.0`
2. `V1.1`
3. `V2.0`

## Versioned Service Assets

The following Service-owned assets are versioned:

1. Service definition.
2. Service Group membership.
3. Service Contract.
4. Service input schema reference.
5. Service output schema reference.
6. Capability composition declaration.
7. Runtime invocation rule.
8. Acceptance rule.
9. Failure handling rule.
10. Review rule.

## Version Change Types

| Change Type | Version Impact | Examples |
|---|---|---|
| Patch | No public version change required unless governance requires record. | Typo, clarification, non-functional documentation improvement. |
| Minor | Increase minor version. | Add optional input, add compatible output, expand review note, add compatible Capability version range. |
| Major | Increase major version. | Change required input, remove output, change acceptance rule, change Capability composition incompatibly, change Repository access mode. |

## Compatibility Rules

1. Service must remain compatible with its active Service Contract.
2. Service Contract must remain compatible with referenced Capability Contracts.
3. Service must declare compatible Capability versions.
4. Service must not assume Atomic Capability compatibility outside Capability Contract.
5. Runtime invocation compatibility must be validated before execution.
6. Incompatible contract change requires a new major Service version.
7. Deprecated Capability reference requires Service review.

## Service Lifecycle

| Status | Meaning | Allowed Action |
|---|---|---|
| Draft | Service is being created. | Edit and review. |
| Review | Service is under governance review. | Validate contract and dependencies. |
| Approved | Service is approved but not broadly active. | Controlled execution only. |
| Active | Service is available for Runtime execution. | Runtime may call according to contract. |
| Deprecated | Service remains for existing dependencies but should not be used for new requests. | Existing execution only when allowed. |
| Archived | Service is preserved for history. | No execution. |

## Release Requirements

A Service version may be released only when:

1. Service definition is complete.
2. Service Contract is complete.
3. Capability composition is declared.
4. Capability versions are compatible.
5. Runtime invocation rule is defined.
6. Input and output contracts are valid.
7. Failure handling is defined.
8. Trace rule is defined.
9. Boundary confirmation is complete.
10. Owner approval is recorded.

## Deprecation Rules

Service may be deprecated when:

1. A replacement Service exists.
2. Referenced Capability is deprecated.
3. Contract is no longer compatible with Runtime invocation requirements.
4. Business purpose is no longer active.
5. Governance requires retirement.

Deprecated Service must declare:

1. Deprecation date.
2. Replacement Service when available.
3. Existing dependency impact.
4. Last allowed execution condition.
5. Archive plan.

## Version Trace

Every Service execution must record:

1. Service ID.
2. Service Version.
3. Service Contract ID.
4. Service Contract Version.
5. Capability IDs and versions.
6. Runtime Context ID.
7. Runtime Session ID.
8. Service Result ID.

## Boundary Confirmation

Service Versioning:

1. Does not modify Runtime versioning.
2. Does not modify Workflow versioning.
3. Does not modify Capability versioning.
4. Does not modify Atomic Capability versioning.
5. Does not modify Repository versioning.
6. Governs Service-owned assets only.

