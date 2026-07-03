# Packaging Project Status

## Purpose
Define standard Packaging Project status values for Manager runtime control.

## Status List
- Draft
- Active
- Waiting Review
- Revision Required
- Approved
- Completed
- Archived

## Status Definitions

### Draft
The project exists but is not ready for active agent work.

### Active
The project is being processed by one or more Packaging Agents.

### Waiting Review
An agent output is ready and awaiting Manager review or gate review.

### Revision Required
The project must return to a previous agent or stage because required inputs, outputs, or review criteria are not satisfied.

### Approved
The current stage has passed review and can move forward.

### Completed
The Final Packaging Work Package has been approved by Manager.

### Archived
The project is closed and stored or referenced for future learning when useful.

## Status Usage Rules
- Use Draft before sufficient startup information exists.
- Use Active while an assigned agent is producing an output.
- Use Waiting Review when Manager or gate review is required.
- Use Revision Required when a stage must return for correction.
- Use Approved for stage-level approval.
- Use Completed only after Manager Final Review.
- Use Archived after completion and closure.

## Required References
- Agent responsibilities: `10_AGENTS/`
- Output structures: `11_OUTPUT_SCHEMA/`
- Shared knowledge: `12_KNOWLEDGE/`
- Case learning: `13_CASES/`

## Version
V0.1 Draft
