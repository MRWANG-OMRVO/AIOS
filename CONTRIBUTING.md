# Contributing

AIOS Engineering changes must preserve the frozen Foundation V1.0 baseline and
enter the repository through controlled engineering flow.

## Branch Flow

- `main` stores approved releases and protected baselines.
- `dev` stores integration work before release approval.
- Feature or task branches should branch from `dev`.

## Commit Flow

- Keep each commit scoped to one engineering intent.
- Use clear task identifiers when available.
- Do not commit local dependencies, generated caches, or preview artifacts.

## Review Flow

- Changes that alter architecture, policies, runtime boundaries, or release
  state require owner review.
- Documentation and implementation must remain aligned.

## Release Flow

- Release candidates are prepared from `dev`.
- Approved releases are merged to `main`.
- Foundation and release tags are created only on approved release commits.
