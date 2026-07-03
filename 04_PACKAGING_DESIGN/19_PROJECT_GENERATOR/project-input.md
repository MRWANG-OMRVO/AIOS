# Project Input

## Purpose
Define the input structure for Packaging Project Generator.

## Required Input Categories
- Brand
- Product
- SKU
- Packaging Type
- Target Channel
- Dimensions
- Content
- Reference
- Constraints

## Input Format
```yaml
project_generator_input:
  project_id: string
  brand:
    brand_name: string
    brand_language: string | Pending
    brand_assets:
      - string
  product:
    product_name: string
    product_category: string
    product_form: string
    intended_user: string | Pending
    product_claims:
      - string
  sku:
    sku_id: string | Pending
    variant_name: string | Pending
    net_contents: string | Pending
  packaging_type:
    inner_label_required: true | false | Pending
    outer_box_required: true | false | Pending
    inner_seal_required: true | false | Pending
    format_notes:
      - string
  target_channel:
    primary_channel: string | Pending
    secondary_channels:
      - string
    amazon_requirements_applicable: true | false | Pending
  dimensions:
    label_size: string | Pending
    box_size: string | Pending
    container_size: string | Pending
    dieline_reference: string | Pending
  content:
    ingredients: string | Pending
    net_contents: string | Pending
    feeding_guide: string | Pending
    guaranteed_analysis:
      crude_protein: string | Pending
      crude_fat: string | Pending
      crude_fiber: string | Pending
      moisture: string | Pending
      ash: string | Pending
    warnings:
      - string
    storage:
      - string
    made_in_china: true | false | Pending
    company_information: string | Pending
    upc_required: true | false | Pending
    transparency_required: true | false | Pending
  reference:
    case_references:
      - string
    visual_references:
      - string
    supplier_references:
      - string
  constraints:
    brand_constraints:
      - string
    compliance_constraints:
      - string
    print_constraints:
      - string
    channel_constraints:
      - string
```

## Required Field Rules
- Brand and product name must be provided.
- Packaging Type must state whether inner label and outer box are in scope.
- Dimensions may be Pending but must be listed.
- Nutrition and Guaranteed Analysis values must be source-confirmed or Pending.
- UPC and Transparency must be source-confirmed, Pending, or marked not applicable by packaging role.

## References
- `17_DESIGNER_ENGINE/designer-input.md`
- `18_LABEL_GENERATOR/label-generator-input.md`
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`

## Version
V1.0 Draft
