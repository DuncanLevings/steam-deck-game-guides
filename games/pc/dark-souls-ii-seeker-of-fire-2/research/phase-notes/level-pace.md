# Level pace (shared by all build writers)

Written 2026-12-27. Calculated, not play-tested. **Use the "Plan on" column** and print levels as "about".

| End of phase | Boss souls so far (DATA) | Bosses only | **Plan on** | High: everything killed once, little spent |
|---|---|---|---|---|
| 04 | 12,000 | 19 | 28 | 35 |
| 07 | 27,000 | 29 | 34 | 46 |
| **10** | 49,000 | 39 | **44** | 58 |
| 13 | 64,000 | 43 | 46 | 62 |
| 15 | 116,000 | 56 | 50 | 65 |
| 18 | 150,000 | 62 | 53 | 70 |
| **20** | 150,000 | 62 | **55** | 74 |
| 22 | 203,000 | 70 | 62 | 79 |
| 24 | 222,000 | 72 | 65 | 82 |
| 26 | 245,000 | 75 | 68 | 86 |
| 28 | 259,000 | 77 | 72 | 91 |
| **30** | 312,000 | 83 | **79** | 97 |
| 32 | 348,000 | 86 | 84 | 104 |
| 35 | 374,000 | 89 | 87 | 108 |
| 40 | 547,000 | 102 | 103 | 124 |
| 42 | 615,000 | 107 | 106 | 127 |
| **45** | 712,000 | 113 | **113** | 136 |
| 48 | 752,000 | 115 | 119 | 143 |
| 53 | 1,027,000 | 129 | 132 | 156 |
| 56 | 1,184,000 | 136 | 140 | 162 |
| **59** | 1,280,000 | 140 | **142** | 166 |
| 63 | 1,864,000 | 160 | 158 | 180 |
| **67** | 2,264,000 | 171 | **167** | 187 |
| 72 | 2,550,000 | 178 | 173 | 192 |
| 77 | 3,294,000 | 194 | 187 | 204 |
| **84** | 4,604,000 | 215 | **208** | 221 |

"Bosses only" spends every boss soul on levels and buys nothing, so it can stand above the plan while the shops are dear (phases 15 to 30).

## Method
- **Level costs:** `source-notes/data/sof/levels.json`. Souls from level 8 to a target: 30 = 27,000; 40 = 51,000; 50 = 87,000; 60 = 136,000; 70 = 201,000; 80 = 282,000; 90 = 383,000; 100 = 507,000; 110 = 653,000; 120 = 826,000; 130 = 1,028,000; 140 = 1,261,000; 150 = 1,533,000; 160 = 1,848,000; 170 = 2,213,000; 180 = 2,633,000; 200 = 3,604,000. The class hardly matters: 5 against 8 at the start is one level by phase 10.
- **Boss souls:** `data/bosses.json`, by the phase each is first fought in. Second fights use the real soul rows: Lost Sinner 64,000 and 80,000; Old Iron King 96,000 and 120,000; Darklurker 140,000; Freja 84,000. Run 2 bosses pay double; only those linked in phases 68 to 84 count.
- **Enemies:** souls x placed for each map, divided over the phases that visit it, plus soul items lying about at the unmodded values (the mod's values weren't read). The Cheat Room is left out.
- **Spending:** what the shared phases tell everyone to buy or trade, about 450,000 in run 1. Straid's 35,700 is counted in phase 13 although most players pay it later.
- **Plan on** = (bosses + half the enemies and items - spending) x 0.88. The 12% is upgrades, Lifegems and lost souls. The half and the 12% are INFERRED. No enemies are counted in run 2.
- **High** = bosses + all enemies and items once - spending, no upgrades.

## Limits
- Real players can be ten levels either side. Someone who skips the checklist spells early sits nearer the high column.
- A build's own purchases (infusion stones 4,000 to 7,000, Straid's 10,000 trades, Chloanne's 17,500 stones) come on top: each costs about one or two levels up to phase 40.
- Phase 59 needs level 54 to 64, so everyone passes.
