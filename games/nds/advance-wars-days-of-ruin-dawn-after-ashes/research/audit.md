# Data audit

Run on 2026-12-23 after the last edit with `source-notes/tools/audit.mjs`, against the decoded γ10.0 ROM. Databases come from `make-databases.mjs`.

| Check | Count | Mismatches |
|---|---|---|
| Day limits stated in phases | 46 | 0 |
| Speed scores for a day and limit | 146 | 0 |
| Fog and "No fog" statements | 46 | 0 |
| Unit prices next to a unit link | 30 | 0 |
| Database links | 440 | 0 |
| Coverage items mapped (`map-coverage.mjs`) | all | 0 unmapped |

**Plan review.** Four reviewers who didn't write the phases replayed the exact opening orders of all 30 missions, 30 Trial Maps and four detours on the decoded boards, and fixed about 100 errors. Logs: `phase-notes/review-m1.md`, `review-m2.md`, `review-t1.md`, `review-t2.md`. The five phases with rain, snow or sandstorm (c14, c16, c25, c27, n11) were replayed again after the weather rule was corrected (data.md, N06).

**App.** All 139 phases with every step open, the 8 handbook topics and the index pages at 1280×712 and 1280×800 with the largest font, and all 103 database entries at 1280×800: no sideways scrolling, no raw markup, no script errors.

**Not covered.** Nothing was played. Later days are orders by target, not tested moves. The setup wasn't tried on the Deck.
