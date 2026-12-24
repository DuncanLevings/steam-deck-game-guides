# Source manifest — Size Matters

Private library: `source-notes/` (git-ignored). Restore: copy the owner's PSP image back to `source-notes/data/disc/sm.iso` (SHA-256 below), rerun `tools/iso9660.py <iso> tree` and the extracts, re-paste P01–P07 from `relay/requests.md`, then run `npm run raw-map -- games/psp/ratchet-and-clank-size-matters`.

| Id | Source | Location | Capture / review status | Used for |
|---|---|---|---|---|
| D01 | Owner's UMD image, USA `UCUS-98633` v1.01 | source-notes/data/disc/sm.iso (SHA-256 2ccf1168…cfec7ab, 961,282,048 bytes) | All 21 PRXs, RCPM, global WADs, HUD data and the Pokitaru WAD extracted to source-notes/data/fs; text bank, weapon/vendor/armour/health/CM/skill/cheat/skin/Clank tables decoded (2026-12-23). Level WADs compressed, not decoded | data.md (all sections); intake-findings §1, §6 |
| D02 | OpenRAC rac5-sm-decomp (PS2 port) | https://github.com/OpenRAC/rac5-sm-decomp | README read; shallow clone started into source-notes/tools/ 2026-12-23, not used | Game logic reference (PS2 build, not PSP offsets) |
| R-A01 | RetroAchievements game 3162 | source-notes/raw/R-A01-retroachievements-3162-p01.md | Pasted 2026-12-24. Set 3162 is the PS2 port (105 ach, 715 pts, author Vancleef); no PSP set exists. Parsed to data/ra-ps2-set.json (private) | Set status, count, points |
| R-A02 | RetroAchievements 3162 hashes | source-notes/raw/R-A02-retroachievements-3162-hashes-p01.md | Pasted 2026-12-24. Only PS2 Europe redump hash c759...b6cc; PSP hash not supported | Hash support |
| S001 | snkupo, Guide and Walkthrough (GameFAQs 47316) | source-notes/raw/S001-walkthrough-a-p01.md | Pasted 2026-12-24, complete (snkupo v1.1, 2008-03-11) | Route source 1 |
| S002 | mdawgig, Guide and Walkthrough (GameFAQs 53153; fallback rata1 60539) | source-notes/raw/S002-walkthrough-b-p01.md | Pasted 2026-12-24, complete (mdawgig v1.00, 2008-06-17) | Route source 2 |
| S003 | Ratchet12345, Titanium Bolt / Skill Point / Armour guide (GameFAQs, 49523 unconfirmed) | source-notes/raw/S003-bolts-skills-armour-p01.md | Pasted 2026-12-24, complete (Ratchet12345 v2.18) | Collectibles |
| S004 | cadman13, Skill Point FAQ (GameFAQs) | source-notes/raw/S004-skill-points-p01.md | Pasted 2026-12-24, complete (cadman13) | Skill points, CM thresholds |
| M01 | Reddit post for the HD texture pack | source-notes/raw/M01-reddit-hd-textures-p01.md | Awaiting paste (P07), only if the owner wants it | Mod scope |
| W01 | Ratchet & Clank Wiki: game page, Challenge mode, Difficulty, Special bolts | ratchetandclank.fandom.com (built-in browser) | Read 2026-12-23, relevant sections only | Difficulty, Challenge Mode, scope counts |
| F01 | Intake findings | intake-findings.md | Complete for Stage 1 | Runtime and scope facts with URLs |

Missing material: all route sources (P03–P06) are still to be pasted.
