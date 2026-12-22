# Game data — Ratchet & Clank: Going Commando (PS2), NTSC-U v2.00 (Greatest Hits)

Updated 2026-12-22. Owner's disc image, read on the owner's PC. Dumps, decoded tables and extracted text stay in `source-notes/data/` (git-ignored); decoders in `source-notes/tools/dec2/` (git-ignored). Nothing below is game text beyond short item names.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `source-notes/data/disc/rc2.iso`, SHA-256 eda31b45…6e72 | equals rac2-decomp's `us2` disc row (`docs/build/versions.md`) |
| SYSTEM.CNF | `SCUS_972.68`, `VER = 2.00`, NTSC | disc |
| Executable | `baserom/us2/SCUS_972.68`, 2,621,256 bytes, SHA-1 **4124a79c1e5a1ceb56f514df0dbbc11f072af56f** | equals `config/programs.tsv` `us2 boot` row |
| Level programs | 27 `baserom/us2/levels/<NN_name>/` dumps | `tools/levels.py dump --version us2`: all 28 programs equal `programs.tsv` |

So every value below is read from the owner's exact build. The decomp's C and names are v1.01's; v2.00 shares most code but **moves data** (boot `.data` −0x80 for the weapon table, the `D_001A7A00` player block +8, level tables by varying amounts). Each table says how it was located in v2.00.

## 2. Sources and tools

- **D-RAC2 rac2-decomp** (OpenRAC), clone `source-notes/tools/rac2-decomp`, commit 5a72676 (2026-12-22). C is v1.01; `src/us2/` holds v2.00's changed functions; `config/us2/levels/functions.tsv` gives every carried function's v2.00 address in every level (used to find code in v2.00).
- `tools/dec2/elf.py`: maps the v2.00 boot ELF and any level's sections (`manifest.json`) by virtual address.
- `tools/dec2/mips2.cjs`: the first game's disassembler, pointed at the v2.00 dumps; `fdis.sh <v1.01 symbol> <NN>` disassembles a carried function at its v2.00 place.
- `tools/dec2/txt.py`: the English text bank is stored uncompressed on the disc (index of {offset, id, −1, 0} records, 2,303 entries). Weapon records name themselves by text id, so names come from the game's own bank. Output `data/tables/text_en_block1.json` (private).
- Generators: `wt2.py` (weapon table → `weapon_table_us2.json`), `weapons_tsv.py` (→ `weapons_us2.tsv`), `findlv.py` (per-level copies), `mods.py`, `hp.py`, `nanoalt.py`.

Important: levels replace the boot's `.lit/.data/.text`, so in-level code and tables are the **level's own copies**. Every table below was checked in all 27 levels, not just the boot.

## 3. Decoded tables

### T1 — Weapon and gadget table (`g_weapon_table`, 0xE0-byte records, 119 rows)

Located: v1.01 `D_00239BA0` → v2.00 boot **0x239B20** (−0x80, per `versions.md`), confirmed by v2.00 code (`shop_build_vendor_weapon_list` at 0x2F7488 loads `lui 0x24; addiu −25824` = 0x239B20). Every level holds a byte-identical copy (27/27; e.g. Boldan 0x26D1F0, Aranos tutorial 0x2624F0 = v1.01's `g_weapon_l00_table` 0x262570 − 0x80). Item id → record via `g_item_slot_to_record` (identity for ids 0–55).

Field meanings, each from the decomp code that reads it: +0x00 active; +0x04 tier (0 base, 1 XP upgrade, 2 **Mega**, 3 **Ultra**); +0x08 name text id; +0x4A/+0x4C next/previous tier record; +0x6C XP to reach the next tier (`menu_advance_chain_entry`, `src/game/00287E98.c:41-55`); **+0x80 purchase price** (`GetSelectedShopItemPrice`, `src/game/002F5220.c:505-535`); **+0x88 bolts per round** and **+0x8E max ammo** (`src/game/002F5220-purchase.c:10, 47-121`); +0x8C ammo pickup size (`SpawnWeaponAmmoPickup`, `src/game/0031F210-g8.c:140-221`); +0x98 three weapon-mod slots (T5). Unresolved: +0x84 (a second price, never read by the purchase code), +0x8A, +0x90/+0x92.

Tiers: tier 1 comes from XP; the **Mega tier is bought** (the vendor offers it only in Challenge Mode and only once the weapon is at its last XP tier, `src/game/002F5220-menu.c:72-100`; the price is the tier-2 record's, `002F5220.c:512-528`); tier 3 (Ultra) comes from XP on the Mega. The five returning weapons (Bomb Glove, Visibomb, Decoy, Tesla Claw, Walloper) have only base + Mega, and their Mega price is their tier-1 record's. Sheepinator (item 16) is excluded from Mega sales (`002F5220-menu.c:62`).

| Item (id) | Base price | Bolts/round | Max ammo base→XP→Mega→Ultra | XP to upgrade | Mega name: price | XP Mega→Ultra |
|---|---|---|---|---|---|---|
| Lancer (30) → Heavy Lancer | 1,000 | 1 | 200→300→400→500 | 280 | Mega Heavy Lancer: 150,000 | 8,000 |
| Gravity Bomb (42) → Mini-Nuke | 1,000 | 50 | 8→8→20→30 | 200 | Mega Mini-Nuke: 1,500,000 | 12,000 |
| Chopper (22) → Multi-Star | 5,000 | 4 | 35→35→50→70 | 400 | Mega Multi-Star: 150,000 | 5,000 |
| Pulse Rifle (23) → Vaporizer | 20,000 | 50 | 8→8→12→20 | 150 | Mega Vaporizer: 400,000 | 4,400 |
| Seeker Gun (24) → HK22 Gun | 5,000 | 20 | 25→20→40→50 | 1,050 | Mega HK22 Gun: 200,000 | 10,600 |
| Blitz Gun (26) → Blitz Cannon | 15,000 | 5 | 40→40→50→60 | 750 | Mega Blitz Cannon: 375,000 | 7,000 |
| Miniturret Glove (41) → Megaturret | 25,000 | 15 | 20→20→30→50 | 750 | Mega Megaturret: 550,000 | 6,000 |
| Lava Gun (29) → Meteor Gun | 25,000 | 1 | 200→200→300→400 | 1,400 | Mega Meteor Gun: 200,000 | 4,000 |
| Spiderbot Glove (32) → Tankbot | 15,000 | 50 | 8→8→16→24 | 1,000 | Mega Tankbot Glove: 375,000 | 8,000 |
| Synthenoid (31) → Kilonoid | 65,000 | 100 | 12→12→20→40 | 1,200 | Mega Kilonoid: 450,000 | 4,000 |
| Minirocket Tube (27) → Megarocket Cannon | 50,000 | 50 (20 from tier 1) | 25→25→40→60 | 4,000 | Mega Mega Rocket: 650,000 | 8,000 |
| Bouncer (37) → Heavy Bouncer | 100,000 | 50 | 25→25→40→60 | 1,700 | Mega Heavy Bouncer: 350,000 | 5,000 |
| Hoverbomb Gun (25) → Tetrabomb Gun | 120,000 | 50 | 10→10→15→25 | 3,500 | Mega Tetrabomb Gun: 1,250,000 | 10,000 |
| Plasma Coil (28) → Plasma Storm | 150,000 | 50 | 15→15→25→50 | 2,100 | Mega Plasma Storm: 750,000 | 8,000 |
| Shield Charger (45) → Tesla Barrier | 100,000 | 100 | 5→8→10→15 | 450 | Mega Tesla Barrier: 250,000 | 6,000 |
| Clank Zapper (9) → Clank Shocker | 1,000,000 | 100 | 30 | 2,500 | none | — |
| Sheepinator (16) → Black Sheepinator | — (no ammo) | — | — | 900 | not sold | — |
| Zodiac (43) | 1,500,000 | 10,000 | 4 | none | none | — |
| RYNO II (44) | 1,000,000 | 50 | 100 | none | none | — |
| Bomb Glove (12) | 1,000 | 5 | 40 → Mega 60 | — | Mega Bomb Glove: 1,000 | — |
| Visibomb Gun (14) | 15,000 | 100 | 20 → 30 | — | Mega Visibomb: 150,000 | — |
| Decoy Glove (17) | 5,000 | 10 | 20 → 30 | — | Mega Decoy: 50,000 | — |
| Tesla Claw (18) | 8,000 | 1 | 300 → 400 | — | Mega Tesla Claw: 80,000 | — |
| Walloper (53) | 8,000 | — | — | — | Mega Walloper: 8,000 | — |

Gadgets with a price in the same table (sold by NPCs/vendors in story): Heli-Pack 1,000; Thruster-Pack 2,000; Hydro-Pack 2,000; Mapper 2,000; Levitator 20,000; Grindboots 2,000; Swingshot 1,000; Hypnomatic 10,000. Other gadget/item records with names (no or placeholder price): Commando Suit → Tetrafiber, Duraplate, Electrosteel, Carbonox armour (chain of 5; armour is sold by its own vendor, not priced here), Armor Magnetizer, Gravity Boots, Glider, Dynamo, Electrolyzer, Thermanator, Tractor Beam, Megacorp Helmet, Biker Helmet, Qwark Statuette, Box Breaker, Infiltrator, Charge Boots (999,999 placeholder), OmniWrench (6 tiers). Full rows: `data/tables/weapons_us2.tsv`.

Ammo pickups: the pickup size in the table is doubled in Challenge Mode (C-CM-2).

Validation:
- Code structure: price, per-round cost and capacity offsets each confirmed by the function that reads them (cited above); every next/previous link and tier byte consistent across all 23 multi-tier chains (0 broken links).
- Independent written values (fan wiki via search, 2026-12-22): Zodiac price 1,500,000, ammo 10,000 per round, no upgrades — 3/3 match; RYNO II price 1,000,000, sold on Barlow and in Challenge Mode also from Megacorp vendors — price matches, and the Barlow sale matches the code's special vendor list (items 12, 14, 17, 18, 53, 44, `002F5220-menu.c:170-185`). 4 values, 0 differences. The wiki gave no Mega prices to check; the Mega ones rest on the code path only.
- Cross-check against S007 F04 (Fandom vendors table, read through the wiki API in the in-app browser, 2026-12-22): base and Mega prices of the Megacorp weapons match for Chopper, Blitz, Pulse Rifle, Miniturret, Seeker, Synthenoids, Lava Gun, Bouncer, Minirocket, Spiderbot, Plasma Coil, Hoverbomb, Shield Charger, Gravity Bomb (Mega 1,500,000), Clank Zapper and Zodiac; Decoy (5,000 / 50,000) and Visibomb Mega (150,000) match too. **Conflicts (5):** Lancer Mega 150,000 here vs 350,000 wiki; Tesla Claw Mega 80,000 vs 100,000; Bomb Glove Mega 1,000 vs 50,000; Walloper Mega 8,000 vs 50,000; Visibomb base 15,000 vs 8,000 (Help Matron). The first-game weapons may be priced by the Help Matron's own list (`002F5220-menu.c:170-185`) rather than this table: decode that list before using these five prices; otherwise mark them `verify`.
- Tier structure (buy Mega, then level to V4) agrees with the NG++ mod's notes ("the game's own Mega upgrade followed by V4").
- Not checked: in-game display of the Ultra names; whether +0x84 matters anywhere.

### T2 — Max health from XP (`math_sum_table_entries_under_limit` + `hero_update_collection_progress`)

Located: v2.00 function places from `config/us2/levels/functions.tsv` (`func_L00_002D5E30`, Barlow 0x2F6968 → table 0x28B1E0); the table is identical in all 27 levels. XP word is v2.00 0x1A7A14 (v1.01 0x1A7A0C +8), stored ×32.

Max health = **4 + one per XP step passed + one per Nanotech Boost (10 flags)** (`src/us2/levels/shared/L00_002D6258-g8.c:97-104`). 66 XP steps → 4 + 66 + 10 = **80**, the game's ceiling (the HUD XP bar hides at 80, `src/game/0034AA30.c:19`). XP steps grow from 180 to 3,000; cumulative XP for the last step is **80,555** (step 1 at 180, step 10 at 3,150, step 30 at 14,910, step 50 at 40,475, step 66 at 80,555). Full list `data/tables/health_steps_us2.json`.

Validation: structural only (sum 4+66+10 = 80 matches the HUD's 80 cap in code and the NG++ mod's "game's most of 80"). No written per-step XP source checked.

### T3 — Weapon-mod shops (table read by `shop_row_field_matches_value`)

Located: v2.00 code at 0x2F81A0 loads the table at **0x264E40** (boot). 14 rows: weapon, then for each of three mod slots the level whose Mod Shop sells it (−1 none). Sellers are Endako, Tabora and Boldan only; e.g. Lancer slots at Endako and Tabora, RYNO II one slot at Boldan. In Challenge Mode every slot with a nonzero weapon-table +0x98 value is offered at any shop (`BuildShopChannelList`, `src/game/002F5220.c:550-575`). Not resolved: what the 1–3 values in +0x98 mean (mod type or platinum-bolt cost) and which mod each slot is. `data/tables/mod_shop_us2.json`. Level copies not yet compared.

### T4 — Boldan clock and the Nanotech Upgrade (`UpdateBoldanClock`)

Carried unchanged into v2.00 (Boldan 0x407D60). `src/levels/13_boldan/L13_004067F8-g8.c`:
- On level load it reads the console clock once (`sceCdReadClock`, converted to local time with the console's time-zone and summer-time settings, `src/core/00131780.c:180-186`), then keeps its own time, advancing one second every 60 frames.
- **Even hours**: when the 12-hour value is 0, 2, 4, 6, 8, 10 or 12 (that is 00:00, 02:00 … 22:00), a linked object is made visible and solid; at odd hours it is hidden and loses collision (lines 76-90). This is the gate the Boldan Nanotech mod removes. Confirmed: **even hours only**, checked against the running in-level clock, so waiting on Boldan until the hour turns works without reloading.
- At exactly hour 3 (24-hour value, 03:00-03:59) a second linked object is switched on, and off at any other hour (lines 91-96). What it is needs the level's moby data (gap).

### T5 — Challenge Mode, from the code

The Challenge Mode flag is byte `D_001A7A00+0x0A` (decomp name `g_extras_unlocked_flag`; v2.00 0x1A7A12, read so in v2.00's code at 0x31512C and 0x2AEAFC). A second byte at +0x0B is treated the same in the bolt and cutscene code (its setter not found). Every reader of the flag was listed (`flag_is_byte_set` callers and direct reads) and checked:

| ID | Effect | Evidence |
|---|---|---|
| C-CM-1 | **Bolt multiplier**: only counts while the flag is set and outside arena/race reward slots; each counted kill (enemy classes in the game's kill-tally table) adds one; when kills × 2 ≥ current multiplier, it rises by 1 and the count resets; it stops rising at **x20**. Applied to bolts from enemies (moby kind 5). Any hit with nonzero damage resets it to x1. | `src/game/002A0430-g8.c:41-47`; `002A0430.c:166-170, 234`; `src/levels/shared/L00_002B2CC8-interact.c:76-79` (same reset in each level's copy) |
| C-CM-2 | Ammo pickups **doubled** | `src/game/0031F210-g8.c:221` |
| C-CM-3 | Nanotech orbs heal **4** instead of 1 (special orbs 16 instead of 4), never above max health. Value 4 read from all 27 v2.00 levels. | `src/us2/game/003144C8-cc-g8.c:354-365`; `nanoalt.py` |
| C-CM-4 | Bolt drops **doubled** (before the multiplier) | `src/game/002AA800-g8.c:58` |
| C-CM-5 | Feltzin ship-race prizes ×10 | `src/levels/05_feltzin_system/L05_0041EF00-g8.c:156, 192` |
| C-CM-6 | Grelbin moonstones bought back at **30,000** each (3,000 in story) | `src/us2/levels/19_grelbin/L19_0042C4E0.c:216-232` |
| C-CM-7 | **Mega weapons** sold (T1); every owned weapon listed at vendors; every mod slot offered at any Mod Shop (T3) | `002F5220-menu.c:75-100`; `002F5220.c:559-575` |
| C-CM-8 | Armour vendor lists all armour tiers, not just those unlocked | `src/game/002F71B8-g8.c:37-44` |
| C-CM-9 | Some Megacorp vendor placements exist only in Challenge Mode | `src/levels/shared/L01_003808C0-g8.c:73` |
| C-CM-10 | Joba arena: challenges from list index 11 up need Challenge Mode | `src/levels/11_joba/L11_0043E1A0-main-g64.c:519-521` |
| C-CM-11 | OmniWrench upgrade events (Tabora, Aranos prison) give higher wrench tiers (4 and 5 instead of 1 and 2); Tabora's needs a count of 4 instead of 1 | `src/levels/08_tabora/L08_003F6E18-g8.c:53-60, 146-148`; `L14_003F4F98.c:187-191` |
| C-CM-12 | Cutscenes skippable; all movies unlocked in Extras | `src/game/002EB1E0.c:130`; `002D0F00-g8.c:37` |

**Enemies are not made tougher.** No enemy, damage or health code reads the flag (all readers listed above; none is in combat code). So the claim "Challenge Mode never makes enemies tougher" is **confirmed** for vanilla v2.00. The 6,000-bolt pay door on Notak costs the same in both modes (both table values 6,000, L06 0x295950).

Corrections to earlier notes: nanotech orbs give ×4, not ×2 (state.md quoted the NG++ README).

Not found: what a new Challenge Mode game keeps and resets (the restart routine was not located); skill points tied to Challenge Mode.

## 4. Not decoded, and why

Updated by pass 2 (§5). Settled items stay listed so the history is visible.

| Item | Status |
|---|---|
| Platinum bolts per planet | **Settled (§5 P2-2).** 37 placed in the gameplay files + 3 from space-course code = 40; per-planet counts equal the Fandom list. |
| Nanotech Boosts | **Settled (§5 P2-2).** 10 placed, flags 0-9, one per planet as Fandom lists (Joba 2). |
| Skill points | **List settled (§5 P2-3)**: the game's own 30-row table, order and planet. Award conditions read for 9 of 30; the rest not traced. |
| Ship (Slim Cognito) upgrades and raritanium prices | **Settled (§5 P2-4)** from level 24's own list builder. |
| Arena challenges and prizes (Maktar, Joba) | **Settled (§5 P2-5, pass 3).** Per-challenge records, unlock chain and prize formula. |
| Feltzin prize values | **Settled (§5 P2-5, pass 3)**, with Hrugis and Gorn. |
| Race prizes, Hrugis and Gorn courses | **Settled (§5 P2-5, pass 3).** A no-miss course on Hrugis and on Gorn spawns that planet's platinum bolt (§5 P2-2). |
| `g_vendor_price_table` | **Settled as irrelevant (§5 P2-1)**: it only fills a list field that neither the price display nor the charge reads. |
| Help Matron prices | **Settled (§5 P2-1).** |
| Weapon table +0x98 (mod values) | **Settled (§5 P2-1)**: platinum-bolt cost of each mod slot; all slots total 40. |
| New Challenge Mode game: kept/reset | **Mostly settled (§5 P2-6)**; the death and wrench-swing counters are not identified. |
| Bolt pickup balancing | `moby_spawn_bolt_pickups` scales small drops by the level's bolts-per-hour against a constant (0x77FCB227 in v2.00 code at 0x2AEB78); effect on real drops not worked out. |
| Weapon table +0x84, +0x8A, +0x90/+0x92 | Not read by the purchase or ammo code found. +0x84 matches none of the Fandom figures either. |

## 5. Pass 2 (2026-12-22)

Same rules as pass 1: v2.00 data, code refs are the decomp's v1.01 C unless marked `src/us2/`. New private scripts in `source-notes/tools/dec2/`: `wad.py` (level archives and the game's block decompression), `mobys.py` (moby instances and pvars of every level's gameplay file), `skills.py`, `shipshop.py`, `sbscan.py` (finds stores to an address in all 28 programs). New private tables: `moby_1134_4548.json`, `skill_points_us2.json`, `ship_shop_us2.json`.

**Gameplay files.** The level archive header's sector range at +0x20 is the gameplay file, stored compressed ("WAD" blocks: an LZO1X variant where a distance-0 long match ends a 0x1000-byte block and `11 xx xx` opens the next with 0-3 literals). Checked: Barlow decompresses to 2,800,448 bytes, every header offset lands inside it, and all 2,194 help-text index entries point at string starts. Gameplay header +0x4C = moby instances (0x10-byte header, 0x88-byte records: uid +0x10, class +0x28, position +0x40, pvar index +0x68), +0x5C pvar table (offset, size), +0x60 pvar data. Confidence: **high** (every record of all 27 levels starts with its size 0x88).

### P2-1 — Vendor prices, Help Matron, and the five conflicts

What the player pays for a weapon is `GetSelectedShopItemPrice` (`src/game/002F5220.c:505-535`), used both to draw the price (`002F9BC0-vendor-g8.c:83-84`) and to charge it (`002F5220-purchase.c`, the buy branch). It reads only the weapon table (T1):
- **buying** a weapon: the item's current record +0x80, unless the list entry is marked owned, then **0**;
- **upgrading** to Mega: +0x80 of the record at tier 2 (tier 1 for the five first-game weapons, ids 12, 14, 17, 18, 53).

So every vendor charges the T1 price; there is no separate Help Matron price list. The Help Matron list (`002F5220-menu.c:170-185`, the vendor's `locked` mode) only chooses which items show: ids 12, 14, 17, 18, 53 and 44 (RYNO II); an owned one shows only as ammo. Its entry price field comes from `g_vendor_price_table`, but nothing draws or charges that field. The function is byte-identical in all 27 levels (`config/us2/levels/functions.tsv`, `func_002F6510`).

**First-game save.** At the Help Matron the game checks the memory card for the first game's save (`src/us2/game/002FBCEC-g8.c`). Found, it marks owned in the shop list every first-game weapon whose bit is set in `g_special_items_bought_flags` (bit 1 Bomb Glove, 2 Walloper, 4 Decoy Glove, 8 Visibomb, 16 Tesla Claw; `002F9BC0.c:54-62`, `002FAD68-rc2.c`), and a marked entry costs **0**. The four messages are "no save found", "save found, free weapons", "free weapon" and "no first-game weapons present". So the first-game save makes those of the five weapons the first-game save holds free; RYNO II is never free. Not traced: the code that reads the first-game save and sets the bits (so which first-game condition sets each bit). Confidence: price path **high**; "free" **high**; which weapons count **medium**.

Resolution of the five conflicts (the game charges the T1 values; none of the Fandom figures appears in any price field of these records, +0x84 included):

| Item | Game charges | Fandom | Note |
|---|---|---|---|
| Lancer Mega (Mega Heavy Lancer) | **150,000** | 350,000 | 350,000 is the Bouncer's Mega price |
| Tesla Claw Mega | **80,000** | 100,000 | |
| Bomb Glove Mega | **1,000** | 50,000 | |
| Walloper Mega | **8,000** | 50,000 | |
| Visibomb Gun (base, Help Matron) | **15,000** | 8,000 | free with a first-game save that holds it |

Mega upgrades of the five first-game weapons are offered in Challenge Mode as soon as they are owned (they have no XP tier, `002F5220-menu.c:43-66, 85-100`). Confidence: **high** for what the code charges; **medium** that the displayed figure matches in play (same function, so expected).

**Weapon-mod costs (+0x98).** The Mod Shop list puts +0x98 of each slot into the row's cost (`002F5220.c:600-607`), and the purchase compares it with platinum bolts collected minus spent (`src/levels/shared/L00_00373F48-g64.c`, `save_count_items_above_baseline`, capped at 40). So +0x98 = **platinum-bolt cost per mod**. Per weapon (slot costs): Chopper 2+1, Pulse Rifle 1, Seeker 1+1, Hoverbomb 3+1, Blitz 2+1, Minirocket 2+2, Plasma Coil 2+1, Lava Gun 2+1, Lancer 2+3, Spiderbot 2, Bouncer 3+1, Miniturret 2, Gravity Bomb 2+1, RYNO II 1. **Total 40 = every platinum bolt**, and every costed slot is sold at a story Mod Shop (T3). Confidence: **high**.

### P2-2 — Platinum bolts and Nanotech Boosts per level

Classes are fixed by code: 1134 runs `platinum_bolt_update` (pvar 0 = the bolt's slot 0-3 in `g_level_progress_flags[level*4+slot]`), 4548 runs `nanotech_upgrade_update` (pvar 0 = boost flag 0-9; `src/levels/shared/L03_00424C40-g8.c`). The v2.00 count (`src/us2/game/002B1C20.c`) sums all levels except 26 and adds the Jamming Array's (level 26) to Maktar's, capped at 40.

Placed platinum bolts (class 1134 instances): Oozla 2, Maktar 1 + Jamming Array 1, Endako 2, Barlow 2, Notak 3, Siberius 2, Tabora 3, Dobbo 2, Joba 2, Todano 3, Boldan 3, Aranos (prison) 1, Snivelak 1, Smolg 2, Damosel 2, Grelbin 3, Yeedil 2 = **37**. From code, not placed: Hrugis and Gorn spawn their slot-0 bolt after a course with no misses (`src/us2/levels/10_hrugis_cloud/L10_00426260-g8.c:156`, `src/us2/levels/15_gorn/L15_00432BA8-g8.c:155`); Feltzin sets its flag from a challenge (`src/us2/levels/shared/L05_0042DB38-cc-g8.c:84, 115`) = **3**. Total **40**, and every planet count equals the Fandom list (Maktar's 2 = resort 1 + Jamming Array 1). Confidence: **high** (counts); which Feltzin challenge pays it **not traced**.

Nanotech Boosts (class 4548, flag in brackets): Notak [0], Endako [1], Tabora [2], Joba [3] and [4], Snivelak [5], Feltzin [6] (collected by the ship, class 4031, on that level only), Todano [7], Boldan [8], Dobbo [9] = **10**, flags 0-9 each once; matches Fandom F03. Boldan's is the boost behind the even-hour gate (T4). Confidence: **high**.

### P2-3 — Skill points

The Special-menu list `g_skill_text_entries` (v2.00 boot 0x26CF18, unmoved): 30 rows of name, description and planet text ids. Order (index = flag in `g_item_enabled_flags`, v1.01 0x1A7A60): 0 That's impossible! (Joba), 1 Wrench Ninja: Blade to Blade (Maktar), 2 Speed demon (Barlow), 3 How fast was that? (Joba), 4 No shocking developments (Boldan), 5 Heal your chi (Tabora), 6 Be a Moon Child (Grelbin), 7 Midtown Insanity (Damosel), 8 Dukes Up (Dobbo Orbit), 9 Nothing to see here (Todano), 10 You're my Hero (Todano), 11 Moving Violation (Snivelak), 12 Old Skool (Dobbo), 13 Prehistoric Rampage (Oozla), 14 Vandalize (Maktar), 15 Smash and Grab (Oozla), 16 You can break a Snow Dan (Siberius), 17 Planet Buster (Notak), 18 Wrench Ninja II: Massacre (Joba), 19 2B or not 2B hit (Maktar), 20 Bye bye birdies (Joba), 21 Destroy all breakables (Endako), 22 Try to Sleep (Todano), 23 Nano to the max!, 24 Robo Rampage (Dobbo), 25 Clank needs a new pair of shoes (Maktar), 26 Weapon Envy, 27 Safety Deposit (Damosel), 28 Operate Heavy Machinery (Endako), 29 Nice Ride. Same 30 as Fandom F01. Note: Dukes Up is filed under Dobbo Orbit (the Giant Clank level). Confidence: **high**.

Award sites read (v2.00 copies): Oozla 13, Notak 17, Tabora 5 (last crystal picked up), Dobbo 12, Boldan 4, Damosel 7 (enter a zone in one state, reach a second zone without the hero entering state 0x3E), Grelbin 6 (moonstone count reaches zero, or no moonstone-carrying class left alive), Todano 22 (**16** Sheepinator hits on mutant test squirrels on Todano), Dobbo Orbit 8. The others (including the three general ones) are not traced. The skill-point count (capped 30) also unlocks Ship Shack nose and paint parts (P2-4). Confidence: **high** for the ones listed.

### P2-4 — Ship Shack (Star Explorer) list and prices

`shop_build_vendor_list_by_flags` (`src/game/002F5220-7738.c`), level 24 copy at 0x36A878; its tables at 0x2A12A8 (names), 0x2A13C8 (masks), 0x2A1458 (owned value), 0x2A1578 (skill-point minimum), 0x2A1610 (price, entry field +4, drawn and charged at +0x144). The purchase takes raritanium (NG++ notes, save block +4). Ownership is bits of `g_equipment_bits`.

Upgrades, one entry per group, the next one appears once the previous is bought:

| Group | Entry and price (raritanium) |
|---|---|
| Boost (bits 0x30) | Triple Boost Acceleration Engine **15** (offered while no boost bit is set) |
| Lasers (0x40) | Fusion Laser Cannons **30** |
| Mines (0x180) | Electro Mine Launcher **10**, then Mega-Mine Launcher **20** |
| Missiles (0x200) | Fast-lock Missile Launcher **20** (Standard is the default) |
| Torpedoes (0xC00) | Torpedo Launcher **10**, then Multi-Torpedo Launcher **20** |
| Shields (0xC000) | Advanced Shielding System **20**, then Ultra-Charge Shielding System **40** |
| Nuclear Detonation Device (0x1000) | **60** |
| Hyperspace Warp System (0x2000) | **45** |

Every upgrade = **290 raritanium**. A second boost row (30) exists in the table but the builder never offers it. Wings (3), noses (3) and 18 paints cost **5** each; they need a minimum number of skill points: noses Scoop 18, Split 26; paints Blargian Red, Orxon Green, Bogon Blue, Drek's Black Heart, Lombax Orange 3; Space Storm, Supernova 10; Dark Nebula, Solar Wind, Silent Strike 15; Neutron Star, Star Traveller 19; Lunar Eclipse, Clowner 25; Insomniac Special, Plaidtastic, Prepster 29; wings and the standard nose 0. What "Nice Ride" checks is not traced (the wiki says paints don't count). Confidence: prices and gating **high** (read from the function's own addresses); "290 = Nice Ride" **medium** until the award code is read.

### P2-5 — Arena, race and space prizes (pass 3, 2026-12-22)

Private script: none kept; values read with `tools/dec2/elf.py` from the v2.00 level dumps at the addresses the v2.00 code loads (found by scanning each function's `lui`/`addiu` pairs). Confidence **high** for every table below (each read at the address the v2.00 code itself loads, and 9 values match the walkthrough's figures: Hrugis race 11,000, Gorn race 35,000, Joba Arachnoid 7,500, Megapede 12,500, Megapede 3:00 10,000, Impossible 200,000 (2,000,000 in Challenge Mode), Joba Challenge Mode list 50,000-125,000 per NG++ capture).

**Hoverbike races.** `g_race_challenge_table`, 5 records of 0x40 bytes {name text id, flags, prize[3], …}: Barlow v2.00 data 0x51940 (from `L04_00402D90-results-g8.c:21`), Joba 0x43AC0. Payout (`src/levels/shared/L04_00412308-g8.c:202-217`): prize[min(wins,3)−1] after the win is counted, ×10 with the Challenge Mode byte. A race opens when flag 0x10000000 is set (race 1 only) or the race before it has a win (`L04_00402D90-select-g8.c:75`), so the list order is the unlock order. Flag bit 2 = racers attack, bit 4 = alternate route (shortcuts) (`L04_00402D90-route.c:150`).

| Course | Barlow prize 1st / 2nd / 3rd+ | Joba course | Joba prize |
|---|---|---|---|
| 1 Amateur | 0 / 250 / 250 | Amateur | 0 / 400 / 400 |
| 2 Intermediate | 2,000 / 750 / 250 | Intermediate | 4,000 / 1,200 / 400 |
| 3 Vukovar (shortcuts) | 3,000 / 1,000 / 350 | Joba Circuit (shortcuts) | 5,000 / 1,750 / 600 |
| 4 Assault (shortcuts, attackers) | 4,000 / 1,200 / 400 | Assault | 6,000 / 2,000 / 750 |
| 5 Expert (shortcuts, attackers) | 6,000 / 2,000 / 750 | Expert | 8,000 / 2,750 / 900 |

Items: Joba gives item 54 **Charge Boots** once Amateur has a win and they aren't owned (`L04_00419918-g8.c:247-248`; us2 `L04_0041B01C-g8.c:251`). Barlow gives item 48 **Biker Helmet** from the Desert Riders NPC (`UpdateBarlowConversationNpc_us2`, `src/us2/levels/04_barlow/L04_00424978-sw-g8.c:95-117`): first talk plays cutscene 0x37; when the bike flag (v2.00 0x139605, read at 0x424AD4) is set and Ratchet is within 2.5 units, cutscenes 0x39/5/0x3A play and `help_unlock_entry(0x30)` runs. Where the bike flag is set wasn't found (no direct store, `sbscan.py`); the walkthrough (S004 L1963-1967) puts an Electrolyzer puzzle there and mission text 4469 says the bike must be fixed to race.

**Space challenges.** Each system's table is 4 rows × {1st, 2nd, 3rd+} (`L05_00420788-g8.c:56-66`, same code in Hrugis `L10_00423DC8` and Gorn `L15_00430590`): prize[min(times done before,2)], ×10 in Challenge Mode. Row 0 is the main mission. v2.00 addresses: Feltzin 0x1B1398 (code 0x4208D4), Hrugis 0x1B13E8 (0x424178), Gorn 0x1B1588 (0x4309B4). Row names from each menu's text ids (us2 `L05_00420420`, `L10_00423CB8`, `L15_00430500`).

| System | Row 0 (main) | Row 1 | Row 2 | Row 3 (race) |
|---|---|---|---|---|
| Feltzin | Thug ships 0 / 1,675 / 550 | 30 wasps 5,500 / 1,825 / 600 | Ace Thugs 6,500 / 2,150 / 700 | Asteroids 8,000 / 2,650 / 875 |
| Hrugis | Defences 0 / 2,900 / 900 | Saboteurs 9,000 / 3,000 / 1,000 | Repair drones 10,000 / 3,250 / 1,100 | Disposal facility 11,000 / 3,650 / 1,200 |
| Gorn | Thug fleet 0 / 6,500 / 2,250 | Bandits 25,000 / 8,250 / 2,750 | Ghost ship 30,000 / 10,000 / 3,250 | Docking bays 35,000 / 11,750 / 3,750 |

**Arenas.** `g_arena_challenge_table_2` (v2.00 Maktar 0x1B1150, Joba 0x1B14D8, loaded by `moby_compute_scaled_entry_value` at 0x3FE4A8 / 0x4442B8): pointers to 0x18-byte records {rounds, wave table, **prerequisite index**, bolts, XP, 0}. Bolts paid = record bolts × 0.3 per earlier win, never below 500, ×10 in Challenge Mode (`src/levels/shared/L02_003C43F0-g8.c:101-121`). The first win of a gadget battle (Maktar 0, Joba 0 and 1) gives the gadget instead of bolts (us2 `L11_00444008-g8.c:36-53`). A challenge is selectable when its prerequisite has a win this run (`L11_00443498-g8.c:53`, `L02_003FD8B8-g8.c:53`); Joba index ≥ 11 and Maktar ≥ 12 also need Challenge Mode; Joba 8 also needs the Lancer's record enabled. Names from the v2.00 title functions' jump tables (Joba 0x2BB220, Maktar 0x2A56C0).

| # | Maktar challenge | Prereq | Bolts | # | Joba challenge | Prereq | Bolts |
|---|---|---|---|---|---|---|---|
| 0 | Electrolyzer | — | 5,000 | 0 | Gravity Boots | — | 6,000 |
| 1 | Hazard: Watch Your Step | 0 | 1,500 | 1 | Infiltrator cage match | 0 | 6,000 |
| 2 | Chainblade | 0 | 4,000 | 2 | Arachnoid | 1 | 7,500 |
| 3 | Kill 30 in 30 | 0 | 1,500 | 3 | Don't Take A Hit | 1 | 5,000 |
| 4 | B2 Brawler | 2 | 5,000 | 4 | Hazard Cage Match | 2 | 5,000 |
| 5 | Kill 60 in 60 | 3 | 2,000 | 5 | Kill 90 in 90 | 1 | 5,000 |
| 6 | Mega Challenge | 4 | 3,000 | 6 | Megapede Battle | 3 | 12,500 |
| 7 | 300 Heavy Lancer shots | 1 | 1,500 | 7 | Use Only The Wrench | 5 | 5,000 |
| 8 | 8 Mini-Nuke shots | 7 | 2,000 | 8 | Lancer all in 60 s | 7 | 10,000 |
| 9 | Tag Team | 6 | 6,000 | 9 | Megapede in 3 min | 6 | 10,000 |
| 10 | Endurance | 5 | 2,000 | 10 | Impossible (60 rounds) | 7 | 200,000 |
| 11 | Ultimate | 10 | 7,000 | 11 | CM: Don't get hit by Megapede | 1 | 10,000 |
| 12 | CM: Dodge Chainblade 2 min | 0 | 6,000 | 12 | CM: Kill 100 in 100 | 11 | 10,000 |
| 13 | CM: Wrench Expert | 12 | 9,000 | | | | |

**Mystics** (pass 3). Tabora (us2 `src/us2/levels/shared/L08_004370E0.c:229-242`): crystals pay only when handed over, count × 1,000 (×10 in Challenge Mode); the ship repair takes 10 (price table v2.00 0x295ED0 = [6000, 6000, 10, 10, …]) and pays nothing. Grelbin (us2 `src/us2/levels/19_grelbin/L19_0042C4E0.c:68-233`): the rock takes 9 and the Hypnomatic part 16 (table v2.00 0x28E950, entries 14-17 = 9, 9, 16, 16) and both pay nothing; buy-back opens only after the part (flag 0x89), at 3,000 (30,000 in Challenge Mode) each. Crystal and moonstone counts are v1.01 0x1A7A1A and 0x1A7A1C (player block +0x1A and +0x1C), two of the four fields a new Challenge Mode game zeroes (P2-6).

**Vendors and gadgets** (pass 3). Thermanator: Barlow's professor charges weapon record 39 +0x80 = **1,000** (us2 `L04_004362F0-sw-g8.c:5, 161-211`; v2.00 code at 0x4366A4 loads the table at 0x27B4F0). Clank Zapper: in Challenge Mode `shop_build_vendor_weapon_list` (`src/game/002F5220-menu.c:77-83`) adds every active item with a price or ammo to the vendor list, Clank Zapper (item 9) included; every vendor calls it with mode 0 (`002F5220-open-g8.c:182`), so every Megacorp weapon vendor sells it; the Help Matron's locked list is separate.

**Minigames** (pass 3). The Special menu's third tab (`menu_update_extras_unlocks`, v2.00 boot 0x2D02A0) shows Short Cuts, Random Stuff and First Person Mode only with the Challenge Mode byte set (0x2D0438), else "????". Random Stuff (`extras_menu_handle_input`, `src/game/002D16C8-g32.c:61-75`; draw us2 `002D2920-g8.c`) has five entries: Clank's Day at Insomniac, **Sheep Blasters** (spawns class 4917), **Space-ish Wars** (class 2189), Paintings, Endorsement Deals. Enable flags set at v2.00 0x2D2C60-0x2D2CC4: Space-ish Wars and Paintings with the Challenge Mode byte; Sheep Blasters when every active weapon except the Clank Zapper and wrench is owned; the other two also need every mod. The game object spawns at Ratchet's position.

### P2-6 — Starting a new Challenge Mode game

After the final boss, Yeedil offers the choice (`src/us2/levels/20_yeedil/L20_00441AD8-g8.c:564-586`): go back in time to before the Qwark fight (the level's checkpoint is captured again, story save) or start Challenge Mode. The Challenge Mode start is `level_restart_keep_progress` (`src/game/002DE990-records.c`; v2.00 boot 0x2DF7A0, the only store to the Challenge Mode byte 0x1A7A12 in all 28 programs, `sbscan.py`). It loads the disc's new-game data (`save_load_game_data_reset_menu`, map index 0) and then puts back:

| Kept | Reset |
|---|---|
| Bolts, raritanium and the whole 0x40-byte player block, including XP (so max health) and the Nanotech Boost flags | Four player-block fields zeroed: v1.01 0x1A7A10, 0x1A7A14 (not identified; candidates for the play counters), 0x1A7A1A (crystals carried) and 0x1A7A1C (moonstones carried) (pass 3) |
| Every owned weapon and item, weapon records (tier, XP), ammo refilled to max | Gadgets taken away: Heli-Pack, Thruster-Pack, Hydro-Pack, Levitator, Swingshot, Gravity Boots, Grindboots, Glider, Dynamo, Electrolyzer, Thermanator, Tractor Beam, Biker Helmet, Infiltrator, Hypnomatic (all re-earned in the story) |
| Platinum bolt flags (all 28 levels), weapon mods bought | Quick-select reset to Lancer and Gravity Bomb |
| Skill points (32 flags) and the 12 Special-menu unlocks | Story progress, level states and `g_game_flag_table` except byte 0x90 (so **arena and other challenge progress reset**) |
| Ship Shack upgrades (`g_equipment_bits`) | Bolt multiplier reset to x1 |
| First-game free-weapon bits (block +0x28 range) | OmniWrench set to its fourth record (tier 3 of 0-5); Challenge Mode wrench events then give 4 and 5 (C-CM-11) |

Also: the Challenge Mode byte is **incremented**, not set, so it counts Challenge Mode runs (all readers only test non-zero). Kept items such as Mapper, Charge Boots, Box Breaker, Armor Magnetizer and the Qwark Statuette match the Fandom list (F05). Not settled: the death and wrench-swing counters (need their addresses; the four zeroed fields are candidates), and whether every planet stays reachable after the time-warp choice (the code only restores Yeedil's pre-boss checkpoint; the game's own message says you go back to before you defeated Qwark). Confidence: kept/reset list **high**; meaning of the zeroed fields **unknown**.

### P2-7 — Bolt farming

Not done (optional, prizes undecoded).
