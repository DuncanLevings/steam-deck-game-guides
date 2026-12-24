# Game data — Ratchet & Clank: Size Matters (PSP), USA UCUS-98633 v1.01

Updated 2026-12-23 (Stage 2, game-data pass 1). Owner's UMD image, read on the owner's PC. Extracts, decoded tables and the text dump stay in `source-notes/data/` (git-ignored); decoders in `source-notes/tools/dec/` (git-ignored). Only names and numbers appear below.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `source-notes/data/disc/sm.iso`, 961,282,048 bytes, SHA-256 2ccf1168…cfec7ab | D01 |
| `SYSDIR/EBOOT.BIN` | encrypted `~PSP`, module name `mcp`, header elf_size **403,789**, SHA-1 820b9add… | header 0x0A, 0x28 |
| `SYSDIR/BOOT.BIN` | plain MIPS PRX, module `mcp`, **403,789 bytes** (= EBOOT's elf_size), SHA-1 1e3e8a66… | size match + same module name |
| `USRDIR/BIN/*.PRX` | `FRONTEND` + 20 level modules, plain PRX (relocatable, section addresses from 0), no symbols | `tools/dec/elfsec.py` |
| `CODE/HUD/DATA/LOCALDAT.BIN` | `LOC_DATA` text bank, 5 languages; English = first block, 1,974 records | `tools/dec/locdat.py` |

**Is BOOT.BIN the game executable?** It is the unencrypted copy of EBOOT.BIN (same module name, byte size equal to the encrypted header's declared ELF size), so yes, it is what the PSP boots. But it is only a **launcher** (`.text` 0x37908 bytes): its strings are the disc paths of `FRONTEND.PRX`, `LEVEL_01`–`24.PRX`, `RCPM.PRX` (network) and the three global WADs. **All gameplay code and data live in the level PRXs**, each of which carries a full copy of the engine plus its level's code. `LEVEL_01.PRX` SHA-1 5740970b…. BOOT.BIN lists LEVEL_13 and LEVEL_14, which are not on the disc.

**Same data in every module.** `tools/dec/samecheck.py`: the skill point, cheat, skin, armour, health, multiplier, per-planet and crate tables below are byte-identical in all 20 level PRXs (not in FRONTEND). The weapon table (`weapons.py --noaddr`) is identical in the 14 single-player modules and FRONTEND; levels 16–20 (multiplayer maps and lobby) carry a 3-level multiplayer variant. Addresses below are LEVEL_01 section addresses unless marked.

## 2. Tools

- `prx.py` (section loader), `elfsec.py`, `rows.py` (dump fixed rows), `findseq.py` (find strided id sequences), `xref.py`.
- `mipsp.cjs` (Allegrex disassembler: `dis`, `xref` lui+offset pairs, `imm`), `callers.cjs`, `immoff.cjs`.
- `locdat.py` → `data/tables/text_en.json` / `.txt` (private). Record marker at `off + 0x70`; validated: all 1,936 plain strings line up, names read sensibly.
- Generators: `weapons.py` (→ `data/tables/wpn/*.txt`), `vendor.py` (per-planet stock), `tables.py` (→ `data/tables/sm_tables.json`: planets, skill points, cheats, skins, armour, health, multiplier, planet factors, crate bolts, Clank rewards).
- OpenRAC `rac5-sm-decomp`: a shallow clone was started into `tools/`; **not used** (the clone had not finished and the PSP code was readable without it). Nothing in this file depends on it.
- The level WADs (`ART/LEVELS/*/DATA/*.MB.WAD`, `HIG!` header) are **compressed**; their format was not decoded, so object placements (titanium bolts, armour pickups, skill point triggers) are not read (§10).
- The five `HUD/DATA/*.PAK` files are `PAKK` banks of GIM images (menu icons), not data: SKILLPOINTS 25, CHEATS 16, CLANKCHALLENGE 31, MISSIONS 24, MODVENDOR 39 images.

## 3. Planets (level table)

Short-name table 0x2CF368 and save-slot names 0x2CF3C4, indexed by level number; the PRX with the same number loads that planet's WAD.

| # | Planet (area) | Module | Also |
|---|---|---|---|
| 1 | Pokitaru (Jowai Resort) | LEVEL_01 | — |
| 2 | Ryllus (Vetega Jungle) | LEVEL_02 | — |
| 3 | Kalidon (Mechanoid Factory) | LEVEL_03 | Skyboard races: LEVEL_22 (`level03_airboard_race`) |
| 4 | Metalis (Junkyard LXIV) | LEVEL_04 | Giant Clank: LEVEL_15 (`level04_Giantclank`) |
| 5 | Dreamtime | LEVEL_05 | — |
| 6 | Medical Outpost Omega (Surgical Facility) | LEVEL_06 | Skyboard races: LEVEL_23 (`level06_airboard_race`) |
| 7 | Challax (Technomite City) | LEVEL_07 | Giant Clank: LEVEL_21 (`level07_Giantclank`) |
| 8 | Dayni Moon (Farming Cooperative) | LEVEL_08 | — |
| 9 | Inside Clank | LEVEL_09 | — |
| 10 | Quodrona (Clone Factory) | LEVEL_10 | — |
| — | HIG Treehouse | LEVEL_24 | unlocked by the cheat "Climb the Treehouse" |
| — | Multiplayer maps 1–4, lobby | LEVEL_16–20 | out of scope |

Confidence: **high** (name tables + WAD paths in each PRX).

## 4. Weapons (`weapons.py`; gadget records 0x2AD9BC, 0x58 bytes each, +0x10.. = level-row pointers)

Level rows (0x50 bytes) from 0x2AB460: +0x10 name text, +0x14 description, +0x1C price, +0x20 XP needed to leave this level, +0x34 bolts per round, +0x38 max ammo, +0x3C pickup amount. Each weapon has V1–V4 rows then four Titan rows (levels 5–8). The **V4 row's price is the Titan upgrade price** (inference from position: V1 rows hold the buy price, V2/V3 hold 0).

XP is **per level** (the weapon's counter at record +0x44 has the threshold subtracted on level-up, `0x1F93C`). XP gain per kill is multiplied by max(1, current planet number (+10 in Challenge Mode) − planet where the weapon was acquired − record +0x3C), capped at one third of the current level's XP requirement (constant 0x3EAAAA9F). So weapons bought late level faster. Confidence: medium (read from one function).

| Gadget id | Weapon (V1 → V4) | V1 price | XP V1→V2 / V2→V3 / V3→V4 | Titan price | Titan XP T1→T2 / T2→T3 / T3→T4 | Max ammo V1 → V4 → Titan | Bolts/round (story → Titan) |
|---|---|---|---|---|---|---|---|
| 2 | Lacerator → Dual Lacerators | 0 (start) | 3,000 / 9,000 / 15,000 | 250,000 | 27,000 / 55,000 / 205,000 | 60 → 120 → 120 | 2 → 15 |
| 3 | Concussion Gun → Concussion Cannon | 10,000 | 6,000 / 9,000 / 12,000 | 250,000 | 50,000 / 78,000 / 158,000 | 25 → 30 → 25 | 8 → 85 |
| 4 | Acid Bomb Glove → Acid Detonator | 0 | 3,000 / 6,000 / 9,000 | 250,000 | 27,000 / 55,000 / 55,000 ¹ | 5 → 10 → 8 | 35 → 275 |
| 5 | Agents of Doom → Agents of Dread | 25,000 | 6,000 / 9,000 / 12,000 | 250,000 | 27,000 / 100,000 / 250,000 | 6 → 10 → 10 | 100 → 500 |
| 6 | Bee Mine Glove → Killer Bee Mine | 50,000 | 6,000 / 7,500 / 9,000 | 250,000 | 50,000 / 142,000 / 225,000 | 8 → 8 → 8–12 | 50 → 300 |
| 7 | Static Barrier → Repulser Field | 65,000 | 15,000 / 18,000 / 21,000 | 2,500,000 | 24,000 / 27,000 / 30,000 | 5 | 200 → 5,000 |
| 8 | Shock Rocket → Electro Rocket | 55,000 | 15,000 / 19,000 / 42,000 | 1,250,000 | 60,000 / 145,000 / 250,000 | 20 → 22 → 18–24 | 80 → 1,000 |
| 9 | Sniper Mine → Deadeye Mine | 50,000 | 4,000 / 5,500 / 7,000 | 500,000 | 50,000 / 142,000 / 225,000 | 8 → 10 → 8 | 75 → 500 |
| 10 | Scorcher → Incinerator | 20,000 | 7,000 / 8,500 / 10,000 | 250,000 | 27,000 / 55,000 / 205,000 | 60 → 90 → 90 | 2 → 15 |
| 11 | Laser Tracer → Optical Maser Array | 85,000 | 15,000 / 27,000 / 45,000 | 3,000,000 | 65,000 / 225,000 / 350,000 | 200 → 300 → 300 | 10 → 75 |
| 12 | Suck Cannon → Vortex Cannon | 30,000 | 3,500 / 5,000 / 7,000 | 300,000 | 12,500 / 43,000 / 67,500 | capacity 8 → 16 → 10–16 | no ammo |
| 13 | Mootator → Armoogeddon | 0 | 12,000 / 14,000 / 16,000 | 1,500,000 | 50,000 / 142,000 / 225,000 | no ammo | no ammo |
| 15 | RYNO → RYNOCERATOR | **9,999,000** | 85,000 / 350,000 / 999,000 | — (no Titan rows; 4 levels) | — | 30 → 50 | 5,000 |
| 14 | Mini-Turret Glove | row named "CUT" | — | — | — | — | — |

¹ Acid Bomb's gadget record points level 6 and level 7 at the **same** row (T2→T3 and T3→T4 both 55,000). V1 Acid Bomb, Mootator and Lacerator have price 0: they are given, not sold (vendor table §6). 13 usable weapons; the Singularity Gun texts exist but no gadget record uses them.

**Names.** V2/V3 are "<name> V.2/V.3"; V4 names as in the table. Titan levels use the format strings "Titan %s", "Titan %s V.2", "V.3", "V.4" (text 1993–1996); which name fills `%s` (V1 base name or V4 name) was not traced. Confidence: prices, XP, ammo **high** (direct table read, 13 weapons × 8 rows, consistent in 15 modules); Titan-price meaning **medium**.

**Weapon mods** (mod rows inside the weapon table; key table 0x2AD910): price in bolts.

| Weapon | Mods (price) |
|---|---|
| Lacerator | Double Barrel 30,000; Lock-On 5,000 |
| Concussion Gun | Wide Barrel 15,000; Charge Up 50,000; Lock-On 5,000 |
| Acid Bomb Glove | Acid Burn 30,000; Epoxy 50,000 |
| Agents of Doom | Explosive 450,000; Launcher 20,000 |
| Bee Mine Glove | Worker 5,000; Hive Bomb 300,000 |
| Static Barrier | Reflection 250,000; Mirage 1,250,000 |
| Shock Rocket | After Shock 25,000; Multi Launcher 2,000,000; Lock-On 5,000 |
| Sniper Mine | Split Beam 25,000; Smart Reflector 750,000 |
| Scorcher | Sunflare 200,000; Spitfire 15,000 |
| Laser Tracer | Pierce 1,250,000; Ricochet 500,000 |
| Suck Cannon | Bounce 600,000 |

## 5. Gadgets and items (same table, gadget ids 16–24)

| Id | Item | Row price | Type |
|---|---|---|---|
| 16 | Hypershot | 5,000 | gadget (story) |
| 17 | Sprout-O-Matic | 0 | gadget (story) |
| 18 | Polarizer | 0 | gadget (story) |
| 19 | PDA | 50,000 | gadget, sold on Challax |
| 20 | Shrink Ray | 0 | item (story) |
| 21 | Bolt Grabber | 5,000 | item, sold on Medical Outpost Omega |
| 22 | Grind Boots | 0 | item (story) |
| 23 | Map-O-Matic | 50,000 | item, sold on Dayni Moon |
| 24 | Box Breaker | 20,000 | item, sold on Medical Outpost Omega |

Heli-Pack, Thruster-Pack, Gravity Boots and Charge Boots have names in the text bank but no gadget record.

## 6. Vendor stock by planet (`vendor.py`; switch at 0x131B4 on the current level, case table 0x1BF048)

Items are added to the vendor when the planet loads; entries marked CM are added only when the Challenge Mode test (`0x22A24`) is true.

| Planet | Weapons and items | Mods |
|---|---|---|
| Pokitaru | Concussion Gun; **RYNO (CM only)** | — |
| Ryllus | Agents of Doom | — |
| Kalidon | Scorcher | Lock-On (Lacerator), Wide Barrel; CM: Bounce, Explosive, Reflection, Sunflare, Hive Bomb |
| Metalis | — | — |
| Dreamtime | Suck Cannon | — |
| Medical Outpost Omega | Bee Mine Glove, Bolt Grabber, Box Breaker | — |
| Challax | Sniper Mine, PDA | Lock-On (Concussion), Charge Up, Epoxy, Acid Burn, Double Barrel, Worker; CM: Multi Launcher, Smart Reflector, Pierce |
| Dayni Moon | Shock Rocket, Map-O-Matic | — |
| Inside Clank | Static Barrier | — |
| Quodrona | Laser Tracer | Lock-On (Shock Rocket), Spitfire, Launcher, Split Beam, After Shock; CM: Mirage, Ricochet |

Confidence: **medium-high** (one function, LEVEL_01 copy; the decoder's call/branch tracking was checked by hand for Pokitaru, Kalidon and Quodrona). Where Titan upgrades are offered in the vendor UI was not traced.

## 7. Armour (pieces 0x2A8F20, 28 × 20 bytes; set names 0x2A9154; reduction 0x2A91A8)

7 sets × 4 pieces (body, helmet, gloves, boots; slot ids 0/1/2/4). **No armour prices exist**: the vendor code and tables hold none, and armour comes from `ArmorPickup` objects in levels and from Clank Challenge prizes (§9). Damage reduction is per piece, summed over the four slots (`0x608`), and applied as damage × (1 − total) in the hero-damage function (0x38850); the menu shows total × 100 (0xABF48). One extra term (`0x5E0`, a float in a game object) is added to the sum; probably the combination-set bonus, not confirmed.

| Set | Per piece | Full set | Source of pieces |
|---|---|---|---|
| 1 Wildfire | 5% | 20% | pickups (not read) |
| 2 Sludge Mk. 9 | 9% | 36% | Helmet = Metalis Gadgebot Survival 5; rest pickups |
| 3 Crystallix | 12% | 48% | Helmet = Metalis Destruction Derby 5; Gloves = Metalis Gadgebot Toss 5 |
| 4 Electroshock | 16% | 64% | pickups |
| 5 Mega-Bomb | 21% | 84% | Gloves = Dayni Gadgebot Toss 5; Boots = Dayni Gadgebot Survival 5 |
| 6 Hyperborean | 23% | 92% | pickups, Challenge Mode (per intake sources; see below) |
| 7 Chameleon | 24% | 96% | pickups, second Challenge Mode (per intake sources) |

**Playthrough gating.** `ArmorPickup` has a `playthroughReq` field (pvar +0x1C, struct text at 0x2D0760); its update (0x111DD4) hides the pickup while the playthrough counter (save +0x1C38) is below it. This is the mechanism behind "Hyperborean in Challenge Mode, Chameleon in the second Challenge Mode", but each pickup's value lives in the compressed WADs and was not read. Combination sets (text bank, table 0x2A9250): Fire-Bomb, Shock Crystal, Wildburst, Triple Wave, Ice II, Stalker; Shardblast has text but no row. Confidence: reduction values **high** (table + code), set/slot mapping **high**, playthrough mechanism **medium**.

## 8. Health (nanotech), XP and Challenge Mode

**Health from hero XP** (table 0x2AE3C4, records {level, cumulative XP, max health}; caps 0x2AE3AC = {46, 71}; reader `0x225F0`/`0x22688`). Start 5 health at 0 XP; +1 max health per level.

| Point | Cumulative XP | Max health |
|---|---|---|
| Level 1 | 1,800 | 6 |
| Level 10 | 24,750 | 15 |
| Level 25 | 90,000 | 30 |
| **Story cap** (entry 45) | **229,500** | **50** |
| **Challenge Mode cap** (entry 70) | **488,250** | **75** |

The cap index is min(playthrough, 1) (`0x22A8C` returns the playthrough count capped at 3), so the second Challenge Mode has the same 75 cap. Confidence: **high**.

**Challenge Mode state.** Playthrough count = save +0x1C38, incremented when a new Challenge game starts (L10 0x22498). "In Challenge Mode" (`0x22A24`) = playthrough > 0 **and not Hardcore** (game var 0x92).

| ID | Rule | Evidence | Confidence |
|---|---|---|---|
| CM-1 | **Bolt multiplier**, shown as "x%d" on the HUD. Var 0x9E = multiplier (1 outside CM), var 0x9F = kill count. Each kill adds 1; when the count reaches the threshold the multiplier rises and the count resets. **Cap ×12.** Kills needed: ×1→2: 1, →3: 1, →4: 2, →5: 3, →6: 3, →7: 5, →8: 5, →9: 6, →10: 6, →11: 8, →12: 10 (50 kills from ×1 to ×12). | 0x22CD4, thresholds 0x2AE37C, getter 0x22D94 | high |
| CM-2 | **Multiplier resets to ×1 (count 0) when Ratchet takes damage**; also on two other paths (0x21BB4, 0x35AE4; probably death/level load). | 0x22CA0 called from the hero-damage function 0x387A8 | high (damage), medium (others) |
| CM-3 | Breakable crates' bolt total per planet = 1,000 × planet number (Pokitaru 1,000 … Quodrona 10,000), **×2 in CM**. Bolt pickups also carry a separate `boltAmountReplay` value for replays. | 0x2599C, table 0x2AE944; pvar text 0x2D1728 | high / medium |
| CM-4 | **Enemy values per planet** (table 0x2CF0D0, 10 planets × {story, CM} × two blocks, read as table[planet][CM? 1:0]). Block A is stored into enemy health fields (+0x6C/+0x70/+0x74); block B is passed to the hero-damage call. See table below. | 0x122D8C, 0x17AA80, 0x3C7BC, 0x429E8 | medium (which block is health vs damage is inferred from where each is stored) |
| CM-5 | Health cap 75 instead of 50 (§8). | 0x2AE3AC | high |
| CM-6 | Vendor adds the RYNO and 13 extra mods (§6). | 0x131B4 | medium-high |
| CM-7 | Weapon XP catch-up uses planet + 10 in CM (§4). | 0x1F9C8, 0x20418 | medium |
| CM-8 | Carried into CM, per the end-of-game prompt (text 1583): all weapons, armour, bolts and skill points. The routine that saves and restores state (L10 0x22CE0) reads game vars 0x77–0x7E, 0x82–0x88 and more; the vars were not named one by one. | text 1583; L10 0x171194–0x171264 | medium |
| CM-9 | Second CM: same factors (CM-4 uses a yes/no test) and the same health cap; the only playthrough-count use found is armour `playthroughReq` (§7). | 0x22A24, 0x22A8C callers | medium |

**Per-planet enemy values** (three or four tiers per planet; story → CM):

| Planet | Health tiers story | Health tiers CM | Attack tiers story | Attack tiers CM |
|---|---|---|---|---|
| Pokitaru | 1 / 3 / 5 | 48 / 192 / 288 | 1 / 1.75 / 2 | 32 / 59.5 / 80 |
| Ryllus | 2 / 8 / 12 | 57 / 288 / 342 | 1 / 3 / 7 | 44.2 / 73.6 / 110.4 |
| Kalidon | 4 / 16 / 32 | 68 / 272 / 408 | 1 / 4 / 0 | 65.9 / 109.8 / 164.7 |
| Metalis | 64 / 64 / 64 | 270.8 / 270.8 / 270.8 | 9 / 9 / 0 | 270.8 / 270.8 / 0 |
| Dreamtime | 7 / 24 / 40 | 81 / 324 / 486 | 4 / 0 / 8 | 78.7 / 131.1 / 196.7 |
| Medical Outpost Omega | 10 / 32 / 64 | 97 / 388 / 582 | 7 / 12 / 15 | 82.7 / 137.8 / 206.7 |
| Challax | 15 / 64 / 100 | 116 / 464 / 696 | 6 / 12 / 20 | 162.5 / 270.8 / 406.3 |
| Dayni Moon | 20 / 96 / 144 | 139 / 556 / 834 | 10 / 20 / 30 | 170 / 283.3 / 425 / 425 |
| Inside Clank | 29 / 128 / 192 | 166 / 664 / 996 | 13 / 30 / 40 | 177.5 / 295.8 / 443.8 |
| Quodrona | 37 / 160 / 200 | 199 / 796 / 1,194 | 13 / 30 / 55 / 60 | 187.5 / 312.5 / 468.8 / 500 |

The units are the game's own (Ratchet's health counts 5–75); how armour and the hidden per-enemy tier choice combine is not traced.

## 9. Collectibles and extras

### Skill points (table 0x2C58C0, 25 × 12 bytes {flag, title, condition, planet, level})

25 skill points, 24 distinct names ("Ultimate Gladiator" is on both Metalis and Dayni). The condition column is the game's own condition text, paraphrased.

| Planet | Skill point | Condition (data) |
|---|---|---|
| Pokitaru | Train Faster | training section under 1:32 |
| Pokitaru | Don't Rock the Boat | boat challenge with no hits |
| Pokitaru | Do Cows Get Crabby? | turn 26 crabs into cows (Mootator/Armoogeddon) |
| Ryllus | Bury the Pygmies | Bury Blossoms eat 4 Pygmy tribesmen |
| Ryllus | Lights, Camera, Action! | destroy 10 floating cameras |
| Ryllus | Ship It | break every crate on the planet |
| Kalidon | Explosive Ordnance Disposal | clear all remote bombs in the Gravity Boot sphere |
| Kalidon | Super Lombax | 25 kills in a row without being hit |
| Kalidon | Be A Cool Skyboarder | win a Skyboard race without boost |
| Metalis | Shutout | win a Gadgebot Toss with no opponent goals |
| Metalis | Terror of the Skies | over 600 points in the Giant Clank challenge |
| Metalis | Ultimate Gladiator | all Clank arena challenges (Metalis) |
| Dreamtime | Friends Don't Hurt Friends | Giant Clank fight with no hits |
| Dreamtime | Night Terrors | last-island enemy waves under 0:45 |
| Medical Outpost Omega | Be An Awesome Skyboarder | master Skyboard challenge under 3:25 |
| Challax | Take Them Down A Shock | 23 Shock Troopers without dying |
| Challax | High Tech Weapons Master | enemy section without Lacerator, Acid Bomb Glove, Concussion Gun, Shock Rocket, Laser Tracer, Sniper Mine or RYNO |
| Challax | No More Varmints! | over 1,535 points in the Giant Clank challenge |
| Dayni Moon | Ultimate Gladiator | all Clank arena challenges (Dayni) |
| Dayni Moon | Wool Protest | finish the planet without killing an Angry Ram |
| Dayni Moon | Bouncy, Bouncy, Bouncy | 10 high jumps in a row on a bouncy plant |
| Inside Clank | Not the Shock of Me Now | no hits inside Clank's head |
| Inside Clank | Ratchet… Just Ratchet | enemy section with the wrench only |
| Quodrona | Elite Annihilation | over 70 Elite clones in the Elite clone fight |
| Quodrona | Storm the Front | enemy section under 1:45 |

Confidence: **high** (direct table; matches the 25 skill point icons). The thresholds are the game's display text; the code checks (e.g. SkillPoint_L01 timers) were not compared value by value.

### Cheats (table 0x2C4704, 14 × {name, skill points needed, icon, id})

| Skill points | Cheat |
|---|---|
| 1 | Big Headed Giant Clank |
| 3 | Big Headed Clank |
| 5 | Big Headed Ratchet |
| 7 | She's On Fire |
| 8 | More Cowbell |
| 10 | Mirrored Levels |
| 12 | Super Bloom |
| 14 | Big Headed Enemies |
| 16 | Weapon Switching |
| 20 | Bolt Confusion |
| 24 | Old Timey; Mooo!; **Hardcore Mode** |
| 25 | Climb the Treehouse |

"HUD Customization" (id 8) has a name but no row (probably always available). The second column is read as the skill point requirement: it rises monotonically to 25, the skill point total. Confidence: **medium-high** (field meaning inferred).

### Skins (table 0x2C57FC; cost checked against titanium-bolt balance var 0x89 at 0xB78B4)

| Skin | Titanium bolts |
|---|---|
| Wear Current Armor | 0 |
| Tropical Vacation | 4 |
| Super Incognito | 4 |
| Ratchetzilla | 6 |
| Plundering Pirate Captain | 6 |

Total **20**, which matches the 20 titanium bolts. Spending reduces var 0x89 (`0x22C44`); collecting a bolt adds 1 (`0x22B78`). A "play as Dan" unlock text exists (2583); its trigger was not found. Confidence: **high** for costs.

### Titanium bolts

Each bolt object has a `u8 id` (pvar); its found-flag is bit (id − 1 + 4 × ((planet − 1) & 1)) of game var 0x84 + (planet − 1) / 2 (`0x22B78`/`0x22BD4`), so **at most 4 per planet** (planets 1–10, vars 0x84–0x88). `levelToFake` lets a bolt in a side level (Skyboard, Giant Clank) count for its planet. **Per-planet counts are not decoded** (placements are in the compressed WADs). Confidence: mechanism high; counts open.

### Clank Challenges (rewards L04 0x2E35AC / L08 0x30F5DC: planet × 0xF0 + category × 0x50 + challenge × 0x10, {type, bolts, armour piece, id})

Two arenas (Metalis, Dayni Moon) × three categories × five challenges = 30. Prizes 1st–5th: **1,000 / 2,000 / 3,000 / 4,000 / 5,000 bolts**; the 5th also gives an armour piece where listed. Type 2 = armour; if already owned, the prize turns into bolts (`0x118FE8`).

| Arena | Destruction Derby (5th) | Gadgebot Toss (5th) | Gadgebot Survival (5th) |
|---|---|---|---|
| Metalis | Buzzsaw Blitz … Smasherbot's Revenge: **Crystallix Helmet** | Little League … The Uber Finals: **Crystallix Gloves** | Take Two For the Team … Nigh Impossible: **Sludge Mk. 9 Helmet** |
| Dayni Moon | Welcome to Dayni … Smasherbot Returns!: bolts only | HAY-re We Are! … The Ultimate Showdown: **Mega-Bomb Gloves** | Two's A Crowd … Infinite Improbability: **Mega-Bomb Boots** |

Validation: the game's description of the last Metalis Survival challenge promises Sludge armour, and the decoded prize is the Sludge Mk. 9 Helmet (1 of 1). The "won every challenge on this planet" award (text 1009) was not traced. Confidence: **medium-high**.

### Skyboard races and Giant Clank

- Skyboard: Kalidon races Learner's Permit, Speeding Ticket, Tricky Air, Master's Challenge (LEVEL_22); Outpost Omega races Interior Decorating, Danger High Voltage, The Vortex, Vertigo (LEVEL_23). The prize string is read from the race object's data (L22 0xB1A88 "Prize: %s" with a per-object pointer), so prizes are **not decoded**.
- Giant Clank: LEVEL_15 (Metalis) and LEVEL_21 (Challax); skill points at 600 and 1,535 points. Rewards not decoded.

## 10. Hardcore Mode (excluded)

A cheat unlocked at 24 skill points (§9). Game var 0x92 marks it; while it is set the game does not count as Challenge Mode. The game warns that nothing is saved in this mode (text 1989), and beating it shows a special message (text 1990, L10 0x17115C). Not routed (owner rule).

## 11. Not decoded, and why

| Item | Status |
|---|---|
| Titanium bolts per planet (20 total) | Placements in compressed level WADs; WAD codec not decoded. Max 4 per planet from the flag layout. |
| Armour pickups (which pieces where; which need playthrough 1 or 2) | Same: in the WADs. Mechanism found (§7). |
| Skyboard race prizes, Giant Clank rewards, "all challenges won" award | Per-object data or untraced code. |
| Titan name format (`%s` = V1 or V4 name) | Not traced. |
| Where Titan upgrades are bought (vendor screen in CM) | Row prices found; vendor UI path not traced. |
| Exact carry-over var list into CM | Vars read by L10 0x22CE0 not named. |
| Armour extra term (`0x5E0`) | Probably combination-set bonus; not confirmed. |
| "Play as Dan" unlock | Text only. |
| Bolt multiplier's effect on each bolt source | Getter is read by 4 call sites (0x258A0, 0xA6030, 0x11F874, 0x11F994); the multiplication itself not read. |
| OpenRAC PS2 decomp | Not used; could name functions if the WAD format or vendor UI need it later. |
