# Data audit

Run on 2026-12-22 after the last edit with `source-notes/tools/audit.mjs`, against the decoded 1.10.8 ROM. Databases come from `make-databases-plus.mjs`.

| Check | Count | Mismatches |
|---|---|---|
| Day limits stated in phases | 279 | 0 |
| "No fog" statements, and fog named where the map has it | 141 | 0 |
| Unit prices quoted next to a unit link | 32 | 0 |
| Coverage items mapped exactly once (`map-coverage.mjs`) | 678 | 0 |
| Shop items in the database, 148,035 points in all | 62 | 0 |

Not covered by the audit: orders and positions. The writers checked most opening moves against the decoded boards, see `phase-notes/`. Nothing was played.
