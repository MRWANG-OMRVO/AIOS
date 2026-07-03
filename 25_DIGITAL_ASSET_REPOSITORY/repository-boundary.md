# Repository Boundary

## Purpose

Define Digital Asset Repository Framework V1 boundaries.

## Repository Owns

- Asset Object metadata
- Image Asset metadata
- Video Asset metadata
- Document Asset metadata
- Artwork Asset metadata
- Brand Asset metadata
- Product Asset metadata
- Download Asset metadata
- Asset relationship model
- Asset lifecycle rules
- Asset version rules
- Asset naming rules
- Asset reference integrity rules

## Repository Does Not Own

- Actual image files
- Actual video files
- Actual document files
- Actual artwork source files
- Actual font files
- Actual downloadable binary files
- File system storage
- Object storage
- CDN distribution
- DAM storage
- Website publishing workflow
- Amazon operation workflow
- Packaging design execution
- AIOS Core architecture
- Platform governance
- Governance Center policy
- Product Repository data
- Brand Repository data

## Boundary Confirmation

Digital Asset Repository Framework V1 does not:

- Modify AIOS Core.
- Modify Platform.
- Modify Governance.
- Modify Product Repository.
- Modify Brand Repository.
- Add Layer.
- Add Framework outside Digital Asset Repository.
- Add Engine.
- Add business workflow.
- Store actual files.

## Repository Boundary

Product Repository and Brand Repository may reference Digital Asset Repository objects by Canonical Asset ID and version.

Digital Asset Repository may reference Product Repository and Brand Repository objects by approved object IDs.

No Repository should copy asset files or replace Canonical Asset ID with paths, URLs, channel IDs, or storage keys.

## Storage Boundary

Actual asset files remain in:

- File system
- Object storage
- Future CDN
- Future DAM

Digital Asset Repository stores only metadata and reference relationships.

## Platform Boundary

Official Website, Amazon, Brand Center, Packaging, Product Library, future AI Factory, future CDN, and future DAM may consume Digital Asset Repository metadata.

They must not become independent sources of asset identity.

## Version

V1.0 Draft
