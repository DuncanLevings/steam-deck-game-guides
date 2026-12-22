# Data audit

Run on 2026-12-22 after the last edit with `source-notes/tools/audit.mjs`, against the decoded US ROM.

| Check | Count | Mismatches |
|---|---|---|
| Day limits stated in phases (all 64 maps) | 64 | 0 |
| Speed scores by day in the S-rank steps, against DR-01 | 179 | 0 |
| Fog of War stated or not, per map | 64 | 0 |
| Unit links point at the named unit | 280 | 0 |
| Unit prices quoted in text (full price or half for boarding) | 34 | 0 |
| Medals and large medals mapped exactly once | 268 | 0 |

Not covered by the script: Technique examples (from `score.mjs`, which follows S003's formula), terrain types (inferred from tile numbers) and everything that depends on what the enemy does. Moves were traced per phase, see `phase-notes/`. **None of the plans has been played.**
