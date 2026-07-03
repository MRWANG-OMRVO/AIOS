---
id: CAP-REGISTRY-0001-REFERENCE
title: Capability Reference Model
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-REGISTRY-0001
related:
  - 15_WORKFLOW_LAYER
tags:
  - capability-reference
  - workflow-stage
---

# Capability Reference Model

## Purpose

This document defines how Workflow and Stage reference AI Capability.

## Reference Chain

```text
Workflow
  -> Stage
  -> Capability
  -> Runtime
  -> Generator
  -> Repository
```

## Reference Rules

1. Workflow must reference Capability ID.
2. Stage must reference Capability ID and Contract Version.
3. Capability must declare Runtime.
4. Runtime must map to Generator.
5. Generator must use approved Repository Access.
6. Workflow must not call Repository path directly.
7. Workflow must not call Generator directly.
8. Stage must not bypass Capability.

## Workflow Reference Template

```yaml
workflow_id: WF-NEW-PRODUCT-0001
stage_id: STAGE-PRODUCT-DEFINITION
capability_reference:
  capability_id: CAP-PROD-0001
  capability_name: Formula Generator
  contract_version: V1.0
  runtime: AIOS Runtime
  required_output: Formula Proposal
```

## Supported Workflow and Stage Rule

Capability may be used only when:

1. Workflow is listed in Supported Workflow.
2. Stage is listed in Supported Stage.
3. Input Contract is satisfied.
4. Runtime Map is available.
5. Capability Status allows use.

## Capability Status Use Rules

| Status | Workflow Use |
|---|---|
| Draft | Reference for planning only. |
| Review | Reference for validation only. |
| Approved | Workflow may call in controlled mode. |
| Released | Workflow may call in production mode. |
| Deprecated | Existing workflow only. |
| Archived | No new workflow use. |

## Status

Draft

## Owner

AIOS Core

## Notes

Reference Model defines call relationship only. It does not create Workflow.
