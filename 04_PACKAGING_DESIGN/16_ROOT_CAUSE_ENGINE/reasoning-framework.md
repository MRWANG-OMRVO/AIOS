# Reasoning Framework

## Purpose
Define the reasoning sequence for explaining why Replay results differ from historical Case records.

## Framework Flow
```text
Difference
↓
Observation
↓
Hypothesis
↓
Evidence
↓
Root Cause
↓
Recommendation
```

## Difference
Identify the exact mismatch between Replay output and historical Case output.

Required items:
- Case ID
- Replay ID
- Step name
- Historical output
- Replayed output
- Difference summary

## Observation
Describe what is visible without explaining it yet.

Observation should answer:
- What changed?
- Where did it appear?
- Which Agent step was affected?
- Which file or field shows the difference?

## Hypothesis
Generate possible explanations for the difference.

Hypotheses may include:
- Knowledge changed.
- Brand language changed.
- Compliance expectation changed.
- Source information was missing.
- Human decision was different.
- Supplier or printing assumptions changed.
- Model behavior changed.

## Evidence
Collect supporting or opposing evidence.

Evidence may come from:
- Historical Case files
- Replay output
- Decision Timeline
- Knowledge references
- Schema references
- Runtime gates
- Agent limitations
- Supplier notes
- Manager review notes

## Root Cause
Select the most likely cause or causes based on evidence.

Root Cause must include:
- Primary cause
- Secondary causes if applicable
- Confidence level: high, medium, or low
- Evidence summary
- Unresolved questions

## Recommendation
Recommend the next action:
- Keep Original
- Update Knowledge
- Update Case
- Create New Case
- Escalate To Manager

## Reasoning Rules
- Do not jump from Difference directly to Recommendation.
- Do not overwrite historical Case behavior.
- Do not treat newer Knowledge as automatically better.
- Do not infer missing product facts.
- Document uncertainty when evidence is incomplete.

## Version
V0.1 Draft
