# Source manifest — Up Your Arsenal

Private library: `source-notes/` (git-ignored). Coverage and where each fact lives. Updated 2026-12-22 (Stage 2 pass 2).

| Id | Source | Location | Capture | Coverage |
|---|---|---|---|---|
| D01 | Owner's disc, NTSC-U v1.00 | source-notes/data/disc/rc3.iso (SHA-256 d2bb15c7…c42444) | complete | Primary evidence for tables, prices, counts (data.md §3, §5) |
| D02 | OpenRAC rac3-decomp @5bb12e1 | source-notes/tools/rac3-decomp | complete clone | Game code: Challenge Mode, vendors, arena (`src/us/levels/func_L07_003BEDC0.c`, PAL `L07_003C0BE8.c`, `L07_003C1360.c`), Sewer Crystal pickup (`func_L08_00308908.c`), CM factor users (`func_L01_003669F8.c`, `func_L01_003C8E40.c`, `func_L01_0034FC70.c`). Level text banks read from the gameplay files (data.md §5) |
| S001 | RSmit, FAQ/Walkthrough v2.00 (GameFAQs, 2006) | source-notes/raw/S001-walkthrough-a-p01.md | complete, fully reviewed | Full single-player walkthrough, collectibles, skill points, Ranger prizes, Koros farm, CM notes |
| S002 | Evan "INFERNO" Falon, walkthrough v1.05 (GameFAQs) | source-notes/raw/S002-walkthrough-b-p01.md | complete, fully reviewed | Second full walkthrough (cross-check) |
| R-A01 | RetroAchievements game 3073 base set | source-notes/raw/R-A01-…; parsed to source-notes/data/ra-set.json | complete | 200 achievements, 1,521 points |
| F01 | Intake findings (OpenRAC, PCSX2, scope) | intake-findings.md | complete | Runtime and scope facts with URLs |

Missing material: none blocking. Not decodable in the pass 2 budget (data.md §5): Ranger mission logic (S001's prizes used), planet-unlock order (S001's chart), ship upgrade prices (S001), story-boss replays.

| S003 | odino, "In-Depth FAQ on Qwark Vid-Comics" v1.29 (2005), GameFAQs | `source-notes/raw/S003-vid-comics-faq-p01.md` (private) | Owner paste 2026-12-24. Token, health-upgrade and time-trial routes for comics 1–5, Museum note. PAL-based; author says no regional differences. |
