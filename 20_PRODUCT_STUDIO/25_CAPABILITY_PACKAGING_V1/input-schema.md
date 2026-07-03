# Input Schema

## Purpose
Define the standard input schema for every Packaging Capability Chain V1 module.

## Required Input Categories
All capabilities must support the following inputs:

- Product Information
- Brand Information
- Packaging Constraints
- Channel (Amazon / Retail / etc.)
- Regulatory Requirements
- Reference Materials

## Standard Input Object
```json
{
  "product_information": {
    "product_name": "",
    "product_type": "",
    "product_positioning": "",
    "target_user": "",
    "key_claims": [],
    "known_constraints": []
  },
  "brand_information": {
    "brand_name": "",
    "brand_tone": "",
    "brand_rules": [],
    "required_brand_elements": []
  },
  "packaging_constraints": {
    "packaging_format": "",
    "label_size": "",
    "container_type": "",
    "material_constraints": [],
    "printing_constraints": [],
    "supplier_constraints": []
  },
  "channel": {
    "primary_channel": "",
    "secondary_channels": [],
    "channel_requirements": []
  },
  "regulatory_requirements": {
    "market": "",
    "required_fields": [],
    "warning_requirements": [],
    "claim_restrictions": [],
    "certification_requirements": []
  },
  "reference_materials": {
    "reference_files": [],
    "reference_notes": [],
    "previous_reviews": [],
    "cross_studio_feedback": []
  }
}
```

## Input Rules
- Inputs must be traceable to source when available.
- Unknown fields must remain blank or marked as unknown.
- Assumptions must be identified in the Markdown Summary.
- Input schema must not create SKU, Formula, BOM, Specification, Lifecycle, Engine, Agent, or Automation records.

## Version
V1.0 Draft
