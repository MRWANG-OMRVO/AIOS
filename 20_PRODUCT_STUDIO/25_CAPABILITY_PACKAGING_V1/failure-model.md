# Failure Model

## Purpose
Define standard failure types and recovery outputs for Packaging Capability Chain V1.

## Failure Categories
Packaging Capability Chain V1 recognizes three failure categories:
- Input Missing Failure
- Dependency Mismatch Failure
- Compliance Failure

## Standard Failure Output
Every failure must output:
- Error Code
- Root Cause
- Recovery Suggestion

## Failure Output Object
```json
{
  "failure_type": "",
  "error_code": "",
  "root_cause": "",
  "recovery_suggestion": "",
  "decision_status": "returned | paused | escalated",
  "next_step": {
    "required_action": "",
    "owner": "",
    "routing_note": ""
  },
  "traceability": {
    "capability_id": "",
    "capability_name": "",
    "input_source": "",
    "dependency_check": "",
    "date": ""
  }
}
```

## Input Missing Failure

### Definition
Occurs when required fields in the Input Contract are missing, blank, unknown without declaration, or unusable for the current capability.

### Error Code
`PKG-F-INPUT-MISSING`

### Root Cause
Required input category or required input field is missing from the Input Contract.

### Recovery Suggestion
Return to the input owner and request missing Product Information, Brand Information, Packaging Constraints, Channel, Regulatory Requirements, or Reference Materials.

## Dependency Mismatch Failure

### Definition
Occurs when a capability requires a dependency that is not allowed, unavailable, mismatched with the current version, or prohibited at this phase.

### Error Code
`PKG-F-DEPENDENCY-MISMATCH`

### Root Cause
Dependency check failed or attempted to use Engine, Agent, Automation, or an unapproved dependency.

### Recovery Suggestion
Remove prohibited dependency, map to an allowed dependency, or escalate for Product Studio review.

## Compliance Failure

### Definition
Occurs when regulatory requirements, claim restrictions, required fields, warning requirements, channel requirements, or compliance evidence are insufficient or conflicting.

### Error Code
`PKG-F-COMPLIANCE`

### Root Cause
Compliance Knowledge, Regulatory Requirements, or channel constraints indicate unresolved compliance risk.

### Recovery Suggestion
Return to Compliance Review Capability, request missing regulatory evidence, revise claims, or escalate for legal or Studio Manager decision.

## Failure Rules
- Failures must not silently pass to the next capability.
- Failures must emit Decision Status.
- Failures must emit Next Step.
- Failures must remain traceable.

## Version
V1.0 Draft
