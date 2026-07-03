# Case Information

## Basic Information
- Case ID: CASE-0001
- Product: OMRVO Chicken Freeze-dried
- Brand: OMRVO
- Packaging Type: TBD
- Status: Draft
- Owner: OMRVO Packaging & Visual System
- Version: V0.1

## Project Background
OMRVO Chicken Freeze-dried Packaging is established as the first real packaging case for the Packaging AI Organization. Its role is to become the Golden Case for future packaging work by recording not only final choices, but also the reasons behind decisions, revisions, and approvals.

## Why This Case Exists
- To create the first reusable packaging experience record.
- To test whether the Packaging Runtime can manage a real packaging project.
- To connect Agent outputs, Output Schema, Knowledge, and Runtime in one case.
- To preserve decision reasoning before final artwork production.

## Current Known Facts
- Brand: OMRVO
- Product name: Chicken Freeze-dried
- Case role: Golden Case
- Repository location: `13_CASES/ACTIVE/CASE-0001-OMRVO-CHICKEN-FREEZE-DRIED/`

## Pending Information
- Final product specification
- Net contents
- Ingredient declaration wording
- Intended user wording
- Packaging type and size
- Dieline
- UPC, Transparency, FNSKU, QR, or other code requirements
- Supplier print requirements
- Final artwork location

## Decision Timeline

### D001 - Create Golden Case
- Stage: Idea
- Decision: Establish CASE-0001 for OMRVO Chicken Freeze-dried Packaging.
- Reason: Packaging AI needs one real case to learn from before future projects.
- Adopted Approach: Create an active case with structured files aligned to Runtime, Schema, Knowledge, and Agent references.
- Modification Reason: None. This is the initial case creation.
- Impact: Future Packaging Agents can prioritize this case as the first learning reference.
- Status: Approved for case setup.

### D002 - Keep Unknown Product Facts as Pending
- Stage: Planning
- Decision: Do not invent missing product, compliance, material, or print details.
- Reason: A Golden Case must be trustworthy; invented details would weaken future Agent learning.
- Adopted Approach: Mark unknown fields as TBD or Pending Review.
- Modification Reason: Protect case quality before source data is available.
- Impact: Case can start while still requiring Manager review before downstream design decisions.
- Status: Active.

### D003 - Separate Outer Box, Inner Label, and Amazon Page Roles
- Stage: Planning
- Decision: Use the OMRVO role split as a standing decision for this case.
- Reason: Packaging needs clear responsibility boundaries.
- Adopted Approach: Outer packaging carries brand and emotion; inner label carries product and trust; Amazon page carries sales and selling points.
- Modification Reason: Prevent physical packaging from becoming overloaded with Amazon sales copy.
- Impact: Label architecture and visual direction must remain calm, readable, and trust-centered.
- Status: Active.

## Runtime References
- `14_PROJECT_RUNTIME/project-lifecycle.md`
- `14_PROJECT_RUNTIME/project-status.md`
- `14_PROJECT_RUNTIME/review-gates.md`
- `14_PROJECT_RUNTIME/handoff-rules.md`

## Agent References
- `10_AGENTS/PACKAGING_MANAGER_AGENT/`
- `10_AGENTS/PACKAGING_PLANNER_AGENT/`

## Schema References
- `11_OUTPUT_SCHEMA/manager-final-package-schema.md`
- `11_OUTPUT_SCHEMA/packaging-brief-schema.md`

## Knowledge References
- `12_KNOWLEDGE/brand-design-language.md`
- `12_KNOWLEDGE/packaging-compliance-knowledge.md`
- `12_KNOWLEDGE/amazon-packaging-guidelines.md`
