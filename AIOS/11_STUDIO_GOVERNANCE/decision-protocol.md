---
id: ARCH-STUDIO-DECISION-0001
title: Studio Decision Protocol
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-STUDIO-GOV-0001
related:
  - 08_DECISION_SYSTEM/decision-format.md
tags:
  - studio-governance
  - decision
---

# Studio Decision Protocol

## Purpose

This document defines how Studio decisions must be recorded.

## Scope

This protocol applies to decisions made inside or across all AIOS Studios.

## Decision Fields

| Field | Required | Description |
|---|---|---|
| Decision ID | Yes | Unique decision identifier. |
| Decision Owner | Yes | Role responsible for the decision. |
| Decision Reason | Yes | Why the decision was made. |
| Evidence | Yes | Facts, files, reviews, or signals supporting the decision. |
| Alternatives | Optional | Options considered before the decision. |
| Impact | Yes | Affected Studio, knowledge, case, workflow, cost, time, or risk. |
| Approval | Yes | Approval level or approver. |
| Status | Yes | Draft / Review / Approved / Released / Archived. |

## Rules

1. Studio decisions must be traceable.
2. Decisions affecting release must include approval.
3. Decisions with unresolved conflicts must reference conflict records.
4. Decisions should link to meeting and review records when available.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0013.

