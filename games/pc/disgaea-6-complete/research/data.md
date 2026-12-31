# Game data — Disgaea 6 Complete (PC)

2026-12-30. The installed game's data is **readable**: plain archives, no encryption. Read-only; nothing in the install was changed.

## Files

Steam app 1749750, build 9145810. SHA-1 (first 16).

| File | SHA-1 | Contents |
|---|---|---|
| `Disgaea6.exe` | cb5f71c0620414cd | Not decoded |
| `data/data.dat` | not hashed | FAFULLFS archive, 493 files: 100+ database tables, all maps |
| `data/script.dat` | 8c5eb8c6eef17fea | DSARC FL archive, 523 compiled Lua 5.3 scripts (extracted, not decompiled) |
| `data/msg.dat`, `model.dat`, `voice.dat`, `bgm.dat`, `se.dat` | not hashed | Not extracted |

## Tools (`source-notes/tools/`, private)

- `unpack.cjs`: lists or extracts both archive types.
- `table.cjs`: reads any database table (count, then length-prefixed records of integers and strings in six languages).
- `dump-en.cjs`: English-only JSON lines per table, in `source-notes/gamedata/en/`.
- `units.cjs`: units placed on a map. `stages.cjs`: writes `stages.md`.

## Validation

| Check | Result |
|---|---|
| Every table ends exactly at its last byte, every record parses | Pass, 0 bad records |
| Trophy table against the published count of 46 [search summary only] | 46 |
| Every battle stage in the stage table has a map file | 114 of 114 |
| Map column 17 is the enemy level | Pass. Matches the per-stage levels in the Neoseeker walkthrough [A01] for nearly every story stage. Known difference: Accursed Acreage (written 843, data 1 and 500), probably set by script |

**Limits.** String detection is structural, so an integer next to a string can be misread. Nine tables still show a known misread pattern in some records: act, charazukan, dlc_shop, gamesetting, group, history, model, randomname, talk. Check the raw bytes before using those. Column meanings are inferred unless listed below.

## Settled from the data

- **D6-01** Level caps defined: 99, 250, 350, 450, 555, 1000, 1500, 2000, 2500, 4000, 5000, 6500, 7500, 8500, 9999 (`gamedefine` 274–288). There are 15 caps and 15 episodes; that each episode raises one is an inference.
- **D6-02** Karma unlocks Lv 9,999,999 (20,000 Karma) and Lv 99,999,999 (20,000,000 Karma) (`karma` 15–16).
- **D6-03** Enemy level caps: 9,999 Normal; 9,999,999 Carnage; 99,999,999 Rakshasa (`gamedefine` 289–291).
- **D6-04** Item level caps: 500 / 2,500 / 9,999 for the three tiers (`gamedefine` 303–305).
- **D6-05** Aptitude caps: 255 at first; Karma raises it to 500, 2,000 and 4,000 (`gamedefine` 216–218, `karma` 20–22).
- **D6-06** Endings: 7 (`ending`). Four come from losing a postlude battle.
- **D6-07** D-Merits: 104, with their rewards (`vices`).
- **D6-08** Dark Assembly bills: 74, with costs and unlock flags (`wish`).
- **D6-09** Quests: 440, of which 17 unlock a class (`quest`). Conditions are in classes.md. The rarity names there are inferred from the order of the rarity labels, not decoded.
- **D6-10** Hospital prizes: 35; the most expensive needs 120 of the first counter, 900,000,000 of the second and 450,000,000 of the third (`hospital`; counters presumed to be visits, HP healed, SP healed).

- **D6-11** Tier scaling: Carnage level = base x 500, Rakshasa = base x 10,000, capped by D6-03. Derived, not decoded. Fits every written level tested: 1-5 49,500, 3-5 175,000, 14-5 2,200,000, Carnage I 300,000, Carnage V 5,000,000 [B02, B08]; Rakshasa I 12.5M and Martial Final 20M [B02, B09].
- **D6-12** Enemy Strength: about +21% level per star. Derived from the stars B08 needs to max 14-5 (7) and 9-5 (17). B09 says about 24%, which would max them sooner. Unsettled.
- **D6-13** Evility points: 5 at Lv 1 rising to 12 at Lv 9,999, plus 10 from class-mastery D-Merits: 22 (`evility_capacity`, `vices` 62-71). B08 also says 22.
- **D6-14** "Edge of Reincarnation" is the Super Overlord Baal fight, in three tiers (`stage` 4305-4307, `wish` 72-74).
- **D6-15** Bonus Master: the achievement text itself says 50 One Time Bonuses in the **first playthrough** (`trophy` 38).
- **D6-16** Combo Sampler: the achievement text says perform 20 combos (`trophy` 37), not one 20-hit combo.

## Not decoded yet

- Enemy Strength formula (constants in `gamedefine` 292-300).
- What a new cycle keeps (the executable does it, `GameLapSaveData`). One FAQ says characters and items stay [E13].
- Item World Research counters, act (special skill) table.

## Completion pass, 2026-12-30

- **D6-17** `quest`: 440 quests, 359 once and 81 repeating. 49 repeating deliveries close when a story episode ends; no one-time quest closes.
- **D6-18** `item`: 515 normal, 413 Carnage (+10,000) and 413 Rakshasa (+20,000) items. Column 41: 1 random, 2 no lottery, 3 rank 40, 4 and 5 single source, 6 DLC.
- **D6-19** Map unit column 39: 0 always, 1 first visit only, 2 replays only. Column 40: wave. Exact triggers come from the stage scripts (`stages.cjs` RULE).
- **D6-20** `stage`, fourth column from the end: tier (0 Normal, 1 Carnage, 2 Rakshasa). Enemy gear follows the tier (G-12, G-13).
- **D6-21** `evility` columns 8 to 10: sold to everyone, shop grade opened by a level D-Merit, Super Reincarnation pool. The pool reading fits every name checked but isn't labelled in the data.
- **D6-22** One Time Bonuses on Carnage I to V and Rakshasa I to V each give one Evility scroll.
- **D6-23** Baal: forms 1 to 3 end when Baal falls. In the last Rakshasa form the elites must fall too (F02, F08, F10). Grand Sword covers 5 by 4 panels in front of him.
- **D6-24** Stat caps (`gamedefine`): PARAM_VALUE_MAX 999,999,999,999; PARAM_VALUE_MAX_2 99,999,999,999,999; HP and SP 10^20 - 1, then 10^22 - 1; one item stat 999,999,999,999 (players confirm it still holds after Rakshasa Baal, J08, J09; the 9,999,999,999,999 limit is probably the value after mastery); Extract bonus 500,000,000,000 per stat. Stat Limit Break (`karma` 17) says it adds one digit; F02 shows about 24 trillion, which needs two.

## Stage facts and skill stats (2026-12-31)
- `tools/facts.cjs` decodes every map file into `facts/<phase>.md` and `facts/index.json`: line-ups on first visit and replay (map column 39), waves (40), weapons (5), levels (17), Geo Symbols (10 effect, 41 colour), chests and One Time Bonus rewards. `gen-db.cjs` reads the index for the stage database.
- One Time Bonus rewards: stage columns 12 (Evility scroll) and 13 (spell scroll). 21 of them are spells.
- Skill stat: `act` column 23. Plain spells hold 4 (INT). All weapon and character Specials hold 20480, Full Strike included: they follow the equipped weapon (inference from Specials with a known stat; explains why players report HIT, ATK and INT for Full Strike).
- Unit limit: gamedefine CHARA_POSSESSION_MAX = 128.
- `string` 541 to 576: creation and reincarnation share one set of menu texts, with an element page (Fire, Wind, Ice).
- `itemstrengthen` row 3: "Transfer Unique Innocent" exists as a menu entry. Whether it works is open (to-confirm.md).
