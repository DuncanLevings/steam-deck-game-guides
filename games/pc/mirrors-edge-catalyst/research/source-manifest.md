# Source manifest

## Private library

- Location: `source-notes/` (git-ignored). Holds the data tools, decoded tables and web captures
- Backup/restore: not configured. The tools rebuild `source-notes/data/`

## Sources

All accessed 2026-12-24.

| ID | Source | Status |
|---|---|---|
| S001 | Steam store data, app 1233570 | Read |
| S002 | Valve Deck compatibility report, app 1233570 | Read |
| S003 | ProtonDB, https://www.protondb.com/app/1233570 | Newest reports read, plus all 19 Deck reports. 189 in total |
| S004 | PCGamingWiki, Mirror's Edge Catalyst | Read whole |
| S005 | EagleNova, 100% Achievement Guide, https://steamcommunity.com/sharedfiles/filedetails/?id=3071412316 | **Core.** Captured and read whole. Its maps are images and weren't captured |
| S006 | L2MZ, BeatLink guide, https://steamcommunity.com/sharedfiles/filedetails/?id=3742210376 | Guide and newest comments read |
| S007 | Roy, Steam Deck fix, https://steamcommunity.com/sharedfiles/filedetails/?id=3247915856 | Read |
| S008 | oomchiller, local server guide, https://steamcommunity.com/sharedfiles/filedetails/?id=3464761006 | Guide and newest comments read |
| S009 | Gameranx achievements guide, https://gameranx.com/features/id/58030/article/mirrors-edge-catalyst-full-achievements-trophies-guide/ | Skimmed. Opens with curl |
| S010 | The owner's install | See data.md |
| S011 | GamesRadar collectibles guide, https://www.gamesradar.com/mirrors-edge-catalyst-collectibles-guide/ | Captured. In-mission and city item directions |
| S012 | CagedGoose, achievement guide, https://steamcommunity.com/sharedfiles/filedetails/?id=2494001662 | Captured and read whole. Short; no routes |
| S013 | Samurai Gamers, 18 mission pages | Captured and read whole. Mission 17 has no text |
| S014 | NamuWiki, Catalyst mission, skill and enemy pages | Captured and read. Machine-translated. No mission routes |
| S015 | Mirror's Edge Wiki (Fandom), 205 pages | Captured. Enemy, upgrade and movement pages read. Its Focus Shield numbers are wrong |
| S016 | Maj0r P1st0l, loading fix, https://steamcommunity.com/sharedfiles/filedetails/?id=3800463553 | Captured and read |
| S017 | xpawelsky, loading fix file, https://github.com/xpawelsky/me-catalyst-offline-menu-fix | Description read. Not downloaded or tested |
| S018 | PC Gamer, Shacknews, GamingBolt, Gamepressure, Gameranx collectible pages | Captured and read. Used as cross-checks |
| S019 | 22 Dash videos listed in S005, by VGFAQ, PowerPyx and King of Soup | All 22 read as frames against the star times. Notes in source-notes/dash-routes.md |
| S020 | EA, Xbox One manual, PDF | Captured and read. Buttons, saving, Focus Shield |
| S021 | VGFAQ, PowerPyx, darealshinji and Mykon videos: missions, side missions, gridNodes, jobs, hubs, billboards, move chains | Read as frames 2 to 10 s apart, without sound. Notes in source-notes/video-notes/ |
| S022 | Steam Deck HQ, https://steamdeckhq.com/news/proton-experimental-update-fixes-mirrors-edge-catalyst/ | Read. Proton changelog of 10 June 2026 |
| S023 | DigGumPig, Deck bug report, https://steamcommunity.com/app/1675200/discussions/1/731406330847323019/ | Read. Fixed as of Proton 11.0-2 |

XboxAchievements and PlaystationTrophies also show a bot check. IGN and the EA forums refuse access, and PowerPyx has an expired certificate.

Blocked by a bot check in both curl and the browser, or in the browser alone: PSNProfiles guide 4489, TrueAchievements walkthrough, Nexus Mods. PowerPyx did not answer once. Steam guides limit curl quickly but open in the browser.

For the shared source registry, once this pack is allowed to edit it: the blocks above, and that Catalyst's install is readable.
