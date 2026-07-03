# Capability Catalog

## Purpose
Define the Packaging Capability Catalog for Packaging Studio.

## Standard Capability Definition Fields
Each Capability uses:
- Capability Name
- Purpose
- Owner
- Input
- Output
- Dependency
- Reference Knowledge
- Reference Schema
- Reference Case
- Reference Studio
- Review Gate
- Quality Standard
- Version

## 1. Packaging Brief Capability

### Capability Name
Packaging Brief Capability

### Purpose
Define the ability to structure packaging project requirements into a clear Packaging Brief.

### Owner
Packaging Manager / Packaging Designer

### Input
- Brand
- Product
- SKU
- Packaging Type
- Target Channel
- Dimensions
- Content
- Reference
- Constraints

### Output
- Packaging Brief
- Pending Items

### Dependency
None. This is the entry capability.

### Reference Knowledge
- `12_KNOWLEDGE/brand-design-language.md`
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`

### Reference Schema
- `11_OUTPUT_SCHEMA/packaging-brief-schema.md`

### Reference Case
- `13_CASES/`

### Reference Studio
- `23_PACKAGING_STUDIO/studio-workflow.md`

### Review Gate
Brief Review

### Quality Standard
Reusable, Traceable, Evidence Based

### Version
Draft

## 2. Label Architecture Capability

### Capability Name
Label Architecture Capability

### Purpose
Define the ability to structure label panels and content hierarchy.

### Owner
Packaging Designer

### Input
- Packaging Brief
- Product facts
- Compliance requirements
- Label dimensions
- Container constraints

### Output
- Label Information Architecture
- Panel responsibility map
- Pending label information

### Dependency
Packaging Brief Capability

### Reference Knowledge
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`
- `12_KNOWLEDGE/typography-guidelines.md`
- `12_KNOWLEDGE/visual-design-principles.md`

### Reference Schema
- `11_OUTPUT_SCHEMA/label-information-schema.md`

### Reference Case
- `13_CASES/ACTIVE/CASE-0001-OMRVO-CHICKEN-FREEZE-DRIED/`

### Reference Studio
- `23_PACKAGING_STUDIO/role-packaging-designer.md`

### Review Gate
Label Architecture Review

### Quality Standard
Composable, Traceable, Cross Capability Compatible

### Version
Draft

## 3. Packaging Proposal Capability

### Capability Name
Packaging Proposal Capability

### Purpose
Define the ability to assemble a packaging proposal from brief, structure, role separation, and project constraints.

### Owner
Packaging Designer

### Input
- Packaging Brief
- Label Architecture
- Creative Direction
- Dimensions
- Constraints

### Output
- Packaging Proposal
- Packaging Summary
- Pending Items

### Dependency
Label Architecture Capability

### Reference Knowledge
- `12_KNOWLEDGE/brand-design-language.md`
- `12_KNOWLEDGE/visual-design-principles.md`

### Reference Schema
- `11_OUTPUT_SCHEMA/manager-final-package-schema.md`

### Reference Case
- `13_CASES/`

### Reference Studio
- `23_PACKAGING_STUDIO/studio-workflow.md`

### Review Gate
Packaging Proposal Review

### Quality Standard
Reusable, Composable, Evidence Based

### Version
Draft

## 4. Visual Direction Capability

### Capability Name
Visual Direction Capability

### Purpose
Define the ability to create visual direction aligned with OMRVO brand language.

### Owner
Creative Director

### Input
- Packaging Brief
- Packaging Proposal
- Brand language
- Case references

### Output
- Creative Direction
- Visual Direction

### Dependency
Packaging Proposal Capability

### Reference Knowledge
- `12_KNOWLEDGE/brand-design-language.md`
- `12_KNOWLEDGE/color-system.md`
- `12_KNOWLEDGE/visual-design-principles.md`

### Reference Schema
- `11_OUTPUT_SCHEMA/visual-direction-schema.md`

### Reference Case
- `13_CASES/`

### Reference Studio
- `23_PACKAGING_STUDIO/role-creative-director.md`

### Review Gate
Creative Direction Review

### Quality Standard
Reusable, Evidence Based, Cross Capability Compatible

### Version
Draft

## 5. Graphic Layout Capability

### Capability Name
Graphic Layout Capability

### Purpose
Define the ability to structure color, typography, icons, image proportion, whitespace, and visual hierarchy.

### Owner
Graphic Designer

### Input
- Creative Direction
- Packaging Proposal
- Label Architecture
- Visual Direction

### Output
- Graphic Layout Direction
- Visual hierarchy notes
- Layout quality notes

### Dependency
Visual Direction Capability

### Reference Knowledge
- `12_KNOWLEDGE/typography-guidelines.md`
- `12_KNOWLEDGE/color-system.md`
- `12_KNOWLEDGE/iconography-guidelines.md`
- `12_KNOWLEDGE/visual-design-principles.md`

### Reference Schema
- `11_OUTPUT_SCHEMA/visual-direction-schema.md`

### Reference Case
- `13_CASES/`

### Reference Studio
- `23_PACKAGING_STUDIO/role-graphic-designer.md`

### Review Gate
Graphic Design Review

### Quality Standard
Composable, Independent, Traceable

### Version
Draft

## 6. Prompt Package Capability

### Capability Name
Prompt Package Capability

### Purpose
Define the ability to prepare structured prompt package direction for future image workflows.

### Owner
Packaging Designer / Graphic Designer

### Input
- Packaging Proposal
- Visual Direction
- Graphic Layout Direction

### Output
- AI Image Prompt Package
- Prompt restrictions

### Dependency
Graphic Layout Capability

### Reference Knowledge
- `12_KNOWLEDGE/brand-design-language.md`
- `12_KNOWLEDGE/visual-design-principles.md`

### Reference Schema
- `11_OUTPUT_SCHEMA/ai-image-prompt-schema.md`

### Reference Case
- `13_CASES/`

### Reference Studio
- `23_PACKAGING_STUDIO/studio-workflow.md`

### Review Gate
Prompt Package Review

### Quality Standard
Reusable, Traceable, Evidence Based

### Version
Draft

## 7. Compliance Review Capability

### Capability Name
Compliance Review Capability

### Purpose
Define the ability to check packaging information completeness and identify compliance risks.

### Owner
Compliance Review

### Input
- Packaging Brief
- Label Architecture
- Packaging Proposal
- Product facts
- Operational code requirements

### Output
- Compliance Review
- Missing information
- Risk notes

### Dependency
Prompt Package Capability

### Reference Knowledge
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`
- `12_KNOWLEDGE/amazon-packaging-guidelines.md`

### Reference Schema
- `11_OUTPUT_SCHEMA/compliance-review-schema.md`

### Reference Case
- `13_CASES/`

### Reference Studio
- `23_PACKAGING_STUDIO/studio-review-process.md`

### Review Gate
Compliance Review

### Quality Standard
Evidence Based, Traceable, Independent

### Version
Draft

## 8. Print Review Capability

### Capability Name
Print Review Capability

### Purpose
Define the ability to check print readiness and production risk.

### Owner
Production Designer / Print Review

### Input
- Packaging Proposal
- Dieline
- Artwork direction
- Material
- Print process
- UPC / QR / Transparency placement requirements

### Output
- Print Review
- Print risks
- Supplier questions

### Dependency
Compliance Review Capability

### Reference Knowledge
- `12_KNOWLEDGE/printing-process.md`
- `12_KNOWLEDGE/typography-guidelines.md`
- `12_KNOWLEDGE/packaging-materials.md`

### Reference Schema
- `11_OUTPUT_SCHEMA/print-precheck-schema.md`

### Reference Case
- `13_CASES/`

### Reference Studio
- `23_PACKAGING_STUDIO/role-production-designer.md`

### Review Gate
Print Review

### Quality Standard
Traceable, Evidence Based, Cross Capability Compatible

### Version
Draft

## 9. Packaging Approval Capability

### Capability Name
Packaging Approval Capability

### Purpose
Define the ability to determine whether packaging can move to approval, revision, release, or archive.

### Owner
Packaging Manager

### Input
- Packaging Brief
- Packaging Proposal
- Visual Direction
- Graphic Layout Direction
- Compliance Review
- Print Review
- Pending Items

### Output
- Packaging Approval Decision
- Manager Review Notes

### Dependency
Print Review Capability

### Reference Knowledge
- `12_KNOWLEDGE/`

### Reference Schema
- `11_OUTPUT_SCHEMA/manager-final-package-schema.md`

### Reference Case
- `13_CASES/`

### Reference Studio
- `23_PACKAGING_STUDIO/studio-review-process.md`

### Review Gate
Packaging Manager Approval

### Quality Standard
Reusable, Traceable, Evidence Based, Cross Capability Compatible

### Version
Draft
