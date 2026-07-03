---
id: RUNTIME-0002-START-POLICY
title: Runtime Start Policy V1
version: V1.0
status: Draft
owner: AI Runtime Center
department: 16 AI Runtime Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - RUNTIME-0002-POLICY
  - RUNTIME-0001-CONTEXT
  - RUNTIME-0001-SESSION
  - SERVICE-0001-CONTRACT
tags:
  - start-policy
  - resume-policy
  - suspend-policy
  - timeout-policy
  - completion-policy
---

# Runtime Start Policy V1

## Purpose

This document defines Start Policy for Runtime Execution Policy V1.

It also defines the entry behavior for Resume, Suspend, Timeout, and Completion because these policies control whether execution may enter, leave, pause, or close an active Runtime Session.

## Start Policy Definition

Start Policy defines when Runtime may start a Service execution.

Runtime must evaluate Start Policy before resolving Service execution.

## Start Preconditions

Runtime may start execution only when:

1. Execution Request exists.
2. Execution Context is restored or created.
3. Execution Session is created.
4. Service Reference is resolved.
5. Service Contract exists and is active.
6. Required input is present and valid.
7. Required permission is valid.
8. Required Project and Workflow references are valid when applicable.
9. Required Object and Repository references are valid when applicable.
10. Required Capability composition is declared by Service Contract.
11. No blocking policy decision exists.

## Start Decisions

| Decision | Runtime Action |
|---|---|
| Allow | Move Session to Ready and continue to Service execution. |
| Wait | Move Session to Waiting until dependency, input, or approval is available. |
| Block | Produce blocked Execution Result with policy reason. |
| Fail | Produce failed Execution Result when start validation itself fails irrecoverably. |

## Start Blocking Conditions

Runtime must block start when:

1. Context restoration fails.
2. Service is missing.
3. Service status does not allow execution.
4. Service Contract is missing, inactive, or incompatible.
5. Input violates Service Contract.
6. Permission is invalid.
7. Capability composition is missing.
8. Required Object reference is invalid.
9. Repository access rule is invalid.
10. Start would bypass Runtime, Service, or Capability boundary.

## Resume Policy

Resume Policy defines when Runtime may resume a paused, waiting, retrying, or recovered Session.

Runtime may resume execution only when:

1. Session ID is valid.
2. Context ID is valid.
3. Prior state allows resume.
4. Last policy decision allows resume.
5. Waiting dependency is resolved.
6. Approval requirement is satisfied when applicable.
7. Timeout boundary has not been exceeded or has approved extension.
8. Service Contract remains compatible.
9. Trace ID can be preserved.

Resume decisions:

| Decision | Runtime Action |
|---|---|
| Allow | Move Session to Ready or Running. |
| Wait | Keep Session in Waiting. |
| Block | Produce blocked result or require operator intervention. |
| Fail | Produce failed result when resume is impossible. |

## Suspend Policy

Suspend Policy defines when Runtime must pause execution without terminal failure.

Runtime may suspend execution when:

1. Approval is required.
2. External dependency is not ready.
3. Input is incomplete but recoverable.
4. Timeout policy requires waiting rather than failure.
5. Resource capacity is temporarily unavailable.
6. Human review is required before completion.

Suspend rules:

1. Suspend must preserve Context ID and Session ID.
2. Suspend must record reason.
3. Suspend must record resume condition.
4. Suspend must not produce terminal Execution Result.
5. Suspended Session must be resumable or cancellable.

## Timeout Policy

Timeout Policy defines the time boundary for Runtime-controlled execution.

Timeout scope may apply to:

1. Execution Request intake.
2. Context restoration.
3. Queue waiting time.
4. Service Contract validation.
5. Service execution.
6. Capability execution.
7. Approval waiting time.
8. Repository update instruction.
9. Completion closure.

Timeout decisions:

| Decision | Runtime Action |
|---|---|
| Continue | Execution remains within timeout boundary. |
| Wait | Runtime extends waiting state when policy permits. |
| Retry | Runtime retries if timeout is recoverable. |
| Suspend | Runtime suspends when external condition controls timing. |
| Fail | Runtime fails when timeout is terminal. |
| Block | Runtime blocks when timeout violates governance or approval rules. |

## Completion Policy

Completion Policy defines when Runtime may mark execution complete.

Runtime may complete execution only when:

1. Service Result exists.
2. Service Result satisfies Service Contract.
3. Required Capability outputs are traceable.
4. Required Object and Repository references are traceable.
5. Repository Update Instruction is completed, accepted, or explicitly not required.
6. Approval requirement is satisfied or result is marked review-pending.
7. Failure and rollback policies have no unresolved action.
8. Execution Result can be produced.
9. Trace chain is complete.

Completion decisions:

| Decision | Runtime Action |
|---|---|
| Complete | Produce successful Execution Result and close Session. |
| Review | Move Session to Waiting or CompletedWithReview according to Service Contract. |
| Wait | Keep Session open until required condition is satisfied. |
| Block | Produce blocked Execution Result. |
| Fail | Produce failed Execution Result. |

## Status

Draft

## Owner

AI Runtime Center

## Notes

Start, Resume, Suspend, Timeout, and Completion policies govern Runtime Session behavior. They do not modify Runtime Core or Service Layer definitions.
