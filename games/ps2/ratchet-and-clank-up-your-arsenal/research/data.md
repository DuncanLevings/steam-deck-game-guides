# Game data — Ratchet & Clank: Up Your Arsenal (PS2), NTSC-U v1.00 (SCUS-97353)

Updated 2026-12-22. Owner's disc image, read on the owner's PC. Dumps, decoded tables and extracted text stay in `source-notes/data/` (git-ignored); decoders in `source-notes/tools/dec3/` (git-ignored). Nothing below is game text beyond short item names.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `source-notes/data/disc/rc3.iso`, 4,379,377,664 bytes; SYSTEM.CNF copied to `data/disc/system.cnf` | disc |
| Executable | `baserom/us/boot_elf.elf`, SHA-1 **487975305f8a263c750dfede50391b575ed07835** | equals rac3-decomp `config/us/programs.tsv` line 6 (`boot_elf`) |
| Level programs | 51 `baserom/us/levels/NN_name.elf` plus `frontbin`, `i5bootn`, `mp_core` | `python tools/levels.py --version us dump` ran clean (it checks each program against `programs.tsv`) |

So every value below is read from the owner's exact build. The decomp's C is PAL; NTSC-U addresses come from its `config/names.tsv` rows that cite "NTSC-U" (open-rac-engine symbols) and from `config/us/levels/functions.tsv` (every function's place in every level). Addresses below are NTSC-U, in Veldin's (level 01) copy unless marked. Levels load their own `.data/.text`, so each table was checked in all 34 single-player level programs (01–36 less the gaps); none exists in the multiplayer programs (39–55).

## 2. Sources and tools

- **rac3-decomp** (OpenRAC), shallow clone `source-notes/tools/rac3-decomp`, commit 5bb12e1 (2026-12-22). `baserom/SCUS_973.53.iso` is a hard link to the owner's image.
- `tools/dec3/mips3.cjs`: disassembler over the boot, frontbin and level ELFs (`dis`, `xref`, `imm`). `basestore.cjs` / `baseref.cjs` find stores / loads to an address reached as lui/addiu base + offset; `callers.cjs` finds calls to a function's copy in every level; `fnof.py` maps an address to its enclosing function and decomp name.
- `tools/dec3/elf3.py` (memory view of any program), `txt3.py` (English text bank: uncompressed on the disc at ISO 0x8C9E8000, identical copy at 0x8CA2C000, 3,570 records of {offset, id, −1, 0}; output `data/tables/text_en.json`, private).
- `tools/dec3/wad3.py`, `mobys3.py`: level TOC at sector 1001 (0x60-byte headers), gameplay file WAD-decompressed with the decomp's `tools/unpack_wad.py`; moby instances at header +0x4C (0x88-byte records: uid +0x10, class +0x28, position +0x40, pvar index +0x58), pvar table +0x5C, pvar data +0x60. Cached to `data/gameplay/NN.bin`.
- Generators: `wt3.py` (→ `weapon_table_us.json`), `skills3.py` (→ `skill_points_us.json`), `hp3.py` (→ `health_steps_us.json`), `cm3.py` (→ `cm_multipliers_us.json`).

## 3. Decoded tables

### T1 — Weapon and gadget table (0xF0-byte rows, 203 rows, Veldin 0x2C5640)

Located from `weapon_level_up` (0x416640: `lui 0x2C / addiu 0x5640`, row × 240). Identical in all 34 single-player levels. Rows past 202 are zero.

| Offset | Meaning | Evidence |
|---|---|---|
| +0x01 | level 0–7 (V1–V8) | row data |
| +0x04 / +0x44 | level name / base name, text ids | row data |
| +0x46 / +0x48 | next / previous row | `weapon_level_up` |
| +0x68 | cumulative weapon XP to leave this level (`item_xp` 0x142DE0 compared at ×32) | `weapon_level_up` |
| +0x7C | price | `vendor_price` 0x4B6C98 |
| +0x80 | second price, differs on a few rows; use not traced | row data |
| +0x84 | bolts per round at the vendor | `vendor_buy` |
| +0x86 | bolts per round ×10, used when the vendor is opened in mode 4 | 0x4B8C7C, 0x4BECBC, `vendor_open` 0x4B7A08 |
| +0x88 / +0x8A / +0x8E | pickup amount / max ammo / starting ammo | row data |

**Price rule.** Only the current row's +0x7C is charged. The Mega row's price is the V5 row's +0x7C (copied by 0x417810). Note 2026-12-24 (Stage 5 audit): the decoded V5 rows do not hold the Mega prices (e.g. the Shock Blaster V5 row holds 0); the Mega prices used everywhere are the Mega rows' own +0x7C values, so the copy direction in this sentence is unconfirmed. A Mega row is offered only **in Challenge Mode**, for an owned weapon at V5, never for item 151 (RY3NO) (`vendor_weapon_list` 0x4B6E88). Buying Mega (`weapon_buy_mega` 0x4176F8) sets level 6 (row level 5), fills ammo, resets weapon XP to 0. Outside Challenge Mode a V5 weapon gets no kill XP (`moby_killed` 0x4412D0).

**UYA weapons** (XP is cumulative weapon XP for V1→V2, →V3, →V4, →V5; Mega→Giga, Giga→Omega):

| Weapon (item) | V1 price | Bolts/round | XP to V5 | V5 name | Mega price | Mega→Giga / →Omega | Max ammo V1→V5→Omega |
|---|---|---|---|---|---|---|---|
| Shock Blaster (39) | 0 | 5 | 150/400/700/1,000 | Shock Cannon | 420,000 | 10,000 / 25,000 | 30→50→60 |
| N60 Storm (47) | 15,000 | 2 | 200/500/1,500/3,300 | N90 Hurricane | 460,000 | 15,000 / 37,500 | 150→300→400 |
| Infector (55) | 18,000 | 20 | 400/800/2,000/3,800 | Infecto-Bomb | 220,000 | 10,000 / 25,000 | 15→20→30 |
| Annihilator (63) | 150,000 | 20 | 800/2,400/6,400/12,400 | Decimator | 580,000 | 10,000 / 25,000 | 20→25→30 |
| Spitting Hydra (71) | 40,000 | 5 | 300/900/1,800/3,000 | Tempest | 540,000 | 15,000 / 37,500 | 15→15→20 |
| Disc Blade Gun (79) | 175,000 | 10 | 700/2,100/6,100/12,100 | Multi-Disc Gun | 500,000 | 10,000 / 25,000 | 25→25→30 |
| Agents of Doom (87) | 60,000 | 75 | 400/1,000/3,000/6,000 | Agents of Dread | 660,000 | 7,500 / 20,000 | 6→8→12 |
| Rift Inducer (95) | 180,000 | 100 | 800/2,400/6,400/12,400 | Rift Ripper | 780,000 | 15,000 / 37,500 | 8→12→16 |
| Holo Shield Glove (103) | 30,000 | 20 | 150/450/1,350/2,700 | Ultrashield Launcher | 140,000 | 5,000 / 12,500 | 8→12→14 |
| Flux Rifle (111) | 75,000 | 50 | 200/600/1,500/2,900 | Splitter Rifle | 340,000 | 7,500 / 20,000 | 10→15→20 |
| Nitro Launcher (119) | 0 | 50 | 200/500/1,100/2,600 | Nitro Eruptor | 380,000 | 7,500 / 20,000 | 8→12→16 |
| Plasma Whip (127) | 7,500 | 3 | 200/800/1,800/3,300 | Quantum Whip | 180,000 | 10,000 / 25,000 | 25→50→60 |
| Suck Cannon (135) | 8,000 | no ammo | 200/600/1,200/2,000 | Vortex Cannon | 100,000 | 5,000 / 12,500 | — |
| Qwack-O-Ray (143) | 200,000 | no ammo | 1,000/3,000/8,000/16,000 | Qwack-O-Blitzer | 300,000 | 10,000 / 25,000 | — |
| RY3NO (151) | 3,000,000 | 1,000 | 20,000/50,000/90,000/140,000 | RYNOCIRATOR | none (5 levels only) | — | 25→50 |

**Going Commando weapons carried over** (V1 rows 16/17/19/21/22; higher levels in rows 160–197):

| Weapon (item) | V1 price | Bolts/round | XP to V5 | V5 name | Mega price | Mega→Giga / →Omega |
|---|---|---|---|---|---|---|
| Plasma Coil (16) | 250,000 | 50 | 8,000/18,000/30,000/44,000 | Plasma Storm | 820,000 | 15,000 / 37,500 |
| Lava Gun (17) | 40,000 | 1 (3 from V2) | 600/1,500/2,700/4,200 | Liquid Nitrogen Gun | 260,000 | 10,000 / 25,000 |
| Bouncer (19) | 150,000 | 50 | 2,500/8,500/18,500/30,500 | Heavy Bouncer | 740,000 | 10,000 / 25,000 |
| Miniturret Glove (21) | 25,000 | 15 (30 from V2) | 400/1,000/2,000/3,500 | Megaturret Glove | 620,000 | 10,000 / 25,000 |
| Shield Charger (22) | 250,000 | 500 | 2,200/5,000/9,600/16,800 | Tesla Barrier | 700,000 | 12,000 / 30,000 |

Intermediate rows of these carry odd prices (e.g. Plasma Coil V2 row 2,000,000); they are never charged.

**OmniWrench** (item 9): rows 9 → 164 → 165 → 198–202 = V1–V8, no XP thresholds (V8 −1). Level names exist in the text bank (OmniWrench V2–V8). How it upgrades is not traced (§4).

**Gadgets in the table** (+0x7C; whether a vendor sells them is not traced): Heli-Pack 1,000; Thruster-Pack 2,000; Hydro-Pack 2,000; Map-O-Matic 2,000; Levitator 20,000; Grind Boots 2,000; Hypershot 1,000; Refractor 1,000; Hacker 1,000; Tyhrra-Guise, Warp Pad, Nano-Pak, PDA 10,000 each; Charge Boots 999,999 (placeholder). Gravity Boots, Glider, Commando Suit (rows 6 → 156 → 159), Bolt Grabber V2 also present.

### T2 — Vendor availability (Veldin 0x2D1580, {item, level} pairs, read by 0x4175C8)

Identical in all 34 levels. An item is listed once its planet has been visited (byte 0x1D5570 + level) or while on that planet; **in Challenge Mode every item is listed**. Holo Shield Glove instead needs byte 0x14271D.

| Planet | Items |
|---|---|
| Veldin | Shock Blaster, Nitro Launcher |
| Florana | N60 Storm, Plasma Whip |
| Starship Phoenix | Infector, Suck Cannon |
| Marcadia | Spitting Hydra |
| Annihilation Nation | Agents of Doom |
| Aquatos | Flux Rifle, Miniturret Glove, Lava Gun |
| Tyhrranosis | Annihilator, Holo Shield Glove (flag) |
| Obani Moons | Disc Blade Gun |
| Holostar Studios | Rift Inducer |
| Aridia | Qwack-O-Ray |
| Thran Asteroid Belt | Bouncer |
| Koros | Plasma Coil |
| Mylon | Shield Charger |
| (level −2) | RY3NO — never satisfies the planet rule; how it is obtained is not traced (§4) |

### T3 — Earlier-game saves

| ID | Effect | Evidence |
|---|---|---|
| S-1 | **RC1 save**: bit 0 of 0x1426A8 set when byte +0x27 of a type-10 record in the RC1 save is nonzero. With it, `vendor_discount_check` 0x4BBD58 sets 0x244EBC and `vendor_price` charges **×9/10** on every weapons-vendor price, Mega included. The game calls it a former-Gadgetron-employee discount. Which RC1 achievement sets that byte is not identified. | stores 0x432234 / 0x432240; 0x4BBD58; 0x4B6C98 |
| S-2 | **Going Commando save**: sets 0x80 of 0x1426A8 and one bit per owned GC weapon (GC items 41/29/37/45/28 → 0x2 Miniturret Glove, 0x4 Lava Gun, 0x8 Bouncer, 0x10 Shield Charger, 0x20 Plasma Coil). Those weapons are listed **free** (0x4BBAF0, marked by 0x4BBA70). | 0x4324E8–0x43253C |
| S-3 | Vendor mode 4 (`vendor_open(4)` sets vendor +0x5C): the five GC weapons get no ammo rows and rounds cost +0x86 (10×). This matches the PDA (ammo anywhere at 10×, not for Slim's weapons: S001, D-TX 5039), so mode 4 is the PDA (inference, high). | 0x4B7A08, 0x4B8C7C |

### T4 — Armour (`armor_vendor_list` 0x4B7420)

5 armours, 0–4 (`armor_worn` 0x1426A0). Prices at 0x1DACB8 (s32 ×5, identical in all 34 levels); damage factors at `$gp`−2272 = 0x1DBFD0 (f32 ×5), applied in `hero_take_hit` 0x4E9AD8 → 0x4DC1A8 (index capped at 4).

| # | Name (text 5100–5104) | Price | Damage taken |
|---|---|---|---|
| 0 | Alpha Combat Suit | — (start) | ×1.00 |
| 1 | Magnaplate Armor | 10,000 | ×0.67 |
| 2 | Adamantine Armor | 60,000 | ×0.50 |
| 3 | Aegis Mark V Armor | 250,000 | ×0.33 |
| 4 | Infernox Armor | 1,000,000 | ×0.20 |

The vendor lists only armours above the one worn, each when unlocked (`skin_unlocked` 0x4B7370 bit) or in Challenge Mode. Unlocks (0x4B73B8): 1 always; 2 when byte 0x142CC1 (item_owned[33]) is set; 3 when 0x142700 is set; 4 when planet-visited byte for level 6 (Starship Phoenix under attack) is set. Mapping of item 33 and 0x142700 to story events is not traced. Name ↔ number mapping is inferred from the text-id order and the 1,000,000 price matching the "buy Infernox" skill point; the menu's own text lookup (id + 0xEA92) was not resolved.

### T5 — Max health (Nanotech) from XP (Veldin 0x2C4CA0, `xp_level_check` 0x50F920 → 0x50F828)

Table of (s16 XP step, s16 gain) pairs, identical in all 34 levels, real data through 191 entries. Hero XP is 0x142694 (compared at /32). Max = 10 + gains of the entries reached + **1 per nonzero byte of 0x1426B0–0x1426B9** (10 flags, loop 0x50F990–0x50F9BC).

The loop (0x50F8AC/0x50F8BC) applies at most **90 entries outside Challenge Mode** and **191 in it**:

| Point | Cumulative XP | Max from XP |
|---|---|---|
| Entry 10 | 1,360 | 19 |
| Entry 50 | 16,510 | 59 |
| Entry 90 (story cap) | 93,210 | **99** |
| Entry 191 (Challenge cap) | 697,210 | **200** |

**Corrected in Pass 2 (P2-7):** the counter is checked after each gain, so the story applies 91 entries, not 90: story max = **100**, Challenge Mode = 200. At 200 the game awards a trophy (text 4786) and sets 0x14279B. What sets the 10 flags at 0x1426B0 was not found (no direct store; probably indexed). Text 1183 "Nanotech Boost" exists, so these are likely boost pickups; if all 10 exist, the story cap would be 109, not 100 — **unresolved**, see §4.

### T6 — Skill points (Veldin 0x2EB688, 0x14-byte records {level, title id, desc id, index, x}), 30 rows

Identical in all 34 levels. Short names (titles) by planet:

| Planet | Count | Skill points |
|---|---|---|
| Florana | 1 | Stay squeaky clean |
| Starship Phoenix | 4 | Strive for arcade perfection; Beat Helga's best time (VR Hypershot course under 0:50); Turn up the heat (buy Infernox Armor); Monkeying Around |
| Marcadia | 1 | Reflect on how to score |
| Annihilation Nation | 4 | Bash the bug; Be an eight time champ; Flee Flawlessly; Lights, camera, action! |
| Aquatos | 1 | Search for sunken treasure |
| Aquatos Sewers | 1 | Hit the motherload (all Sewer Crystals) |
| Tyhrranosis | 1 | Be a sharpshooter |
| Daxx | 1 | Bugs to Birds |
| Obani Moons | 1 | Get to the belt |
| Rilgar | 1 | Bash the party |
| Holostar Studios | 1 | Feeling Lucky? |
| Kerwan | 1 | 2002 was a good year in the city |
| Crash Site | 2 | Suck it up!; Aim High |
| Aridia | 2 | Zap back at ya'; Go for hang time |
| Thran Asteroid Belt | 1 | Break the Dan |
| Koros | 1 | You break it, you win it |
| Mylon | 1 | Spread your germs |
| Vid-comics 1–5 | 5 | Set a new record for Qwark: 1 under 2:40, 2 under 2:10, 3 under 1:50, 4 under 4:45, 5 under 2:00 |

Award conditions beyond the times above were not traced in code.

### T7 — Titanium Bolts (class 0x46E), 40

Update at Florana 0x325618 sets flag 0x1BBB18 + level×8 + slot (0x325930). Count code 0x44F4C8 sums levels 0–36, capped at 40; 0x142725 holds the number spent (skins).

| Planet (level) | Placed | Planet (level) | Placed |
|---|---|---|---|
| Florana (2) | 2 | Obani Moons (11) | 2 |
| Starship Phoenix (3) | 2 (+5 vid-comic) | Holostar Studios (13) | 3 |
| Marcadia (4) | 3 | Koros (14) | 2 |
| Daxx (5) | 2 | Kerwan (16) | 2 |
| Annihilation Nation (7) | 2 | Crash Site (17) | 1 |
| Aquatos (8) | 3 | Aridia (18) | 2 |
| Tyhrranosis (9) | 2 | Thran Asteroid Belt (19) | 1 |
| Zeldrin Starport (10) | 2 | Mylon (22) | 1 |
| Kerwan ranger missions (26) | 1 | Aquatos Sewers (28) | 2 |

35 placed in the gameplay files + **5 by code, one per vid-comic** (levels 31–35, e.g. level 31 0x3BB528–0x3BB568), which write Starship Phoenix slots 2–6 = **40**. The vid-comic award condition (finish vs 100%) was not traced. Each bolt's slot index is not in its pvars (pvar size 0), so per-bolt location ↔ slot is unresolved; placements carry positions in `data/gameplay/NN.bin`.

### T8 — Challenge Mode, from the code

Flag/count: byte 0x142692 (incremented on each new Challenge game, so it also counts repeats). `challenge_mode_active` 0x417EA0. Every reader in Veldin's copy was listed (`data/tables/cm_readers01.txt`, 44 calls + direct reads); named ones checked:

| ID | Effect | Evidence |
|---|---|---|
| C-CM-1 | **Enemy scaling at level load.** For every moby with a damage record (except classes 500/502/505/512), level < 60: its record's health (s16 +4, f32 +0) and three bytes +0x14–+0x16 are multiplied by two per-level factors (bytes capped 255). Enemies whose pclass +0x46 = 13 get health × table A and bytes × table B; others the reverse. Annihilation Nation with byte 0x14275B set uses 13 and 14 instead. | 0x3FE588, called per moby from `level_load_core` 0x4293D4; tables A 0x2F1730, B 0x2F1550 (f32 ×60, identical in 34 levels); `cm3.py` |
| C-CM-2 | **Bolt multiplier**: each Challenge kill counts (0x1426BB); when 2 × count ≥ multiplier + 1 it rises; stored 0–19 so cap **×20**. Shown as (mult + 1) << doubler. `bolts_drop` reads the multiplier; exactly how it scales banked bolts was not fully read. | `challenge_mult_kill` 0x4410E8; `bolts_drop` 0x44A0E8; `hud_bolts_draw` |
| C-CM-3 | **Multiplier resets to ×1 when the hero takes a hit** with nonzero damage (except in hero state 5). | `hero_take_hit` 0x4E9BBC–0x4E9BE0 |
| C-CM-4 | Mega weapons sold (T1); every weapon listed (T2); every armour listed (T4). | 0x4B6E88, 0x4175C8, 0x4B7420 |
| C-CM-5 | Max health cap 200 (T5). Weapons at V5 keep earning XP (T1). | 0x50F8A4, 0x4412D0 |
| C-CM-6 | The hidden "help" assist is off (C-D-1). Nanotech crates always give their largest amount. | 0x3FE420/0x3FE4C0/0x3FE520 |
| C-CM-7 | Also read by Holo Shield spawn, Infecto-Bomb burst, Lava Gun stream, RY3NO seeker blast, nanotech crate update, hero death, hero timers and ~20 unnamed functions. Effects not read. | `cm_readers01.txt` |

Per-level factors (A = table at 0x2F1730, B = 0x2F1550; "health ×A, bytes ×B" for pclass-13 mobys):

| Level | A | B | Level | A | B |
|---|---|---|---|---|---|
| Veldin | 40 | 5 | Koros | 3 | 2.5 |
| Florana | 30 | 5 | Kerwan / ranger missions | 4.5 | 4 |
| Starship Phoenix | 30 | 5 | Crash Site | 4 | 4.9 |
| Marcadia | 30 | 6 | Aridia | 4 | 4 |
| Daxx | 12 | 16 | Thran Asteroid Belt | 4 | 3.3 |
| Phoenix under attack | 3 | 2.5 | Final boss | 4 | 4 |
| Annihilation Nation | 15 (14) | 9 (13) | Obani Draco | 8 | 7.5 |
| Aquatos / Base / Sewers | 15 | 10 | Mylon | 3 | 2.1 |
| Tyhrranosis / ranger missions | 12 | 10 | Holostar (Clank) | 8 | 8.3 |
| Zeldrin Starport | 7.5 | 6.7 | Insomniac Museum | 1 | 2 |
| Obani Moons | 12 | 7.5 | Vid-comics | 1 | 1 |
| Rilgar, Holostar (Ratchet) | 8 | 8.3 | | | |

**So Challenge Mode does make enemies tougher**, by these factors. Which field is health and which is damage for each category is read from the code's own use (+4 is the health `moby_hit_damage` reads); what the bytes +0x14–0x16 are (likely per-attack damage) is not confirmed.

**New Challenge Mode game** (0x47F7E0, the only writer of 0x142692 besides boot/front copies): byte 0x142692 +1; multiplier and kill count zeroed; saved across the reset and restored: item_owned (0x142CA0, 156), item_xp (0x142DE0), weapon rows (0x1425C0), max ammo refilled from each row's +0x8A, Titanium Bolt flags (0x1BBB18, 296 bytes), 0x1426E0+0xB0 (15 bytes), +0xC3 (5), +0x3E/+0xC1/+0xC8/+0x45, 0x1D54B0 (32), 0x1D5468/0x1D5498 (19 each), 0x1D55A0 (6 halfwords) + 0x1D55B0 (6). The word at 0x142660 (bolts) is written back +2 (kept). Everything else is reset by the calls in between (0x4181A0, 0x4D7600, 0x4303A0). The unnamed blocks are not identified (likely skins, skill points, vid-comics, armour).

### T9 — Difficulty

| ID | Finding | Evidence |
|---|---|---|
| C-D-0 | **No difficulty setting.** The text bank has no difficulty-menu string; the only mode strings are Challenge Mode (ids 1410, 7026, 7053). No code reads a difficulty variable. | `text_en.json` search |
| C-D-1 | **Hidden assist in story mode.** `area_deaths` 0x1C5290 counts deaths per level area; `help_measure` 0x3FE420 = Σ weight × deaths over 10 `help_weights` records. `hero_damage` 0x4DC1C0: with help ≥ 251 and a level value ≥ 7, damage taken × (1 − min(0.07 × (value − 6), 0.5)); with help < 50 and value 0 or 1, ×1.2 or ×1.1. `nanotech_amount_pick` 0x3FE4C0 gives bigger nanotech as help rises; `help_checkpoint_refund` 0x3FE520 takes deaths off at checkpoints. All of it is 0 in Challenge Mode and from level 30 up. The per-level value table (0x1C5290 region, indexed by area) and `help_weights` were not dumped. | 0x4DC280–0x4DC394 |

So "max difficulty" = Challenge Mode; in story, dying repeatedly in an area makes it easier.

## 4. Not decoded, and why (pass 1; see §5 for what Pass 2 settled)

| Item | Status |
|---|---|
| Sewer Crystals (count 101, Plumber's pay) | **Not found.** No moby class in the Aquatos Sewers gameplay file has 90–115 placements; crystals are probably spawned by code or a container class. Text ids 2922, 2986, 3386, 3481, 3773 (necklace) and the skill point exist. |
| Nanotech Boost flags 0x1426B0 (10) | Reader found, writer not (indexed store). Count and placement not read; story cap 99 + flags left open. |
| Annihilation Nation challenges and prizes | Not decoded (level 07 code not read). Text has challenge-menu strings and a "Win all Challenges" goal. |
| Galactic Ranger missions | Not decoded (levels 26, 29). Mission-briefing texts exist for Marcadia, Aridia, Tyhrranosis and Kerwan-area missions. |
| VR training | Not decoded. Text names "Helga's Training Course", "VR Gadget Training", "VR Arena"; skill point needs the VR Hypershot course under 0:50. |
| Qwark vid-comics | 5 vid-comic levels (31–35) + a Special Edition (36). Titanium bolt per episode found (T7); its condition and the per-episode skill times are from the skill table only. |
| RY3NO | Price 3,000,000, never listed by the planet rule (level −2). How it becomes buyable/obtained not traced. |
| OmniWrench V2–V8 | Rows and names found; the upgrade events not traced. |
| Gadget vendor | Gadget prices are in the table; whether any vendor sells them not traced. |
| Weapon mods | None found: no mod shop strings; mod effects (shock, acid, lock-on) are flags set by weapon level in the table. |
| Skins | `skin_list` 0x4B75A8 / `skin_table` and Titanium Bolt costs not dumped. |
| Ship upgrades | Vendor mode 2 not read. |
| Challenge Mode: ammo, bolt doubling, cutscene effects | Only the named readers checked; ~20 unnamed readers' effects not read. |
| Bytes +0x14–0x16 scaled in C-CM-1 | Meaning not confirmed. |

## 5. Pass 2 (2026-12-22)

Same build and rules as pass 1. New private scripts in `source-notes/tools/dec3/`: `lvtext3.py` (each level's own text bank, gameplay header +0x10: {count, size}, then 16-byte records whose offsets count from bank + 8; it holds the level's menu and challenge names, which the global bank lacks), `prizes3.py` (arena and VR tables with the prize rule), `fn3.py` (NTSC-U level address → enclosing function from `config/us/levels/functions.tsv`). Code refs are NTSC-U level addresses (`NN:addr`); C is the decomp's `src/us/levels/` file where one exists, else its PAL counterpart named in that file's header.

### P2-1 — Annihilation Nation challenges and prizes

**Table** (07:0x2BC920, 31 records × 0x24; base found from the 10 code refs, e.g. 07:0x3BF100; layout read in `src/us/levels/func_L07_003BEDC0.c` and PAL `L07_003C0BE8.c`): +0 kind (0 arena, 1 gauntlet), +2 index in its kind, +4 the challenge that follows directly (story chains), +8 base prize, +0xC pays even during a story event, +0x10 story event, +0x14 name text, +0x18 description, +0x1C extra condition, +0x20 mask of challenges that must be won first. 8 gauntlets + 23 arena challenges = **31**, as the guides say.

**Prize rule** (07:0x3BFA10, PAL `func_L07_003C1360`, both read): prize = base × 1 on the first win, × 0.33 on the second, × 0.1 from the third, then **× 10 in Challenge Mode** (the check is 07:0x4187B0, a read of 0x142692), rounded to the nearest 50. Wins per challenge are counted at 0x14276E + row (capped 255). These counts are not in the new-Challenge-Mode keep list (T8), so they reset and the first win in Challenge Mode pays the full ×10. Confidence: rule **high**; reset **medium** (rests on pass 1's keep list).

**Story-event exception** (PAL `func_L07_003C12A8`): Heat Street (event 2), Practice Challenge (event 0: the Tyhrra-Guise when not yet owned) and Scorpio (event 1: the Courtney meeting) pay no bolts while their story event fires; the story prize comes instead. Event 2's flag (0x1D5551) is not identified.

| # | Challenge | Kind | Needs (won first) | Base | 2nd win | 3rd+ | CM first win |
|---|---|---|---|---|---|---|---|
| 0 | Heat Street | gauntlet | — (chains into Practice) | 5,000 | 1,650 | 500 | 50,000 |
| 1 | Practice Challenge | arena | Heat Street | 2,000 | 650 | 200 | 20,000 |
| 2 | BBQ Boulevard | gauntlet | second-visit flag 0x14275B (chains into Scorpio) | 6,000 | 2,000 | 600 | 60,000 |
| 3 | Scorpio | arena | BBQ Boulevard | 9,000 | 2,950 | 900 | 90,000 |
| 4 | The Terrible Two | arena | Practice | 4,000 | 1,300 | 400 | 40,000 |
| 5 | Robot Rampage | arena | Practice | 6,000 | 2,000 | 600 | 60,000 |
| 6 | Two Minute Warning | arena | Terrible Two | 5,000 | 1,650 | 500 | 50,000 |
| 7 | 90 Seconds of Carnage | arena | Robot Rampage | 3,000 | 1,000 | 300 | 30,000 |
| 8 | Onslaught | arena | 90 Seconds | 4,000 | 1,300 | 400 | 40,000 |
| 9 | Whip It Good | arena | Robot Rampage | 3,000 | 1,000 | 300 | 30,000 |
| 10 | Hydra'n Seek | arena | Whip It Good | 3,000 | 1,000 | 300 | 30,000 |
| 11 | Championship Bout | arena | Two Minute Warning, Onslaught | 15,000 | 4,950 | 1,500 | 150,000 |
| 12 | Crispy Critter | gauntlet | Heat Street | 2,000 | 650 | 200 | 20,000 |
| 13 | Pyro Playground | gauntlet | Crispy Critter | 3,000 | 1,000 | 300 | 30,000 |
| 14 | Suicide Run | gauntlet | Pyro Playground | 4,000 | 1,300 | 400 | 40,000 |
| 15 | Ninja Challenge | arena | Scorpio | 7,000 | 2,300 | 700 | 70,000 |
| 16 | Counting Ducks | arena | Scorpio | 9,000 | 2,950 | 900 | 90,000 |
| 17 | Cycling Weapons | arena | Scorpio | 8,000 | 2,650 | 800 | 80,000 |
| 18 | One Hit Wonder | arena | Scorpio | 15,000 | 4,950 | 1,500 | 150,000 |
| 19 | Time to Suck | arena | Scorpio | 8,000 | 2,650 | 800 | 80,000 |
| 20 | Naptime | arena | Ninja, Counting Ducks | 10,000 | 3,300 | 1,000 | 100,000 |
| 21 | More Cycling Weapons | arena | Ninja, Cycling Weapons | 10,000 | 3,300 | 1,000 | 100,000 |
| 22 | Dodge the Twins | arena | One Hit Wonder | 20,000 | 6,600 | 2,000 | 200,000 |
| 23 | Chop Chop | arena | Time to Suck | 8,000 | 2,650 | 800 | 80,000 |
| 24 | Sleep Inducer | arena | Chop Chop | 8,000 | 2,650 | 800 | 80,000 |
| 25 | The Other White Meat | arena | Sleep Inducer | 8,000 | 2,650 | 800 | 80,000 |
| 26 | Championship Bout II | arena | Naptime, More Cycling, Dodge the Twins | 25,000 | 8,250 | 2,500 | 250,000 |
| 27 | Qwarktastic Battle | arena | Championship Bout I and II | 200,000 | 66,000 | 20,000 | **2,000,000** |
| 28 | Maze of Blaze | gauntlet | BBQ Boulevard | 8,000 | 2,650 | 800 | 80,000 |
| 29 | Cremation Station | gauntlet | Maze of Blaze | 10,000 | 3,300 | 1,000 | 100,000 |
| 30 | The Annihilator | gauntlet | Cremation Station | 12,000 | 3,950 | 1,200 | 120,000 |

Sum of base prizes **440,000**; all first wins in Challenge Mode **4,400,000** (Qwarktastic alone 2,000,000). Rows open without the second-visit flag: 0, 1, 4-14 = **13**, matching S001's "13 open from M13". The weapon locks (Chop Chop needs the Disc Blade Gun, etc.) are a separate check (text 4769). "Be an eight time champ" (skill 9) is awarded when Suicide Run and The Annihilator, the ends of the two gauntlet chains, are both won (07:0x3BF8B0); the Annihilation Nation Champion flag (0x14279C) is set when all 31 have been won once.

**Conflicts settled:** CM ×10 for arena prizes is **confirmed** (first win); S002's per-challenge prizes are superseded by this table.

### P2-2 — Sewer Crystals

- **Pay** (28:0x3415D4–0x341704, the Waterworker's sell step): bolts += crystals held × 2,000 × (10 in Challenge Mode, else 1) (`addiu v1, zero, 10` + `movn` on 0x142692). Held count: s16 0x1426A2 (zeroed on sale); total sold: u8 0x14275E. Text 6473 (sell line) is in this function. Confidence **high**.
- **Count.** Crystals are not placed as pickups: the pickup (class 2244, update 28:0x3066B0; C `func_L08_00308908.c`) is spawned from a source and marks the source in the per-level nibble map 0x1BBE90. The sewers' "crystals left" function (28:0x341220) counts live class-6814 and class-2244 objects plus every class-6559 and class-6594 object whose map entry is still 0. Placements in the sewers' gameplay file: 6814 × 44, 6559 × 39, 6594 × 16 = **99**. Aquatos (level 08) has 2 more class-6559 objects, giving **101**, S001's count. Confidence: 99 in the sewers **high**; that the 2 on Aquatos are crystals **medium** (class shared, not checked in play).
- **Hit the Motherload** (skill 24): awarded at the sell step when that count reaches 0 (28:0x3416C4–0x3416D8, `skill_point_award` = 28:0x41E720). It counts only the sewers' 99.
- **Challenge Mode:** pay ×10 (20,000 each). The nibble map, the held count and the total sold are not in the keep list (T8), so the crystals are very likely collectable again (medium). If so, a full sweep in Challenge Mode is worth about 2,000,000.

### P2-3 — Galactic Ranger missions

**Not decoded.** Mission names and briefings are in the level text banks (e.g. Kavu Island parts 1-4, X12 parts 1-5, Metropolis parts 1-5, Blackwater City parts 1-3), but no mission table holds their text ids as data: the missions are run by per-level script objects. The only shared Ranger code found is the HUD objective display (`func_L01_003B2AE8`). Counts (22) and prizes stay with S001; replay pay is unknown. Research budget spent: text-id search in levels 04, 12, 16, 18, 26, 29 and the prize-text callers.

### P2-4 — VR deck

**Table** (03:0x2AE550, 0x28-byte records; refs at 03:0x32BDE4 and 15 others): record 0 is gadget training (no prize); records 1-8 are the arena challenges (name at +0x20, description +0x24, prize +0xC, a time limit for Speed Round 3,600 frames and 90 Second Slayer 5,400, a weapon lock for The Shocker (item 39, Shock Blaster) and Wrench Beatdown (item 9, OmniWrench)).

**Prize rule** (03:0x32F278): the arena rule (×1, ×0.33, ×0.1 by wins, counted at 0x142765 + record), but **×20 in Challenge Mode** (constant 20.0 at 03:0x32F2F8). Confidence **high**.

| VR challenge | Base | CM first win |
|---|---|---|
| Warm Up | 300 | 6,000 |
| Don't Look Down | 500 | 10,000 |
| Speed Round | 400 | 8,000 |
| Hot Stepper | 700 | 14,000 |
| 90 Second Slayer | 1,000 | 20,000 |
| The Shocker | 500 | 10,000 |
| Wrench Beatdown | 600 | 12,000 |
| Nerves of Titanium | 2,000 | 40,000 |

Total 6,000 in the story, 120,000 for first wins in Challenge Mode. Nerves of Titanium's description names the Titanium Bolt prize (text 3121). Win counts are not kept (T8): medium. Helga's course (skill: under 0:50) has no prize row.

### P2-5 — RY3NO

The planet rule (T2) never lists it (level −2). In Challenge Mode, `vendor_weapon_list` (01:0x4B6EF0) instead calls 01:0x4B6DF8, which lists **every** weapon item (0-155 except the wrench) at the vendor, RY3NO included; the Mega branch skips item 151 (01:0x4B7114). So the RY3NO is **bought at any weapons vendor, in Challenge Mode only**, for 3,000,000, and has no Mega. Confidence **high**.

### P2-6 — OmniWrench

The only fixed call that sets the wrench's level is `weapon_set_level(9, 3)` inside the new-Challenge-Mode routine (01:0x47FF98, in 0x47F7E0; the same call at one place in each of the 34 levels' copies). Level index 3 is V4 (rows 9 → 164 → 165 → 198). No other writer of its row byte (0x1425C9) or item-9 call was found. So: **no wrench upgrades in the story; each new Challenge Mode game sets it to V4.** V5-V8 are not reached in single player (they may serve multiplayer). Confidence **medium** (an indexed call with a variable item could still exist).

### P2-7 — Nanotech

- **Cap.** Re-reading the loop (01:0x50F89C–0x50F8C0): the gain is added before the counter is tested, so the story applies entries 1-91 and stops: **100** (at 97,210 XP in the table's units). Challenge Mode applies 1-191: **200**. This matches `ra-professional` (100) and the Nano Finder trophy (200). T5's 99 was off by one.
- **The 10 boost flags (0x1426B0–B9)** are read only by the max-health function. No store to them exists in any program (base+offset scan of all 34 levels, boot and front end), and the "Nanotech Boost" text (1183) is used by no code. They are a leftover of the previous game: **never set**, so the story cap is 100, not 109. Confidence **high**.

### P2-8 — Armour

- Names and prices (T4): Magnaplate 10,000, Adamantine 60,000, Aegis Mark V 250,000, Infernox 1,000,000. The order of names (text 5100-5104) matches increasing prices, Magnaplate 10,000 agrees with both guides, and Infernox 1,000,000 with the skill point. Treated as **settled**.
- Unlocks (T4): Magnaplate always; Adamantine when item 33 (**Star Map**) is owned; Aegis when 0x142700 is set, which only Zeldrin Starport (level 10) writes (10:0x3B2730, 10:0x3B2F48); **Infernox once the Phoenix-under-attack level (6) has been visited**, which is the M57 visit before Koros. In Challenge Mode every armour is listed. So S001 (after Koros) is right in practice and S002 (after the credits) is wrong. Who gives the Star Map was not traced (no immediate `item_give(33)`).

### P2-9 — Challenge Mode scaling: which factor is damage

Not fully settled. Table B is used directly as a **damage** multiplier in at least one attack (01:0x3669F8 area, `func_L01_003669F8.c`: hit damage = base × B in Challenge Mode) and as **health** for the Galactic Ranger allies (`func_L01_003C8E40.c`) and the One-Eyed Tyhrranoid (health × B, another field × A; `func_L01_0034FC70.c`). The bytes +0x14–0x16 of the generic damage record were not tied to an attack. For the guide: in Challenge Mode enemies have more health **and** hit harder, by planet (T8 table); exact per-enemy numbers are not needed.

### P2-10 — Skins and ship upgrades

**Skin table** (01:0x2F1C60, 10 × 16 bytes {name, description, Titanium Bolt cost, armour entry}; `skin_list` 01:0x4B75A8):

| Skin | Cost |
|---|---|
| (current armour) | — |
| Old School Ratchet | not sold (255): unlocked only by the earlier-game save |
| Snowman | 6 |
| Tuxedo Ratchet | 6 |
| Buginoid | 6 |
| Brainius | 6 |
| Constructobot | not sold; unlocked free when byte 0x14279F is set (01:0x4B75E0) |
| Robo Rooster | 6 (its description: a bug-eyed robot, so RA's "Bugged Robot") |
| Trooper | 5 |
| Robo | 5 |

Bought skins total **40** Titanium Bolts, all of them. S001 is right; S002's 46 is wrong. 0x14279F is the 100% flag per S001 (not traced). Unlock messages for two more skins exist in the text (Dr. Nefarious, Dan: texts 6749-6750) but they are not in this table; probably multiplayer (not traced).

**Ship upgrades:** the mode-2 list (01:0x4C07D8) was read only far enough to see it builds a UI layout; prices not found. S001's figures (wings 2,000 ×2, noses 4,000 ×2, 32 paints) stand. Cosmetic.

### P2-11 — Visit order after Daxx

**Not decoded.** No planet-unlock table was found by text id or by the galactic-map code in this budget. Route keeps S001's chart; confirm in play.

### P2-12 — Replaying story fights before Challenge Mode

**Not decodable in this pass** (each fight is a per-level script). What the data does settle: Scorpio and the Twins are arena challenges (rows 3, 4, 6, 22) and can be fought again at any time; VR and gauntlets likewise. The Qwark (Florana), Momma Tyhrranoid and other story bosses remain open (missables.md).

## 6. Verify pass (2026-12-24)

Same build and rules. Code refs are NTSC-U `NN:addr`; gameplay-file refs are offsets in the cached `data/gameplay/NN.bin` (private).

### P3-1 — Ship upgrades table (01:0x2BD340, 38 records x 0x24, read by 01:0x4B7798)

Record {+0 index, +4 name text id, +8/+0xC part or paint data, +0x14 skill points needed, +0x18 price}. The list builder skips a record while the skill points earned (01:0x44F5A0 counts nonzero bytes of 0x1D54B0, capped 30; 28:0x41E720 `skill_point_award` writes that array) are below +0x14, and shows an owned entry at price 0.

| Part | Price |
|---|---|
| Standard Wings, Standard Nose | 0 (fitted) |
| Hi-Lift Wings, Heavy Ordinance Wings | 2,000 each |
| Split Nose, Scoop Nose | 4,000 each |
| Blargian Red | 0 (fitted) |
| 6 paints (skill points 0-4) | 500 |
| 14 paints (5-15, 17-19) | 1,000 |
| 10 paints (20-29) | 5,000 |
| Insomniac Special (30) | 9,000 |

Total to buy: 88,000. No paint needs 16 points. Confirms S001 and the handbook. Confidence **high**.

### P3-2 — Galactic Ranger prizes and Challenge Mode pay

- **Prizes** sit in each mission level's gameplay file as 0x70-byte part records {+0 part number 100-500, +0x1C name text, +0x54 prize}: Marcadia 04 at 0x2729CC (3,000 / 4,500 / 6,000 / 7,500 / 9,000), Rilgar 12 at 0x21C42C (15,000 / 20,000 / 25,000), Kerwan ranger missions 26 at 0x1FB8CC (10,000 / 35,000 / 20,000 / 15,000 / 20,000), Aridia 18 at 0x220C0C (10,000 / 15,000 / 20,000 / 25,000 / 30,000), Tyhrranosis ranger missions 29 at 0x22D5CC (8,000 / 12,000 / 16,000 / 20,000, plus an unnamed part 300 at 14,000). Levels 09 and 16 hold the same part names with prize 0 (their dropship menus only). All 22 match S001. Confidence **high**.
- **Pay rule** (`func_L01_00328D78`, shared by levels 01/04/09/12/16/18/20/22/26/29; read in 26:0x328808): prize = +0x54; in Challenge Mode (0x142692) x the per-level factor (table identical in all 10 copies: Rilgar 4, Aridia 3.5, Kerwan ranger missions 4, Tyhrranosis ranger missions 7, others 1; Annihilation Nation with 0x14275B uses a $gp constant, 1.0) and then **x15 when the level is Marcadia**. Then divided by 1 (first clear), 3 (second) or 10 (third on), from a per-part count byte at 0x1426E0 + table +0xC (table 26:0x2AE890, 0x38-byte records {level, part number, previous count, own count, ...}; counts at offsets 88-112), or by 10 when the part's progress flag (0x1BBC40) is set and it has no count; a divided prize is rounded down to a multiple of 100 (minimum 100). The 26:0x3B8DE0 caller adds the result to `player_bolts`.
- **Challenge Mode first clears:** Iron Shield 450,000 (x15), Island Strike 392,000 (x7), Black Tide 240,000 (x4), Urban Storm 400,000 (x4), Death Valley 350,000 (x3.5): **1,832,000**. The count bytes are not in the new-Challenge-Mode keep list, and the global block is reloaded (P3-3), so each run's first clears pay in full. Confidence **high** (that Island Strike and Urban Storm pay in levels 29 and 26 rests on their prizes being only there).

### P3-3 — What a new Challenge Mode resets

The new-Challenge-Mode routine (01:0x47F7E0) calls 01:0x4303A0, which reads the default save image from the disc (01:0x45CA00, sector from the table at 0x160C40) and unpacks it with 01:0x4302C0: one global block list (01:0x2E74B8: 0x142660, 0x1426E0 x0x110, 0x1D54B0, item tables...) and 37 per-level block lists (01:0x2E7748: 0x1D5570 visited, 0x1A9318 x0x800, 0x1BBB18 Titanium Bolts, 0x1BBC40 progress flags, **0x1BBE90 x0x400 the pickup-source nibble map**, 0x1C5290 deaths, bolt-rate counters). Only the blocks listed in T8 are copied back. So the Sewer Crystal sources (nibble map) and the held / sold counts reset: **the crystals come back in every new Challenge Mode**. Confidence **high** (play not yet seen). Pass 1's note that 0x4181A0 resets data is wrong: 0x4181A0 is the text lookup.

### P3-4 — Constructobot (0x14279F) and the trophy flags

- Trophy flags are 0x142790-0x14279E in text order 4775-4789: Ratchet, Clank, Captain Qwark, Dr. Nefarious, Skrunch, Lawrence, Plumber, Courtney Gears, Al, Titanium Collector, Skill Master, Nano Finder (0x14279B, as T5), Annihilation Nation Champion (0x14279C, as P2-1), Friend of the Rangers, Omega Arsenal (0x14279E, set by `weapon_level_up`'s copy, e.g. 01:0x416D48, with text 4789). They are in the keep list (0x1426E0+0xB0, 15 bytes).
- The only writer of 0x14279F is 03:0x3CE974 in `func_L03_003CE848`, the update of the Phoenix's single class-7891 object (uid 30): on frame 10 after the level loads (0x1DF540 is a per-level frame counter, 03:0x4A2960), if bytes 0x142790-0x14279D (all trophies except Omega Arsenal) are all set, it sets 0x14279F. `skin_list` then shows Constructobot unlocked. 0x14279F is not kept by a new Challenge Mode, but the trophies are, so the next Phoenix load sets it again. Confidence **high**.

### P3-5 — Holo Shield Glove unlock (0x14271D)

Only writer: 09:0x3BAB54 in `func_L09_003BAA10`, the death routine (moby delete 0x44F860, explosion, then 0x42FE18(103), the Holo Shield Glove's item) of Tyhrranosis's single class-6623 object (uid 3), called from its update `func_L09_003B6D38`. That object is taken to be Momma Tyhrranoid (single boss-sized object whose death ends the base; S001 lists the glove only after her). So the glove is listed at every vendor (T2 rule) from Momma's death on. Confidence **medium-high**.

### P3-6 — Green bolt-multiplier crates (class 0x1F7)

Placements in the gameplay files: Koros 2 (uids 1096, 160), Phoenix under attack 2, one each on Florana, Marcadia, Daxx, Aquatos, Tyhrranosis, Zeldrin Starport, Obani Moons, Holostar Studios, Kerwan, Crash Site, Thran Asteroid Belt, Mylon. Placed objects return with the level, and the per-level save blocks reset in each new Challenge Mode (P3-3), so they are there on every run's first visit. Whether they return on a second visit within one run is not traced.

### P3-7 — Not settled in this pass

- **Planet unlocks:** `unlock_planet` is 01:0x449A50 (sets 0x1D5530[level], shows text 2841 + level). Most calls come from the shared class-3950 object (`func_L01_00329D10`, planets at its runtime data +0x09 / +0x38); its placements have no pvars, so the targets are set at run time. Visit order stays open.
- **Auto-save:** text 1052 "AUTOSAVE" is filed among help-message titles (1053 Use Map, 1054 Wrench Throw, 1055 Help Off); no immediate, word or halfword reference in the boot, front-end or level programs. `request_level_change` (01:0x417DA0) records the save slot's level when its second argument is set, but the save trigger was not traced.
- **RetroAchievements logic:** `ra-set.json` and the R-A01 page hold titles, descriptions and comments only; no trigger logic is available locally.
