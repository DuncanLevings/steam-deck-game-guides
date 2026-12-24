---
id: 10-patched-balance
title: "What the rebalance changes"
summary: "XP, loot, guns and repairs with the rebalance on."
when: mod:dide-patch
---

The **Unofficial DIDE Patch** keeps the same game and changes its numbers. You level faster, find better weapons and pay less for repairs. Everything here is read from the mod's files. None of it was measured in play.

## Quest XP

The patch adds a quest XP bonus that grows with your level.

| Your level | Bonus in the files | Quest XP, if it's a multiplier |
|---|---|---|
| 10 | 1.575 | about 2.6 times |
| 49 and up | 8.0 | about 9 times |

::callout[Reading the bonus as a multiplier is our interpretation. To check it, compare the XP from one quest with the figure in its step. To be confirmed while playing.]{type=warn}

Our estimate of your level, counting quests only:

| End of | Without it | With it |
|---|---|---|
| Act 1 | 12 | 19 |
| Act 2 | 22 | 37 |
| Act 3 | 27 | 45 |
| Act 4 | 29 | 47 |

- **Side quests are worth more** the higher your level.
- The XP needed per level is unchanged.

## Weapon levels and colours

- **18 weapon types** that stopped at level 24 now go up to **60**. Bats, sticks, hammers and wrenches stay useful to the end.
- **Revolvers** now start at level **30** and **Magnums** at **40**, instead of 10. Use pistols until then.
- **Better colours everywhere.** The chance of orange:

| Source | Before | Now |
|---|---|---|
| Ordinary loot | 0% | 4% |
| Level 1 and 2 locked chests | 1% | 10% |
| Level 3 locked chests | 2% | 30% |
| Thugs | 0% | 25% |
| Floaters | 0% | 30% |
| Rams | 10% | 50% |
| Butchers | 10% | Always |

- **These are odds for a weapon that drops**, not for every body.
- **Search every Thug.** They no longer drop white or green weapons.
- **Picklock is worth more.** For the locked chests, take [Picklock](db:skills/samb-hrthief) ×3 at levels 18 to 20 and move the rest of the [skill order](hb:04-sam-b#skill-order) back by three. Leave out Exploit Weakness, or the last points won't fit.
- **More looted money.** The bonus grows with your level, so you can do without [Money magnet](db:skills/samb-hrluck).

## Guns and repairs

| Gun | Change |
|---|---|
| Shotguns | +40% critical chance, and much stronger critical hits |
| Revolvers | +35% critical chance, stronger critical hits, exact aim |

- Keep a **shotgun** for Butchers and armed humans.
- **Repairs cost half.** Use your best weapon all the time, and repair at every workbench.

:::variant{when="mod:essential-fix"}
**Essential Fix** changes the same settings file and is reported to win. With its plain `Data3.pak`, you lose the gun changes and the half-price repairs, but keep the quest XP and the loot. The merged file from setup is made to keep both. It hasn't been tested in the game.
:::

## What stays the same

- Enemies and how to fight them.
- All quests, blueprints, collectables and their places.
- Skills and what they do.
- Mod recipes, their prices and their parts, the skull recipes too.
- How fast melee weapons wear out.
