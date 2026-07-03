---
id: RUNTIME-0002-REFERENCE
title: Runtime Policy Reference V1
version: V1.0
status: Draft
owner: AI Runtime Center
department: 16 AI Runtime Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - RUNTIME-0002-POLICY
  - RUNTIME-0002-START-POLICY
  - RUNTIME-0002-RETRY-POLICY
  - RUNTIME-0002-ROLLBACK-POLICY
  - RUNTIME-0002-APPROVAL-POLICY
  - RUNTIME-0002-FAILURE-POLICY
related:
  - SERVICE-0001-FRAMEWORK
  - SERVICE-0001-RUNTIME
  - SERVICE-0001-CONTRACT
tags:
  - runtime-policy-reference
  - service-policy-reference
  - policy-acceptance
---

# Runtime Policy Reference V1

## Purpose

This document defines how Runtime Execution Policy is referenced by Runtime and Service.

## Reference Relationship

```text
Runtime
  -> Execution Policy
  -> Service
  -> Capability
```

Runtime owns and evaluates Execution Policy.

Service references Execution Policy through Service Contract and Service Runtime rules.

Capability is executed only after Runtime policy allows Service execution and capability composition.

## Policy Reference Map

| Policy | File | Referenced By | Governs |
|---|---|---|---|
| Execution Policy | `execution-policy.md` | Runtime, all Services | Unified Runtime behavior standard |
| Start Policy | `start-policy.md` | Runtime, Service Contract | Start execution |
| Resume Policy | `start-policy.md` | Runtime, Service Runtime | Resume waiting or paused execution |
| Retry Policy | `retry-policy.md` | Runtime, Service Contract | Recoverable retry behavior |
| Rollback Policy | `rollback-policy.md` | Runtime, Service Contract | Partial output and compensation behavior |
| Suspend Policy | `start-policy.md` | Runtime, Service Runtime | Non-terminal pause behavior |
| Approval Policy | `approval-policy.md` | Runtime, Service Contract | Approval gates and authority validation |
| Timeout Policy | `start-policy.md` | Runtime, Service Contract | Time boundary behavior |
| Failure Policy | `failure-policy.md` | Runtime, Service Runtime | Failure classification and handling |
| Completion Policy | `start-policy.md` | Runtime, Service Contract | Completion and result closure |

## Service Reference Rule

Every Service Contract should reference Runtime Execution Policy by policy version.

Service Contract may declare policy-specific requirements, including:

1. Start preconditions.
2. Approval gates.
3. Retry limit.
4. Rollback or compensation requirement.
5. Timeout scope.
6. Failure handling preference.
7. Completion evidence.

Service Contract must not redefine Runtime Execution Policy.

## Runtime Policy Evaluation Order

Runtime should evaluate policies in this order:

```text
Start Policy
  -> Approval Policy
  -> Timeout Policy
  -> Failure Policy
  -> Retry Policy
  -> Rollback Policy
  -> Resume or Suspend Policy
  -> Completion Policy
```

Policy order may vary only when the Execution State requires a specific policy first.

## Policy-to-State Mapping

| Runtime State | Primary Policy |
|---|---|
| Requested | Start Policy |
| ContextRestoring | Start Policy |
| ContextRestored | Start Policy |
| Queued | Start Policy or Timeout Policy |
| Ready | Start Policy |
| Running | Timeout Policy, Approval Policy, Failure Policy |
| Waiting | Resume Policy, Approval Policy, Timeout Policy |
| Paused | Resume Policy or Suspend Policy |
| Retrying | Retry Policy |
| RepositoryUpdating | Approval Policy, Timeout Policy, Failure Policy, Rollback Policy |
| StageAdvancing | Completion Policy or Approval Policy |
| Completed | Completion Policy |
| Blocked | Failure Policy |
| Failed | Failure Policy and Rollback Policy |

## Policy Boundary Confirmation

Runtime Execution Policy:

1. Is not a new Layer.
2. Does not modify Runtime Core files.
3. Does not modify Service Layer files.
4. Does not modify Capability files.
5. Does not modify Repository files.
6. Provides a unified policy set that all Services can reference.

## Acceptance Mapping

| Acceptance Requirement | Evidence |
|---|---|
| Runtime Execution Policy established | `execution-policy.md` defines unified policy set. |
| Start Policy established | `start-policy.md` defines start preconditions and decisions. |
| Resume Policy established | `start-policy.md` defines resume rules. |
| Retry Policy established | `retry-policy.md` defines retry eligibility and limits. |
| Rollback Policy established | `rollback-policy.md` defines rollback and compensation rules. |
| Suspend Policy established | `start-policy.md` defines suspend rules. |
| Approval Policy established | `approval-policy.md` defines approval gates and decisions. |
| Timeout Policy established | `start-policy.md` defines timeout scope and decisions. |
| Failure Policy established | `failure-policy.md` defines failure classification and handling. |
| Completion Policy established | `start-policy.md` defines completion requirements. |
| All Services can reference unified execution strategy | `runtime-policy-reference.md` defines Service reference rule. |
| AIOS Runtime behavior standard unified | Policy reference map establishes one shared Runtime behavior standard. |

## Required Service Contract Reference Example

```yaml
runtime_policy:
  policy_set: RUNTIME-0002
  policy_version: V1.0
  start_policy: RUNTIME-0002-START-POLICY
  retry_policy: RUNTIME-0002-RETRY-POLICY
  rollback_policy: RUNTIME-0002-ROLLBACK-POLICY
  approval_policy: RUNTIME-0002-APPROVAL-POLICY
  failure_policy: RUNTIME-0002-FAILURE-POLICY
  completion_policy: RUNTIME-0002-START-POLICY
```

## Status

Draft

## Owner

AI Runtime Center

## Notes

Runtime Policy Reference allows Services to cite one unified Runtime policy set without changing Service Layer definitions.
