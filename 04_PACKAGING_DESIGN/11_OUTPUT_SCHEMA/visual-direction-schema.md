---
schema_name: visual-direction-schema
schema_version: v0.1
owner: OMRVO Packaging & Visual System
primary_agent: VISUAL_DIRECTION_AGENT
status: Draft
---

# Visual Direction Schema

## Purpose
Define the standard output structure for packaging Visual Direction created by VISUAL_DIRECTION_AGENT.

## Required Fields
- `schema_name`
- `schema_version`
- `project_status`
- `packaging_project_id`
- `source_brief_id`
- `source_label_architecture_id`
- `visual_principles`
- `color_direction`
- `typography_direction`
- `layout_direction`
- `icon_direction`
- `material_finish_direction`
- `handoff_status`

## Optional Fields
- `reference_links`
- `do_not_use`
- `production_notes`
- `version_notes`

## Data Structure
```yaml
schema_name: visual-direction-schema
schema_version: v0.1
project_status: Visual Direction
packaging_project_id: string
source_brief_id: string
source_label_architecture_id: string
visual_principles:
  brand_keywords:
    - premium
    - pure
    - natural
    - trustworthy
  outer_packaging_role: string
  inner_label_role: string
color_direction:
  primary_colors:
    - string
  secondary_colors:
    - string
  color_usage_notes:
    - string
typography_direction:
  primary_type_style: string
  secondary_type_style: string
  readability_notes:
    - string
layout_direction:
  hierarchy_notes:
    - string
  spacing_notes:
    - string
  surface_notes:
    - string
icon_direction:
  icon_style: string
  usage_notes:
    - string
material_finish_direction:
  materials:
    - string
  finishes:
    - string
  texture_notes:
    - string
reference_links:
  - string
do_not_use:
  - string
production_notes:
  - string
version_notes: string
handoff_status: ready | blocked | needs_review
```

## Validation Rules
- `project_status` must be `Visual Direction`.
- `source_brief_id` and `source_label_architecture_id` must be present.
- `visual_principles.brand_keywords` must include premium, pure, natural, and trustworthy unless explicitly marked as not applicable.
- Color, typography, layout, icon, and material or finish direction must be present.
- `handoff_status` must be one of `ready`, `blocked`, or `needs_review`.

## Example Output
```yaml
schema_name: visual-direction-schema
schema_version: v0.1
project_status: Visual Direction
packaging_project_id: PROJECT-ID
source_brief_id: BRIEF-ID
source_label_architecture_id: LABEL-ARCHITECTURE-ID
visual_principles:
  brand_keywords:
    - premium
    - pure
    - natural
    - trustworthy
  outer_packaging_role: TBD
  inner_label_role: TBD
color_direction:
  primary_colors: []
  secondary_colors: []
  color_usage_notes: []
typography_direction:
  primary_type_style: TBD
  secondary_type_style: TBD
  readability_notes: []
layout_direction:
  hierarchy_notes: []
  spacing_notes: []
  surface_notes: []
icon_direction:
  icon_style: TBD
  usage_notes: []
material_finish_direction:
  materials: []
  finishes: []
  texture_notes: []
handoff_status: needs_review
```
