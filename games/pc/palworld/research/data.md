# Game data

Install: Steam build 27405241. `DefaultGame.ini` inside the archive gives 1.1.1.106792, the newest version on 2026-12-31 (patches.md). This is the build the owner plays.

## Files

| File | Check |
|---|---|
| `Pal-Windows.pak`, 41,640,263,853 bytes, version 11, not encrypted, Oodle | index SHA-1 3c1610703d5d6632bd75814e268a05d701d8a49a; 190,513 files listed, equal to the count in its header |
| `palworld-1.1.1.usmap` | type mappings written by the owner's UE4SS 4.0.0 from this build, 2026-12-31 (at the title screen, mods loaded) |

Tools in `source-notes/tools/`: `pak-index.mjs`, `pak.mjs`, `ue5.mjs` (reader), `dump-tables.mjs`, `quests.mjs`, `mission-blocks.mjs`, `world-scan.mjs`, `settings.mjs`, `bosses.mjs`, `checks.mjs`, `coverage.mjs`, `spawns.mjs`. npm packages: ooz-wasm 2.0.0, sharp 0.35.6.
After a game update: rerun `pak-index.mjs`, get a new mapping file (set `Keybinds : 1` in UE4SS `mods.txt`, press Ctrl + Numpad 6 at the title screen, set it back), then rerun the rest.

The archive is read directly, so the values below are the unmodded game's.

## Decoded

496 of 498 data tables read to their last byte (202,381 rows). The two failures are a talk camera and a visual effect table.

| Table | Size | Check against an independent source |
|---|---|---|
| Towers and world positions | 8 tower objects | 8 of 8 within 2 map units of the wiki's coordinates (stages.md P9) |
| Alpha Pals | 90 | total and all seven level bands equal the published list (P25) |
| Expeditions | 18 | time, strength and element equal P29 on all 18 |
| Tower bosses | 8 Normal, 8 Hard | levels equal P9 on all 16 |
| Condensing | 4, 8, 12, 24 copies | total 48 equals the 1.0 patch notes |
| Tower time limit | 600 s | equals the 1.1 patch notes |
| Achievement links | 8 missions, 9 boss fights, 5 raid bosses | ids equal the Steam numbering in achievements.md. The Marcus recruitment mission carries no link (achievement 79) |
| Pal spawns | 8,253 placed spawners, 71 without a matching spawn row | Lamball levels 1 to 9 around the start; no wider check yet |
| Pals | 288 Paldeck entries | spot check only: Lamball and Anubis stats. Pocketpair counted 287 at 1.0 |
| Missions | 156, with 339 objectives, no errors | 31 published main missions all present |
| Items, recipes (1,436), technology (603), research (168), shops, drops, skills | decoded | not validated yet |

## Settled

| Claim | Fact |
|---|---|
| D1 | The Weakest Pal needs 3 Lamballs, not 5 |
| D2 | "Gathering the Key Spheres" opens with "Thou Shalt Not Harm Pals", right after "Zoe Rayne", and needs all 8 |
| D3 | Raid levels: Bellanoir 35, Libero 45, Moon Lord (Celestial Sigil) 50, Blazamut Ryu 55, Xenolord 65, Hartalis 70. All six Ultra or Master versions are 80 |
| D4 | Technology levels: Condenser 14, Breeding Farm and research lab 19, Expedition Station 22, Summoning Altar 33. The egg incubator (10) also needs Zoe beaten, the Breeding Farm needs Lily beaten |
| D5 | World Tree boss: Normal 80, Hard 100, Extreme 120. Panthalus: Normal 70, Extreme 80 (health multiplier 5,100). Extreme Panthalus opens after World Tree boss Hard; Extreme World Tree boss after Extreme Panthalus |
| D6 | Effigies placed: 155 Lifmunk, 30 each of 8 regional kinds, 4 each of 3 rare kinds: 407. The Lifmunk upgrade uses 100, the regional ones 20 each, the rare ones 4 each. All positions are known |
| D7 | 64 notes and 152 fast travel points placed. The achievement needs 40 notes |
| D8 | Echobones at map (124, -524), (355, -110), (-516, -549), (-262, 486) |
| D9 | Character and Pal level cap 80. Trust level 10 needs 200,000 points |
| D10 | Silver arena rank at 300 points, Master at 3,800; a win against a computer opponent is worth 50, a loss costs 50 |
| D11 | All 288 Paldeck entries have a source. 263 appear in ordinary spawns, with levels and positions (`source-notes/data/spawns.json`); the other 25 are in the table below |

Map coordinates: x = (worldY - 158000) / 459, y = (worldX + 123888) / 459.

**The guide uses the ordinary scale inside the World Tree too** (x = (worldY - 158000) / 459, y = (worldX + 123888) / 459): three web guides quote places that way, for example Shinespore Root at -1933, 1155. The wiki uses another scale: x = (worldY + 647298) / 1330, y = 776.5 + (worldX - 518250) / 1330. Fitted to palworld.wiki.gg positions for Moldron Cryst, Aegidron, Rotmist Root and Shinespore Root: all four match within 1 unit.

## Pals without ordinary spawns

| Pal | Source (level, map position) |
|---|---|
| Kingpaca Cryst | Alpha 46 (-385, 356); Kingpaca + Reindrix |
| Paladius, Necromus | Alphas 60, together (440, 679) |
| Frostallion | Alpha 60 (-357, 509) |
| Frostallion Noct | Alpha 65 (689, 648); Frostallion + Helzephyr |
| Neptilius | Sealed realm 60 (139, 651) |
| Jetragon | Alpha 70 (-553, -1332) |
| Moldron Cryst | Alpha 78 (World Tree -65, 817); Moldron + Reptyro Cryst |
| Celesdir Noct | Alpha 79 (World Tree -60, 778); Celesdir + Kitsun Noct |
| Aegidron | Alpha 79 (World Tree -59, 756) |
| Pengullet Lux | Pengullet + Sparkit; desert Fishing Pond pool, 16 to 26 |
| Penking Lux | Penking + Rayhound; Sakurajima treasure pond pool, 36 to 48 |
| Finsider Ignis | Finsider + Gobfin Ignis; Feybreak treasure pond pool, 36 to 48 |
| Ghangler Ignis | Ghangler + Sootseer; the same Feybreak pool |
| Xenovader | Caged in snow camps, 25 to 30; snow base raids; Xenolord raid |
| Xenogard | Snow base raids; Xenolord raid |
| Bellanoir, Bellanoir Libero, Blazamut Ryu, Xenolord, Hartalis | Raid egg: 90% normal, 10% Alpha |
| Dandilord | Catch the Rotmist Root boss, 78 (World Tree 26, 861). The fight has a 60-second capture phase, and palworld.wiki.gg lists it as caught there |
| Silvance | The same at Shinespore Root, 78 (World Tree -62, 692) |
| Panthalus | Mission catch |
| Astralym | Egg from The End of the World, again from Rebirth |

Moon Lord's raid gives no egg.

## Second-source check, 2026-12-31

- **Recipes:** 19 recipes compared with palworld.wiki.gg. 11 match; 8 differ (Mega, Giga and Hyper Sphere, Polymer, Circuit Board, Cement, Gunpowder, Nail). op.gg shows the game file's amounts for the three spheres, so the wiki is out of date there. The other five were not on any second page reached; the game file is used.
- **Technology levels:** all 11 that the wiki or op.gg shows match.
- **Prices:** the table's price is the selling price (Assault Rifle 57,600, Rocket Launcher 873,360 match).
- **Research:** 168 projects, and the count in all nine branches matches the wiki.
- **Training expedition:** strength 851,000 and the 5 x 621 manuals match games.gg.

## Open

- Shop stock and drop tables have no second-source check yet; do it before generating databases from them.
- The 71 unmatched spawners.
- Extra effigies beyond the upgrades: whether they have another use.
