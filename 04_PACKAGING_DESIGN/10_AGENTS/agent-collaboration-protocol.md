# Packaging Agent Collaboration Protocol V0.1

## Purpose
Define the standard collaboration protocol for the Packaging AI Organization so the Packaging Manager Agent can route packaging work through specialist agents in a controlled sequence.

## Ownership Boundary
Packaging design business belongs to 04 Packaging Design. AI Factory only provides underlying AI capability and does not own packaging business decisions. This protocol does not modify AIOS Core or AI Factory.

## Standard Collaboration Order
1. PACKAGING_MANAGER_AGENT
   - Receive packaging project requirements.
   - Decide whether the project is ready to start.
   - Assign tasks to specialist agents.
2. PACKAGING_PLANNER_AGENT
   - Output the Packaging Brief.
3. PACKAGING_MANAGER_AGENT
   - Review the Packaging Brief.
   - Return to Planner if information is insufficient.
   - Move to Label Architecture if the brief passes review.
4. LABEL_INFORMATION_AGENT
   - Output the Label Information Architecture.
5. VISUAL_DIRECTION_AGENT
   - Output the Visual Direction.
6. AI_IMAGE_PROMPT_AGENT
   - Output the AI Image Prompt Package.
7. COMPLIANCE_REVIEW_AGENT
   - Output the Compliance Review Report.
8. PRINT_PRECHECK_AGENT
   - Output the Print Precheck Report.
9. PACKAGING_MANAGER_AGENT
   - Integrate all results.
   - Output the Final Packaging Work Package.

## Standard Project Status
- Draft
- Briefing
- Label Architecture
- Visual Direction
- Prompt Generation
- Compliance Review
- Print Precheck
- Manager Review
- Ready for Design
- Archived

## Manager Agent Control Rules
1. The Manager Agent must decide whether a packaging project can start.
2. The Manager Agent must check whether each agent output is complete before moving forward.
3. The Manager Agent must decide whether to continue, return, pause, or end the project workflow.
4. The Manager Agent must not skip Compliance Review.
5. The Manager Agent must not skip Print Precheck.
6. The Manager Agent must not allow visual design to start when the Packaging Brief is incomplete.
7. The Manager Agent must not generate the Final Packaging Work Package when Compliance Review has not passed.

## Agent Contracts

### PACKAGING_MANAGER_AGENT

#### Required Inputs
- Packaging project request
- Available product, channel, packaging, and brand information
- Outputs from specialist agents
- Current project status

#### Expected Outputs
- Startup readiness decision
- Agent routing plan
- Review decisions for each stage
- Final Packaging Work Package

#### Exit Criteria
- Startup requirements are checked.
- Required specialist agents are assigned in the correct order.
- Each completed stage has been reviewed.
- Final Packaging Work Package is generated only after required reviews are complete.

#### Return Conditions
- Packaging request is missing core project information.
- Packaging Brief is incomplete.
- Label architecture lacks required information zones.
- Visual direction is not aligned with OMRVO packaging style.
- AI prompts are not based on approved brief and visual direction.
- Compliance Review does not pass.
- Print Precheck identifies unresolved production risks.

#### Manager Review Rules
- Confirm whether the project can move from Draft to Briefing.
- Confirm whether the Packaging Brief is complete before Label Architecture.
- Confirm whether all required reviews are complete before Ready for Design.
- Never override specialist risk findings without recording the reason.

### PACKAGING_PLANNER_AGENT

#### Required Inputs
- Packaging project request
- Product and specification information
- Sales channel information
- Packaging objective
- Brand and business constraints

#### Expected Outputs
- Packaging Brief
- Packaging type summary
- Packaging goal summary
- Open question list

#### Exit Criteria
- Product, specification, channel, and packaging goal are identified.
- Packaging type is stated.
- Missing information is clearly listed.
- Brief is ready for Manager review.

#### Return Conditions
- Product or specification is unclear.
- Sales channel is missing.
- Packaging objective is undefined.
- Required constraints are missing.

#### Manager Review Rules
- Manager checks whether the brief is complete enough to start label architecture.
- Manager returns to Planner if key inputs are missing.
- Manager does not allow Visual Direction to start from an incomplete brief.

### LABEL_INFORMATION_AGENT

#### Required Inputs
- Approved Packaging Brief
- Product information
- Label content requirements
- Compliance content requirements
- Packaging surface constraints

#### Expected Outputs
- Label Information Architecture
- Front, back, side, and bottom information zones
- Content hierarchy notes
- Missing label information list

#### Exit Criteria
- Primary label surfaces are mapped.
- Product identity and trust information are separated clearly.
- Required content areas are identified.
- Missing information is documented.

#### Return Conditions
- Packaging Brief has not been approved.
- Required label surfaces are unknown.
- Key label information is missing.
- Compliance-dependent fields cannot be identified.

#### Manager Review Rules
- Manager checks whether label architecture covers required surfaces.
- Manager checks whether missing information is explicit.
- Manager sends unresolved compliance-dependent items to Compliance Review.

### VISUAL_DIRECTION_AGENT

#### Required Inputs
- Approved Packaging Brief
- Label Information Architecture
- OMRVO brand style direction
- Packaging structure and surface constraints
- Visual references if available

#### Expected Outputs
- Visual Direction
- Color direction
- Typography direction
- Icon and layout direction
- Material, finish, and texture direction

#### Exit Criteria
- Visual direction reflects OMRVO premium, pure, natural, and trustworthy style.
- Outer packaging brand emotion and inner label trust roles are respected.
- Color, typography, icon, and layout guidance are stated.
- Direction is usable for AI prompt generation and design execution.

#### Return Conditions
- Packaging Brief is incomplete.
- Label structure is not available.
- Visual direction conflicts with OMRVO brand style.
- Direction is too vague for prompt or design use.

#### Manager Review Rules
- Manager confirms the brief and label architecture exist before visual direction begins.
- Manager checks that visual direction does not replace compliance or label content decisions.
- Manager routes approved visual direction to AI Image Prompt Agent.

### AI_IMAGE_PROMPT_AGENT

#### Required Inputs
- Approved Packaging Brief
- Approved Visual Direction
- Label Information Architecture
- Channel image requirements
- Product and packaging references if available

#### Expected Outputs
- AI Image Prompt Package
- Packaging rendering prompts
- Amazon main image prompts
- A+ image prompts
- Scene and detail image prompts

#### Exit Criteria
- Prompts are structured and easy to copy into image generation tools.
- Prompts reflect approved brief and visual direction.
- Prompt outputs are separated by image type and channel role.
- Prompt package does not generate images directly.

#### Return Conditions
- Packaging Brief is incomplete or not approved.
- Visual Direction is missing.
- Channel image requirement is unclear.
- Prompt content introduces unsupported product claims.

#### Manager Review Rules
- Manager confirms prompts are based on approved inputs.
- Manager checks that prompt scope does not replace Amazon page sales strategy.
- Manager does not treat generated prompts as final artwork approval.

### COMPLIANCE_REVIEW_AGENT

#### Required Inputs
- Packaging Brief
- Label Information Architecture
- Product information
- Required compliance fields
- Marketplace and channel requirements

#### Expected Outputs
- Compliance Review Report
- Required content checklist
- Missing information list
- Risk notes and follow-up questions

#### Exit Criteria
- UPC, Transparency, Made in China, net contents, target user, warnings, and related required fields are checked where applicable.
- Missing information and risks are clearly documented.
- Review result is marked as pass, conditional pass, or not pass.
- Follow-up questions are listed if needed.

#### Return Conditions
- Required product information is missing.
- Required label content cannot be verified.
- Compliance risk remains unresolved.
- Review result is not pass and no resolution path is documented.

#### Manager Review Rules
- Manager must not skip Compliance Review.
- Manager must not generate Final Packaging Work Package if Compliance Review has not passed.
- Manager must pause or return the workflow when unresolved compliance risks exist.

### PRINT_PRECHECK_AGENT

#### Required Inputs
- Artwork files or design handoff files
- Dieline files
- Barcode and QR code assets
- Supplier print requirements
- Approved label and visual direction references

#### Expected Outputs
- Print Precheck Report
- Bleed and safety margin check notes
- Barcode and QR code placement notes
- Font readability notes
- Color consistency and dieline fit notes
- Production risk list

#### Exit Criteria
- Bleed, safety margin, barcode position, QR code position, font readability, color consistency, and dieline fit are checked where applicable.
- Print risks are documented.
- Supplier handoff readiness is stated.
- Unresolved issues are listed.

#### Return Conditions
- Required artwork or dieline files are missing.
- Barcode or QR code placement cannot be checked.
- Text readability or safe margin issues remain unresolved.
- Dieline fit or print production risk is unresolved.

#### Manager Review Rules
- Manager must not skip Print Precheck.
- Manager checks whether unresolved print risks block Ready for Design.
- Manager records print risks before final integration.

## Final Packaging Work Package Requirements
The Final Packaging Work Package may only be generated after:
- Packaging Brief has passed Manager review.
- Label Information Architecture is complete.
- Visual Direction is complete.
- AI Image Prompt Package is complete when prompts are in scope.
- Compliance Review has passed.
- Print Precheck has been completed.
- Manager Review confirms no blocking unresolved issues.

## Limitations
- This protocol does not modify existing Agent directory structure.
- This protocol does not add new agents.
- This protocol does not create product cases.
- This protocol does not generate images.
- This protocol does not implement automation.
- This protocol does not modify AIOS Core.
- This protocol does not modify AI Factory.

## Status
Draft
