---
id: ARCH-IF-DEF-0001
title: Interface Definition
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-IF-LAYER-0001
related:
  - 16_INTERFACE_LAYER/interface-input-schema.md
  - 16_INTERFACE_LAYER/interface-output-schema.md
tags:
  - interface-layer
  - definition
---

# Interface Definition

## Purpose

This document defines what Interface is responsible for and what it excludes.

## Scope

This definition applies to all AIOS Interface Layer assets.

## Interface Responsibilities

Interface is responsible for:

1. Unified input protocol.
2. Unified output protocol.
3. Unified status.
4. Unified error categories.
5. Unified versioning.
6. Unified communication specification.

## Interface Is Not Responsible For

Interface is not responsible for:

1. Business logic.
2. Prompt.
3. AI.
4. Algorithm.
5. Capability.
6. Engine.
7. Agent.
8. Automation.
9. Runtime implementation.

## Boundary

Interface only defines protocol.

It must not become a business implementation, execution engine, agent behavior, or automation trigger.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0018.

