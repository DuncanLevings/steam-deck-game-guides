---
id: 30-ngpp-aranos-smolg
title: "NG++ run · Aranos to Smolg"
spoilerTitle: "Tougher run, part 5"
summary: "Replay Aranos to Smolg against the toughest stretch so far."
est: 85m
when: mod:ng-plus-plus
repeat: [run-3, run-4, run-5, run-6, run-7, run-8]
---

Replay the Aranos escape, Gorn's space fights, Snivelak and Smolg. Gorn's small-ship mission is the place to top up raritanium for the ship's tiers.

::area[Aranos]{ends="you fly to Gorn"}

:::step{#30-ngpp-aranos-smolg-aranos-clank kind=story priority=required est=10m at="The Clank section" learn="hb:08-ng-plus-plus#what-changes-each-run"}
### Break Clank out with his bots
Clank has only 4 health, and the copied enemies hit harder every run.

1. Send the bots ahead at each group (the HammerBot breaks the way, the MicroBots fight); keep Clank behind them.
2. Use the Bridge Bot where the route needs it.
3. If a crowd kills Clank five times at the same spot, quit to the title, turn on **Gentler Clank sections** in NG++'s settings, load, clear this stretch, then turn it off again.

Done when: the game switches you to Ratchet.
:::

:::step{#30-ngpp-aranos-smolg-aranos kind=story priority=required est=12m at="From Ratchet's cell to the ship"}
### Fight out of the prison to the ship
1. Ratchet has no packs for part of the way: take wide jumps carefully.
2. At the vendor, buy listed tiers (**Shield Charger**, and the **Zodiac**'s next step if you carry more than its price after the others), then **Save Game**.
3. Pick up the wrench upgrade on the way.
4. Fight to Angela and free the ship. She gives Gorn's coordinates.

Done when: the ship's map shows Gorn.
:::

::area[Gorn]{ends="you fly to Snivelak"}

::::step{#30-ngpp-aranos-smolg-gorn-main kind=story priority=required est=8m at="The first fight"}
### Destroy the four Thug warships
1. Use torpedoes and mines on one warship at a time; they take a lot of damage.
2. Shoot the small ships between warships for raritanium and shield pickups.
3. NG++ brings destroyed ships back as extra waves when most are down.

:::variant{when="pass:run-3"}
This run adds **1** extra wave, and a quarter of the ships are elites.
:::

:::variant{when="pass:run-4 | pass:run-5 | pass:run-6"}
This run adds **2 or 3** extra waves, and a third to over half of the ships are elites.
:::

:::variant{when="pass:run-7 | pass:run-8"}
This run adds **4** extra waves, and about two thirds of the ships are elites.
:::

Done when: the four warships are destroyed.
::::

:::step{#30-ngpp-aranos-smolg-gorn-missions kind=grind priority=recommended est=15m at="After the first fight" grants="Gorn's three mission prizes at this run's rate and the most raritanium of any mission" ifSkipped="Fewer bolts, and the ship's tiers wait for raritanium from later runs"}
### Win Gorn's missions and farm raritanium
1. **Fight the bandits**: 32 small ships. The **Nuclear Detonation Device** takes out most of a group in one blast; mines finish the rest. Collect every piece of raritanium.
2. **Defeat the ghost ship**: it can be hit only while solid. Dodge its gunfire while it's see-through, then fire everything when it turns solid. Then clear the small ships for ammo and shields.
3. **Race through the docking bays** against the ace racer.
4. If the ship's tiers still need raritanium, fly the bandit mission again; later wins pay fewer bolts but the ships still drop raritanium. Then visit the **Ship Shack** and buy the next ship tier.

Done when: all three missions show as won this run, and you've bought every ship tier your raritanium covers.
:::

::area[Snivelak]{ends="you fly to Smolg"}

:::step{#30-ngpp-aranos-smolg-snivelak kind=story priority=required est=12m at="From the landing to the boss"}
### Cross Snivelak's lava walkways
1. Swing across the first targets; the lava walkway kills at once, so don't jump short.
2. Use the Dynamo on the planks to cross.
3. At the **armour vendor** by the bridge, buy the next armour tiers you can spare bolts for, then **Save Game**.
4. Fill ammo for every weapon you'll use on the boss.

Done when: the boss cutscene starts.
:::

::::step{#30-ngpp-aranos-smolg-snivelak-boss kind=boss priority=required est=12m at="The boss arena"}
### Defeat the Thug Leader's giant
**Prep:** full ammo for your highest-tier weapons, the RYNO II full, and the **Charge Boots** ready. You saved at the armour vendor.

:::threats
- A **red laser** destroys a turret at once and takes a lot of health.
- It stamps on anything near its feet, fires missiles from far away and throws small ships.
- Boss health on top of the run's scaling: the fight is long and ammo runs out.
:::

:::plan
1. Charge-dash (**Charge Boots**) onto the jump pads to reach the turrets, and fire the turrets at it until they're destroyed.
2. Shoot down its missiles and thrown ships before going back to the boss.
3. Never stand near its feet; move away the moment the red laser charges.
4. When the turrets are gone, strafe and fire your highest tiers; finish with the RYNO II.
5. If you die, you start again at the last checkpoint: refill ammo at the nearest vendor and go again.
:::

Done when: the giant falls and Smolg's coordinates are given.
::::

::area[Smolg]{ends="you fly to Grelbin"}

::::step{#30-ngpp-aranos-smolg-smolg kind=story priority=required est=16m at="Whole visit"}
### Clear Smolg's three areas and buy the transmission
1. Buy listed tiers at the vendor and **Save Game**.
2. **Warehouse:** fight to the Electrolyzer at the end; it gives Grelbin's coordinates.
3. **Distribution Facility:** take the first **Hypnomatic part**.
4. **Docked ships:** cross with the Levitator and the Infiltrator, then buy the transmission for Damosel.

:::variant{when="pass:run-3"}
The transmission costs **50,000** this run.
:::

:::variant{when="pass:run-4"}
The transmission costs **70,000** this run.
:::

:::variant{when="pass:run-5"}
The transmission costs **100,000** this run.
:::

:::variant{when="pass:run-6 | pass:run-7 | pass:run-8"}
The transmission costs **140,000** this run.
:::

Done when: the ship's map shows Grelbin and Damosel, and you have the first Hypnomatic part.
::::
