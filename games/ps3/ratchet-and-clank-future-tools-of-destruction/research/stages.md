# Stages — Ratchet & Clank Future: Tools of Destruction (PS3, USA BCUS98127 v02.00)

**Status: Stage 2, 2026-12-24.** Built from the decoded disc (`data.md`, primary wherever it holds the fact) and S001 (HellViper69 FAQ v6.0, read in full), cross-checked with RG01–RG07 and W01–W17. **Two-walkthrough check done 2026-12-24:** S002 (PieingDutchman v1.02, PAL build, read in full) was compared planet by planet (§G); S003 (skill point FAQ) and S004 (weapon FAQ) were checked against §C–§E. Every stage now rests on validated game data plus two walkthroughs; the level order, missions, collectible counts, vendor stock and pools come from data, and S001/S002 supply how each mission plays. §F lists every conflict and how it was settled.

**No enemy levels exist.** Enemies have per-level stat columns (`bot.csv`, D§7): their HP and damage rise planet by planet, and again in Challenge Mode (CM, ALL-CAPS columns). There is no difficulty menu; a hidden rating moves with play speed (`difficulty.md`).

**Tags.**

| Tag | Source |
|---|---|
| `D§n` | D01 disc data, `data.md` section n |
| `Lua <level>/<file>` | D01 level script, `source-notes/data/gc/levels/<level>/scripts/<file>` (private) |
| `S001 Lnnnn` | S001 FAQ, `source-notes/raw/S001-gamerevolution-faq-p01.md`, line |
| `RG01`…`RG07`, `W01`…`W17` | Ratchet Galaxy and Fandom captures in `source-notes/raw/` (line given where it matters) |

## A. Story order

The game's level order is `difficulty.csv` (D§3), which matches the galactic-map script and S001's contents (S001 L217-255). The three space-combat levels are placed by S001's order: Voron after Fastoon, Rakar after Ardolis, Verdigris after Viceron (S001 L1477, L2025, L2843). Planet names are S001's (the data holds area names; the map names live in the EBOOT, D§3).

| # | Level (data) | Planet / place | Missions (story; *optional*) | Boss | Gets you |
|---|---|---|---|---|---|
| 1 | METROPOLIS | Kerwan | Go to the Defense Center; Escape on the Mag Rail (S001 L839-937) | – (hovership chase) | Combuster, Fusion Grenade (start) |
| 2 | COBALIA | Cobalia | Search Cobalia; Explore Cobalia; Defeat the Leviathan; Explore the Spaceport; Restore the Gelatonium Pumps; *Hunt for Leviathan Souls*; Hitch a Ride with the Smuggler (S001 L945-1137; `add_mission` list) | Basilisk Leviathan | Gelanator (Smuggler), first Leviathan Soul |
| 3 | STRATUS_CITY | Kortog | Escape Tachyon's Forces; Swing through the Docks; Fly to the Hall of Knowledge; *Explore Stratus City*; Explore the Hall of Knowledge (S001 L1145-1327) | – | Shock Ravager, Robo-Wings |
| 4 | FASTOON | Fastoon | Explore the Lombax City; Search the Mine (Clank); Find the Lombax Ship Parts (6); Repair the Lombax Ship (S001 L1335-1473) | – | the Aphelion |
| 5 | SPACE_COMBAT_I | Voron Asteroid Belt | Battle the Space Pirates (S001 L1481-1501) | Puffy Pants Wallace (S002 L1802-1816; data class Asteroid Crusher, 75/175/450 HP) | – |
| 6 | IMPERIAL_FIGHT_FEST | Mukow | Explore the Festival (6 Tachyon statues); Trail of Turning Terror; Find Qwark (3 rounds + Crushto); *Win the Coliseum Battles* (S001 L1509-1711) | Crushto | Charge Boots, Heli-Pods |
| 7 | APOGEE_SPACE_STATION | Nundac Asteroid Ring | Make a Trade with the Smuggler (3 souls → launch code); *Sell Your Souls*; Navigate the Gravity Cube; Get to the Space Station; Search the Station (S001 L1719-1883) | – | Geo-Laser (RG06), launch code |
| 8 | PIRATE_BASE | Ardolis | Infiltrate the Pirate Hideout; Find the Treasure Room; Catch up to Talwyn (S001 L1891-2021) | pirate robot (S001 L2001-2005) | Armor Magnetizer (S001 L1927-1931) |
| 9 | SPACE_COMBAT_II | Rakar Star Cluster | Evade the Pirate Fleet (S001 L2029-2069) | Iron Crotch Caruso | – |
| 10 | RYKAN_V | Rykan V | Breach the Security Barrier; Defeat the Imperial Forces; Destroy the Artillery Turrets; Buy a Gyro-cycle (5,000 bolts, required); Explore the Spaceport; Travel the Lava Tube Network (S001 L2077-2213) | artillery turrets | Gyro-cycle; RYNO quest opens (`RYNO_AVAILABLE` set, Lua rykan v/b1_magcycle_vendor_dialog.lua L24) |
| 11 | SARGASSO | Sargasso | Trade Souls for the Decryptor (3 souls); *Soul Searching*; Explore Sargasso; Search from the Sky; Investigate the Kerchu Outpost; Return to the Fight Festival (S001 L2221-2391) | – | Decryptor, Alpha Disruptor (S001 L2331) |
| 6b | IMPERIAL_FIGHT_FEST (revisit) | Mukow | Return to the Aphelion; Fight for Cash Prizes (Magnetum cup; Introducing Zorthan is required) (S001 L2397-2493) | Zorthan | Holo-Pirate Disguise; IRIS coordinates on leaving the arena (S001 L2493) |
| 12 | IRIS | Kreeli Comet | Infiltrate the Pirate Camp; The Battle for the IRIS; Repair the IRIS (Clank) (S001 L2501-2693) | pirate robots | coordinates to Viceron |
| 13 | ZORDOOM_PRISON | Viceron | Grind the Rails to the Prison; Jailbreak; Escape from Zordoom (S001 L2701-2839) | – | – |
| 14 | SPACE_COMBAT_III | Verdigris Black Hole | Escape from Slag's Clutches (S001 L2847-2877) | Greasepalms McGee | – |
| 15 | KERCHU_CITY | Jasindu | Search the Gel Factory; Follow the Road to Kerchu City; Fight Your Way into the City; Survive the Kerchu Onslaught; Defeat the Kerchu Guardian (S001 L2885-3057) | Kerchu Guardian | Box Basher 2000 (S001 L2945) |
| 16 | SLAGS_FLEET | Ublik Passage | Infiltrate Slag's Fleet; Defeat Captain Slag (S001 L3065-3201) | Captain Slag | Treasure Mapper (S001 L3199) |
| 17 | CRAGMITE_RUINS | Reepor | Search the Cragmite Homeworld; Secure the Area; Deactivate the Forcefields; Infiltrate the Cragmite Base; Search for Ratchet (Clank); Escape from Cragmite Caves (S001 L3209-3349) | – | coordinates to Igliak |
| 18 | MERIDIAN_CITY | Igliak | Save Meridian City; Rescue Qwark (Gyro-cycle); Rescue Qwark part 2 (Robo-Wings); Return to the Aphelion (S001 L3357-3465) | – | – |
| 19 | FASTOON_II | Fastoon (return) | Return to Fastoon; Destroy the Magna-Cannons (5); Cover Talwyn; Enter the Court of Azimuth; Find Tachyon (S001 L3473-3603) | Tachyon (two stages) | end: warp back before Tachyon, or start CM (S001 L3607-3617) |

Clank-only sections: Fastoon mine, IRIS supercomputer, Cragmite caves (S001 L1357, L2623, L3279). The optional missions above are the ones the scripts flag optional (`add_mission(..., true)` in each level's scripts). Two "buy a ship upgrade" missions (Pirate Base, Zordoom) are commented out in the scripts and do not occur.

## B. Per-level collectibles, stock and pools

Gold bolts and holo-plans are counted from `mobys.json` (gold bolt class 0x5C1, holo-plan 0x5FE, D§9); S001's per-planet counts (S001 L4673-5257, L5289-5513) agree on every level (total 32 and 13). Skill points are per S001/RG01/W07, which agree on all 60 (§D). New vendor stock = `vendor.csv`/`armor.csv` unlock level (D§4, D§6). Pools are `level.csv` story / CM values (D§7): XP and bolts handed out over the level's placed enemies (crates, chests, souls, arena prizes and bosses with absolute rewards are extra), Raritanium likewise.

| # | Planet | Gold bolts | Holo-plan | Skill points | New stock | Story pools XP / bolts / Rar | CM pools XP / bolts / Rar |
|---|---|---|---|---|---|---|---|
| 1 | Kerwan | 0 | – | 0 | – | 2,000 / 15,000 / 0 | 12,963 / 500,000 / 0 |
| 2 | Cobalia | 1 (spaceport, upper gel plant ledge) | – | 3 | Plasma Beasts, Tornado Launcher, Groovitron, Leech Bomb, Blackstar Armor | 3,000 / 18,750 / 938 | 21,196 / 590,000 / 29,500 |
| 3 | Kortog | 2 (Hall of Knowledge jellyfish room needs Gelanator; city loop needs Robo-Wings) | 1 (diamond area, south of the loop) | 4 | Predator Launcher, Confuzzler Gas | 3,000 / 23,438 / 2,344 | 23,500 / 696,200 / 87,025 |
| 4 | Fastoon | 0 | – | 0 | – | 1,500 / 14,063 / 1,406 | 13,028 / 821,516 / 82,152 |
| 5 | Voron | 1 (5 bonus targets) | – | 3 | – | 0 XP / 10,000 / 500 | 0 / 200,000 / 10,000 |
| 6 | Mukow | 4 (after ferris wheel; Challenger path walkway; Decryptor wall-jump, needs Decryptor; Geo-Laser wall, needs Geo-Laser) | 1 (by the ferris wheel) | 3 | Shard Reaper | 4,000 / 28,125 / 1,406 | 28,888 / 969,389 / 48,469 |
| 7 | Nundac | 1 (Beta, double Swingshot) | 1 (Delta, past device vendor) | 3 | – | 7,500 / 33,750 / 2,531 | 32,029 / 1,143,879 / 57,194 |
| 8 | Ardolis | 3 (start, Heli-Pods + Swingshot; two behind pirate door guardians, need Holo-Pirate Disguise) | 1 (pirate bar, Heli-Pod gate) | 3 | Buzz Blades, Nano-Swarmers | 6,000 / 40,500 / 2,025 | 35,511 / 1,349,777 / 67,489 |
| 9 | Rakar | 1 (5 bonus targets) | – | 3 | – | 0 / 20,000 / 1,500 | 0 / 400,000 / 30,000 |
| 10 | Rykan V | 2 (town rooftops; island after the Gyro-cycle) | 1 (rooftops, Heli-Pod barrier) | 3 | Mr. Zurkon, Helios Armor | 6,000 / 48,600 / 2,430 | 39,371 / 1,592,737 / 79,637 |
| 11 | Sargasso | 4 (Troglosaur cave; last drilling platform; on a Troglosaur's back; by the silos after the gel factory) | 1 (north island, building by a Troglosaur) | 3 | – | 16,000 / 58,320 / 7,290 | 87,303 / 1,879,430 / 140,957 |
| 12 | Kreeli Comet | 1 (icy area off the ship, door guardian) | 1 (same icy area, Swingshot) | 3 | Pyro Blaster | 12,000 / 69,984 / 3,499 | 48,397 / 2,217,727 / 110,886 |
| 13 | Viceron | 2 (tentacle-room walkway, Decryptor; Heli-Pod fan course from the start) | 1 (after the prison, right-hand ledge) | 2 | Negotiator, Visi-copter | 12,000 / 83,981 / 4,199 | 53,659 / 2,616,918 / 196,269 |
| 14 | Verdigris | 1 (5 bonus targets) | – | 3 | – | 0 / 40,000 / 5,000 | 0 / 800,000 / 100,000 |
| 15 | Jasindu | 2 (gel factory alcove, Gelanator + Charge Boots; roof of the treaded vehicle) | 1 (ledge before the big field) | 2 | Razor Claws, Mega Leech Bomb, Transmorpher | 14,000 / 92,379 / 4,619 | 59,493 / 3,087,963 / 154,398 |
| 16 | Ublik Passage | 2 (Gravity Ramp loop to a barge; Gyro-cycle tube before Slag) | 1 (Gravity Ramp loop crates) | 1 | Mag-Net Launcher | 18,000 / 101,617 / 5,081 | 65,961 / 3,643,796 / 182,190 |
| 17 | Reepor | 2 (both need Clank's glide: available after rejoining him at the end of the level, S001 L5169-5177, W08 L148-152; S002 L4558-4573 lists the first inside the caves, §F) | 1 (platform left of the right cannon building) | 1 | Terraflux Armor | 21,000 / 111,778 / 5,589 | 73,132 / 4,299,680 / 859,936 |
| 18 | Igliak | 2 (small domes below the walkways) | 1 (glass dome walkway) | 3 | Death Springs | 13,500 / 122,956 / 6,148 | 40,541 / 5,073,622 / 253,681 |
| 19 | Fastoon return | 1 (Court of Azimuth, under the rotated bridge) | 1 (Court of Azimuth, right wall) | 1 | – | 27,000 / 135,252 / 6,763 | 89,898 / 5,986,874 / 1,197,375 |
| | **Total** | **32** | **13** | **44 + 16 general = 60** | | **166,500 / 1,068,493 / 63,268** | **724,870 / 37,869,508 / 3,687,158** |

Treasure chests pay 20× a crate (10× on Nundac) (D§7). Spawned enemies (from pods, dropships and waves) are paid per enemy, outside the pool: the per-enemy weight is pool ÷ 1,000 on most levels, pool ÷ 500 on **Reepor and the Fastoon return** (twice the usual), and pool ÷ 5,000 on **Mukow and Kreeli Comet** (a fifth) — the same pattern in the XP, bolt and Raritanium rows and in both modes (`level.csv` SpawnedBoltWeight/SpawnedXPWeight/SpawnedMineralWeight, checked row by row). This marks Reepor and the Fastoon return as the designed farming levels (`rates.md`).

## C. Arena (Imperial Fight Festival, Mukow)

The game shows 18 challenges in two cups (W06 L13-183): Rogar (8, first visit) and Magnetum (10, from the revisit). `arena.csv` has 22 rows under designer names; 18 match W06 one-to-one by first-win bolts, time limit and weapon rule, and 4 rows (Challenge 13, Smashing Good Time, Take To The Skies, Bombbot-ocalypse) match nothing W06 or S001 list and are treated as unused.

| Cup | Challenge (in game) | arena.csv row | First win | Repeat prizes (W06: 2nd / 3rd and later) | Rule |
|---|---|---|---|---|---|
| Rogar | Noobius Maximus | Rookie Korner | none (story fight; W06, S002 L2176) | 1,000 / 300 | 3 rounds |
| Rogar | Introducing Crushto | Introducing Crushto | Heli-Pods only (story fight; W06, S002 L2184-2185) | 5,000 / 1,650 | boss |
| Rogar | Deadlines are Brutal | Time Is Not On Your Side | 4,000 | 1,300 / 400 | 5 rounds in 2:00 |
| Rogar | Flaming Cragmite | Breath of Death | 6,000 | 2,000 / 600 | 5 rounds, flame statues |
| Rogar | The Lightning Round | Whip It Good | 8,000 | 2,650 / 800 | Shock Ravager only |
| Rogar | Smack Down at the Disco | Crash The Party | 5,000 | 1,650 / 500 | wrench only |
| Rogar | Return of Crushto | Return of Crushto | 10,000 | 3,300 / 1,000 | boss in 1:00 |
| Rogar | Get Your Dang Hands Off! | Get Your Dang Hands Off | 9,000 | 2,950 / 900 | no hits |
| Magnetum | Well Done, Mustachio! | Well Done Mustacio | none (story fight; W06, S002 L3454) | 1,650 / 500 | 5 rounds in 5:00 |
| Magnetum | Introducing Zorthan | Zaptor In Da House | Holo-Pirate Disguise only (story fight; W06, S002 L3463) | 6,000 / 2,000 | boss |
| Magnetum | Variety is the Spice of Death | Slaying the Slots | 6,000 | 2,000 / 600 | random weapon |
| Magnetum | They Were On Sale | And The Bots Keep on Coming | 7,000 | 2,300 / 700 | 100 bomb bots |
| Magnetum | Untouchable | Untouchable | 10,000 | 3,300 / 1,000 | no hits |
| Magnetum | Tag Team | It Takes Two | 11,000 | 3,600 / 1,100 | two bosses |
| Magnetum | Light a Match, Mustachio! | Noxious Another Arena Challenge | 12,000 | 3,950 / 1,200 | poison gas |
| Magnetum | Heavy Hitters | Heavy Weapons | 5,000 | 1,650 / 500 | Alpha Disruptor only, infinite ammo |
| Magnetum | Zorthan's Revenge | Zaptors Revenge | 13,000 | 4,300 / 1,300 | boss in 2:00 (S001 L2481) |
| Magnetum | Everyone Wants a Piece of Mustachio | The Ultimate Showdown | 15,000 | 4,950 / 1,500 | 5 rounds + tag team |

**Story fights.** W06 and S002 agree that the four story fights (Noobius Maximus, Introducing Crushto, Well Done Mustachio!, Introducing Zorthan) pay no bolts on the first win: the item is the prize, and the `arena.csv` bolt value is what the next tier pays (the full value for the two boss fights, a third of it for the other two). This corrects the earlier reading of the table. First-win bolt total of the other 14: **121,000** (Rogar 42,000, Magnetum 79,000); a second win of Introducing Crushto and Introducing Zorthan adds 5,000 + 6,000. In CM arena prizes are ×100 (W04 L103, S002 L4968-4969) and S002 adds that the bolt multiplier does not apply to them (S002 L4969); the arena loads the IRIS enemy stats in story and the CM IRIS stats in CM (Lua imperial fight fest/arena_2.lua L66-73). Arena enemies give a fifth of the normal spawned reward (§B).

## D. Skill points (60, 750 points)

S001 (L3637-4641), RG01 and W07's table list the **same 60** skill points: 44 tied to a place plus 16 general, 750 points in all (44 × 10 + 310). Every one of the 60 has its in-game description in the text bank (checked by `source-notes/tools/coverage_gen.cjs`). W07's lead sentence says "55", but its own table has 60 rows summing to 750, and the top cheat needs exactly 750 (S001 L5589, W16 L80-82): **60 is settled.** 21 are awarded by level scripts (D§8), the rest by the EBOOT.

**S003 check (2026-12-24).** S003 (L100-522) lists the same 60 names under the same planets (44 + 16), 750 points. Its point values match S001 and S002 (L4999-5180) on all 16 general points: Promoted to Inspector 10, Global Thermonuclear War 20, Even Better the Second Time 40. W07 is the only source that swaps those three, so `coverage.json` now uses the S001/S002/S003 values (§F). Wording differences only, no condition differs: Collector's Addition is "10 cargo containers" in S003 and the text bank, "Raritanium prisms" in S002 (the same triangular targets); Minesweeper needs "10-15 mines" in every source and none knows the exact count (shoot every mine); S003 writes "Giant Hunter: all 4" but then describes six (§F). S003's extras list (L537-549) leaves out Tools of Production and is otherwise the S001/W16 thresholds.

Per planet: Cobalia 3, Kortog 4, Voron 3, Mukow 3, Nundac 3, Ardolis 3, Rakar 3, Rykan V 3, Sargasso 3, Kreeli Comet 3, Viceron 2, Verdigris 3, Jasindu 2, Ublik Passage 1, Reepor 1, Igliak 3, Fastoon return 1. Names and conditions: `coverage.json` group "Skill Points".

Ten more skill-point-style descriptions exist in the text bank but in no source list (map completion; Shock Ravager on the Zordoom elevator — the script block is commented out, D§8; Nano-Swarmers on Enforcers; Gravity Ramp kills before Slag's ship; 2 pirates per turret in Slag's Fleet; tornado + Shock Ravager on 2 enemy types; 10 Cragmites as penguins; Mr. Zurkon while Clank is away; no damage on the Kerchu grind rail; leave a planet without devices). Three sources that list the in-game menu agree on 60, so these are treated as cut. If the in-game Skill Points menu shows more than 60 slots, `to-confirm.md` T-SP.

## E. Smuggler, souls and the RYNO

- **Leviathan Souls** (W11; placements confirmed from `mobys.json` in Stage 5, D§9): 27 per playthrough (3 Cobalia Basilisks, 8 Nundac Basilisks, 16 Sargasso Grunthors; 6 traded, **21 sold**); they do not respawn (S001 L4169-4171). Required trades: 3 at Nundac (launch code) and 3 at Sargasso (Decryptor) (Lua sargasso/smuggler.lua `hero_add_object(..., -3)`); W11 says 7 are consumed, which the scripts don't show (6 found). Sale price per soul: Cobalia 2,000, Nundac 4,000, Sargasso 8,000; CM ×100 = 200,000 / 400,000 / 800,000 (Lua cobalia/tradeport.lua L159-169, apogee/asteroid.lua L186-196, sargasso/smuggler.lua L87-91). A sale sells every soul you hold. Wait until Sargasso to sell (S001 L1129-1137).
- **RYNO IV:** the Smuggler builds it free at 13 holo-plans (`hero_get_blueprints >= 13`) once `RYNO_AVAILABLE` is set on Rykan V; the build dialogue exists at the Smuggler on Cobalia, Nundac, Rykan V and Sargasso (the flag lines in the other three scripts are commented out; Lua as listed). The last plan is in the final level, so the RYNO comes at the very end of the story, via a trip back to a Smuggler before Tachyon (S001 L3559-3567, L5503-5513). **Go to the Sargasso Smuggler**: S002 (L4851-4852) and S004 (L1175-1176, L1215-1218) both send the player there, and S004 says he stays on Sargasso until the end; in CM the Rykan V Smuggler also builds it (S004 L1217-1218). Holo-plan crates broken without picking up the plan respawn with it (S004 L1204-1205).
- **What CM takes away** (S002 L4889-4908): Heli-Pods, Gelanator, Holo-Pirate Disguise, Geo-Laser, Decryptor and Gyro-cycle are lost and come back through the story again; O2 Mask, Treasure Mapper, Box Basher 2000 and Armor Magnetizer stay (W04 L106 adds Charge Boots). Leviathan Souls do not carry over (S004 L1220-1222).
- **Golden Groovitron:** sold by the Cobalia device vendor for **2,000,000 Raritanium**, offered only in CM (`is_in_replay()` and not owned; Lua cobalia/tradeport.lua L372-440, L772-795; W01 agrees).
- **Gyro-cycle:** 5,000 bolts on Rykan V, required (S001 L2111-2119).

## F. Conflicts and how they were settled

| Topic | Sources | Settled |
|---|---|---|
| Skill point count | W07 prose 55; W07 table, RG01, S001 60; cheats top at 750 | **60** (§D) |
| Skill point values | W07: Promoted to Inspector 20, Global Thermonuclear War 40, Even Better the Second Time 10; S001, S002 L5148-5168, S003 L511-517: 10, 20, 40 | **S001/S002/S003 values** (three sources against one); coverage regenerated 2026-12-24. Both sets sum to 750 and only the total gates cheats |
| Giant Hunter Basilisks on Cobalia | RG01 4; S003 L113-116 "all 4" but describes 3 + 3; W07 3 (1 story + 2 wilderness); S001 "2 (I think)" in the wilderness; S002 L1021-1027, L1061-1063: 2 in the donut cave by the docks, point awarded after the second | **2 in the wilderness cave + the story one** (S002 + W07, S001 consistent); kill every Basilisk on Cobalia either way |
| Arena first-win prizes of the story fights | `arena.csv` gives Rookie Korner 3,000, Crushto 5,000, Well Done 5,000, Zorthan 6,000; W06 and S002 show none on the first win | **No bolts on the first win** (two sources); the table value is the repeat tier (§C) |
| Reepor gold bolt 1 timing | S001 L5169-5177 and W08 L148-150: after rejoining Clank (glide down to a Heli-Pod platform); S002 L4558-4563 describes it during the Ratchet-only caves | Route takes both after the reunion, which works under either reading |
| Cheat thresholds | S001, W16, S003: 25 … 600, 750; S002 L5202-5313 (PAL build): 50, 75, 100, 125, 150, 200 … 500, 650, 750 | S001/W16/S003 (USA build, three sources); S002 differs on the low and 600 tiers |
| Leviathan Soul total | W11 27; S002 L5109 "20" and soul-sale totals that match no count (S002 L3166-3172, L4964-4966) | W11 27 stands, confirmed by data: Nundac 8 and Sargasso 16 placed (D§9), Cobalia 3 scripted; S001's "8 or 9" on Nundac is 8. 21 souls are sold |
| Mission names (Rykan V, Jasindu, Reepor) | S002 (PAL text) e.g. "Breach the Main Gate", "Escort Cronk and Zephyr" | USA names as in §A, all found in the USA text bank (`text_all_us.tsv`) |
| Jasindu gold bolt 2 description | S001 "roof of the treaded vehicle"; S002 L4137-4144 "yellow building, across the bridge, by a zip-line" | Same count and area (after the barricade fight); both descriptions kept for Stage 4, confirm the spot in play |
| Alpha weapon names | weapon.csv order gives Alpha Cannon first; S001 L733-739, W17 and W06 say you find the Alpha **Disruptor** and it becomes the Alpha Cannon | Base = Alpha Disruptor, level 5 = Alpha Cannon, Omega = Omega Alpha Cannon. `data.md` §4 lists them the other way round |
| RYNO level-5 name | weapon.csv: RYNO 4-Ever; W10: RYNO IV Extreme (text bank has "RYNO IV Xtreme"); S004 gives both (L1151, L1432-1434) | Data used; in-play name checked (T-RYNO) |
| Space-combat order and names | data has no I/II/III ↔ name link | S001's story order; boss HP rises I → III, consistent |
| Kortog gold bolt 1 timing | S001 L1251-1259 unsure whether reachable before Fastoon; S002 L1308-1322 takes it on the first visit (Explore Stratus City, before entering the Hall of Knowledge) | **First visit**, right after the Robo-Wings (S002; the optional mission opens there in the scripts) |
| Arena count | arena.csv 22 rows; W06 18; S001 18 | 18 shown; 4 rows unused (§C) |
| Mag-Net vendor | vendor.csv "slag" | Ublik Passage (Slag's Fleet); S001 L3067 agrees |

## G. Second walkthrough (S002) cross-check, planet by planet

S002 = PieingDutchman v1.02 (`source-notes/raw/S002-walkthrough-pieingdutchman-p01.md`, read in full 2026-12-24; PAL build, so mission names and a few unlock values differ from the USA disc). "Agrees" means the same order, missions, boss, gold bolt and holo-plan count and places, skill points and new vendor stock as §A/§B. Route-relevant extras S002 adds are listed per planet; anything that changes what the player does has a second source or is marked "S002 only" (then it is either harmless to follow or goes to `to-confirm.md`).

| Planet | Result | S002 extras and conflicts (lines) |
|---|---|---|
| Kerwan | Agrees (2 missions, no collectibles; not revisitable, L1718-1721) | – |
| Cobalia | Agrees: 1 gold bolt via the pump-tower platforms, 3 skill points, Blackstar Armor, Plasma Beasts, Tornado Launcher, Groovitron, Leech Bomb | Cheapskate at the first weapon vendor (L807-810). Gold bolt visible from the plant elevator; take it by the platforms (L963-1009). Giant Hunter: 2 Basilisks in the donut cave by the docks (L1021-1027, §F). Don't sell souls (2,000 each) (L1041-1045) |
| Kortog | Agrees: 2 gold bolts, 1 holo-plan, 4 skill points, Predator Launcher, Confuzzler Gas | Both gold bolts on the first visit: city loop by Robo-Wings, jellyfish room with a Gelanator cube (refill at the docks dispenser) (L1308-1322, L1407-1416). Surface-to-Air Plasma Beasts at the holo-plan area's Hover-Saucers (L1285-1293, L1446-1448). Wrench Ninja 3 ends at the Zoni's Robo-Wing pad (L1433-1436; S003 L123-138 agrees and adds it is easier after the planet is done). We Don't Need No Stinkin' Bridges fails if the tri-pad bridge was raised: reload (L1438-1444). Been Around: 11 pads, full order (L1326-1363) |
| Fastoon | Agrees (6 parts, Clank mine, no collectibles) | Planet select opens here; earlier planets can be revisited (L1717-1721) |
| Voron | Agrees: 1 gold bolt (5 special targets), 3 skill points | Boss named: Puffy Pants Wallace (L1802-1816). Skill points pay out after the boss (L1815-1816, as S001) |
| Mukow | Agrees: 4 gold bolts (2 first visit, Geo-Laser peephole, Decryptor wall), 1 holo-plan, 3 skill points, Shard Reaper, Charge Boots, Heli-Pods | Fast and the Fiery-ous: do it before passing the archway at the bridge's far end; a forcefield then blocks the bridge (L2051-2066; S003 L190-197 agrees). Don't break the crates behind the peephole bars with explosives or the Ravager before you have the Geo-Laser: they don't come back (L2023-2028). Arena: the two story fights pay no bolts (§C) |
| Nundac | Agrees: 1 gold bolt (Beta), 1 holo-plan (Delta), 3 skill points | Basilisks: S002 meets 8 (L2313-2400); data places 8 (D§9). Alphabet City pops on arrival at Zeta if no detour (L2395-2396). Knock You Down to Size: a normal strike on a centipede first voids that centipede (L2586-2590). The station can't be re-entered once finished (L2467-2470, L2570-2571) |
| Ardolis | Agrees: 3 gold bolts (Heli-Pod platform on the side path; 2 behind doorkeepers, need the disguise), 1 holo-plan (pub, Heli-Pod door), 3 skill points, Buzz Blades, Nano-Swarmers, Armor Magnetizer | Taste o' Yer Own Medicine: S002 failed it once and advises killing every enemy with the Combuster; the catwalk Corsairs need the disguise or can be shot from below (L2800-2809; W07 says one may be left, `missables.md` M2). Holo-plan crate can be knocked off its ledge by explosives or the Box Basher in the Lounge (S004 L1308-1318) |
| Rakar | Agrees: 1 gold bolt, 3 skill points, Iron Crotch Caruso | You Sank My Battleship: 4 battleships, one has no blue target, so sink every one you can (L2897-2901) |
| Rykan V | Agrees: 2 gold bolts (spaceport rooftops; island after the tubes), 1 holo-plan (Heli-Pod box), 3 skill points, Helios Armor, Mr. Zurkon (one given free by the Smuggler, L3035-3037; W03 agrees), Gyro-cycle 5,000 | Live Strong may not count if the tunnel's tri-pad door was opened on an earlier run (L3098-3101, S002 only: do it on the first run) |
| Sargasso | Agrees: 4 gold bolts (behind the pillar after the gel plant; Troglosaur-feet cave; drilling-platform tower; on the Troglosaur by the Smuggler), 1 holo-plan (building top by Robo-Wings), 3 skill points, Decryptor (3 souls), Alpha Disruptor | Smuggler gives 500 Raritanium after the conversation (L3175-3177, S002 only). Last planet with souls (L3170-3171). Bolts in the Bank on the sale if every Leviathan is dead (L3383-3386) |
| Mukow revisit | Agrees: Decryptor gold bolt, Magnetum cup of 10, Zorthan → Holo-Pirate Disguise (Promoted to Inspector then pops, L3428-3429, L5148-5154) | Decryptor wall solution given (L3408-3416). Prize tiers match W06 |
| Kreeli Comet | Agrees: 1 gold bolt (inside the ship past a doorkeeper, icy area), 1 holo-plan (same area, Swingshot), 3 skill points, Pyro Blaster | Boss: three pirate robots (Samus McSoggyBritches). Saucy Wrench: pots respawn on reload but enemies don't; finish it after clearing the level (L3777-3780). Secret Agent Clank code bolt in the IRIS (L3720-3728; not in scope) |
| Viceron | Agrees: 2 gold bolts (Decryptor elevator inside the prison; Heli-Pod fan course from the ship), 1 holo-plan (after the escape, before the taxi), Negotiator, Visi-copter (10,000 a unit, L3835-3840) | S002 gives no Viceron skill point notes |
| Verdigris | Agrees: 1 gold bolt, 3 skill points, Greasepalms McGee | – |
| Jasindu | Agrees: 2 gold bolts, 1 holo-plan (ledge, right of the clearing), 2 skill points, Razor Claws, Transmorpher, Box Basher 2000 | Dead Aim towers reset only by leaving the level (L4231-4236). Second gold bolt described differently (§F) |
| Ublik Passage | Agrees: 2 gold bolts (barge via Heli-Pod dinghy; Gyro-cycle tube before Slag), 1 holo-plan (Gravity Ramp loop), 1 skill point, Mag-Net Launcher, Treasure Mapper | Six Gun Salute: one pirate saluting six times counts (L4398-4401; S003 L397-401 agrees). Don't Box-Bash the crates on the ramp: chests above break too (L4340-4342) |
| Reepor | Agrees: 2 gold bolts, 1 holo-plan, 1 skill point, Terraflux Armor | Gotta Catch 'Em All, easy way: leave after finishing the planet, come back, go up the elevator and net the Cragmites there (L4578-4583; S003 L408-415 agrees) — route this instead of the first-visit attempt. First gold bolt timing (§F) |
| Igliak | Agrees: 2 gold bolts (dome below the first Gravity Ramp; balcony below the elevator), 1 holo-plan, 3 skill points, Death Springs | Now Boarding and Low Flying Howls retries need the other section run again (L4705-4714) |
| Fastoon return | Agrees: 1 gold bolt (under a Court pillar), last holo-plan (right side of the Court), 1 skill point; Tachyon | Nowhere to Hide resets on death and can pop before every piece is broken (L4865-4868); S003 L445-447 suggests leaving before Tachyon and returning with fewer enemies. End choice: time warp to before Tachyon or start CM (L4880-4886, as S001) |
| Challenge Mode | Agrees with W04 and §E | Omega needs only level 5 (L4932-4936; S004 L1497-1499 agrees). Multiplier: rises with kills, each step needs more kills, ×20 cap, kept through falls and drowning, consumer robots don't count, not stacked with the Jackpot, also multiplies Raritanium (L4941-4954; S004 L1504-1514 agrees on cap, Raritanium, falls, and reset on any hit). Arena and soul prizes ×100, not multiplied (L4957-4969). Even Better the Second Time can be retried by the time warp (L5169-5171) |
