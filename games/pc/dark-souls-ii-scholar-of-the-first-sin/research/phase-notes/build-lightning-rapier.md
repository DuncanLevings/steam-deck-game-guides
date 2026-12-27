# Build notes: lightning-rapier (plan S1 / B12)

Base: Knight, level 13, stat sum 66, so level = sum - 53. Every bracket below was summed by script.

| Level | Vig/End/Vit/Att/Str/Dex/Adp/Int/Fth |
|---|---|
| 20 | 14/6/7/4/11/12/10/3/6 |
| 30 | 14/6/7/4/11/12/15/8/6 |
| 48 | 20/13/7/4/11/12/20/8/6 |
| 65 | 30/20/7/4/11/12/20/8/6 |
| 85 | 30/20/7/10/11/12/20/8/20 |
| 101 | 30/20/7/10/11/12/20/8/36 |
| 120 | 46/20/7/13/11/12/20/8/36, after the reset 48/20/8/13/11/12/17/8/36 |
| 136 | 50/20/8/20/11/15/17/8/40 |
| 150 | 50/20/10/30/13/15/17/8/40 |
| 160 | 50/20/13/30/13/15/24/8/40 |
| 170 | 50/20/13/30/13/15/24/8/50 |

## Changes against the published plan

- Intelligence 8 by phase 6: the shared route needs it for Carhillion. Published plan had 3 until much later, then 10 for Dark Weapon. Dark Weapon dropped, Int stays 8.
- Vigor 30 before Faith; Faith goes to 36 (Sunlight Blade), not 25.
- Gift Healing Wares, not Life Ring (a Life Ring lies in 03-forest-1).
- Infusion: Dull Ember is 10-bastille-1, but Targray's 7,000-soul Boltstone needs the Token (14-copse-1). Earliest point is after 14, 9,000 souls in all. Free stone: 23-shaded-ruins-pots.

## Open points

- Attack ratings come from `ar.mjs` and are estimates. No one has played the plan.
- How much one Skeptic's Spice lowers Sunlight Blade isn't stated in the text (reader checks the number).
- Whether Sacred Oath and Sunlight Blade fully add up wasn't tested; a 2014 patch limited stacking of self-buffs.
