# Phase note — 01-boot-camp-marauder

Written 2026-12-23, Stage 4.

## Evidence
- Challenges, prizes, Dread Points: data.md T4 (9, 38, 11, 12); stages.md S01. Vendor and Al stock and prices: data.md T2 (ch 1 grant), S002 B483-505.
- Boot Camp: S002 B460-472; S001 L595-607 (bug robots from behind).
- Containment Suite layout (vendor in front, Al to the right, Clank in Mission Control, shuttle star, Triangle to start): S001 L612-618, S002 B475-512.
- Advanced Qualifier route (revive lesson, hover pads, crank with Square, shielded 70 mm turret, d-pad Left EMP): S002 B519-535, S001 L623-633.
- Skill-point conditions: disc text (`skill_points_us.json`, private) paraphrased; methods S003 L148-191 (Protector: two Dropships, four Tremors each, Magma).
- Grist (10 rounds) S002 B544-546; Big Sleep (health drain) S002 B548-553, S001 L644-646.
- Omega mod fits many weapons, one per weapon: S001 L675 ("allocated it to all weps"), L1028.
- Save entry: game text ids 323 "SAVE", 333 "SAVE GAME", 342 "Save your progress." under OPTIONS (text_en.json, private). Pause → Options → Save is used in this and later phases.

## Decisions
- Dropped the planned new-game step: `00-setup-new-game` already does it (Hero, control scheme). est 45m → 40m.
- Meeting Al (story) is separate from buying from Al: the purchases come after the three challenges, when prizes and drops have paid in. B6 and Acid first (Catacrom skill points need them), Al's two items recommended with a fallback to the Avenger Tournament visit (S001 L651-656: the walkthrough could afford Shield Link but not The Commando at this point).
- Starting bolts are not recorded anywhere; no step promises a balance.
- Advanced Qualifier: no-damage is attempted in the first win; if hit, finish for the win and replay.

## Verify
None in this phase.
