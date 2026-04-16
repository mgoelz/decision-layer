# CSV Import for Customer Admin

## Goal

Allow admins to upload a CSV file to create or update customer records.

## Constraints

- Reuse the existing upload service.
- Keep the first version behind a feature flag.
- Avoid introducing a new public API.

## Requirements

- Validate rows before applying changes.
- Show per-row errors.
- Record audit events for imports.
