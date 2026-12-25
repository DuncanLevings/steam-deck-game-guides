# Game data — Ratchet & Clank Future: Tools of Destruction (PS3), USA BCUS98127 disc v02.00

Updated 2026-12-24 (Stage 2, game-data pass 1). Owner's Redump disc image and disc key, read on the owner's PC. Decrypted files, extracts, decoded tables and text dumps stay in `source-notes/data/` (git-ignored); scripts in `source-notes/tools/` (git-ignored). Only names and numbers appear below; conditions are paraphrased.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `source-notes/data/disc/*.iso`, 24,163,319,808 bytes, SHA-256 3f27e454…2c21883a | `data/hash.txt` |
| `PARAM.SFO` | TITLE_ID BCUS98127, VERSION 02.00, APP_VER 01.00, MD5 78d99bf1… | `tools/sfo.py` |
| Encryption | sector 0 region map: plain sectors 0–0xFBF and 0xB207C0–0xB407DF (the PS3UPDAT.PUP); everything else AES-128-CBC per 2048-byte sector with the disc key, IV = sector number | `tools/ps3dec.cjs` (SCE and PSAR magic checked) |
| `USRDIR/EBOOT.BIN` | 10.9 MB SELF, still signed/encrypted after disc decryption | not decrypted (§11) |
| `PACKED/GAME/GLOBAL_CACHED.PSARC` | zlib PSARC, 3,297 entries: designer CSVs + their Lua readers, all level scripts as **plain `.lua` source beside the shipped `.lc`** (Lua 5.0 bytecode, magic `\x1bLuaP`), text banks for 15 languages, menu (Anark) scripts | `data/global_cached.list` |
| `PACKED/LEVELS/<L>/LEVEL_CACHED.PSARC` × 20 | 57–58 entries each: `gameplay.dat` (instances), `main.dat`, `collision.dat`, `textures.dat`, sound, `dialogue.<lang>.pkg` (subtitles), lipsync | `data/levels/<L>.list` |

The shipped `.lc` files were checked against the `.lua` sources for every skill-point ID (§8): all match except one block that is commented out in the source and absent from the bytecode, so the source is the shipped logic.

## 2. Tools (`source-notes/tools/`)

- `ps3dec.cjs <iso> <dkey> <tree.txt> <path> <out>`: decrypts one file (extents from `data/tree.txt`).
- `psarc.cjs <psarc> list | x <outdir> [filter]`: PSARC v1 zlib lister/extractor.
- `textbank.cjs <pkg> <out.json>`: IGHW text bank (entries {24-bit hash, −1, string offset}; entries and strings are sorted by hash).
- `tod_tables.cjs <configs> <text_all_us.tsv> <outdir>` → `data/tables/tod_tables.json` + `.txt`: parses all 11 designer CSVs the way their `.lua` readers do, and checks every in-game weapon name it assigns against the text bank (all present).
- `mobys.cjs <levels dir> <out.json>` → `data/tables/mobys.json`: every moby instance per level from `gameplay.dat` section 0x7340 (0x48-byte records; word 0 points to the instance's own IGHW block, class ID at +0x20), with names joined from `built/levels/<L>/instances.lua`.
- Text: `data/tables/text/*.json` (81 banks: global core, Anark menus, cinematics, 20 level dialogue banks), merged in `data/tables/text_all_us.tsv` (17,825 English strings).

## 3. Levels

Order from `difficulty.csv` (matches the galactic map script). In-game names are the text-bank location names; planet names are only partly settled from the data (the map gets them from the EBOOT), so the planet column is to be confirmed.

| # | Folder / level ID | In-game area | Gold bolts placed | Holo-plan |
|---|---|---|---|---|
| 1 | METROPOLIS | Metropolis | 0 | 0 |
| 2 | COBALIA | Cobalia (Spaceport, Gelatonium Plant) | 1 | 0 |
| 3 | STRATUS_CITY | Stratus City | 2 | 1 |
| 4 | FASTOON | Fastoon (first visit) | 0 | 0 |
| 5 | SPACE_COMBAT_I | space combat (Aphelion) | bonus-target bolt | 0 |
| 6 | IMPERIAL_FIGHT_FEST | Imperial Fight Festival | 4 | 1 |
| 7 | APOGEE_SPACE_STATION | Apogee Space Station | 1 | 1 |
| 8 | PIRATE_BASE | Pirate Base | 3 | 1 |
| 9 | SPACE_COMBAT_II | space combat | bonus-target bolt | 0 |
| 10 | RYKAN_V | Rykan V | 2 | 1 |
| 11 | SARGASSO | Sargasso | 4 | 1 |
| 12 | IRIS | IRIS Supercomputer | 1 | 1 |
| 13 | ZORDOOM_PRISON | Zordoom Prison | 2 | 1 |
| 14 | SPACE_COMBAT_III | space combat | bonus-target bolt | 0 |
| 15 | KERCHU_CITY | Kerchu City | 2 | 1 |
| 16 | SLAGS_FLEET | Slag's Fleet | 2 | 1 |
| 17 | CRAGMITE_RUINS | Cragmite Ruins | 2 | 1 |
| 18 | MERIDIAN_CITY | Meridian City | 2 | 1 |
| 19 | FASTOON_RETURN (`LEVEL_FASTOON_II`) | Return to Fastoon | 1 | 1 |
| – | LEVEL_TRANSITIONS | cutscene shell | 0 | 0 |

The three space-combat names in the text bank are Voron Asteroid Belt, Rakar Star Cluster and Verdigris Black Hole. Which name goes with I, II and III is not in the data read so far.

## 4. Weapons, devices and gadgets (`weapon.csv`, `vendor.csv`)

Every weapon has 10 levels. Levels 1–5 are the story tier (level 5 carries the upgraded name). Levels 6–10 are the Omega tier: buying the Omega version costs the vendor's `MegaPrice` and starts at level 6 (its XP threshold sits just above level 5's). The Omega names exist in the text bank. A dialog string says Challenge Mode keeps weapons, armour, XP and bolts; the vendor rule that Omega versions are Challenge-Mode-only lives in the EBOOT, so it is to be confirmed in play. Price 69 is the designers' placeholder for weapons the player is given, not sold. Unlock = level ID prefix; "not sold" = `XXXXXXXXXX`.

| ID | Names (base / level 5 / Omega) | Price | Ammo | Omega price | Vendor unlock | XP L5 / L10 | Dmg L1 / L5 / L10 | Raritanium nodes / cost |
|---|---|---|---|---|---|---|---|---|
| Combuster | Combuster / Magma Combuster / Omega Magma Combuster | given | 1 | 5,500,000 | start | 5,368 / 83,336 | 3.6 / 3.1 / 85.7 | 13 / 1,325 |
| Grenade | Fusion Grenade / Fusion Bomb / Omega Fusion Bomb | given | 50 | 6,500,000 | start | 5,368 / 83,336 | 15 / 26.2 / 642.6 | 10 / 2,400 |
| GoopMine | Plasma Beasts / Plasma Stalker / Omega Plasma Stalker | 15,000 | 75 | 3,000,000 | Cobalia | 3,221 / 46,760 | 24 / 42 / 856.8 | 12 / 1,850 |
| Tornado | Tornado Launcher / Tempest Launcher / Omega Tempest Launcher | 40,000 | 100 | 5,000,000 | Cobalia | 5,368 / 46,760 | 37.3 / 77.4 / 642.6 | 11 / 5,450 |
| Predator | Predator Launcher / Raptor Launcher / Omega Raptor Launcher | 25,000 | 30 | 7,000,000 | Stratus | 8,052 / 88,083 | 14.4 / 25.2 / 428.4 | 15 / 3,275 |
| Ravager | Shock Ravager / Lightning Ravager / Omega Lightning Ravager | given | 2 | 4,000,000 | not sold | 4,294 / 48,760 | 13.8 / 24.2 / 342.7 | 13 / 2,800 |
| Reaper | Shard Reaper / Nitro Reaper / Omega Nitro Reaper | 35,000 | 40 | 7,500,000 | Imperial | 10,736 / 131,780 | 16.6 / 34.4 / 342.7 | 13 / 4,200 |
| BuzzBlade | Buzz Blades / Doom Blades / Omega Doom Blades | 40,000 | 8 | 8,000,000 | Pirate Base | 13,420 / 137,280 | 4.5 / 9.3 / 64.3 | 13 / 7,350 |
| RoboHive | Nano-Swarmers / Toxic Swarmers / Omega Toxic Swarmers | 65,000 | 150 | 9,000,000 | Pirate Base | 8,052 / 91,520 | 14.3 / 29.7 / 171.4 | 14 / 13,100 |
| AlphaNova | Alpha Cannon / Alpha Disruptor / Omega Alpha Cannon | given | 250 | 8,500,000 | not sold | 18,788 / 62,760 | 430 / 891.6 / 4,284.2 | 10 / 15,000 |
| EnergyClaws | Razor Claws / Shredder Claws / Omega Shredder Claws | 125,000 | 25 | 3,500,000 | Kerchu | 26,840 / 120,520 | 89.2 / 184.9 / 556.9 | 11 / 19,500 |
| Rocket | Negotiator / Judicator / Omega Judicator | 200,000 | 150 | 9,500,000 | Zordoom | 32,208 / 161,280 | 154.8 / 321 / 1,071 | 11 / 16,700 |
| FlameThrower | Pyro Blaster / Incinerator / Omega Incinerator | 100,000 | 50 | 4,500,000 | IRIS | 21,472 / 113,520 | 51.6 / 107 / 428.4 | 14 / 9,900 |
| MagNet | Mag-Net Launcher / Mag-Net Cannon / Omega-Net Cannon | 250,000 | 250 | 6,000,000 | Slag's Fleet | 16,104 / 72,760 | 89.2 / 184.9 / 599.8 | 15 / 25,000 |
| Ryno | RYNO IV / RYNO 4-Ever / Omega RYNO 4-Ever | Smuggler (13 holo-plans) | 20 | 50,000,000 | not sold | 80,520 / 242,040 | 67.8 / 140.6 / 428.4 | 14 / 37,000 |

- Wrench = Omniwrench 3000. It is one level, and damage is a percentage of Ratchet's HP (35% normal, 50% slam). "OmegaWrench" is in the text bank but has no weapon row. "RYNO IV Xtreme" is in the text bank but in no table (unknown).
- Combuster level 5 damage (3.1) is lower than level 4 (6.2) in the table. This is copied as-is: level 5 also changes the splash count, and the in-play effect is to be confirmed.
- Devices (one level, the price is per pack): Groovitron 500 (Cobalia), Leech Bomb 1,000 (Cobalia), Confuzzler Gas 1,500 (Stratus), Mr. Zurkon 5,000 (Rykan), Visi-copter 10,000 (Zordoom), Mega Leech Bomb 6,000 (Kerchu), Transmorpher 8,000 (Kerchu), Death Springs 15,000 (Meridian). The designer comments give some different shops (e.g. Visi-copter "Kerchu"); the vendor table is what the code reads.
- Gadget rows: Swingshot, Gelanator, Decryptor, and `Inflatopod` (internal name; the Crushto arena prize; the in-game name is probably Heli-Pods, given the arena text "You won Heli-Pods!", to be confirmed). The gadget skill point also needs `WPN_PIRATEGUISE` (Holo-Pirate Disguise, a Zaptor arena prize) and the Charge Boots.
- Skill point "all weapons" checks 15 weapons: all of the above except the Wrench. "All devices" checks the 8 devices.

## 5. Raritanium upgrade trees (`mods.csv`)

`mods.csv` holds Raritanium upgrade nodes: per weapon, nodes 1..n, each {stat, PERCENT or ABSOLUTE, value, Raritanium cost, name/description text tags}. Stats: Damage, AltDamage, AOE, RateOfFire, Range, Knockback, AutoAim, MaxAmmo, SpawnCount, Duration, Misc, Bolts, Minerals (= Raritanium drop rate), Special. Each tree has one "special" node (comment-marked; e.g. Combuster burn patches, Fusion Grenade bomblets, Plasma Beasts +2 m detection). The totals per weapon are in §4. **Whole-arsenal total: 164,850 Raritanium over 189 nodes** (15 weapons). Node order and graph links (which nodes unlock which) are in the Anark upgrade menu and EBOOT, not decoded. Full node lists are in `tod_tables.txt`.

## 6. Armour (`armor.csv`, `vendor.csv`)

| Internal | In-game | Damage taken | Price | Vendor unlock |
|---|---|---|---|---|
| ARMOR_NONE | (none) | ×1.00 | – | – |
| ARMOR_DURAFIBER | Blackstar Armor | ×0.75 | 30,000 | Cobalia |
| ARMOR_HYPERPLATE | Helios Armor | ×0.60 | 100,000 | Rykan V |
| ARMOR_TETRAMESH | Terraflux Armor | ×0.45 | 300,000 | Cragmite |
| ARMOR_QUANTONIUM | Trillium Armor | ×0.35 | 10,000,000 | not on the vendor unlock list |

The names are paired by the absorb percentages in the shop descriptions (25/40/55/65%), which equal 1 − multiplier for all four. The armour vendor has a line presenting Trillium in every level's dialogue bank; when it becomes available (vendor table says never) is set outside the CSVs, to be confirmed.

## 7. Hero levels and XP (`hero.csv`, `level.csv`)

- 98 rows {XP, max HP}: level 1 = 0 XP, 10 HP; level 98 = 989,000 XP, **999 HP**. HP rises by 1 per level early, then by 2, then by about 7–11. The designer marks label one pass through the story (Metropolis … Return, ending near 172,000 XP / 182 HP) and a second pass for Challenge Mode up to row 98. The sheet's note says the table reads "up to 50 rows" unless the cap was raised. The marks run to row 98, which points to the cap having been raised (to be confirmed: max HP reached in play).
- Level pools (XP / bolts / Raritanium handed out by weighting over a level's enemies) are given separately for story and Challenge Mode (ALL-CAPS columns). The story XP pools sum to 166,500, which agrees with the story pass in `hero.csv`. Challenge Mode pools are ~4–8× larger for XP, ~25–35× for bolts (Metropolis 15,000 → 500,000; Return 135,252 → 5,986,874), and Raritanium pools are much larger (Cragmite 5,589 → 859,936). Treasure (pirate chest) reward = 20× crate.
- Enemy rewards (`bot.csv`, 52 enemy types, 32 level columns): HP, Damage, Bolts, XP, Minerals, MineralChance and KBResistance per level. Bolts and XP are relative weights against the level pool (negative = absolute). Example: Antara Swarmer damage 1 on Metropolis → 34 on Return → 506 on Challenge Return.

## 8. Skill points

21 skill points are awarded by shipped Lua scripts (`set_skillpoint_done`). The others are awarded by the EBOOT: the skill-point list, names, order and count are not in any decoded file. The text bank holds the names and descriptions but no tag link (§10). Descriptions are paired below where a number in the script matches the description text.

| Enum (script) | Level | Condition (from script) | Text-bank match |
|---|---|---|---|
| APOGEE_ALPHABET | Apogee | use the teleport cannons A→F in alphabetical order | name "Alphabet City" (script comment) |
| APOGEE_DANCING | Apogee | 5 enemies dancing at once in the marked pod | "Dancin' with the Stars" (comment) |
| COBALIA_SMASH | Cobalia | destroy every bot and crate in the spaceport trade area | – |
| COBALIA_HUNTER | Cobalia | kill the Leviathans in the wilderness (rock wall + two flagged kills) | Leviathans description |
| COBALIA_BARREL | Cobalia | jump into both gelatonium waterfalls | waterfalls description |
| IFF_PEEP | IFF | complete the Geo-Laser clue wall | – |
| IFF_SICK | IFF | ride the ferris wheel 5 loops without taking damage | ferris-wheel description |
| IFF_FIRE | IFF | Charge-Boot across the bridge (2 s window) without losing health | Charge Boots bridge description |
| IRIS_COLD | IRIS | break every breakable icicle (both segments) | icicles description |
| MERIDIAN_FLYING | Meridian | fly under the electrified barrier with Robo-Wings | barrier description |
| MERIDIAN_BOARDING | Meridian | Gyro-cycle area in 0:55 without dying | 0:55 description |
| RYKAN_CONSUMER | Rykan V | destroy all 18 consumer robots | 18 robots description |
| RYKAN_STRONG | Rykan V | Gyro-cycle tunnel in 1:45 without dying | 1:45 description |
| RYKAN_UNTOUCHABLE | Rykan V | no damage through the Gyro-cycle section | no-damage description |
| SARGASSO_EXTINCTION | Sargasso | kill every enemy in the marked pod (`PredatorPod`) | name "Extinction" |
| STRATUS_AROUND | Stratus | take off from all 11 tracked Robo-Wing pads | "Been Around" (comment); launch-pad description |
| STRATUS_BRIDGES | Stratus | reach both ends of the tri-pad bridge while it is still retracted | "We Don't Need No Stinkin' Bridges!" |
| STRATUS_WRENCH | Stratus | clear the marked section using only the wrench | "Wrench Ninja" (comment) |
| ITEMS | global | own all 8 devices | – |
| WEAPONS | global | own all 15 weapons | "Get every weapon." |
| GADGETS | global | own the Holo-Pirate Disguise and the Charge Boots | – |
| ZORDOOM_SHOCKING | Zordoom | (Lua block disabled; elevator troopers with only the Shock Ravager) | description exists; awarded elsewhere if at all |

EBOOT-side skill points with descriptions in the text bank include: find all gold bolts, complete Challenge Mode, every other skill point, all maps uncovered, make every enemy type dance, 11 enemies dancing, Transmorpher and Mag-Net feats, and Groovitron on a Gravity Ramp. The text bank also holds descriptions for cut or space-combat objectives, so the full list and the total count need a source guide (the source pass).

## 9. Collectibles and other 100% items

- **Gold bolts:** 29 placed as moby class 0x5C1 across 14 levels (§3), plus one per space-combat level for destroying all bonus targets (3; text "Bonus Targets destroyed. Gold Bolt awarded.") = **32**. Instance names and positions are in `mobys.json`.
- **RYNO IV holo-plans:** moby class 0x5FE, **13**, one each on Stratus, IFF, Apogee, Pirate Base, Rykan V, Sargasso, IRIS, Zordoom, Kerchu, Slag's Fleet, Cragmite, Meridian and Return to Fastoon. Each sits in a "blueprint crate" (class 0x1E9). The Smuggler builds the RYNO IV at 13 plans (`hero_get_blueprints >= 13`). The quest opens once `RYNO_AVAILABLE` is set (on reaching Rykan V).
- **Leviathan Souls (Smuggler trades, per soul):** Cobalia 2,000 bolts, Apogee 4,000, Sargasso 8,000. In Challenge Mode the same trades pay ×100 (200,000 / 400,000 / 800,000). A soul sale clears all souls held. Leviathan placements (Stage 5, `mobys.json`): Nundac 8 instances of class 775 named per asteroid (Aster1 1, Aster2 1, Aster3 2, Aster4 2, Aster5 1, Aster6 1); Sargasso 16 Grunthors (class 724, `Predator1-15` + `EnemySegPredator1`); Cobalia class 775 ×8, of which 3 are scripted fights (`B12_Lev1` story arena, `C01_Lev01/02` wilderness cave, `enemy1.lua`), 3 are `A0_Ambient` fly-bys and 2 (`K01/K02_Lev1`) have only audio triggers. Total 3 + 8 + 16 = **27**, 6 traded, **21** sold.
- **Arena (Imperial Fight Fest, `arena.csv`, 22 challenges):** ID, name, boss flag, time limit, weapon restriction, first-win bolts, weapon prize. Prizes: "Introducing Crushto" → `Inflatopod` (Heli-Pods?), "Zaptor In Da House" → Holo-Pirate Disguise. Time limits: "Return of Crushto" 60 s, "Time Is Not On Your Side" 120 s. Restrictions: Wrench ("Crash The Party"), Alpha Cannon ("Heavy Weapons"), Shock Ravager ("Whip It Good"). Bolts 3,000–15,000 (first win; later wins are reduced automatically). Rewards are bolt totals as listed in `tod_tables.txt`.
- **Skins and cheats:** the pause menu calls `get_skin_cost`, `is_skin_available`, `get_cheat_value` and `is_cheat_unlocked`, which are EBOOT natives. Costs and unlock rules are not readable. Skin enum (`tags.lua`): Dan, Snowman, Cragmite, Pete, Cronk, Zephyr, Jailbird, Furioso (8). Pirate Costume, Kerchu Skin and Classic Ratchet also appear in text. Cheat and extra names in text include Big Head Mode, Big Head Enemies, Levels Are Mirrored, Kromed, Electrified, Particalized, Cloaked, Wrench Replacement, concept-art and trailer unlocks.
- **Golden Groovitron:** a Cobalia moby (class 0x46E) sold by the Cobalia **device vendor** for 2,000,000 Raritanium, Challenge Mode only (`is_in_replay()`, `cobalia/scripts/tradeport.lua` L372-440, L772-795; corrected 2026-12-25, not a Smuggler trade). The script counts rejections.
- **Space combat** (`space_combat.csv`): Aphelion 150 HP, primary 1 damage, charged secondary 5 damage (1–6 shots, 3 s charge); enemy classes Small 1 HP … Snatcher 60 HP; bosses Asteroid Crusher (75/175/450 HP stages), Solar Harvester, Grave Robber.
- **Challenge Mode:** text: weapons, armour, XP and bolts carry over; enemy bolts are multiplied by an on-screen multiplier that grows with kills and resets when hit. The multiplier's step and cap are in the EBOOT (not decoded). Data-side effects: ALL-CAPS level pools (§7), ALL-CAPS enemy columns, soul prices ×100, Omega tier.
- **Difficulty:** `difficulty.csv` is a hidden dynamic-difficulty rating (0–10, centre 5, time-based segments per level), not a menu setting. No difficulty-select strings exist in the text bank.

## 10. Text-bank tags

Banks key strings by a 24-bit hash of the tag (designer tags such as `GEN_TXT_MENU_UPGFASTSHOTINFO` appear in `mods.csv` and scripts). Tested against 98 known tags and against the strings themselves, with and without lower/upper case and a trailing NUL, using 24-bit mask, >>8 and xor-fold: CRC-32 (IEEE, Castagnoli, Koopman and Q polynomials, reflected and not, each init/xorout combination), CRC-24/OpenPGP, FNV-1/1a, djb2, sdbm, multiply-31/33/37/131/65599/16777619, Jenkins one-at-a-time and ELF. No match (one hit in 98, at chance level). Entry order is by hash, so order gives no pairing either. **Name↔description pairing is by evidence** (numbers or nouns shared with a script, §8), not exact.

## 11. Not decoded, and why

- **EBOOT.BIN** is a signed SELF; the owner decrypted it locally with RPCS3 on 2026-12-25 and it is now read (§13). Still not decoded from it: Omega purchase gating, space-combat objectives, moby death persistence across visits, the RYNO level-5 name link.
- Raritanium tree layout (node prerequisites): Anark menu bytecode plus EBOOT, not decoded.
- `main.dat` / `collision.dat` (geometry), crate contents (which crates hold Raritanium), and Leviathan placements by type: not needed so far, not decoded.
- Text-hash function: not identified (§10).

## 12. Validation

| Table | Check | Result |
|---|---|---|
| Armour multipliers | shop descriptions in the text bank (independent of the CSV) | 4 / 4 match |
| Weapon names | every assigned name found verbatim in the text bank | 58 / 58 |
| Gold bolt count | Ratchet & Clank wiki (via search snippet): 32 in ToD, the space-combat bolts from destroying all bonus targets | 32 = 29 placed + 3 space combat; matches |
| Holo-plans | Smuggler script threshold 13 = class 0x5FE instance count 13 | matches |
| XP | story level XP pools (166,500) against the story span in `hero.csv` (~145,000–172,000 at Return/Metropolis-2 marks) | consistent |
| Shipped logic | `.lc` bytecode contains every active skill-point ID from the `.lua` sources; the disabled Zordoom one is absent | 21 / 21, 1 / 1 |
| Soul prices | script prices against the leftover "[TEMP]" dialogue text "2,000 bolts" in the Cobalia script | match |

GameFAQs, StrategyWiki, SuperCheats and GameRevolution refused automated fetches (HTTP 403), so the skill-point list, skin costs and multiplier were not cross-checked. They need the source pass or relay paste files.

## 13. EBOOT (decrypted executable)

- **File**: `source-notes/data/eboot/EBOOT.elf`, decrypted by the owner with RPCS3 (Utilities → Decrypt PS3 Binaries) on 2026-12-25. 10,923,400 bytes, SHA-256 `0ee9a8414c8fc182bc19fa2a523e6d050d0be76138b3733ae515798d77d2468c`. ELF64 big-endian, Cell PPU, 32-bit pointers; code at 0x10000, data at 0x840000, read-only data at 0x10000000, writable data at 0x10060000. Three TOC regions (r2 = 0x88ff38, 0x89ff20, 0x8afe5c) joined by trampolines.
- **Tools** (`source-notes/tools/eboot/`, Node, private): `elf.cjs` (ELF segments, address mapping), `strings.cjs`, `xref.cjs` (32-bit references), `ppc.cjs` (PowerPC disassembler for the needed opcodes), `da.cjs` (disassembly with constant and TOC tracking), `bindings.cjs` (1,443 Lua bindings → `data/eboot/bindings.tsv`), `consts.cjs` (2,098 Lua constants → `consts.tsv`), `bcore.cjs`, `tables.cjs` (skill point, skin and cheat tables), `findimm.cjs`, `finddisp.cjs`, `callers.cjs`, `nid.cjs` (PS3 import names from NIDs).
- **Decoded and validated**: skin table (8 records, costs match coverage), skill point table (60 records, 750 points, order and values match coverage and §8), cheat table (14 thresholds match coverage), Lua `OBJ_` ids, arena prize formula (matches every sourced first and repeat prize), save manager (autosave target), end-of-game menu, CM multiplier logic, difficulty freeze in CM, Convict code sequence. Answers, addresses and confidence per item: `confirm-code.md`.
