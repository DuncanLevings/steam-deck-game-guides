---
id: 32-ngpp-yeedil
title: "NG++ run · Yeedil and tier check"
spoilerTitle: "Tougher run, end"
summary: "Beat the final boss, check which tiers remain, and start the next run only if any do."
est: 70m
when: mod:ng-plus-plus
repeat: [run-3, run-4, run-5, run-6, run-7, run-8]
---

Find Angela on Grelbin, cross Yeedil, and check every tier before the final fight. If anything is still short of its last tier, the end of this run starts the next one.

::area[Grelbin]{ends="you fly to Yeedil"}

:::step{#32-ngpp-yeedil-grelbin kind=story priority=required est=15m at="Whole visit"}
### Hypnotise your way through the factory to Angela
1. Buy listed tiers at the vendor and **Save Game**.
2. Enter the factory on the right and hypnotise the receiver robot across the gap with the **Hypnomatic**. Use the hypnotised robots to press buttons and blast the others.
3. The water is deadly in places: stay on the walkways until the room with the lift floods, then swim the tunnel up.
4. Outside, a large group of Protopets guards Angela's house: use your highest-tier crowd weapon.
5. Knock on Angela's door: she gives Yeedil's coordinates.
6. Ride the hovercraft back to the ship. If the Mapper still shows moonstones on the ice plains, pick them up on the way and sell them to the mystic.

Done when: the ship's map shows Yeedil.
:::

::area[Yeedil]{ends="the final boss is beaten"}

:::step{#32-ngpp-yeedil-yeedil kind=story priority=required est=20m at="From the landing to the boss's vendor"}
### Cross Yeedil to the final fight
1. Hypnotise the receiver robots in turn and press the buttons they open; shoot the Protopets that appear.
2. Cross the laser fields, take the Swingshot targets, and kill the Hover Tanks and Troopers with your highest-tier rocket or bomb weapon.
3. In the timed room, keep the hypnotised robots alive and kill every enemy within 30 seconds; hypnotise another robot near the end if needed.
4. Translocate into the factory, buy listed tiers and ammo at the vendor, and **Save Game**.
5. Cross the Dynamo gap, the Infiltrator door, the ice room and the Electrolyzer lift. Where the Troopers keep respawning, kill only the first ones, open the door with the Infiltrator and cross the bridge.

Done when: you reach the vendor before the final fight.
:::

:::step{#32-ngpp-yeedil-tier-check kind=prep priority=required est=8m at="At the vendor before the fight" learn="hb:08-ng-plus-plus#when-to-stop,hb:08-ng-plus-plus#weapon-armour-and-ship-tiers"}
### Check every NG++ tier
Buy what's listed and you can afford, **Save Game**, then go through the pause menu's weapon list. A weapon's name shows its tier ("Omega Heavy Lancer"); Omega cycles through all colours, Ultima beats black and red.

1. **At Omega:** Lancer, Gravity Bomb, Chopper, Pulse Rifle, Seeker Gun, Blitz Gun, Miniturret Glove, Lava Gun, Spiderbot Glove, Synthenoid, Minirocket Tube, Bouncer, Hoverbomb Gun, Plasma Coil, Shield Charger, Clank Zapper, Sheepinator, Bomb Glove, Visibomb Gun, Tesla Claw, Walloper, and the Decoy Glove (all 8 of its tiers bought).
2. **At Ultima:** the Zodiac and the RYNO II.
3. **Omega Armour** on: the armour vendor has no tier left to sell.
4. **Omega ship tier:** Slim Cognito's list has no ship tier left.

Write the ones still short in this step's note (long-press the step), so the next run knows where to start.

Done when: you know whether every item above is at its last tier.
:::

::::step{#32-ngpp-yeedil-boss kind=boss priority=required est=15m at="The final fight"}
### Defeat the mutated Protopet
**Prep:** full ammo for your highest-tier weapons, the **RYNO II** full, the **Shield Charger** and the **Charge Boots** ready. You saved at the vendor before the fight.

:::variant{when="pass:run-3"}
The final boss has 3 times its health on top of the run's 3.75: by far the longest fight of the run.
:::

:::variant{when="pass:run-4"}
The final boss has 3.375 times its health on top of the run's 6.
:::

:::variant{when="pass:run-5"}
The final boss has 3.75 times its health on top of the run's 9.
:::

:::variant{when="pass:run-6"}
The final boss has 4.125 times its health on top of the run's 9.75.
:::

:::variant{when="pass:run-7 | pass:run-8"}
The final boss has 4.5 times its health on top of the run's figure, the most it ever gets.
:::

:::threats
- It rolls at you, and smashes the floor, which breaks it and calls Troopers.
- Once hurt, it eats objects in the arena to gain attacks: missiles, falling meteors and a spread of bombs.
- The RYNO II holds out less well against it than against ordinary enemies.
:::

:::plan
1. Swing over, raise the Shield Charger, and keep strafing away from its roll while firing your highest-tier weapon.
2. Drop Miniturrets or Synthenoids so they add damage while you dodge.
3. Leave the Troopers: it usually kills them itself.
4. When it fires missiles, dash aside with the Charge Boots; against meteors and bombs, keep a short distance and keep firing.
5. Switch weapons as each runs dry; save the RYNO II for its last stretch.
6. If you die, you start again at the last checkpoint: refill ammo at the nearest vendor and go again.
:::

Done when: the final boss is beaten and the credits roll.
::::

::::step{#32-ngpp-yeedil-next kind=story priority=required est=5m at="After the credits" learn="hb:08-ng-plus-plus#when-to-stop"}
### Finish NG++, or start the next run
After the credits the game offers the choice again.

1. **If every item in [the tier check](step:32-ngpp-yeedil-tier-check) is at its last tier,** the NG++ runs are done: press **Cross** to go back in time, then **Save Game** and keep the save. The later runs' steps can stay unticked.
2. **Otherwise** press **Circle** for **Challenge Mode**. When Aranos loads, look for this run's modifier at the top of the screen, then pause → **Save Game**.

:::variant{when="pass:run-3"}
3. The banner reads **Challenge: Elite guard**. Carry on with **Run 4** in the route list.
:::

:::variant{when="pass:run-4"}
3. The banner reads **Challenge: Volatile**. Carry on with **Run 5** in the route list.
:::

:::variant{when="pass:run-5"}
3. The banner reads **Challenge: Bounty**. Carry on with **Run 6** in the route list.
:::

:::variant{when="pass:run-6"}
3. The banner reads **Challenge: Swarm**. Carry on with **Run 7** in the route list.
:::

:::variant{when="pass:run-7"}
3. The banner reads **Challenge: Elite guard**. Carry on with **Run 8** in the route list.
:::

:::variant{when="pass:run-8"}
3. Runs after 8 have no copies of their own in the route: enemy health, bosses and bolts stop rising at run 8. Replay the **Run 8** phases as your guide for each further run; there's nothing new to tick. Two things still change: enemies hit 0.375 times harder each run until x4 (run 10), and the modifier keeps rotating (Volatile, then Bounty, Swarm, Elite guard).
:::

Done when: either every tier is at its last and you've kept the save, or the next Challenge Mode has started and saved.
::::
