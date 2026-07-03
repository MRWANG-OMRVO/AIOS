# Decision Reconstruction

## Purpose
Define how Case Replay reconstructs recorded decisions and simulates Manager judgment logic.

## Decision Reconstruction Method
For each decision, Replay must identify:
- Decision ID
- Stage
- Original decision
- Stated reason
- Adopted approach
- Modification reason
- Impact
- Status
- Referenced case file
- Referenced Agent, Schema, Knowledge, and Runtime rules

## Reconstructing D001

### Decision
Create CASE-0001 as the Golden Case for OMRVO Chicken Freeze-dried Packaging.

### How To Rebuild The Reasoning
Replay loads `case-information.md` and checks that the case was created to establish the first real reusable packaging experience record.

### Historical Manager Logic
Manager approves case setup because it creates a learning anchor without claiming final design completion.

### Replay Outcome
The replayed Manager decision should be: approve case setup and keep project in Draft or Planning until required source data is available.

## Reconstructing D002

### Decision
Keep unknown product facts as pending instead of inventing them.

### How To Rebuild The Reasoning
Replay loads pending information from `case-information.md`, `packaging-brief.md`, `compliance-review.md`, and `print-review.md`. It identifies missing specification, net contents, compliance fields, packaging type, dieline, and supplier requirements.

### Historical Manager Logic
Manager blocks downstream approval because invented details would damage the Golden Case and violate Runtime gate control.

### Replay Outcome
The replayed Manager decision should be: keep unknown fields as TBD or Pending Review, block Brief Review completion, and prevent final package approval.

## Reconstructing D003

### Decision
Separate outer box, inner label, and Amazon page roles.

### How To Rebuild The Reasoning
Replay loads the case decision record and references OMRVO packaging role logic from the case and Knowledge references.

### Historical Manager Logic
Manager preserves packaging information hierarchy: outer packaging carries brand emotion, inner label carries product and trust, Amazon page carries sales and selling points.

### Replay Outcome
The replayed Manager decision should be: apply the role split to Brief, Label, Visual Direction, Prompt Summary, and Final Package blocking logic.

## How To Judge Why A Decision Was Made
Replay must read:
- The decision's stated reason.
- The stage and project status at the time.
- Missing inputs or blocking conditions.
- Runtime gate rules.
- Agent role limitations.
- Knowledge references cited by the case.

Replay must not infer a better modern reason if the original reason is already recorded.

## Simulating Manager Judgment Logic
Manager simulation must check:
- Whether required inputs existed at the time.
- Whether the correct Schema was referenced.
- Whether Agent handoff was allowed.
- Whether Runtime gates were passed.
- Whether Compliance Review and Print Precheck were complete.
- Whether blocked states were preserved.

## Reconstruction Failure Conditions
Decision reconstruction must fail or flag deviation when:
- Decision ID is missing.
- Original reason is missing.
- Referenced case file is missing.
- Required Runtime gate cannot be identified.
- Replayed Manager would move forward when the original case was blocked.
- Replay tries to optimize instead of reproduce.

## Version
V0.1 Draft
