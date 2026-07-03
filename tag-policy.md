# Tag Policy

## Foundation Tag

The AIOS Foundation V1.0 baseline tag is:

```text
v1.0.0-foundation
```

## Tag Types

- Foundation tags mark frozen platform baselines.
- Release tags mark approved product or engineering releases.
- Internal milestone tags may mark governance-approved checkpoints.

## Tag Naming

Recommended release format:

```text
v<major>.<minor>.<patch>
```

Foundation and special baselines may use a suffix:

```text
v<major>.<minor>.<patch>-<baseline>
```

## Tag Rules

- Tags must point to approved commits.
- Release tags should be immutable after publication.
- Moving or deleting a release tag requires explicit engineering approval.
