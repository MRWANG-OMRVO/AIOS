---
id: SERVICE-0001-REFERENCE
title: Service Reference
version: V1.0
status: Established
owner: Enterprise Service Center
department: 17 Enterprise Service Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - SERVICE-0001-FRAMEWORK
  - SERVICE-0001-CONTRACT
tags:
  - service-reference
  - relationship-model
  - boundary-safe-reference
---

# Service Reference

## Purpose

This document defines how Service references Runtime, Capability, Atomic Capability, Repository, Object, Project, and Workflow.

## Reference Principle

Service references external systems.

Service does not copy, own, modify, or replace referenced definitions.

## Canonical Relationship

```text
Runtime
  -> Service
  -> Capability
  -> Atomic Capability
  -> Repository
```

This relationship is mandatory for Service execution.

## Reference Map

| Service Need | Reference Source | Service Action | Modification Allowed |
|---|---|---|---|
| Runtime invocation | Runtime Core | Receive call and return Service Result. | No |
| Business execution scope | Service Contract | Validate input, output, dependency, and acceptance. | Yes, Service-owned contract only |
| Capability composition | Capability Registry | Reference approved Capability IDs and versions. | No |
| Atomic execution unit | Atomic Capability Registry | Trace through Capability composition. | No |
| Runtime binding | Capability Runtime Binding | Require Runtime to execute through approved binding. | No |
| Business object | Business Object Center or Object Registry | Reference required Object. | No |
| Project scope | Project Center | Reference Project when execution is project-bound. | No |
| Workflow context | Workflow Center | Reference Workflow and Stage when Runtime request comes from Workflow. | No |
| Repository persistence | Repository reference | Use Runtime-controlled update instruction only. | No schema modification |

## Runtime Reference

Service may reference Runtime only for:

1. Invocation source.
2. Context ID.
3. Session ID.
4. Trace ID.
5. Execution Result ID.
6. Runtime boundary policy.

Service must not define Runtime state machine, queue behavior, timeout behavior, retry engine, or execution session structure.

## Capability Reference

Service must reference Capability by:

1. Capability ID.
2. Capability version or compatibility range.
3. Capability contract reference.
4. Composition role.
5. Input mapping.
6. Output mapping.
7. Failure handling.

Service must not modify Capability definition, Capability contract, Capability runtime map, or Capability versioning rules.

## Atomic Capability Reference

Service may preserve Atomic Capability trace through Capability composition.

Service must not directly select arbitrary Atomic Capability nodes unless the approved Capability contract exposes that selection as part of its composition rule.

Atomic Capability execution remains controlled by Runtime Binding.

## Repository Reference

Service may reference Repository only through:

1. Object Reference.
2. Capability contract.
3. Atomic Capability Runtime Binding.
4. Runtime-controlled Repository Update Instruction.

Service must not directly write, rewrite, migrate, delete, or redefine Repository data or schema.

## Object Reference

Object Reference must include:

1. Object ID or object type.
2. Object owner.
3. Object version or status when available.
4. Repository location when allowed.
5. Service usage purpose.
6. Review or permission requirement when applicable.

## Project Reference

Project Reference must include:

1. Project ID.
2. Project name.
3. Project status.
4. Service role in the project.
5. Trace relationship to Service Result.

Project Reference does not make Service a project management system.

## Workflow Reference

Workflow Reference may be used when Runtime invokes Service from a Workflow or Stage.

Workflow Reference must include:

1. Workflow ID.
2. Workflow version.
3. Stage ID when applicable.
4. Stage purpose.
5. Service execution role.
6. Next-stage expectation when applicable.

Service must not modify Workflow logic, Stage definition, Gate definition, or Deliverable definition.

## Reference Integrity Rule

Every Service reference must be:

1. Traceable.
2. Version-aware.
3. Owner-aware.
4. Contract-aware.
5. Boundary-safe.
6. Reviewable.

## Prohibited Paths

The following execution paths are prohibited:

```text
Request -> Service
Service -> Repository
Service -> Atomic Capability -> Repository
Workflow -> Service -> Repository
Capability -> Service
Repository -> Service
```

The approved execution path is:

```text
Request
  -> Runtime
  -> Service
  -> Capability
  -> Atomic Capability
  -> Runtime-controlled Repository Update Instruction
```

