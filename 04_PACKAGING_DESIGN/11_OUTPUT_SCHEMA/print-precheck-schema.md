---
schema_name: print-precheck-schema
schema_version: v0.1
owner: OMRVO Packaging & Visual System
primary_agent: PRINT_PRECHECK_AGENT
status: Draft
---

# Print Precheck Schema

## Purpose
Define the standard output structure for print precheck results created by PRINT_PRECHECK_AGENT.

## Required Fields
- `schema_name`
- `schema_version`
- `project_status`
- `packaging_project_id`
- `source_artwork_id`
- `source_dieline_id`
- `precheck_result`
- `print_checks`
- `unresolved_issues`
- `handoff_status`

## Optional Fields
- `supplier_requirements`
- `file_notes`
- `correction_recommendations`
- `version_notes`

## Data Structure
```yaml
schema_name: print-precheck-schema
schema_version: v0.1
project_status: Print Precheck
packaging_project_id: string
source_artwork_id: string
source_dieline_id: string
precheck_result: pass | conditional_pass | not_pass
print_checks:
  bleed:
    status: pass | issue | not_checked | not_applicable
    notes: string
  safety_margin:
    status: pass | issue | not_checked | not_applicable
    notes: string
  barcode_position:
    status: pass | issue | not_checked | not_applicable
    notes: string
  qr_code_position:
    status: pass | issue | not_checked | not_applicable
    notes: string
  font_readability:
    status: pass | issue | not_checked | not_applicable
    notes: string
  color_consistency:
    status: pass | issue | not_checked | not_applicable
    notes: string
  dieline_fit:
    status: pass | issue | not_checked | not_applicable
    notes: string
unresolved_issues:
  - string
supplier_requirements:
  - string
file_notes:
  - string
correction_recommendations:
  - string
version_notes: string
handoff_status: ready | blocked | needs_review
```

## Validation Rules
- `project_status` must be `Print Precheck`.
- `precheck_result` must be one of `pass`, `conditional_pass`, or `not_pass`.
- Print checks must include bleed, safety margin, barcode position, QR code position, font readability, color consistency, and dieline fit.
- If `precheck_result` is `not_pass`, `unresolved_issues` must not be empty.
- If unresolved production risks remain, `handoff_status` must not be `ready`.

## Example Output
```yaml
schema_name: print-precheck-schema
schema_version: v0.1
project_status: Print Precheck
packaging_project_id: PROJECT-ID
source_artwork_id: ARTWORK-ID
source_dieline_id: DIELINE-ID
precheck_result: conditional_pass
print_checks:
  bleed:
    status: not_checked
    notes: TBD
  safety_margin:
    status: not_checked
    notes: TBD
  barcode_position:
    status: not_checked
    notes: TBD
  qr_code_position:
    status: not_checked
    notes: TBD
  font_readability:
    status: not_checked
    notes: TBD
  color_consistency:
    status: not_checked
    notes: TBD
  dieline_fit:
    status: not_checked
    notes: TBD
unresolved_issues: []
handoff_status: needs_review
```
