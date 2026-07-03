---
id: LIFECYCLE-REF-0001
title: Lifecycle Reference Rule
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0003
tags:
  - lifecycle-reference-rule
  - governance-only
---

# Lifecycle Reference Rule

## Purpose

This document defines how Lifecycle references Workflow, Repository, Library, Project, and AI Capability.

## Reference Principle

Lifecycle records references only.

Lifecycle must not copy, own, modify, or replace referenced data, systems, assets, workflows, or platform capabilities.

## Workflow Reference Rule

Workflow must belong to one Lifecycle.

Workflow reference must include:

1. Workflow ID.
2. Workflow Name.
3. Workflow Version.
4. Workflow Owner.
5. Lifecycle role.
6. Lifecycle status relevance.
7. Workflow status.

Lifecycle may govern when a Workflow is allowed to operate, but it does not modify Workflow Foundation.

## Repository Reference Rule

Related Repository references identify authoritative evidence, objects, records, or deliverables used by the lifecycle.

Repository reference must include:

1. Repository name.
2. Repository path or identifier.
3. Referenced object or record.
4. Version or status when applicable.
5. Repository owner.
6. Usage purpose.

Lifecycle must not copy Repository data.

## Library Reference Rule

Related Library references identify reusable standards, templates, policies, assets, or examples used by the lifecycle.

Library reference must include:

1. Library name.
2. Library path or identifier.
3. Referenced item.
4. Version or release status.
5. Usage purpose.

Lifecycle must not modify Library content.

## Project Reference Rule

Lifecycle may reference projects when lifecycle state is tied to a project or initiative.

Project reference must include:

1. Project ID.
2. Project name.
3. Project owner.
4. Lifecycle role in the project.
5. Project status.

Project reference does not turn Lifecycle into a project management object.

## AI Capability Reference Rule

Lifecycle may reference approved AI Capability lifecycle support or lifecycle-relevant AI Capability status.

AI Capability reference must include:

1. AI Capability ID or name.
2. AIOS Platform approval status.
3. Lifecycle relevance.
4. Input boundary.
5. Output boundary.
6. Human review requirement.

Lifecycle must not create, implement, modify, or bypass AI Capability.

## Reference Integrity Rule

Every Lifecycle reference must be:

1. Traceable.
2. Version-aware when applicable.
3. Owner-aware.
4. Reviewable.
5. Boundary-safe.

