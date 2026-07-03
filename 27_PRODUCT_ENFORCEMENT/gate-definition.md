# Gate Definition

## Gate Definition
Gate is the standardized decision state produced by a validation check.

## Gate Values

| Gate | Meaning | Continue / Stop |
|---|---|---|
| PASS | Validation is complete and acceptable. | Continue |
| WARNING | Non-critical issue exists but controlled continuation is allowed. | Continue with log |
| BLOCK | Critical issue exists and continuation is not allowed. | Stop |
| REVIEW REQUIRED | Responsible owner review is required before continuation. | Stop until reviewed |

## Gate Decision Logic

| Validation Result | Decision | Action | Log Requirement |
|---|---|---|---|
| PASS | Approve continuation | Continue to next hook point | Record validation ID and timestamp |
| WARNING | Conditional continuation | Continue with warning owner and due date | Record warning and recovery note |
| BLOCK | Block continuation | Stop until issue is resolved | Record error code, severity, root cause, owner |
| REVIEW REQUIRED | Hold for review | Route to owner review | Record reviewer, required evidence, decision |

## Gate Rules
- Release cannot proceed with WARNING, BLOCK, or REVIEW REQUIRED in required release dependencies.
- WARNING may allow earlier stage continuation only when risk is non-critical and logged.
- BLOCK always stops the current hook point.
- REVIEW REQUIRED must identify an owner.
