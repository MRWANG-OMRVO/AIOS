# Agent Replay Rules

## Purpose
Define how Packaging Agents behave in Replay mode.

## Core Rule
In Replay mode, Agents must reproduce historical behavior. They must not optimize, modernize, correct, or upgrade the case unless the replay mode is explicitly changed to comparison analysis.

## Required Agent Behavior
- Load the Case before loading shared Knowledge.
- Use only Knowledge references recorded in the Case.
- Use Schema versions referenced by the Case.
- Use Agent roles as referenced by the Case.
- Use Runtime rules referenced by the Case.
- Preserve original unknown fields, blocked states, and pending reviews.
- Reconstruct decisions in recorded sequence.
- Report deviations instead of silently fixing them.

## Prohibited Agent Behavior
- Do not optimize historical decisions.
- Do not replace historical reasoning with current preferences.
- Do not use current latest Knowledge to overwrite historical context.
- Do not invent missing product facts.
- Do not generate images.
- Do not advance project status.
- Do not modify Case files.
- Do not modify Agent, Schema, Knowledge, or Runtime files.

## Manager Agent Replay Rules
- Reconstruct the original routing and gate decisions.
- Preserve blocked states when required inputs were missing.
- Do not pass Compliance Review if the original case did not pass.
- Do not pass Print Precheck if the original case did not pass.
- Do not generate a Final Packaging Work Package when the original case was blocked.

## Specialist Agent Replay Rules
- PACKAGING_PLANNER_AGENT replays the brief based on original inputs and unknowns.
- LABEL_INFORMATION_AGENT replays label readiness and preserves blocked status when Brief is not approved.
- VISUAL_DIRECTION_AGENT replays visual hypothesis without approving visual direction when Runtime gates were not passed.
- AI_IMAGE_PROMPT_AGENT preserves prompt blocking when approved Brief and Visual Direction were missing.
- COMPLIANCE_REVIEW_AGENT preserves not-pass or blocked compliance status when required fields were unknown.
- PRINT_PRECHECK_AGENT preserves not-pass or blocked print status when artwork, dieline, or supplier requirements were missing.

## Historical Knowledge Rule
Replay must not use the current latest Knowledge to overwrite historical context. If current Knowledge differs from case-referenced Knowledge, Replay must record the difference in the Deviation Report.

## Deviation Reporting Rule
When replayed behavior differs from the original case, Agents must record:
- Which step differed
- Which input caused the difference
- Which historical reference was missing or changed
- Whether the difference is an acceptable replay limitation or a case integrity issue

## Version
V0.1 Draft
