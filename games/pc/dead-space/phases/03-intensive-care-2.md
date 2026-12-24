---
id: 03-intensive-care-2
title: "Chapter 2: Intensive Care, part 2"
spoilerTitle: "Chapter 2, part 2"
summary: "Reach the Morgue, then use your first clearance on the way back."
est: 50m
---

Blow the barricade, cross the Emergency Room and reach the Morgue. Your reward opens the first locked rooms.

::area[The clinic and the Emergency Room]{ends="you unlock the door to ER Hallway A"}

:::step{#03-intensive-care-2-barricade kind=story priority=required est=6m at="Security Station" collects="log-029,upgrade-cartridge-rack"}
### Blow the barricade and take the first upgrade part
1. Save and buy what you need.
2. Place the bomb at the barricade. Hide in the **side room** until it explodes.
3. In the **Ishimura Clinic**, take the [Cartridge Rack](db:upgrades/cartridge-rack) from the bench on the left.
4. Install it at the next bench. Every new part gives a **free node**.

Done when: you have the Cartridge Rack.
:::

::::step{#03-intensive-care-2-emergency-room kind=collect priority=recommended est=8m at="Before you touch the power cell" collects="log-030,log-031"}
### Find the room behind the showers
1. In the **Emergency Room**, take the log from a medical bed.
2. Walk to the middle. A recording plays. Watch it **to the very end**.
3. Press the button where the figure stood and watch once more. That avoids a known bug.

:::plan
At the breaker, switch **lights** off and **showers** on. Move the metal wall to the left with Kinesis. The hidden room holds a log. Play it to the end.
:::

Done when: **Scientific Methods** points you to the Engineering Deck.
::::

:::step{#03-intensive-care-2-er-fight kind=story priority=required est=6m at="When the room is searched"}
### Unlock ER Hallway A
1. Pile **metal bars** and the Stasis canister beside the far door.
2. At the breaker, switch everything off. The **power cell** comes free.
3. Carry it to the red socket at the far door. Enemies attack as you do.
4. Slow the group, throw the bars, then cut what is left.

Done when: the room is quiet and the door to **ER Hallway A** is open.
:::

::area[The hallways and the Morgue]{ends="you leave the Autopsy Room with the captain's RIG"}

:::step{#03-intensive-care-2-hallways kind=collect priority=recommended est=6m at="ER Hallways A and B" collects="log-032,log-033,node-07"}
### Search the hallways
1. Follow hallway A into **hallway B**. Expect an attack here.
2. Take the log on the wall by the **Intensive Care Unit** door.
3. Go to the end of the hall. A log is on the floor, and a node cabinet on the wall beside it.

Done when: you have the node and two logs.
:::

::::step{#03-intensive-care-2-morgue kind=boss priority=required est=11m at="Morgue and Autopsy Room" collects="log-034,log-035"}
### Take the captain's RIG
**Prep:** go through the Intensive Care Unit. Put the power cell in the socket for the lift and ride down. In the **Morgue**, take the log on the right wall. Then pull every corpse off the tables and **stomp off the heads and limbs**. Fill Stasis.

:::threats
- A flying enemy enters and turns corpses into fighters, starting with the captain.
- The captain comes back as a stronger enemy than usual.
- Any whole corpse can stand up again.
:::

:::plan
1. Slow the [Infector](db:enemies/infector) first and kill it with the Pulse Rifle.
2. Back away from the captain. Slow him, then cut both arms.
3. If more get up, you missed a corpse. Stomp it after the fight.
4. Take the RIG from the table for **clearance level 1**.
:::

Done when: you have the captain's RIG.
::::

::area[Level 1 rooms]{ends="you take the tram out of Medical"}

:::step{#03-intensive-care-2-level-1 kind=collect priority=recommended est=7m at="On the way back" collects="node-08,node-09,log-036"}
### Open the level 1 rooms in Medical
1. Unlock the lift in the Autopsy Room and ride up. Move the crates out of the way.
2. Open the level 1 crates and locker in the **Emergency Room**.
3. In the **Ishimura Clinic**, open the level 1 node cabinet.
4. From the Security Station, go back through Imaging Diagnostics to the **Coolant Pipelines**. Fly up the shaft to the **Patient Locker Room** on floor 6 for another node.

Done when: you have two more nodes.
:::

:::step{#03-intensive-care-2-leave kind=story priority=required est=6m at="Medical Tram Station" achievement="ach-lab-rat"}
### Ride to the Hangar
1. Save and spend your nodes.
2. Take the tram to **Hangar – Cargo**.
3. Go up to the Flight Lounge and into the **Main Hangar Bay**.

Done when: **Lab Rat** unlocks.
:::
