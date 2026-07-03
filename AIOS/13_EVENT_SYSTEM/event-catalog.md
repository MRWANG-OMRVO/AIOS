---
id: ARCH-EVENT-CATALOG-0001
title: Event Catalog
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EVENT-SYSTEM-0001
related:
  - 13_EVENT_SYSTEM/event-routing.md
tags:
  - event-system
  - catalog
---

# Event Catalog

## Purpose

This document defines AIOS Event categories and event names.

## Scope

This catalog applies to AIOS Event System V1.

## Business Events

1. ReviewImported
2. ReviewAnalyzed
3. DecisionCreated
4. CaseCreated
5. CaseUpdated
6. KnowledgeUpdated

## Packaging Events

1. PackagingProposalCreated
2. PackagingReviewStarted
3. PackagingApproved
4. PackagingReleased
5. PackagingArchived

## Product Events

1. ProductCreated
2. FormulaUpdated
3. SpecificationChanged
4. ProductReleased

## Brand Events

1. BrandLanguageUpdated
2. BrandAssetUpdated
3. BrandReleased

## Factory Events

1. FactoryIssueDetected
2. ProductionReleased
3. QCCompleted
4. SupplierUpdated

## Operation Events

1. ListingUpdated
2. ImageGenerated
3. APlusGenerated
4. AdvertisingUpdated
5. ReviewAlert

## System Events

1. StudioStarted
2. StudioCompleted
3. ManagerApproved
4. ExecutiveApproved
5. ComplianceFailed
6. PrintReady
7. KnowledgePublished

## Rules

1. Event names must remain stable after publication.
2. New event names require Event System review.
3. Deprecated events must remain traceable in Event History.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0015.

