---
schema_name: manager-final-package-schema
schema_version: v0.1
owner: OMRVO Packaging & Visual System
primary_agent: PACKAGING_MANAGER_AGENT
status: Draft
---

# Manager Final Package Schema

## Purpose
Define the standard output structure for the Final Packaging Work Package created by PACKAGING_MANAGER_AGENT.

## Required Fields
- `schema_name`
- `schema_version`
- `project_status`
- `packaging_project_id`
- `included_outputs`
- `manager_review`
- `blocking_issues`
- `final_decision`
- `handoff_status`

## Optional Fields
- `excluded_outputs`
- `revision_history`
- `approval_notes`
- `archive_notes`
- `version_notes`

## Data Structure
```yaml
schema_name: manager-final-package-schema
schema_version: v0.1
project_status: Manager Review
packaging_project_id: string
included_outputs:
  packaging_brief:
    output_id: string
    status: complete | incomplete | not_applicable
  label_information_architecture:
    output_id: string
    status: complete | incomplete | not_applicable
  visual_direction:
    output_id: string
    status: complete | incomplete | not_applicable
  ai_image_prompt_package:
    output_id: string
    status: complete | incomplete | not_applicable
  compliance_review:
    output_id: string
    status: pass | conditional_pass | not_pass | incomplete
  print_precheck:
    output_id: string
    status: pass | conditional_pass | not_pass | incomplete
manager_review:
  brief_approved: true | false
  compliance_passed: true | false
  print_precheck_completed: true | false
  ready_for_design: true | false
  review_notes:
    - string
blocking_issues:
  - string
final_decision: ready_for_design | return_to_agent | paused | archived
excluded_outputs:
  - string
revision_history:
  - version: string
    notes: string
approval_notes:
  - string
archive_notes: string
version_notes: string
handoff_status: ready | blocked | needs_review
```

## Validation Rules
- `project_status` must be `Manager Review` or `Ready for Design`.
- `included_outputs.compliance_review.status` must not be `incomplete`.
- `included_outputs.print_precheck.status` must not be `incomplete`.
- `manager_review.brief_approved` must be `true` before `final_decision` can be `ready_for_design`.
- `manager_review.compliance_passed` must be `true` before `final_decision` can be `ready_for_design`.
- `manager_review.print_precheck_completed` must be `true` before `final_decision` can be `ready_for_design`.
- If `blocking_issues` is not empty, `handoff_status` must not be `ready`.

## Example Output
```yaml
schema_name: manager-final-package-schema
schema_version: v0.1
project_status: Manager Review
packaging_project_id: PROJECT-ID
included_outputs:
  packaging_brief:
    output_id: BRIEF-ID
    status: incomplete
  label_information_architecture:
    output_id: LABEL-ARCHITECTURE-ID
    status: incomplete
  visual_direction:
    output_id: VISUAL-DIRECTION-ID
    status: incomplete
  ai_image_prompt_package:
    output_id: PROMPT-PACKAGE-ID
    status: incomplete
  compliance_review:
    output_id: COMPLIANCE-REVIEW-ID
    status: incomplete
  print_precheck:
    output_id: PRINT-PRECHECK-ID
    status: incomplete
manager_review:
  brief_approved: false
  compliance_passed: false
  print_precheck_completed: false
  ready_for_design: false
  review_notes: []
blocking_issues: []
final_decision: return_to_agent
handoff_status: needs_review
```
