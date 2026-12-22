# Difficulty and ranks

No difficulty setting has been found in the mode or battle text (D06). For this guide, max difficulty means an S rank on every chapter and Trial Map.

## Score

The total is Speed + Power + Technique. The highest value seen for any part is 150 (S002, and search extracts of S005 and S007).

### DR-01 Speed (settled)

Let L be the map's day limit from [maps-data.md](maps-data.md) and d the day you win.

- Won on or before L: 100 + 100 × (L − d) ÷ L, rounded down, at most 150.
- Won after L: 100 − 100 × (d − L) ÷ (3 × L), with the deducted part rounded down.

So winning exactly on the limit gives 100, and winning by half the limit gives the full 150.

This is fitted, not read from code. It reproduces all 29 S-rank result screens in S002 with a whole number of days (`tools/fit-speed.mjs`). The days it implies match those S002 states outright for chapters 5, 10, 16 and 20, and Wars World News' 150-point limits for C1 to C4, T1 and T22. S002's notes on chapters 6, 8 and 13 differ by one day; those labels are approximate.

### DR-02 Rank thresholds (open)

S002 shows 253 as an A and 301 as an S. 300 is the likely S line. See TC-01.

### DR-03 Power and Technique (open)

S002 describes Power as damage or kills relative to your attacks, and Technique as losing few units, with overbuilding lowering it. The formulas need S003 to S005.

## What it means for the route

- The day limit is a target, not a wall. S002 earned S ranks up to six days late (chapter 21, Speed 87) with strong Technique.
- With 100 Speed, the likely S line leaves 200 to find from Power and Technique, so protecting units matters as much as pace.
