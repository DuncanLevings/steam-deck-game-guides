# Game data — Ratchet & Clank (2002, PS2), NTSC-U v1.00

Updated 2026-12-21. Owner's disc image read on the owner's PC. Dumps and decoded tables stay in `source-notes/data/` (git-ignored); tools in `source-notes/tools/dec/`.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `Downloads\ratchetclank.chd` (CHD v5, CD-type, one MODE1 track, 2,057,664 sectors); CHD SHA-1 1a75deae4a5da3574c513294a605ea596437c8ed, data SHA-1 0b83ba5cda05c37fadc682b9ff358f810715b5b0 | `chdman info` (MAME 0.289) |
| Extracted ISO | `source-notes/data/disc/rac1.iso`, 4,214,095,872 bytes, SHA-256 ab849fe7cc9cc81c487d61b0d3ea15b5849943481b6a6ebf4d9aa9cf7bc40d9d | `chdman extractcd` |
| SYSTEM.CNF | `BOOT2 = cdrom0:\SCUS_971.99;1`, `VER = 1.00`, `VMODE = NTSC` | disc |
| Executable | `SCUS_971.99`, 1,383,028 bytes, SHA-1 **72fd1de379dafd8f243dceeb3be50980f3fd3cd5** (SHA-256 e050581032e4bb3f20341307da5b69b76f1574910519155380ea771e55c3c0c9) | **matches** the decomp's NTSC-U v1.00 `boot` row (`config/versions/us/programs.tsv`) |

So the owner's disc is exactly the build the decomp's `us` version describes, and the build the owner will play in OpenRAC.

## 2. Sources and tools

- **D002 rac1-decomp** (OpenRAC; NTSC-U side is Lombyte's work): structures, logic and US addresses (`config/names_ntsc.tsv` gives PAL→US translations). Clone at `source-notes/tools/rac1-decomp` (commit 2ce77ab).
- `tools/dec/iso.cjs`: minimal ISO9660 reader (`node iso.cjs <iso> ls | get <NAME> <out>`). The ISO root holds only SYSTEM.CNF, SCUS_971.99 and IOPRP243.IMG; levels are addressed by sector through the game's own table of contents (LBA 1500; decomp `docs/game/assets.md`).
- `tools/dec/exe.cjs`: reads tables from the executable by virtual address (ELF program headers) → `data/tables/exe-tables.json`.
- `tools/dec/dump.cjs` (TOC at LBA 1500, level headers, WAD decompression): **19/19 level programs and 133/133 overlay records match** `programs.tsv` SHA-1s. Gameplay files (NTSC, 1.1-2.4 MB per level) also decompressed; no reference hashes exist for them. Output `data/levels/level_NN/`.
- `tools/dec/mips.cjs` (MIPS disassembly, `$gp` = 0x166C00, cross-references) and `xrefmap.cjs` (maps hits to decomp names).

## 3. Decoded tables

### T1 — Vendor prices (`vendor_item_prices`, US 0x1DFFB0, 0x18 bytes per item id)

Validation: all 15 weapons' price, Persuader price, vendor and PDA ammo price and gold price equal S007 F04's table (15/15 rows, 75 values, no differences). Item ids from `include/enums/item_id.h`.

| Item | Price | Persuader | Ammo / PDA ammo | Max ammo | Start ammo | Pickup | Gold price |
|---|---|---|---|---|---|---|---|
| Bomb Glove | — | — | 5 / 25 | 40 | 10 | 3 | 20,000 |
| Pyrocitor | 2,500 | 1,250 | 1 / 5 | 240 | 120 | 20 | 30,000 |
| Blaster | 2,500 | 1,250 | 1 / 10 | 200 | 100 | 25 | 20,000 |
| Glove of Doom | 7,500 | 5,000 | 40 / 100 | 10 | 3 | 1 | 10,000 |
| Suck Cannon | — | — | — | — | — | — | 10,000 |
| Taunter | 2,500 | 1,250 | — | — | — | — | — |
| Mine Glove | 7,500 | 5,000 | 5 / 15 | 50 | 25 | 5 | 10,000 |
| Devastator | 10,000 | 7,500 | 50 / 100 | 20 | 10 | 2 | 60,000 |
| Walloper | 7,500 | 5,000 | — | — | — | — | — |
| Visibomb Gun | 15,000 | 10,000 | 100 / 200 | 20 | 10 | 1 | — |
| Decoy Glove | 7,500 | 5,000 | 10 / 50 | 20 | 10 | 2 | 10,000 |
| Drone Device | 7,500 | 5,000 | 40 / 100 | 10 | 3 | 1 | — |
| Tesla Claw | 40,000 | 30,000 | 1 / 10 | 240 | 120 | 20 | 60,000 |
| Morph-o-Ray | — | — | — | — | — | — | 20,000 |
| RYNO | 150,000 | 150,000 | 20 / 50 | 50 | 25 | 1 | — |

Gadgets with a price in the same table (bought from NPCs in missions): Heli-Pack 1,000; Swingshot 1,000; PDA 1,000; Thruster-Pack 2,000; Hydro-Pack 2,000; Grind Boots 2,000; item id 37 500 (not named in the enum; likely an infobot purchase — to identify). Persuader gives no discount on these or on the RYNO.

Totals: gold weapons 250,000 bolts + 40 gold bolts; all purchasable weapons 115,000 at full price (84,750 with the Persuader on everything it discounts) + RYNO 150,000.

### T2 — Gold bolts per level (`map_gold_bolt_totals`, US 0x1E0888, 20 ints)

Level index → count: 0 Veldin (first) 0 · 1 Novalis 3 · 2 Aridia 4 · 3 Kerwan 3 · 4 Eudora 1 · 5 Rilgar 2 · 6 Blarg Station 2 · 7 Umbris 2 · 8 Batalia 2 · 9 Gaspar 2 · 10 Orxon 2 · 11 Pokitaru 1 · 12 Hoven 2 · 13 Gemlik Base 1 · 14 Oltanis 4 · 15 Quartu 2 · 16 Kalebo III 2 · 17 Drek's fleet 2 · 18 Veldin (final) 3 · 19 — 0. **Sum 40.**

Validation: equals S007 F02's per-area list exactly (18/18 areas). Level numbering from decomp docs (KNOWN_ISSUES, RAC1_NTSC_HINTS).

### T5 — Vendor stock by planet (`level_item_ids`, US 0x1C3E98)

Gadgetron vendors share one stock list: the first time each planet loads, it adds its weapon, and every vendor then sells everything added so far. Orxon adds the Visibomb Gun (so its first vendor is Pokitaru, as Clank's Orxon visit has none), Pokitaru the Decoy Glove, Hoven the Drone Device. Matches S007 F04 13/13 (phase-notes/10-revisits-persuader.md). The weapons database's "where" follows this.

### T3 — Nanotech upgrades (Orxon vendor, `nanotech_upgrade_vendor_update`, US level 10 0x2E8358)

Premium Nanotech costs **4,000** bolts (max health 4 → 5), then Ultra Nanotech **30,000** (→ 8), sold in that order. The check is strictly greater-than: the vendor refuses below **4,001** / **30,001** bolts (`slti 4001` at 0x2E8454, `slti 30001` at 0x2E84D8 on the owner's disc; decomp `toxic_crabs_and_gates.c:1673-1695`). Health values: `include/enums/special_item.h`. Agrees with S002 L2183-2187 and S003 on the prices; neither mentions the off-by-one. Weapon, ammo and gold-weapon vendors use at-least-the-price (`vendor_menu.c:760, 790`; `vendor.c:342, 391`), so only Nanotech needs the extra bolt.

### T4 — Skill point conditions (decomp, all 30 award sites found)

Full table (index, planet, file:line, condition, US match status) in `source-notes/data/skill-points-decomp.md`. Every awarding function is a byte-exact US `match` except one of Take Aim's two sites (bomber jet, `differs`). Results that change the route or the wiki's wording:

- **Qwarktastic** (Kerwan): only a blast-type hit counts (Devastator, Visibomb, RYNO); bombs and mines do not (`l03_kerwan/taxi_and_mine_layer.c:1913`).
- **Girl Trouble** (Nebula G34): spoiled if Circle is held with a non-wrench hand item at any moment while the Queen is active, even on a miss; the Sonic Summoner mouse is fine (`l06_blarg/hangar_door_and_gas_vents.c:2600, 2745`).
- **Tricky**: Rilgar only (Kalebo III does not count); needs the Zoomerator; four different tricks plus four turns on one axis in one jump (`shared/hero_gadget_use.c:1810`).
- **Speedy** (Rilgar): time ≤ 95.00 s on NTSC; finishing position is not checked (`shared/hero_gadget_use.c:1550`).
- **Magician** (Kalebo III): the race need not be finished. **Sniper**: only your position and a Screamer kill, any weapon. **Sitting Ducks** (Gemlik): the last cargo ship of the group must die; no weapon rule.
- **Eat Lead**: the Sand Mouse must finish the wrecks; the code tests only two tanks (identified later as the walled-city pair, phase-notes/tc-logic.md § 10-revisits-persuader-eat-lead). **Sneaky**: only Sentry-bots and robot dogs count.
- Shattered Glass "one life": settled later from the level data (all 22 lamps return on any death or revisit; phase-notes/tc-logic.md § Shattered Glass).
- Gold bolt disputes: the pickup checks no item, so requirements are about reaching the spot (stages.md C).

### Structures known, values not yet read

| Table / fact | Where |
|---|---|
| Gold bolt flags `gold_bolts_collected[level*4+i]`; gold weapon = 4 gold bolts; 10 gold weapons | `src/game/moby/mobyutil.c:1156-1203` |
| Skill points: 30 flags `gSkillPoints` (index 29 kept by the post-win "go back") | `data.c:1027`; `pause.c:4728-4760` |
| Challenge Mode flags and what a restart keeps | difficulty.md C-CM-1..7 |
| Hidden pause-menu button codes (debug; excluded) | `docs/game/datamining.md` §1 |

## 4. Still to decode
1. Gold bolt and vendor mobys per level from the gameplay files (Challenge Mode scan done: difficulty.md C-CM-3).
4. Enemy health and damage per moby class (pvars), if needed for boss prep.
