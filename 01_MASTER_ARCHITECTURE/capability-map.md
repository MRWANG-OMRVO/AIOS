---
id: MASTER-CAPABILITY-MAP-0001
title: Capability Map V1
version: V1.0
status: Draft
owner: AIOS Platform
reviewer: AIOS Platform Governance
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - MASTER-ARCH-MAP-0001
related:
  - AIOS/14_CAPABILITY_LAYER/README.md
  - AIOS/03_CAPABILITY/KNOWLEDGE/knowledge-capability.md
  - AIOS/03_CAPABILITY/GROWTH/definition.md
  - AIOS/03_CAPABILITY/AUTOMATION_PLATFORM/automation-platform-capability.md
  - 20_PRODUCT_STUDIO/25_CAPABILITY_PACKAGING_V1/README.md
  - 04_PACKAGING_DESIGN/24_CAPABILITIES/capability-catalog.md
tags:
  - capability-map
  - capability-catalog
---

# Capability Map V1

## Purpose

This document lists established Capability references for navigation.

## Capability Catalog

| Capability | Repository Reference | Owner | Version | Status | Notes |
|---|---|---|---|---|---|
| Capability Layer Standard | `AIOS/14_CAPABILITY_LAYER/` | AIOS Core | V1.0 | Frozen | Core standard for capability architecture, lifecycle, routing, quality, review, workflow, dependency, and versioning. |
| Knowledge Capability | `AIOS/03_CAPABILITY/KNOWLEDGE/knowledge-capability.md` | AIOS Core | V1.0 | Current | Knowledge capability reference. |
| Growth Capability | `AIOS/03_CAPABILITY/GROWTH/definition.md` | AIOS Core | V1.0 | Current | Growth capability reference. |
| Automation Platform Capability | `AIOS/03_CAPABILITY/AUTOMATION_PLATFORM/automation-platform-capability.md` | AIOS Core | V1.0 | Current | Automation platform capability reference only. |
| Packaging Capability V1 | `20_PRODUCT_STUDIO/25_CAPABILITY_PACKAGING_V1/` | Product Studio | V1.0 | Current | Product Studio packaging capability package. |
| Packaging Design Capability Catalog | `04_PACKAGING_DESIGN/24_CAPABILITIES/` | Packaging Studio | V1.0 | Current | Packaging capability catalog and quality references. |

## Capability Relationship

```text
Scenario
-> Studio
-> Capability Reference
-> Workflow
-> Output
```

## Capability Boundary

This map lists existing Capability references only.

It does not create a new Capability and does not modify any Capability repository.
