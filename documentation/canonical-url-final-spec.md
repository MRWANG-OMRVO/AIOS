# Canonical URL Final Spec

Version: V1  
Project: WEBSITE-IMPLEMENTATION  
Task: WEBSITE-IMPLEMENTATION-0015  
Status: Active

## Canonical Base

Canonical base URL:

`https://www.omrvo.com`

Defined in:

`config/site.config.mjs`

## Canonical Path Rule

| Route Type | Rule |
|---|---|
| Static route | Use registered route path |
| Dynamic route | Use requested normalized pathname |
| Unknown route | Use `/404` |

## Covered Routes

All registered routes output canonical URLs through `layouts/meta-provider.mjs`.

## Result

Canonical URL finalization: PASS.
