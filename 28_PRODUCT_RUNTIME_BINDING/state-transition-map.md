# State Transition Map

## State Machine Definition
Product runtime state flow:

Draft -> Validating -> Blocked -> Approved -> Released -> Deprecated -> Archived

## State Definitions

| State | Meaning |
|---|---|
| Draft | Product data exists but has not entered runtime validation. |
| Validating | Runtime validation is active. |
| Blocked | Runtime gate returned BLOCK. |
| Approved | Required validations passed for current stage. |
| Released | Release validation passed and release state is recorded. |
| Deprecated | Product remains traceable but is no longer active for new release. |
| Archived | Product is retained for historical reference only. |

## Transition Map

| From | Runtime Event | Gate | To |
|---|---|---|---|
| Draft | Hook triggered | PASS | Approved |
| Draft | Hook triggered | WARNING | Approved with warning log |
| Draft | Hook triggered | REVIEW | Validating |
| Draft | Hook triggered | BLOCK | Blocked |
| Validating | Review completed | PASS | Approved |
| Validating | Review rejected | BLOCK | Blocked |
| Blocked | Retry submitted | REVIEW | Validating |
| Blocked | Retry submitted | PASS | Approved |
| Approved | Release Hook passed | PASS | Released |
| Released | Deprecation requested | REVIEW | Deprecated |
| Deprecated | Archive requested | PASS | Archived |

## State Rules
- Release requires all required dependencies PASS.
- BLOCK can only move to Validating through Retry.
- Archived is terminal unless a new product record is created.
