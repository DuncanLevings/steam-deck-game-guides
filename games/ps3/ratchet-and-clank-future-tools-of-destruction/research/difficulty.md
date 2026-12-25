# Difficulty — Ratchet & Clank Future: Tools of Destruction (PS3)

Updated 2026-12-24 (Stage 2). Tags as in `stages.md`.

## What "max difficulty" means here

**There is no difficulty select.** No difficulty strings exist in the text bank (D§9) and W12 L13 confirms none. Per the intake rule, max = **a full story run, then one full Challenge Mode run** (the CM run is also where the top weapon levels, Trillium and the Golden Groovitron are). All targets are calibrated for CM enemies on the final pass.

## Hidden dynamic difficulty (`difficulty.csv`, D§9; W12)

- A hidden rating from 0 to 10 starts at 5. Each level is split into segments with a designer target time (`ExpectedTime`); the game compares your active play time against the running targets. Ahead → rating rises toward 10; behind → toward 0. Being stuck in a segment past its `TrapDoorStartTime` lowers it further, by up to `TrapDoorLimit` = 3, at `TrapDoorRate` (W12 L13; csv rows).
- Globals: `StartDeviation` 1,800 s, `EndDeviation` 7,200 s (the lead or lag needed for a full swing: about 30 min early in the game, 2 h late), `DeathTimeFactor` 1 (a death adds the time lost since the checkpoint), `InputTime` 10 s and `FireTime` 300 s (idle detection).
- Effect at the extremes (globals `HeroDamageBase` 0.5, `EnemyDamageBase` 2, `HealthCrateBase` 0.5, `AmmoCrateBase` 2; W12 table):

| | Rating 0 (slow) | 5 (start) | 10 (fast) |
|---|---|---|---|
| Ratchet's weapon damage | ×2 | ×1 | ×0.5 |
| Damage Ratchet takes | ×0.5 | ×1 | ×2 |
| Health per nanotech crate | ×2 | ×1 | ×0.5 |
| Ammo per ammo crate | ×0.5 | ×1 | ×2 |

- The tracked segments' targets add up to about 8.3 h over the story (Fastoon return 79 min, Reepor 47, Viceron 46, Sargasso 44; space levels untracked). Because the guide is followed quickly, a guided run will tend to sit **above 5** (harder): that is the max-difficulty direction, and nothing in the route tries to lower it.
- In CM the rating is fixed for the whole run (W12 L28). The fixed value is not in the CSVs (EBOOT); `to-confirm.md` T-DIFF.

## Challenge Mode changes

| Change | Value | Evidence |
|---|---|---|
| Enemy HP and damage | own CM column per level. Examples: Cragmite Young HP 164 → 1,304 on Reepor; Antara Swarmer damage 1 (Kerwan) → 34 (Fastoon return) → 506 (CM Fastoon return) | D§7 (`bot.csv`) |
| Level pools | XP 3-9×, bolts 20-58× (about 30-45× on most levels), Raritanium 19-58× and 154× (Reepor) / 177× (Fastoon return) the story values | D§7; `stages.md` §B |
| Bolt multiplier | grows with kills without being hit, resets when hit, up to ×20; also multiplies Raritanium; off in Clank and Aphelion sections. The step rule for this game is in the EBOOT: S002 says each step needs more kills, resets on any hit but not on falls (S002, S004), consumer robots don't count; exact counts undocumented (T-MULT; W04's 2√kills table is Going Commando's) | W04 L104; D§9; S002 L4941-4954; S004 L1504-1514 |
| Prizes | Leviathan Souls ×100 (scripts); arena prizes ×100 (W04, S002); neither multiplied by the bolt multiplier (S002) | Lua as in `stages.md` §E; W04 L103; S002 L4957-4969 |
| Shop | Omega weapons (level 6-10), Trillium Armor 10,000,000, Golden Groovitron 2,000,000 Raritanium | D§4, D§6; W04 L103; Lua cobalia/tradeport.lua |
| Decryptor puzzles | harder layouts (separate CM branch in every Decryptor script) | Lua sargasso/decryptor.lua etc.; W04 L105 |

## How it shifts the route

- **Story:** buy each armour on arrival; keep Plasma Beasts, Nano-Swarmers and the Fusion Grenade levelled (every source's crowd answer: S001 L2433, L3135, L3501); bosses with time limits (Return of Crushto 1:00, Zorthan's Revenge 2:00, Iron Crotch Caruso 2:30) want the strongest weapons levelled. The story cannot fund all Raritanium trees (`systems.md`), so the story buys ammo, damage and drop-rate nodes first.
- **CM:** enemies take many more hits, so Omega upgrades are bought in order of use, and the multiplier rewards ranged crowd weapons and not getting hit. Trillium is the first big CM purchase. Hero level and armour carry the run.
- **Bosses:** no source gives fixed damage numbers per boss; strategies come from S001 and W06 with readiness handled by step fallbacks (hard rule 4).
