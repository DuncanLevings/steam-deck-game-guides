# Build notes: lightning-cleric (plan S3 / B5 and B13)

Base: Cleric, level 14, stat sum 67, so level = sum - 53. Every bracket below was summed by script.

| Level | Vig/End/Vit/Att/Str/Dex/Adp/Int/Fth |
|---|---|
| 20 | 11/3/8/10/12/5/8/4/12 |
| 30 | 17/3/8/10/12/5/8/8/12 |
| 48 | 20/12/8/10/13/5/13/8/12 |
| 65 | 20/16/8/13/13/5/13/8/22 |
| 89 | 25/16/8/16/16/5/16/8/32 |
| 104 | 26/16/8/20/16/5/16/8/42 |
| 120 | 35/16/11/20/20/5/16/8/42 (also the change-back numbers) |
| 136 | 35/16/14/25/20/5/16/8/50 |
| 150 | 40/20/18/25/20/5/17/8/50 |
| 160 | 42/20/18/25/20/5/25/8/50 |
| 170 | 42/20/18/30/20/5/25/8/55 |

## Changes against the published plan

- Intelligence 8 by phase 6 (Carhillion). Published plan keeps 4.
- Published end state has Vigor 20, Strength 30, Dexterity 15. Changed to Vigor 40, Strength 20, Dexterity 5.
- Faith 22 comes right after level 48, so Lightning Spear works from the Chariot on.
- Backup is a second plain Mace, not Craftsman's Hammer (Dexterity 10). Plain Mace +8 is about 277-285, lightning Mace +10 about 464-488 before resistance; the mirror knight resists 70%.
- Idol's Chime claimed at Faith 30 before Tseldora instead of in phase 42.

## Sunlight Spear

55 Faith, 2 slots, 2 casts, only in 81-r3-medals-2 for 30 medals. No earlier bracket or boss plan uses it.

## Open points

- Attack ratings come from `ar.mjs` and are estimates. No one has played the plan.
- Whether a lightning infusion improves the Idol's Chime wasn't checked. The step says to compare the number before paying.
- Whether Sacred Oath and Sunlight Blade fully add up wasn't tested.
