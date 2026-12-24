# Game data: Definitive Edition

Status 2026-12-23: quests, rewards, XP, item placement, achievements and blueprints decoded with `source-notes/tools/` and checked against written guides (see V1 to V6).

- Steam app 383150, build 1837542, English, `D:\SteamLibrary\steamapps\common\DIDE`
- The `.pak` files are zips holding plain-text scripts. English text is UTF-16
- Private copies: `source-notes/game-data/de` and `original-2011-*` (app 91310, build 513663, since uninstalled)

| File | SHA-256 |
|---|---|
| `*Data0.pak` | `edec00f9aca5c5c1a1b6c6bdb43c88d76d04fd689a3ed26dfbfff9a3e6d46fe6` |
| `*Data1.pak` | `dd135f2dd76d62f37d4f93e22c34c951435422ff8c0da162b505da11dcc04a59` |
| `*Data2.pak` | `81313377ff1759fac6d53a2ce69f0505ab355e89fda1136046b85cf342efd759` |
| `*DataEn.pak` | `a6c17ba946ea6eaf7335901a8ebd0ec508492eac04a98372e97951732669e8e8` |

## Found so far

- **D1 Level cap:** the level files of all four characters end at 60; Ryder White's end at 15
- **D2 Achievements:** Steam lists 57. The files hold 47 base achievements for PC plus 10 for the arena. "Swing them sticks" is switched off on PC
- **D3 Co-op:** eight need other players: Need A Hand, People Person, Originality, Together in the light, Going steady, Menage et Trois, and the arena's Wave and Smile and Morituri te salutant
- **D4 All four characters:** Right 4 Life needs Act 1 finished with each. Gladiator school needs arena play with several characters; read its full conditions
- **D5 One Punch Mode:** single-player only and gives no achievement or challenge progress (game text)
- **D6 Included DLC:** arena and Ryder White maps are in the install
- **D7 Skills:** Sam B's and Xian Mei's skill files match the original. The Logan and Purna differences read so far are unit conversions (centimetres to metres)
- **D8 Difficulty:** menu text for difficulty levels exists, but nothing yet shows the campaign uses it. Unresolved

## The missing-files claim (Nexus mod 40)

- **D9 Laboratory loot:** present. `act3b.loot` has the original's content apart from one changed line
- **D10 Roof loot** (corrected 2026-12-24): `act4a.loot` is missing, but act4a is only the final roof. The prison map act4b has its loot file. The effect in play is untested
- **D11 Vendor stock:** the stock lists are present, moved to `data/dlc/shops.scr` and `shopsdlc1.scr`. Whether the game loads them from there is unknown, so the mod's claim is neither confirmed nor ruled out

## Decoded tables

- **T1 Collectables:** 100 ID cards, 40 newspapers and 12 tapes. All 152 have a position in a map file (`placement.json`: map, coordinates, nearest named zones)
- **T2 Maps holding them:** the resort 39, city 22, jungle 17, laboratory 20, prison 20, plus interiors, sewers, market, hotel car park, police station and city hall. One newspaper is in the arena lobby
- **T3 Quests:** names, order (`after`), XP and item rewards (`quests.json`)
- **T4 XP needed:** level 10 at 28,330, level 25 at 204,437, level 50 at 3,008,316, level 60 at 8,577,742. The same for all four characters
- **T5 Quest XP:** the base XP of campaign quests adds up to 349,600. Whether it scales with level is unknown. Kills and challenges come on top
- **T6 Blueprints:** 52 defined. Sources in `blueprints.txt`
- **T7 Blueprints with no source found:** Ripper Mod, Sonic Pulse Grenade, Exploding Meat, Slash Mod. The other 48 are placed on a map or given by a quest
- **T8 Weapon level limits:** 18 generated weapons have `GenLevelMax(24)`. This supports mod 34's claim that some weapons stop at level 24
- **T9 Starting level limits:** the Katana starts at level 24, the Shotgun at 19 and the Magnum at 10 (`GenLevelMin`)
- **T10 Challenges:** 101, worth 55,000 XP in base rewards
- **T11 Shops:** vendor lists are split by act and named trader in `dlc/shops.scr`
- **T12 Enemy types:** `enemy_progress.scr` holds weights over 21 columns, with level caps up to 60. What picks the column isn't known yet
- Not decoded: full weapon tables, enemy health and damage by level, skill text

## Checks on the systems notes (2026-12-23)

- **C1 Skill reset:** the game has a paid reset with a confirmation dialog, and `ReskillCost` is 500. A Steam guide says there is no respec; the files outweigh it. Confirm the price and menu while playing
- **C2 Skills:** all four trees have 39 skills in both builds. The only Logan and Purna differences are centimetres to metres, so advice for the original applies
- **C3 New Game Plus:** the game's restart message confirms it: replaying a finished save resets campaign progress and keeps character development and inventory
- **C4 Locations:** There and back again lists 72 entries but 71 different zones, because the Moresby gas station is listed twice. The count needed is 72
- **C5 Banoi Herald 33:** it is in the laboratory area (`act3b`). Guides say its building is normally locked. The 120 needed leave room to miss it

## Cross-check with the guides (2026-12-23)

- **V1 Collectable positions:** the wiki's place for each of the 100 ID cards, 40 Heralds and 12 tapes falls on the same map as the decoded position. Files count from 0, so card file 061 is ID card 62. Card 49 is placed twice, in the sewers and in City Hall
- **V2 Herald 25** is in the arena lobby, not the Supermarket office some guides give
- **V3 Achievement conditions** are read from `achievements.xml` and `ach_dlc1.xml`:
  - First! accepts any blast on a Suicider. Catch! needs a grenade
  - Can't Touch This, Karma-Geddon and the firearm and modified weapon counters count zombies and Infected
  - Extreme Firefighting needs a target already on fire. Light My Fire needs 10 burning zombies
  - Busy, Busy, Busy skips repeatables
  - Savior counts 5 of 13 named rescues, among them Jose, Richard, Roger, Laurie, Steve, Ojibon, Matt and Sebastian's
- **V4 Locations:** all 71 zones are in the maps. The four reported missing earlier were a decoder gap
- **V5 Quests:** 92 side quests, all with a name in the data. Cold Stone has text but no quest. Heroes and Villains has a broken title, so the log may show a code name
- **V6 Arena wave scripts** (corrected 2026-12-24): they do match what players report. Arena C has Infected at 6, Suicider 7, Floater 8, Ram 11, Butcher 14. The guide's wave tables use the scripts. Orange drops: B from wave 10, C from 20, D from 25, never A; a chance, not a guarantee

## Blueprints

- **B1 Total 69:** 52 in `collectables.scr`, 17 in `collectables_patch.scr`
- **B2 The 15 "missing" ones:** they are in no map file, and a forum post says some are absent in this edition. The game's code (`gamedll_x64_rwdi.dll`) places all 15 at fixed positions. The positions checked fit the guides' descriptions
- **B3 Juggernaut Gauntlets** is in the market area by the canal, as W06 says, not in Mugambe's house (W10)
- **B4 Given automatically:** Ripper, Sonic Pulse Grenade, Exploding Meat and Bluntly Shocked have no spot. W09 lists three of them as starting mods in this edition. T7 is answered except for Slash, which nothing gives
- **B5 Meat Bait** comes from Drop by Drop. Phoenix has a second copy at the Moresby waterfront

## Route checks (2026-12-24)

- **R1 Skull recipes:** the five coloured skulls and their altars are in the quest files but not in the blueprint list, so they were missing from the checklist. Added to coverage as their own group. What each gives comes from W10
- **R2 Prerequisites:** `tools/route.py` checks 194 quest links against the phase order. It works between phases, not inside one
- **R3 Heroes and Villains** opens after the five hydrants
