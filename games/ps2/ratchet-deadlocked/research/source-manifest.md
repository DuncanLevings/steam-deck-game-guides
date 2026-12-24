# Source manifest — Deadlocked

Private library: `source-notes/` (git-ignored). Restore: re-rip the owner's disc (chdman from `Downloads\ratchetdeadlocked.chd`), re-clone rac4-decomp at the commit below, re-paste P01-P04 from `relay/requests.md`, then run `npm run raw-map`.

| Id | Source | Location | Capture / review status | Used for |
|---|---|---|---|---|
| D01 | Owner's disc, NTSC-U v1.00 | source-notes/data/disc/deadlocked.iso (SHA-256 dda48512…55a42b) | Decoded: data.md T1-T8; tables in source-notes/data/tables | Primary evidence |
| D02 | OpenRAC rac4-decomp @c9c80da4 (~47% matched) | source-notes/tools/rac4-decomp | Used for addresses and routines cited in data.md | Game code |
| S001 | Jigganis, FAQ/Walkthrough (GameFAQs) | source-notes/raw/S001-walkthrough-a-p01.md | Pasted 2026-12-23. Single-player L1-1909 and L3660-end fully reviewed; online section (about L1910-3660) keyword-searched only, no single-player content | Story order, boss tips, CM notes (stages.md, systems.md) |
| S002 | Darin Dye, walkthrough v1.00 (GameFAQs) | source-notes/raw/S002-walkthrough-b-p01.md | Pasted 2026-12-23, fully reviewed | Vendor lists per tournament, rewards, cards, skins, Endzone farm, CM vendor (stages.md §D, rates.md) |
| S003 | RSmit, skill point FAQ v1.02 (GameFAQs) | source-notes/raw/S003-skill-points-p01.md | Pasted 2026-12-23, all 165 entries reviewed | Best challenge per skill point, traps, cheat thresholds, card award timing |
| R-A01 | RetroAchievements game 10873 | source-notes/raw/R-A01-…; parsed to source-notes/data/ra-set.json | Pasted 2026-12-23; list and player comments reviewed | 133 achievements (coverage.json); Slugga hub tip, Morph spawn bug, Time Bomb fit, Endzone farm |
| F01 | Intake findings | intake-findings.md | Complete | Runtime and scope facts with URLs |
| T01 | Stage generator | source-notes/tools/stagegen/ | Written 2026-12-23 | stages.md section C, coverage.json |

Missing material: none required. Skin prices, paint/head prices and cheat unlocks beyond S002/S003's list are in no source and not decoded (gate.md verify candidates).
