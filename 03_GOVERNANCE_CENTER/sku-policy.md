# SKU Policy

## Purpose

Define governance policy for SKU decisions and naming policy.

## SKU Decision Scope

SKU Policy governs:

1. New SKU.
2. SKU update.
3. SKU merge.
4. SKU split.
5. SKU retirement.
6. SKU naming.
7. SKU relationship to product, formula, BOM, packaging, listing, and inventory.

## Naming Policy

Every SKU name or code must be:

1. Unique.
2. Stable.
3. Traceable.
4. Human-readable where practical.
5. Connected to product object and version.
6. Not reused after retirement unless explicitly approved.

## Required SKU Decision Fields

1. SKU Decision ID.
2. SKU owner.
3. Affected SKU.
4. Related product.
5. Related formula or BOM if applicable.
6. Related packaging if applicable.
7. Related listing if applicable.
8. Impact scope.
9. Risk level.
10. Approval required.
11. Effective date.

## Approval Rule

Standard SKU decisions require Level 1 approval.

SKU decisions affecting formula, BOM, packaging, listing, compliance, inventory, or frozen records require Level 2 or Level 3 approval.

## Boundary Confirmation

SKU Policy defines governance and naming policy only. It does not create SKUs, modify repositories, or execute business logic.

