# Capability Runtime Rules

## Purpose
Define runtime protocol rules for Packaging Capability Chain V1 without creating an Engine, Agent, or Automation.

## Runtime Positioning
These rules describe how capabilities should be called and chained as an executable protocol system.

They do not implement runtime infrastructure.

## Invocation Rules
Capability can be triggered only by:
- Upstream Capability output
- Executive Layer Decision
- Workflow Trigger

## Prohibited Calls
- Direct call without Input Contract
- Call that skips Dependency Check
- Call that skips Output Schema
- Call from Engine
- Call from Agent
- Call from Automation

## Runtime Step Rules
Each capability runtime step must:
1. Receive Input Contract
2. Validate Input Contract
3. Validate Dependency Rule
4. Execute only within capability boundary
5. Generate Output Contract
6. Emit Decision Status
7. Emit Next Trigger
8. Preserve traceability

## Next Trigger Rules
Next Trigger must identify:
- Next capability ID
- Required action
- Owner or receiving capability
- Routing note
- Stop condition when applicable

## Stop Conditions
Capability chain must stop when:
- Input Missing Failure occurs
- Dependency Mismatch Failure occurs
- Compliance Failure occurs
- Decision Status is `returned`
- Decision Status is `paused`
- Decision Status is `escalated`
- Approval Capability outputs `approved` and routes to `Complete`

## Determinism Rules
- Capability must not use undeclared inputs.
- Capability must not infer hidden state.
- Capability must not alter upstream records.
- Capability must declare assumptions.
- Capability must preserve version and source.

## Boundary Rules
- Do not modify AIOS Core.
- Do not modify Studio Architecture.
- Do not create Engine.
- Do not create Agent.
- Do not create Automation.
- Do not generate design images.
- Do not enter visual design execution.

## Version
V1.0 Draft
