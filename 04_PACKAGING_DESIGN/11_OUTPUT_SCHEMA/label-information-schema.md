---
schema_name: label-information-schema
schema_version: v0.1
owner: OMRVO Packaging & Visual System
primary_agent: LABEL_INFORMATION_AGENT
status: Draft
---

# Label Information Schema

## Purpose
Define the standard output structure for Label Information Architecture created by LABEL_INFORMATION_AGENT.

## Required Fields
- `schema_name`
- `schema_version`
- `project_status`
- `packaging_project_id`
- `source_brief_id`
- `surface_map`
- `information_hierarchy`
- `required_content`
- `missing_information`
- `handoff_status`

## Optional Fields
- `barcode_requirements`
- `qr_code_requirements`
- `copy_notes`
- `compliance_dependencies`
- `version_notes`

## Data Structure
```yaml
schema_name: label-information-schema
schema_version: v0.1
project_status: Label Architecture
packaging_project_id: string
source_brief_id: string
surface_map:
  front:
    primary_content:
      - string
    secondary_content:
      - string
  back:
    primary_content:
      - string
    secondary_content:
      - string
  side:
    primary_content:
      - string
    secondary_content:
      - string
  bottom:
    primary_content:
      - string
    secondary_content:
      - string
information_hierarchy:
  product_identity:
    - string
  trust_information:
    - string
  usage_information:
    - string
  required_information:
    - string
required_content:
  ingredients: required | optional | not_applicable | unknown
  net_contents: required | optional | not_applicable | unknown
  warnings: required | optional | not_applicable | unknown
  company_information: required | optional | not_applicable | unknown
  origin_statement: required | optional | not_applicable | unknown
missing_information:
  - string
barcode_requirements:
  upc_location: string
  transparency_location: string
qr_code_requirements:
  location: string
  destination_type: string
copy_notes:
  - string
compliance_dependencies:
  - string
version_notes: string
handoff_status: ready | blocked | needs_review
```

## Validation Rules
- `project_status` must be `Label Architecture`.
- `source_brief_id` must reference an approved Packaging Brief.
- `surface_map` must include `front`, `back`, `side`, and `bottom`.
- `information_hierarchy` must separate product identity, trust information, usage information, and required information.
- `missing_information` must exist even when empty.
- `handoff_status` must be one of `ready`, `blocked`, or `needs_review`.

## Example Output
```yaml
schema_name: label-information-schema
schema_version: v0.1
project_status: Label Architecture
packaging_project_id: PROJECT-ID
source_brief_id: BRIEF-ID
surface_map:
  front:
    primary_content: []
    secondary_content: []
  back:
    primary_content: []
    secondary_content: []
  side:
    primary_content: []
    secondary_content: []
  bottom:
    primary_content: []
    secondary_content: []
information_hierarchy:
  product_identity: []
  trust_information: []
  usage_information: []
  required_information: []
required_content:
  ingredients: unknown
  net_contents: unknown
  warnings: unknown
  company_information: unknown
  origin_statement: unknown
missing_information: []
handoff_status: needs_review
```
