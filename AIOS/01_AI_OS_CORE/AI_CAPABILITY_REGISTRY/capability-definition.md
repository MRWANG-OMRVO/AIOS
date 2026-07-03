---
id: CAP-REGISTRY-0001-DEFINITION
title: Capability Definition
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-REGISTRY-0001
related: []
tags:
  - capability-object
  - definition
---

# Capability Definition

## Purpose

This document defines the standard AI Capability Object.

## Capability Object

Every AI Capability must contain:

| Field | Required | Description |
|---|---|---|
| Capability ID | Yes | Unique capability identifier. |
| Capability Name | Yes | Human-readable capability name. |
| Category | Yes | Primary capability category. |
| Description | Yes | What the capability provides. |
| Owner Department | Yes | Department responsible for capability ownership. |
| Input Contract | Yes | Standard input required by capability. |
| Output Contract | Yes | Standard output produced by capability. |
| Supported Workflow | Yes | Workflows allowed to call this capability. |
| Supported Stage | Yes | Workflow stages allowed to call this capability. |
| Repository Access | Yes | Repository access requirement and boundary. |
| Runtime | Yes | Runtime used to access or manage capability execution. |
| Generator | Yes | Generator mapped to the capability. |
| Version | Yes | Capability version. |
| Status | Yes | Capability lifecycle status. |

## Capability Object Template

```yaml
capability_id: CAP-PROD-0001
capability_name: Formula Generator
category: Product
description: Generates formula proposal or formula structure through approved runtime and generator mapping.
owner_department: Product Studio
input_contract: CAP-CONTRACT-INPUT-0001
output_contract: CAP-CONTRACT-OUTPUT-0001
supported_workflow:
  - New Product Workflow
supported_stage:
  - Product Definition
repository_access:
  mode: controlled
  repository: Product Repository
runtime: AIOS Runtime
generator: Formula Generator
version: V1.0
status: Draft
```

## Definition Rules

1. Capability ID must not be reused.
2. Capability Name must be stable within a version.
3. Category must come from approved category list.
4. Input Contract and Output Contract must be explicit before Workflow use.
5. Repository Access must be declared but not directly called by Workflow.
6. Runtime must be declared before capability is execution-ready.
7. Generator must be mapped before capability is execution-ready.

## Status

Draft

## Owner

AIOS Core

## Notes

This definition establishes object structure only.
