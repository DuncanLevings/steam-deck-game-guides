# Game data

Read 2026-12-23. **The patched ROM is readable and is this pack's primary evidence.**

## Files

| Item | Value |
|---|---|
| Base ROM | Owner-supplied US release, `YW2E` revision 0, CRC-32 `eac313f3`, SHA-1 `d7ac135e1144729839881dae29a1184c88ed6b2c`, as in the [base pack](../../advance-wars-days-of-ruin/research/data.md) |
| Patch | `AdvanceWars_DaysofRuin_TheDawnAfterAshes_EgalLau37(ver.γ10.0).ups`, patch CRC-32 `0af1d39e` (S003) |
| Patched ROM | `source-notes/rom/awdor-dawn-10.0.nds`, CRC-32 `4ae5ab64`, equal to the target stored in the patch. Git-ignored |

Tools are in `source-notes/tools/`, run from `source-notes/`.

## Decoded tables

| Id | Table | Where | Check |
|---|---|---|---|
| N01 | 26 units and the damage chart, Plus and vanilla | overlay 18 and 14 | Overlay 14 equals the original's table |
| N02 | CO stats, Plus and vanilla | overlay 17 and 13, record table in arm9 | Values agree with the game's own CO descriptions |
| N03 | Map records, Hard and Normal | overlay 19 and 15 | Normal links equal the original's. Names, limits and COs decode on all 60 Hard maps |
| N04 | Terrain, starting units, scripted waves | `.pnl` tilesets, `map`, `dispos` files | Starting HP, ammo and objects agree with the scripts |
| N05 | Mission scripts, Hard | overlay 4 | Win texts agree with the script commands |
| N06 | Movement by class, terrain and weather | arm9 `21b56e0` clear, `21b5820` snow, `21b5960` rain, `21b5aa0` sandstorm | The clear table reproduces the published costs in the base pack. **Only the clear table is ever used:** movement (`20a0290`, `20a1098`) reads the table number from the army record (+37), and the only code found that writes it (`20a23f8`) stores 0. Snow takes 1 off movement in `20a7b3c`, except for Penny |
| N07 | Scoring | arm9, byte-identical to the original's | V01's result screens, see [difficulty.md](difficulty.md) |
| N08 | 60 general medal counters and 52 unit counters, 336 goals in all, plus the play counters | overlay 0 | First tier agrees with the medal text on most rows, exceptions below |

[maps-data.md](maps-data.md) is the generated map list.

## Settings (from the game's text and code)

**Options → Gameplay** holds three settings: commander stats, unit stats and map data. Each is Plus or Vanilla. New data starts on Plus. A story file remembers its difficulty, Normal or Hard. Loading a file while holding **L** switches it to Normal, holding **R** switches it to Hard (code at the file-load routine, unconfirmed in play: TC-H02).

Both difficulties of one file share the same 64 map slots. The better score is kept whatever the difficulty.

## Commander medals

Routine `207f800` runs when a battle is completed. It checks all four armies and adds one to the commander of every army marked as player-controlled. So a Free Battle map with four human armies counts four commanders at once. The No CO armies count for No CO in the same way.

## Goals whose text and code differ

| Goal | Code | On-screen text |
|---|---|---|
| Total time | 10, 30, 50 hours | 10, 25, 100 |
| Rout wins | 100, 250, 50 | 100, 250, 500 |
| Property-capture wins | 100, 250, 50 | 50, 100, 250 |
| Defeats | 100, 250, 50 | 5, 10, 25 |

The third code goal of the last three is lower than the second, probably a typo by the author. How the game awards that tier isn't known. The guide uses the larger number of the two as the target.

## Not decoded

- How the four secret commanders are unlocked (their unlock value matches no mission). TC-H03.
- The computer's build choices.
- Day limit value 30 on Trial Map 30.

## Findings while writing

- **C12** lists two armies in its map record but three in its unit file. Army 2 is the ally Waylon and army 3 is Tasha, as V01 shows. `tools/decode.mjs` corrects it.
- **C1:** the wave `cmp01_01` exists as a file, but the mission script never calls it.
- **C13:** the script holds order messages for days 4, 6 and 8 that stop some of your units.
- **C21:** the blue army acts only after Will's unit stops on the blue Com Tower, from day 2 on. Neither allied army has a Factory.
- **Unit record byte 7** marks a unit that starts with a commander on board (C16, C17, C18, C20, C21, C22).
