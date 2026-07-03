---
id: BUSINESS-SCENARIO-DEPENDENCY-0001
title: Scenario Dependency Map V1
version: V1.0
status: Draft
owner: AIOS Business Scenario
reviewer: AIOS Platform
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - BUSINESS-SCENARIO-DECISION-0001
related:
  - scenario-routing.md
tags:
  - scenario-dependency
---

# Scenario Dependency Map V1

## Purpose

This document defines allowed and forbidden dependencies for the Business Scenario Layer.

## Allowed Dependencies

Scenario may depend on:

1. AIOS Core, read-only.
2. Platform Registry.
3. Studio Definition.
4. Capability Definition.
5. Interface Schema.

## Forbidden Dependencies

Scenario must not depend on:

1. Engine instance.
2. Runtime instance.
3. Agent instance.
4. Automation instance, not enabled.

## Dependency Map

```text
Business Scenario
-> AIOS Core, read-only
-> Platform Registry
-> Studio Definition
-> Capability Definition
-> Interface Schema
```

## Dependency Rules

1. Core dependency is read-only.
2. Platform Registry dependency is lookup-only.
3. Studio Definition dependency is mapping-only.
4. Capability Definition dependency is allocation-only.
5. Interface Schema dependency is validation-only.
6. No dependency may create direct execution authority.
7. No dependency may modify Core, Platform, or Studio content.

## Dependency Review

Each Scenario must validate:

1. Scenario Type exists in Scenario Catalog.
2. Studio mapping exists.
3. Capability reference is available.
4. Interface Schema is compatible, if required.
5. Forbidden dependency is absent.
6. Boundary check is passed.

## Boundary Check

Dependency mapping does not instantiate Engine, Runtime, Agent, or Automation.
