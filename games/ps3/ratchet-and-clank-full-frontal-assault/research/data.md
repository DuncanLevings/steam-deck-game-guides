# Game data — Ratchet & Clank: Full Frontal Assault (PS3), USA BCUS98380 disc v01.00

Updated 2026-12-26 (Stage 2, game-data pass 1). This comes from the owner's disc, decrypted and unpacked on the owner's PC. Extracts, decoded tables and text dumps stay in `source-notes/data/` (git-ignored), and the scripts are in `source-notes/tools/` (git-ignored). Only names, short labels and numbers appear below; conditions are paraphrased. The executable (`data/eboot/EBOOT.BIN`) is still a signed SELF and was not read: facts that need it are listed in §13.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| `PARAM.SFO` | BCUS98380 | `data/x/PARAM.SFO` |
| `GLOBAL_CACHED.PSARC` | 366 MB zlib PSARC, 578 entries: 18 designer CSVs with Lua readers, 68 global scripts (`.lua` beside `.lc`), 9 Scaleform movies, 17-language core text, 8 cinematic text banks | `node tools/psarc.cjs <file> list` |
| `GLOBAL_UNCACHED.PSARC` | 1,990 entries, textures and sound only | same |
| Level `*_LEVEL_CACHED.PSARC` × 15 | 5 campaign levels, 3 hub states (`PHOENIX_PH1-3`), `LOBBY`, 3 PvP maps, 3 PvP DLC folders. Each holds plain `.lua` scripts beside `.lc`, `default/instances.lua`, `default/gp_prius.dat`, `gameplay.dat`, `dialogue.us.pkg` | `data/lv/<LEVEL>/` |
| `TROP.SFM` | 23 trophies: 1 platinum, 8 bronze, 8 silver, 6 gold | `data/trp/TROP.SFM` |

Extracted: GLOBAL_CACHED configs, scripts, UI and US text into `data/gc/`; from each level only scripts, `levelconfig.lua`, `instances.lua`, `gameplay.dat`, `gp_prius.dat`, `metadata.dat` and `dialogue.us.pkg` into `data/lv/<LEVEL>/`. Note: git-bash rewrites a leading `/` in the PSARC filter argument into a Windows path, so run the extractor with `MSYS_NO_PATHCONV=1`.

**Leftovers.** FFA was built on the All 4 One (A4O) code base. Much of the core text bank (Polaris planets, critters, holo-diaries, Croid's labs, A4O cheats and screen effects) and several CSVs are leftovers and are not FFA content: `level.csv` (Luminopolis, Rootworm…), `arena.csv` (ACiT Battleplex cups), `vendor.csv`, `armor.csv`, `upgrades.csv`, `char.csv`, `radar.csv`, and the `collectibles.lua` critter script. `difficulty.csv` is present but flat (every value 1 in all 11 columns, HealthSpawnFactor 0.6), so it changes nothing. Facts below use only data that FFA scripts or FFA text reach.

## 2. Formats and tools (`source-notes/tools/`)

- `psarc.cjs` (copied, unchanged): PSARC lister/extractor.
- `ffa_text.cjs <data> <text dir> <tsv>`: IGHW text banks. Same layout as ACiT (section 0x26000 header; a 4-byte hash list; a 12-byte `{hash, -1, string offset}` entry table sorted by hash; the string pool). **25 US banks, 9,697 strings** → `data/text/*.us.json`, `data/text_all.tsv`. Tag hashes are 24-bit; CRC-32 (both bit orders, all init/xor variants), FNV-1/1a, djb2, sdbm, ×31/×131/×65599, one-at-a-time and ELF were tried on 23,887 tag names from the CSVs and scripts, none match.
- **New finding: the hash-list section keeps the text spreadsheet's source order** (the entry table is sorted by hash, the hash list is not). So tags that are written in runs (skill-point names, descriptions) can be paired by position. Core bank in source order: `data/text/core_source_order.tsv` (3,852 lines).
- `ffa_tables.cjs <configs> <outdir>`: generic block parser for all 18 designer CSVs → `data/tables/ffa_tables.{json,txt}` with each record's CSV line. Same block layout as ACiT (record row, then `,Variable,comment,values…`); the designer banner is skipped by its text because its length varies.
- `ffa_skillpoints.cjs <core pkg> <ffa_tables.json> <tsv>` → `data/tables/skillpoints.tsv`: 140 skill points with US name and description by source-order position (rule in the file header; anchors checked against the trophy names).
- `acit_mobys.cjs` was not rerun: `instances.lua` already names every placed object (`name = moby_handle:new(...) -- 0xTUID`), which answered every placement question in this pass. Node pvars (which weapon each pod gives) were not decoded.
- Script reads: per-level flow notes with file:line evidence in `data/lv/<LEVEL>/flow.txt` (5 campaign levels) and `data/global_flow.txt` (hub, PvP, global scripts).

## 3. Campaign structure

| # | Folder | Name in game (text) | Mission | Ends |
|---|---|---|---|---|
| 1 | ACID_REFINERY_PRE | Markazia, Korgon Refinery | tutorial; base defence, Combuster pod, 2 shield generators, 1 key node (bolt crank), PDC bridge and 2 PDC generators, hand scanner, base button, 4-wave Major Assault, no tank | `zone_gameplay_02.lua` 318–321 |
| 2 | JUNGLE_RUINS_PRE | Ebaro, Hidden City of Balkai | West and East key nodes, PDC shield generators, Missile Face boss, final generators, PDC console, base button, 7-wave Major Assault (2 tanks solo, 4 co-op) | `zone_whitebox_gameplay_1.lua` 416–420 |
| 3 | PLASMA_HARVESTER_PRE | Proteus VII, GrummelNet Plasma Harvester | West and East key nodes (either order), 2 generator chains, 2 Missile Minions, shield generators, hand scanner, base button, 6-wave Major Assault; 3 timed tanks during the level | `zone_gameplay_01.lua` 712–716 |
| 4 | JUNGLE_RUINS_POST | Ebaro, Snow Storm ("Chaos" on the mission select) | destroy 10 weather beacons to remove the ice twister, base button, 6-wave Major Assault, escort the reformatting device, defend it 120 s | `zone_whitebox_gameplay_1.lua` 356–360 |
| 5 | JUNGLE_RUINS_BOSS | Zurgo's Lair of Doom | force-field generators, defuse a detonator in 5:00, then Stuart Zurgo; no base, no invasions, 8 weapon nodes | `zone_whitebox_gameplay.lua` 1071–1073 |
| hub | PHOENIX_PH1/2/3 | Starship Phoenix II | hub state by levels done: under 2 → PH1, 2 → PH2, 3+ → PH3; galactic map, Promotion Station | `global_flow.txt` §1 |

- Markazia comes first (tutorial runs only when `get_qf_levels_completed() == 0`). Completing round two of Ebaro opens Zurgo's Lair. The order of Ebaro and Proteus is not fixed in Lua; replay content keys on levels done (2+ skips tutorials, 3+ adds defences, the Groovitron and a Combuster/Buzz Blades node choice).
- Story skill points: SKILLPOINT_Q_FORCE "Let's Set up Camp" after the Zurgo comm scene on the Phoenix (`zone_gp_phoenix_ph1_01.lua` 963, 1110); SKILLPOINT_REVENGE_OF_THE_NERD "Zurgo's Revenge" after the first PH3 bridge scene (`zone_gp_phoenix_ph3_01.lua` 691). Both unmissable.
- **Base and generators** (all levels with a base): 6 generators. Losing all 6 is a fail that reloads the checkpoint; saving is refused while none are alive. On reload the script tops generators back up by difficulty (`global_herobase.lua` 399–431): **Hard restores none**, Normal restores up to 3, Casual up to 4. This is the only scripted difficulty effect found.
- **All-generators medal** (`set_medal_all_gens_alive`): all 6 alive at take-off and no full base loss at any point in the run (each level's end function). In Ebaro round two the generators are switched off after the Major Assault, so only the earlier waves count.
- **Mid-mission saves**: only one level's partial progress is kept; going to another planet discards it (text and `global_savedata.lua`). Weapon-node captures are flagged but only saved at the next save.
- **Level timer** (time medals and Insomniac Challenge): starts before the landing scene, stops at take-off, survives saves, and is not rewound by a base loss. Pause and cutscene behaviour is in the engine.

## 4. Weapon nodes and rank-gated nodes

`get_team_rank()` is the QForce team rank (0 Recruit, 1 Cadet, 2 Officer, 3 Hero, 4 Legend, 5 Master). Higher ranks reveal extra weapon nodes in older levels, which changes the "take every node" target (SKILLPOINT_RUN) and, on Proteus, the crate target.

| Level | Nodes at Recruit | Extra nodes | Max | Crate target (skill point) | Evidence |
|---|---|---|---|---|---|
| Markazia | 5 | +1 at Cadet (Thundersmack), Officer (Mr. Zurkon), Hero (Sonic Eruptor) | 8 | 218 on a first play, 210 on replay or after loading the main-phase checkpoint (tutorial crates excluded) | `zone_gameplay_nodes.lua` 186–218; `zone_gameplay_02.lua` 2789–2793 |
| Ebaro | 7 (Swingshot node included) | +1 at Officer, +1 at Hero | 9 | 264 (= placed) | `zone_gameplay_nodes.lua` 196–213; `objectives_junglepre_global.lua` 145 |
| Proteus VII | 7 | +1 at Officer (Thundersmack), +1 at Hero (Doppelbanger) | 9 | 518, 504 at Officer, 490 at Hero | `zone_gameplay_nodes.lua` 389–414 |
| Ebaro Snow Storm | 8 | +1 at Hero | 9 | 178 (= placed) | `zone_gameplay_nodes.lua` 141–151; `objectives_jrpost.lua` 152 |
| Zurgo's Lair | 8 | – | 8 | – | boss flow |

- Placed crate names in `instances.lua` (rough, includes non-crate objects with "crate" in the name): Markazia 249, Ebaro 296, Proteus 592, Snow Storm 199.
- The CSV crate counts (XAmount 100 / 200 / 300 / 400) do not match; the scripts overwrite them with the numbers above.
- Which weapon each base node gives is in the pod pvars or engine (not decoded). Weapon priorities set in Lua: Thundersmack, Mr. Zurkon, Sonic Eruptor (Markazia rank nodes), Groovitron and Buzz Blades on replays.
- Text: node 1 lets the first player choose Warmonger or Plasmabomb Launcher (a PvP tip); only 1 major weapon per match in PvP.

## 5. Weapons (`weapon.csv` campaign, `competitiveweapon.csv` PvP)

Names are matched by text (`ITEM_*` tags are hashed): unlock messages, weapon-select labels and the level-3 "ALPHA" names. Weapons are not bought; they come from weapon nodes and level by use (text: "Upgrade weapons by using them against enemies"). Each row has five per-level columns; the skill points and the 11 ALPHA names point to **level 3 as the cap in play** (L4–L5 columns look unused: to confirm, §13). XP is cumulative weapon XP for L2 / L3.

| ID | Name | L3 name | XP L2 / L3 | Damage L1 / L3 | Max ammo L1 / L3 | CSV line |
|---|---|---|---|---|---|---|
| WPN_COMBUSTER | Combuster | Alpha Combuster | 594 / 3,000 | 1.5 / 1.75 per shot, 4 shots/s | 40 / 60 | 100 |
| WPN_ROCKET_LAUNCHER | Warmonger | Alpha Warmonger | 4,050 / 14,178 | 10 splash, 20 direct / 18, 28 | 5 / 7 | 74 |
| WPN_GRENADE_LAUNCHER | Plasmabomb Launcher | Alpha Plasmabomb | 1,800 / 5,400 | 10 / 14 (bomblets 2 at L3) | 10 / 14 | 252 |
| WPN_FLAMETHROWER | Pyro Blaster | Alpha Pyro Blaster | 324 / 945 | 6 / 8 (burn 1/s for 6 s at L3) | 20 / 30 | 277 |
| WPN_ICE_BEAM | Cryoshot | Alpha Cryoshot | 900 / 3,600 | 5 / 12 freeze per s; shatter 5 at L3 | 15 / 25 | 174 |
| WPN_THUNDERSTRIKE | Thundersmack | Alpha Thundersmack | 946 / 2,835 | 3 / 5 lightning; cloud 15 / 21.7 s | 1 / 3 | 197 |
| WPN_DECOY | Doppelbanger | Alpha Doppelbanger | 540 / 3,645 | 1 / 2.7 per shot (cap 30 / 81) | 1 / 3 | 145 |
| WPN_ZURKON | Mr. Zurkon | Alpha Zurkon | 540 / 2,700 | 2 / 4 per shot; 20 nuke at L3 | 4 / 4 | 226 |
| WPN_GROOVITRON | Groovitron | Alpha Groovitron Glove | 100 / 500 | dance 10 / 15 s; 10 drop damage at L3 | 1 / 2 | 351 |
| WPN_BUZZ_BLADES | Buzz Blades | Alpha Buzz Blades | 1,620 / 5,063 | 4 / 6, bounces 1 / 3 | 30 / 40 | 400 |
| WPN_SUBWOOFER | Sonic Eruptor | Alpha Sonic Eruptor | 3,375 / 10,125 | 10 / 12 min; gunk 6 at L3 | 15 / 20 | 425 |
| WPN_PREDATOR | Predator Launcher | – | 1,008 / 3,006 | 14 / 19.3 | 8 / 15 | 376 |
| WPN_RYNO | RYNO | – | 600 / 2,500 (placeholder row) | 12 flat | 12 | 304 |
| WPN_TIMEFIELD | Chrono (time bomb device) | – | 600 / 2,500 | slow 0.2 → 0.1, 6 / 12 s | 4 / 6 | 123 |
| WPN_WRENCH | melee | – | – | 3.2, throw 5, smash 10 | – | 10 |

- Swingshot (WPN_SWINGSHOT) is a node gadget; the Swingshot node is needed for one Proteus gold bolt (`zone_gameplay_01.lua` 1113) and for marked gaps.
- Unlock texts also name Blitzer, Tesla Spikes and Zoni Blaster; no FFA script gives them (likely cut or leftovers). CRITTER_STRIKE is an A4O row.
- "Ready for Armageddon" (trophy) = all weapons to level 3; "Variety is the Spice of Life" = use every weapon once. Which weapons count for each is engine (§13).
- PvP rows differ (e.g. Combuster 1.5 / 2 damage, Warmonger 15 / 20, Sonic Eruptor L5 32); see `ffa_tables.txt`.

## 6. Base defences and squads (`basepurchase.csv`, `defense.csv`, competitive versions)

| ID | Name (text) | Campaign price | PvP price | Campaign stats | PvP stats |
|---|---|---|---|---|---|
| WPN_COMBUSTER (turret) | Fusion Turret | 2,000 | 700 | range 35, clip 10, reload 5 s, 2 dmg, 20 HP | range 30, clip 6, 15 HP |
| WPN_FLAMETHROWER | Pyro Turret | 1,250 | 500 | range 12, 1.5 dmg/s, 20 HP | range 15, 2 dmg/s |
| WPN_ROCKET_LAUNCHER | Warmonger Turret | 3,000 | 2,000 | range 40, clip 4, 12 dmg, 20 HP | range 30, 10 dmg |
| WPN_ICE_BEAM | Cryo Turret | 3,500 | 2,500 | range 25, 12 dmg, 20 HP | 15 dmg |
| WPN_TIME_MINE | Chrono-Mine | 300 | (PvP row) | slow ×0.25 for 6 s | same |
| WPN_PLASMA_MINE | Plasma Mine | 600 | 250 | 15 (75% burst, rest over 6 s) | 12 |
| WPN_MORPH_TRAP | Transmorpher Mine | 1,500 | 1,500 | 250 | 75 |
| WPN_GROOVITRON_TRAP | Groovitron Mine | 1,200 | 400 | dance 12 s | same |
| WPN_WEAK_BARRICADE | Standard / Light Versa-Barrier | 600 | 150 | 100 HP | 40 HP |
| WPN_HEAVY_BARRICADE | Heavy Barrier | 1,000 | 300 | 200 HP | 80 HP |
| WPN_ELECTRO_BARRICADE | Electro / Shock Barrier | 2,000 | 800 | 250 HP, 1 contact dmg, 20 burst | 80 HP |
| WPN_PLASMA_BARRICADE | Plasma Barrier | 2,500 | 800 | 250 HP, 6 enemy / 5 hero dmg | 80 HP |
| WPN_DISMANTLE | dismantle | 0 | 0 | – | – |
| Squads: WPN_SWARMER / BRAWLER / SHOOTER / BOMBER / TANK | Grungoid / Brawler / Soldier / Bomber / Tank | 600 / 1,500 / 2,000 / 2,000 / 5,000 | 500 / 800 / 1,500 / 1,000 / 5,000 | PvP squad builder | – |

- Turret upgrade and repair costs are not in any CSV (text "%s Repair: %d Bolts"): engine.
- Purchase skill points exist for 12 defence types (first purchase and 25 purchases), including the Plasma Versa-Barrier, whose rows (tags 111 and 123) are missing from `skillpoint.csv`: text only.
- PvP income row (`competitivedefense.csv` WPN_ABSORBER, labelled a hack): 20 bolts per node every 5 s, +6 per round, node-count exponent 1.2.

## 7. Enemies (`enemy.csv`, scripts)

FFA's Grungarian marauders (text): Grungoid, Grungarian Brawler, Soldier, Demolitionist, Bomber (drop ship, immune to mines), Tank, Wrecking Drone, plus elite versions. `enemy.csv` rows that FFA scripts use (variants V1 / V2 / V3 are types, not difficulty):

| Row | Variants | HP | Damage | Bolts |
|---|---|---|---|---|
| EnemyMinion (Grungoid family) | Standard ×3 | 50 / 100 / 100 | 2 (charge 4) | 1 |
| EnemyBrawler | Standard / Elite / Wrecking Drone | 18 / 36 / 17.5 | 7 / 10 / 25 | 2 |
| EnemyTank | Standard | 600 / 1,000 / 1,000 | 1.75 | 4 |
| EnemyQFTank | Standard | 600 / 800 / 300 | 1.75 | 4 |
| EnemyMissleFace (Missile Face / Minion) | 4 | 200 / 400 / 475 / 90 | 5 | 3 |
| EnemyGRTurret | 3 | 15 / 25 / 30 | 5 | 1 |
| EnemyZurgo | 3 | 7,000 | 5 | 4 |

- Zurgo's script health is 3,500 (`boss_zurgo.lua`, flow notes); the CSV 7,000 may be a base the engine scales. Shield phases, bomb rounds (90 / 80 / 70 s by HP), guards by HP band, the 25% final phase with a 120 s limit: `data/lv/JUNGLE_RUINS_BOSS/flow.txt`.
- Tanks: groovitron dancing pauses a tank's countdown and stops its brawler backup (Proteus). Proteus tank timers 300 / 180 / 240 s; what happens at zero is engine.
- Invasions scale with **player count only** (solo vs co-op tables, shorter gaps in co-op, extra tanks), not difficulty or rank.

## 8. Difficulty

- Text labels: CASUAL, NORMAL, HARD (`DIFFICULTY` menu). Scripts use `DIFF.HARD` / `DIFF.NORMAL`.
- **Only scripted effect: generator top-up on reload** (Hard none, Normal 3, Casual 4), §3.
- `difficulty.csv` is flat (all 1, crate heal 0.6), so any damage or health scaling by difficulty is in the executable (§13). `hero.csv`: hero health 30, Challenge health 20 (Challenge Mode not seen in FFA text; likely a leftover), hoverboot speeds 25 / 32 / 38 by upgrade.
- No trophy or skill point mentions a difficulty.

## 9. Ranks, medals and Insomniac Challenge times

- Ranks (text): Recruit, Cadet, Officer, Hero, Legend, Master. Medals are earned per level for **Complete, Target Time, Saved All Generators** (end-screen text), redeemed at the Promotion Station. Medal thresholds per rank and the per-level target time used for the medal: engine.
- Rank skill points: QForce Cadet … QForce Master (tags 128–132); **QForce Master is a trophy**.
- Rank text also shows hero/base/squad upgrade perks ("20% additional health", ammo capacity, regen, melee, elite squads, inside-lane barrier, Warmonger Turrets); which rank gives which is engine.

Time skill points (`skillpoint.csv` XAmount in seconds; text in brackets):

| Level | Gold | Silver | Bronze | Insomniac Challenge |
|---|---|---|---|---|
| Markazia | 585 s = 9:45 (text 10:00) | 810 = 13:30 | 1,260 = 21:00 | 463 = 7:43 |
| Ebaro round one | 885 = 14:45 (text 15:00) | 1,110 = 18:30 | 1,680 = 28:00 | 774 = 12:54 |
| Proteus VII | 1,365 = 22:45 (text 23:00) | 1,650 = 27:30 | 2,460 = 41:00 | 1,231 = 20:31 |
| Ebaro round two | 1,350 = 22:30 | 1,650 = 27:30 | 2,160 = 36:00 | 1,168 = 19:28 |
| Zurgo fight | – | – | – | 506 = 8:26 |

- Ebaro 12:54 is round one and 19:28 round two: the skill-point tags are in that order (137 JUNGLE_PRE, 139 JUNGLE_CHAOS).
- Three gold times are 15 s stricter in the CSV than in the description. Aim for the CSV number.
- Names: "Speed Run Novice / Expert / Olympian" are written in the same order as gold / silver / bronze rows, which looks inverted (Novice on the 10:00 row). Pairing is by position; to confirm in play.
- **Over the Top** (trophy) = any 3 of the 5 Insomniac Challenge times.

## 10. 100% items: trophies, skill points, collectibles

**Trophies (23, `TROP.SFM`)**: 1 platinum (The Collector), 8 bronze, 8 silver, 6 gold; 4 hidden (story). Online-dependent: Hero Academy (ranked match), Fear Does Not Exist… (5 PvP matches), probably Custom Job (custom match, see below). Co-op: QForce, Activate! (split screen counts, text). Every trophy is also a skill point with the same name and description, except Peace through Ridiculous Firepower (tag 004), whose name is missing from the text bank.

**Skill points: 140** in `skillpoint.csv` (all Value 1), plus 2 in text only (Plasma Versa-Barrier first and 25 purchases) = 142 names for tags 000–142 (133 unused). Groups (`data/tables/skillpoints.tsv`):

| Group | Count | Notes |
|---|---|---|
| Story and feats | 14 (000–013) | incl. 8 trophies; Tank Killer 10 kills; Expert Hacker 5 puzzles in a row; 8 dancing bunnies; 50 brawler melee kills; 25 shatters |
| Distance | 9 | hoverboot 10 / 50 / 100 miles (16,093 / 80,467 / 160,934 m); run 1 mile / 5 km / 42,195 m; glide 100 m / 804 m / 1 mile. Ironmadman (trophy) needs 112 miles hoverboot, 26.2 run, 2.4 glide |
| Per level: all nodes without dying ("Savior") | 4 | node target by rank, §4 |
| Per level: all generators ("Protector") | 4 | §3 |
| Weapons | 6 | first weapon, first major weapon, all weapons in one level, one / half / all weapons to L3 |
| Kill counts | 42 | 14 weapons and turrets × 3 tiers (50/100/250, Combuster 500, Groovitron and turrets 25/50/100) |
| Time trials | 12 | §9 |
| Modes | 5 | co-op, ranked, custom, 5 PvP matches, campaign complete |
| Crates | 4 | §4 |
| Defence purchases | 24 | 12 types × (first, 25) |
| PvP | 4 + 2 | 4 tanks in one invasion, 5 / 10 wins, 4 squad types in one lane; 7 matches in one session |
| Ranks | 5 | Cadet–Master |
| Other | 7 | Addicted to Destruction (7 PvP matches in one session; the "seven consecutive days" text is an All 4 One leftover), Zurgo no damage, 5 Insomniac times, 3 of them, all trophies |

**Gold bolts: 20**, 5 placed in each of Markazia, Ebaro, Proteus VII and Ebaro Snow Storm (`goldbolt_1..5` / `GoldBolt_1..5` in each `instances.lua`), none in Zurgo's Lair. Text: "Collect Gold Bolts to unlock special features", pause stats "View Gold Bolts". One Proteus bolt needs the Swingshot (VO trigger `volVOTrig_needSwing_goldbolt_1`).

**Unlockables** (text): skins in packs (Villain, Classic, NPC, Future, Robot, Miniboss, Predators, Pirates, Plushy, Monsters, Torren IV, Kerwan, Magnus; ~50 character names), custom game options and cheats on the Unlockables menu. Which are bought with gold bolts, which come from skill points or rank, and costs: engine. The A4O cheat list in the same bank (Big Head, Mirror Mode…) may be leftover; to confirm on the menu.

**Hacker puzzles**: text says press [X] or [R1] over each blue region, and over the white blocks for a bonus. No level script handles a reward; the bonus effect and Expert Hacker / Rack 'em and Hack 'em counting are engine. Markazia's key node uses a bolt crank.

**Not in FFA**: no RYNO plans, Zoni, critters, holo-plans or Info-Gram counts tied to rewards (Info-Grams appear only in the PvP tutorial text).

## 11. Co-op, PvP and custom matches

- **Co-op**: 2 players, split screen or online. Scripts read `get_num_active_players()` to pick the co-op invasion tables (more tanks, shorter gaps). Revive and bolt sharing are engine (text: a knocked-out teammate drops some bolts).
- **PvP phases**: Recon 150 s, Squad 60 s, then Assault; after round 8, "Full Frontal Assault". Win by destroying all 6 enemy generators. Panic Button once per match (30 s of hidden generators and base force fields). PvP maps: the three `*_PVP` levels plus a tutorial in ACID_REFINERY_PVP. The three PVP_DLC folders have no scripts.
- **Modes in text**: Ranked 1 vs 1, 2 vs 2, Party 2 vs 2; Host/Join Custom; Local. **Custom options** (limiters): Recon time, weapon / defence / squad limiters, re-buy node barriers, enemy health bar, teleport to base, damage modifier, Boltiplier, weapon levelling, panic button.
- **Offline / bot option**: text says a custom game can be started with 1 player for practice. **No bot or AI opponent exists in any script.** Whether a 1-player custom match counts for Custom Job and the PvP match counters is engine or play-test (§14).
- Cross-Save upload/download exists (cloud; not usable offline).

## 12. Validation

| Check | Result |
|---|---|
| Text decode | 25 banks, 9,697 strings, all banks parse |
| CSV parse | 18 files; record line numbers spot-checked against raw CSV |
| Skill point pairing | 140 rows; names checked against all 22 TROP names (21 match by position, tag 004 from TROP); time descriptions match XAmount for silver/bronze and dev times |
| Gold bolts | 5 + 5 + 5 + 5 named objects = 20; boss 0 |
| Crate targets | script counts equal placed crates in Ebaro (264) and Snow Storm (178) per the flow reads |
| Shipped logic | every level `.lua` has a `.lc` beside it (not byte-checked this pass) |

Not validated: weapon XP and damage numbers against play; which CSV level columns are live.

## 13. Needs the executable

1. Text-tag hash function (would pair every tag to its string without position rules).
2. Medal → rank thresholds; rank perks; per-level target time for the Target Time medal.
3. Difficulty scaling beyond generator top-up (enemy damage / HP by difficulty, since `difficulty.csv` is flat).
4. Weapon level cap (3 vs 5 columns), XP per kill, which weapons count for "all weapons to level 3" and "every weapon".
5. Gold-bolt rewards, skin and cheat costs.
6. Hacker puzzle bonus effect and the "5 in a row" counter.
7. Turret upgrade and repair costs.
8. Skill point award logic for the 120+ not scripted in Lua (kill counters, distance, "without dying" rules, untouchable).
9. Whether solo custom PvP matches count for PvP skill points and trophies.
10. Tank countdown expiry; Zurgo HP (3,500 script vs 7,000 CSV).

## 14. Open (play or other sources)

- Crate Hater on Markazia after a checkpoint reload: the target drops to 210, which may break or ease the skill point.
- Retrying a co-op level may duplicate tank-table entries (tables edited in place).
- Speed Run name order (Novice on the gold row).
- Which planet each "Default"/"Chaos" entry and the hub map unlock in order (Lua only shows levels-done thresholds).
- Whether the A4O cheats/screen effects appear on FFA's Unlockables menu.

## 15. Corrections from the official updates (2026-12-26)

Source: owner-installed updates 01.04 (`patch_01.psarc`) and 01.05 (`patch_02.psarc`), extracted to `source-notes/data/update/x01`, `x02`. Latest wins: 01.05 over 01.04 over disc. Semantic diffs are in `diff_disc_01.txt` and `diff_01_02.txt` (tool `tools/ffa_tablediff.cjs`). Script diffs are in `lcdiff_*.txt` (tools `ffa_lcdiff.cjs`, `ffa_luatables.cjs`). Executable facts are in `confirm-code.md`. The guide should use the 01.05 values. Almost everything that changed from 01.04 to 01.05 is PvP.

**Files changed.**
- CSVs: `weapon`, `basepurchase`, `defense`, `enemy`, plus the competitive (PvP) ones. `skillpoint`, `difficulty`, `hero`, `level` and the others are unchanged.
- Scripts: shipped as `.lc` only.
- Text: the core text bank (3,886 strings; 109 new and 46 gone by value, mostly credits). No level text banks were updated.

**Weapons (§6).** The V5 columns are live, and the level cap is 5 (`confirm-code.md` §7). 01.05 XP thresholds V4/V5:

| Weapon | V4 | V5 |
|---|---|---|
| Warmonger | 25,000 | 40,000 (disc 36,450/19,400) |
| Combuster | 9,000 | 15,000 (disc 6,210/9,700) |
| Pyro Blaster | — | 4,960 (disc 16,975) |
| Sonic Eruptor | — | 30,250 (disc 9,000) |

- Groovitron: all thresholds doubled, to 200/1,000/1,800/2,600.
- Other weapons' XP is unchanged.

Stat changes:

| Weapon | Changes |
|---|---|
| Warmonger | L5 damage 40 → 25, alt 40 → 35; AoE L4–5 6 → 10; max/crate ammo 5/6/10/10/10 (01.05) |
| Combuster | L5 damage 2 → 3; max ammo L4/L5 70/80; crate ammo 40–80 (01.05) |
| Pyro Blaster | burn 0/1/1/2/3; ammo 50 |
| Groovitron | ammo 1/2/2/3/4; L5 AoE 12 |
| Sonic Eruptor | gunk L4/L5 7/8 |
| Doppelbanger | L4/L5 rate 0.8/1, health 13/16 |
| Cryoshot | L4 freeze 15 |
| Thundersmack | L5 damage 8, duration 30 |
| Mr. Zurkon | damage 2/4/4/5/6, rate 2/2/3/4/5, L5 HP 50 |
| Plasmabomb | ammo 10–18, bomblets L4/L5 3/4, L5 AoE 12 |
| Buzz Blades | damage 4–8, L4–5 rate 4, explosion 3/4 |

**Defences (§7).**
- Prices: Plasma Mine 600 → 300, Transmorpher 1,500 → 500, Groovitron Mine 1,200 → 500.
- Health: Light Versa-Barrier 100 → 150, Heavy 200 → 250, every turret 20 → 40.

**Enemies.**

| Enemy | Change |
|---|---|
| Brawler | freeze HP 15/20/25 |
| Missile Face | HP L2/L3 300/375 |
| GR Turret | freeze HP 4/4/4 |
| Mortar Bot | L3 HP 34, L3 damage 12; freeze HP added |
| QF Tank | critter HP 500 |
| Zurgo | fire-bomb damage 5 → 12 |

- Zurgo HP stays 3,500, set by script (x02 boss `zone_whitebox_gameplay` line 81).
- New record EnemyTentacle (no campaign use found).

**Waves and timers (§9).**
- Markazia: the final endless brawler squads drop from 3 to 2 per lane.
- Ebaro round one ambient squads: first after 900 s (was 30), then every 1,800–1,920 s (was 360–450).
- Snow Storm ambient squads: first after 600 s (was 30), then every 900–1,200 s (was 210–330).
- Snow Storm: Missile Minions are replaced by shooters in several ambient and assault waves; the major assault loses one L2 missile minion.
- Proteus: the solo base assault is unchanged. Co-op gets its own 6-wave table. Tank timers keep 300/240/180 s but now pause correctly.
- Weapon-node guard refill: 3 → 20 s (`global_nodes`).
- Other script changes: added invisible walls in Ebaro and Proteus, and base teleport/respawn volumes.

**Skill points (§5).**
- 01.04 awards Galactic Hero (id 95, "Complete the campaign") through the new `unlock_end_game_skillpoints()` at the end of the Zurgo fight.
- The duplicate Q-Force unlock in Proteus was removed.
- The two Plasma Versa-Barrier purchase names have no skill point id in the executable. They can't be earned, so the total stays 140 (corrects the "142 names" note).

**Medals and rank (§§8, 13).** From the executable:
- 13 medals in total.
- Target Time = the level's bronze Speed Run time: 21:00 / 28:00 / 41:00 / 36:00; Zurgo has none.
- Ranks need 0 / 1 / 3 / 5 / 9 / 13 medals.

**Difficulty.**
- The 01.05 lobby lists Normal and Hard only (`Frontend.swf`); stored values are 0 / 1.
- Check `difficulty.md` DF01 (Casual) against this.

**Text.**
- PvP upgrade-station health text 20% → 50% (PvP).
- New tips: generator contact damage, hoverboots.
