# Source manifest

## Private library

- Location: `source-notes/` (git-ignored): captures in `raw/`, reading notes in `reader-*.md`, decoded game data in `data/`, decoders in `tools/`.
- Backup: not configured. The game data can be rebuilt from the owner's install with the tools listed in data.md.
- Availability: present on the owner's PC, checked 2026-12-26.

Keep credentials and private links out of this file. A full capture isn't proof of full review.

## Primary evidence

- **Game data:** Steam build 6801717, both DLCs. Files, checksums and limits are in data.md. Not a numbered source.

## Sources

All accessed 2026-12-26. "raw" means the page's text is captured, "extraction" that only notes were kept, "partial" that part was read. The evidence locators are the source IDs beside each claim in `reader-stages.md` (S010 to S049), `reader-builds.md` (S100 to S149), `reader-items.md` (S050 to S099) and `reader-device.md` (S150 to S179).

| ID | Source | Address | Version or date | Capture | Reviewed | Not reviewed |
|---|---|---|---|---|---|---|
| S010 | Guide and Walkthrough (PC), skillet_gamer | https://gamefaqs.gamespot.com/pc/243491-remnant-from-the-ashes/faqs/78376?single=1 | v0.393, 2021-04-01 | raw (full single page) | modes, world stones, random worlds, character, Earth/Labyrinth/Rhom/Corsus/Yaesha walkthroughs, dungeons, encounters, boss index pages, Reisum dungeons/encounters/merchants | traits, weapons, armour, items, boss tactics, enemies |
| S011-S027 | Walkthrough, Game Progress Route, World Information, Ward 13, Labyrinth, Earth, Rhom, Corsus, Yaesha, Reisum, Ward Prime, Ward 17, Subject 2923, Adventure, Survival, Difficulty, Locations (S-numbers in that order), Fextralife wiki | https://remnantfromtheashes.wiki.fextralife.com/<Page> (line 1 of each file) | not stated | raw (article text; some long lines) | route and mode content | site navigation lists, lore |
| S028 | Patch Notes, Fextralife | .../Patch_Notes | through Aug 2020 and later | raw | difficulty, Adventure, Survival, Corsus passages | rest |
| S029 | New Game Plus, Fextralife | .../New_Game_Plus | not stated | raw | all | - |
| S030 | Random Events, Fextralife | .../Random_Events | not stated | raw (names only) | all | subpages |
| S031 | First Playthrough Possible on Apocalypse?, Steam forum | https://steamcommunity.com/app/617290/discussions/0/2514645967879043596/ | 2020-06 | not captured | first 11 comments | rest |
| S032 | I can change the difficulty??, Steam forum | https://steamcommunity.com/app/617290/discussions/0/1633040337755871518/ | 2019-09 | not captured | all | - |
| S033 | Compendium Of The Ashes, Steam guide | https://steamcommunity.com/sharedfiles/filedetails/?id=1846801369 | unknown | blocked (429, browser and WebFetch) | none | all |
| S034 | Procedural World Layout, Steam guide | https://steamcommunity.com/sharedfiles/filedetails/?id=3721710857 | unknown | blocked (same 429) | none | all |
| S035 | Remnant From the Ashes Game Guide, Gamepressure | https://www.gamepressure.com/remnant-from-the-ashes/game-guide/z4c84e | base game | not captured | index only | all |
| S050 | Global achievement percentages, Valve API | api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=617290 | 2026-12-26 | not saved | all 50 |
| S051 | Steam community achievements | steamcommunity.com/stats/617290/achievements | live | raw | 28 visible; 22 hidden not shown |
| S052 | SteamPeaks achievements | steampeaks.com/app/617290/remnant-from-the-ashes/achievements | live | not saved | names, percentages |
| S053 | GIGA trophy guide, M. T. Aronica | giga.de/tipp/alle-trophaeen-und-erfolge-freischalten-inkl.-dlcs-remnant-from-the-ashes/ | 2021-03-10 | raw | all |
| S054 | Gamepressure trophy guide | gamepressure.com/remnant-from-the-ashes/trophy-guide/z2c906 | base game | extraction | base 41; no DLC |
| S055 | HoldToReset achievement guide | holdtoreset.com/remnant-from-the-ashes-achievements-guide/ | base game | extraction | base 40 |
| S056 | Fextralife wiki: Rings, Amulets, Armor, Weapons tables, Whispers, Hardcore, Survival, Adventure, armour set pages | remnantfromtheashes.wiki.fextralife.com | edited 2026-09 | extraction | tables; set pages' opening section only |
| S057 | Fextralife: 50 trait pages | same site /<Trait> | 2026-09 | extraction | Source field only |
| S058 | Fextralife: weapon and mod pages | same site | 2026-09 | extraction | obtain sections, truncated |
| S059 | Fextralife: boss, NPC, event pages | same site | 2026-09 | extraction | filtered lines; Dreamer page empty at guessed name |
| S060 | Completionist's Checklist, Amythyst34 | docs.google.com/spreadsheets/d/1rmmwn-kaVS44qWgub7ubXqL26fAgM7TBIi-dNc7VGdI/htmlview | updated 2023-08-19 | raw | armour, weapons, mods, rings, amulets, traits, skins, emotes; consumables not read |
| S061 | Gematsu pre-order bonuses | gematsu.com/2019/04/remnant-from-the-ashes-pre-order-bonuses-announced | 2019-04 | extraction | bonus list |
| S062 | Steam discussion, achievements broken | steamcommunity.com/app/617290/discussions/0/2686880925157760697 | 2019-08 | not saved | partial |
| S101 | Steam news patch notes, Gunfire | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=617290 | to 250802 | raw (2020 items) | 250802, hotfixes, searched Corsus notes | most of Corsus notes |
| S102 | Fextralife Patch Notes | https://remnantfromtheashes.wiki.fextralife.com/Patch_Notes | edited 2026-09 | extraction (another reader holds S028) | first 14k chars | rest. Same origin as S101 |
| S103 | Remnant Build Templates, Cyono | https://steamcommunity.com/sharedfiles/filedetails/?id=2203284254 | 2020-09-18 to 2022-12 | raw | most templates | Support and Immortal Warmonger templates, Crit details |
| S104 | Vampire Melee Crit, azurajae | ...?id=2209199604 | 2020-10-21 | raw | all | - |
| S105 | Labyrinth boss melting, Neyreyan | ...?id=2208708401 | 2020-08-25 | raw | all text | video |
| S106 | Melt the world like a wizard, Hanatani | ...?id=2587066887 | 2022-07-15 | raw | all | - |
| S107 | Flammenwerfer, Omaclaro | ...?id=2223168900 | 2020-09-08 | raw | all | - |
| S108 | Doomsday Prepper, Violent Orange | ...?id=2142291916 | 2020-07-05 | raw | all | - |
| S109 | Unarmed melee, Neyreyan | ...?id=2090715761 | 2020-05-09 | raw | all | video |
| S110 | Apocalypse build, Belphegor | ...?id=2472972921 | 2021-05-01 | raw | text | images |
| S111 | Fextralife Builds + subpages 2, 5, 12, 15, 18, 19 | https://remnantfromtheashes.wiki.fextralife.com/Builds | edited 2026-09 | extraction | 6 subpages | other 13 |
| S112 | DreeMax FrostKnight videos | youtube i4fzalJKwEk, 18YoXCOoxC8 | 2020-08-27/28 | raw (descriptions) | descriptions | footage |
| S113 | IamSylxr Warlord video | youtube FhQmIDb2eek | 2020-09-22 | raw (description) | description | footage |
| S114 | Bolt Jamison DOT Lord | youtube Y63ZBsYuRiA | 2021-03-03 | raw (description) | description | footage |
| S115 | Bolt Jamison Shock | youtube nYCbhWn2QqY | 2021-09-20 | raw (description) | description | footage |
| S116 | Bolt Jamison Leto | youtube gE6DjsqTud0 | 2021-10-25 | raw (description) | description | footage |
| S117 | Rainiere888 Beetles | youtube 2Qf3TBUrh6k | 2020-10-02 | not captured | description | build at 02:33 |
| S118 | Steam discussions 2242175653317524484, 3112543466373484948, 3191360100900202825, 2785991898408627694, 3830914078557731897, 796715497279478161, 5673948479051276805, 2242174386375034776 | https://steamcommunity.com/app/617290/discussions/0/<id>/ | 2020-2026 | extraction | first comment page | later pages |
| S118b | Lify Devastator Apocalypse video | youtube shd7zfVi5xk | 2020-08-22 | not captured | description | footage, captions |
| S119 | Fextralife Rings | .../Rings | edited 2026-09 | extraction | all | - |
| S120 | Fextralife Amulets | .../Amulets | edited 2026-09 | extraction | all | - |
| S121 | Fextralife Armor | .../Armor | edited 2026-09 | extraction | all sets | piece pages |
| S122 | Fextralife item pages (Pride of the Iskal, Frostborne, Seeker, Cold Spear, Machine Pistol and others) | .../<Item+Name> | current | extraction | DLC line only | rest |
| S123 | End game builds, Belphegor | ...?id=2168054752 | 2020-07-22 | not captured | text | images |
| S124 | Local decoded game data (gear.txt, gear.json) | pack source-notes/data | build 6801717 | local | item spawn links | - |
| S150 | Deck compatibility report, Valve | https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=617290 | 2026-12-26 | extraction | all | - |
| S151 | ProtonDB, all reports | https://www.protondb.com/app/617290 (summary: /api/v1/reports/summaries/617290.json) | 2026-12-26 | partial | first ~20 of 159 | rest |
| S152 | ProtonDB, Deck filter | https://www.protondb.com/app/617290?device=steamDeck | 2026-12-26 | extraction | 6 reports | - |
| S153 | PCGamingWiki | https://www.pcgamingwiki.com/wiki/Remnant:_From_the_Ashes | edited 2026-09-29 | partial | general, data, video, input, network | table icons not in text |
| S154 | Steam thread on no pause | https://steamcommunity.com/app/617290/discussions/0/1636416951449734874 | 2019-08 | partial | pages 1 and 10 | pages 2-9 |
| S155 | Gamepressure Xbox controls | https://www.gamepressure.com/remnant-from-the-ashes/controls-xbox-one-and-xbox-series-x/z0c8ad | 2021-03-10 | extraction | table | - |
| S156 | Fextralife Controls | https://remnantfromtheashes.wiki.fextralife.com/Controls | 2026-09-22 | extraction | Xbox table | PS4, PC |
| S157 | Steam thread, when it saves (2 replies) | https://steamcommunity.com/app/617290/discussions/0/3826410862745597036/ | 2023-03-28 | extraction | all | - |
| S158 | Forum search summary on saving | steamcommunity / GameFAQs threads via WebSearch | various | partial (summary only) | summary | threads |
| S159 | Steam corruption threads, via search summary | e.g. https://steamcommunity.com/app/617290/discussions/0/1636416951455276815/ | 2019+ | partial (summary only) | summary | threads |
| S160 | Steam thread "FIX YOUR SAVEs" | https://steamcommunity.com/app/617290/discussions/0/3426697105751775033 | 2022-08-23 | partial | first ~8 comments | rest |
| S161 | Remnant Save Manager README, Razzmatazzz | https://github.com/Razzmatazzz/RemnantSaveManager | 2026-12-26 | extraction | README | wiki |
| S162 | Remnant From Hell mod page, ETS Crew / AuriCrystal | https://www.nexusmods.com/remnantfromtheashes/mods/36 | 1.2.4.2 | extraction | description, FAQ | posts (empty), bugs, logs |
| S163 | Same, Files tab | ...mods/36?tab=files | Bug Fixes 1.0.3 | extraction | all file descriptions | file contents (not downloaded) |
| S164 | From Hell release & patch notes, Hell Mod team | https://docs.google.com/document/d/1P5c3rZ2vUjFhYqgQGyclbG7FFng34j3W60PB7TylSaQ | to 1.2.4.2 (2024-09-15) | extraction | FAQ, Vanilla Bug Fixes section, patch tail | item/balance sections |

## Shared origins

- S028, S101 and S102 all carry the developer's patch notes: one source.
- S162, S163 and S164 come from the same mod team: one source.
- S011 to S030, S056 to S059, S102, S111 and S119 to S122 are one wiki: one source against S010.

## Blocked

- S033 and S034 (Steam guides): HTTP 429 in the browser and WebFetch. Paste files are ready in `source-notes/raw/`. Neither is required: they would cross-check the roll rules.
- Exophase, SteamHunters, TrueAchievements and Gamepur: HTTP 403. Not needed; the Steam list and three achievement guides cover them.
- Reddit: refused by the search tool, so not used.

## Added at Stage 4

Pages read by two readers on 2026-12-26 and not saved. Full tables with URLs, dates and unread parts: end of `source-notes/reader-dlc.md` and `source-notes/reader-traits.md`.

| ID | Source | Used for |
|---|---|---|
| S180 to S193, S197 to S217 | Fextralife pages on Corsus, Ward Prime, Reisum and Survival (same wiki as S011 to S030) | Phases 08, 09, 14 to 19, 23, 31 to 33, 37 to 41 |
| S194, S195, S196 | Three guides to the Ward Prime recordings (S196: search summary only) | Phases 15 and 18 |
| S204 | Gamepur, Brudvaak and Vargr | Phases 16 and 37 |
| S218, S219 | Survival tips, TheGamer and Shacknews | Phase 23, Survival topic |
| S220 to S232 | Trait and early-gear threads, Fextralife Traits, Bandit Set and Frostborne | Traits topic, builds |
| S233 | Nexus pages of the seven agreed mods (57, 136, 195, 200, 204, 235, 239), description, files and comments | mods.md, phase 00 |
| S234 to S241 | Fextralife: Dreamer, Nightmare, Root Mother, Ixillis, Mar'Gosh, Brain Bug, Canker, Trophy guide | Phases 03, 12, 22, 32, 43 |
| S242 | Gamepressure bosses, trophy guide | Phases 12, 22, 43 |
| S243 | Games-Guides, Untouchable | Phase 43 |
| Files, final pass | Boss quest classes, church quest, siege dialogue, merchant map, queen dialogue, creation menu | to-confirm.md, Resolved |
