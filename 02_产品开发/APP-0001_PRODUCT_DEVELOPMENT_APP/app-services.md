# App Services

## Purpose
Define the existing Service references used by Product Development App.

This file defines app-level service orchestration only. It does not create Service.

## Service Reference

| Service Source | Use |
|---|---|
| `17_ENTERPRISE_SERVICE_CENTER/SERVICE-0001/service-framework.md` | Service governance and structure reference. |
| `17_ENTERPRISE_SERVICE_CENTER/SERVICE-0001/service-definition.md` | Service definition reference. |
| `17_ENTERPRISE_SERVICE_CENTER/SERVICE-0001/service-contract.md` | Service input / output contract reference. |
| `17_ENTERPRISE_SERVICE_CENTER/SERVICE-0001/service-runtime.md` | Service runtime interaction reference. |
| `17_ENTERPRISE_SERVICE_CENTER/SERVICE-0001/service-reference.md` | Service reference rule. |
| `17_ENTERPRISE_SERVICE_CENTER/SERVICE-0001/service-versioning.md` | Service versioning rule. |

## Application Service Responsibilities

| App Service | Responsibility | Uses Existing Source |
|---|---|---|
| Product Intake Service | Validate business request and product creation intent. | Service contract + Product Repository |
| Project Binding Service | Create or resolve project reference. | Project Center |
| Workflow Selection Service | Select approved workflow template. | Business Workflow Center |
| Repository Reference Service | Generate required Repository reference requests. | Product Repository / Product Objects |
| R&D Task Service | Generate R&D task package. | Product Pipeline / Product Studio |
| Packaging Task Service | Generate packaging task package. | Packaging Capability Chain / Packaging metadata |
| Compliance Task Service | Generate compliance task package. | Compliance metadata / Product Repository |
| Launch Checklist Service | Generate launch checklist. | Project Center / Product Repository |
| Milestone Service | Generate milestones. | Project Center |
| Release Plan Service | Generate release plan. | Product Repository / Project Center |

## Service Orchestration

```text
Product Intake Service
-> Project Binding Service
-> Workflow Selection Service
-> Repository Reference Service
-> R&D Task Service
-> Packaging Task Service
-> Compliance Task Service
-> Launch Checklist Service
-> Milestone Service
-> Release Plan Service
```

## Service Input Contract

| Input | Required | Description |
|---|---|---|
| Business Request | Yes | Product development trigger. |
| Product Intent | Yes | Initial product direction. |
| Brand / Market Context | Recommended | Optional commercial and brand context. |
| Product Category | Recommended | Category or product family context. |
| Compliance Region | Recommended | Country or marketplace context. |
| Project Owner | Yes | Responsible owner or department role. |
| Workflow Selection | Yes | Existing approved workflow reference. |

## Service Output Contract

| Output | Description |
|---|---|
| Product Reference Request | Request to create or bind product data. |
| Project Reference | Project Center reference. |
| Workflow Reference | Approved workflow reference. |
| Repository Reference Package | Required Product Repository object references. |
| R&D Task Package | R&D task outputs. |
| Packaging Task Package | Packaging task outputs. |
| Compliance Task Package | Compliance task outputs. |
| Launch Checklist | Checklist for launch readiness. |
| Milestone Package | Milestones by stage. |
| Release Plan | Release readiness plan. |

## Service Boundary
Product Development App does not create a new Service Center service.

It orchestrates existing service contracts and references only.
