---
id: RUNTIME-0002-RETRY-POLICY
title: Runtime Retry Policy V1
version: V1.0
status: Draft
owner: AI Runtime Center
department: 16 AI Runtime Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - RUNTIME-0002-POLICY
  - RUNTIME-0001-STATE
  - SERVICE-0001-RUNTIME
tags:
  - retry-policy
  - recoverable-failure
---

# Runtime Retry Policy V1

## Purpose

This document defines Retry Policy for Runtime Execution Policy V1.

## Retry Policy Definition

Retry Policy defines when Runtime may retry execution after a recoverable failure, timeout, dependency interruption, or Service-level retry request.

Retry is a Runtime-controlled behavior.

Service may request retry through Service Result, but Runtime decides whether retry is allowed.

## Retry Preconditions

Runtime may retry only when:

1. Execution Session exists.
2. Execution Context can be preserved.
3. Prior attempt produced a traceable failure, timeout, or waiting result.
4. Failure is classified as recoverable.
5. Retry count is within allowed limit.
6. Service Contract allows retry.
7. Capability failure handling allows retry.
8. Repository update has not produced irreversible accepted output, or Rollback Policy allows compensation.
9. Approval Policy does not block retry.

## Retry Types

| Retry Type | Definition |
|---|---|
| Immediate Retry | Runtime retries without delay when dependency is transient. |
| Delayed Retry | Runtime waits before retry according to timeout or capacity rule. |
| Manual Retry | Runtime waits for human approval or operator action. |
| Partial Retry | Runtime retries only failed Service or Capability segment when trace allows. |
| Full Retry | Runtime retries the full Service execution in a new attempt under same Session or approved new Session. |

## Retry Decisions

| Decision | Runtime Action |
|---|---|
| Retry | Move state to Retrying and schedule next attempt. |
| Wait | Move state to Waiting until retry condition is satisfied. |
| Suspend | Suspend Session when retry depends on external condition. |
| Rollback | Invoke Rollback Policy before retry. |
| Block | Produce blocked result when retry is not allowed by policy. |
| Fail | Produce failed result when retry is exhausted or unsafe. |

## Retry Limits

Retry Policy must define:

1. Maximum retry count.
2. Retry interval rule.
3. Retry scope.
4. Retryable failure types.
5. Non-retryable failure types.
6. Required approval when retry may create business risk.
7. Rollback requirement before retry when output was partially produced.

## Retryable Conditions

Runtime may classify these as retryable when contract permits:

1. Temporary Service dependency unavailable.
2. Temporary Capability execution failure.
3. Temporary external reference unavailable.
4. Timeout that did not create irreversible side effect.
5. Queue or capacity interruption.
6. Review or approval delay that later resolves.

## Non-Retryable Conditions

Runtime must not retry when:

1. Service Contract is invalid.
2. Permission is invalid.
3. Capability is not approved.
4. Atomic Capability binding is missing.
5. Required Object is invalid.
6. Repository boundary is violated.
7. Input is invalid and cannot be corrected inside the same Session.
8. Retry would duplicate irreversible Repository update.
9. Approval has been rejected.

## Retry Trace

Every retry must record:

1. Attempt number.
2. Prior failure reason.
3. Retry decision.
4. Retry scope.
5. Retry delay when applicable.
6. Rollback requirement when applicable.
7. Approval requirement when applicable.
8. Trace ID.

## Status

Draft

## Owner

AI Runtime Center

## Notes

Retry Policy governs Runtime retry behavior only. It does not change Service Contract or Capability failure handling definitions.
