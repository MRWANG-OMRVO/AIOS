# Management Architecture

## Purpose

Define the architecture of Management Center V1 as the company-level management system for decision, coordination, supervision, approval, operating analysis, resource allocation, and priority management.

## Positioning

Management Center is an organization and governance system above business execution. It provides management direction and control, while execution remains inside the responsible Studio or business department.

Management Center is not AIOS Core, not AIOS Platform, and not any Studio.

## Organization

```text
Company Management
-> Management Center
   -> Objective Management
   -> OKR Management
   -> Project Portfolio Management
   -> Priority Management
   -> Resource Allocation
   -> Operating Review
   -> Approval Governance
   -> Risk Management
   -> Dashboard Governance
```

## Responsibility

Management Center owns:

1. Company objective system.
2. OKR cycle management.
3. Project portfolio visibility and governance.
4. Priority matrix and escalation.
5. Cross-department coordination.
6. Operating meeting system.
7. Major matter approval.
8. Operating risk monitoring.
9. Resource allocation principles.
10. Dashboard structure.
11. Decision log governance.
12. Management quality standard.

## Operating Process

```text
Input
-> Intake
-> Objective Mapping
-> Priority Assessment
-> Portfolio Assessment
-> Resource Review
-> Decision / Approval
-> Execution Routing
-> Tracking
-> Review
```

The operating process is a management control process only. It does not create an AIOS Workflow.

## Department Coordination Mechanism

Management Center coordinates departments by clarifying the objective, owner, priority, resource condition, dependency, risk level, decision needed, and review date.

Coordination outputs are management instructions and routing decisions. Actual execution must remain with the responsible Studio or business department.

## Major Matter Approval

Major matters require approval when they change strategic direction, consume constrained resources, create material risk, change P0 or P1 priorities, affect budget, require cross-department arbitration, or create external commitments.

Approval records must include decision owner, decision reason, affected scope, execution owner, review date, and decision log reference.

## Inputs

1. Strategic direction.
2. Business requests.
3. Studio reports.
4. Department reports.
5. Risk signals.
6. Resource requests.
7. Financial and operating data.
8. Project status updates.

## Outputs

1. Management decisions.
2. Approved priorities.
3. Approved resource allocation.
4. Project portfolio status.
5. Review conclusions.
6. Risk response requirements.
7. Approval results.
8. Decision log entries.

## Boundary Confirmation

Management Center does not perform product development, packaging design, ecommerce operation, brand execution, supply chain execution, compliance execution, or technical implementation.

It does not modify AIOS Core, Platform, or Studio definitions.
