# Replay Execution Flow

## Purpose
Define the standard Case Replay Flow.

## Case Replay Flow

### 1. Load Case
Load the target case folder and identify its case files, status, version, Decision Timeline, Lessons Learned, and referenced system layers.

### 2. Load Knowledge Snapshot
Load only the Knowledge files referenced by the Case. Do not replace historical case context with newer Knowledge unless the replay input explicitly marks a comparison mode.

### 3. Load Schema Version
Load the Schema files referenced by the Case and use them as the output structure for replayed agent steps.

### 4. Initialize Agent State
Initialize Packaging Manager and specialist Agent states from the case references and Runtime rules.

### 5. Replay Planner Step
Reconstruct the Packaging Brief stage using the case brief, pending inputs, and Planner Agent rules.

### 6. Replay Label Step
Reconstruct the Label stage using the case label file, Brief readiness state, and Label Agent rules.

### 7. Replay Visual Step
Reconstruct the Visual stage using the case visual file, brand design references, Brief state, Label state, and Visual Agent rules.

### 8. Replay Prompt Step
Reconstruct the Prompt stage using the case prompt summary, approved input availability, and Prompt Agent rules.

### 9. Replay Compliance Step
Reconstruct the Compliance stage using the case compliance review, required field status, and Compliance Agent rules.

### 10. Replay Print Step
Reconstruct the Print stage using the case print review, source file availability, and Print Precheck Agent rules.

### 11. Compare Output vs Original Case
Compare replayed outputs with the original case files. Preserve blocked states and unknown fields if the original case recorded them.

### 12. Generate Deviation Report
Generate a Deviation Report that records:
- Matching outputs
- Changed outputs
- Missing historical context
- Decisions that cannot be reconstructed
- Agent behavior that differs from the original case
- Whether deviations are acceptable or require review

## Flow Rules
- Replay is read-only.
- Replay does not update the original Case.
- Replay does not generate images.
- Replay does not advance project status.
- Replay reports differences instead of correcting them.

## Related References
- Case source: `13_CASES/`
- Agents: `10_AGENTS/`
- Schemas: `11_OUTPUT_SCHEMA/`
- Knowledge: `12_KNOWLEDGE/`
- Runtime: `14_PROJECT_RUNTIME/`

## Version
V0.1 Draft
