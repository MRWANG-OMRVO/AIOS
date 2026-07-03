# Rollback Model

## Rollback Model
Rollback defines how runtime state returns to a prior safe state after a blocking validation or failed release attempt.

## Rollback Triggers
| Trigger | Rollback Target |
|---|---|
| Product Create validation BLOCK | Draft |
| SKU Registration BLOCK | Draft or prior approved SKU state |
| Formula Commit BLOCK | Last approved Formula Revision |
| BOM Commit BLOCK | Last approved BOM |
| Packaging Commit BLOCK | Last approved Packaging Input |
| Listing Publish BLOCK | Draft Listing Input |
| Release Execution BLOCK | Approved pre-release state |
| Compliance Failure | Validating or Blocked depending on severity |

## Rollback Rules
- Rollback changes runtime state only.
- Rollback does not delete Product Repository records.
- Rollback does not overwrite Product Objects.
- Rollback must create an Execution Log entry.
- Rollback must preserve failed context and blocker evidence.

## Retry After Rollback
Retry must create a new Execution Context and reference:
- Previous Execution Log ID
- Previous error code
- Recovery action taken
- New validation result
