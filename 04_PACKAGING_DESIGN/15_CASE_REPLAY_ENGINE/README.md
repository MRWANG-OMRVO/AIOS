# Case Replay Engine V0.1

## Purpose
Define the Case Replay capability for `04_PACKAGING_DESIGN`.

## Positioning
Case Replay Engine is a specification layer, not an automation executor. It allows Packaging Manager Agent and specialist agents to replay an existing case step by step, reconstruct historical decisions, and compare replayed outputs against the original case record.

## Core Capability
- Cases can be replayed, not only read.
- Packaging Manager Agent can reconstruct the full design process from a Case.
- Each recorded Decision can be re-triggered in sequence.
- Agents can simulate the historical decision process.

## Engine Files
- `replay-spec.md`
- `replay-input-format.md`
- `replay-execution-flow.md`
- `decision-reconstruction.md`
- `agent-replay-rules.md`

## Required References
Replay must reference:
- `13_CASES/`
- `12_KNOWLEDGE/`
- `11_OUTPUT_SCHEMA/`
- `10_AGENTS/`
- `14_PROJECT_RUNTIME/`

## Limitations
- Does not create new Cases.
- Does not modify CASE-0001.
- Does not modify Agents.
- Does not modify Schemas.
- Does not modify Knowledge.
- Does not generate images.
- Does not implement automated execution.

## Version
V0.1 Draft
