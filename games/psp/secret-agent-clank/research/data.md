# Game data — Secret Agent Clank (PSP), USA UCUS-98697 v1.01

Updated 2026-12-24 (Stage 2, game-data pass 1). Owner's UMD image, read on the owner's PC. Extracts, decoded tables and the text dump stay in `source-notes/data/` (git-ignored); decoders in `source-notes/tools/dec/` (git-ignored). Only names and numbers appear below; conditions are paraphrased.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `source-notes/data/disc/Secret Agent Clank (USA) (En,Fr,De,Es,It).iso`, 1,516,077,056 bytes, SHA-256 2996d702…909e688c | `data/hash.txt` |
| `SYSDIR/EBOOT.BIN` | encrypted `~PSP`, module `mcp`, header elf_size **413,393**, SHA-1 48466951… | header 0x0A, 0x28 |
| `SYSDIR/BOOT.BIN` | plain PRX, module `mcp`, **413,393 bytes** (= EBOOT elf_size), SHA-1 6b972a89… | `build.py` |
| `USRDIR/BIN/*.PRX` | `FRONTEND` + 30 level modules (`LEVEL_01`–`32`, no 06 or 12), module name `rcp1`, plain relocatable PRX, no symbols | `build.py`, `elfsec.py` |
| `CODE/HUD/DATA/LOCALDAT.BIN` | text bank, English block 2,599 records | `locdat.py` (SM decoder, unchanged) |

**Layout = Size Matters.** BOOT.BIN is the decrypted EBOOT and only a launcher: it holds the disc paths `FRONTEND.PRX`, `LEVEL_01`–`LEVEL_32.PRX` (including 06 and 12, which are not on the disc), `MODULES/RCPM.PRX` and `GLOBAL.WAD`. Each level PRX carries the whole engine plus its level code and the WAD path of its level. `LEVEL_01.PRX` SHA-1 242a05cc….

**Same data in every module** (`samecheck.py`): skill points, cheats, skins, per-level titanium bolt and Therm-Optic tables, multiplier, both health tables and caps, weapon rows, arena tables and level names are byte-identical in all 30 level PRXs; FRONTEND has only the weapon rows and level names. Addresses below are LEVEL_01 section addresses. The vendor switch (§5) is code and was read in LEVEL_01 only.

## 2. Tools

- From Size Matters, adapted: `prx.py`, `elfsec.py`, `rows.py`, `findseq.py`, `xref.py`, `mipsp.cjs` (`dis`, `xref`, `imm`), `callers.cjs`, `immoff.cjs`, `locdat.py`, `samecheck.py` (rewritten for SAC addresses).
- New: `build.py` (sizes, hashes, module names, WAD dir per PRX), `strs.py` (strings), `findval.py`, `hx.py`, `cstr.py`.
- Generator: `sac_tables.py <bin> <text_en.json> <out.json> <out.txt>` → `data/tables/sac_tables.json` / `.txt` (levels, skill points, cheats, skins, per-level collectibles, multiplier, health, all 40 gadget records with level rows and mods, vendor stock, Ratchet arena, Gadgebot and vehicle challenges). SM-only tools left in the folder unused: `tables.py`, `weapons.py`, `vendor.py`, `balance_port.py`, `gen_dbs.cjs`, `audit.cjs`.
- Level WADs (`ART/LEVELS/*/DATA/*.MB.WAD`) are compressed (engine log strings "Wad Decomp"); not decoded (§11).

## 3. Levels (level number = PRX number; names table 0x299CF8)

| Lv | Area (save name) | Module / WAD dir |
|---|---|---|
| 1 | Outside, Boltaire | LEVEL_01 `level01_museum` |
| 2 | Main Halls, Boltaire | LEVEL_02 `level01_timing` |
| 3 | Camera #12: Max-Security Cellblocks (prison) | LEVEL_03 `level01_prison` |
| 4 | Skyline Rooftops, Asyanica | LEVEL_04 `level02_skyscrapers` |
| 5 | Chapter 2: Larger Than Life (Qwark) | LEVEL_05 `level02_giant` |
| 7 | Countess's Villa, Glaciara | LEVEL_07 `level03_countess` |
| 8 | Ski Slopes, Glaciara | LEVEL_08 `level03_snowboard` |
| 9 | Camera #23: Mess Hall (prison) | LEVEL_09 `level03_cafeteria` |
| 10 | Azcotal Alley, Rionosis | LEVEL_10 `level04_carnival` |
| 11 | Mountainside Ascent, Rionosis | LEVEL_11 `level04_gondola` |
| 12 | Chapter 4: Suck and Jive (Qwark) | **no PRX**; LEVEL_11 holds Qwark and Suc-Vac code and the Jack boss skill points (inference: chapter 4 plays inside LEVEL_11) |
| 13 | Main Floor, casino | LEVEL_13 `level05_casino` |
| 14 | Camera 6: The Exercise Yard (prison) | LEVEL_14 `level05_yard` |
| 15 | High Stakes Room, casino | LEVEL_15 `level05_highstakes` |
| 16 | Secret Laboratory, Venantonio | LEVEL_16 `level06_lab` |
| 17 | Canals, Venantonio | LEVEL_17 `level06_race` |
| 18 | Chapter 6: Madam Butterqwark | LEVEL_18 `level06_qwark` |
| 19 | Mine Shafts, Fort Sprocket | LEVEL_19 `level07_foundry` |
| 20 | Galactic Bolt Reserve, Fort Sprocket (Gadgebots) | LEVEL_20 `level07_gadgebot` |
| 21 | Restricted Camera #4: Showers (prison) | LEVEL_21 `level07_shower` |
| 22 | Launch Pad, Spaceship Graveyard | LEVEL_22 `level08_graveyard` |
| 23 | Chapter 8: Saint Qwark | LEVEL_23 `level08_qwark` |
| 24 | The Quasar Fields (Giant Clank) | LEVEL_24 `level08_giantclank` |
| 25 | Riot Cam #9: Breakout! (prison) | LEVEL_25 `level09_escapeyard` |
| 26 | Dam's Edge, Hydrano | LEVEL_26 `level09_damrace` |
| 27 | Chapter 9: A Fictionful of Dollars! | LEVEL_27 `level09_qwarkdam` |
| 28 | Main Bulkhead Lock, Underwater Base (Gadgebots) | LEVEL_28 `level10_gadgebot` |
| 29 | Super Secret Base, Underwater Base | LEVEL_29 `level10_base` |
| 30 | Klunk's Villainous Lair | LEVEL_30 `level10_boss` |
| 31 | The HIG Treehouse | LEVEL_31 `HIGTreehouse` |
| 32 | credits | LEVEL_32 `HIGCredits` |

Vehicle levels: LEVEL_08, 17 and 26 share one vehicle code set (each carries all three levels' `SKP_NAME` strings). Confidence **high** (name table, WAD path in each PRX, `SKP_NAME(level_part,…)` debug strings agree with the skill point table).

## 4. Weapons and gadgets (records 0x270D28 + 0x74 × id; level rows +0x10..+0x2C, mod rows +0x30..+0x38)

Level row (0x54 bytes, name at +0x10): +0x18 prefix text ("Titan"/"Proto"), +0x1C suffix (V.2–V.4), +0x30 price, +0x34 XP to next level, +0x3C ammo price per unit, +0x40 max ammo, +0x44 ammo pickup. Eight rows per upgradable weapon: V1, V.2, V.3, V4 (new name, XP 0), then Titan/Proto V1–V.4 (last XP 0). XP is per level as in Size Matters (same engine; not re-traced).

| Id | Weapon (V1 → V4) | V1 price | XP V1→2 / 2→3 / 3→4 | Titan/Proto row price | Titan/Proto XP per level | Max ammo V1 → V4 → top | Ammo unit price (V1 → Titan) |
|---|---|---|---|---|---|---|---|
| 2 | Dual Lacerators → Dual Vindicators | 0 | 5,000 / 10,000 / 10,000 | Titan 400,000 | 8,000 | 80 → 90 → 90 | 5 → 15 |
| 3 | Shard Gun → Shard Cannon | 0 | 5,000 / 10,000 / 10,000 | Titan 200,000 | 8,000 | 25 → 40 → 40 | 16 → 50 |
| 4 | Bee Mine Mk. II → Killer Bee Mine Mk. II | 0 | 3,500 / 7,000 / 8,000 | Titan 400,000 | 8,000 | 8 | 50 → 150 |
| 5 | Shock Rocket → Shock Barrage | 55,000 | 2,500 / 5,000 / 7,000 | Titan 600,000 | 8,000 | 16 → 35 → 35 | 25 → 75 |
| 6 | Walloper → Marauder | 0 | 5,000 / 10,000 / 10,000 | Titan 200,000 | 8,000 | 30 | 13 → 40 |
| 7 | Plasma Whip → Plasma Cord | 35,000 ¹ | 2,500 / 5,000 / 7,000 | Titan 400,000 | 8,000 | 35 | 10 → 30 |
| 8 | Pork Bomb Gun → Meat Mortar | 35,000 ¹ | 3,500 / 7,000 / 8,000 | Titan 400,000 | 8,000 | 18 → 20 → 20 | 22 → 65 |
| 9 | Mine Launcher → Ordnance Launcher | 0 | 4,000 / 9,000 / 10,000 | Titan 600,000 | 8,000 | 20 | 20 → 60 |
| 10 | RYNO → RYNOCERATOR | **2,000,000** | 14,300 each (4 levels, no Titan) | — | — | 30 → 50 | 5,000 |
| 11 | Tie-A-Rang → Whirlwind Throwtie | 0 | 6,000 / 8,000 / 10,000 | Proto 400,000 | 10,000 | 16 → 64 → 64 | 10 → 30 |
| 12 | Cufflink Bomb → Wrist Mortar | 0 | 5,000 / 7,000 / 9,000 | Proto 400,000 | 10,000 | 8 → 12 → 12 | 50 → 150 |
| 13 | Tanglevine Carnation → Kudzu Tangle | 0 | 4,000 / 7,000 / 9,000 | Proto 400,000 | 8,000 | 8 → 12 → 12 | 50 → 150 |
| 14 | Holo-Knuckles → Hardlight Fist | 23,000 | 5,000 / 7,000 / 9,000 | Proto 200,000 | 9,000 | 40 → 60 → 60 | 8 → 16 |
| 15 | Blowtorch Briefcase → Hellfire Haversack | 0 | 3,000 / 5,000 / 8,000 | Proto 200,000 ² | 9,000 | 30 | 10 → 30 |
| 16 | Thunderstorm Umbrella → Lightning Rod | 30,000 | 3,000 / 5,000 / 8,000 | Proto 600,000 ² | 8,000 | 16 → 28 → 28 | 25 → 75 |

¹ Plasma Whip and Pork Bomb also carry 55,000 on their V.2 and V.3 rows; every other weapon has 0 there. ² The V4 row carries 50,000 here, not the Proto price; on all other weapons the V4 row repeats the Titan/Proto price (SM read the V4-row price as the Titan price). What the vendor charges for the Titan/Proto step was not traced. V1 price 0 = given, not bought.

**Other gadget records.** 17 Blackout Pen (ammo 8), 18 Hypno-Watch 23,000 (ammo 3), 19 Qwark's Blaster, 20 Suc-Vac 3000, 21 Giant Qwark's Blaster (Qwark-only, not in the vendor); 22 Hypershot 5,000, 23 PDA 15,000, 24 Holo-Monocle, 25 Therm-Optic Shades, 26 Agency PDA 35,000 (type 1 gadgets); 27 Slim Cognito's Bolt Extractor, 28–31 wrench mods Fire-Bomb, Triple Wave, Shock Crystal, Wild Burst, 32 Jet Boots, 33 Omni-Key, 34 Map-O-Matic 50,000, 35 Bolt Grabber 30,000, 36 Box Breaker 20,000, 37 Download Clank Fu Kick 7,000, 38 Download Clank Fu Hot Foot 10,000, 39 Download Hot Foot 2.1 Beta 200,000 (type 3 items). Id 1 = OmniWrench 10K.

**Weapon mods** (mod rows 0x28 bytes, price +0x24; key table 0x270CAC):

| Weapon | Mods (price) |
|---|---|
| Dual Lacerators | Seeker 15,000; Hunter 10,000 |
| Shard Gun | Icy Halo 10,000; Charge-Up 50,000 |
| Bee Mine Mk. II | Explosive Nature 15,000; Killer Honey 15,000 |
| Shock Rocket | Static Charge 25,000; Taser 35,000 |
| Walloper | Lightning Speed 10,000; Earthquake 0 (arena prize) |
| Plasma Whip | Flame Trails 35,000; Fire Snake 25,000 |
| Pork Bomb Gun | War Pigs 25,000; Tasty Pigs 25,000 |
| Mine Launcher | Ordnance 20,000; Persistence 15,000 |
| Blowtorch Briefcase | Molten Bolt 100,000 |
| Thunderstorm Umbrella | Xeno's Capacitor 100,000; Thundercloud 200,000 |

Confidence: names, prices, XP, ammo **high** (direct rows, identical in all modules); Titan/Proto purchase path and the stray row prices **open**. Which character uses which weapon is not a field that was identified; the prefix (Titan vs Proto) is the only split in the rows.

## 5. Vendor stock (switch L01 0x111B8 on current level, jump table 0x181768)

Every case falls through to the end, so the stock is **cumulative**: on level N the vendor lists everything first offered on level N or earlier. `0x1DC38(gadget,1)` lists an item, `0x1DB24(gadget, mod key, 1)` a mod; one entry is guarded by the "beaten or replay" test `0x20818`.

| First offered on level | Added |
|---|---|
| 1 | Holo-Knuckles; **RYNO (only after the game is beaten / in a replay)** |
| 3 | Lightning Speed Mod, Icy Halo Mod |
| 4 | Seeker Mod, Hunter Mod |
| 9 | Ordnance Mod |
| 10 | Agency PDA, Persistence Mod |
| 11 | Hypno-Watch |
| 13 | Pork Bomb Gun, Killer Honey Mod |
| 14 | Explosive Nature Mod |
| 16 | Thunderstorm Umbrella, Plasma Whip |
| 19 | Shock Rocket, Bolt Grabber |
| 21 | War Pigs Mod |
| 22 | Tasty Pigs Mod, Fire Snake Mod, Static Charge Mod |
| 25 | Flame Trails Mod, Taser Mod |
| always (0xF7BC) | Clank Fu Kick; Hot Foot once Kick is owned and (beaten / replay, or global 0x299ED0 ≥ 16, probably the level number); Hot Foot 2.1 once Hot Foot is owned and beaten / replay |

Not in the vendor code: Charge-Up, Earthquake, Molten Bolt, Xeno's Capacitor, Thundercloud mods, Map-O-Matic, Box Breaker, Hypershot, PDA (several are arena prizes, §9; the rest are probably level pickups, `WeaponPickup` objects in the WADs, which have a `replayMode` flag). Whether Ratchet and Clank see one list or a filtered one was not traced. Confidence **medium-high**.

## 6. Health and hero levels (records {level, cumulative XP, max health}; reader L01 0x20060)

Hero type at hero data +0x44: 0 = Ratchet (LEVEL_03 struct), 1 = Clank (LEVEL_01 struct). The cap index is 0 on a first playthrough and 1 once the replay count (game +0xED4) is ≥ 1.

| Hero | Table | Start | Story cap | Replay (Challenge Mode) cap |
|---|---|---|---|---|
| Ratchet | 0x2726C8, caps 0x272A1C {41, 71} | 20 | level 40, 150,000 XP, **60** | level 70, 333,600 XP, **90** |
| Clank | 0x272374, caps 0x272A24 {46, 71} | 15 | level 45, 241,700 XP, **60** | level 70, 469,200 XP, **85** |

+1 max health per level. Confidence **high** (tables + reader; type mapping read from the two hero structs).

## 7. Challenge Mode ("replay") rules

| ID | Rule | Evidence | Confidence |
|---|---|---|---|
| CM-1 | Offered after the final boss: replay in Challenge Mode keeping all weapons, bolts and skill points, or warp back before the boss. | text 485–487 | high |
| CM-2 | Replay count = game +0xED4 (save screen "Replay Count"), +1 by the credits module (L32 0x19440). | code | high |
| CM-3 | **Corrected in §13:** `0x20818` = replay count ≥ 1 **and** var 0x4A clear (Challenge Mode only). First reading: game var 0x4A set, or replay count > 0. It gates the multiplier, the RYNO and Hot Foot 2.1 in the vendor, several skin listings and the Therm-Optic counter. | code | high |
| CM-4 | **Bolt multiplier** var 0x4D (cap **×12**), kill counter var 0x4E; kills needed ×1→2: 1, →3: 1, →4: 2, →5: 3, →6: 3, →7: 5, →8: 5, →9: 6, →10: 6, →11: 8, →12: 10 (50 kills). Same thresholds as Size Matters. Reset on damage not re-traced. | 0x20AC8, table 0x27233C | high (thresholds), medium (reset) |
| CM-5 | Health caps rise (§6). | 0x201A0 | high |
| CM-6 | Titan/Proto weapon rows exist (§4); purchase path not traced. | rows | medium |
| CM-7 | Skill point "Min Maxing" needs 1,075 points, 1,550 in Replay Mode (game text). | text | high |

**Hardcore Mode** (excluded): cheat id 7, unlocked at 65 skill points (§9), enabled flag = bit 7 of game +0x8E0 (cheat test `0x22A64`). One life (text 491); beating it offers a special save (text 607) and message (text 490). Effects not traced. Not routed (owner rule).

**Bolt cap:** not found. The bolt display code clamps to 99,999,999 (L01 0xC5600) and shrinks the HUD font above 9,999,999 (0x7C708); no clamp was found in a bolt-add path (not searched exhaustively).

## 8. Skill points (table 0x285FD8, 65 × {index, condition<<16 | name, icon, level<<16 | planet text})

**65 skill points.** Two more names exist in the text bank with no row (Spelunking, Security Knockdown). Cheats count the set bits in game vars 0x18–0x21.

| Lv | Skill points (condition, paraphrased) |
|---|---|
| 1 | Furious Fists Of Fury (melee only); Silent Night (stealth-take down every guard) |
| 2 | Pyrrhic Victory (take damage only in the last segment); Triple Platinum Record (no missed button presses) |
| 3 | Stainless Steel (no damage in the Mega Challenge); Playing With Fire (5 enemies into Molotov cocktails) |
| 4 | Speed Demon (Rescue Clank! under 1:25); Robot Finds Ninja (all stealth kills); Perfect Chrome Finish (Rescue Clank! with no Gadgebot damaged); Black Tie Affair (Tie-A-Rang only); Like The Wind (no hits) |
| 5 | Inverse Ninja Law (99 ninjas); Blaster Overload (boss without the regular blaster) |
| 7 | Perfect Tango (no missed buttons) |
| 8 | Black Diamond (no obstacles hit); Smooth Moves (15 enemies killed by friends); Ringleader (all rings, Go for the Gold) |
| 9 | Empty The Warrens (over 89 kills in Tyhrranoid Recycling); Antaeus (Mega Challenge without jumping) |
| 10 | Master of Disguise (disguise every time the Kingpin is suspicious); Trash Talk (trashcan lures); Deadly Hands (all guards before the fourth cart) |
| 11 | Steel Rain (10 Henchbots off the gondolas); 52 Card Pickup (finish Jack with cards); Dress For Success (Jack hit by 3 of his hats) |
| 13 | Beat The House (20 stealth kills) |
| 14 | Indian Burn (10 dodgeball kills); The Law Can't Touch Me (Mega Challenge, never hit by yard guns) |
| 15 | Lucky Sevens (77,700 points in the timing segment); A Gadgebot Stands Alone (never revive in either Gadgebot arena) |
| 16 | All Slime Must Burn (amoeboids by melee and Blowtorch only); Ramming Speed! (10 amoeboids rammed with an engine block) |
| 17 | Evasive Maneuvers (dodge 8 torpedoes); Deep Six (no seeking-mine hits); Wake Of Destruction (destroy everything); Ringmaster (all rings, Threading the Needle) |
| 18 | Twinkle Toes (5-chain butterfly bounce); Magnum Opus (opera with no hits); Sold Out (150,000 box office) |
| 19 | With Interest (5 Static Midges by Bolt Thief friendly fire); Androids In Disguise (stealth-kill 2 disguised Doppelgangers while disguised) |
| 20 | Vault Vault (main challenge under 8:25); El Día de los Muertos (Static Midge helmet on all three Gadgebots) |
| 21 | Ruba-Dub Club (wrench only on the Amoeboid king); Modesty (never lose the towel in the Mega Challenge) |
| 22 | It's A Delicacy Somewhere (every mature spore); Revenant (clear the salvage yard unseen before the last door) |
| 23 | Punchy (pirates by punches only); Sour Victory (Kudzu Monster with lemons only) |
| 24 | Min Maxing (1,075 points; 1,550 in replay); I Kill the Rock (all 3 Mega Rock dreadnoughts) |
| 25 | Whip It Good (40 Plasma Whip kills); Hanging Judge (main challenge with no escapes) |
| 26 | Yeeee Haaaaaw! (roll off a cliff); Offensive Driver (timed challenge with 60 s left); Slippery Slope (5 oil slicks in one life); Ring Around the Rosie (all rings, Driving Test) |
| 27 | He Cleans Pools, Too! (20 kills with one lawnmower); Perfect Mirror (no leaks) |
| 28 | Cereal Decoder Ring (Knockin' on Klunk's Door under 4:30) |
| 29 | l33t h4XX0r (no failed Omni-Key puzzles); Rust Proof (never fall in the water); I'm Not There (never seen) |
| 30 | Turn The Tables (4 takedowns on Klunk, never taken down); A Pretty Good Likeness (beat Klunk without damaging Robo-Ratchet) |

Validation: the level field agrees with the per-PRX `SKP_NAME(…)` debug strings, and the challenge-related ones point at the right challenge levels (Rescue Clank! on 4, Go for the Gold on 8, Tyhrranoid Recycling on 9, Vault on 20, Knockin' on Klunk's Door on 28). Confidence **high**.

## 9. Collectibles, extras and challenges

### Cheats (table 0x284CFC, 14 × {name, skill points needed, icon, id}; check L01 0x8C230)

| SP | Cheat | SP | Cheat |
|---|---|---|---|
| 4 | Big Headed Clank | 28 | Expat Exchange |
| 8 | Big Headed Ratchet | 32 | Bolt Confusion |
| 12 | Mirrored Levels | 40 | Pumpkin Heads |
| 16 | Weapon Switching | 45 | Snowman Heads |
| 20 | Big Headed Enemies | 50 | Kapow |
| 24 | Super Bloom | 65 | Ratchet Pack; **Hardcore Mode** |
| 26 | Old Timey | | |

The code compares the skill point count with field 2 (unlocked when count ≥ value). "Climb the Treehouse" has a name but no row; its unlock was not found. Confidence **high**.

### Titanium bolts and skins

- **23 titanium bolts.** Per-level counts (table 0x272244, read by 0x208D4; found flags in game vars 0x28+, 4 per level): Lv1 2, Lv3 1, Lv4 1, Lv9 1, Lv10 3, Lv11 1, Lv13 1, Lv14 1, Lv16 2, Lv19 3, Lv21 1, Lv22 4, Lv25 1, Lv29 1. The five prison levels' single bolt is each arena's Mega Challenge prize (§ arenas). Placements of the other 18 are in the compressed WADs. Balance = game var 0x37 (+1 per bolt, spent by 0x20A38).
- **Skins** (groups 0x285F0C; records {id, titanium-bolt cost, name}; listing switch 0x8D39C; owned bits game +0x199D4, defaults 0x00220401):

| Character | Skin (titanium bolts) |
|---|---|
| Ratchet | Prison Scrubs (default); Towel 2; Robo-Ratchet 2; Kung Fu Ratchet 2; Zombie Ratchet 1; Dan 3; Tropical Vacation, Ratchetzilla, Plundering Pirate Captain, Super Incognito (0, given together when a Size Matters save is found, `0x8D1BC`) |
| Clank | Suit (default); Cowboy 2; Klunk 2; 70s Clank 1; Cop Clank 1; Blender 2; Zoni (0, button code) |
| Qwark | Regular (default); Cowboy 1; Maid Qwark 2; Lucha Libre Qwark 2 |

Buying a Qwark skin also sets its twin in a fourth identical group (ids 21–24, `0x8D340`), so it is paid once. **Total cost 10 + 8 + 5 = 23 = the titanium bolt count.** Listed only after a condition: Towel, Clank Cowboy, Qwark Cowboy (a story flag, or beaten / replay), Robo-Ratchet and Klunk (beaten / replay), the four SM skins (SM save), Zoni (code). Confidence **high** (costs, code paths); story flags unnamed.

- **Codes** (pad input checked every frame by the in-game update, 0x13F98): **Zoni skin** = Left, Left, Right, Up, Down, Down, Cross (table 0x272AF0, `0x22DA4`). **Dallas Chalice** = Up, Up, Down, Down, Left, Right, Left, Right (table 0x272B14, `0x22E84`), only while game var 0xCB is set and 0x4A is not; shows "Dallas Chalice Activated!". Which screen accepts them was not traced.

### Therm-Optic targets ("alien codes")

`ThermOpticTarget` objects, found flags in game vars 0x38+ (table 0x2722C0): **27**, 3 each on levels 1, 4, 10, 11, 13, 16, 19, 22, 29. The Therm-Optic Shades class shows a "%d/%d" counter only when the game is beaten / in a replay (0x83D58) and a help message ("All Alien Codes") when a level's set is complete; a "Hidden World?" message follows. Reward for all 27 not traced. Confidence: counts **high**, replay-only **medium**.

### Ratchet arena challenges (records 0x2735BC + arena × 0x180 + n × 0x30; reward = {type, value, gadget, mod key} at +0x14)

5 arenas × 5 = **25**. Prerequisites in the record (challenge 1 open first). Type 0 = bolts, 1 = weapon mod, 2 = item, 3 = titanium bolt.

| Arena (level) | 1 | 2 | 3 | 4 | 5 (Mega) |
|---|---|---|---|---|---|
| Max-Security Cells (3) | Karmic Beatdown: Fire-Bomb Wrench Mod | No Shelter: Charge-Up Mod | Past Due: Earthquake Mod | Speak Softly And…: Shock Crystal Wrench Mod | Titanium Bolt |
| Mess Hall (9) | Nails For Breakfast: Slim Cognito's Bolt Extractor | Tyhrranoid Recycling: 9,000 | It's Raining Phlegm!: 10,000 | Meatloaf Tuesdays: 11,000 | Titanium Bolt |
| Exercise Yard (14) | Last One Picked For Dodgeball: 10,000 | Steel Is Steel: Wild Burst Wrench Mod | Pumping Iron. Molten Iron.: 10,000 | Great Balls Of Fire!: 12,000 | Titanium Bolt |
| Showers (21) | No good deed goes unpunished.: PDA | Cover Your Shame!: 11,000 | Didn't need to see that!: 12,000 | It's a Dry Heat: 14,000 | Titanium Bolt |
| Prison Breakout! (25) | Catch-as-Catch-Can: Triple Wave Wrench Mod | Amoeboid on a Pole: 12,000 | Iron Man: 13,000 | Triple Threat: 15,000 | Titanium Bolt |

Mega prerequisites: 2, 3, 4 (Showers: 4 only). Item, mod and titanium-bolt prizes also carry a bolt value (6,000 / 8,000 / 10,000 / 12,000 / 14,000 per arena), probably paid when the prize is already owned (the reward builder L03 0x289E0 checks ownership); not confirmed. Three more numbers per record (e.g. 6,500 / 3,500 / 1,000) are the story XP pool, the Challenge Mode XP pool and a 1,000 drop-bolt pool, each ×0.25 once the challenge is won (§13); not time limits. Validation: arena → level is consistent with the titanium bolt table (exactly 1 on 3, 9, 14, 21, 25), skill points Stainless Steel, Antaeus, Empty The Warrens, The Law Can't Touch Me, Modesty, Hanging Judge sit on those levels. Confidence **high** for prizes.

### Gadgebot and vehicle challenges (bolt prizes)

| Level | Challenges: bolts | Table |
|---|---|---|
| 4 (Gadgebots) | Rescue Clank! 4,000; Working Down 5,000; Great Divide 5,000 | names 0x284684, bolts 0x299C28 (keyed by level) |
| 20 (Gadgebots) | Vaultbreakers 0; Dark Helmet 9,000; Go Long 9,000 | |
| 28 (Gadgebots) | Knockin' on Klunk's Door 12,000; Mission: Possible 12,000 | |
| 8 (snowboard) | Villa Escape 7,000; Black Diamond 7,000; Go for the Gold 7,000 | 0x299CA0 |
| 17 (hydrofoil) | Great Escape 9,000; Speedboating 10,000; Threading the Needle 13,000 | |
| 26 (car) | Chasing a Lead 12,000; Rush Hour 12,000; Driving Test 18,000 | |

**8 Gadgebot + 9 vehicle challenges.** Record layout read from code (stride, completion var); the bolt fields and the name order inside a level are inferred from layout. Text 4603/4640 confirm bolt prizes. Confidence **medium-high**.

## 10. Counts for the 100% scope (from data)

Skill points 65 · titanium bolts 23 · skins 21 distinct (3 defaults, 13 bought for 23 bolts, 4 from a Size Matters save, Zoni by code) · cheats 14 (+ Treehouse) · Ratchet arena 25 · Gadgebot 8 · vehicle 9 · Therm-Optic targets 27 · weapons 14 upgradable to Titan/Proto + RYNO (4 levels), 19 mods.

## 11. Not decoded, and why

| Item | Status |
|---|---|
| Titanium bolt placements (18 outside the arenas), Therm-Optic target placements, weapon pickups | Level WADs are compressed; codec not decoded. Counts per level are known. |
| Titan/Proto purchase (where, which price row) | Rows read; vendor UI path not traced. |
| Treehouse unlock ("Climb the Treehouse") | Name only; no cheat row, trigger not found. |
| Reward for all 27 Therm-Optic targets | Messages found, reward not traced. |
| Story flags behind Towel / Cowboy listings (vars 0xB3, 0x08, 0x10) | Answered (§13). |
| Bolt cap | Only display clamps found. |
| Multiplier reset on damage | Not re-traced (true in SM). |
| Ratchet arena extra numbers, prize bolt value on item prizes | Extra numbers answered (§13: XP and bolt pools). Prize bolt value not traced. |
| Weapon owner (Ratchet vs Clank) | No field identified. |
| Hardcore effects | Excluded; only flag and texts. |

## 12. Open questions

1. ~~Are the Therm-Optic targets (and the shades) only present in Challenge Mode, and what do all 27 give?~~ **Answered:** shades from a Challenge Mode drop box on Boltaire's slope before the first stealth section; all 27 open the HIG Treehouse (S004 C44-53; S005 L826-835, L1031-1034).
2. ~~Where are the 18 non-arena titanium bolts?~~ **Answered:** S001 + W01 (stages.md §B).
3. ~~Titan/Proto upgrade price actually charged~~ **Answered:** the V4-row price; Blowtorch and Umbrella Protos 50,000, all other S005 prices equal their rows (S005 L362-1721, L539, L604). Var 0xCB / 0x4A reading for the Dallas code revised too: the code works in Challenge Mode after the Treehouse Chalice (S005 L1029-1071; Q01 L30-34), so 0x4A is not a plain "game beaten" block on it.
4. ~~Does var 0x4A make the multiplier and RYNO available before starting Challenge Mode?~~ **Not needed:** S005 lists them only as Challenge Mode gains (L2201-2211) and the route buys them there. Untested.
5. Do the Ratchet arena prizes pay bolts when replayed or in Challenge Mode? Open. CM clears every win (§13), so a first CM win is a first win again; the prize path itself was not traced. Covered by the CM money measurement (rates.md §5), not a route fact.

## 13. Confirm pass (2026-12-24)

Findings with addresses are in `confirm-code.md`. New data facts:

| Item | Fact | Evidence | Confidence |
|---|---|---|---|
| Game var API | Byte vars at game + 0x4E0 + id. L01: getvar 0x1F5DC, setvar 0x1F664, getbit 0x1F690, setbit 0x1F6B4, 16-bit get/set 0x1F704 / 0x1F72C (other modules shifted). Skill point n = var 0x18 + n/8, bit n%8. | code | high |
| `0x20818` (correction to CM-3) | True only when replay count ≥ 1 **and** var 0x4A is clear. Var 0x4A is set on the Hardcore prompt path (L01 0x20FAC via 0x22798) and cleared after the final boss. On a first run, the skin, RYNO and Hot Foot 2.1 listings gated by it stay closed until Challenge Mode. | L01 0x20818, 0x2085C | high |
| Lucky Sevens | Score == 77,700 exactly. Checked once in the end state after 4.0 s. Hit = +100 × min(streak/4 + 1, 20); a miss resets the streak and keeps the score. | L15 0xC9344, 0x118C74, 0x118DA0 | high |
| Clip-seen bits | Vars 0x00–0x13: 16 bits per planet (var 2p − 2, bit = clip letter); copy at 0x7C + 2p. Planet = (level − 1)/3 + 1. | L01 0x1E7A4, 0x1ED04 | high |
| Skin flags | Towel = var 0xB3 bit 1 = first Showers challenge won. Clank Cowboy = clip 05D seen (played in L15). Qwark Cowboy = clip 09E seen (played in L27). All open before the credits. | L21 0x29E88; L15 0x1047B0; L27 0xBFE18 | high / medium-high |
| Arena entry table (0x27351C, 0x20 each) | {case text, first name, first desc, var A, won-var base, flag var, bit "first won", bit "all won"}. Won var for challenge n = base + n (0x54, 0x5C, 0x64, 0x6C, 0x74). | L21 0x286E4, 0x29E38 | high |
| Arena record +0x24/+0x28/+0x2C | Story XP pool / Challenge Mode XP pool / 1,000 drop-bolt pool, split across the enemies; **×0.25 if the challenge is already won**. | L21 0x28D0C–0x28E2C, 0x2921C, 0x2935C | high |
| Challenge Mode start | Zeroes all vars, keeping 0x18–0x20, 0x28–0x47, 0x4B, 0x4C, 0x7C, 0xAA, 0xC4, 0xCB, 0xCD, 0xCE and 0x7E–0x95. Arena, Gadgebot and vehicle completions are cleared. | L32 0x19C48 | high |
| Save files | 5 (`UCUS98697` DATA0–DATA4). Auto-save trigger points not found. | BOOT 0xF004 | medium-high |
| Treehouse | No skill point var writes in L31. The skill list reads only the bits plus an unwritten debug byte (0x2863F0). | L31 scan; L01 0x8ECB4 | medium |
| Gadgebot records | {level, var, var, count, bolts}; no objective data. | L01 0x299C28 | high |
| Klunk | Taunts below 90/75/60/50/40/25% health; clip 10C plays once at ≤ 50%. | L30 0xE9530, floats 0x288458 | medium |

§11 updates: "Ratchet arena extra numbers" is now answered (XP and bolt pools). "Story flags behind Towel / Cowboy listings" is now answered (above). Still open: auto-save points, Restart Challenge XP, Gadgebot objectives and timers (level files), Klunk attack states.
