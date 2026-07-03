# Replay Spec

## Case Replay Definition
Case Replay is the controlled reconstruction of a packaging case from its recorded files, referenced Knowledge, referenced Schema versions, referenced Agent roles, and Runtime rules. Replay is used to simulate how the original design process unfolded and to compare reconstructed outputs with the original case record.

## Replay Trigger Conditions
Replay may be triggered when:
- A Packaging Agent needs to learn from a prior case.
- Packaging Manager wants to audit why a decision was made.
- A new packaging project resembles an existing case.
- A case output needs to be checked against its recorded decision timeline.
- A future Agent behavior change needs to be compared against historical case behavior.

## Replay Inputs
- Case folder path
- Case status and version
- Decision Timeline entries
- Case files such as brief, label, visual, prompt, compliance, print, final package, and lessons learned
- Referenced Knowledge files
- Referenced Schema files
- Referenced Agent definitions
- Referenced Runtime files
- Replay mode and comparison rules

## Replay Outputs
- Replayed step outputs
- Reconstructed decision reasoning
- Agent state timeline
- Manager judgment reconstruction
- Output comparison notes
- Deviation Report

## Replay Constraints
- Replay must not create or modify a Case.
- Replay must not modify Agent, Schema, Knowledge, or Runtime files.
- Replay must not generate images.
- Replay must not use current latest Knowledge to overwrite historical case context.
- Replay must preserve historical constraints, unknown fields, blocked states, and Manager gate outcomes.
- Replay must report deviations instead of silently correcting them.

## Related Files
- `replay-input-format.md`
- `replay-execution-flow.md`
- `decision-reconstruction.md`
- `agent-replay-rules.md`

## Version
V0.1 Draft
