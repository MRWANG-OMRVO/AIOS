---
id: CAP-REGISTRY-0001-CONTRACT
title: Capability Contract
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - CAP-REGISTRY-0001
related:
  - 16_INTERFACE_LAYER
tags:
  - capability-contract
  - input-output
---

# Capability Contract

## Purpose

This document defines the standard input and output contract model for AI Capabilities.

## Input Contract

Capability Input Contract must include:

| Field | Required | Description |
|---|---|---|
| Request ID | Yes | Unique request identifier. |
| Workflow ID | Yes | Workflow requesting the capability. |
| Stage ID | Yes | Workflow stage requesting the capability. |
| Capability ID | Yes | Capability being called. |
| Source | Yes | Calling workflow or stage. |
| Input Payload | Yes | Capability input data. |
| References | Optional | Related product, case, event, knowledge, or repository references. |
| Evidence | Optional | Evidence supporting the request. |
| Constraints | Optional | Compliance, brand, marketplace, or business constraints. |
| Runtime Requirement | Yes | Runtime requirement for capability execution. |
| Version | Yes | Contract version. |

## Output Contract

Capability Output Contract must include:

| Field | Required | Description |
|---|---|---|
| Request ID | Yes | Original request identifier. |
| Capability ID | Yes | Capability producing the output. |
| Status | Yes | Output status. |
| Output Payload | Yes | Capability output data. |
| Repository Reference | Optional | Repository reference created or used by runtime or generator. |
| Evidence | Optional | Evidence preserved or produced. |
| Validation Result | Optional | Contract validation result. |
| Error | Optional | Error details if failed. |
| Next Action | Optional | Suggested next workflow action. |
| Version | Yes | Contract version. |

## Contract Rules

1. Workflow must call Capability through Input Contract.
2. Capability must return Output Contract.
3. Capability must not expose direct Repository write path to Workflow.
4. Runtime Requirement must be explicit.
5. Contract must preserve Workflow ID and Stage ID.
6. Contract must preserve Capability ID.
7. Contract version must be compatible with Runtime Map.

## Status Values

Capability output status must be one of:

1. `Pending`
2. `Running`
3. `Completed`
4. `Failed`
5. `Blocked`
6. `Needs Review`
7. `Archived`

## Status

Draft

## Owner

AIOS Core

## Notes

Contract defines communication rules only. It does not execute capability.
