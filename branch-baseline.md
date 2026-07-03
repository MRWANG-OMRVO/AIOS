# Branch Baseline

## Branches

- `main`: protected release baseline branch.
- `dev`: protected integration branch for AIOS Engineering.

## Main Branch

`main` represents approved AIOS release state. Direct changes should be limited
to release commits, release documentation, and emergency baseline corrections.

## Dev Branch

`dev` represents the active integration line. Feature, task, and department work
branches should merge into `dev` before release approval.

## Branch Creation

Recommended branch naming:

- `task/<task-id>-<short-name>`
- `feature/<short-name>`
- `fix/<short-name>`
- `docs/<short-name>`
- `release/<version>`

## Baseline Rule

The `main` and `dev` branches both point to the Foundation V1.0 Genesis Commit
at repository initialization.
