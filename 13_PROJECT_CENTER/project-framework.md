---
id: PROJECT-0001
title: Enterprise Project Framework V1
version: V1.0
status: Established
owner: Project Center
department: 13 Project Center
created: 2026-07-03
updated: 2026-07-03
tags:
  - enterprise-project-framework
  - project-center
  - business-object
  - governance-only
---

# Enterprise Project Framework V1

## Purpose

Enterprise Project Framework V1 establishes the unified Project model for AIOS Enterprise.

Project is the highest business object in AIOS Enterprise. All enterprise business work must belong to a Project before it can be planned, executed, reviewed, released, or archived.

## Framework Scope

This framework establishes Project Framework only.

It defines:

1. Project as the first business object of AIOS Enterprise.
2. Four Project Framework objects: Project, Milestone, Sprint, and Release.
3. Required fields for each object.
4. Standard relationship from Project to Release.
5. Project versioning and change governance.
6. Boundaries with Kernel, Workflow, and Capability.

It does not define Kernel behavior, Workflow logic, Capability execution, Repository schema, Runtime engine, or department operating procedure.

## Core Object Summary

| Object | Purpose |
|---|---|
| Project | Highest business object and enterprise work container. |
| Milestone | Gate-based outcome checkpoint under a Project. |
| Sprint | Time-boxed execution container under a Project. |
| Release | Approved output package or version published from a Project. |

## Project-First Rule

AIOS Enterprise must treat Project as the first business object.

All business activities must preserve Project traceability:

```text
Business Activity
-> Project
-> Sprint
-> Task
-> Milestone
-> Release
```

No Task, Milestone, Sprint, Release, business record, or execution item should operate without a Project reference unless it is explicitly marked as enterprise-level governance material.

## Required Framework Files

| File | Purpose |
|---|---|
| `project-framework.md` | Overall framework, scope, object summary, and boundary confirmation. |
| `project-definition.md` | Project object definition and field rules. |
| `milestone-definition.md` | Milestone object definition and field rules. |
| `sprint-definition.md` | Sprint object definition and field rules. |
| `release-definition.md` | Release object definition and field rules. |
| `project-relationship.md` | Project relationship chain and traceability rules. |
| `project-versioning.md` | Versioning, change, and release governance rules. |

## Boundary Confirmation

This framework:

1. Does not modify Kernel.
2. Does not modify Workflow.
3. Does not modify Capability.
4. Does not create Runtime execution logic.
5. Does not change Repository schema.
6. Establishes Project Framework only.

