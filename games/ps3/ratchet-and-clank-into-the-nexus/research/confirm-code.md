# Executable answers — Ratchet & Clank: Into the Nexus (PS3, USA BCUS99245, update 01.01)

Updated 2026-12-27. Answers to the executable-only questions (`data.md` §12, `gate.md` → Executable-only 1–9) from the owner's decrypted 01.01 executable. Names, numbers and addresses only; no game text.

- **Binary:** `source-notes/data/eboot/0101/EBOOT.elf` (RPCS3 Decrypt PS3 Binaries), SHA-256 `b66c17e406a695f2dc538bd581709afcc4862077f46edb9f637f7d5640e3af47`. PPC64 big-endian, one TOC (r2 = `0xd8ee18`), text `0x10280–0xb5cd48`.
- **Tools:** `source-notes/tools/eboot/` (copied from the FFA pack, retargeted to this binary; new: `findva.cjs`, `cfgfields.cjs`, `enumdump.cjs`). Analysis outputs in `source-notes/data/eboot/0101/an/` (Lua bindings, config field map, enum values, skill-point award sites).
- **Method:** Lua bindings are registered through `0x700fa4` (name, function descriptor), designer-CSV fields through `0x7020b8` (name, getter, setter; the getter's displacement gives the field offset), Lua enums through `0x702068` inside `0x22bfc0`. Each answer below was read by disassembling the named function and following its callers; constants were read from the instruction stream or the data section.
- **Anchors:** config root `CFG = 0xe901c0` (designer CSV image); game-save block `S = [0xedc8f8] + 0x37540` (getter `0x31e4c4`); hero runtime record `H` (weapon array `H+312`, 104 bytes per weapon id); `is_in_replay` (Challenge Mode, CM) = byte `S+0x4160` (`0x2c26e8`).
- **Enums used:** difficulty EASY 0, NORMAL 1, HARD 2, ULTRA 3 (default 1). Weapon ids: wrench 0, Clank-Fu 1, swingshot 2, Omniblaster 3, Warmonger 4, Nightmare Box 5, Zurkon 6, Vortex 7, Winterizer 8, Nether Blades 9, Plasma Striker 10, Repulsor 11, Netherbeast 12, Fusion Grenade 13, RYNO 14, Grav Tether 15. Armour BASE 0, Thug 1, Terachnoid 2, Nether 3, Volcanox 4. Skill points 0–22 = the 23 trophies in `TROP.SFM` order, 23–62 the others, 63 = count.

## Summary

| # | Question | Answer | Confidence |
|---|---|---|---|
| 1 | ULTRA column | A **Challenge Mode multiplier layer**, never a selectable setting. Every difficulty-scaled value = chosen column × dynamic factor × (in CM) the ULTRA column. ENEMY_DAMAGE in CM uses the level's ChallengeDamageMultiplier instead of ULTRA. Applies to every CM run whatever difficulty and whether or not the story was on Legend. The Legend reads the stored lowest difficulty, which only the three menu settings can set | High |
| 2 | Omega | Costs MegaPrice bolts + **exactly 1 gold bolt** (collected − spent ≥ 1). Offered only in CM for an owned weapon at V3. Buying raises the level cap from V3 to V6; because V4's threshold equals V3's, the weapon becomes **V4 at once**. XP is **one cumulative total** per weapon compared against the threshold columns | High |
| 3 | Raritanium per cell | The engine sums each selected cell's `mods.csv` **Cost** and deducts it: **1 per normal cell, 0 for specials** | High |
| 4 | CM multiplier | ×1 to **×10**; from ×m the next step needs **m kills** (×1→×10 = 45 kills); resets to ×1 when Ratchet takes damage. Multiplies **loot bolts only** (enemies, crates). ChallengeHealth is the **Legend (Hard)** health base, not CM | High (ChallengeHealth: medium) |
| 5 | Trophies | Zombies: own all 11 of ids 3–13 (RYNO excluded; Omniblaster and Fusion are given). Commando/Arsenal: any / all of ids 3–14 at V6 (**RYNO included**), not counted inside an arena loadout challenge. Armored: Thug + Terachnoid + Nether (Volcanox not needed). Greed: lifetime bolts **collected** ≥ 1,000,000 (multiplied loot counts; spending does not reduce). Precious Metal: lifetime raritanium collected ≥ 200. Both lifetime counters carry into CM. Nightmare: 12 classes. Exterminator: Bronze 3 won with no hero damage from anything but the wrench | High |
| 6 | 37 engine skill points | Award sites found for every constant id; conditions match the text where checked (Doom Canyon ≤ 60 s, Zero Hour Blitz Winterizer-only, Knock 'Em Back wrench). Per-skill counters not traced one by one | Partial |
| 7 | Extras | Cheats and concept art: a 13-row table of skill-point thresholds, checked against a recomputed skill-point total (each skill point worth 1). Thresholds match W. Skins: 7 skins in an enum; unlock rule not traced | High / open for skins |
| 8 | Reward size | Arena **first prizes** ×BOLT_REWARD_SIZE (×4 in CM); arena **repeat prizes not scaled**; scripted Lua rewards (Thram satellites, vault, horn sales, Netherverse) ×4 in CM through the script variable; loot bolts get the CM multiplier instead | High |
| 9 | Text-tag hash | Skipped (tooling only) | – |

## 1. The ULTRA column (DF03, DF-Q1, DF-Q2)

- **Core read** `0x2be410` (`get_difficulty_param` and every engine caller): value = `CFG+0x3240 + param*4 + difficulty*256` (difficulty = word `S+0x41a0`), × a dynamic factor, × `f31`.
  - Dynamic factor = 1 + (step value − 1) × the DYNAMIC_DIFFICULTY weight of the current difficulty (step table `CFG+0x3640 + param*4 + step*256`, step at `0xed8af8`). Legend weight 0.5, so half strength on Legend as `difficulty.csv` says.
  - `f31` = 1.0 outside CM. In CM (`0x2c26e8` true) `f31` = the ULTRA column (`CFG+0x3540 + param*4`), except param 4 (ENEMY_DAMAGE), which takes the current level record's ChallengeDamageMultiplier (level records `0xe902e0 + level*116`, field +40; current level `0xf30b08`; via `0x2c21ec`/`0x2c2660`).
  - Param order = enum order: ENEMY_HEALTH 3, ENEMY_DAMAGE 4, HEALTH_DROP 6, AMMO 7, BOLT_DROP 8, RARITANIUM 9, HERO_XP 12, WEAPON_XP 13, BOLT_REWARD_SIZE 14, ALLY_HP 17, DYNAMIC_DIFFICULTY 20.
- **So in CM on Legend:** enemy health 1.1 × 4 = ×4.4; enemy damage 1.5 × ChallengeDamageMultiplier (prison 7, Yerek 3.5, Kragg 4, Silox 4.5, Thram 3.5, Igliak 3); XP ×2; raritanium drops ×1.5; scripted rewards ×4; dynamic difficulty multiplied by ULTRA's weight 0 → off. On Cadet or Hero in CM the same ULTRA factors multiply that column instead.
- **Not selectable:** the options movies' difficulty list holds only the three named settings; the stored difficulty is only ever 0–2. The `hard_mode` UI flag is difficulty == 2 (`0x3319dc`, `0x339e90`).
- **Lowest difficulty:** settings record `S+0x416c`: difficulty +52, lowest +56. Defaults `0x32277c` (called from the save reset `0x31e86c`) set both to 1 (Hero). The options handler `0x33ed90` lowers `lowest` to the new value when a lower setting is chosen (`lowest = min(lowest, new)`); raising never raises it. Getters `0x1f33d4` (difficulty), `0x1f33fc` (lowest). The CM reset (`0x31ea2c` with the replay flag) keeps the settings record, so a CM save inherits the story's lowest value. The engine trophy hooks for game completion (`beat_game_trophy`, `unlock_end_game_skillpoints`) are empty stubs (`blr`), so the Mr. Eye script's lowest-difficulty branch is the only path: Legend from the new game gives all three. Where the new-game menu writes both fields to the chosen value was not located (searched paired stores to +52/+56; candidates unrelated).
- **Checked by:** disassembly of `0x2be410` and its 5 wrappers; enum values from `0x22bfc0`; the options handler and defaults function.

## 2. Omega purchase (SY05, SY03)

- **Buy** `0x11da78`. Vendor record = weapon config + 2808 (BasePrice +0, MegaPrice +20; weapon config `CFG+0x8740 + id*2872`).
  - If the weapon is owned (flags byte +97 bit 0x01 of `H+312+id*104`), the Omega path requires gold bolts collected − spent ≥ 1 (collected = sum of 7 per-planet nibbles at `H+6124`, `0x3210dc`; spent at `H+5948`), charges MegaPrice bolts and adds **1** to spent (`0x11dc08`).
  - Sets the Omega flag (+97 bit 0x04, `0x496b04`) and recomputes the level (`0x497288` → `0x497108`).
- **Offer condition** `0x11cae8` (site `0x11cbdc`): in CM, owned, not yet Omega, level byte (+98) == 2 (V3).
- **XP:** one float per weapon (+12), compared with thresholds at weapon config +380 + 4×level. XP is clamped at the cap threshold: level index 2 (V3) normally, 5 (V6) with the Omega. The thresholds are cumulative totals, and V4's equals V3's, so the purchase moves a capped V3 weapon to V4 immediately.

## 3. Raritanium per grid cell (C-DATA3, SY06)

- Grid buy `0x4f0b60`: mods are 28-byte records at weapon config +436 (Type +0, IsPercent +4, Value +8, **Cost +12**, name tag +16, description tag +20, tile +24). The function sums Cost over the selected cells, requires the sum ≤ held raritanium (`H+4176`), then deducts each Cost (`0x4f0d24–0x4f0d30`). `mods.csv` Cost is 1 for normal cells and 0 for specials, so 599 for the 12 weapon grids stands.

## 4. Challenge Mode multiplier, ChallengeHealth, ChallengeDamageMultiplier (SY09, DF-Q3)

- **Multiplier** byte `H+6173`, kill counter `H+6174`. Kill path `0x1374ac`: in CM, if the multiplier < 10, counter − 1; at 0 the multiplier rises by 1 and the counter reloads from the byte table at `0xb693e5` indexed by the new multiplier (values 1..9 for ×1..×9 → next step needs m kills at ×m). ×1→×10 takes 1+2+…+9 = **45 kills**; cap ×10.
- **Reset** to ×1 (both bytes = 1) in three hero-damage paths, CM only: `0x133944`, `0x133d54`, `0x13863c`. A HUD message plays when it was above ×1.
- **Applied:** loot bolt value `0x2c0690` multiplies by the byte in CM (`0x2c0760–0x2c0798`). Reached from the generic loot drop `0x2c0aa0` (about 40 callers: enemies, crates) via `0x2c07f8`, and from `0x2c15c0`. Not applied to arena prizes, Lua `heroes_add_bolts` or raritanium.
- **Economy chain** `0x2bfd78(type, &value)`: × the script-set economy multiplier (`S+16964 + type*4`) × rubber band `0x2bfb20` (1.0 in CM; outside CM it reads lifetime bolts or raritanium against `economy.csv`) × the difficulty parameter (type 0 hero XP p12, 1 weapon XP p13, 2 bolts p8, 3 raritanium p9, 4 health p6, 5 ammo p7).
- **Hero XP** add `0x1d9f30`: clamped to the L20 total (`CFG+164`) outside CM; not clamped in CM (level still capped by the table).
- **ChallengeHealth:** hero config `CFG+0` NormalHealth, `CFG+4` ChallengeHealth. Readers `0x127f2c`, `0x127f7c`, `0x13c000` pick NormalHealth on difficulty 0/1 and **ChallengeHealth on difficulty 2 (Legend)**, with no CM test. The value seeds the health component (`0x676c0`); `0x13c08c` then loads the per-level health (`CFG+28 + 20*level`) into `H+6824`. How the two combine on screen was not traced (medium).
- **ChallengeDamageMultiplier:** replaces the ULTRA ENEMY_DAMAGE entry in CM (§1).

## 5. Engine-side trophies (SY07, SY08, SY10, SY11, SY16, SY19, M7, M10)

Skill-point core `0x2c3090(id, -1, 0)`; `0x2c2ef4` maps skill ids 0–22 to the same trophy ids; the platinum (trophy 0) fires when 22 of them are held (`0x2c3184`).

| Trophy | Function | Rule |
|---|---|---|
| In Case of Zombies (13) | `0x2c50cc`, called after a purchase (`0x11dca0`) | owned bit set for weapon ids **3–13** (11 weapons: the 9 vendor weapons plus the given Omniblaster and Fusion Grenade). RYNO (14) not checked |
| Going Commando (15) / Up Your Arsenal (16) | `0x2c5190` | level byte ≥ 5 (V6) for **any / all of ids 3–14** (12 weapons, **RYNO included**). Skipped while an arena loadout challenge is active (`[0xd8b600]+0x12a134` not 0/−1), so a V6 reached in a loadout challenge pops later |
| Armored and Dangerous (14) | `0x2c5048` → `0x321528` | armour mask `H+6163` bits 1–3 (Thug, Terachnoid, Nether). **Volcanox (bit 4) not needed** |
| Gold Rush (17) | `0x4ecf80` | after a pickup, collected gold bolts (sum of nibbles) == table total (`0xd90840`: 3, 2, 3, 2, 2 = 12). Counts **collected**, so buying Omegas first does not block it |
| Greed (18) | `0x1e4c80` | on every positive bolt add, lifetime `H+4180` += amount; ≥ 1,000,000 → award. Spending does not reduce it; loot multiplied by the CM multiplier counts at its multiplied value |
| Your Worst Nightmare (19) | `0x320ba0` (from `0x2c5008`) | 12-bit mask `H+6132`, done at `0xFFF`. Classes: Thug Shooter 3027, Thug Grenadier 3037, Thug Brawler 3029, Creepy Crawler 3067, Shadow Shooter 2995, Blade Ball 3068, Sinister Sapper 3072, Winged Demon 3075, Voltanoid 3142, Neftin 3026, Mr. Eye 3090, Nether Wraith 3069. **Not counted:** Thug Fighter 3061, Crawler Egg 3074, wasp 2162, Rift Swarmer 3078 |
| Precious Metal (20) | `0x2c5084` | lifetime raritanium `H+4184` ≥ 200. Raised by arena payouts (`0x111b0` type 2), the add-raritanium path (`0x20f5d8`, positive only) and crystal pickups (`0x2e48f4`, +1). Spending does not reduce it |
| Exterminator (21) | arena win handler `0x121b0` | flag `+0x1497b1` set at challenge start (`0x122e4`), cleared at `0x19fd8` when the hero (class 2223) deals damage from any source whose class is not 827 (wrench). Awarded on a win of challenge slot 4 (Bronze 3, Pest Control) with the flag still set |

- **Carry-over:** the CM reset (`0x3218d0` → `0x31ea2c` and `0x320594` with the replay flag) keeps bolts, lifetime bolts, raritanium, lifetime raritanium and the armour mask, so Greed and Precious Metal keep counting across the story and CM.

## 6. The 37 engine-side skill points

- Award sites by constant id (in `an/sp_sites.txt`): 13–21 as above; Keep on Moving 23 `0x2c4c8c`; Party Crasher 24 `0x2c49d8` (count ≥ table XAmount); Droppin' Dropships 25 `0xd9670`; Voltanoid Ninja 26 `0xed1e0`; Assassin of Leisure 27 `0x2c4e7c`; Drop Zone 28 `0x4c5048`; Running on Empty 31 `0x2c4a6c`; For Cronk and Zephyr 32 `0xc21d0`; Ramping Up 33 `0x2c4b80`; Jetpack Maverick 34 `0x2c4c30`; Glass Ball Buster 35 `0x2c3600`; Don't Try This at Home 37 `0x2c4ac8`; Eye for an Eye 38 `0xbe25c`; Knock 'Em Back 39 `0x1a8e0` (wrench class 827 hit, count vs XAmount); Champion of Doom Canyon 40 `0x12390`; Snowman City 41 `0x12480`; Death Defying 42 `0x2c3428`; Galactic Marksman 43 `0x3071d0`; 'Tis the Season 44 `0x2c353c`. The Netherverse 18 use computed ids (`calc_puzzle_skillpoints` `0x2b6b88`); the rest come from Lua `unlock_skillpoint` (`0x28c730` → `0x1f86d8`).
- **Checked against the text:** Champion of Doom Canyon = arena slot 14 (Gold 1, Doom Canyon) won with the timer ≤ 60 s (constant at `0x12110`); Snowman City = slot 11 (Silver 4, Zero Hour Blitz) won with a flag cleared by any hero damage not from the Winterizer (class 3049); Knock 'Em Back counts wrench (827) hits. The count-type skills compare against `skillpoint.csv` XAmount (`fcmpu` against the table). Nothing found contradicts the descriptions.
- **Not done:** reading each of the other 16 conditions in full (time budget). Their descriptions in `skillpoint.csv` stay the route's source.

## 7. Cheats, concept art and skins (SY18, DF10)

- **Table** `0xd904c0`: 13 records of 16 bytes {id, skill points needed, name tag, description tag}. Thresholds: weapon concepts 2, environment concepts 8, enemy concepts 16, villain concepts 28, black & white 4, Doom FX 12, Western 10, Nether FX 22, big head 6, big-head enemies 18, big weapons 40, slow time 14, fast time 32.
- **Check** `0x2be364(id)`: unlocked when threshold ≤ the stored total (`S+1280`). The total is recomputed by `0x31f90c`, which sums the Value column (all 1) of every earned skill point (bitset `S+1288`, 63 ids). So **all 40 skill points unlock everything**, and thresholds match W (W024).
- The debug binding `enable_all_cheats` (`0x29fac0` → `0x31f9a8`) sets every bit and a total of 840; not reachable in play.
- Not traced: whether an active cheat blocks trophies or saving, the "after one playthrough" rule, and the 7 skins (enum SKIN_NONE, Furioso, Agorian, Dan, Koro Koro, Azimuth, Nefarious, Q4B). Not needed: the route uses no cheats or skins.

## 8. Where the reward size applies (DF-Q4)

- **Arena first prizes:** `arena_add_first_reward` (`0x2b8088` → `0x222994` → `0x1b830`) multiplies bolt prizes (type 1) by BOLT_REWARD_SIZE (+0.5 rounding) at registration (`0x1b9b8`) → ×4 in CM, ×1 in the story on any setting.
- **Arena repeat prizes:** `arena_set_repeating_reward` (`0x2b8168` → `0x1ba4c`) stores the value unscaled; payout `0x111b0` adds type 1 bolts through the hero's add-bolts method (reason 31) and type 2 raritanium, with no multiplier. **Repeats pay the data value in CM too.**
- **Scripted rewards:** `universal_global.lua` reads BOLT_REWARD_SIZE once; every scripted reward built from it (Netherverse 1,000, Thram parrot 5,000, satellites 4,000, vault 20,000, horn surplus 500 each — `zone_sw_gp_02.lua` sell price = horns × 500 × size) is ×4 in CM.
- **Boss bounties and enemy bolts:** loot drops (§4) get the CM kill multiplier and the BOLT_DROP column (×1 in ULTRA), not BOLT_REWARD_SIZE.
- Open: the wiki's larger Silver/Gold first-prize numbers are not explained by the code (data value × 1 in the story).

## 9. Text-tag hash

Skipped as tooling-only.

## Still open

- Where the new-game menu writes the chosen difficulty into both difficulty and lowest (§1). Route impact none: pick Legend at the new game, never lower it.
- How ChallengeHealth and the per-level health table combine on Legend (§4). Route impact none: max health is read on screen.
- Full conditions of 16 engine-side skill points (§6); the text stands.
- Skin unlocks; whether cheats block trophies (§7). Route uses neither.
- Whether the Nightmare mask (`H+6132`) survives the CM reset (W015:118 says it does; not traced).
- Whether Lua `spawn_bolts` (Thram satellites) goes through the loot path and so also takes the CM kill multiplier (§8).
- The wiki's larger arena prize figures (§8); read on screen.
