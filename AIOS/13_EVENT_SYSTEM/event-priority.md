---
id: ARCH-EVENT-PRIORITY-0001
title: Event Priority
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EVENT-SYSTEM-0001
related:
  - 12_EXECUTIVE_LAYER/priority-matrix.md
tags:
  - event-system
  - priority
---

# Event Priority

## Purpose

This document defines AIOS Event priority levels.

## Scope

Priority applies to all events in the AIOS Event System.

## Priority Levels

| Priority | Definition | Handling |
|---|---|---|
| Critical | Urgent event with major business, compliance, customer, factory, or system impact. | Immediate review and routing. |
| High | Important event affecting sales, customer experience, brand, compliance, or release. | Prioritize in current cycle. |
| Medium | Useful event for improvement, investigation, or planning. | Schedule for review. |
| Low | Low-urgency event for reference or future planning. | Backlog or low-priority review. |
| Archive | Event preserved for history without active handling. | Archive only. |

## Rules

1. Critical events must not wait for normal backlog review.
2. Compliance or release-blocking events should be Critical or High.
3. Archive priority must not be used to hide unresolved risk.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0015.

