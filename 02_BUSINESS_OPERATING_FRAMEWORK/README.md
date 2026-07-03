---
id: MANAGEMENT-TASK-0003
title: Business Operating Framework V1
version: V1.0
status: Planning
owner: CEO Office
reviewer: CEO
created: 2026-07-01
updated: 2026-07-01
depends_on:
  - AIOS Core V1 Frozen
  - AIOS Platform Established
  - Management Center V1 Established
  - Company Blueprint V1 Established
  - Studios Established
tags:
  - ceo-office
  - business-operating-framework
  - company-operations
  - governance-only
---

# Business Operating Framework V1

## Business Operating Framework Summary

Business Operating Framework V1 defines how OMRVO Digital Company runs at the company operating level.

It defines company operating cycle, department collaboration, department input and output, business event catalog, business review system, OKR operating model, management dashboard structure, quality standard, and versioning.

This framework belongs to CEO Office. It is not AIOS Core, not AIOS Platform, and not any Studio.

## Company Operating Cycle

```text
Business Opportunity
-> Product Development
-> Packaging
-> Supply Chain
-> Launch
-> Operation
-> Business Intelligence
-> Strategy Review
-> Next Iteration
```

This is a company operating cycle. It is not an AIOS Workflow and does not modify any Workflow.

## Department Collaboration Matrix

| Order | Department | Primary Role | Review Gate |
|---|---|---|---|
| 1 | CEO Office | Business decision, priority, approval, and final review. | CEO Decision Gate |
| 2 | Strategy Center | Opportunity analysis and strategy proposal. | Strategy Review Gate |
| 3 | Product Research and Development | Product concept, requirement, feasibility, and product input. | Product Review Gate |
| 4 | Packaging Design | Packaging input conversion, design package, and print readiness. | Packaging Review Gate |
| 5 | Supply Chain | Supplier, cost, production, inventory, and delivery readiness. | Supply Chain Review Gate |
| 6 | Ecommerce Operation | Listing, launch, promotion, sales operation, and channel execution. | Launch / Operation Review Gate |
| 7 | Business Intelligence | VOC, market, performance, alert, and review evidence. | Intelligence Review Gate |
| 8 | Brand Center | Brand meaning, messaging, content consistency, and brand quality. | Brand Review Gate |
| 9 | AI Factory | On-demand AI support for documentation, analysis, and production assistance. | AI Support Review Gate |
| 10 | CEO Review | Final management review, decision, follow-up, or next iteration. | CEO Review Gate |

## Department Input/Output Matrix

| Department | Input | Output |
|---|---|---|
| CEO Office | Strategy Proposal, VOC Report, risk, dashboard, resource request. | Business Decision. |
| Strategy Center | Business Opportunity, market signal, CEO direction, BI evidence. | Strategy Proposal. |
| Product Research and Development | Strategy Proposal, customer need, product brief, constraints. | Product Input, Product Requirement, Packaging Input. |
| Packaging Design | Packaging Input, brand rules, product claims, compliance constraints. | Packaging Package. |
| Supply Chain | Product Requirement, Packaging Package, forecast, cost target. | Supply Plan, Cost Update, Inventory Readiness. |
| Ecommerce Operation | Product package, brand content, supply readiness, launch decision. | Listing, Launch Plan, Promotion Plan, Operation Report. |
| Business Intelligence | Operation data, customer feedback, reviews, market signal. | VOC Report, Review Alert, Business Insight. |
| Brand Center | Company Brand Definition, product positioning, customer insight. | Brand Guidance, Messaging Standard, Content Review. |
| AI Factory | Approved support request, source material, review standard. | AI Support Output, Draft, Summary, Checklist. |

## Business Event Catalog

| Event | Owner | Input | Output | Review | Priority |
|---|---|---|---|---|---|
| New Product | Strategy Center | Opportunity, customer need, market evidence. | Strategy Proposal. | CEO / Product Review. | P0-P2 |
| Product Upgrade | Product Research and Development | VOC, defect, market change, quality issue. | Upgrade Proposal. | Product / CEO Review. | P0-P2 |
| Packaging Upgrade | Packaging Design | Packaging issue, brand need, compliance update. | Packaging Package. | Packaging / Brand Review. | P1-P3 |
| Cost Change | Supply Chain | Supplier cost, material change, logistics change. | Cost Update. | Supply Chain / CEO Review. | P0-P2 |
| Review Alert | Business Intelligence | Review data, rating movement, customer complaint. | Review Alert. | Weekly Review. | P0-P2 |
| VOC Alert | Business Intelligence | Customer feedback and market signal. | VOC Report. | BI / Product Review. | P0-P2 |
| Inventory Alert | Supply Chain | Stock level, forecast, supplier delay. | Inventory Alert. | Supply Chain / Operation Review. | P0-P2 |
| Launch | Ecommerce Operation | Approved product, listing, supply readiness. | Launch Report. | Launch Review. | P0-P1 |
| Promotion | Ecommerce Operation | Sales target, inventory, campaign plan. | Promotion Plan. | Operation / CEO Review. | P1-P3 |
| Risk | CEO Office | Any material risk signal. | Risk Decision or Mitigation Request. | CEO Review. | P0-P2 |

## Review System

| Review | Frequency | Participants | Output |
|---|---|---|---|
| Weekly Review | Weekly | CEO Office, active department owners, BI, operation, supply chain. | Decisions, blockers, alerts, follow-up. |
| Monthly Review | Monthly | CEO Office, all department owners. | Operating conclusion, OKR progress, portfolio status. |
| Quarterly Review | Quarterly | CEO Office, Management Center, department owners. | OKR score, strategic adjustment, resource decision. |
| Annual Review | Annual | CEO Office, Management Center, department heads. | Annual business review, next-year direction, major resource plan. |

## OKR Model

```text
Company OKR
-> Department OKR
-> Project OKR
-> Product OKR
-> Review Evidence
```

OKRs are reviewed weekly for blockers, monthly for progress, quarterly for scoring, and annually for strategic adjustment.

## Dashboard Definition

1. CEO Dashboard: company objectives, priority, business events, risks, review decisions, and operating health.
2. Department Dashboard: department OKR, deliverables, blockers, handoffs, and Review Gate status.
3. Product Dashboard: product stage, product input, packaging, supply, launch, operation, VOC, and iteration status.
4. Business Dashboard: sales, margin, inventory, review, VOC, promotion, risk, and opportunity indicators.

Dashboards define indicator sources only. This task does not implement business data.

## Boundary Confirmation

1. This framework belongs to CEO Office.
2. This task does not modify AIOS Core.
3. This task does not modify AIOS Platform.
4. This task does not modify any Layer.
5. This task does not modify Capability.
6. This task does not modify Workflow.
7. This task does not modify Product Studio.
8. This task does not modify any Studio.
9. This task does not add Engine.
10. This task does not add Runtime.
11. This task does not add Agent.
12. This task does not add Automation.
13. This task only establishes the company business operating framework.

## Framework Files

| File | Purpose |
|---|---|
| `business-operating-framework.md` | Overall business operating framework. |
| `department-collaboration.md` | Department collaboration order and rules. |
| `company-operating-cycle.md` | Company operating cycle and stage gates. |
| `business-event-definition.md` | Business event catalog and event fields. |
| `department-input-output.md` | Department input and output matrix. |
| `department-handoff.md` | Handoff standards and Review Gates. |
| `business-review-system.md` | Weekly, monthly, quarterly, and annual review system. |
| `okr-operating-model.md` | Company, department, project, and product OKR model. |
| `management-dashboard.md` | CEO, department, product, and business dashboard definitions. |
| `business-quality-standard.md` | Quality standard and boundary checklist. |
| `versioning.md` | Versioning and change control. |

