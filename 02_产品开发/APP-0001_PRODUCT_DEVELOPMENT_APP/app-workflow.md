# App Workflow

## Purpose
Define how Product Development App selects and uses existing workflow definitions.

This file does not create Workflow.

## Workflow Reference

| Workflow Source | Use |
|---|---|
| `11_BUSINESS_WORKFLOW_CENTER/new-product-workflow.md` | Primary workflow template for Product Development App. |
| `11_BUSINESS_WORKFLOW_CENTER/new-product-stage-definition.md` | Stage definitions. |
| `11_BUSINESS_WORKFLOW_CENTER/new-product-deliverables.md` | Deliverable references. |
| `11_BUSINESS_WORKFLOW_CENTER/new-product-gates.md` | Gate definitions. |
| `11_BUSINESS_WORKFLOW_CENTER/new-product-reference-model.md` | Repository and library reference rules. |
| `11_BUSINESS_WORKFLOW_CENTER/new-product-raci.md` | Responsibility model. |
| `11_BUSINESS_WORKFLOW_CENTER/new-product-checklist.md` | Workflow checklist. |

## Workflow Selection Rule
Product Development App may only select approved workflow templates.

Default workflow:

```text
WORKFLOW-0004
New Product Development Workflow Template V1
```

## Application Workflow

```text
Create Product
-> Create Project
-> Select Workflow
-> Create Repository References
-> Generate R&D Tasks
-> Generate Packaging Tasks
-> Generate Compliance Tasks
-> Generate Launch Checklist
-> Generate Milestones
-> Generate Release Plan
```

## Workflow to Output Mapping

| App Step | Workflow Stage Mapping | Output |
|---|---|---|
| Create Product | Product Definition | Product reference request |
| Create Project | Opportunity Identification / Product Definition | Project reference |
| Select Workflow | Workflow selection before Stage 01 | Workflow reference |
| Create Repository References | Product Definition / Research & Development | Repository reference package |
| Generate R&D Tasks | Research & Development / Prototype / Validation | R&D task package |
| Generate Packaging Tasks | Packaging Design | Packaging task package |
| Generate Compliance Tasks | Compliance | Compliance task package |
| Generate Launch Checklist | Production Readiness / Marketplace Launch | Launch checklist |
| Generate Milestones | All stages | Milestone package |
| Generate Release Plan | Marketplace Launch / Post Launch Review | Release plan |

## Workflow Gate Use

| Gate | App Check |
|---|---|
| Product Definition Gate | Product intent and Repository references are valid. |
| R&D Gate | Formula, BOM, Specification, and task package references exist where applicable. |
| Packaging Gate | Packaging task references and packaging metadata are available. |
| Compliance Gate | Compliance references and evidence requirements are known. |
| Launch Gate | Launch checklist, milestones, and release plan are generated. |

## Workflow Boundary
Product Development App does not:

- Create Workflow.
- Modify Workflow.
- Create Workflow System.
- Skip workflow gates.
- Store independent workflow data.

It selects and runs on existing workflow references.
