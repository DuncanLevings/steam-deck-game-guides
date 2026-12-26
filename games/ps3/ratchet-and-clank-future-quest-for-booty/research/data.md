# Game data — Ratchet & Clank Future: Quest for Booty (PS3), Europe BCES00301 disc v01.01

Updated 2026-12-25 (Stage 2, game-data pass 1). This comes from the owner's Redump disc image and disc key, read on the owner's PC. Decrypted files, extracts, decoded tables and text dumps stay in `source-notes/data/` (git-ignored), and the scripts are in `source-notes/tools/` (git-ignored). Only names and numbers appear below, and conditions are paraphrased. The engine and file formats are the same as Tools of Destruction (ToD), and its `research/data.md` was the model for this pass.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `source-notes/data/disc/*.iso`, 5,202,051,072 bytes, SHA-256 5983b3f0…8146cbd4 | `data/hash.txt` |
| `PARAM.SFO` | BCES00301, VERSION 01.01, APP_VER 01.00 (intake), MD5 5ddfbd66… | `data/x/PARAM.SFO` |
| `USRDIR/EBOOT.BIN` | 10,065,216-byte SELF (`SCE\0`), SHA-256 cd1ecf78…5759a6. Still signed | disc copy signed; a decrypted copy was read (§12) |
| `PACKED/GAME/GLOBAL_CACHED.PSARC` | zlib PSARC with 1,396 entries: 8 designer CSVs plus their Lua readers, **129 level scripts as plain `.lua` beside the shipped `.lc`**, text banks in 15 languages, Anark menus, 15 cinematics | `data/global_cached.list`, `data/gc/` |
| `GAME.PSARC`, `GLOBAL_UNCACHED.PSARC` | a TOC each, nothing else | `data/GAME.list` |
| `LEVEL_CACHED.PSARC` × 5 | 51 entries each: `gameplay.dat`, `main.dat`, `vertices.dat`, `textures.dat`, `collision.dat`, sound, `dialogue.<lang>.pkg`, lipsync | `data/<LEVEL>_LEVEL_CACHED.list` |
| `LEVEL_UNCACHED.PSARC` × 5 | streaming sound and dialogue audio only | `data/<LEVEL>_LEVEL_UNCACHED.list` |

The level PSARCs were extracted only for `gameplay.dat` and `dialogue.{us,gb}.pkg`, into `data/lv/<LEVEL>/`. Geometry, textures and audio were left packed. The shipped Lua 5.0 bytecode (4-byte little-endian floats) was checked against the `.lua` sources: all 129 have a `.lc`, and spot values (Smuggler prices 10,000, 12,500 and 50,000, `talwynfree`, `complete_game`) are present in the bytecode. So the source is the shipped logic.

## 2. Tools (`source-notes/tools/`)

- `psarc.cjs` (ToD, unchanged): lister and extractor. `textbank.cjs` (ToD, unchanged): IGHW text banks.
- `qfb_mobys.cjs` (adapted from `mobys.cjs` for the `data/lv/<LEVEL>/built/levels/<level>/` layout) → `data/tables/mobys.json`: 3,508 moby instances (NPC Island 1,068, Treasure Island 1,017, Viper Caverns 799, Prologue 623, Level Transitions 1), all named from `instances.lua`.
- `qfb_tables.cjs` (adapted from `tod_tables.cjs`) → `data/tables/qfb_tables.{json,txt}`: weapon, armour, hero, level, bot, hazard, mods and difficulty tables, plus totals and a name check against the text bank.
- Text: `data/text/*.json` (64 banks: core, 9 Anark menus, 15 cinematics, 5 level dialogue banks, each in US and GB), merged in `data/text_all.tsv` (5,942 US + 5,942 GB strings).

## 3. Levels and order

QfB has five level folders. The story order comes from the `set_level` calls, the `SAVE.*` flags and the designer pool columns (`level.csv`: prologue, npc_island, viper_caverns, npc_island_return, treasure_island, boss). Area names are text-bank location names.

| # | Pass | Folder | In-game area | Opens next |
|---|---|---|---|---|
| 1 | Prologue | PROLOGUE | Azorean Sea (Slag's and Darkwater's ships) | exit volume → NPC Island |
| 2 | Hoolefar Island | NPC_ISLAND | Hoolefar Island (Planet Merdegraw): training, 5 wind turbines, supply beacon, Smuggler, Obsidian Eye | taxi → Viper Caverns |
| 3 | Morrow Caverns | VIPER_CAVERNS | Morrow Caverns, Darkwater's Tomb | `completed_viper_cavern` → NPC Island |
| 4 | Island battle | NPC_ISLAND (`npc_island_return`) | undead pirate attack on the Observatory, then the Smuggler decodes the map | `completed_island_battle` → Treasure Island |
| 5 | Darkwater Cove | TREASURE_ISLAND | three pirate puzzles (brew, light/shadow, organ), treasure room, then Lythoin Caves (`vc2_*` scripts) | exit → Prologue level (finale) |
| 6 | Finale | PROLOGUE (`SAVE.completed_treasure_island`) | ship battle, two Slag fights, then Darkwater (skull throws) | `finale_completed` → NPC Island: `complete_game()`, credits, front end |
| – | – | LEVEL_TRANSITIONS | cutscene shell (one placeholder moby) | – |

- **Boss:** `BossCaptainSlagwater`, 1,500 HP in `bot.csv` (one entry for the Slag and Darkwater fights; script `finale_boss_slag.lua` stages 0 and up). Mini-boss types: Shingle Pirate (400 HP), Skull Walker (200, or 260 on Treasure Island), Glow Skull (300 HP, 15 damage).
- **Optional:** in Morrow Caverns, Talwyn is trapped with a Cave Viper. Killing it sets `talwynfree`, and she then fights in the island battle (alternative scenes and audio). The text bank holds a "rescued Talwyn" message. Nothing else depends on the flag in the scripts.
- `difficulty.csv` also names `LEVEL_PIRATE_TOWN` (a cut level, with no folder).

## 4. Weapons (`weapon.csv`, level scripts)

Seven weapons plus the wrench. Every weapon has **5 levels**, and levels 1–3 all have an XP threshold of 0, so in practice it has 3 steps (start, L4, L5). There is no Omega tier (ToD had levels 6–10). The designer "Bought at …" notes are ToD leftovers. Damage is per hit.

| ID | Base / upgraded name | How obtained (script) | XP L4 / L5 | Dmg L1 / L4 / L5 | Max ammo | L5 change | Mod pickup |
|---|---|---|---|---|---|---|---|
| Combuster | Combuster / Magma Combuster | Viper Caverns (`main.lua` L902) | 350 / 1,575 | 3.0 / 3.6 / 4.3 | 100 | 2 secondary splashes | Pyrocidic Precipitation |
| Grenade | Fusion Grenade / Fusion Bomb | Viper Caverns, with the Combuster | 525 / 1,838 | 15 / 18 / 21.6 | 8 | bomblet damage 3.6 (SpawnCount stays 0) | Concussion Detonators |
| Tornado | Tornado Launcher / Tempest Launcher | island battle, Mayor scene | 600 / 1,800 | 20 / 24 / 28.8 | 5 | lightning 7.2 damage at 2.5/s | Gyro-Turbine |
| Ravager | Shock Ravager / Lightning Ravager | island battle, Mayor scene | 575 / 1,725 | 5 / 6 / 7.2 | 30 | damage only | Voltage Multiplier |
| Predator | Predator Launcher / Raptor Rockets | Treasure Island (`treasure_island.lua` L77–90) | 725 / 1,994 | 9 / 10.8 / 13.0 | 25 | 4 rockets, 3 napalm chunks at 3.9/s | Dual Target Detectors |
| RoboHive | Nano-Swarmers / Toxic Swarmers | Treasure Island, with the Predator | 625 / 1,719 | 1.5 / 1.8 / 2.2 | 4 | toxic 0.4/s for 5 s | Zero-Kelvin Laser Diode |
| AlphaNova | Alpha Disruptor / Alpha Cannon | **Smuggler, 50,000 bolts** | none (all 0) | 79.6 flat (+19.9 splash) | 4 | does not level | Anti-Matter Transfluxor |

- The Prologue hands over the first six weapons for the opening only. `island_training.lua` takes them all back at Hoolefar (the text says the sea claimed them), and they return as listed above.
- The Wrench is always held. Its damage is 35% of Ratchet's HP per hit, or 50% for the slam.
- Devices (Groovitron, Leech Bomb, Confuzzler Gas, Mr. Zurkon, Mega Leech, Visi-copter, Transmorpher, Death Springs) and the gadget rows (Swingshot, Gelanator, Decryptor) are still in `weapon.csv`. **No QfB script gives a device.** There is no vendor table and no treasure-chest moby (ToD class 0x3A3: 0 instances), so devices are not obtainable from the data read. The Swingshot is used through `0x174` swingshot targets.
- Smuggler purchases (scripts): VersaBolt beacon part **10,000** (`scene_smuggler.lua`), map decoding or the ride to Darkwater Cove **12,500** (`scene_postbattle_smuggler.lua`; the designer sheet planned 15,000), Alpha Disruptor **50,000**. The Alpha is offered on NPC Island after the battle, on Treasure Island and on the finale ship. Story purchases total **72,500**.

## 5. Weapon mods: no Raritanium

- **Raritanium: no.** `MineralPool` is 0 for every level, and all 23 `bot.csv` types have `Minerals = 0`. The Raritanium strings in the text banks are ToD leftovers.
- Instead, each weapon has **one special mod, collected as a pickup** (moby class 0x74C, **7 instances**), with a text-bank message "<MOD> installed." for each. The effects match each weapon's single `mods.csv` row (the cost column is unused): Combuster burn patches +4 s, Grenade knockback +1, Tornado +5 s duration, Predator double lock-on, Ravager AOE +1.5, Swarmers freezing ray, Alpha pierce. The other 8 `mods.csv` rows are ToD weapons with no QfB use.

| Instance | Level | Position (x, y, z) | Mod |
|---|---|---|---|
| `powerup_combuster` | NPC Island | −35.5, −11.6, 8.5 (below sea level) | Combuster |
| `powerup_tornado` | NPC Island | −20.5, −9.5, 47.5 (below sea level) | Tornado |
| `fusion_grenade_glove_upgrade` | Viper Caverns | −882.1, 144.3, 65.7 | Grenade |
| `q4b_mod_pickup_alphadisruptorr` | Prologue/finale | −1026.5, 31.8, 112.5 (west-ship area) | Alpha |
| `powerup_crate` / `powerup_crate1` / `powerup_crate` | Treasure Island | 85.9, −72.7, −53.6 · −119.5, 2.3, 17.7 · 174.8, −37.4, 107.4 | Predator, Ravager, Swarmers (which crate gives which is not decoded) |

## 6. Armour (`armor.csv`)

The table holds the ToD rows: NONE ×1.00, DURAFIBER ×0.75, HYPERPLATE ×0.60, TETRAMESH ×0.45, QUANTONIUM ×0.35. There is no vendor table, and no script gives armour. Armour vendor Anark text exists, but no armour vendor moby is placed. **No armour is obtainable from the data read**, and Ratchet plays at ×1.00 unless the EBOOT says otherwise.

## 7. Hero levels, XP and bolts (`hero.csv`, `level.csv`, `bot.csv`)

- **11 levels:** level 1 = 0 XP, 10 HP … level 11 = **15,000 XP, 20 HP**. HP rises by +1 per level. The designer marks run Prologue, NPC Island, Viper Caverns, Battlefield, Treasure Island, Boss. The sheet then has 88 filler rows of `0, 10`. `hero.lua` reads every row with a non-empty XP cell, but the EBOOT's level loop stops at a 0 threshold, so the cap is level 11 (`confirm-code.md` #3).
- Level pools (prologue / npc_island / viper_caverns / npc_island_return / treasure_island / boss): XP 2,400 / 20,000 / 3,000 / 0 / 6,000 / 0 (= 31,400). Bolts 10,000 / 60,000 / 17,500 / 0 / 40,000 / 4,000 (= **131,500**). XP limits ("reward depreciation" past this): 1,200 / 2,000 / 3,000 / 4,000 / 6,000 / 3,750. In the battle pass, enemies pay absolute values instead (for example Hothead Pirate −400 bolts / −75 XP; Skull Walker −750 / −100). Crate reward 1, breakables 0.25 (the battle, Treasure Island and Viper Caverns pools use −2 absolute), pirate-chest treasure ×20 (no chest is placed).
- Bot scaling example: the Skinny Pirate melee has HP 10 → 14 → 19.6 → 27.4 → 38.4 across the passes, and damage 2 → 4.
- **No replay columns:** no ALL-CAPS columns in `level.csv` or `bot.csv` (ToD's Challenge-Mode pools lived there). The "ALL CAPS = replay" note is a copied comment.

## 8. Difficulty and Challenge Mode

- **Difficulty select: yes.** The front end has DIFFICULTY LEVEL with EASY / MEDIUM / HARD and one flavour line per setting. The pause menu has "Set the level of difficulty.", so it can be changed mid-game. Scripts read `get_difficulty()`: in `finale_boss_slag.lua`, value 1 weakens Slag's bullets (15, 2 instead of 20, 5) and value 3 strengthens them (20, 10). So 1 = Easy, 2 = Medium (default values), 3 = Hard. The global damage and health scaling per setting is not in any CSV; it is in the EBOOT (`confirm-code.md` #1).
- `difficulty.csv` is the hidden dynamic-difficulty system (rating 0–10, trap-door timers per segment), as in ToD.
- **Challenge Mode: not supported by the data.** There are no replay pools, no Omega levels and no `is_in_replay` in any script. After the finale, NPC Island calls `complete_game()`, shows the credits and returns to the front end. ToD's Challenge-Mode strings survive in the core bank (4 hits against 25 in ToD), but no QfB script or table uses them. `complete_game()` unlocks nothing: completion count +1 and an autosave (`confirm-code.md` #2).

## 9. Collectibles and other 100% items

- **Gold bolts: none placed.** There are 0 instances of class 0x5C1. The class IDs are the same as ToD: 0x22E bolt crank, 0x417 pirate disguise, 0x1E9 crate and 0x5C2 bolt-crank elevator all match ToD names. No script mentions gold bolts. The generic gold-bolt strings in the pause menu and core bank are ToD leftovers.
- **Skill points: none awarded by scripts.** No `set_skillpoint_done` call appears in any of the 129 level scripts, and the text banks hold **no skill-point names or descriptions** (ToD's, such as "Alphabet City", were removed). Only the generic "Skill Point Acquired" labels remain. The EBOOT defines 3 that nothing awards (`confirm-code.md` #4).
- **RYNO / holo-plans:** class 0x5FE has 0 instances. Only the leftover RYNO name strings remain.
- **Skins, cheats, extras:** the skin enum in `tags.lua` is ToD's 8 (Dan, Snowman, Cragmite, Pete, Cronk, Zephyr, Jailbird, Furioso), and the skin descriptions are still in the text. Cheat names (for example Big Head) are gone from QfB's text. The Extras text covers ToD concept art, a music player, developer commentary, a bug reel, "Behind the Game" and "Script to Screen", with "Unlocks a new movie / art pack" messages. Unlock rules and costs: `confirm-code.md` #4 (all unobtainable; the Convict code is open).
- **Other one-offs:** 5 wind turbines (Alpha, Beta, Gamma, Delta, Epsilon), the supply beacon, 3 Darkwater puzzles, and 7 mod pickups (§5). Leviathan Souls, Tachyon statues, the Golden Groovitron, gold bolts and holo-plans have strings only, with no placed mobys.

## 10. Not decoded, and why

- **EBOOT.BIN** is a signed SELF; the owner decrypted it with RPCS3 and it was read (§12).
- The pvars of each 0x74C pickup, which say which weapon each of the three Treasure Island crates upgrades: the IGHW instance blocks are identical, and the per-instance pvar section was not decoded.
- Text-hash function: not identified (same as ToD). The script tags such as `L03_LABEL_MISSION_ENTERTREASUREROOM` could now be used as known plaintext.
- Geometry, textures and audio: not needed.

**EBOOT-only list** (answered in `confirm-code.md`, except whether any armour or device can appear): Easy/Medium/Hard damage and health multipliers, and whether Hard is locked at the start · what `complete_game()` unlocks (Challenge Mode yes or no, skins, extras) · the skill-point table (expected empty), the gold-bolt total and the skin and cheat costs and conditions · the hero level cap given the 88 filler rows · weapon XP per kill and the L1–3 handling · ammo prices and where ammo is sold (`BUYALLAMMO` string, no vendor table) · whether any armour or device can appear.

## 11. Validation

| Table | Check | Result |
|---|---|---|
| Bolt pools | sum of the `BoltPool` row against the designer's own "100% Total" summary on the same sheet | 131,500 = 131,500 |
| XP | designer running XP total at the boss (14,200) against hero level 11 (15,000 XP) | consistent: max level near the end of the story |
| Weapon names | the 14 base and upgraded names plus 7 "installed" messages, verbatim in the US text bank | 21 / 21 |
| Mod pickups | 0x74C instances = "installed" messages = QfB weapons with a `mods.csv` special | 7 = 7 = 7, effects match |
| Raritanium | level mineral pools and bot mineral values | all 0: none |
| Class IDs | ToD class meanings reused (0x22E, 0x417, 0x1E9, 0x5C2 names match) | holds, so 0 × 0x5C1 means no placed gold bolts |
| Shipped logic | `.lc` present for every `.lua`; Smuggler prices present as floats in the bytecode | 129 / 129; 4 / 4 values |
| Weapon hand-outs | every `hero_give_weapon` across the scripts | 7 weapons, 0 devices |

Not yet cross-checked against a written guide: no gold bolts, no skill points and no Challenge Mode. These are the first items for the source pass (GameFAQs refuses automated fetches, see ToD), and the EBOOT decode settles the menus.

## 12. EBOOT (decrypted executable)

- **File**: `source-notes/data/eboot/EBOOT.elf`, decrypted by the owner with RPCS3 on 2026-12-25. It is 10,062,784 bytes, SHA-256 `4d35a01d5154d2ca301b813bf293965f96e44e0f964a67a0496b0256c1bf04f1`. ELF64 big-endian Cell PPU with 32-bit pointers. Code runs to 0x7e0000 (rodata from 0x77d3a0), and data runs from 0x7f0000 (OPD 0x805aa8–0x8380e8). Three TOC regions: r2 = 0x8400e8, 0x84da0c and 0x85da08.
- **Tools** (`source-notes/tools/eboot/`, copied from ToD and adapted to this layout): `elf`, `ppc`, `da`, `xref`, `strings`, `callers`, `findimm`, `finddisp`, `bindings` (1,514 → `data/eboot/bindings.tsv`), `consts` (1,287 → `consts.tsv`). New: `fieldref.cjs` (accesses to TOC-based base + offset) and `tramp.cjs` (cross-TOC trampolines and their callers).
- **Settled** (addresses and confidence in `confirm-code.md`):
  - Difficulty pins the rating at 0, 5 or 10. On Hard, Ratchet deals ×0.5 damage, takes ×2, health pickups heal ×0.5, crates give ×2 ammo and crates spawn ×0.5 pickups. Easy is the inverse. Bolts and XP are unchanged.
  - Hard is open from the start, and the setting can be changed any time with no penalty.
  - `complete_game` = completion count +1 plus an autosave. There is no Challenge Mode: `is_in_replay` is hard-wired to 0. A save made after the finale replays the ending on load.
  - The hero caps at level 11 (20 HP). The filler rows are skipped because a 0 threshold stops levelling.
  - Weapons earn the same XP per kill as the hero, and cap at V5.
  - 3 skill points exist, but none can be awarded. 13 cheats/extras need 25–750 points, so all stay locked. The skin costs are ToD's, and 0 gold bolts can be obtained.
  - There is no ammo vendor: ammo comes from crates and drops only.
  - Autosaves go to the current slot. New game saves straight after the difficulty choice.
- **Open**: whether the Convict (Jailbird) code still grants the skin (the sequence is registered, the grant was not found), which Treasure Island crate holds which mod, and what each autosave code site is.
