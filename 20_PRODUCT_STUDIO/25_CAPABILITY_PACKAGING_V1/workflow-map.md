# Workflow Map

## Purpose
Define Packaging Capability Chain V1 execution order and handoff logic.

## Capability Sequence
```text
Packaging Brief
→ Label Architecture
→ Visual Direction
→ Graphic Layout
→ Compliance Review
→ Print Review
→ Approval
```

## Workflow Steps

### Step 1: Packaging Brief
Transforms input context into a packaging brief structure.

Output routes to:
- Label Architecture Capability

### Step 2: Label Architecture
Transforms packaging brief into label information architecture.

Output routes to:
- Visual Direction Capability

### Step 3: Visual Direction
Transforms architecture and brand context into non-execution visual direction.

Output routes to:
- Graphic Layout Capability

### Step 4: Graphic Layout
Transforms direction into layout logic and placement rules.

Output routes to:
- Compliance Review Capability

### Step 5: Compliance Review
Checks regulatory requirements, required information, claim risk, and channel requirements.

Output routes to:
- Print Review Capability

### Step 6: Print Review
Checks print-readiness risk, material constraints, dieline compatibility, barcode readability, small text, and production risk.

Output routes to:
- Packaging Approval Capability

### Step 7: Approval
Reviews the complete chain output and issues approval, return, pause, or escalation.

Output routes to:
- Complete
- Return to prior capability
- Pause for missing information
- Escalate for decision

## Handoff Rules
- Each capability must receive standard inputs or the prior capability output.
- Each capability must produce Structured Output, Markdown Summary, Decision Status, and Next Step.
- No capability may skip required review logic.
- Approval cannot occur before Compliance Review and Print Review.
- Workflow does not enter design execution.

## Version
V1.0 Draft
