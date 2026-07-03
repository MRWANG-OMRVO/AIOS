---
id: AUTO-LAYER-0025-RETRY
title: Automation Retry Controller
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - AUTO-LAYER-0025
related:
  - 21_RUNTIME_LAYER
tags:
  - automation-retry
---

# Automation Retry Controller

## Purpose

This document defines Retry Controller standards for Automation Layer.

## Retry Controller Definition

Retry Controller defines how Automation handles retryable trigger, dispatch, execution, monitoring, or recovery failures.

Retry Controller does not decide business direction and does not override Runtime retry policy.

## Retry Inputs

Retry may use:

1. Automation Loop ID.
2. Trigger ID.
3. Event ID.
4. Runtime State.
5. Failure reason.
6. Retry count.
7. Retry limit.
8. Recovery status.

## Retry Rules

1. Retry must be allowed by policy.
2. Retry must not exceed retry limit.
3. Retry must preserve original trigger and event references.
4. Retry must not bypass Runtime recovery policy.
5. Retry must not call Agent repeatedly without reason.
6. Retry failure must produce Failure Handler input.

## Retry Outcomes

| Outcome | Definition |
|---|---|
| Retry Scheduled | Retry is scheduled. |
| Retry Started | Retry has started. |
| Retry Succeeded | Retry completed successfully. |
| Retry Failed | Retry failed. |
| Retry Blocked | Retry cannot continue. |

## Status

Draft

## Owner

AIOS Core

## Notes

This retry standard does not implement retry logic.
