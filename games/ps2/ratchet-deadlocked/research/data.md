# Game data — Ratchet: Deadlocked (PS2), NTSC-U v1.00 (SCUS-97465)

Updated 2026-12-23. Read from the owner's disc image on the owner's PC. Dumps, decoded tables and extracted text stay in `source-notes/data/` (git-ignored). Decoders are in `source-notes/tools/dec4/` (git-ignored). Nothing below is game text beyond short item, challenge and skill-point names. Skill-point descriptions and challenge objectives stay in the private JSON.

## 1. Build read

| Item | Value | Evidence |
|---|---|---|
| Owner's image | `source-notes/data/disc/deadlocked.iso`, 4,356,898,816 bytes | disc |
| Executable | `baserom/us/SCUS_974.65`, SHA-1 **aa91b1c3b9b1a244320c47580b77342ef9856e95** | matches the hash in the rac4-decomp README |
| Programs | `main.elf` (SHA-1 e816d91b…), `frontbin.elf`, 47 level programs | `python tools/levels.py dump` from the image, then `levels.py check`: "49 dumps checked, 0 differ" |

Every value below comes from the owner's exact build.

**How the code is laid out.** The core sections of the main image below 0x21E180 stay in memory all the time. Each level program carries its own `.data` and `.text`, and with them a full copy of the game code. There are 14 distinct single-player programs.

**Addresses.**
- An address marked "L01" is in the DreadZone Station program: `.data` 0x3A0B80, `.text` 0x3C7C80.
- An address marked "main" is in the decomp's main image.

**Checks across levels.**
- The skill-point table is byte-identical in the L01, L02 and L15 copies.
- The main-image weapon tables (`D_003DDE48`, `D_003DE168`, `D_003DE2A8`) are byte-identical to their L01 copies (0x3BE158, 0x3BE478, 0x3BE5B8). `wt4.py` asserts this.

**Decomp names.** The decomp is about 47% matched and almost nothing is named, so functions and data carry raw addresses (`func_XXXXXXXX`, `D_XXXXXXXX`). C files cited as `L01_XXXXXXXX.c` are in `src/overlays/shared/`. Files cited as `game/XXXXXXXX.c` are in `src/game/`.

## 2. Sources and tools

- **rac4-decomp** (OpenRAC): shallow clone at `source-notes/tools/rac4-decomp`, commit c9c80da4 (2026-12-23).
- **Disassembly and cross-references** (`tools/dec4/`):
  - `mips4.cjs`: disassembler over boot, front and level programs, with `dis`, `xref`, `imm` and `gp`. It is adapted from Up Your Arsenal's `mips3.cjs`. gp = 0x22597F.
  - `addr.cjs`: lui+offset references that land in an address range.
  - `jal.cjs`: callers of a function.
  - `basestore.cjs` and `baseref.cjs`: stores and loads through a base register.
  - `srcof.py`: the decomp C file that holds an address.
  - `fn4.py`: catalogue lookup. Its function boundaries are coarse, so `srcof.py` is preferred.
- **Memory views and text** (`tools/dec4/`):
  - `elf4.py`: memory view of any program.
  - `wad4.py`: level table (TOC at sector 1001, entries at TOC+0xC430). Gameplay WADs are unpacked with the decomp's `tools/unpack_wad.py`.
  - `lvtext4.py`: English text bank. It sits in header slot 3 of the gameplay core WAD and holds 6,349 strings with ids 0–14508, identical in every level. Output: `data/tables/text_en.json` (private).
- **Generators** (outputs in `data/tables/`):

  | Script | Output | Covers |
  |---|---|---|
  | `wt4.py` | `weapon_table_us.json` | T1 |
  | `chal4.py` | `challenges_us.json` | T4 |
  | `skills4.py` | `skill_points_us.json` | T6 (holds descriptions, so private) |
  | `hp4.py` | – | T7 |

## 3. Decoded tables

### T1 — Weapons

**Evidence.**
- Item rows: L01 0x3BF460, 0xB0 bytes per weapon kind. Fields: +0x08 name, +0x14 V10 name, +0x16 Mega name, +0x42/+0x44 max ammo, +0x50 price, +0x58 bolts per round of ammo, +0x64 Mega price.
- Level chain: main `D_003DDE48`, 10 stat-row ids per kind.
- Stat rows: main `D_003DE2A8`, 0x20 bytes each: {level, XP to reach the next level, …, f32 damage}.
- Max level: `game/00547C10.c` returns 98 (V99) in Challenge Mode, and otherwise the last non-zero row (V10).
- XP past V10: `game/005480A8.c`, using {coef, step} from `D_003DE168[kind]` (formula below).

**XP and damage.**
- In the XP columns, "to V2" is the XP that takes the weapon from V1 to V2. "Cum. to V10" is the total XP from V1 to V10, which is row V9's value. Row V10 holds a 100,000 or 10,000 sentinel.
- Past V10, only in Challenge Mode: XP to reach level L = XP(V10) + step·(L−9) + ⌊coef·(L−9)(L−8)/2⌋.
- The "CM cum. XP" columns use that formula. The exact index convention for L is unverified; treat it as ±1 level.

| Kind | Weapon (V10 / Mega) | Price | Mega price | Bolts per round | Max ammo | XP to V2 | Cum. to V10 | CM cum. XP to V20 / V50 / V99 | Damage V1 → V10 |
|---|---|---|---|---|---|---|---|---|---|
| 2 | Dual Vipers (Dual Raptors / Mega Dual Raptors) | start | 2,250,000 | 1 | 200 / 300 | 200 | 8,200 | 11,667 / 23,570 / 47,849 | 1 → 8 |
| 3 | Magma Cannon (Vulcan / Mega Vulcan Cannon) | start | 1,750,000 | 5 | 20 / 30 | 200 | 8,200 | 11,667 / 23,570 / 47,849 | 6 → 30 |
| 4 | The Arbiter (Silencer / Mega Silencer) | 60,000 | 2,750,000 | 100 | 8 / 8 | 300 | 18,400 | 21,867 / 33,770 / 58,049 | 60 → 250 |
| 5 | Fusion Rifle (Anti-Matter / Mega Anti-Matter Rifle) | 50,000 | 1,500,000 | 50 | 8 / 8 | 100 | 9,500 | 11,228 / 17,165 / 29,280 | 50 → 200 |
| 6 | Hunter Mine Launcher (Stalker / Mega Stalker Mine Launcher) | 35,000 | 1,250,000 | 25 | 12 / 12 | 100 | 6,650 | 8,378 / 14,315 / 26,430 | 12 → 50 |
| 7 | B6-Obliterator (B11-Vaporizer / Mega B11-Vaporizer) | 15,000 | 2,500,000 | 50 | 6 / 8 | 150 | 6,850 | 8,578 / 14,515 / 26,630 | 20 → 75 |
| 8 | Holoshield Launcher (Omni-shield / Mega Omni-shield Launcher) | 20,000 | 750,000 | 50 | 8 / 8 | 50 | 1,170 | 1,294 / 1,723 / 2,598 | 12 → 50 |
| 9 | Mini Turret Launcher (Quasar / Mega Quasar Turret Launcher) | 100,000 | 2,000,000 | 100 | 8 / 8 | 150 | 9,150 | 12,617 / 24,520 / 48,799 | 5 → 15 |
| 10 | The Harbinger (SuperNova / Mega SuperNova) | 2,000,000 | 3,000,000 | 1,000 | 3 / 3 | 200 | 16,800 | 17,664 / 20,632 / 26,690 | 500 → 1,000 |
| 15 | Scorpion Flail (Leviathan / Mega Leviathan Flail) | 75,000 | 1,000,000 | 5 | 20 / 20 | 300 | 11,500 | 14,967 / 26,870 / 51,149 | 40 → 150 |
| 1 | OmniWrench | – | – | – | – | – | – | – | 1 → 25 over 8 wrench levels (T2) |

Other item kinds: 11 Cable Launcher, 12 EMP, 13 Hacker Ray, 14 Swingshot, 16 Shield Link, 17 Charge Boots, 18/19 Gravity Boots.

Caveats on this table:
- **Damage.** It is the stat row's first float. Whether that is per projectile or per shot, and how Mega multiplies it, is not traced.
- **Max ammo.** The two numbers are the base and the second field (+0x44). The second is probably the capacity after an Ammo alpha mod or a level-up; that reading is unconfirmed.
- **Starting kit.** Dual Vipers and Magma Cannon have price 0, so they are never sold. The player has them from the start.

### T2 — Vendor (L01 0x631CE8 onward; disassembly in `data/dis/vendor01.txt`)

**Tabs:** Ammunition, Weapons, Alpha Mods, Omega Mods, Wrench Upgrade, Upgrades, Paintjobs, Heads, Mega Weapons.

**Weapons tab.** A weapon is listed when all three hold:
1. The player does not own it.
2. Its price is not 0.
3. Bit 1 of `0x20FF08+kind` is set (0x6330B0 / 0x633030).

The arrival grants in T4 set that bit. Shield Link is listed only in co-op (`D_0021E824 == 0` and `D_0021E828 == 1`).

**Mega Weapons tab.** Challenge Mode only (flag 0x171B66). It lists a weapon that is owned and at V10.

**Wrench Upgrade tab** (0x6328B0). Each tier is capped by `D_0021DAF1`, which the arrival grants raise.

| Tier | Price | Story cap reached at | Challenge Mode cap reached at |
|---|---|---|---|
| Versa-Wrench Lite | start | – | – |
| Multicore | 16,000 | 1 at ch 3 | – |
| Striker | 24,000 | 2 at ch 4 | – |
| Fission Lance | 32,000 | 3 at ch 5 | – |
| Obsidian Blade | 40,000 | 4 at ch 6 | – |
| V2 | 60,000 | – | 5 at ch 3 |
| V3 | 75,000 | – | 6 at ch 5 |
| X | 100,000 | – | 7 at ch 6 |

- All seven upgrades total 347,000.
- In the story only the first four are reachable. The last three need Challenge Mode.
- Ghost Station's first challenge (111) also grants cap 3.

**Alpha mods** (table 0x3C5710, 0x38 bytes each, price at +0x30). Challenge Mode only.

| Mod | Price |
|---|---|
| Speed | 400,000 |
| Ammo | 300,000 |
| Aiming | 100,000 |
| Impact | 200,000 |
| Area | 500,000 |
| XP | 3,000,000 |
| Jackpot | 3,000,000 |
| Nanoleech (healing) | 5,000,000 |

**Omega mods** (table 0x3C5908, price at +0x30). One is listed when it is unlocked (`0x21DAE8[i]`, or always in Challenge Mode) and not yet owned.

| Mod | Price | Unlocked by |
|---|---|---|
| Acid | 5,000 | ch 1 |
| Napalm | 15,000 | ch 46, Catacrom |
| Shock | 30,000 | ch 53, Sarathos |
| Freeze | 60,000 | ch 60, Kronos |
| Mini-Bomb | 75,000 | ch 71, Shaar |
| Brainwash | 150,000 | ch 78, Valix |
| Morph | 100,000 | ch 85, Orxon |
| Time Bomb | 250,000 | ch 5 |

All eight total 685,000.

**Bot upgrades** (table L01 0x3B8210, 16-byte rows: name ids, price at +12). These are the items in the "bot vendor" grants in T4.

| Item | Price |
|---|---|
| Pistol Flux LX | 0 |
| Range Warrior | 30,000 |
| Bogo | 20,000 |
| Alpha Ravager | 0 |
| Beta Ravager | 100,000 |
| Shield Link | 15,000 |
| Go-Comet A | 25,000 |
| Go-Comet X | 50,000 |
| Go-Comet XR | 75,000 |
| Hyper-Tron | 100,000 |
| Dreadinator | 150,000 (CM only, granted at ch 3) |
| DZ Ultra | 200,000 (CM only, granted at ch 5) |
| Ultranator | 250,000 (CM only, granted at ch 6) |

The bot table also holds EMP Grenade, Hacker Ray and Grind Cable rows at price 0.

**Not traced:**
- Table 0x3C5B00 (Guided, Wide, Long, Manual, Beam and Piercing "Mode" at 2,500–15,000): what uses it.
- Prices on the Paintjobs and Heads tabs.

### T3 — Difficulty (L01 0x3BD3C8, 0x24 bytes per row, row = `D_0021DF64` 0–4)

Values are listed in the order Couch Potato / Contestant / Gladiator / Hero / Exterminator.

| Field | Values | Meaning | Evidence |
|---|---|---|---|
| +0x04 | 0.5 / 1.0 / 1.53 / 1.75 / 2.0 | **Damage the player takes** | L01 0x6693A8 multiplies incoming damage; multiplayer uses 0x3BD9A0 instead |
| +0x08 | 1.5 / 1.0 / 0.66 / 0.5 / 0.4 | **Damage the player deals to enemies** | `L01_004872A0.c`; also 0x4BBEE0, 0x5AD38C |
| +0x0C | 1.5 / 1.0 / 0.75 / 0.5 / 0.25 | unknown (no reader found) | – |
| +0x10 | 0.5 / 0.25 / 0.2 / 0.15 / 0.1 | Fraction of max health that a health pickup restores (probable) | `L01_003D4480.c` (max HP × field, minimum 1) |
| +0x14 | 0.2 ×4 / 0.25 | unknown | read at L01 0x3D7B70 |
| +0x18 | 4 / 4 / 3.5 / 3 / 2.5 | Health-drop frequency (probable) | `game/004FBDD0.c` |
| +0x1C | 0.75 / 1.0 / 1.1 / 1.4 / 1.6 | Enemy speed or reaction scale (probable) | returned by `L01_0064EEA8.c`, called from about 40 enemy AI sites |
| +0x20 | 0 / 0.05 / 0.2 / 0.35 / 0.5 | Bonus to enemy aim accuracy (probable) | L01 0x64F440, capped at 1.0 |

`L01_006ACE20.c` also scales some enemy fields by the next row's first float divided by +0x08. That ratio comes to 1 / 1 / 1.44 / 1.7 / 1.875; its meaning is unconfirmed.

**Enemy health** (`L01_006ACE20.c`). Health is multiplied by `D_003BDA70[min(D_0021EBE4, 9)][difficulty]`:
- Hero and Exterminator: always 1.0.
- Easier settings: rise toward 1.6 as the counter `D_0021EBE4` grows. The counter's meaning is not traced.

So, on Exterminator against Hero:
- the player takes 2.0× damage instead of 1.75×;
- the player deals 0.4× instead of 0.5×, which is 1.25× effective enemy toughness;
- health pickups restore 10% of max health instead of 15% (probable reading).

**Easing offer.** After a failed challenge the game can offer to lower the difficulty (text 12958; prompt at L01 0x5844AC). It is a prompt the player can decline, not a forced change.

**Exterminator unlock.** The difficulty menu (L01 0x614680, entries at 0x3AF298) shows Exterminator only when a menu-record flag is set; otherwise it shows "????". The flag is at (0x3436F0 + 28·screen) + 0xC, set by 0x613BA8 from 0x60BC38. **What sets the flag was not traced.** The intake's sources say finishing the story unlocks it.

**Challenge Mode** (flag 0x171B66; func `0x5688A0` returns it). Per-level factors are indexed by (level−1) % 20.

| Level | Planet | Enemy health ×(`D_003BAAE0`) | Other enemy stats ×(`D_003BAA60`) | Challenge bolts ×(0x3BAB20) |
|---|---|---|---|---|
| 1 | DreadZone Station | 6.0 | 6.0 | 6.0 |
| 2 | Catacrom Four | 5.3 | 5.3 | 5.3 |
| 4 | Sarathos | 5.2 | 4.7 | 4.7 |
| 5 | Kronos | 4.5 | 4.0 | 4.0 |
| 6 | Shaar | 3.4 | 3.4 | 3.4 |
| 7 | Valix | 3.4 | 3.4 | 3.4 |
| 8 | Orxon | 2.7 | 2.7 | 2.7 |
| 10 | Torval | 2.7 | 2.7 | 2.7 |
| 11 | Stygia | 2.3 | 2.3 | 2.3 |
| 13 | Maraxus | 2.3 | 2.3 | 2.3 |
| 14 | Ghost Station | 2.1 | 2.1 | 2.1 |
| 15 | DZ Interior | 2.0 | 2.0 | 2.0 |

The DreadZone Station bolt factor of 6.0 is inferred from the table's values. Challenge Mode also changes:
- **Weapons:** they level to V99 (T1) and Megas are sold.
- **Vendor:** alpha mods and all Omega mods are listed.
- **Unlocks:** wrench tiers 5–7 and the Dreadinator, DZ Ultra and Ultranator bot upgrades open.
- **Nanotech:** the cap rises (T7).

### T4 — Dreadzone challenges

**Planet records** (L01 0x3C0278, 0x38 bytes each). Fields: level, name, course, first and last challenge index, Dread Points required (+0x20), tier (+0x2C).

**Challenge records** (L01 0x3C0550, 0x60 bytes each). Fields:
- +0x14 side flag;
- +0x18 "not counted" flag;
- +0x1C Dread Points;
- +0x20 bolts;
- +0x24 medal type;
- +0x28 rank-up;
- +0x2C and +0x50 start grants (`L01_00585788.c`);
- +0x31 and +0x58 first-win grants (`L01_00585828.c`);
- +0x48 prerequisite.

The grant record format is in `L01_006C14F0.c`.

**Payouts** (`L01_00584568.c` → `00585828`):
- **Story bolts:** +0x20, halved for each earlier win. The 1st win pays full, the 2nd half, the 3rd a quarter, and the 4th win on pays nothing.
- **Challenge Mode bolts:** +0x20 × the level factor, rounded down to a multiple of 1,000, paid on **every** win.
- **Dread Points:** +0x1C, halved per earlier win the same way, with no Challenge Mode branch. Only side challenges carry Dread Points.
- **Records:** the win count (record +9) is incremented, and the best difficulty (+0xA) becomes max(best, difficulty+1). Per-challenge records are at 0x1F87F0: 12 bytes each, 0x304 bytes per level.
- Dread Points are held at 0x171B4C (save +0xC). Confirmed: the Ace Hardlight card compares it with 400,000 (L01 0x650BC4).

| Planet | Level | Challenges | Dread Points to open | Counted challenges |
|---|---|---|---|---|
| DreadZone Station | 1 | 1–45 | 0 | 24 |
| Catacrom Four | 2 | 46–52 | 0 | 7 |
| Sarathos | 4 | 53–59 | 5,000 | 6 |
| Kronos | 5 | 60–70 | 10,000 | 10 |
| Shaar | 6 | 71–77 | 25,000 | 7 |
| The Valix Belt | 7 | 78–84 | 75,000 | 6 |
| Orxon | 8 | 85–91 | 25,000 | 6 |
| Planet Torval | 10 | 92–96 | 75,000 | 5 |
| Stygia (Tempus) | 11 | 97–103 | 125,000 | 4 |
| Maraxus | 13 | 104–110 | 125,000 | 6 |
| Ghost Station | 14 | 111–114 | 250,000 | 4 |
| DreadZone Station Interior | 15 | 116–119 | 0 | 4 |

**Counted challenges.** The card and completion check (`L01 0x650000`) adds up the best difficulty over the counted challenges. It skips the first 9 slots of DreadZone Station and any row with the +0x18 flag set.
- That leaves **89 counted challenges**: 59 main and 30 side.
- The flagged rows are Boot Camp, Search and Destroy, Fire in the Sky, Raritanium Race, Land Stalking, Hovership Acrobatics, Hovership Carnage and Project Desert Swarm. Several of them are placeholders worth 111.
- The Slugga card needs that sum to be at least 445, which is 89 × 5. So **every counted challenge must be won on Exterminator**.

**Totals over the 89:**
- story first wins pay 711,500 bolts;
- each Challenge Mode win pays 2,384,000 bolts in all;
- first wins pay 354,000 Dread Points.

The 354,000 is below the card's 400,000. So Dread Points must also come from repeat wins or from another source; see §4.

**Medals and ranks.**
- **Medal types** 1–5 (record +0x24) sit on challenges 38, 49, 56, 66, 73, 81, 88, 95, 100 and 107. Text ids 12027–12031 read as Green, Blue, Red, Gold and Black; the mapping assumes the ids are in type order. **Superseded (Stage 2):** both walkthroughs give Green for 38-66, Blue for 73 and 88, Gold for 81 and 95, Black for 100 and 107, so the per-row colour labels below are wrong (stages.md §D).
- **Rank-ups** sit on challenges 16, 24, 39 and 40. They bring the four armours: Avenger at the Tower of Power, Crusader for two Exterminators, Vindicator for Eviscerator, and Liberator for Ace Hardlight.
- Rank is stored at save +0x12/+0x36 with a bitmask at +0x18. Medal counts are at save +0x21..+0x25.

**Per-challenge rows.**
- Order: the arrival grant (applied at challenge start) comes before the first-win grant.
- "CM:" entries apply only in Challenge Mode.
- "side\*" marks the not-counted rows.
- In the Medal / rank column, "rank N" is the rank-up on that challenge.
- Slots without a name, and slots 8, 28, 30–34, 36, 41–45, 67 and 115, are empty.

| # | Challenge | Type | Bolts | CM bolts per win | Dread Points | Medal / rank | On arrival | On first win |
|---|---|---|---|---|---|---|---|---|
| 1 | DreadZone Qualification | main | 0 | 0 |  |  | vendor: B6-Obliterator; bot vendor: Shield Link; Omega: Acid; CM: weapon flag Magma Cannon |  |
| 2 | DreadZone Qualification | main | 0 | 0 |  |  |  |  |
| 3 | DreadZone Qualification | main | 0 | 0 |  |  | vendor: Arbiter; bot vendor: Bogo; bot vendor: Go-Comet A; wrench cap 1; CM: weapon flag Hunter Mine Launcher; CM: wrench cap 5; CM: bot vendor Dreadinator |  |
| 4 | DreadZone Qualification | main | 0 | 0 |  |  | vendor: Mini-Turret Launcher; bot vendor: Range Warrior; bot vendor: Go-Comet X; wrench cap 2; CM: weapon flag Scorpion Flail |  |
| 5 | DreadZone Qualification | main | 0 | 0 |  |  | vendor: Harbinger; bot vendor: Beta Ravager; bot vendor: Go-Comet XR; wrench cap 3; Omega: Time Bomb; CM: wrench cap 6; CM: bot vendor DZ Ultra |  |
| 6 | DreadZone Qualification | main | 0 | 0 |  |  | bot vendor: Hyper-Tron; wrench cap 4; CM: wrench cap 7; CM: bot vendor Ultranator |  |
| 7 | DreadZone Qualification | main | 0 | 0 |  |  |  |  |
| 9 | Boot Camp | main | 1,000 | 6,000 |  |  |  |  |
| 10 | The Tower of Power | main | 6,000 | 36,000 |  |  |  |  |
| 11 | Grist for the Mill | side | 1,000 | 6,000 | 1,500 |  |  |  |
| 12 | The Big Sleep | side | 1,500 | 9,000 | 2,500 |  |  |  |
| 13 | Perfect Chrome Finish | side | 2,000 | 12,000 | 6,000 |  |  |  |
| 14 | Manic Speed Demon | main | 5,000 | 30,000 |  |  |  |  |
| 15 | Close and Personal | side | 5,000 | 30,000 | 10,000 |  |  |  |
| 16 | Climb the Tower of Power | main | 7,000 | 42,000 |  | rank 1 |  |  |
| 17 | Zombie Attack | side | 5,000 | 30,000 | 12,000 |  |  |  |
| 18 | Static Deathtrap | main | 6,000 | 36,000 |  |  |  |  |
| 19 | Marathon | main | 7,500 | 45,000 |  |  |  |  |
| 20 | Heavy Metal | side | 2,000 | 12,000 | 16,000 |  |  |  |
| 21 | Endzone | side | 5,000 | 30,000 | 10,000 |  |  |  |
| 22 | Murphy's Law | main | 8,000 | 48,000 |  |  |  |  |
| 23 | Higher Ground | side | 5,000 | 30,000 | 20,000 |  |  |  |
| 24 | Reactor Battle | main | 10,000 | 60,000 |  | rank 2 |  |  |
| 25 | The Corkscrew | side | 7,000 | 42,000 | 25,000 |  |  |  |
| 26 | Air Drop | main | 10,000 | 60,000 |  |  |  |  |
| 27 | Dynamite Baseball | side | 4,000 | 24,000 | 20,000 |  |  |  |
| 29 | Swarmer Surprise | main | 10,000 | 60,000 |  |  |  |  |
| 35 | Accelerator | main | 14,000 | 84,000 |  |  |  |  |
| 37 | Less is More | side | 12,000 | 72,000 | 50,000 |  |  |  |
| 38 | Advanced Qualifier | main | 1,500 | 9,000 |  | Red |  |  |
| 39 | Eviscerator Battle | main | 15,000 | 90,000 |  | rank 3 |  |  |
| 40 | Ace Hardlight Battle | main | 20,000 | 120,000 |  | rank 4 |  |  |
| 46 | Valley of Heroes | main | 1,000 | 5,000 |  |  | vendor: Holoshield Launcher; Omega: Napalm; CM: weapon flag Dual Vipers |  |
| 47 | On the Prowl | main | 1,500 | 7,000 |  |  |  |  |
| 48 | All Aboard the Landstalker | main | 2,000 | 10,000 |  |  |  |  |
| 49 | Rise Up | main | 2,500 | 13,000 |  | Red |  | given: Hacker Ray |
| 50 | Hoverbike Madness | side | 1,000 | 5,000 | 1,500 |  |  |  |
| 51 | Destruction Derby | side | 1,500 | 7,000 | 2,000 |  |  |  |
| 52 | Monuments of Death | side | 2,000 | 10,000 | 2,500 |  |  |  |
| 53 | Alien Soil | main | 1,500 | 7,000 |  |  | vendor: Hunter Mine Launcher; Omega: Shock; CM: weapon flag B6-Obliterator |  |
| 54 | Sarathos Sprint | main | 2,000 | 9,000 |  |  |  |  |
| 55 | Where the Leviathans Roam | main | 2,500 | 11,000 |  |  |  |  |
| 56 | King of the Leviathans | main | 3,000 | 14,000 |  | Red |  | given: Cable Launcher |
| 57 | Search and Destroy | side* | 1,000 | 4,000 | 2,000 |  |  |  |
| 58 | Check Me Out | side | 1,000 | 4,000 | 2,000 |  |  |  |
| 59 | Swamp Fever | side | 2,500 | 11,000 | 5,000 |  |  |  |
| 60 | Infiltrate the Cathedral | main | 1,500 | 6,000 |  |  | vendor: Fusion Rifle; Omega: Freeze; CM: weapon flag Holoshield Launcher |  |
| 61 | Introducing Shellshock | main | 2,000 | 8,000 |  |  |  |  |
| 62 | Enemies are Such a Grind | main | 2,500 | 10,000 |  |  |  |  |
| 63 | Infiltrate the Cathedral, Part 2 | main | 3,000 | 12,000 |  |  |  |  |
| 64 | Shellshock Returns! | main | 2,000 | 8,000 |  |  |  |  |
| 65 | Fight to the Cathedral | main | 3,500 | 14,000 |  |  |  |  |
| 66 | Showdown with Shellshock | main | 6,000 | 24,000 |  | Red |  | given: Charge Boots |
| 68 | Night Flight | side | 1,500 | 6,000 | 4,000 |  |  |  |
| 69 | Inverted Action | side | 2,500 | 10,000 | 6,000 |  |  |  |
| 70 | Dark City Arenas | side | 1,000 | 4,000 | 2,000 |  |  |  |
| 71 | Return to the Deathbowl | main | 6,000 | 20,000 |  |  | vendor: Scorpion Flail; Omega: Mini-Bomb; CM: weapon flag Fusion Rifle |  |
| 72 | Landstalker Stalkin' | main | 7,000 | 23,000 |  |  |  |  |
| 73 | As the Wrench Turns | main | 8,000 | 27,000 |  | Green |  |  |
| 74 | Assault on the Frozen Tundra | side | 7,000 | 23,000 | 18,000 |  |  |  |
| 75 | Shoot to Kill | side | 1,500 | 5,000 | 6,000 |  |  |  |
| 76 | Whack-A-Swarmer | side | 1,000 | 3,000 | 4,000 |  |  |  |
| 77 | Robots in a Barrel | side | 2,000 | 6,000 | 8,000 |  |  |  |
| 78 | Lost and Found | main | 7,000 | 23,000 |  |  | Omega: Brainwash; CM: weapon flag Mini-Turret Launcher |  |
| 79 | Space Ace | main | 8,000 | 27,000 |  |  |  |  |
| 80 | Power Up! | main | 9,000 | 30,000 |  |  |  |  |
| 81 | Let the Light Shine Through | main | 10,000 | 34,000 |  | Gold |  | given: Gravity Boots |
| 82 | Time Extension! | side | 3,000 | 10,000 | 12,000 |  |  |  |
| 83 | Your Land is my Land | side | 5,000 | 17,000 | 16,000 |  |  |  |
| 84 | Fire in the Sky | side* | 111 | 0 | 111 |  |  |  |
| 85 | Labyrinth of Death | main | 4,000 | 10,000 |  |  | Omega: Morph; CM: weapon flag Arbiter |  |
| 86 | Node Overload | main | 5,000 | 13,000 |  |  |  |  |
| 87 | Refinery Ambush | main | 6,000 | 16,000 |  |  |  |  |
| 88 | Chains of Villainy | main | 7,000 | 18,000 |  | Green |  |  |
| 89 | Swarming the Gauntlet | side | 2,000 | 5,000 | 6,000 |  |  |  |
| 90 | Scoring with the Blarg | side | 3,000 | 8,000 | 10,000 |  |  |  |
| 91 | Raritanium Race | side* | 111 | 0 | 111 |  |  |  |
| 92 | Hoverbike or Bust | main | 7,000 | 18,000 |  |  | CM: weapon flag Harbinger |  |
| 93 | Seek and Destroy | main | 8,000 | 21,000 |  |  |  |  |
| 94 | The Turn On | main | 9,000 | 24,000 |  |  |  |  |
| 95 | Blast of Fresh Air | main | 10,000 | 27,000 |  | Gold |  |  |
| 96 | Turret Trouble | side | 6,000 | 16,000 | 20,000 |  |  |  |
| 97 | Junking the Jammers | main | 9,000 | 20,000 |  |  |  |  |
| 98 | Energy Collector | main | 10,000 | 22,000 |  |  |  |  |
| 99 | Shields Up! | main | 11,000 | 25,000 |  |  |  |  |
| 100 | Shield Survival | main | 12,000 | 27,000 |  | Black |  |  |
| 101 | Land Stalking | side* | 8,000 | 18,000 | 32,000 |  |  |  |
| 102 | Hovership Acrobatics | side* | 111 | 0 | 111 |  |  |  |
| 103 | Hovership Carnage | side* | 111 | 0 | 111 |  |  |  |
| 104 | Jail Break | main | 8,000 | 18,000 |  |  |  |  |
| 105 | Total Control | main | 9,000 | 20,000 |  |  |  |  |
| 106 | Leave No Man Behind | main | 10,000 | 22,000 |  |  |  |  |
| 107 | Showdown in Delta Block | main | 12,000 | 27,000 |  | Black |  |  |
| 108 | Project Desert Swarm | side* | 6,000 | 13,000 | 16,000 |  |  |  |
| 109 | Speed Trap | side | 10,000 | 22,000 | 32,000 |  |  |  |
| 110 | Spider on a Wire | side | 8,000 | 18,000 | 24,000 |  |  |  |
| 111 | The Grinding Chase | main | 10,000 | 20,000 |  |  | wrench cap 3 |  |
| 112 | Running the Gauntlet | main | 12,000 | 25,000 |  |  |  |  |
| 113 | Prison Break | main | 14,000 | 29,000 |  |  |  |  |
| 114 | Escape | main | 16,000 | 33,000 |  |  |  |  |
| 116 | Destroy the East Generator | main | 20,000 | 40,000 |  |  |  |  |
| 117 | Destroy the West Generator | main | 30,000 | 60,000 |  |  |  |  |
| 118 | Destroy the Central Core | main | 50,000 | 100,000 |  |  |  |  |
| 119 | Defeat Gleeman Vox | main | 100,000 | 200,000 |  |  |  |  |

### T5 — Exterminator cards and cheats

**Cards.** The card checker (L01 0x650A60–0x650C40) sets bits in byte `D_0021DE20`.

| Bit | Card | Condition, from the code |
|---|---|---|
| 0x01 | Shellshock | every weapon (10 or more counted) and every Omega mod (8) owned |
| 0x02 | Reactor | every weapon at Mega (10) |
| 0x04 | Eviscerator | stored max health ≥ 101, the "Nanotech 100" card. By T7 this is likely Challenge Mode only |
| 0x08 | Ace Hardlight | Dread Points > 399,999 |
| 0x10 | Vox | every skill list complete (`0x64FF78`: 15 bits set in 0x171BA8 for each of levels 1, 2, 4–8, 10, 11, 13, 14, which is the 165) |
| 0x20 | Slugga | every counted challenge on Exterminator (sum ≥ 445, T4) |

The intake's "6 or 7 cards" is settled at **6**.

**Cheats.** Cheat names are text 12918–12929: Mirrored World, Exterminator Bot Heads, Super Bloom, Super Morphing Freeze Wrench, Mutated Landstalker, Kill Qwark!, Colorblind, Morph Mod on Vehicles, Ninja Mode, Deity Mode, Sepia Tone and Remove Helmet. One of them needs all the Exterminator cards (text 12943). Which one, and how the others unlock, is not decoded.

### T6 — Skill points (L01 0x3C3350, 0x30-byte rows, 175 rows)

**Row format:** {id, page, challenge, name, description, 0, 0, tier 1–5, w8, w9}. id // 30 = level − 1.

**The 165.** There are 15 rows on each of 11 levels, 165 in all. These are the lists the Vox card checks. Level 15 (DreadZone Station Interior) has 10 more rows. The Vox check skips them (they are not shown in the skill lists), so they are outside the 165.

**Tags.**
- "(ch N)" is the row's challenge field. On Shaar it points at Kronos indices (61, 65), so it may be an index local to the planet; it is unconfirmed.
- **[Ext]** marks a description that requires Exterminator. Exactly 3 of the 165 do, which matches the intake.

Conditions are kept private (`skill_points_us.json`) and get paraphrased per step when the route is written.

| Level | Rows | Names |
|---|---|---|
| 1 DreadZone Station | 15 | Skillful (ch 11); Fiver (ch 11); Get Some Balls; Ankle Biters; The Protector; Eagle Eye; Can't Touch This; Speedy (ch 14); Dead Again (ch 17); The Bomb; Five In One; Two In One; Reactionary (ch 24); Eviscerator Raider (ch 39); Ace In The Hole (ch 40) |
| 2 Catacrom Four | 15 | Piece Meal; Nap Time; Crank It Up (ch 47); The Perfect Mod; All Scattered; Lights Out; Tough As Nails **[Ext]**; I Dare Ya!; Cha Ching; Vandalism; Camera Shy; Chase the Goose (ch 50); Derby Death (ch 51); Unstoppable; Holey Warriors |
| 4 Sarathos | 15 | Shocking; Long Shot; Mystic Warrior; Mix and Match; Beat Em Up; The Big Bang; That'll Fix Em; No Fly Zone; Camera Shy; No Peas Allowed; Death From Above (ch 55); Denied; Don't Come Back; Time To Kill (ch 56); Gone In 30 Seconds (ch 57) |
| 5 Kronos | 15 | Cow Patties; Raining Shells (ch 61); Slip and Slide (ch 62); Punishment; Too Nimble; Big Changes; Can't Hit Me (ch 64); Jet Assist; Lucky Shot; Dizzy; Flying High (ch 69); Who Am I?; Don't Flail Me Now; Now It's Personal; Just Passing Through |
| 6 Shaar | 15 | Drunk For Joy; Catch Me If You Can; Hot Stuff; That's Gotta Hurt (ch 61); The Smashing Machine; Boom Stick; All Balls; The Run Away; Far Far Away; Tea Cups; Shocking; Look Out Below (ch 65); Blow Ships Up; Locked and Loaded; Lights Out |
| 7 Valix Belt | 15 | The Disease; Medieval Power; Touchy Feely; Invulnerable; Fuselage; Schooled; Healthy; Mix And Match; Turret Syndrome; Chill Out; A Baker's Dozen; Ring My Bell; The Big Bang; In A Row (ch 81); Bombs Away |
| 8 Orxon | 15 | Hard To Hit; The Frying Pan (ch 85); Running in Circles; The Electrical Socket; Snooker; Counter Sniper; Batter Up; Toughen Up; Iron Skin; Light Them Up; Light Speed (ch 88); Special Delivery (ch 91); Half And Half; Chilly Proposition; Don't Be A Wimp **[Ext]** |
| 10 Torval | 15 | Frenzied; Bits And Pieces; Hard Luck **[Ext]**; Hard To Hit; Unfair Game; Mined Out; No Help; Dead On; Not A Scratch; In The Open; Muniez; Stripped; I'm Melting; Far Away From It All; Quick Fix |
| 11 Stygia | 15 | Skilled Warrior; Clean Sweep; Shocking Conclusions; All Mixed up; Electrical Storm; Well Protected; Low Blow; Don't Come Back; Drop Dead; Strange Changes; Payback; Super Hero; Ravaged; Bash 'Em; Hot Seat |
| 13 Maraxus | 15 | Kill 'Em All; Frenzy; Watch Your Step; True Shot; AA Assault; Speed Bumps (ch 105); Rapid-Fire; Modified; Chill Out; Heatwave; Heavy Metal; Dead Last; Pocket Rocket; Fatal Frenzy; Time Will Tell (ch 108) |
| 14 Ghost Station | 15 | Mine Forever; Meltdown; Friendly Fire; No Landing; Death Is Near; Double Trouble; Warming Up; Sharpshooter; The Great Escape; Too Hot to Handle; Fodder Follies; No Medic Here; Skill Kill; Show me the Money; Put Em On Ice |
| 15 DZ Interior (outside the 165) | 10 | No Disassemble; Ballrooom Dancing; Onslaught; Trooper Trouble; Stuck on You; Unstoppable; All Powerful; Fix The Problem; Defeat The Problem; Master The Problem |

Tier counts over all 175 rows: 47 / 48 / 34 / 20 / 26 for tiers 1–5. The tier's in-game meaning is not traced.

### T7 — Nanotech (max health from hero XP)

The routine (L01 0x68F108, called from 0x68F42C) walks a step table and stores the result as max health at 0x171B50 (L01 0x68F4C0). Hero XP is at 0x171B48. Each step costs XP and adds 1 max health:

| Steps | XP cost per step | Notes |
|---|---|---|
| 1–40 | 200, 200, 200, 250 … 2,910 | Table at L01 0x3B6458: groups of three, rising about 25% per group |
| 41–90 | 3,000 + 40·(n−40) | – |
| 91–990 | 5,000 + 100·(n−90) | **Challenge Mode only.** The loop runs 990 steps in CM and 90 otherwise (0x68F130–0x68F140) |

- **Story cap:** max health about **100**, at 240,256 total XP.
- **Challenge Mode cap:** about **1,000** (the intake's "999"), at 45,195,256 total XP.
- The exact start and end values are off by one in my trace: the loop gives 99 and 999, with a base near 10. The save's default value has not been checked.
- Total XP to reach 50: 41,256. To reach 200: 1,235,256. To reach 500: 10,220,256.
- The routine shows the level-up message (text 12174) only when gp 0x21E8D6 ≥ 11. That variable is not identified.

### T8 — Bolt multiplier

The game has a "Bolt Multiplier" text (1166). No multiplier variable or kill-streak code was found in this pass. The only bolt scaling decoded is the Challenge Mode challenge-prize factor in T3 and T4. The Jackpot alpha mod (3,000,000) is the other likely bolt booster; what it does is not traced.

## 4. Not decoded, and why

Each gap below becomes a to-confirm item or a later pass.

1. **What sets the Exterminator flag.** Only the menu flag was found (T3). Sources say it follows a story clear.
2. **Difficulty fields +0x0C and +0x14.** No clear reader. The meanings of +0x10, +0x18, +0x1C and +0x20 are probable, not proven.
3. **Counter `D_0021EBE4`.** It scales enemy health on easier settings only. It does not matter for Hero or Exterminator.
4. **Dread Points from sources other than side-challenge first wins.** 354,000 is short of the card's 400,000.
   - Repeat wins pay half, then a quarter, then nothing.
   - Kill or skill-point Dread Points may exist. The writers to 0x171B4C were not enumerated.
5. **Medal colour mapping.** Assumed to follow text ids 12027–31 in order.
6. **Unlock array `0x20FF20` and the 0x3C5B00 "Mode" table.** Their purpose is unknown.
7. **Armour.** Stats and damage reduction are not decoded; only the four names and how each is won.
8. **Skins (paintjobs and heads).** Prices and unlocks are not decoded. The intake says all of them need a Challenge Mode run on Exterminator, and one may be co-op only.
9. **Cheats.** How each unlocks is not decoded (T5).
10. **Vehicles.** Landstalker, Hoverbike, Puma and Hovership stats and upgrades are not decoded. They appear only as challenge content.
11. **Weapon damage semantics** (per shot or per projectile) and the max-ammo second field (T1).
12. **Bolt multiplier and the Jackpot mod effect** (T8).
13. **Nanotech off-by-one and the base value** (T7).
14. **Skill-point challenge field on Shaar rows** and the tier meaning (T6).
15. **The 10 level-15 skill rows.** Whether they appear anywhere, or count toward a reward, is not traced.
