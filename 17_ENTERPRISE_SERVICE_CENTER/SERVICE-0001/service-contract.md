---
id: SERVICE-0001-CONTRACT
title: Service Contract
version: V1.0
status: Established
owner: Enterprise Service Center
department: 17 Enterprise Service Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - SERVICE-0001-DEFINITION
tags:
  - service-contract
  - input-output
  - runtime-validation
  - capability-composition
---

# Service Contract

## Purpose

This document defines the Service Contract required for Runtime to call Service and for Service to compose Capability.

## Contract Principle

Service Contract is the formal agreement between Runtime and Service.

Runtime must validate the Service Contract before execution.

Service must execute only within the Service Contract.

## Contract Required Fields

| Field | Required | Description |
|---|---|---|
| Contract ID | Yes | Unique Service Contract identifier. |
| Service ID | Yes | Service governed by the contract. |
| Contract Version | Yes | Version of the contract. |
| Input Schema Reference | Yes | Allowed input fields, types, and required values. |
| Output Schema Reference | Yes | Expected output fields, result type, and completion evidence. |
| Capability Composition | Yes | Approved Capability references and order rules. |
| Runtime Invocation Rule | Yes | Conditions under which Runtime may call the Service. |
| Object Reference Rule | Conditional | Required Object references and version expectations. |
| Repository Access Rule | Conditional | Repository reference mode through Capability and Runtime Binding. |
| Permission Rule | Yes | Who or what may request execution. |
| Review Rule | Conditional | Required review, approval, or gating before completion. |
| Failure Rule | Yes | Allowed failure states and recovery behavior. |
| Trace Rule | Yes | Required trace chain from Runtime to Service and Capability. |
| Acceptance Rule | Yes | Conditions for accepted Service Result. |
| Boundary Rule | Yes | Explicit non-modification and non-bypass constraints. |

## Input Contract

Service Input Contract must define:

1. Input payload structure.
2. Required and optional fields.
3. Source of each input field.
4. Allowed object references.
5. Allowed project or workflow references when applicable.
6. Validation rules.
7. Missing input handling.
8. Sensitive or restricted field handling.

Runtime must block execution when required input is missing, invalid, unauthorized, or incompatible with the Service version.

## Output Contract

Service Output Contract must define:

1. Service Result structure.
2. Output references.
3. Validation summary.
4. Capability result references.
5. Repository update instruction references when persistence is required.
6. Review or approval status.
7. Error or block reason when execution does not complete.
8. Next action instruction when Runtime must continue, wait, retry, or stop.

## Capability Composition Contract

Service must declare Capability composition as references only.

Capability Composition must include:

| Field | Required | Description |
|---|---|---|
| Capability ID | Yes | Capability used by Service. |
| Capability Version | Yes | Required or compatible version. |
| Contract Reference | Yes | Capability contract used by Service. |
| Composition Role | Yes | Purpose of the Capability in Service execution. |
| Order Rule | Conditional | Sequential, parallel, conditional, fallback, or review-gated. |
| Input Mapping | Yes | Service input fields passed to Capability. |
| Output Mapping | Yes | Capability output fields returned to Service Result. |
| Failure Handling | Yes | Block, retry, fallback, wait, or fail. |

Service Contract must not copy Capability definitions into Service.

## Service Result Status

Service Result Status must be one of:

| Status | Meaning |
|---|---|
| Completed | Service completed and acceptance rules were satisfied. |
| CompletedWithReview | Service completed but requires review before downstream use. |
| Waiting | Service is waiting for input, approval, external reference, or scheduled continuation. |
| Blocked | Service cannot proceed because required reference, permission, contract, or dependency is missing or invalid. |
| Failed | Service attempted execution and reached terminal failure. |
| Retrying | Service is scheduled for retry according to failure rule. |

## Contract Validation Rules

1. Runtime must validate Service Contract before Service execution.
2. Service must validate Capability composition before invoking Capability references.
3. Service Contract must preserve Capability contract compatibility.
4. Service Contract must preserve Object and Repository boundary rules.
5. Service Contract must declare all required review gates.
6. Service Contract must not weaken Runtime, Workflow, Capability, Atomic Capability, or Repository boundaries.
7. Any incompatible contract change requires a new Service version.

## Acceptance Rules

A Service Result is accepted only when:

1. Runtime invocation is valid.
2. Service Contract is valid and active.
3. Required input is valid.
4. Required Capability references are valid.
5. Required Object and Repository references are valid when applicable.
6. Output matches the Output Contract.
7. Required review status is satisfied or explicitly marked as pending.
8. Runtime trace is complete.

