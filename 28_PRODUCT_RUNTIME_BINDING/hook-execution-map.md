# Hook Execution Map

## Hook Execution System
Hook execution defines how Product Enforcement Hook Points are triggered in runtime.

## Hook Execution Map

| Runtime Hook | Enforcement Hook ID | Trigger Source | Pipeline Point | Validation Runtime | Default Runtime Action |
|---|---|---|---|---|---|
| Product Create Hook | HP-001 | Product create request | Product Creation | Product identity and Product Family validation | Validate then continue or pause |
| SKU Create Hook | HP-002 | SKU registration request | SKU Registration | SKU Naming Validation | Validate then continue or pause |
| Formula Review Hook | HP-003 | Formula commit or review request | Formula Commit | Formula Validation | Validate then continue, pause, or block |
| BOM Review Hook | HP-004 | BOM commit or review request | BOM Commit | BOM Validation | Validate then continue, pause, or block |
| Specification Review Hook | HP-005 | Specification review request | Specification Commit | Specification Validation | Validate then continue, pause, or block |
| Packaging Hook | HP-006 | Packaging input commit | Packaging Commit | Packaging Validation | Validate then continue, pause, or block |
| Listing Hook | HP-007 | Listing input or publish request | Listing Publish | Listing Validation | Validate then continue, pause, or block |
| Compliance Hook | HP-008 | Compliance review request | Compliance Commit | Compliance Validation | Validate then continue, pause, or block |
| Release Hook | HP-009 | Release execution request | Release Execution | Release Ready Validation | Validate then continue or block |

## Hook Execution Rules
- Hook execution must create an Execution Context.
- Hook execution must call the matching validation runtime.
- Hook execution must produce a Gate decision.
- Hook execution must write an execution log.
- Hook execution must return Continue, Pause, Stop, Retry, or Block feedback to the pipeline.
