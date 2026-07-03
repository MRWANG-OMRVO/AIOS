# Designer Input

## Purpose
Define allowed input types for Packaging Designer.

## Allowed Inputs
- Packaging Brief
- Brand
- Channel
- Product
- Reference
- Constraints

## Packaging Brief
The primary input for Designer execution.

Expected content:
- Product name
- Product category
- Packaging type
- Packaging goal
- Sales channel
- Known constraints
- Open questions

Schema reference:
- `11_OUTPUT_SCHEMA/packaging-brief-schema.md`

## Brand
Brand input defines the style boundary and tone.

Expected content:
- Brand name
- Brand tone
- Required brand elements
- Brand language constraints

Knowledge reference:
- `12_KNOWLEDGE/brand-design-language.md`

## Channel
Channel input defines where the packaging must perform.

Expected content:
- Amazon
- Retail
- DTC
- Wholesale
- Shipping or fulfillment context

Knowledge reference:
- `12_KNOWLEDGE/amazon-packaging-guidelines.md`

## Product
Product input defines what must be represented truthfully.

Expected content:
- Specification
- Net contents
- Ingredients or composition
- Intended user
- Usage context
- Required warnings

Knowledge reference:
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`

## Reference
Reference input provides comparison or inspiration.

Allowed reference types:
- Existing Packaging Case
- Visual reference
- Material reference
- Print process reference
- Competitor reference

Case reference:
- `13_CASES/`

## Constraints
Constraints define what Designer must respect.

Allowed constraint types:
- Compliance constraints
- Material constraints
- Print constraints
- Dieline constraints
- Channel constraints
- Budget or supplier constraints

Runtime reference:
- `14_PROJECT_RUNTIME/`

## Input Rules
- Designer must not invent missing required product facts.
- Designer must mark missing required inputs as pending.
- Designer must not treat references as final decisions.
- Designer must not proceed to prompt generation if core design inputs are incomplete.

## Version
V1.0 Draft
