# Error Propagation

## Error Propagation Model
Runtime Binding must capture, route, retry, escalate, and trigger rollback when errors occur.

## Error Flow
Error Capture -> Error Routing -> Retry Policy -> Escalation Policy -> Rollback Trigger

## Error Capture
Runtime must capture:
- Error Code
- Severity
- Hook ID
- Validation ID
- Product ID
- Owner
- Root Cause
- Recovery Suggestion
- Timestamp

## Error Routing
| Error Area | Routed Owner |
|---|---|
| Product identity | Product Manager |
| SKU | Product Manager / Operation Owner |
| Formula | Formulation Engineer |
| BOM / Cost | Cost Engineer / Product Manager |
| Packaging | Product Designer / Product Manager |
| Listing | Product Manager / Operation Owner |
| Compliance | Regulatory Specialist |
| Release | Studio Manager |

## Retry Policy
- Retry is allowed after source data correction or evidence attachment.
- Retry must create a new Execution Context.
- Retry must reference the prior failed Execution Log ID.

## Escalation Policy
- S1 Critical errors escalate to Studio Manager.
- Compliance blockers escalate to Regulatory Specialist and Studio Manager.
- Release blockers escalate to Studio Manager.

## Rollback Trigger
Rollback is triggered when a committed runtime state must return to a prior safe state due to BLOCK, compliance failure, or invalid dependency.
