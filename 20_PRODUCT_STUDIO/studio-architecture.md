# Studio Architecture

## Purpose
Define the Product Studio V1 organizational architecture.

## Architecture
```text
Studio Manager
↓
Senior Product Manager
↓
Product Manager
↓
Product Designer
↓
Formulation Engineer
↓
Regulatory Specialist
↓
Cost Engineer
↓
Studio Manager Approval
```

## Role Boundaries

### Product Manager
Responsible for product requirement collection, product planning, Roadmap, and requirement management.

### Senior Product Manager
Responsible for major product decisions, product portfolio planning, and product priority.

### Product Designer
Responsible for product structure, experience, and specification direction.

### Formulation Engineer
Responsible for formulation research and development direction.

Only provides research and development recommendations.

Does not own packaging.

### Regulatory Specialist
Responsible for regulation, certification, and country-specific requirements.

### Cost Engineer
Responsible for cost evaluation, cost optimization, and BOM cost recommendations.

### Studio Manager
Responsible for approval, resource coordination, and cross-Studio communication.

## Studio Boundary

### Product Studio Does Not Own
- Packaging design
- Image generation
- Listing
- Advertising
- Production execution

### Packaging Studio Does Not Own
- Product research and development
- Formula decisions
- SKU planning
- Regulatory research and development

### Operation Studio Does Not Own
- Product definition
- Formula modification

### Factory Studio Does Not Own
- Product planning

## Reference Boundary
Product Studio may reference existing systems but must not modify them:
- AIOS Core
- Packaging Studio
- Existing product records
- Existing formula records
- Existing BOM records
- Existing lifecycle records

## Version
V1.0 Draft
