# Data audit

Run on 2026-12-22 after the last edit with `source-notes/tools/audit.mjs`, against the decoded US ROM. Databases come from `make-databases.mjs`.

| Check | Count | Mismatches |
|---|---|---|
| Day limits stated in phases | 189 | 0 |
| "No fog" statements, and fog named where the map has it | 81 | 0 |
| Unit prices quoted next to a unit link | 26 | 0 |
| Shop total in the database | 68,600 | 0 |
| Coverage items mapped exactly once (`map-coverage.mjs`) | 522 | 0 |
| Lab captures marked missable (missions 10, 13, 16, both difficulties) | 6 | 0 |

Not covered by the audit: orders and positions. The writers checked opening moves against the decoded boards, see `phase-notes/`.
