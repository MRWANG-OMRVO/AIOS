# Gate Runtime

## Gate Runtime Model
Gate Runtime converts validation results into runtime actions.

## Runtime Gate Table

| Gate Result | Runtime Action | Pipeline Effect | Log Requirement |
|---|---|---|---|
| PASS | Continue | Pipeline proceeds to next stage or hook. | Record validation and state change. |
| WARNING | Continue + Log | Pipeline proceeds with warning state attached. | Record warning owner, due date, and recovery note. |
| BLOCK | Stop Pipeline | Pipeline movement stops immediately. | Record blocker, owner, severity, and recovery path. |
| REVIEW | Pause + Escalation | Pipeline pauses for owner review. | Record reviewer, escalation target, and decision requirement. |

## Gate Alias
`REVIEW` is the runtime alias of Product Enforcement `REVIEW REQUIRED`.

## Gate Runtime Rules
- Release Hook does not accept WARNING or REVIEW as release-ready states.
- BLOCK always returns Stop Pipeline.
- WARNING may continue only outside final Release execution.
- REVIEW pauses pipeline and creates an escalation requirement.
