# Game data

Read from the owner's own files. Tools and dumps are private in `source-notes/` (git-ignored).

## Builds

| ID | File | Identity | Result |
|---|---|---|---|
| DAT-01 | Fire Emblem - Awakening (USA), `.3ds` | CTR-P-AFEE, program ID 00040000000A0500, remaster 0; 2,147,483,648 bytes; MD5 89aeeb88dc7a4eb1f9277a3024d1913e; SHA-256 85fd5f5e904fa13fa7b5883ac589d28bf913d07f569fb109aeb6aa328928eaf4 | Not encrypted. Fully readable |
| DAT-02 | Rebalanced FE13 v4.21.zip | 1,359,429 bytes; SHA-256 9cd7b93f6e63d2b06d0a8487a4376cde753f98497b61b6b39d9d69316faf3a15; dated 2023-07-21 | US file layout. Replaces game files only; no program code is changed |
| DAT-03 | Fire Emblem - Awakening (USA) (DLC).cia | 122,322,368 bytes; SHA-256 c258231e23537f394ad829d0c6e9c91ca230e005b9a73b32f1911d9c678cb579; title 0004008C000A0500, 26 contents; owner's own old dump, supplied readable on 2026-12-24 | Fully readable. All 26 contents are unencrypted and match the checksums in the file. The first copy (SHA-256 8ebfc636…) was encrypted and is replaced |

## What was decoded, and how it was checked

| ID | Data | Check | Result |
|---|---|---|---|
| DAT-10 | Enemy placement, stats and levels, all 51 maps | Against the wiki's enemy tables | 2,328 of 2,414 rows match, after applying class stat caps. The rest are children, whose stats depend on the parents, and small differences on named units |
| DAT-11 | Enemy weapons per difficulty | Same tables | 2,226 match, 79 differ, mostly weapons or forge marks the wiki leaves out |
| DAT-12 | Character growths and bases | Against wiki character pages | Growths 336 of 336, bases 332 of 336. The game's own values are used for the four that differ |
| DAT-13 | Parent modifiers | Same | All match but Flavia's Skill (game 2, wiki 1) |
| DAT-14 | Renown rewards | Against Gamer Guides | 33 of 33 |
| DAT-15 | Map goals | Against wiki goals | All match once the two codes were identified: 131072 = rout, 262144 = defeat the commander |
| DAT-16 | Map event scripts, original and mod | Decoder run on every function | 1,328 and 1,323 functions, no faults |
| DAT-17 | Classes, skills, items, shops, merchant stock | Read with the same record layouts | Spot-checked while reading |
| DAT-18 | Support pairs and point thresholds | Values fit the known speeds | See `systems.md` SYS-20. The support log holds 1,830 conversations |
| DAT-19 | Boss skills on Lunatic | Against the wiki, eight bosses | Lunatic bosses keep the skills listed for Hard and add their own |
| DAT-1A | Treasure: drops, chests, villages and gifts | Against both walkthroughs in the stage files | 250 items, listed in `coverage.json`. Two units that carry drops but never appear in the mod are left out |
| DAT-1B | The 25 DLC maps: placements, stats, items, scripts, text | Titles and rewards against the wiki's DLC page | All 25 maps present. 2,731 script functions, no faults |

## Reading rules

- **DAT-20** Enemy items carry a tier for each difficulty. The enemy fights with the upgraded weapon but drops the plain base one. The wiki agrees.
- **DAT-21** Reinforcements come at the start of the player phase or the enemy phase. The original has 44 enemy-phase events, the mod 2.

## Not decoded

- What opens Paralogues 18 to 23. The chapter table marks them as a separate type, but the program code that uses the mark was not found.
- Random skirmish teams and random item pools: raw tables only.
- Lunatic+ skill rolls: random in play. The list of skills comes from the wiki (`difficulty.md`).
- What each visitable house gives, where the script doesn't show it. Written sources fill these in the stage files.
