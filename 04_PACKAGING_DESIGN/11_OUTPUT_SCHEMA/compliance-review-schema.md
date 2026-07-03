---
schema_name: compliance-review-schema
schema_version: v0.1
owner: OMRVO Packaging & Visual System
primary_agent: COMPLIANCE_REVIEW_AGENT
status: Draft
---

# Compliance Review Schema

## Purpose
Define the standard output structure for packaging compliance review results created by COMPLIANCE_REVIEW_AGENT.

## Required Fields
- `schema_name`
- `schema_version`
- `project_status`
- `packaging_project_id`
- `source_brief_id`
- `source_label_architecture_id`
- `review_result`
- `required_field_checks`
- `missing_information`
- `risk_notes`
- `handoff_status`

## Optional Fields
- `marketplace_notes`
- `legal_review_needed`
- `follow_up_questions`
- `version_notes`

## Data Structure
```yaml
schema_name: compliance-review-schema
schema_version: v0.1
project_status: Compliance Review
packaging_project_id: string
source_brief_id: string
source_label_architecture_id: string
review_result: pass | conditional_pass | not_pass
required_field_checks:
  upc:
    status: present | missing | not_applicable | unknown
    notes: string
  transparency:
    status: present | missing | not_applicable | unknown
    notes: string
  made_in_china:
    status: present | missing | not_applicable | unknown
    notes: string
  net_contents:
    status: present | missing | not_applicable | unknown
    notes: string
  target_user:
    status: present | missing | not_applicable | unknown
    notes: string
  warnings:
    status: present | missing | not_applicable | unknown
    notes: string
missing_information:
  - string
risk_notes:
  - string
marketplace_notes:
  - string
legal_review_needed: true | false
follow_up_questions:
  - string
version_notes: string
handoff_status: ready | blocked | needs_review
```

## Validation Rules
- `project_status` must be `Compliance Review`.
- `review_result` must be one of `pass`, `conditional_pass`, or `not_pass`.
- Required field checks must include UPC, Transparency, Made in China, net contents, target user, and warnings.
- If `review_result` is `not_pass`, `missing_information` or `risk_notes` must not be empty.
- If unresolved risks remain, `handoff_status` must not be `ready`.
- This schema supports review documentation and does not provide legal advice.

## Example Output
```yaml
schema_name: compliance-review-schema
schema_version: v0.1
project_status: Compliance Review
packaging_project_id: PROJECT-ID
source_brief_id: BRIEF-ID
source_label_architecture_id: LABEL-ARCHITECTURE-ID
review_result: conditional_pass
required_field_checks:
  upc:
    status: unknown
    notes: TBD
  transparency:
    status: unknown
    notes: TBD
  made_in_china:
    status: unknown
    notes: TBD
  net_contents:
    status: unknown
    notes: TBD
  target_user:
    status: unknown
    notes: TBD
  warnings:
    status: unknown
    notes: TBD
missing_information: []
risk_notes: []
legal_review_needed: false
handoff_status: needs_review
```
