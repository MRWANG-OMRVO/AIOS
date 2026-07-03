---
id: SERVICE-0001-RUNTIME
title: Service Runtime
version: V1.0
status: Established
owner: Enterprise Service Center
department: 17 Enterprise Service Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - SERVICE-0001-FRAMEWORK
  - SERVICE-0001-CONTRACT
  - RUNTIME-0001-CORE
tags:
  - service-runtime
  - runtime-call
  - execution-control
---

# Service Runtime

## Purpose

This document defines how Runtime calls Service.

Service Runtime is a service-layer rule set. It does not modify Runtime Core.

## Runtime Invocation Rule

Runtime may call Service only when:

1. Service exists.
2. Service status allows execution.
3. Service Contract is active.
4. Runtime invocation permission is valid.
5. Required context is restored.
6. Required input is valid.
7. Required Capability references are available.
8. Required Object and Repository references are available when applicable.

## Invocation Flow

```text
Runtime Request
  -> Restore Context
  -> Resolve Service
  -> Validate Service Contract
  -> Resolve Capability Composition
  -> Execute Capability through Runtime Binding
  -> Collect Service Result
  -> Issue Repository Update Instruction when allowed
  -> Return Execution Result
```

Service Runtime adds Service resolution between Runtime and Capability.

It does not change Runtime Core state machine or Runtime Core execution records.

## Service Execution States

Service execution state must be recorded as part of Runtime trace.

| State | Meaning |
|---|---|
| ServiceRequested | Runtime request identifies a Service. |
| ServiceResolved | Service identity, version, category, and status are resolved. |
| ContractValidated | Service Contract is active and compatible. |
| CapabilityCompositionResolved | Capability references and composition order are resolved. |
| ServiceExecuting | Service is coordinating Capability execution. |
| ServiceWaiting | Service is waiting for input, approval, external reference, or scheduled continuation. |
| ServiceBlocked | Service cannot continue because required validation failed. |
| ServiceFailed | Service reached terminal failure. |
| ServiceCompleted | Service completed and returned Service Result. |

## Runtime Responsibilities

Runtime remains responsible for:

1. Receiving execution request.
2. Restoring context.
3. Creating or resuming execution session.
4. Managing execution queue.
5. Validating Service Contract before execution.
6. Executing Capability and Atomic Capability through approved Runtime Binding.
7. Producing Execution Result.
8. Issuing controlled Repository Update Instruction.
9. Preserving trace.

## Service Responsibilities

Service is responsible for:

1. Defining business execution purpose.
2. Declaring Service Contract.
3. Declaring Capability composition.
4. Mapping Service input to Capability input.
5. Mapping Capability output to Service Result.
6. Applying Service acceptance rules.
7. Returning Service Result to Runtime.
8. Preserving trace references.

## Service Is Not Responsible For

Service is not responsible for:

1. Runtime state machine.
2. Runtime queue implementation.
3. Workflow definition.
4. Capability definition.
5. Atomic Capability implementation.
6. Repository schema.
7. Direct repository write.
8. Agent or Automation behavior.

## Trace Chain

Every Runtime-called Service must preserve this trace chain:

```text
Request ID
  -> Runtime Context ID
  -> Runtime Session ID
  -> Service ID
  -> Service Version
  -> Service Contract ID
  -> Capability Reference
  -> Atomic Capability Reference
  -> Object Reference
  -> Repository Reference
  -> Service Result ID
  -> Execution Result ID
```

## Failure Handling

Service failure must be returned to Runtime as Service Result.

| Failure Type | Required Runtime Outcome |
|---|---|
| Service not found | Blocked |
| Service inactive | Blocked |
| Contract invalid | Blocked |
| Input invalid | Blocked |
| Capability unavailable | Blocked |
| Capability execution failed | Failed or Retrying |
| Review required | Waiting |
| Repository instruction rejected | Failed or Blocked |

## Runtime Boundary Confirmation

Service Runtime:

1. Does not modify Runtime.
2. Does not replace Runtime execution flow.
3. Does not create a direct execution path outside Runtime.
4. Does not permit Service to call Repository directly.
5. Does not permit Service to bypass Capability Contract or Runtime Binding.

