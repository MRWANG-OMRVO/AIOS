# Execution Rules

## Execution Rule Model
Validation Result -> Decision -> Action -> Log -> Continue / Stop

## Execution Rules

| Rule ID | Rule | Requirement |
|---|---|---|
| EXE-001 | Validate before movement | Every hook point must produce a validation result before continuation. |
| EXE-002 | Determine gate | Every validation result must map to PASS, WARNING, BLOCK, or REVIEW REQUIRED. |
| EXE-003 | Assign action | Every gate must produce an action: Continue, Continue with log, Stop, or Review. |
| EXE-004 | Log outcome | Every action must produce a log entry. |
| EXE-005 | Preserve source data | Enforcement must not modify source Product, SKU, Formula, BOM, Specification, Deliverable, or Repository data automatically. |
| EXE-006 | Require owner | BLOCK and REVIEW REQUIRED must assign an owner. |
| EXE-007 | Release strictness | Release requires every required dependency to be PASS. |

## Standard Action Types
| Action | Meaning |
|---|---|
| Continue | Product data may move forward. |
| Continue with Log | Product data may move forward with recorded warning. |
| Stop | Product data cannot move forward. |
| Review | Product data requires owner review before decision. |

## Execution Boundary
These rules define enforcement behavior only. They do not create automation, runtime execution, or system integration.
