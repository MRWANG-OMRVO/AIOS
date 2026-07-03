---
id: ARCH-EXEC-ROUTING-0001
title: Executive Routing
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EXEC-LAYER-0001
related:
  - 12_EXECUTIVE_LAYER/studio-selection.md
tags:
  - executive-layer
  - routing
---

# Executive Routing

## Purpose

This document defines Executive input and output fields.

## Scope

Executive Routing receives business inputs and produces routing decisions for Studio or no-action handling.

## Supported Inputs

| Input Type | Description |
|---|---|
| Review Intelligence | Review, rating, customer sentiment, or feedback signal. |
| Factory Event | Factory quality, production, delivery, or operational event. |
| Product Proposal | Product improvement, formula, feature, or version proposal. |
| Brand Proposal | Brand language, positioning, identity, or content proposal. |
| Compliance Alert | Regulatory, platform, claim, or policy warning. |
| Finance Alert | Cost, margin, risk, cash, or budget warning. |
| Knowledge Update | Knowledge change, correction, or new learning. |
| Manual Request | Human-submitted request. |
| Business Request | General business request requiring classification. |

## Executive Outputs

| Output | Required | Description |
|---|---|---|
| Decision | Yes | Executive routing or action decision. |
| Priority | Yes | P0-P3 priority. |
| Owner | Yes | Responsible owner or Studio. |
| Studio | Yes | Selected Studio, Knowledge, or No Action. |
| Execution Plan | Yes | Action scope, deliverables, and routing plan. |
| Deadline | Optional | Required completion date when applicable. |
| Dependencies | Optional | Related Studios, knowledge, cases, or approvals. |
| Risk | Yes | Risk level and risk notes. |
| Approval | Yes | Required approval path. |
| Status | Yes | Current routing status. |

## Studio Routing Options

1. Packaging
2. Product
3. Brand
4. Factory
5. Operation
6. Finance
7. Knowledge
8. No Action

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0014.

