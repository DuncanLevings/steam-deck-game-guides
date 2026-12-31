# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: none configured. `data/` regenerates from the owner's install (data.md)
- Availability: checked 2026-12-30

## Sources

All accessed 2026-12-30. "Read, not saved" means read in the browser without a local copy; notes are in `source-notes/r-*.md`.

| ID | Source | Version | Capture | Used by |
|---|---|---|---|---|
| D1 | Hades game files, owner's Steam install | build 10929685 | full decode of the tables (data.md) | all files |
| S1 | https://steamcommunity.com/stats/1145360/achievements | current | raw, complete: 49 of 49 | data.md, coverage |
| S2 | Kyozo & Kami, achievement guide: https://steamcommunity.com/sharedfiles/filedetails/?id=2826206694 | updated 2024-05 | read, not saved | missables, rates |
| S3 | JerichoDukes, achievement guide: …?id=2231460116 | updated 2022-01 | read, not saved | missables, rates |
| S4 | Amlof, TrueAchievements walkthrough, chapters 2 and 4 to 9; PowerPyx roadmap | undated; 2021-08 | read, not saved. Chapter 8 partly | difficulty, missables |
| S5 | Steam forum threads on quitting, fishing, relationships and Hell Mode (list in r-progression.md) | 2020 to 2023 | read, or search extract where marked | data.md, missables |
| S6 | chris.ferrantegerard, beginner guide: …?id=2248251083 | updated 2021-03 | partly read | rates, difficulty |
| S7 | Nexus Mods, Hades: mod pages 26, 27, 43, 123, 174 | to 2025-10 | read, not saved | mods |
| S8 | https://www.pcgamingwiki.com/wiki/Hades | current | read, not saved | device-compat |
| S9 | Steam Deck compatibility report, app 1145360 | current | read, not saved | device-compat |
| S10 | https://www.protondb.com/app/1145360 | current | read, not saved. Report ages are approximate | device-compat |
| S11 | https://www.supergiantgames.com/faqs/hades/ | undated | read, not saved | device-compat |
| S12 | https://steamdeckhq.com/game-reviews/hades/ | 2022-09 | read, not saved | device-compat |

S2, S3 and S4 overlap in structure and may share origins, so they count as weakly independent. The data is the independent check.

Not opened: Reddit (refused), HowLongToBeat (refused). SteamDB answered 403. None is needed: the data and the sources above cover the same facts.

### Combat sources

| ID | Source | Version | Capture | Used by |
|---|---|---|---|---|
| C1 | Lee Reamsnyder: https://www.leereamsnyder.com/hades-build-guide | updated 2025-08 | read in full, not saved | combat |
| C2 | "Bananas", high Heat document: https://docs.google.com/document/d/16_JXPaAt8fegie6Ss2x5tVeaR-FzoFlIgp0etd3yLHI/mobilebasic | undated | read through a summarising fetch | combat |
| C4, C7 | Steam thread on aspect ratings: https://steamcommunity.com/app/1145360/discussions/0/3805029995431919284 | 2023 | read, not saved | combat |
| C5 | steve, weapon guide: https://steamcommunity.com/sharedfiles/filedetails/?id=2318965647 | updated 2021-01 | read, not saved | combat |
| C10, C13 to C15, C18, C22 to C24 | Hades wiki (hades.fandom.com): Furies, Bone Hydra, Theseus, Asterius, Temple of Styx, Hades, Charon, Chambers | current | read, not saved | combat, stages |
| C17, C25 | Pact guides: gamerofpassion.com, neoseeker.com | 2026-12; 2020-10 | partly; full | combat |

C6, C9, C11, C12, C16, C19 to C21 were read in part or only as search extracts and support no conclusion alone (`source-notes/r-combat.md`). No video was watched; transcripts did not load.

### Mods and later combat sources

| ID | Source | Version | Capture | Used by |
|---|---|---|---|---|
| M1 | Mod files: PonyQOL, PonyAB, RoomSecretIndicator, Electro's Tweaks, Mod Importer, ModUtil (authors' GitHub) | commits in mods.md | complete, in `mods/source` and `mods/loaders` (git-ignored) | mods.md, handbook 01b and 01c, variants |
| X | Extra combat pages listed in `source-notes/r-extra.md` | see note | read, not saved | handbook 14 to 17, foes list |
| X2 | Outsider Gaming, Hades controls guide | undated | search summary only, page not opened | default buttons in 00-setup; the step defers to the game's Controls screen |

Data audit: `source-notes/tools/audit.mjs`, results in audit.md.
