# Decision Recommendation

## Purpose
Define standard recommendation outputs after Root Cause Analysis.

## Recommendation Options
- Keep Original
- Update Knowledge
- Update Case
- Create New Case
- Escalate To Manager

## Keep Original
Use when the historical Case is still valid and the Replay deviation does not indicate a system or case issue.

Typical reasons:
- Historical decision was intentionally constrained.
- Replay used a different model behavior.
- Current improvement is not relevant to the original context.
- Difference is acceptable and does not require action.

## Update Knowledge
Use when the deviation reveals a reusable knowledge gap, outdated principle, unclear guidance, or shared rule improvement.

Typical reasons:
- Reusable design principle needs clarification.
- Compliance or marketplace knowledge classification needs updating.
- Printing or material knowledge changed.
- Multiple future cases would benefit.

## Update Case
Use when the historical Case needs more accurate reasoning, missing context, added Lessons Learned, or metadata correction.

Typical reasons:
- Decision Timeline lacks the reason for a major decision.
- Lessons Learned are incomplete.
- Case status or file reference is inaccurate.
- Replay cannot reconstruct the case because the case record is incomplete.

## Create New Case
Use when the deviation represents a new scenario rather than a correction to the old case.

Typical reasons:
- Brand direction changed enough to form a new case.
- Supplier or material path changed significantly.
- A new packaging version deserves its own record.
- Customer feedback triggered a new design branch.

## Escalate To Manager
Use when evidence is incomplete, risk is high, or the decision requires human authority.

Typical reasons:
- Compliance risk is unresolved.
- Brand direction conflict exists.
- Supplier feasibility is uncertain.
- Case and Knowledge updates both appear possible.
- Recommendation confidence is low.

## Recommendation Output Format
```yaml
recommendation_id: string
difference_id: string
primary_root_cause: string
secondary_root_causes:
  - string
recommendation: Keep Original | Update Knowledge | Update Case | Create New Case | Escalate To Manager
confidence: high | medium | low
evidence_summary:
  - string
knowledge_impact: yes | no | uncertain
case_impact: yes | no | uncertain
manager_approval_required: true | false
next_action: string
```

## Decision Rules
- If compliance risk is unresolved, choose Escalate To Manager.
- If the issue is reusable across projects, prefer Update Knowledge.
- If the issue is historical record quality, prefer Update Case.
- If the issue represents a new packaging branch, prefer Create New Case.
- If the historical decision remains valid, choose Keep Original.

## Version
V0.1 Draft
