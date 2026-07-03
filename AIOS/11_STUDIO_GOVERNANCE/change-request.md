---
id: ARCH-STUDIO-CR-0001
title: Studio Change Request Protocol
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-STUDIO-GOV-0001
related:
  - 11_STUDIO_GOVERNANCE/decision-protocol.md
tags:
  - studio-governance
  - change-request
---

# Studio Change Request Protocol

## Purpose

This document defines how Studio change requests are created and tracked.

## Scope

This protocol applies to changes affecting Studio work, knowledge, cases, workflows, decisions, or releases.

## Change Request Fields

| Field | Required | Description |
|---|---|---|
| CR ID | Yes | Unique change request identifier. |
| Requester | Yes | Person or role requesting the change. |
| Reason | Yes | Why the change is needed. |
| Affected Studio | Yes | Studio affected by the change. |
| Affected Knowledge | Optional | Related knowledge affected. |
| Affected Case | Optional | Related Studio case affected. |
| Affected Workflow | Optional | Related workflow affected. |
| Priority | Yes | Low / Medium / High / Critical. |
| Status | Yes | Draft / Review / Approved / Rejected / Completed / Archived. |

## Rules

1. Change requests must be explicit.
2. High-impact changes require review.
3. Changes affecting release require approval.
4. Changes affecting multiple Studios require escalation when ownership is unclear.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0013.

