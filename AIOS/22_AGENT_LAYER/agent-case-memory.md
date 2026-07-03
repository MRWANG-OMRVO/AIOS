---
id: AGENT-LAYER-0024-MEMORY
title: Agent Case Memory
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - AGENT-LAYER-0024
related:
  - 07_KNOWLEDGE_SYSTEM
tags:
  - agent-case-memory
---

# Agent Case Memory

## Purpose

This document defines how Agent may reference Historical Case Data.

## Case Memory Definition

Case Memory is historical case data used by Agent for context understanding, risk evaluation, capability matching, and fallback planning.

Agent may reference Case Memory. Agent must not modify Knowledge Base or case records directly.

## Case Memory Inputs

Case Memory may include:

1. Historical decisions.
2. Previous execution plans.
3. Successful patterns.
4. Failed cases.
5. Risk outcomes.
6. Fallback outcomes.
7. Review records.

## Usage Rules

1. Agent may reference Case Memory for reasoning.
2. Agent must cite case reference when used.
3. Agent must not overwrite case memory.
4. Agent must not create new Knowledge objects directly.
5. Agent must not treat unverified historical cases as universal rules.
6. Agent must distinguish similar case from identical case.

## Case Memory Output

When Case Memory is used, Agent output should include:

1. Referenced Case ID.
2. Similarity reason.
3. Relevant lesson.
4. Risk implication.
5. Confidence impact.

## Status

Draft

## Owner

AIOS Core

## Notes

This document defines case memory reference rules only. It does not modify Knowledge Base.
