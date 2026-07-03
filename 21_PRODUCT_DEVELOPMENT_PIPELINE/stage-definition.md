# Stage Definition

## Purpose
Define all Product Development Pipeline V1 stages.

## Stage 1: Business Opportunity

### Input
- Business signal
- Customer feedback
- Market gap
- Internal decision
- Review insight

### Output
- Opportunity brief
- Initial product need

### Owner
Product Manager

### Review Gate
Gate 1: Opportunity Review

### Deliverables
- Opportunity Brief
- Business Reason
- Initial Risk Note

### Exit Criteria
- Opportunity source is clear.
- Business reason is documented.
- Decision to research is recorded.

### Risks
- Weak business need
- Unclear target user
- No market signal

## Stage 2: Market Research

### Input
- Opportunity Brief
- Market signal
- Competitor information
- Customer feedback

### Output
- Market Research Summary
- Market Risk Note

### Owner
Product Manager

### Review Gate
Gate 2: Market Research Review

### Deliverables
- Market Research Summary
- Competitor Snapshot
- Customer Need Summary

### Exit Criteria
- Market need is validated or rejected.
- Key assumptions are documented.
- Research gaps are visible.

### Risks
- Insufficient evidence
- Misread market demand
- Competitor positioning unclear

## Stage 3: Product Positioning

### Input
- Market Research Summary
- Brand strategy
- Customer need
- Price or channel assumptions

### Output
- Product Positioning Statement
- Target User Definition

### Owner
Senior Product Manager

### Review Gate
Gate 3: Positioning Review

### Deliverables
- Product Positioning
- Target User
- Value Proposition
- Product Boundary

### Exit Criteria
- Target user is clear.
- Product role is clear.
- Differentiation is documented.

### Risks
- Positioning overlap
- Unclear value proposition
- Brand mismatch

## Stage 4: Product Proposal

### Input
- Product Positioning
- Market Research Summary
- Business requirement

### Output
- Product Proposal
- Proposal Review Result

### Owner
Senior Product Manager

### Review Gate
Gate 4: Product Proposal Review

### Deliverables
- Product Proposal
- Development Scope
- Preliminary Success Criteria

### Exit Criteria
- Proposal is approved for planning.
- Development scope is clear.
- Key risks are documented.

### Risks
- Scope too broad
- Missing success criteria
- Unclear business priority

## Stage 5: SKU Planning

### Input
- Product Proposal
- Product Positioning
- Channel assumptions
- Price band assumptions

### Output
- SKU Plan
- SKU Relationship Map

### Owner
Product Manager

### Review Gate
Gate 5: SKU Planning Review

### Deliverables
- SKU ID Plan
- SKU Variant Plan
- SKU Relationship
- SKU Lifecycle Draft

### Exit Criteria
- SKU structure is defined.
- Variant logic is clear.
- SKU scope is approved for development.

### Risks
- Too many variants
- Channel mismatch
- SKU relationship unclear

## Stage 6: Formula / Structure Design

### Input
- SKU Plan
- Product Proposal
- Product positioning
- Safety and regulatory assumptions

### Output
- Formula Draft or Structure Draft
- Safety Constraint Note

### Owner
Formulation Engineer or Product Designer

### Review Gate
Gate 6: Formula / Structure Review

### Deliverables
- Formula Structure
- Raw Material Mapping
- Percentage Structure
- Product Structure Direction
- Safety Constraint

### Exit Criteria
- Formula or structure direction is defined.
- Safety constraints are documented.
- Development risk is visible.

### Risks
- Safety uncertainty
- Regulatory restriction
- Technical feasibility risk
- Formula or structure instability

## Stage 7: Supplier Validation

### Input
- Formula / Structure Draft
- Raw Material Mapping
- Packaging or component needs
- Supplier candidates

### Output
- Supplier Validation Result
- Supplier Risk Note

### Owner
Supply Chain Owner with Product R&D support

### Review Gate
Gate 7: Supplier Validation Review

### Deliverables
- Supplier Candidate List
- Supplier Mapping
- MOQ / Lead Time / Cost Note
- Document Status

### Exit Criteria
- Supplier availability is assessed.
- Supplier risks are documented.
- Critical supplier gaps are visible.

### Risks
- Supplier unavailable
- MOQ too high
- Lead time too long
- Missing COA / SDS / compliance documents

## Stage 8: Specification

### Input
- Formula / Structure Draft
- Supplier Validation Result
- SKU Plan
- Compliance requirements

### Output
- Product Specification
- Specification Review Result

### Owner
Product Manager with Regulatory Specialist support

### Review Gate
Gate 8: Specification Review

### Deliverables
- Physical Spec
- Packaging Spec
- Label Spec
- Compliance Spec

### Exit Criteria
- Specification is complete enough for BOM and downstream handoff.
- Compliance constraints are documented.
- Required fields are clear.

### Risks
- Incomplete spec
- Compliance field missing
- Physical tolerance unclear

## Stage 9: BOM

### Input
- SKU Plan
- Formula / Structure Draft
- Specification
- Supplier Validation Result

### Output
- BOM Draft
- BOM Review Result

### Owner
Cost Engineer with Product Manager support

### Review Gate
Gate 9: BOM Review

### Deliverables
- Material Dependency
- Packaging Dependency
- Supplier Mapping
- Cost Risk Note

### Exit Criteria
- BOM dependencies are defined.
- Supplier mapping is clear where available.
- Cost and material risks are visible.

### Risks
- Missing material
- Missing packaging component
- Cost uncertainty
- Supplier dependency risk

## Stage 10: Packaging Input

### Input
- Product Specification
- BOM Draft
- SKU Plan
- Brand requirements
- Compliance Spec

### Output
- Packaging Input Package
- Packaging Handoff Record

### Owner
Product Manager

### Review Gate
Gate 10: Packaging Input Review

### Deliverables
- Product Information for Packaging
- Packaging Constraints
- Label Requirements
- Required Claims and Warnings
- Handoff Notes

### Exit Criteria
- Packaging Design receives complete structured input.
- Product facts are locked for packaging use.
- Missing fields are documented.

### Risks
- Incomplete label requirement
- Unclear claims
- Packaging constraint missing
- Compliance risk hidden

## Stage 11: Operation Input

### Input
- Product Proposal
- SKU Plan
- Specification
- Claims and compliance constraints
- Packaging Input readiness

### Output
- Operation Input Package
- Operation Handoff Record

### Owner
Product Manager

### Review Gate
Gate 11: Operation Input Review

### Deliverables
- Listing Input
- Key Selling Points
- Product Facts
- Channel Constraints
- Compliance Restrictions

### Exit Criteria
- E-commerce Operation receives structured product input.
- Claims and restrictions are clear.
- Listing readiness blockers are visible.

### Risks
- Listing claims exceed evidence
- Channel requirement missing
- Product facts inconsistent

## Stage 12: Release

### Input
- Approved SKU Plan
- Approved Formula / Structure
- Approved Specification
- Approved BOM
- Packaging Input readiness
- Operation Input readiness

### Output
- Release Decision
- Release Record

### Owner
Studio Manager or Product R&D Lead

### Review Gate
Gate 12: Release Review

### Deliverables
- Release Checklist
- Version Lock
- Dependency Confirmation
- Release Decision

### Exit Criteria
- Release is approved or blocked with reason.
- Version state is locked.
- Downstream readiness is confirmed.

### Risks
- Dependency incomplete
- Version mismatch
- Release before validation
- Unresolved compliance or supplier risk

## Version
V1.0 Draft
