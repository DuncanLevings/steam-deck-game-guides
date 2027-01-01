# Build check: Dreadnought, Giant's Strength, Wolf-blood Warden (2027-01-01)

Evidence: the decoded tables (weapon attack recomputed with `ars.mjs`/`ar.mjs`, boss cuts from NpcParam, weights, shops, lots), bosses.json, boss-fights.md, and the phases as they stood after the fact-checks and bonfires.md. Nothing was played.

## Serious, fixed

| Build | Finding | Evidence | Fix |
|---|---|---|---|
| Dreadnought | 57-friede-boss sent Vordt's hammer, though the better Quakestone Hammer is taken in the step before | 610 physical at +5 against about 490; strike +20% in her middle part, dark +15% in the others | Quakestone with Human Pine Resin; 57-friede-hammer says to upgrade before the fight |
| Dreadnought | 15-wolnir-boss picked the Stone Hammer | Two-handed: Stone +3 286 x 1.2 = 343; Vordt's +2 about 390, its dark uncut | Vordt's hammer |
| Dreadnought | Ring of Steel Protection+1 recommended against plain steel | +1 cuts 12%, the plain ring 25% | Plain ring, linked to 46-archdragon-1-steel, with the reason |
| Dreadnought | "Frozen enemies take more damage" | Effect rows: a burst of 5% of health + 50, then a state; no row raises damage taken | Burst only |
| Dreadnought | Both hammers, full Sunset and the Battlemage Band are over 70% load | About 71.6% at 20 Vitality, rings included | Leave off the gauntlets |
| Giant's Strength, Wolf-blood Warden | 56-ariandel-3-boss: "every element is cut, save your resin" | The man takes 10% more fire, lightning isn't cut | Charcoal Pine Resin |
| Giant's Strength | Armour allowances ignored ring weight | 75% at "up to 20", 72% at "up to 34" | 16 and 31 |
| Wolf-blood Warden | The same | 76% at 24; 73% at 35 (one sword) and at 24 (two) | 20; 32 and 21 |
| Wolf-blood Warden | 37-yhorm: sword, Storm Ruler and full Sellsword set | 74.5% | Take off helmet and gauntlets, about 65% |

## Small, fixed

- Dreadnought: blue bar at 14 Attunement is about 840, not 700. Load figures marked as calculated, rings included. Two-handing rule marked "To be confirmed while playing".
- Dreadnought: 22-farron-3-demon and 73: a strike loses 20% there, not 40%. 26-lake-1-demon: a strike isn't cut. 39-aldrich: Gold Pine Resin. 50-princes: Vordt's for the younger one, who doesn't cut dark. 56-ariandel-3: Charcoal Pine Resin.
- Giant's Strength: 22 and 73: strike 20%. 26-lake-1-demon: Heavy Great Club, strike uncut. 39 and 79: Gold Pine Resin (15% against 10%). 05-vordt-spend: the full set needs 16 Vitality as well as the ring. The Champion's Remains linked to 45-untended-roof. Two-handing and load marked as above.
- Wolf-blood Warden: 12-sage Gold Pine Resin (20% against 10%), 15-wolnir Pale Pine Resin (20%), 39-aldrich Gold Pine Resin, Champion's Remains linked, one wording on how much is cut, load marked as calculated.

## Checked and right

- All 30 brackets recount to their level totals and their `after=` steps fit level-pace.md.
- Every step link exists, checked again after the last phase changes. No text in the three builds sends the player to an unusable bonfire.
- Attack figures, requirements, prices, sellers, skills, spell costs; stones in time for every upgrade.
- Midir: strike 40%, standard 60%, dark 80%: all three builds agree with the data.

## Uncertain

- Load limit (40 + Vitality) and the way load rings multiply are inferred, so every armour figure is too. The texts send the player to the percentage in the menu.
- One and a half times Strength in two hands is the unmodded game's rule.
- Flat defence isn't in the comparisons. Close calls: Wolnir, and the Consumed King for the Dreadnought.
- Resin on infused weapons: the flag allows it, 09-shrine-1-infuse asks for a test.
- Greirat's Scale for 18,000 souls (40-shrine-3-weapon, Wolf-blood Warden): his shop rows carry a Pontiff label. Whether they open before the Pontiff falls isn't proven.

## Shared files

- bosses.json: Stray Demon "physical 40%" and Orcus "physical 20%" leave out strike (20% and 0). NpcParam 520000, 520100.
- keep.json, keep-titanite-slab points to 36-labyrinth-path. The maze slab is in 36-labyrinth-maze.
- handbook/10-status.md, status table, row Frost: still says "you take more damage" without the caveat the line on using frost below it now has.
