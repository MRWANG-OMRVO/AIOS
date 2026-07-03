# Decision Matrix

## Purpose
Define decision rules for Product Development Pipeline V1.

## Decision Status
- Continue
- Return
- Block
- Reject
- Escalate
- Release

## Matrix

| Condition | Decision | Required Action |
|---|---|---|
| Business opportunity is unclear | Return | Clarify source, need, and target user |
| Market evidence is insufficient | Return | Add market research or mark assumption |
| Positioning overlaps existing product | Escalate | Senior Product Manager review |
| Proposal lacks success criteria | Return | Define success criteria |
| SKU plan is too broad | Return | Reduce or phase SKU scope |
| Formula or structure has safety risk | Block | Resolve safety constraint |
| Supplier availability is uncertain | Block | Complete supplier validation |
| Specification is incomplete | Return | Complete missing spec fields |
| BOM dependency is missing | Block | Complete BOM dependency |
| Packaging input incomplete | Return | Complete packaging handoff package |
| Operation input incomplete | Return | Complete operation handoff package |
| Critical compliance risk unresolved | Block | Resolve or escalate compliance risk |
| All gates approved and dependencies complete | Release | Lock version and record release |

## Escalation Rules
Escalate when:
- Business priority conflict exists.
- Compliance risk cannot be resolved by Product R&D.
- Supplier risk impacts launch feasibility.
- Cost risk changes product positioning.
- Release decision has unresolved cross-department impact.

## Version
V1.0 Draft
