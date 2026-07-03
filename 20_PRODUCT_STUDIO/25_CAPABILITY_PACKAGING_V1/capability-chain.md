# Capability Chain

## Purpose
Define the Packaging Capability Chain V1 modules and their responsibility boundaries.

## Chain Definition
```text
Packaging Brief Capability
↓
Label Architecture Capability
↓
Visual Direction Capability
↓
Graphic Layout Capability
↓
Compliance Review Capability
↓
Print Review Capability
↓
Packaging Approval Capability
```

## 1. Packaging Brief Capability
Defines packaging task context, product packaging needs, channel context, constraints, and decision requirements.

Does not create visual design or final artwork.

## 2. Label Architecture Capability
Defines label information structure, information priority, field grouping, and content responsibility.

Does not perform graphic layout or visual styling.

## 3. Visual Direction Capability
Defines visual direction as a decision framework, including tone, hierarchy intention, and brand-fit direction.

Does not generate images and does not execute visual design.

## 4. Graphic Layout Capability
Defines layout logic, content placement principles, readability expectations, and surface-level layout requirements.

Does not create production artwork or rendered images.

## 5. Compliance Review Capability
Reviews packaging information against regulatory requirements, claim risk, required fields, and market or channel constraints.

Does not replace legal counsel or create regulatory certification.

## 6. Print Review Capability
Reviews print-readiness risks, material constraints, dieline compatibility, barcode readability, small text, bleed, and production risk.

Does not execute printing or supplier production.

## 7. Packaging Approval Capability
Reviews capability outputs and produces an approval, return, pause, or escalation decision.

Does not bypass compliance or print review.

## Shared Capability Requirements
Each capability must support:
- Product Information
- Brand Information
- Packaging Constraints
- Channel (Amazon / Retail / etc.)
- Regulatory Requirements
- Reference Materials

Each capability must output:
- Structured Output (JSON)
- Markdown Summary
- Decision Status
- Next Step

## Prohibited Capability Behavior
- No Engine dependency.
- No Agent dependency.
- No Automation dependency.
- No image generation.
- No visual design execution.
- No production execution.

## Version
V1.0 Draft
