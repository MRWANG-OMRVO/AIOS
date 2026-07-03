---
id: KERNEL-0001-CHANGE
title: AIOS Kernel Change Policy
version: V1.0
status: Released
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - KERNEL-0001-DEFINITION
  - KERNEL-0001-VERSIONING
related: []
tags:
  - kernel-change-policy
---

# AIOS Kernel Change Policy V1.0

## Purpose

This document defines the AIOS Kernel change policy after V1.0 release.

## Core Rule

Kernel does not allow business modules to directly modify Kernel Objects.

Kernel can only change through:

`Major Version Upgrade`

## Prohibited Changes

Business modules must not:

1. Modify Kernel Object list.
2. Modify Kernel Object definition.
3. Modify Kernel Object boundary.
4. Modify Kernel Object versioning.
5. Modify Kernel Object map.
6. Modify Runtime Interface definition.
7. Modify Object Registry foundation rule.
8. Modify Capability Atomic Layer foundation rule.

## Allowed Actions

Business modules may:

1. Reference Kernel Objects.
2. Request new business objects through Object Registry rules.
3. Request new Capabilities through Capability Registry rules.
4. Request new Workflows through Workflow Foundation rules.
5. Propose Kernel Major Version Upgrade.

## Kernel Upgrade Process

Major Version Upgrade requires:

1. AIOS Core proposal.
2. Architecture Review.
3. Validation Framework review.
4. Dependency and boundary review.
5. Migration plan.
6. Release approval.
7. New Kernel version release.

## Enforcement

Unauthorized Kernel modification must be classified as:

`Blocking Governance Violation`

## Status

Released

## Owner

AIOS Core

## Notes

Change Policy closes Foundation and moves Kernel into controlled governance.
