# Case Impact Analysis

## Purpose
Define how RCA determines whether a Replay deviation requires an update to the Case Repository.

## Analysis Question
Does the difference reveal that the historical Case is incomplete, inaccurate, outdated, or missing important reasoning?

## Impact Signals
Case impact may exist when:
- A Decision Timeline entry lacks enough reasoning.
- A Case file has missing source data that was available at the time.
- Lessons Learned do not capture a major failure or success.
- The original Case status no longer matches documented evidence.
- Replay cannot reconstruct Manager logic from the Case.
- A deviation should become a new lesson for future Packaging Agents.

## No Case Update Needed
Do not update Case when:
- The historical record is accurate and the replay difference comes from current changes.
- The change should be captured as a new Case instead.
- The issue belongs in shared Knowledge rather than one Case.
- The difference is expected model variance and not a case integrity issue.

## Required Analysis Fields
- Difference ID
- Related Case ID
- Related Case file
- Case impact: yes, no, or uncertain
- Historical record issue
- Evidence
- Recommended action
- Manager approval needed: yes or no

## Possible Outcomes
- No Case impact
- Add missing reasoning
- Add Lesson Learned
- Correct Case metadata
- Create follow-up Case
- Escalate to Manager

## Update Boundary
RCA does not directly update Cases. It only recommends whether a Case should be updated, preserved, or forked into a new Case.

## Version
V0.1 Draft
