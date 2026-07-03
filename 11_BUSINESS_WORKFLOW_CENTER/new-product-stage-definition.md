---
id: NPD-STAGE-DEF-0001
title: New Product Development Stage Definition
version: V1.0
status: Approved
owner: Business Workflow Center
reviewer: CEO Office
created: 2026-07-02
updated: 2026-07-02
depends_on:
  - WORKFLOW-0004
tags:
  - workflow-template
  - stage-definition
  - new-product-development
---

# New Product Development Stage Definition

## Purpose

This document defines the 12 standard stages for the New Product Development Workflow Template.

Every future product workflow instance must use this stage structure unless a governed template version changes it.

## Stage Definitions

| Stage | Stage Purpose | Owner Department | Owner Role | Input | Output | Deliverables | Gate | Entry Criteria | Exit Criteria | Repository References | AI Support | Dependencies |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stage 01 Opportunity Identification | Identify and qualify a new product opportunity. | Strategy Center | Opportunity Owner | Market signal, customer need, channel signal, business objective. | Opportunity brief. | Opportunity Brief, Market Evidence Summary. | Opportunity Approval Gate. | Signal is documented and sponsor is assigned. | Opportunity is approved, rejected, or returned for clarification. | Placeholder opportunity repository, market insight repository. | Research summarization and signal clustering. | Business objective, available market evidence. |
| Stage 02 Product Definition | Define target product concept and requirements. | Product R&D | Product Definition Owner | Approved opportunity brief, brand guidance, customer need, constraints. | Product definition package. | Product Definition Brief, Requirement Outline, Initial Risk Notes. | Product Definition Gate. | Opportunity brief passed Stage 01. | Product definition is complete enough for R&D. | Placeholder product repository, requirement repository. | Requirement structuring and gap prompts. | Strategy input, brand input, compliance constraints. |
| Stage 03 Research & Development | Develop formulation, materials, feasibility, or technical approach. | Product R&D | R&D Lead | Product definition package, technical constraints, source references. | R&D feasibility package. | R&D Feasibility Report, Technical Option Record. | R&D Feasibility Gate. | Product definition is approved. | Feasible approach is selected or workflow is blocked. | Placeholder R&D repository, technical reference library. | Technical comparison and evidence extraction. | Product definition, source knowledge, compliance assumptions. |
| Stage 04 Prototype | Create and evaluate prototype direction. | Product R&D | Prototype Lead | R&D feasibility package, material options, target requirements. | Prototype evaluation package. | Prototype Plan, Prototype Review Record. | Prototype Gate. | R&D feasibility is approved. | Prototype direction is accepted for validation or returned. | Placeholder prototype repository, test record repository. | Test plan drafting and review summary. | R&D feasibility, material availability. |
| Stage 05 Validation | Validate product readiness against requirements. | Product R&D | Validation Owner | Prototype evaluation package, requirements, test criteria. | Validation result package. | Validation Plan, Validation Report, Issue Log. | Validation Gate. | Prototype is ready for validation. | Validation passes or exceptions are recorded. | Placeholder validation repository, quality record repository. | Validation checklist support and issue clustering. | Prototype output, quality criteria, compliance criteria. |
| Stage 06 Packaging Design | Define packaging direction and package readiness. | Packaging Design | Packaging Design Lead | Product definition, validation output, brand guidance, compliance constraints. | Packaging design package. | Packaging Brief, Packaging Design Package, Packaging Review Record. | Packaging Approval Gate. | Product and validation inputs are available. | Packaging package is approved for compliance and supply review. | Placeholder packaging repository, digital asset repository, brand library. | Packaging brief support and design consistency review. | Brand guidance, product claims, compliance constraints. |
| Stage 07 Compliance | Review compliance readiness for product, packaging, and claims. | Compliance | Compliance Reviewer | Product package, claims, packaging package, regulatory references. | Compliance review package. | Compliance Checklist, Claims Review Record, Compliance Approval Record. | Compliance Gate. | Product and packaging references are ready. | Compliance approval, exception, or rejection is recorded. | Placeholder compliance repository, compliance reference library. | Regulatory checklist support and claim risk scan. | Packaging output, product claims, market requirements. |
| Stage 08 Supply Chain Preparation | Prepare supplier, costing, sourcing, and logistics readiness. | Supply Chain | Supply Chain Owner | Approved product definition, packaging package, compliance constraints, forecast assumptions. | Supply preparation package. | Supplier Readiness Record, Costing Summary, Supply Risk Log. | Supply Chain Gate. | Compliance path and product package are available. | Supply chain readiness is confirmed or blocked. | Placeholder supplier repository, cost repository, supply record repository. | Supplier comparison support and risk summarization. | Supplier availability, cost assumptions, packaging specs. |
| Stage 09 Production Readiness | Confirm production process, quality controls, and release readiness. | Production | Production Readiness Owner | Supply preparation package, validation output, compliance approval. | Production readiness package. | Production Readiness Checklist, Quality Control Plan, Release Readiness Record. | Production Readiness Gate. | Supply chain preparation is approved. | Production readiness is approved for launch preparation. | Placeholder production repository, quality repository. | Checklist generation and readiness gap summary. | Supply readiness, quality controls, compliance approval. |
| Stage 10 Digital Platform Preparation | Prepare digital product content, product page structure, assets, and website readiness. | Digital Platform | Digital Preparation Owner | Product package, packaging assets, compliance-approved claims, launch requirements. | Digital readiness package. | Digital Content Brief, Page Readiness Record, Asset Reference List. | Digital Readiness Gate. | Production readiness and compliant content references are available. | Digital assets and content references are ready for marketplace launch. | Placeholder digital platform repository, digital asset repository, content library. | Content structuring and asset completeness check. | Compliance approval, brand assets, product data references. |
| Stage 11 Marketplace Launch | Prepare and launch marketplace listing and channel execution. | E-commerce Operations | Launch Owner | Digital readiness package, supply readiness, marketplace requirements. | Launch execution package. | Marketplace Listing Package, Launch Plan, Launch Status Record. | Launch Gate. | Digital readiness and supply readiness are confirmed. | Launch is executed or held with reason. | Placeholder marketplace repository, launch record repository. | Listing QA support and launch checklist support. | Inventory readiness, listing readiness, channel approval. |
| Stage 12 Post Launch Review | Review launch performance and capture improvement actions. | Business Intelligence | Post Launch Review Owner | Launch status, marketplace performance, customer feedback, operational signals. | Post launch review package. | Post Launch Review Report, Improvement Backlog, Lifecycle Status Recommendation. | Post Launch Review Gate. | Launch data and feedback are available. | Review is accepted and next lifecycle recommendation is recorded. | Placeholder business intelligence repository, review repository. | Review summarization, issue clustering, recommendation draft. | Launch data, customer feedback, operation report. |

## Machine Readable Stage Fields

| Stage ID | Input | Output | Trigger | Required Deliverables | Next Stage | AI Runtime Hint |
|---|---|---|---|---|---|---|
| NPD-STAGE-01 | Market signal; customer need; business objective. | Opportunity brief. | Approved opportunity intake. | Opportunity Brief; Market Evidence Summary. | NPD-STAGE-02 | `assist_research_summary_only` |
| NPD-STAGE-02 | Opportunity brief; brand guidance; constraints. | Product definition package. | Opportunity Approval Gate passed. | Product Definition Brief; Requirement Outline; Initial Risk Notes. | NPD-STAGE-03 | `assist_requirement_structuring_only` |
| NPD-STAGE-03 | Product definition package; technical constraints. | R&D feasibility package. | Product Definition Gate passed. | R&D Feasibility Report; Technical Option Record. | NPD-STAGE-04 | `assist_technical_comparison_only` |
| NPD-STAGE-04 | R&D feasibility package; material options. | Prototype evaluation package. | R&D Feasibility Gate passed. | Prototype Plan; Prototype Review Record. | NPD-STAGE-05 | `assist_test_plan_review_only` |
| NPD-STAGE-05 | Prototype evaluation package; test criteria. | Validation result package. | Prototype Gate passed. | Validation Plan; Validation Report; Issue Log. | NPD-STAGE-06 | `assist_validation_checklist_only` |
| NPD-STAGE-06 | Product definition; validation output; brand guidance. | Packaging design package. | Validation Gate passed. | Packaging Brief; Packaging Design Package; Packaging Review Record. | NPD-STAGE-07 | `assist_packaging_consistency_only` |
| NPD-STAGE-07 | Product package; claims; packaging package. | Compliance review package. | Packaging Approval Gate passed. | Compliance Checklist; Claims Review Record; Compliance Approval Record. | NPD-STAGE-08 | `assist_compliance_risk_scan_only` |
| NPD-STAGE-08 | Product package; packaging package; forecast assumptions. | Supply preparation package. | Compliance Gate passed. | Supplier Readiness Record; Costing Summary; Supply Risk Log. | NPD-STAGE-09 | `assist_supply_risk_summary_only` |
| NPD-STAGE-09 | Supply preparation package; validation output; compliance approval. | Production readiness package. | Supply Chain Gate passed. | Production Readiness Checklist; Quality Control Plan; Release Readiness Record. | NPD-STAGE-10 | `assist_readiness_gap_summary_only` |
| NPD-STAGE-10 | Product package; packaging assets; approved claims. | Digital readiness package. | Production Readiness Gate passed. | Digital Content Brief; Page Readiness Record; Asset Reference List. | NPD-STAGE-11 | `assist_content_asset_check_only` |
| NPD-STAGE-11 | Digital readiness package; supply readiness. | Launch execution package. | Digital Readiness Gate passed. | Marketplace Listing Package; Launch Plan; Launch Status Record. | NPD-STAGE-12 | `assist_launch_checklist_only` |
| NPD-STAGE-12 | Launch status; performance; feedback. | Post launch review package. | Launch Gate passed and review data available. | Post Launch Review Report; Improvement Backlog; Lifecycle Status Recommendation. | Terminal Review Completion | `assist_review_summary_only` |

