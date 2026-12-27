# Consistency pass (Stage 4, after the writing batches)

2026-12-26. Merged the 47 phase notes and both handbook notes. Validator: 0 errors and 0 warnings for this pack (393 steps, 3,360 minutes).

## Coverage

- `coverage.json`: all 251 tracked items now list their step ids (taken from the steps' `collects=` attributes, which matched every phase note's `## Coverage mapping` line). Every id exists. The 2 amiibo exclusions are unchanged.
- One mapping per item. **letter-03** maps only to `09-goron-mines-ooccoo`. `collects="letter-03"` was taken off `32-temple-of-time-ooccoo-letter`, which stays as the fallback step with its `missable=`.
- **Letters:** each letter with its own step maps there (01 → 33, 02 → 07, 04 → 06, 09 → 22, 11 and 12 → 38, 15 → 35, 16 → 28). The seven with no trigger step map to `44-final-sweep-letters`: Kakariko Goods, the three Barnes letters, Telma, Agitha and Lanayru Tourism. Phase 44's own note also listed the letters that have steps; those lines were not merged.
- Names: poe-08 renamed to "small western island" (the data's Hero Mode frame, 21 note). poe-13, poe-23 and poe-25 already used Hero Mode sides that match their steps (the Great Bridge gate is the east gate, the Eldin gate the west).

## Checked against the files

- **Joust order:** 07 ends "Save and ride back to Kakariko" with no joust. 08 opens with `08-death-mountain-king-bulblin`, then the ants and the Hylian Shield. 10 is titled "Kakariko's shops after the mines", and its skipnote catches a skipped shield. stages.md ST-001 and ST-080 are corrected.
- **Counts per phase** (summed from mapped items): Poes 2 after 18, 9 after 19, 16 after 20, 27 after 21 and 29 after 22. At 38: 57 Poes, 42 PoH, 39 stamps, 24 bugs and 7 skills. At 44: 47 stamps. Every count stated in a step matches. poe-01 is in 18; poe-22 and stamp M are in 19.
- **Skills:** Ending Blow 04, Shield Attack 07, Back Slice 14 (outside the east gate in Hero Mode, with a variant), Helm Splitter 19, Mortal Draw 23, Jump Strike 28, Great Spin 35 (howl in 34).
- **Bugs:** ten Eldin bugs by 11, handed in at 14; dragonflies in 15; the 24th in 31; Giant Wallet in 33.
- **Grottos:** the nine grotto stamps each have one step (19: P, I, M, Angry Link; 20: C, Sad Link; 21: S; 22: Happy Link, Wolf Link). In 25 they appear only as catch-up lines.
- 21 has the Lake Hylia Howling Stone. 22 says Malo Mart still sells potions. Charlo is passed in 14 and paid in 44 (inside the east gate, with a variant). Letter-09 arrives when you reach Castle Town in 22, which matches 44's trigger list.
- **Rollgoal:** boards 1–8 in 29, 9–36 in 30, 37–64 in 43. 39 ends with the first Sol placed; 40 covers the second wing and Zant.
- **Anchors:** the validator resolves every `hb:` anchor. The 44 Jovani anchors were already fixed.
- **Saves:** every dungeon save says a reload starts at the entrance (05, 09, 17, 24, 27, 32), matching handbook 03. Emulator save states appear only in 00-setup. Every Game Over line says Return to Title, never Retry.
- **Directions:** a script found every step that gives a left/right or east/west cue without a screen-mirroring variant. Only one was real: `04-faron-twilight-trill`, where "just inside on the left" became a landmark.

## Fixed in handbook

- 11 Golden Bugs: Faron's field route is phase 6, not 7; Kakariko and the graveyard (ants) are phase 8, not 11.
- 13 Letters: Ooccoo's first letter is read in phase 7, not 6.

## Research files

- `route-plan.md`: phase rows (titles, est, gains), principles and missables are synced to the written phases. The total is now 3,360 min. A "Stage 4 changes" section was added.
- `to-confirm.md`: 17 open entries (6 on-device under 00-setup, 11 in-play or data). All 10 `verify` steps have one, and each verify text ends "To be confirmed while playing". The Loach question went to Resolved (phase 29 settled it from data and S004).
- No new sources in any note, so `source-manifest.md` is unchanged.

## Left

- The 05 note's mirrored Z stroke order is derived, not confirmed. The rooms reset, so the step corrects itself.
- Coverage names for Poes and Hearts still carry their source wording elsewhere. Only the east/west names were checked.
