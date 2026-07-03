# App Runtime

## Purpose
Define how Product Development App is driven by existing AIOS Runtime.

This file defines application-level runtime usage only. It does not create Runtime.

## Runtime References

| Runtime Source | Role in App |
|---|---|
| `16_AI_RUNTIME_CENTER/RUNTIME-0001/runtime-core.md` | Runtime operating core reference. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0001/execution-context.md` | Application execution context model. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0001/execution-flow.md` | Runtime flow sequence reference. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0001/execution-session.md` | Application session reference. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0001/execution-state.md` | State tracking reference. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0002/start-policy.md` | Start policy for controlled app execution. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0002/execution-policy.md` | Execution policy for task generation and routing. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0002/approval-policy.md` | Approval policy for gated outputs. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0002/retry-policy.md` | Retry policy for incomplete or failed inputs. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0002/rollback-policy.md` | Rollback policy for invalid execution state. |
| `16_AI_RUNTIME_CENTER/RUNTIME-0002/failure-policy.md` | Failure handling policy. |

## Runtime Execution Model

```text
Start Session
-> Create Execution Context
-> Validate Business Request
-> Resolve Organization Role
-> Resolve Project Reference
-> Resolve Workflow Template
-> Resolve Repository References
-> Call Existing Services
-> Route Existing Capabilities
-> Generate Application Outputs
-> Validate Outputs
-> Record Runtime State
-> Complete Session
```

## Execution Context

| Context Field | Required | Source |
|---|---|---|
| Application ID | Yes | APP-0001 |
| Application Version | Yes | Product Development App V1 |
| Department | Yes | Product R&D |
| Trigger Source | Yes | Business Request / Executive Decision / Product Intake |
| Workflow Reference | Yes | Existing approved workflow |
| Project Reference | Yes | Project Center |
| Repository Reference Package | Yes | Product Repository |
| Organization Role Reference | Yes | Organization Operating Center |
| Runtime State | Yes | Runtime Center |

## Runtime States

| State | Meaning |
|---|---|
| Draft | App execution is being prepared. |
| Context Ready | Required execution context is available. |
| Workflow Selected | Existing workflow is selected. |
| References Ready | Repository and project references are resolved. |
| Tasks Generated | R&D, Packaging, and Compliance task packages are generated. |
| Checklist Generated | Launch checklist and milestone package are generated. |
| Release Plan Generated | Release plan is generated. |
| Validated | App outputs pass validation. |
| Completed | Runtime session may close. |
| Blocked | Required input, reference, or approval is missing. |

## Runtime Gates

| Gate | Required Check | Failure Result |
|---|---|---|
| Gate 1 Context Validation | Business request, organization role, and project reference exist. | Blocked |
| Gate 2 Workflow Validation | Existing approved workflow is selected. | Blocked |
| Gate 3 Repository Reference Validation | Product Repository references are complete. | Blocked |
| Gate 4 Task Generation Validation | R&D, Packaging, Compliance tasks are generated from approved references. | Review Required |
| Gate 5 Release Readiness Validation | Launch checklist, milestones, and release plan exist. | Review Required |

## Runtime Boundary
Product Development App uses existing Runtime only.

It does not:

- Create Runtime.
- Modify Runtime.
- Create Runtime policy.
- Create Engine.
- Create Automation.
- Bypass Repository, Workflow, Service, Project, Organization, or Capability references.
