---
id: VALIDATION-FRAMEWORK-0026-DEPENDENCY
title: Dependency Validation
version: V1.0
status: Draft
owner: AIOS Core
reviewer: Chief AI Architect
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - VALIDATION-FRAMEWORK-0026
related: []
tags:
  - dependency-validation
---

# Dependency Validation

## Purpose

This document defines how to validate AIOS dependencies.

## Dependency Validation Scope

Dependency Validation checks:

1. Circular dependency.
2. Illegal reference.
3. Cross-layer call error.
4. Reverse dependency.
5. Missing dependency declaration.
6. Version incompatibility.

## Allowed Direction Principle

Dependencies must follow declared architecture direction and must not create hidden ownership.

Reference is allowed only when:

1. The referenced layer permits reference.
2. The depending layer declares the dependency.
3. The dependency does not create circular ownership.
4. Version compatibility is maintained.

## Dependency Checks

| Check | Question |
|---|---|
| Circular Dependency | Does dependency return to its source layer? |
| Illegal Reference | Does a layer reference a prohibited layer? |
| Cross-layer Error | Does a layer call across layers without allowed route? |
| Reverse Dependency | Does lower layer control upper layer? |
| Missing Declaration | Is a dependency used but not declared? |
| Version Compatibility | Are dependency versions compatible? |

## Dependency Score

Dependency Score is calculated from:

1. Circular dependency absence.
2. Illegal reference absence.
3. Cross-layer call compliance.
4. Dependency declaration completeness.
5. Version compatibility.

Each dimension is scored `0-10`.

## Failure Conditions

Dependency Validation fails when:

1. Circular dependency exists.
2. Illegal reference exists.
3. Lower layer controls upper layer.
4. Direct call bypasses required route.
5. Incompatible version dependency is used.

## Status

Draft

## Owner

AIOS Core

## Notes

Dependency Validation does not modify dependencies.
