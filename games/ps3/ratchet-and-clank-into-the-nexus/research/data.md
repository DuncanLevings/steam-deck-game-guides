# Game data — Ratchet & Clank: Into the Nexus (PS3), USA BCUS99245 disc v01.00

Updated 2026-12-27 (Stage 2, game-data pass 1). This comes from the owner's disc and the owner's copy of update 01.01, decrypted and unpacked on the owner's PC. Extracts, decoded tables and text dumps stay in `source-notes/data/` (git-ignored), and the scripts are in `source-notes/tools/` (git-ignored). Only names, short labels and numbers appear below; conditions are paraphrased. The executable is a signed SELF; the owner's decrypted 01.01 copy answers the §12 questions in §14 and `confirm-code.md`.

Into the Nexus is the A Crack in Time (ACiT) engine generation. Formats match ACiT and Full Frontal Assault (FFA): same PSARC, IGHW text banks, designer CSV block layout, Lua 5.1 scripts.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Disc image | Redump ISO, SHA-256 `f339434a…c8d5be` (full value in `data/hash.txt`) | `sha256sum` |
| `PARAM.SFO` | BCUS99245, v01.00 | `data/x/PARAM.SFO` |
| `TROPHY.TRP` | NPWR04695_00, 23 trophies: 1 platinum, 8 bronze, 7 silver, 7 gold | `data/x/trp/TROP.SFM` |
| `USRDIR/EBOOT.BIN` | 15,538,896 bytes, signed SELF; the 01.01 copy was decrypted by the owner (§14) | `data/tree.txt` |
| `GLOBAL_CACHED.PSARC` | 446 MB zlib PSARC, 595 entries: 25 designer CSVs with Lua readers, global scripts (plain `.lua` beside `.lc`), 22 Scaleform movies, 17-language core text | `data/psarc/*.list` |
| `GLOBAL_UNCACHED.PSARC` | not decrypted; no table needed it | – |
| `LEVEL_CACHED.PSARC` × 8 | BATTLE_ARENA, CLANK_PUZZLES, HAUNTED_CITY, LOBBY, MERIDIAN_CITY, PRISON_TRANSPORT, SWAMP_WASTELAND, VENDRA_HOMEWORLD. Each ships plain `.lua` beside `.lc` (101/101), region `instances.lua`, `gp_prius.dat`, `metadata.dat`, `dialogue.us.pkg` | `data/lv/<LEVEL>/` |
| Update 01.01 PKG | 18,103,568 bytes, matches Sony's update XML. Retail PKG, readable with the public PKG key: `EBOOT.BIN` (15,539,200 bytes, still a SELF) and `USRDIR/data/patch_01.psarc` (157 files) | `tools/inxs_pkg.cjs`; `data/update/x0101/` |

**Leftovers.** `arena.csv` carries ACiT Battleplex names, as in FFA, and nothing in the Nexus scripts reads it. The core text still has a fourth difficulty description with no name (§7), cut skill points (§9) and cut arena challenges (§10).

## 2. Tools (`source-notes/tools/`)

- `ps3dec.cjs`, `psarc.cjs`, `trp.cjs`, `acit_text.cjs`, `ffa_tables.cjs`, `ffa_luadis.cjs`, `ffa_lcdiff.cjs`: copied and used unchanged. `acit_text.cjs` decoded 10 US banks, 7,668 strings (`data/text/*.us.json`, `data/text_all.tsv`). `ffa_tables.cjs` gave the generic parse of all 25 CSVs (`data/tables/ffa_tables.{json,txt}`).
- `inxs_textorder.cjs <bank> <tsv>` (new): writes the core bank in spreadsheet source order (the section-1 hash list), 2,820 lines → `data/text/core_source_order.tsv`. Tag hashes are still unknown, so names are paired by source-order runs and by content, and then checked for an exact match in the text.
- `inxs_tables.cjs` (new): weapons (6 level columns, vendor price, Omega price, sale tier, raritanium grid size, mods), armour, hero, XP levels, economy, `level.csv`, difficulty, dynamic difficulty, skill points (trophy names and grades from `TROP.SFM`) → `data/tables/inxs_tables.{json,txt}`. Every weapon, armour and skill-point name was found verbatim in the US text.
- `inxs_arena.cjs` (new): Destructapalooza cups and prerequisites (`configure_challenge_select.lua`) and every `arenas/*.lua` challenge (name tag, layout, behaviour, first and repeat prizes, rounds, win conditions, per-difficulty variables), with block comments stripped → `data/tables/arena.{json,txt}`.
- `inxs_collect.cjs` (new): reads every region `instances.lua`, dedupes objects by TUID (regions repeat objects) and groups gold bolts, RYNO plans, raritanium crystals, vault keys, fossils, vendors, bolt cranks and grav targets → `data/tables/collectibles.{json,txt}`.
- `inxs_pkg.cjs` (new): lists and extracts a retail PKG (AES-CTR, public key).
- `data/tables/skillpoint_calls.txt`: every `unlock_skillpoint` call with file and line.

## 3. Levels and story order

| # | Folder | Planet, place (text) | Story beats | Ends |
|---|---|---|---|---|
| 1 | PRISON_TRANSPORT | Nebulox Seven prison ship | Vendra escapes; grav-leap to the Thug ship ("Leap for Your Life", `zone_gp_gameplay_phase03.lua:555`) | `switch_level("vendra_homeworld")`, phase03:567 |
| 2 | VENDRA_HOMEWORLD | Yerek, Meero Ruins | Grav Tether, Swingshot, Netherverse segments VH1–VH3, the orphanage | ship |
| 3 | BATTLE_ARENA | Kragg, Destructapalooza | Bronze cup (Jetpack), Silver cup (story), Gold cup (optional, needs Thram progress) | – |
| 4 | HAUNTED_CITY | Silox, Weeblesnog City | Jetpack, SkyTrain (Netherverse HC1), Neftin boss ("Sweet Justice", `zone_gp_hc_seg4_1.lua:727`) | – |
| 5 | SWAMP_WASTELAND | Thram, Hagrow Swampland | Hoverboots, demon horns and fossils, satellites, vault, truce with Neftin ("Shaky Truce", `zone_sw_gp_02.lua:1847`) | – |
| 6 | MERIDIAN_CITY | Igliak, Meridian City | Museum, Mr. Eye, Netherverse MC1 parts 1–2 during the fight, credits ("Cross the Streams", `zone_gp_p5_gameplay_mr_eye.lua:354`) | `set_current_level_complete()` |
| – | CLANK_PUZZLES | Netherverse | replay of the six Netherverse segments | – |
| – | LOBBY | menu | – | – |

- Order comes from `economy.csv` (the level order of its XP and bolt ranges) and from objectives. After Yerek, Kragg Bronze and the first part of Silox can be done in either order. `zone_gp_hc_seg1_4.lua:154` uses Kragg's completion flag as the point where the two paths rejoin.
- Gold cup needs PREREQ_PROGRESS LEVEL_SWAMP_WASTELAND (`configure_challenge_select.lua:45`). Platinum cup needs Challenge Mode (§10).
- `level.csv` per level: crate value 45 / 60 / 90 / 90 / 140 / 180 bolts (prison → Igliak). Challenge damage multiplier 7 / 3.5 / 4 / 4.5 / 3.5 / 3. Gold-bolt reward 100.

## 4. Weapons (`weapon.csv`, `vendor.csv`, `weaponupgrades.csv`, `mods.csv`)

Each weapon has six level columns: V1–V3 are the normal tier and V4–V6 the Omega tier. Text says the Omega version can be bought once a weapon is V3, and in Challenge Mode the vendor also asks for gold bolts (the vendor movie has a `goldBoltCost` field). Sale tier is the level where the vendor first stocks it.

| Weapon (Omega) | Price | Omega price | On sale | Ammo price | Grid cells (special) |
|---|---|---|---|---|---|
| Omniblaster (Dual Omniblasters) | given | 40,000 | start | 1 | 49 (7) |
| Fusion Grenade (Fusion Bomb) | given | 50,000 | start | 5 | 54 (9) |
| Temporal Repulsor (Quantum Repulsor) | 10,000 | 60,000 | Yerek | 1 | 56 (13) |
| Nightmare Box (Terrorizer) | 15,000 | 90,000 | Yerek | 2 | 59 (11) |
| Winterizer (Blizz-o-matic) | 30,000 | 180,000 | Kragg | 5 | 54 (6) |
| Mr. Zurkon (Zurkon Family) | 20,000 | 150,000 | Kragg | 5 | 65 (10) |
| Plasma Striker (Plasma Slayer) | 45,000 | 300,000 | Silox | 20 | 46 (9) |
| Nether Blades (Prog Blades) | 16,000 | 120,000 | Silox | 2 | 65 (12) |
| Vortex Grenade (Singularity Grenade) | 75,000 | 420,000 | Thram | 5 | 66 (12) |
| Warmonger (Peacemaker) | 70,000 | 360,000 | Thram | 20 | 60 (8) |
| Netherbeast (Netherfiend) | 85,000 | 480,000 | Igliak | 5 | 61 (6) |
| RYNO VII (Omega RYNO VII) | free once the 9 plan parts are handed to the Plumber | 1,000,000 | – | 1 | 67 (0) |

- 12 weapons: 9 bought, 2 given, plus the RYNO. Buying all 9 costs 366,000 bolts, and all 12 Omega versions cost 3,250,000.
- XP to reach each level, V1–V6: Omniblaster 0/40/100/100/190/415; Fusion 0/70/150/150/307.5/645; Repulsor 0/90/180/180/382.5/787.5; Nightmare Box and Zurkon 0/90/180/180/382/787; Winterizer, Plasma Striker and Vortex 0/120/240/240/510/1,050; Nether Blades 0/150/300/300/637.5/1,312.5; Warmonger 0/175/350/350/743.8/1,531.3; Netherbeast 0/200/400/400/800/1,600; RYNO 0/300/750/750/1,750/3,000. V4 always equals V3, so buying the Omega probably moves the weapon straight to V4 (EBOOT to confirm).
- Damage, V1→V6 (examples): Omniblaster 1→8, Warmonger 6→24 (alt 12→48), Netherbeast 5→30, Vortex 6→35, RYNO 1→11 (alt 30→90). All columns are in `inxs_tables.txt`.
- Raritanium grid: 709 buyable cells across the 12 weapons, in tiers A–D, each starting from a START cell. Special cells have Cost 0 in `mods.csv` and normal cells Cost 1. The `Cost` column is the raritanium price: 1 per normal cell, 599 for every normal cell on all 12 weapons, which matches the wiki per-weapon totals for 11 of 12 (systems.md C-DATA3).
- Wrench: damage 1, throw 1; it has a 7-cell grid. Grav Tether and Swingshot are gadgets. Leftover names with no vendor row: Pyro Blaster, Qwark Strike.

## 5. Armour (`armor.csv`, `vendor.csv`)

| Armour | Damage taken | Price | Sold |
|---|---|---|---|
| Nebulox | ×1 | – | starting armour |
| Thug | ×0.8 | 10,000 | Kragg |
| Terachnoid | ×0.65 | 70,000 | Igliak |
| Nether | ×0.5 | 1,500,000 | Challenge Mode only; shown as a teaser at Kragg |
| Volcanox | ×0.95 | – | pre-order bonus |

Single suits, with no separate pieces and no set bonuses. "Armored and Dangerous" says to buy all armour: three suits, 1,580,000 bolts. Whether the pre-order suit counts for that trophy is an EBOOT question.

## 6. Hero (`hero.csv`, `xp.csv`, `economy.csv`)

- 20 hero levels. Health is 10 at level 1 (0 XP) and goes up by 10 per level, up to 200 at level 20 (12,500 XP). Level 10 is at 3,000 XP. Full table is in `inxs_tables.txt`.
- `hero.csv`: NormalHealth 30, ChallengeHealth 20. These are probably base or nanotech scalars; how they combine with the XP table is engine-side. Hoverboot speeds are 22 / 32 / 38 and run speed is 9.2.
- `economy.csv` gives a minimum–maximum range per story level for XP, bolts and raritanium. Prison 0–130 XP, 0–13,000 bolts, 0 raritanium. Yerek 60–480, 8,000–51,000, 0–33. Kragg 210–870, 29,600–144,000, 17–84. Silox 390–1,260, 64,800–183,000, 36–129. Thram 560–2,160, 88,800–413,000, 53–170. Igliak 660–2,710, 111,200–543,000, 71–216. These look like rubber-band targets for drops.

## 7. Difficulty and Challenge Mode

**Names.** The text names three difficulties, Cadet, Hero and Legend, and has four descriptions; the fourth has no name. `difficulty.csv` has four columns: EASY, NORMAL, HARD, ULTRA.

| Parameter | Easy | Normal | Hard | Ultra |
|---|---|---|---|---|
| Enemy health | 0.9 | 1 | 1.1 | 4 |
| Enemy damage | 0.5 | 1 | 1.5 | 4 |
| Enemy projectile speed | 0.6 | 0.9 | 1.2 | 1.2 |
| Health drops | 1.5 | 1 | 1 | 1.5 |
| Ammo drops / ammo crate size | 1.5 / 2 | 1 / 1 | 1 / 1 | 1 / 1 |
| Bolt drops | 1.2 | 1 | 1 | 1 |
| Raritanium drops | 1 | 1 | 1 | 1.5 |
| Health crate size | 1 | 1 | 1 | 2 |
| Hero XP / weapon XP | 1 | 1 | 1 | 2 |
| Bolt reward size (scripted prizes) | 1 | 1 | 1 | 4 |
| Ally HP (Nightmare Box, Zurkon) / cover HP | 1 / 2 | 1 / 1 | 1 / 1 | 3 / 3 |
| Dynamic difficulty weight | 1 | 1 | 0.5 | 0 |

- Per-enemy speed and delay rows (Brawler, Shooter, Grenadier, Crawler, Fighter, Blade Ball, Sapper, Nether Wraith, Blop, Voltanoid, Rift Swarmer, Nether Shooter, Winged Demon, Neftin) make Hard faster than Ultra in places (for example Brawler telegraph 2 on Hard, 1 on Ultra).
- **Dynamic difficulty** (`dynamicdifficulty.csv`, steps 0–4): as the step rises (it reacts to the player struggling; the trigger is engine-side), hero damage rises up to ×1.3, aim assist up to ×1.3 and enemy speeds fall to ×0.8, while bolt, raritanium, hero XP and weapon XP drop to ×0.75. On Hard it is half strength, and on Ultra it is off.
- **What Ultra is.** No menu name, and Ultra's ×4 enemy stats with ×2 XP, ×4 prize bolts and ×1.5 raritanium do not fit a selectable difficulty. Scripts test DIFF.ULTRA in the Silox flooding section (eased after 12 deaths; after 6 on Hard) and in arena timers (To the Skies 60 s on Ultra). It is most likely the difficulty Challenge Mode runs at when started from a Legend save, or a cut mode; which one is an EBOOT question.
- Other scripted difficulty effects: Pest Control timer 60 / 40 / 30 s (Easy / Normal / Hard); Silox jetpack fuel 65 on Easy, 45 otherwise; most arena timers have Easy and Hard values (§10).

**Challenge Mode** (text and data):
- Starts a new campaign keeping weapons, upgrades, items and progression. Gadgets and planet coordinates are lost.
- Bolt multiplier: rises with kills and resets to ×1 when Ratchet is hit. The cap is engine-side; sources say ×10.
- Adds Omega weapons (bolts plus gold bolts), Nether armour (1,500,000) and the Platinum cup.
- `hero.csv` ChallengeHealth 20 and `level.csv` ChallengeDamageMultiplier (3–7 per level, highest on the prison ship) are its scaling inputs; the formula is engine-side.

## 8. Trophy logic (scripts)

Trophies are skill-point rows 000–022 in `skillpoint.csv`, numbered like the trophy IDs. Scripts award them with `unlock_skillpoint`; there is no separate trophy call. All 20 calls are listed in `data/tables/skillpoint_calls.txt`.

| Trophy | Grade | Logic | Evidence |
|---|---|---|---|
| Leap for Your Life | B | story | `prison_transport/zone_gp_gameplay_phase03.lua:555` |
| Sweet Justice | B | Neftin defeated | `haunted_city/zone_gp_hc_seg4_1.lua:727` |
| Shaky Truce | B | story | `swamp_wasteland/zone_sw_gp_02.lua:1847` |
| Cross the Streams | B | Mr. Eye dead | `meridian_city/zone_gp_p5_gameplay_mr_eye.lua:354` |
| A Walk in the Park / The Adventurer / The Legend | B / S / G | after the final scene, from `get_lowest_difficulty()`: Easy gives Park; Normal gives Park and Adventurer; Hard gives all three. Ultra has no branch | same file 360–375 |
| The Show Off | G | `is_in_replay()` at the same point, so finishing Challenge Mode at any difficulty | same file 378–379 |
| Thug Life / Rookie / Champion | B / S / G | Bronze, Silver, Gold cup completion | `battle_arena/arena.lua` 1765, 1779, 1782 |
| Vault Cracker | G | Thram vault opened | `swamp_wasteland/zone_sw_gp_02.lua:1167` |
| Into the Nether Region | S | end of the last Netherverse segment (MC1, during the Mr. Eye fight). Story-mandatory | `meridian_city/zone_gp_p5_clankpuzzles.lua:623` |

- **Difficulty trophies stack.** The lowest difficulty used during the run decides, and a Legend clear awards all three. Lowering the difficulty at any point lowers the result. Whether a run marked Ultra counts as Hard is not in the scripts; Ultra has no branch.
- **Engine-side** (no script call): In Case of Zombies (buy all weapons), Going Commando (one weapon to V6), Up Your Arsenal (all weapons to V6), Armored and Dangerous (buy all armour), Gold Rush (all gold bolts), Greed (1,000,000 bolts collected over the game), Your Worst Nightmare (scare one of every enemy type with the Nightmare Box), Precious Metal (200 raritanium collected over the game), Exterminator (Pest Control with only the Omniwrench), and the platinum.
- `skillpoint.csv` XAmount values on the trophy rows (for example 25 on Your Worst Nightmare, 33/42/37/85/78/73 on rows 006–011) repeat the Netherverse rows' numbers. They look like copy-paste values, not counts. The trophy text says every enemy type, not 25.
- **Exterminator.** Pest Control (`arenas/pest_control.lua`, Bronze slot 3) has no wrench-only flag in Lua; the check is engine-side. The Gold cup's Wrench-o-Rama is a different challenge and uses the wrench-only behaviour.

## 9. Skill points (`skillpoint.csv`)

There are 40 skill points: 18 Netherverse and 22 others. Names were paired by source order and checked verbatim in the text. Conditions are paraphrased.

| Skill point | Planet | CSV value (XAmount) | Scripted? |
|---|---|---|---|
| Master of the Netherverse Alpha–Zeta | Netherverse | finish segment 1–6 with at most 5 / 10 / 6 / 25 / 10 / 20 gravity changes | engine (puzzle scoring) |
| Clock Blockers Alpha–Zeta | Netherverse | finish segment 1–6 within 0:33 / 0:42 / 0:37 / 1:25 / 1:18 / 1:13 | engine |
| Untouchable Robot Alpha–Zeta | Netherverse | finish segment 1–6 without taking damage | engine |
| Assassin of Leisure | Yerek | 25 | engine |
| Drop Zone | Yerek | – | engine |
| Party Crasher | Yerek | 47 | engine |
| Droppin' Dropships | Yerek | – | engine |
| Knock 'Em Back | Kragg | 5 | engine |
| The Champion of Doom Canyon | Kragg | Doom Canyon in 60 s | engine |
| Snowman City | Kragg | – | engine |
| Vote Gumblebrick | Silox | – | `haunted_city/zone_gp_hc_seg2_1.lua:372`, `zone_gp_hc_seg5_1.lua:145` |
| Vandal | Silox | 41 windows | `haunted_city/global.lua:407–410` |
| Running on Empty | Silox | – | engine |
| Ramping up | Thram | 41 | engine |
| Jetpack Maverick | Thram | 15 | engine |
| Eye for an Eye | Igliak | – | engine |
| Dead like Disco | Igliak | 45 s | `meridian_city/zone_gp_p1_gameplay_6.lua:273` |
| Glass Ball Buster | Igliak | – | engine |
| Don't Try This at Home | Igliak | – | engine |
| For Cronk and Zephyr | any | – | engine |
| Galactic Marksman | any | 3 | engine |
| Tis the Season! | any | 10 | engine |
| Death Defying | any | 10 | engine |
| Keep on Moving | any | – | engine |
| Voltanoid Ninja | any | – | engine |

- For the 22 non-Netherverse rows this table keeps only the CSV planet and number. The conditions are the text descriptions (`data/text/core_source_order.tsv`, paired in `inxs_tables.json`); paraphrase them in the planet research files, not here.
- Text with no CSV row (not loaded, so not in the game): Netherverse "Eta" (segment 7) for all three series, Noise Disturbance, Single Stream, Star Struck, Docent's Worst Nightmare.
- The wiki gives 0:43 for Clock Blockers Beta. The CSV and the text both say 0:42; use 0:42.

## 10. Collectibles and other 100% items

**Gold bolts: 12.** 10 placed: Yerek 3 (`goldbolt_4`, `goldbolt_NGPlus_3`, `goldbolt_6`), Silox 3, Thram 2, Igliak 2 (`goldbolt_city_2`, `goldbolt_city_3`). 2 are arena prizes: Gargathon Hunter and Doom Canyon. The 01.01 update changes how `goldbolt_NGPlus_3` is hidden on Yerek (§13).

**RYNO VII plan parts: 9.** Nebulox 1, Yerek 1, Silox 2, Thram 2, Igliak 2, plus the Return of the Mangler arena prize.

**Raritanium.** Placed crystals: Yerek 11, Silox 11, Thram 7, Igliak 6 (35). **Final pass (2026-12-27):** Yerek is 12 crystal objects in 10 spots (`crystal_seg3_behind_grate` was missed by the name filter; crystals 5–7 sit together at the sewage pipe), from `tools/inxs_mobys.py` positions; Thram's 7 are placed by landmark in `source-notes/final-pass.md` item 10. Silox and Igliak not re-counted. Other sources:
- enemy drops (`economy.csv` ranges);
- arena first-time prizes (story cups 30, Platinum 22) and some repeat prizes;
- Netherverse and Thram rewards.

Precious Metal counts raritanium collected over the game (200), not held.

**Destructapalooza (Kragg): 4 cups, 20 challenges.** First-time prizes from the scripts, before the reward-size multiplier:

| Cup | Challenge | First prize |
|---|---|---|
| Bronze | Introductory Beating | 3,000 |
| Bronze | Mangled | 4,000 + 2 raritanium |
| Bronze | Pest Control (60 / 40 / 30 s) | 5,000 + 2 |
| Bronze | Blazebot Battle (boss) | Jetpack + 6,000 + 4 |
| Silver | To the Skies (90 / 80 / 65 / 60 s Easy/Normal/Hard/Ultra) | 5,000 |
| Silver | Put through the Grinder | 7,000 |
| Silver | Like a Flying Lombax | 9,000 |
| Silver | Zero Hour Blitz | 11,000 |
| Silver | Gargathon Hunter (boss) | gold bolt + 12,000 + 5 |
| Gold | Doom Canyon | gold bolt + 5,000 + 2 |
| Gold | Precision Shooter (Repulsor, infinite ammo) | 7,000 + 2 |
| Gold | Revenge of the Thugs | 9,000 + 2 |
| Gold | Wrench-o-Rama (wrench only) | 11,000 + 2 |
| Gold | Return of the Mangler | RYNO plan part + 13,000 + 2 |
| Gold | The Bigger They Are (boss) | Treasure Mapper + 20,000 + 7 |
| Platinum | Lightning Rounds | 15,000 + 3 |
| Platinum | Stay Frosty | 15,000 + 3 |
| Platinum | Cracking Time | 20,000 + 3 |
| Platinum | Kill Shot | 20,000 + 3 |
| Platinum | Iron Lombax (after the other four) | 40,000 + 10 |

- Inside a cup, each challenge needs the previous ones done (PREREQ_CHALLENGE_COUNT); Silver and Gold also need a cup-category flag, and Iron Lombax the other four Platinum challenges. Repeat prizes are 1,000–7,500 bolts or 1–2 raritanium.
- The wiki gives larger Silver and Gold prizes (To the Skies 8,000, Doom Canyon 13,000, The Bigger They Are 18,000) and ×4 Platinum prizes. The ×4 matches the Ultra bolt-reward size. The update does not change arena prizes (§13). Recheck one prize while playing.
- Cut challenges with scripts but no cup slot: Orb of Pain, Seeing Double, Pest Master, Comeback Tour, Two for One, Gift Wrapped, Scare Fest, It's a Stick Up, plus test challenges.

**Netherverse: 6 segments.**
- Yerek: VH1 (introduction), VH2 (path to the orphanage), VH3 (caves to Vendra).
- Silox: HC1 (SkyTrain station).
- Igliak: MC1 parts 1–2 (saving Vendra, during the Mr. Eye fight).

Each pays 1,000 bolts × reward size. All six replay from CLANK_PUZZLES. Text has "segment 7" placeholders only. There are no Clank puzzle rooms beyond these six.

**Thram** (`zone_sw_gp_02.lua`):
- Demon horns: 10 open the hoverboot purchase, 40 the jetpack fuel station, and 100 the Smuggler's last vault key. 20 demons × 3 horns + 40 fossils = 100; 40 fossils are placed. Horns sell for 500 bolts each.
- Vault: 6 keys (line 1123). 5 are placed, keys 2–4 from satellites 1–3, plus the Smuggler's key. The vault pays 20,000 bolts.
- Satellites pay 4,000 each. Find-the-bird pays 5,000, and the jetpack 1,000.
- All scripted rewards are multiplied by the bolt-reward size (`universal_global.lua`).

**Nightmare Box (Your Worst Nightmare).** `enemy.csv` lists 30 classes. Scare handling (`add_universal_transition_scared`) exists in the scripts of Blade Ball, Mr. Eye, Neftin, Creepy Crawler (and Crawler Egg), Nether Wraith, Shadow Shooter, Sinister Sapper, the four Thugs (Brawler, Fighter, Grenadier, Shooter; the arena Mangler uses the Brawler script), Voltanoid and Winged Demon. Shadow Brawler, Shadow Mortar, Rift Swarmer, Battery Bot and Wasp Minion have scripts without a scare state. That suggests about 13 scareable types, but the list that counts is engine-side.

**Other.**
- Cheats (Big Head, Big Weapon, Grief, Mirror, Unlimited Ammo, Unlimited Sprint), skins and concept-art packs are listed in the UI. Their prices and unlock rules are engine-side.
- The 01.01 text adds cloud save and "ChronoVault" raritanium transfer strings. These are online features with no trophy or 100% item.

## 11. Validation

| Check | Data | Cross-check |
|---|---|---|
| Trophies | 23 skill-point rows 000–022 | `TROP.SFM` 23, same order and names |
| Skill points | 40 rows (18 Netherverse + 22) | wiki 40 |
| Gold bolts | 10 placed + 2 arena = 12 | wiki 12 |
| RYNO plan parts | 8 placed + 1 arena = 9 | text and wiki nine |
| Arena | 4 cups, 20 challenges | wiki 20 |
| Fossils | 40 placed | script total 100 horns = 60 + 40 |
| Vault keys | 5 placed + Smuggler = 6 | `NUM_VAULT_KEYS` 6 |
| Weapons | 12 with Omega rows | wiki 12 |
| Armour | 5 rows, 3 for sale | wiki 5 |
| Names | every weapon, armour, skill-point and challenge name found verbatim in the US text | – |

## 12. Not decoded, and EBOOT-only questions

Answered from the 01.01 executable: §14 and `confirm-code.md`.

Ask the decrypted 01.01 EBOOT:

1. What ULTRA is. Does Challenge Mode use the ULTRA column, or Ultra only after a Legend save? Does a lowest difficulty of Ultra count for The Legend? The Mr. Eye script has no Ultra branch.
2. Omega purchase: the gold-bolt price, and whether buying sets V4 (V4 XP equals V3). Are the XP columns cumulative?
3. (Settled from `mods.csv`: 1 raritanium per normal cell. Confirm in play.)
4. Challenge Mode bolt-multiplier cap and step, and how ChallengeHealth and ChallengeDamageMultiplier apply.
5. Engine-side trophies: which weapons count for In Case of Zombies, Going Commando and Up Your Arsenal (is the RYNO in?); whether Volcanox counts for Armored and Dangerous; Greed (collected or held, and does the multiplier count?); Precious Metal (collected); the Nightmare Box class list; Exterminator's wrench-only check.
6. Netherverse skill-point scoring (gravity counter, timer, damage rule) and the 22 non-scripted skill points' counters.
7. Cheat, skin and concept-art prices and unlock rules.
8. Arena prizes: whether the bolt-reward size is applied anywhere else (the wiki's larger numbers).
9. Text-tag hash function.

## 13. Update 01.01 (`patch_01.psarc`)

Source: the owner's update PKG, read with `tools/inxs_pkg.cjs`, extracted to `source-notes/data/update/x0101` and `x01`. Script diff is in `data/update/lcdiff_disc_0101.txt` (tool `ffa_lcdiff.cjs`).

- **Contents.** 157 files: 127 `.lc` scripts (only bytecode), 14 UI movies, 15 core text banks, and 1 CSV (`objectives.csv`, one label tag changed). **No weapon, armour, difficulty, skill-point or economy CSV changed**, so §4–§9 numbers stand.
- **Scripts.** 30 changed; the rest were rebuilt with no change. The changes are bug fixes:
  - collision patches on Silox and Igliak, extra respawn checkpoints, and a fix for the Igliak Nether-general wave;
  - the Mr. Eye script adds a teleport and a hoverboot reset; the trophy branch is unchanged;
  - `arena.lc` loses one increment in the event registry; prizes are unchanged;
  - **Yerek gold bolt `goldbolt_NGPlus_3`** is taken out of the "hide the path to the orphanage" group, so the path script no longer hides it. On the disc it could stay hidden.
- **Text.** 12 new strings (cloud save, ChronoVault, news-report lines) and 5 rewordings.
- **EBOOT.** 01.01 `EBOOT.BIN` is a SELF (15,539,200 bytes); decrypted by the owner in RPCS3 and read in §14.

## 14. Executable (01.01)

The owner decrypted the installed 01.01 `EBOOT.BIN` in RPCS3 (`source-notes/data/eboot/0101/EBOOT.elf`). Full answers with addresses: `confirm-code.md`.

- **Q1 ULTRA** is a Challenge Mode layer, not a setting: every difficulty-scaled value is the chosen column × the dynamic factor × (in CM) the ULTRA column; CM enemy damage uses the level's ChallengeDamageMultiplier in place of ULTRA. Every CM run, any difficulty. The stored lowest difficulty only falls (options handler) and carries into CM; The Legend needs it at Hard.
- **Q2 Omega:** MegaPrice bolts + exactly 1 gold bolt; CM only, weapon owned and at V3. Weapon XP is one cumulative total; the Omega lifts the cap from V3 to V6, so the weapon is V4 at once.
- **Q3** The grid buy deducts `mods.csv` Cost: 1 per normal cell, 0 for specials.
- **Q4 Multiplier:** ×1 → ×10, m kills per step at ×m (45 kills to ×10), reset to ×1 on taking damage; multiplies loot bolts only. ChallengeHealth is the Legend health base (difficulty 2), not CM.
- **Q5 Trophies:** Zombies = own weapon ids 3–13 (no RYNO); Commando/Arsenal = any/all of ids 3–14 at V6 (RYNO in); Armored = Thug + Terachnoid + Nether; Greed and Precious Metal = lifetime totals collected, kept through CM; Gold Rush = 12 collected; Nightmare = 12 classes; Exterminator = Pest Control with no non-wrench hero damage.
- **Q6** Award sites found for all constant ids; checked conditions match the text. **Q7** Cheats and concept art: skill-point thresholds 2–40 as W, all skill points worth 1; skins not traced. **Q8** ×4 reaches arena first prizes and every scripted Lua reward (horn sales included), not arena repeat prizes. **Q9** skipped.

## 15. Databases

Machine-readable sources for a later generator (all in `source-notes/data/tables/`):

| File | Holds |
|---|---|
| `inxs_tables.json` | weapons (6-level stats, prices, Omega, sale tier, grid, mods), armour, hero, XP levels, economy, levels, difficulty, dynamic difficulty, 63 skill-point rows with names and trophy grades |
| `arena.json` | 4 cups, 20 challenges with prizes, conditions and per-difficulty variables |
| `collectibles.json` | placed gold bolts, RYNO plans, raritanium, vault keys, fossils, vendors, bolt cranks, grav targets per level, by TUID |
| `skillpoint_calls.txt` | every `unlock_skillpoint` call with file and line |
| `ffa_tables.json` | generic parse of all 25 CSVs |

No database has been generated into the pack yet.
