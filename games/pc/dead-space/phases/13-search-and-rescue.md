---
id: 13-search-and-rescue
title: "Chapter 8: Search and Rescue"
spoilerTitle: "Chapter 8"
summary: "Repair the comms array and call for help."
est: 90m
---

Repair the ship's antenna and call for help. The next chapter can't be revisited, so this one ends with a big restock.

::area[A detour to Engineering]{ends="you ride to the Bridge"}

:::step{#13-search-and-rescue-engineering kind=collect priority=recommended est=18m at="Before the Bridge" collects="log-127,schematic-oxygen-tank,node-34"}
### Fetch Rousseau's RIG and a schematic
1. From the Mining station, walk through the tram into **Engineering**.
2. Go down to **Fuel Storage**. On the top floor, open the locked room (level 3). Take **Rousseau's RIG** and the log behind it. If the log is missing, look again in chapter 10.
3. Go to the **Refueling Control Stations**, floor 4. Open the locked **platform storage** room.
4. Take the Oxygen Tank [schematic](db:schematics/oxygen-tank) from the table and the node from the back wall.

Done when: you have the RIG, the schematic and the node.
:::

::area[The Bridge and Communications]{ends="the antenna is ready"}

:::step{#13-search-and-rescue-atrium kind=story priority=required est=9m at="Main Atrium" collects="log-128,log-129"}
### Clear the atrium
1. Ride to **Bridge**. In the atrium, a lockdown starts. Kill the ones with exploding arms first, from far away.
2. On the right side of the atrium, play the recording at the panel.

Premeditated Malpractice can now be finished in Hydroponics. This guide does that in chapter 10.

Done when: the lockdown is over and you've seen the recording.
:::

:::step{#13-search-and-rescue-comms-control kind=collect priority=recommended est=9m at="Lift button: Floor 3" collects="log-130,log-131" missable="Going straight to the array without walking up to the control panel loses log 130 for this run"}
### Search the Comms Control Room
1. Ride to **Floor 3**. **Two Guardians** block the hall. Stay in a side passage and fight them one at a time.
2. In the **Comms Control Room**, walk up to the panel and wait for the call.
3. In **E. Bailey's** office, take the log from the first desk and **Bailey's RIG** from the second.
4. Save.

Done when: you have two logs and Bailey's RIG.
:::

::::step{#13-search-and-rescue-array kind=story priority=required est=14m at="Behind the control room" collects="log-132,log-133,log-134"}
### Repair the comms array
1. In the locker room, take the ruby semiconductor from a locker.
2. Go through the airlock and clear the enemies.
3. Pull the **orange** panels out of their slots. They are dead.
4. Each **blue** panel has a white bent arrow. Power enters at one end and leaves at the other.

:::plan
There are seven good panels, and you need five.

1. Start at the slot where power comes in. Choose a panel whose arrow points to the next slot.
2. Continue slot by slot. The path runs in a **zigzag** to the centre, not in a straight line.
3. Watch the big screen: the lit part shows how far the power gets. If it stops, change the last panel.
4. When the centre lights up, go back and use the control panel.
:::

Done when: the ship answers your call.
::::

:::step{#13-search-and-rescue-gondola kind=collect priority=recommended est=10m at="North door" collects="node-35,log-135,upgrade-weighted-blades,node-36,log-136"}
### Cross to Comms Maintenance
1. Move the crates and enter the **Maintenance Gondola** room. A node is on the wall to the **left**.
2. Ride across. Take the log from the bench.
3. A tall [Divider](db:enemies/divider) attacks. Cut its arms from range. When it splits, stomp or burn the parts.
4. In the **Maintenance Locker Room**, take the [Weighted Blades](db:upgrades/weighted-blades). Punches now knock enemies down.
5. Ride down. A node is at the far end of the hall.
6. In Comms Maintenance, try to deploy the antenna. It fails, and your goal moves outside.

Done when: you have two nodes, the log and the part, and you must go outside.
:::

::area[Outside]{ends="you fly to the other ship"}

::::step{#13-search-and-rescue-remnant kind=boss priority=required est=16m at="Outside the airlock" collects="log-137" achievement="ach-get-off-my-ship"}
### Beat :spoiler[the Leviathan Remnant]
**Prep:** loot the airlock hall. Bring three Med Packs, two Oxygen Tanks and 40 or more Plasma Cutter shots. Save.

:::threats
- Tentacles slam where you fly, and later sweep the lower platform.
- It fires slow balls, then fills the area with floating mines.
- Your air runs down all the time.
- It destroys the cannons late in the fight.
:::

:::plan
1. Fly to the cannon on the **far left or right**, not the middle one. The left one may be covered in growth: shoot that off.
2. Hold **LT**, press **A** to fire. Break the shell, then the yellow part inside.
3. When a tentacle draws back, leave the cannon and boost sideways.
4. **Oxygen stations** are on both sides of the big doors. Refill after each part.
5. Do the **other side** next. Move above or below the sweeping tentacles.
6. Take the **middle** cannon last. Shoot mines, or fly round them.
7. If the cannons are gone, throw the balls back or use the Plasma Cutter.
:::

Done when: **Get Off My Ship!** unlocks.
::::

:::step{#13-search-and-rescue-prepare kind=prep priority=required est=11m at="Maintenance Locker Room" collects="log-138,log-139,log-140"}
### Restock for a chapter without shops
1. Go in and start the antenna. Let the scene and the calls finish.
2. Use the shop in the **Maintenance Locker Room** and the bench in the room before it.
3. Pack three weapons. The **Pulse Rifle** is a good choice, because its ammo lies around there.
4. Take four Med Packs, two or three Stasis Packs and full ammo. Leave about six empty slots.
5. **Save in a new slot.** Keep it: the next chapter can't be replayed later.

Done when: you have a separate save from before the crossing.
:::

:::step{#13-search-and-rescue-cross kind=story priority=required est=3m at="Outside again" achievement="ach-strange-transmissions" collects="log-141"}
### Fly to the USM Valor
1. Leave through the same airlock.
2. Fly to the crashed ship. The airlock is beside the big painted name.

Done when: **Strange Transmissions** unlocks.
:::
