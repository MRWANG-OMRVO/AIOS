# Knowledge Impact Analysis

## Purpose
Define how RCA determines whether a Replay deviation requires an update to `12_KNOWLEDGE/`.

## Analysis Question
Does the difference reveal that shared Packaging Knowledge is incomplete, outdated, unclear, or misleading?

## Impact Signals
Knowledge impact may exist when:
- Multiple cases would benefit from the corrected knowledge.
- The deviation exposes a reusable rule gap.
- A brand, compliance, material, print, color, typography, icon, or Amazon packaging principle has changed.
- Agents repeatedly make the same incorrect assumption.
- Historical Knowledge was ambiguous and caused inconsistent replay.

## No Knowledge Update Needed
Do not update Knowledge when:
- The issue is product-specific.
- The issue is a one-time human preference.
- The issue is caused by missing case data.
- The issue belongs only in a Case lesson.
- The issue requires Manager judgment before becoming a reusable rule.

## Required Analysis Fields
- Difference ID
- Related Knowledge file
- Knowledge impact: yes, no, or uncertain
- Reusable rule affected
- Evidence
- Recommended action
- Manager approval needed: yes or no

## Possible Outcomes
- No Knowledge impact
- Knowledge clarification needed
- Knowledge expansion needed
- Knowledge correction needed
- Manager escalation needed

## Update Boundary
RCA does not directly update Knowledge. It only recommends whether Knowledge should be updated.

## Version
V0.1 Draft
