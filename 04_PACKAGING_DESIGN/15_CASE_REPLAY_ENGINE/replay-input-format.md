# Replay Input Format

## Purpose
Define the standard input format for Case Replay.

## Input Structure
```yaml
replay_id: string
replay_version: v0.1
case_reference:
  case_id: string
  case_path: string
  case_version: string
  case_status: string
replay_scope:
  include_planner_step: true
  include_label_step: true
  include_visual_step: true
  include_prompt_step: true
  include_compliance_step: true
  include_print_step: true
  include_manager_final_review: true
historical_context:
  knowledge_snapshot_policy: use_case_references_only
  schema_version_policy: use_case_referenced_schema
  runtime_policy: use_case_referenced_runtime
  agent_policy: use_case_referenced_agents
decision_replay:
  decision_ids:
    - string
  reconstruct_manager_logic: true
comparison:
  compare_against_original_case: true
  generate_deviation_report: true
constraints:
  no_case_modification: true
  no_agent_modification: true
  no_schema_modification: true
  no_knowledge_modification: true
  no_image_generation: true
  no_automation_execution: true
```

## Required Fields
- `replay_id`
- `replay_version`
- `case_reference`
- `replay_scope`
- `historical_context`
- `decision_replay`
- `comparison`
- `constraints`

## Field Rules
- `case_reference.case_path` must point to an existing case folder.
- `historical_context.knowledge_snapshot_policy` must not allow current Knowledge to overwrite historical case context.
- `schema_version_policy` must use the schema references recorded by the Case.
- `decision_ids` may be empty only when replaying the full case.
- All constraint fields must remain true for V0.1.

## CASE-0001 Replay Input Example
```yaml
replay_id: REPLAY-CASE-0001-V0.1
replay_version: v0.1
case_reference:
  case_id: CASE-0001
  case_path: 13_CASES/ACTIVE/CASE-0001-OMRVO-CHICKEN-FREEZE-DRIED/
  case_version: V0.1
  case_status: Draft
replay_scope:
  include_planner_step: true
  include_label_step: true
  include_visual_step: true
  include_prompt_step: true
  include_compliance_step: true
  include_print_step: true
  include_manager_final_review: true
historical_context:
  knowledge_snapshot_policy: use_case_references_only
  schema_version_policy: use_case_referenced_schema
  runtime_policy: use_case_referenced_runtime
  agent_policy: use_case_referenced_agents
decision_replay:
  decision_ids:
    - D001
    - D002
    - D003
  reconstruct_manager_logic: true
comparison:
  compare_against_original_case: true
  generate_deviation_report: true
constraints:
  no_case_modification: true
  no_agent_modification: true
  no_schema_modification: true
  no_knowledge_modification: true
  no_image_generation: true
  no_automation_execution: true
```

## Version
V0.1 Draft
