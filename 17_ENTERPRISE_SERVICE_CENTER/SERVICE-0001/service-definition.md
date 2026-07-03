---
id: SERVICE-0001-DEFINITION
title: Service Definition
version: V1.0
status: Established
owner: Enterprise Service Center
department: 17 Enterprise Service Center
created: 2026-07-03
updated: 2026-07-03
depends_on:
  - SERVICE-0001-FRAMEWORK
tags:
  - service-definition
  - service-group
  - business-execution-object
---

# Service Definition

## Purpose

This document defines Service and Service Group for Enterprise Service Layer.

## Service Object

Service is the Runtime-callable business execution object.

Service represents one business execution capability at enterprise level. It does not implement low-level execution logic by itself. It composes approved Capability references and returns a Service Result to Runtime.

## Service Required Fields

| Field | Required | Description |
|---|---|---|
| Service ID | Yes | Unique Service identifier. |
| Service Name | Yes | Human-readable Service name. |
| Service Category | Yes | One approved Service category. |
| Service Group ID | Yes | Parent Service Group identifier. |
| Business Purpose | Yes | Business outcome the Service exists to execute. |
| Runtime Callable | Yes | Whether Runtime may call this Service. Must be `Yes` for active Services. |
| Service Contract ID | Yes | Contract that defines allowed input, output, dependency, and acceptance. |
| Capability References | Yes | Approved Capability IDs and versions composed by the Service. |
| Object References | Conditional | Business Object references required for execution. |
| Repository References | Conditional | Repository references accessed through Capability and Runtime Binding. |
| Owner | Yes | Accountable owner for the Service. |
| Status | Yes | Lifecycle status. |
| Version | Yes | Service version. |
| Trace Requirement | Yes | Trace fields required in Runtime execution. |
| Review Requirement | Conditional | Human, governance, compliance, or release review required before completion. |

## Service Category Rule

Every Service must belong to exactly one primary category:

1. Product Service.
2. Brand Service.
3. Website Service.
4. Marketplace Service.
5. Compliance Service.
6. Supply Chain Service.
7. Project Service.
8. Knowledge Service.

A Service may reference supporting domains, but its primary category must represent the business execution owner.

## Service Group Object

Service Group is a managed grouping of related Services.

Service Group is used for discovery, ownership, release planning, runtime permission, and dependency review.

## Service Group Required Fields

| Field | Required | Description |
|---|---|---|
| Service Group ID | Yes | Unique Service Group identifier. |
| Service Group Name | Yes | Human-readable group name. |
| Primary Category | Yes | Primary Service category represented by the group. |
| Group Purpose | Yes | Business purpose of the group. |
| Service List | Yes | Services included in the group. |
| Owner | Yes | Accountable owner. |
| Runtime Access Policy | Yes | Runtime call permission and restrictions for the group. |
| Capability Dependency Summary | Yes | Capability families used by grouped Services. |
| Version | Yes | Group version. |
| Status | Yes | Lifecycle status. |

## Service Status

Service Status must be one of:

| Status | Meaning | Runtime Callable |
|---|---|---|
| Draft | Service is being defined and cannot be used for execution. | No |
| Review | Service is under review and cannot be used for normal execution. | No |
| Approved | Service is approved for controlled use. | Conditional |
| Active | Service is available for Runtime execution. | Yes |
| Deprecated | Service is still available for existing references but should not be used for new execution. | Conditional |
| Archived | Service is preserved for history only. | No |

## Service Rules

1. Service ID must not be reused.
2. Service must have one active Service Contract before Runtime execution.
3. Service must declare all Capability references.
4. Service must not call Atomic Capability directly unless the referenced Capability contract explicitly permits it.
5. Service must not access Repository directly.
6. Service must preserve Runtime Trace ID.
7. Service must return Service Result to Runtime.
8. Service must not create or modify Workflow logic.
9. Service must not redefine Capability, Atomic Capability, Object, or Repository.

## Service Group Rules

1. Service Group must contain only Services with clear ownership.
2. Service Group must not replace Service Contract.
3. Service Group must not execute directly.
4. Runtime calls Service, not Service Group.
5. Service Group may be used for discovery, permission, release, and dependency governance.

