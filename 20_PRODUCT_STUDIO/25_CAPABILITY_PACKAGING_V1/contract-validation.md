# Contract Validation

## Purpose
Define validation rules for Packaging Capability Chain V1 contracts.

## Validation Sequence
```text
Validate Input Contract
↓
Validate Invocation Source
↓
Validate Dependency Rule
↓
Validate Capability Boundary
↓
Validate Output Contract
↓
Validate Next Trigger
```

## Input Contract Validation
Pass when:
- Product Information is present.
- Brand Information is present.
- Packaging Constraints are present.
- Channel is present.
- Regulatory Requirements are present.
- Reference Materials are present or explicitly marked unavailable.

Fail with:
- `PKG-F-INPUT-MISSING`

## Invocation Source Validation
Pass when invocation source is one of:
- Upstream Capability output
- Executive Layer Decision
- Workflow Trigger

Fail when:
- Capability is called directly without Input Contract.
- Capability is called from undeclared source.

## Dependency Rule Validation
Pass when dependencies are limited to:
- AIOS Lifecycle Framework
- Product Studio Rules
- Packaging Studio Guidelines
- Compliance Knowledge

Fail with:
- `PKG-F-DEPENDENCY-MISMATCH`

## Capability Boundary Validation
Pass when capability does not:
- Create Engine
- Create Agent
- Create Automation
- Generate design images
- Enter visual design execution
- Modify AIOS Core
- Modify Studio Architecture

## Output Contract Validation
Pass when output includes:
- Structured Output (JSON)
- Markdown Summary
- Decision Status
- Next Step

Fail when:
- Output Schema is skipped.
- Structured Output is missing.
- Decision Status is missing.
- Next Step is missing.

## Next Trigger Validation
Pass when:
- Next capability ID is valid.
- Required action is explicit.
- Routing note is present.
- Stop condition is declared when applicable.

## Chain Validation Map

| Current Capability | Valid Next Trigger |
|---|---|
| `PKG-CAP-001` Packaging Brief Capability | `PKG-CAP-002` |
| `PKG-CAP-002` Label Architecture Capability | `PKG-CAP-003` |
| `PKG-CAP-003` Visual Direction Capability | `PKG-CAP-004` |
| `PKG-CAP-004` Graphic Layout Capability | `PKG-CAP-005` |
| `PKG-CAP-005` Compliance Review Capability | `PKG-CAP-006` |
| `PKG-CAP-006` Print Review Capability | `PKG-CAP-007` |
| `PKG-CAP-007` Packaging Approval Capability | `Complete` |

## Version
V1.0 Draft
