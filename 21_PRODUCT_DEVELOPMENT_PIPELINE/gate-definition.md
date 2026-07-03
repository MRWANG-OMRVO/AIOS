# Gate Definition

## Purpose
Define Review Gates for Product Development Pipeline V1.

## Gate Model
Each stage has a Review Gate. A stage cannot advance until the gate decision is recorded.

## Review Gates

| Gate | Stage | Gate Name | Primary Decision |
|---:|---|---|---|
| Gate 1 | Business Opportunity | Opportunity Review | Research / Reject / Return |
| Gate 2 | Market Research | Market Research Review | Continue / Return / Stop |
| Gate 3 | Product Positioning | Positioning Review | Approve Positioning / Return |
| Gate 4 | Product Proposal | Product Proposal Review | Approve Proposal / Return / Stop |
| Gate 5 | SKU Planning | SKU Planning Review | Approve SKU Scope / Return |
| Gate 6 | Formula / Structure Design | Formula / Structure Review | Approve Direction / Return |
| Gate 7 | Supplier Validation | Supplier Validation Review | Approve Supplier Readiness / Return |
| Gate 8 | Specification | Specification Review | Approve Spec / Return |
| Gate 9 | BOM | BOM Review | Approve BOM Draft / Return |
| Gate 10 | Packaging Input | Packaging Input Review | Handoff / Return |
| Gate 11 | Operation Input | Operation Input Review | Handoff / Return |
| Gate 12 | Release | Release Review | Release / Block / Return |

## Gate Decision Status
- Approved
- Returned
- Blocked
- Rejected
- Escalated

## Gate Rules
- Gate decision must be recorded.
- Return reason must be documented.
- Blocker must identify owner and recovery action.
- Release cannot occur if any critical gate is blocked.
- Packaging and Operation handoff require complete input packages.

## Version
V1.0 Draft
