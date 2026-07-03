---
id: OBJ-REGISTRY-0001-REFERENCE
title: Object Reference
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - OBJ-REGISTRY-0001
related: []
tags:
  - object-reference
  - reference-contract
---

# Object Reference

## Purpose

This document defines how Runtime and AIOS components reference Enterprise Objects.

## Reference Contract Definition

Reference Contract is the approved structure used to request, resolve, and return Enterprise Object references through Object Registry.

## Reference Contract Fields

| Field | Required | Description |
|---|---|---|
| Reference ID | Yes | Unique reference request identifier. |
| Object ID | Optional | Registry object identifier when known. |
| Canonical ID | Yes | Canonical object identity requested. |
| Object Category | Yes | Requested object category. |
| Request Source | Yes | Runtime, Workflow, Capability, or other approved source. |
| Access Purpose | Yes | Why object reference is requested. |
| Repository Source | Optional | Repository source resolved by registry. |
| Library Source | Optional | Library source resolved by registry. |
| Version Requirement | Optional | Required object version or compatibility range. |
| Status Requirement | Optional | Required object status. |
| Evidence | Optional | Evidence or context for request. |

## Reference Response Fields

| Field | Required | Description |
|---|---|---|
| Reference ID | Yes | Original reference request identifier. |
| Resolution Status | Yes | Resolved, blocked, failed, or not found. |
| Object ID | Yes | Resolved Object ID. |
| Canonical ID | Yes | Resolved Canonical ID. |
| Repository Source | Yes | Authorized Repository Source. |
| Library Source | Optional | Authorized Library Source. |
| Reference Scope | Yes | Allowed reference scope. |
| Version | Yes | Resolved object version. |
| Access Boundary | Yes | Runtime access boundary. |

## Reference Rules

1. Runtime must request object reference through Object Registry.
2. Runtime must not construct Repository path directly.
3. Registry must resolve Canonical ID to authorized source.
4. Reference Contract must preserve request source.
5. Reference Contract must preserve access purpose.
6. Blocked or failed resolution must include reason.

## Status

Draft

## Owner

AIOS Core

## Notes

Object Reference defines reference contract only. It does not access Repository.
