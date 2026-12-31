# Build note: black-blade-samurai

Player file: `builds/black-blade-samurai.md`. Nothing is play-tested.

## Sources
- Totals `ar2.mjs`, two-swing rounds per boss with the rule of `chain.mjs`, at Str 10. Load per Vitality from `PhysicalStatsPerLevelStatValuesParam` (0x08), armour weights `ArmorParam` 0x34. Levels: `level-pace.md`. Prices, stones: `find.mjs`.

## Checked
- All 12 brackets and both side roads (157, 172 without the pair) equal sum minus 53. Order Vig/End/Vit/Att/Str/Dex/Adp/Int/Fth, level 121: 40/20/24/6/10/40/21/8/5.
- Totals: +0 231, +3 293 (10/20), +4 318, +6 361 to 364, +8 416, +9 450, +10 471 (10/40), 480 (30/43). Uchigatana +3 at 10/36: 216, with lightning 249.
- 70% load by Vitality: 4 31.1; 8 35.3; 12 39.5; 14 41.6; 20 47.9; 24 52.1; 33 60.2. Falconer without helm 16.7, Drangleic without helm 28.3, Alonne's set 21.5. Ring bonuses not counted.
- Rounds of two light cuts, run 1 at +10: Mirror Knight 12, Velstadt 13, Fume 13, Alonne 13, Ivory King 13, Sinh 14, Aldia 11. Run 2: 14, 14, 16, 15, 15, 15, 11.
- Stones: large 7 by phase 10. Chunks 15 (1), 18 (2), 21 (2), 25 (1) = six, exactly +9.
- McDuff's 14,000: +5 to +9 on the blade 8,170, Uchigatana +3 1,980, two infusions 4,000 = 14,150. If +5 or +6 was paid at Lenigrast it falls short, so the step names more work.

## Changes against the plan
- Strength stays 10 until level 145 (plan: 14, then 20 by 85): 10 more points change the total by about 4.
- Dexterity 40 already at 87 (plan: about 100).
- +10 at the end of 25 through McDuff's Slab. Tseldora's Slabs are gone in this version; the next certain one is in 35.
- Vigor 38 to 40 at 107 to 121 (plan 35 at 100).
- Optional pair: Murakumo from Ornifex 5,800, 30/30.

## Open
- Whether the pair works (same weapon type, not seen), how the swings feel, wall hits.
- Strength Ring from the class: its size isn't in the text.
