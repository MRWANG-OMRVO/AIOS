# Decision Framework

## Purpose

Define the required structure and governance rules for company decisions.

## Required Decision Fields

Every governed decision must include:

1. Decision ID.
2. Owner.
3. Impact Scope.
4. Affected Systems.
5. Risk Level.
6. Approval Required.
7. Effective Date.

## Extended Decision Fields

Recommended fields:

1. Decision title.
2. Decision type.
3. Background.
4. Options considered.
5. Final decision.
6. Reason.
7. Rollback condition.
8. Review date.
9. Audit log reference.

## Decision Types

| Decision Type | Primary Owner | Approval |
|---|---|---|
| Product Decision | Product Lead | Level 1 or Level 2 |
| SKU Decision | Product Lead / Operations Lead | Level 1 |
| Formula Change | Product Lead | Level 2 |
| BOM Change | Product Lead / Supply Chain Lead | Level 1 or Level 2 |
| Packaging Change | Packaging Lead | Level 1 or Level 2 |
| Listing Change | Operations Lead | Level 1 |
| Architecture Change | CEO Office / System Owner | Level 3 |
| Policy Change | CEO Office | Level 2 or Level 3 |
| Version Freeze / Unfreeze | CEO Office / System Freeze Owner | Level 3 |
| Exception Handling | Exception Owner | Level 1, Level 2, or Level 3 |

## Impact Scope

Impact scope must identify whether the decision affects:

1. Product.
2. SKU.
3. Formula.
4. BOM.
5. Packaging.
6. Listing.
7. Architecture.
8. Policy.
9. Version.
10. Customer-facing claim.
11. Compliance.
12. Supply chain.

## Boundary Confirmation

Decision Framework governs records and approvals only. It does not execute decisions or create business execution logic.

