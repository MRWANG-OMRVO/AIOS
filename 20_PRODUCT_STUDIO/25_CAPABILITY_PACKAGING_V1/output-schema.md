# Output Schema

## Purpose
Define the standard output schema for every Packaging Capability Chain V1 module.

## Required Output Categories
Every capability must output:
- Structured Output (JSON)
- Markdown Summary
- Decision Status
- Next Step

## Standard Output Object
```json
{
  "capability_name": "",
  "capability_version": "V1.0",
  "structured_output": {
    "summary": "",
    "findings": [],
    "decisions": [],
    "risks": [],
    "open_questions": [],
    "handoff_requirements": []
  },
  "markdown_summary": "",
  "decision_status": "draft | ready_for_review | approved | returned | paused | escalated",
  "next_step": {
    "next_capability": "",
    "required_action": "",
    "owner": "",
    "routing_note": ""
  },
  "traceability": {
    "input_sources": [],
    "review_gate": "",
    "version": "",
    "date": ""
  }
}
```

## Decision Status Rules
- `draft`: Output is not ready for review.
- `ready_for_review`: Output is ready for the next review.
- `approved`: Output may advance to the next capability.
- `returned`: Output must be corrected before advancing.
- `paused`: Output is blocked by missing information.
- `escalated`: Output requires higher-level decision.

## Output Rules
- Structured Output must be JSON-compatible.
- Markdown Summary must be human-readable.
- Decision Status must be explicit.
- Next Step must identify the next capability or stop condition.
- Outputs must remain capability definitions and must not become design execution artifacts.

## Version
V1.0 Draft
