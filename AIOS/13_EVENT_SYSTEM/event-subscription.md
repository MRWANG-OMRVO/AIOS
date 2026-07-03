---
id: ARCH-EVENT-SUB-0001
title: Event Subscription
version: V1.0
status: Draft
owner: AIOS Core
reviewer: CTO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - ARCH-EVENT-SYSTEM-0001
related:
  - 13_EVENT_SYSTEM/event-catalog.md
tags:
  - event-system
  - subscription
---

# Event Subscription

## Purpose

This document defines Studio event subscriptions.

## Scope

Subscriptions describe which event categories a Studio is expected to receive after Executive routing.

## Studio Subscriptions

| Subscriber | Subscribed Events |
|---|---|
| Packaging Studio | Packaging Events; Review Decision; Compliance Alert |
| Product Studio | Product Events; Review Decision; Factory Alert |
| Operation Studio | Listing; Advertising; Review Alert |
| Factory Studio | Factory; QC; Packaging Release |
| Brand Studio | Brand; Packaging Release; Knowledge Update |

## Subscription Rules

1. Subscription does not grant direct Studio-to-Studio calling rights.
2. Executive routing remains required for cross-Studio handling.
3. Subscriptions must be updated when Event Catalog changes.
4. Studio may receive subscribed events only through approved routing.

## Status

Draft

## Owner

AIOS Core

## Notes

Created for AIOS-TASK-0015.

