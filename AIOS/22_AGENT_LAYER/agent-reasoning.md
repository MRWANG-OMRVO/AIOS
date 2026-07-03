---
id: AGENT-LAYER-0024-REASONING
title: Agent Reasoning
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - AGENT-LAYER-0024
related: []
tags:
  - agent-reasoning
  - traceability
---

# Agent Reasoning

## Purpose

This document defines Agent reasoning and traceability standards.

## Reasoning Definition

Agent reasoning is the documented explanation of how Agent moves from input context to output decision.

Reasoning must be traceable and reviewable.

## Reasoning Components

Reasoning must include:

1. Intent Summary.
2. Context Summary.
3. Capability Matching Reason.
4. Constraint Analysis.
5. Risk Evaluation.
6. Path Selection Reason.
7. Fallback Reason.
8. Evidence References.

## Reasoning Rules

1. Agent must explain why a Capability was selected.
2. Agent must explain why alternative paths were rejected when material.
3. Agent must explain risk score.
4. Agent must identify constraints.
5. Agent must not hide uncertainty.
6. Agent must not present unsupported assumptions as facts.
7. Agent must not expose irrelevant internal processing detail.

## Traceability Requirements

Reasoning must trace to:

1. Executive Decision.
2. Workflow Context.
3. Event Data when available.
4. Capability Catalog.
5. Runtime State when available.
6. Historical Case Data when used.
7. Evidence.

## Status

Draft

## Owner

AIOS Core

## Notes

This standard defines reasoning records only. It does not define prompt or AI implementation.
