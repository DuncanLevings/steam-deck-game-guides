# Source manifest

## Private library

- Location: source-notes/ (git-ignored). text/ holds captures, data/ holds decoded tables, tools/ holds the readers
- Backup/restore: not configured. Rebuild with `tools/survey.mjs`, `tools/stages.mjs`, `tools/links.mjs` from the owner's install, and `tools/recap.mjs` for Steam guides (one page every six seconds)
- S016 is captured but not reviewed. S020 and S021 are blocked duplicates of S007 to S009

## Sources

| ID | Source | Author | Read | Capture | Used for |
|---|---|---|---|---|---|
| S001 | [Half-Life 2 20th Anniversary page](https://www.half-life.com/en/halflife2/20th) | Valve | read by a helper 2026-12-24 | extraction | edition, episodes, commentary, controller, fixes |
| S002 | [Steam achievement data and Deck ratings, apps 220, 340, 380, 420](https://store.steampowered.com/app/220/) | Valve | 2026-12-24 | partial | achievement count, Deck rating |
| S003 | [ProtonDB, Half-Life 2, Deck reports](https://www.protondb.com/app/220?device=steamDeck) | player reports | read in full 2026-12-25 | extraction | device-compat.md |
| S004 | Installed game files, build 19307283 | Valve | decoded 2026-12-24 | data | data.md |
| S005 | [GameSpot Half-Life 2 walkthrough](https://www.gamespot.com/articles/half-life-2-walkthrough/1100-6113893) | GameSpot | 403 | blocked | not needed while S024 and S027 agree |
| S006 | [GameSpot Episode One walkthrough](https://www.gamespot.com/articles/half-life-2-episode-one-walkthrough/1100-6152502/) | GameSpot | 403 | blocked | not needed |
| S007 | [Game Revolution Half-Life 2 FAQ](https://www.gamerevolution.com/?p=41353) | reader FAQ | 403 | blocked | not needed |
| S008 | [Game Revolution Episode One FAQ](https://www.gamerevolution.com/?p=39322) | reader FAQ | 403 | blocked | not needed |
| S009 | [Game Revolution Episode Two FAQ](https://www.gamerevolution.com/?p=39324) | reader FAQ | 403 | blocked | not needed |
| S010 | [Gamepressure Episode One guide, with Lost Coast](https://www.gamepressure.com/halflife2episodeone/game-guide/z38c2f) | Gamepressure | 2026-12-24 | raw, 8 pages | stages-episodes.md, stages-hl2-b.md |
| S011 | [All achievements, Half-Life 2 + EP1, EP2](https://steamcommunity.com/sharedfiles/filedetails/?id=3072907236) | Steam guide | 2026-12-24 | raw | achievements.md |
| S012 | [Half-Life 2 All Achievements (Per Chapter)](https://steamcommunity.com/sharedfiles/filedetails/?id=3559098760) | Steam guide | 2026-12-25 | raw | achievements.md |
| S013 | [100% Achievement Guide: Half Life 2](https://steamcommunity.com/sharedfiles/filedetails/?id=2241627455) | Steam guide | 2026-12-24 | raw | achievements.md |
| S014 | [Lambda Locator, All Locations Detailed](https://steamcommunity.com/sharedfiles/filedetails/?id=2442786989) | Steam guide | 2026-12-25 | raw | stages-hl2-a.md, stages-hl2-b.md |
| S015 | [Lambda Locator](https://steamcommunity.com/sharedfiles/filedetails/?id=145616679) | Steam guide | 2026-12-24 | raw | stages-hl2-a.md, stages-hl2-b.md |
| S016 | [Ludo.guide Half-Life 2](https://www.ludo.guide/guide/half-life-2) | Ludo.guide | 2026-12-24 | raw, not reviewed | spare |
| S017 | [Get Some Grub console guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3555654670) | Steam guide | 2026-12-25 | raw | the 333 total only. Its method spawns grubs from the console, so it is not used |
| S018 | [Achievement Get Some Grub](https://steamcommunity.com/sharedfiles/filedetails/?id=3372740151) | Steam guide | 2026-12-25 | raw | stages-episodes.md |
| S019 | [Lambda Locator stuck at 44/45](https://steamcommunity.com/sharedfiles/filedetails/?id=3846266585) | Steam guide | 2026-12-25 | raw | where progress is kept, off-by-one numbering |
| S022 | [Ultimate Achievements Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2442675598) | Steam guide | 2026-12-25 | raw | achievements.md |
| S023 | [Gamepressure Episode Two guide](https://www.gamepressure.com/halflife2episodetwo/walkthrough/z7e1a) | Gamepressure | 2026-12-24 | raw, 19 pages | stages-episodes.md |
| S024 | [PortForward Half-Life 2 walkthrough](https://portforward.com/games/walkthroughs/Half-Life-2/Chapter-1-Point-Insertion.htm) | PortForward | 2026-12-24 | raw, no Dark Energy chapter | stages-hl2-a.md, stages-hl2-b.md |
| S027 | [StrategyWiki, Half-Life 2 and both episodes](https://strategywiki.org/wiki/Half-Life_2/Table_of_Contents) | wiki, CC BY-SA | 2026-12-25 | extraction, read in the built-in browser | all stage files, achievements.md |
| S028 | [Valve's Source SDK 2013](https://github.com/ValveSoftware/source-sdk-2013) | Valve | read online by a helper 2026-12-25, commit 20709ee | none | achievements.md, difficulty.md. May differ from the installed build |
| S029 (A1) | [Steam guide 423124097](https://steamcommunity.com/sharedfiles/filedetails/?id=423124097) | Steam guide | 2026-12-25 | extraction | achievements.md: offline mode, progress file |
| S030 (A2) | [Steam guide 3366422413](https://steamcommunity.com/sharedfiles/filedetails/?id=3366422413) | Steam guide | 2026-12-25 | extraction | achievements.md |
| S031 (A3, A4, A6) | Steam discussions for app 220: 6955341348098543003, 4629233756625965116, 597387988019771442 | players | 2026-12-25 | extraction | achievements.md: Gnome Alone, Citizen Escort, 29/45 |
| S032 (A5) | Combine OverWiki, Garden gnome | wiki | 2026-12-25 | extraction | achievements.md |

Blocked and not needed: Half-Life Fandom wiki (402), TrueAchievements, NME, GameSpot, Game Revolution (403).
