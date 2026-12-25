# Route plan (Stage 3)

Approved by the owner, 2026-12-24. Phase stubs are in `../phases/`; every coverage item is placed in `skeleton-coverage.md`. The stubs come from `source-notes/tools/skeleton.cjs`, which refuses to overwrite a written phase.

## Structure

- One set of chapter phases, played twice: Normal, then Hard (`repeat: [normal, hard]`). Maps, waves, items and shops are nearly the same, so a chapter is written once with Hard differences marked.
- **Hard only:** `01-hard-run-start`. **Normal only:** `28-ch3-13-ike`, an extra win on a copied save.
- Estimates: one per phase, shared by both runs. The phases add up to 51h40m on Normal and 50h30m on Hard. `rates.md` budgets 45 and 60 hours, so expect Hard to run over its phase times.
- No phase is over 90 minutes. The long maps (1-6, 3-11, 3-Endgame, Part 4) sit at the cap.

## Saves

| Slot | Use |
|---|---|
| 1 | Main file |
| 2 | Spare main file, at every second base and before each irreversible hand-over |
| 3 | Branch copy (3-13), and before the split and the final team choice |
| Clear data | Its own slot, kept after each run |

How many slots the game offers, and whether clear data needs one, is checked while writing Setup.

## Who gets trained

The same core in both runs. EXP is finite, so everyone else is kept alive and mostly unused.

| Army | Core | Notes |
|---|---|---|
| Dawn Brigade | Nolan, Jill, Edward, Volug, Zihark | Micaiah and Sothe are forced and go to the end. Aran as a wall on Normal |
| Crimea | Haar, Nephenee, Elincia | Bonus EXP on the first two before they leave |
| Greil Mercenaries | Ike, Titania, Oscar, Soren, Shinon, Gatrie, Mia, Haar | Soren is required on Hard. Boyd is deployed with Mist on Normal |

**Final team, ten free places (proposal):** Caineghis, Tibarn, Giffca, Nailah, Haar, Nolan or Jill, Titania, Shinon, Mist, and Ranulf on Normal or Soren on Hard. Heron: Reyson.

## Supports

| Run | Pair | Why | By |
|---|---|---|---|
| Both | Micaiah and Sothe | Achievement 67 (Normal); bonus and ending | Before tower map 3 |
| Both | Nolan and Volug | Two Earth units: the strongest dodge in the game | From 1-5 |
| Normal | Boyd and Mist | Achievement 48 | 3-Endgame base. About ten shared maps, so they start from 3-Prologue and stand together |
| Normal | Ike and Ranulf | Ending. Optional | The final chapter |
| Hard | Ike and Soren | Soren's last conversation | Before tower map 5. Soren is deployed on every map from 3-Prologue |

Other paired endings are optional and named in the handbook only.

## Scarce items

| Item | Source | Goes to (proposal) |
|---|---|---|
| Master Seals | 1-4, 1-5, 1-6, 1-7 | Nolan, Edward and Laura, then whoever is due |
| Paragon | 1-6 | Laura or Micaiah early, later the unit that needs levels most |
| Master Crown 1 | 3-3 | Haar |
| Master Crown 2 | 3-6 | Nolan |
| Master Crown 3 | 3-9 | Kept: that army merges with Ike's in 3-11 |
| Master Crown 4 | 3-11 | Soren, and Titania with the third |
| Master Crown 5 | 3-12 | Jill |
| Holy Crown | 4-1 | Mist |
| Satori Signs | 3-4, 3-10, 4-Prologue, 4-1, 4-2 | Laguz who go to the tower: royals first need none, so check each while writing |
| Boots | 3-12 | Ike or Haar, once armies merge |
| Hammerne | 3-3 | The rarest weapon still in use late |

## Gear hand-overs, each its own step

End of Part 1 (strip three, load Ilyana) → 2-Prologue (Elincia) → 2-Endgame (load four) → 3-6 (strip) → 3-9 (strip) → 3-11 (strip) → 3-13 (strip) → before the split → final team choice.

## Conditions that must all be met in the Hard run

1. 1-Endgame: deploy the Black Knight (`09`).
2. 3-7: Soren fights Micaiah, Ike fights the Black Knight (`22`).
3. 3-13: refuse the order (`29`).
4. 3-Endgame: Soren fights Pelleas (`30`).
5. Ike and Soren at A before the last map (`41`), plus the Path of Radiance file.

A spare save before `22` and `29` means a missed one costs at most one map.

## Databases, generated from the disc

Units (stats, growths, affinity, how they join), classes (caps, skills), skills, weapons and items, chapters (goal, Bonus EXP, items).

## Excluded

No coverage item is excluded.
