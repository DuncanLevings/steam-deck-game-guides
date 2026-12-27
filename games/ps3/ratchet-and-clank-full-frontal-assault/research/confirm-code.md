# Full Frontal Assault: executable and update reads

Decoded 2026-12-26 from owner-supplied, git-ignored inputs in `research/source-notes/data/`:

- `update/patch_01.psarc` (01.04) and `update/patch_02.psarc` (01.05), extracted to `update/x01/` and `update/x02/`.
- `eboot/0105/EBOOT.elf`: decrypted 01.05 executable. It is a PPC64 big-endian ELF, 16,451,016 bytes, SHA-256 `6e2d4f257219cc038210a990af16576d6bd77d686dda266f94cd52803e347f24`.

Layout of the executable:

| Region | Address |
|---|---|
| text | 0x10280–0xc34c38 |
| strings | from 0xc3adc0 |
| .opd | 0xe3f930–0xe66f98 |
| TOC | 0xe6ef98 |
| bss | 0xf67300 |
| config root | 0xf72450 |

Lua bindings are registered by `bl 0x806e60(L, name, opd)`; all 1,865 are listed in `an/bindings.tsv`. Config fields are registered by `bl 0x807f78`. Addresses below are ELF virtual addresses. Lua lines are from the update `.lc` line info (`tools/ffa_luadis.cjs`) or from the disc `.lua`. Only names and numbers are recorded here, never game text. PvP-only facts are skipped (the owner excluded online play).

Tools in `research/source-notes/tools/`:

| Tool | What it does |
|---|---|
| `ffa_tablediff.cjs` | Semantic CSV diff |
| `ffa_luadis.cjs` | Lua 5.1 `.lc` disassembler |
| `ffa_lcdiff.cjs` | Disc vs update `.lc` comparison |
| `ffa_luatables.cjs` | Evaluates wave tables from `.lc` |
| `ffa_bindings.cjs` | Lists Lua bindings in the executable |
| `eboot/*` | Disassembly helpers adapted from the A Crack in Time pack |

## Summary

| # | Item | Result | Confidence |
|---|---|---|---|
| 1 | Medals | 13 in total: 4 levels × 3 (Complete, Target Time, All Generators) + Zurgo Complete only | High |
| 2 | Rank thresholds | Recruit 0, Cadet 1, Officer 3, Hero 5, Legend 9, Master 13 medals | High |
| 3 | Target Time | The level's bronze Speed Run time: Markazia 21:00, Ebaro 28:00, Proteus 41:00, Snow Storm 36:00; Zurgo none | High |
| 4 | Rank perks (campaign) | Skins and rank-gated weapon nodes only; the "% health / ammo / elite squad" perks are PvP upgrade-station items | Medium-high |
| 5 | Plasma Versa-Barrier skill points | Not in the code: there are 140 skill points and none for the Plasma barrier, so the two text-only names can't be earned | High |
| 6 | Difficulty | Stored value 0 = Normal, 1 = Hard (2 is accepted in some branches). Lobby offers Normal and Hard only. Several readers found; effects only partly identified | Medium |
| 7 | Weapon level cap | 5 (four level-ups past V1) in the campaign; XP thresholds from `weapon.csv` (01.05 values below) | High |
| 8 | Weapon XP per kill | XP added per kill, halved when a second award flag is set (co-op/assist branch). The base amount was not traced to a CSV field | Low (partial) |
| 9 | `unlock_end_game_skillpoints` (new in 01.04) | Awards skill point 95, Galactic Hero ("Complete the campaign") | High |
| 10 | Zurgo HP | Script sets 3,500/3,500 in 01.05 as on disc, so 3,500 applies; the CSV 7,000 is overridden | Medium-high |
| 11 | Hacker bonus, Rack 'em and Hack 'em counter | Not settled | Open |
| 12 | Dance trophy, elite variants | Not settled | Open |
| 13 | Variety is the Spice of Life / Ready for Armageddon weapon sets | Not settled | Open |
| 14 | Gold-bolt and skin unlock costs, Unlockables requirements | Not settled | Open |
| 15 | Turret upgrade and repair costs | Not settled | Open |

## 1. Medal count

- The counter at 0x31f53c / 0x31f5a0 reads the word at hero-save + 2080, which holds one nibble per level slot (level − 1) for LEVEL 1..7. For slots 0–5 it counts bits 0–2; for slot 6 (Zurgo) it counts bit 0 only.
- Bit 1 = Complete, set at 0x31f02c → 0x31ef1c from level completion at 0x204e60.
- Bit 2 = Target Time, set at 0x205010; the binding `set_medal_beat_time` 0x2a9bd4 → 0x221664 also sets it, but no script calls it.
- Bit 4 = All Generators, set by `set_medal_all_gens_alive` 0x2a9bf8 → 0x2216fc.
- LEVEL enum: 1 Markazia (ACID_REFINERY_PRE), 2 Ebaro round one (JUNGLE_RUINS_PRE), 3 Proteus (PLASMA_HARVESTER_PRE), 4 ACID_REFINERY_POST (unused), 5 Snow Storm (JUNGLE_RUINS_POST), 6 PLASMA_HARVESTER_POST (unused), 7 Zurgo (JUNGLE_BOSS).
- Result: 4 × 3 + 1 = 13. The front end agrees: the `Frontend.swf` AS2 constants include MEDALS_MAX 13 and PERKS_MAX 7.

## 2. Rank thresholds

- The rank threshold table at 0xc6f768 holds the words {0, 1, 3, 5, 9, 13}. The rank is the highest index whose threshold is at or below the medal count.
- `get_hero_rank` 0x2a9904 → 0x117270 reads it as `(lhz +2 >> 13) & 7` from the hero entry in table 0xfd3b10.
- `get_team_rank` 0x2a9898 → 0x22120c returns the highest rank among the heroes on the team, so in co-op the team uses its best player's rank.

## 3. Target Time

- Level completion (0x204e60) compares the level timer (0x56bb1c, float at 0xe75f84; Lua can pause it with `set_level_timer_paused` 0x2a9c64) with `target(level)` at 0x56bc98. If time ≤ target, it sets the Target Time bit (0x205010).
- 0x56bc98 returns `XAmount` from the skill-point config record. The record address is CFG 0xf72450 + 0x10eb8 + id × 24 + 4. The record layout is Value +0, XAmount +4, NameTag +8, DescTag +12, CatTag +16.
- The ids it uses are 81, 84, 87 and 90: SKILLPOINT_*_BRONZE for Markazia, Ebaro, Proteus and Snow Storm.
- Level 7 returns the constant at 0xa1310, which is 0. Zurgo has no Target Time medal (consistent with §1).
- Values (`skillpoint.csv`, unchanged by both updates):

| Level | Target Time |
|---|---|
| Markazia | 1,260 s (21:00) |
| Ebaro | 1,680 s (28:00) |
| Proteus | 2,460 s (41:00) |
| Snow Storm | 2,160 s (36:00) |

- In practice the bronze Speed Run skill point and the Target Time medal come together.

## 4. Rank perks

- The upgrade texts "% additional health for heroes", "ammo capacity", "elite squad", "Warmonger Turrets available" and "inside lane barrier" are PvP upgrade-station purchases. The station text describes buying upgrades for Base, Hero and Squads.
- 01.04 changed the PvP hero-health text from 20% to 50%. This is PvP and out of scope.
- Campaign rank rewards found:
  - skins whose unlock text names the ranks Cadet to Master
  - Lua weapon nodes gated by rank (data.md §8)
- PERKS_MAX 7 is a front-end constant. No campaign perk list beyond skins was found in a reasonable budget.

## 5. Plasma Versa-Barrier skill points

- The executable's SKILLPOINT name list starts at 0xc3c334. It has 140 entries (Q_FORCE = 0 … PLATINUM_FINISH = 139), then COUNT and INVALID. The float table at 0x23abfc is NONE −1, Q_FORCE 0, BASE_DEFENDER 1.
- The defence "consumer / hoarder" entries cover the barrier types LIGHT, HEAVY and SHOCK only. There is no Plasma Versa-Barrier entry.
- The two text-only names (data.md §5, tags 111 and 123) have no id, so no code can award them. The real total is 140. Exclude the two with that reason.

## 6. Difficulty

- `get_difficulty` 0x28ba30 → 0x205108 reads save + 16688 (the save comes from `bl 0x31c2e8`; 16688 = 0x40fc + 52). The menu setter is at 0x5abb90.
- Lua constants: DIFF.NORMAL = 0, DIFF.HARD = 1 (registered around 0x2404b4–0x2404f4).
- `Frontend.swf` has `g_DifficultyOptions = [LOBBY_DIFF_NORMAL, LOBBY_DIFF_HARD]`. A Casual label exists in the text bank, but no menu value for it was found. Settings DF01–DF03 in `difficulty.md` should be checked against this: the 01.05 lobby builds a two-entry list.
- Readers of the difficulty value:

| Address | What it does | Meaning |
|---|---|---|
| 0x10e584, 0x1173b0, 0x11975c, 0x120290, 0x121bec | Pick the float at CFG + 0 when the value is 0, else CFG + 4. At 0x1173ec the result feeds `rank × value + 5.0` (5.0 at 0x1172b4) | Not confirmed. The `HeroConfig` order NormalHealth / ChallengeHealth (30 / 20) fits, but the CFG offset of HeroConfig was not proven |
| 0x11317c | Stores 4 on Normal and 3 on Hard at hero + 1892 | Unidentified (see note) |
| 0x33dff8 (called at spawn, 0x51e164) | Entity float +336 = +316 on Normal, +320 on Hard; then × 0.5 when `0x109ed4` (player count) > 1 outside the 0xfb894c mode flag | An entity value scaled by difficulty and halved with 2+ players; unidentified |
| 0x33e1c0 | Same +316 / +320 choice, rounded to a short | Unidentified |
| 0x7ee14 | `value × (ratio − 0.02)` on Hard vs `(ratio − 0.05)` on Normal (constants at 0x7eb50 / 0x7eb54) | Unidentified |
| 0x32d718, 0x335e6c | Pass the flag "difficulty == 1" under the name `hard_mode` (0xc6fc7c) | Hard flag exposed to a script or UI |
| 0x31f02c | Sets a per-level byte bit when difficulty > 0 | Level completed on Hard |
| 0x2c3044 | Rating byte | No effect: `difficulty.csv` is flat |

- Note on 0x11317c: data.md and `difficulty.md` give the generator top-up as Normal 3 and Hard 0. The executable's 4 / 3 pair does not match that, so the meaning stays open.
- Not settled: enemy damage and health scaling by difficulty. The readers above show that Hard changes some per-entity and per-hero values, but the fields were not identified within budget.

## 7. Weapon level cap and XP

- The level-up check is at 0x4d29f8 (direct XP set) and 0x4d2b20 (XP add):
  - The new level is the number of thresholds at weapon-entry + 328 + 4i that the XP has passed.
  - The loop bound i < 0x4cfdb4() is 4, or 1 when the 0xfb894c mode flag is set. That flag is set for the competitive modes at 0x32d5f0 onward.
- So campaign weapons reach V5: four level-ups past V1. The V5 columns are live.
- `set_weapon_xp` 0x2ac3a8 → 0x221d2c sets the XP of every hero's weapon slots 5–15 to the threshold for a level (entry + 324 + level × 4).
- 01.05 XP thresholds (V1/V2/V3/V4/V5, from `weapon.csv`, latest wins):

| Weapon (record) | XP |
|---|---|
| Warmonger (ROCKET_LAUNCHER) | 0/4,050/14,178/25,000/40,000 |
| Combuster | 0/594/3,000/9,000/15,000 |
| TIMEFIELD, RYNO, CRITTER_STRIKE (records not mapped to names in this pass) | 0/600/2,500/4,200/9,700 |
| Doppelbanger (DECOY) | 0/540/3,645/7,290/15,000 |
| Cryoshot (ICE_BEAM) | 0/900/3,600/10,800/20,000 |
| Thundersmack (THUNDERSTRIKE) | 0/946/2,835/6,751/8,730 |
| Mr. Zurkon | 0/540/2,700/5,400/9,700 |
| Plasmabomb (GRENADE_LAUNCHER) | 0/1,800/5,400/12,600/20,000 |
| Pyro Blaster (FLAMETHROWER) | 0/324/945/2,160/4,960 |
| Groovitron | 0/200/1,000/1,800/2,600 |
| PREDATOR (not mapped) | 0/1,008/3,006/6,948/9,700 |
| Buzz Blades | 0/1,620/5,063/12,150/16,000 |
| Sonic Eruptor (SUBWOOFER) | 0/3,375/10,125/20,250/30,250 |

- On disc, the Warmonger (19,400), Pyro Blaster (16,975) and Sonic Eruptor (9,000) had V5 values at or below their V4 values. The patch fixed this.
- Record names follow `weapon.csv`. Map them to in-game names through the NameTag (data.md §6).
- XP per kill: the kill handler 0x4dc230 (vtable entry 0xe57558) calls the XP add (0x4dc578, 0x4dc648). It multiplies the award by 0.5 (constant 0x1e8894) when a two-flag count passes 1 (0x4dc4a4). The base amount comes from an entity value, not traced to a CSV column. Not settled.

## 8. Skill point awards added by the updates

- 01.04 adds the binding `unlock_end_game_skillpoints` (0x293744 → 0x20b7a0 → 0x2c9da4). Zurgo's end sequence calls it before `do_most_wanted()` (x02 boss `zone_whitebox_gameplay`, lines 1046–1054).
- 0x2c9da4 checks skill point id 95 (`li r3,95` at 0x2c9dd4) and unlocks it in the save (0x2c9eb4–0x2c9ef4). Id 95 = SKILLPOINT_GALACTIC_HERO, "Complete the campaign" (`skillpoint.csv` line 97).
- So 01.04 and later award Galactic Hero at the end of the Zurgo fight. On disc no script awarded it.
- `unlock_skillpoint` 0x293600 → 0x20b708 → 0x2c63c4.
- Other script calls are unchanged (data.md §5):
  - `set_skillpoint_active`: Crate Hater 218/210, 264, 178
  - Proteus targets by rank
  - The duplicate Q-Force unlock in Proteus `phoenix_ph1` was removed; one call remains (x02 lines 963–966).

## 9. Zurgo HP

- 01.05 boss `zone_whitebox_gameplay` line 81 still calls `enemy_set_health(qwark_boss, 3500, 3500)` (disc `.lua` line 71). `enemy.csv` keeps 7,000.
- The script call sets current and maximum health after spawn, so 3,500 is the fight value. Confidence is medium-high: the native body of `enemy_set_health` was not read.
- 01.04 changed Zurgo's fire-bomb damage in `enemy.csv` from 5 to 12.

## 10. Not settled in this budget

| Item | What was tried | What remains |
|---|---|---|
| Hacker-puzzle bonus and Rack 'em and Hack 'em / Expert Hacker counting | Searched skill point ids 7 (EXPERT_HACKER) and the bindings list | The hacker minigame class was not found by string |
| Dance trophy elite counting | Not traced | The DANCE_INSTRUCTOR (id 8) award site |
| Variety is the Spice of Life / Ready for Armageddon | `unlock_trophy` 0x28c4e8 is the only Lua path | Native trophy calls not mapped to weapon lists |
| Gold-bolt and skin costs, Unlockables requirements | `hero_give_gold_bolt` 0x2ad680 and `num_gold_bolts_collected` 0x2aedfc located | Unlock tables not found |
| Turret upgrade and repair costs | Not traced | — |
| Hero health by difficulty | Readers found (§6) | HeroConfig's CFG offset unproven |

Leads for a later pass: trace `set_skillpoint_active` and `unlock_skillpoint` callers in native code for skill points 7 and 8, and the native callers of the trophy unlock under 0x28c4e8.
