# Capability Contract

## Purpose
Define the standard contract structure required by every Packaging Capability Chain V1 capability.

## Contract Standard
Every capability must define:
1. Capability ID
2. Capability Name
3. Input Contract
4. Output Contract
5. Execution Rule
6. Dependency Rule
7. Failure Mode
8. Success Criteria

## Standard Contract Object
```json
{
  "capability_id": "",
  "capability_name": "",
  "input_contract": {
    "required_inputs": [
      "Product Information",
      "Brand Information",
      "Packaging Constraints",
      "Channel",
      "Regulatory Requirements",
      "Reference Materials"
    ],
    "input_source": "upstream_capability_output | executive_layer_decision | workflow_trigger",
    "validation_required": true
  },
  "output_contract": {
    "required_outputs": [
      "Structured Output (JSON)",
      "Markdown Summary",
      "Decision Status",
      "Next Step"
    ],
    "schema_validation_required": true
  },
  "execution_rule": {
    "stateless": true,
    "deterministic": true,
    "traceable": true,
    "composable": true
  },
  "dependency_rule": {
    "allowed_dependencies": [
      "AIOS Lifecycle Framework",
      "Product Studio Rules",
      "Packaging Studio Guidelines",
      "Compliance Knowledge"
    ],
    "prohibited_dependencies": [
      "Engine",
      "Agent",
      "Automation"
    ],
    "dependency_check_required": true
  },
  "failure_mode": [
    "Input Missing Failure",
    "Dependency Mismatch Failure",
    "Compliance Failure"
  ],
  "success_criteria": {
    "input_validated": true,
    "dependency_validated": true,
    "output_contract_generated": true,
    "next_trigger_emitted": true
  }
}
```

## Capability IDs

| Capability ID | Capability Name |
|---|---|
| `PKG-CAP-001` | Packaging Brief Capability |
| `PKG-CAP-002` | Label Architecture Capability |
| `PKG-CAP-003` | Visual Direction Capability |
| `PKG-CAP-004` | Graphic Layout Capability |
| `PKG-CAP-005` | Compliance Review Capability |
| `PKG-CAP-006` | Print Review Capability |
| `PKG-CAP-007` | Packaging Approval Capability |

## Invocation Sources
Capability invocation is allowed only from:
- Upstream Capability output
- Executive Layer Decision
- Workflow Trigger

## Prohibited Invocation
- Direct call without Input Contract
- Call that skips Dependency Check
- Call that skips Output Schema

## Version
V1.0 Draft
