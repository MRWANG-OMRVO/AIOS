---
schema_name: packaging-brief-schema
schema_version: v0.1
owner: OMRVO Packaging & Visual System
primary_agent: PACKAGING_PLANNER_AGENT
status: Draft
---

# Packaging Brief Schema

## Purpose
Define the standard output structure for a Packaging Brief created by PACKAGING_PLANNER_AGENT.

## Required Fields
- `schema_name`
- `schema_version`
- `project_status`
- `packaging_project_id`
- `product_context`
- `packaging_type`
- `sales_channel`
- `packaging_goal`
- `brand_requirements`
- `known_constraints`
- `open_questions`
- `handoff_status`

## Optional Fields
- `reference_files`
- `supplier_notes`
- `timeline_notes`
- `version_notes`

## Data Structure
```yaml
schema_name: packaging-brief-schema
schema_version: v0.1
project_status: Briefing
packaging_project_id: string
product_context:
  product_name: string
  category: string
  specification: string
  intended_user: string
packaging_type:
  outer_box: string
  inner_bottle: string
  label_type: string
sales_channel:
  primary_channel: string
  secondary_channels:
    - string
packaging_goal:
  brand_role: string
  trust_role: string
  channel_role: string
brand_requirements:
  style_keywords:
    - string
  required_brand_elements:
    - string
known_constraints:
  structural_constraints:
    - string
  content_constraints:
    - string
  production_constraints:
    - string
open_questions:
  - string
reference_files:
  - string
supplier_notes:
  - string
timeline_notes: string
version_notes: string
handoff_status: ready | blocked | needs_review
```

## Validation Rules
- `project_status` must be `Briefing`.
- `packaging_project_id` must not be empty.
- `product_context`, `packaging_type`, `sales_channel`, and `packaging_goal` must be present.
- `open_questions` must exist even when empty.
- `handoff_status` must be one of `ready`, `blocked`, or `needs_review`.
- If `handoff_status` is `ready`, all required product, channel, and packaging goal fields must be populated.

## Example Output
```yaml
schema_name: packaging-brief-schema
schema_version: v0.1
project_status: Briefing
packaging_project_id: PROJECT-ID
product_context:
  product_name: TBD
  category: TBD
  specification: TBD
  intended_user: TBD
packaging_type:
  outer_box: TBD
  inner_bottle: TBD
  label_type: TBD
sales_channel:
  primary_channel: TBD
  secondary_channels: []
packaging_goal:
  brand_role: TBD
  trust_role: TBD
  channel_role: TBD
brand_requirements:
  style_keywords: []
  required_brand_elements: []
known_constraints:
  structural_constraints: []
  content_constraints: []
  production_constraints: []
open_questions: []
handoff_status: needs_review
```
