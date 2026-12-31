---
id: 02-more-shop-upgrades-changes
title: "What MoreShopUpgrades changes"
summary: "New shop upgrades, manual fire, and what it does to the quests."
when: mod:more-shop-upgrades
---

MoreShopUpgrades adds permanent upgrades to the shop and a few conveniences. Maps, enemies, quests and characters stay the same. The numbers here come from the mod's own page for version 1.4.2.

## Settings to change first

The mod turns **manual fire** on: weapons only attack when you press a button. This guide assumes normal automatic weapons. Close the game, open `BepInEx/config/com.megabonkmods.morepots.cfg` and set `Enabled = false` under `[ManualFire]`.

## New shop upgrades

Worth buying, in this order:

- **Slow Timer** (3 levels, 50 each): the stage timer runs 2, 4, then 8 times slower. You get far more time to level before the Final Swarm.
- **Silver Pots** (50): every pot is a silver pot.
- **More Choices** (4 levels, 200 each): one more option on each level-up.
- **More Pots** (5 levels, 100 to 500): doubles the number of pots each level.
- **Auto Pots** (6 levels, 200 each): pots near you break by themselves.
- **Faster Shrines** (10 levels, 200 each): each level takes 10% off the charging time. Level 10 is instant.
- **Auto Shrine Rewards** (300): picks shrine rewards for you. Skip it, because choosing the stat yourself is better.

**Auto Fire, Stamina, Efficiency, Fire Rate** and **Recharge** only matter for manual fire. Don't buy them.

## Slots and Silver

| Upgrade | With the mod |
|---|---|
| Weapon slots | up to 6, 125 Silver each |
| Tome slots | up to 6, 135 Silver each |
| Silver | +10% per level instead of 2.5%, level N costs 50 times N |

Buy **Silver** levels early. They pay back over the whole guide.

Every **Key** gives a flat 10% chance of a free chest, so ten keys make all chests free.

## Manual fire

If you want to try it: **R1** fires, each shot costs stamina, and the D-pad picks which weapon fires. Aura and similar weapons drop to a tenth of their damage until you trigger them. Turn it off again for AFK Gaming and for farming runs.

## Effect on quests and challenges

- The menus that normally open after 1 to 6 runs are open from the start.
- Every weapon, tome and item can be switched off once you own the **Toggler**.
- The quests for slots, Refresh, Skip and Banish are still there and still count.
- Extra slots make every tier easier, so the targets in this guide stay safe.
- It isn't known whether Slow Timer also slows the clock for quests with a time limit. Watch the clock on your first one.

## Removing it safely

The extra slots are stored in the game's own save. **Refund them in the shop first**, then delete the mod's folder. The other upgrades live in the mod's own file and vanish with it.
