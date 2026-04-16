# Design

## Proposed shape

The admin UI sends the file to the existing upload service, which forwards the parsed content to the domain service.

## Notes

- We should support dry-run validation.
- Partial failure behavior still needs agreement.
- No new tables should be added for v1.
