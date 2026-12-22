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

### DR-02 Rank thresholds (settled)

S 300 or more, A 250 to 299, B 200 to 249, C below 200. S003 and S004 agree, and S002 fits (253 was an A, 301 an S).

### DR-03 Power (sourced)

From S003, whose authors tested it. Let X = (all damage percentages you deal on your own turns + 100 per enemy destroyed on them) ÷ (attacks you make on them).

- X of 100 or more: Power = X, at most 150.
- X below 100: Power = 2X − 100.

Counterattacks you deal don't count (S003). S004 says they do; S003 has the full formula and a maximum score per map built on it, so S003 is used. In practice: kill in one hit, avoid chip damage, and don't attack with units that do little.

### DR-04 Technique (sourced)

From S003. Let R = (enemy units deployed − enemy joins) ÷ (your units deployed + your units lost).

- 100 or more: 62.5 × R + 50, rounded down, at most 150.
- Below 100: 125 × R, rounded down.

Full marks need your deployed plus lost units to be at most 5/8 of the enemy's. S004 gives about 65%, in line with that. On a few maps, such as C4 and C11, the game appears to count four more enemies than exist (S003).

Neither formula was found in the code. Technique does reproduce S002's result screens for C1 to C4 (112, 150, 150, 106) from the ROM's unit counts, with C4 counted as one loss and four extra enemies. Power remains unchecked.

## What it means for the route

- The day limit is a target, not a wall. S002 earned S ranks up to six days late (chapter 21, Speed 87) with strong Technique.
- With 100 Speed, the S line leaves 200 to find from Power and Technique, so protecting units matters as much as pace.
