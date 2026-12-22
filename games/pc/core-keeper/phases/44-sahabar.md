---
id: 44-sahabar
title: "S.A.H.A.B.A.R."
spoilerTitle: "The machine"
summary: "Break all four legs at once to open the machine."
est: 85m
---

He heals slowly, so a careful fight costs nothing. Clear the hall first.

::area[The factory's central hall]{ends="the machine is destroyed"}

:::step{#44-sahabar-sahabar-prep kind=prep priority=required est=25m at="From the factory waypoint to the central hall" learn="hb:05-gear-and-upgrades#repair-and-reinforce,hb:03-food#dishes-worth-making"}
### Bridge the lava and clear the hall
1. From the factory waypoint, work your way to the **central hall**. Remove proximity sensors before you enter a room, and stay away from red barrels.
2. Put a bed in a closed room 20 to 30 tiles from the hall, with a chest for things you don't need.
3. Kill everything in the hall, so nothing joins the fight.
4. There's a **lava pit in each corner**. Lay bridges over them, wide enough to walk on, so you have more room to move.
5. Scoop up any oil on the floor.
6. Find the **console** in the hall, but don't use it yet.
7. Cook dishes for damage, maximum health and speed. Reinforce your weapon and armour at a Salvage and Repair Station.

If you have the materials, craft a second [Profane Override](db:items/profane-override) at the Breaker's Reach shrine now. Every new attempt uses one.

Done when: the hall is empty, the pits are bridged and your bed is set.
:::

::::step{#44-sahabar-sahabar kind=boss priority=required est=35m at="The console in the hall" achievement="defeat-sahabar" collects="boss-s-a-h-a-b-a-r" learn="hb:02-combat#boss-rules,hb:14-boss-summons#repeating-bosses"}
### Defeat :spoiler[S.A.H.A.B.A.R.]
**Prep:** gear at level 17 to 19, a main combat skill around 80 if you have it, and five Greater Healing Potions. An accurate weapon you can use while walking works best, such as the [Obliteration Ray](db:gear/obliteration-ray) or the [Stormbringer](db:gear/stormbringer). He has [about 216,600 health](db:bosses/s-a-h-a-b-a-r) on Hard. Eat, then put the **Profane Override** into the console.

:::threats
- **His body can't be hurt while he walks.** Each of his four legs has about 13,100 health and repairs itself 22 seconds after it breaks.
- **Fire missiles** leave fire on the floor for 5 seconds. **Volleys of laser balls** fly out in all directions.
- **A heavy shot** charges for 2 seconds before it fires.
- **His feet** hurt when they stamp down near you, and he pushes everyone away when he gets up.
- **Below half health** his volleys double in length. He also fires four to six void missiles, and each lets out a creature that chases you for 12 seconds.
- **Those creatures die at a touch** and leave a puddle reaching 3 tiles from its centre that takes almost a third of your health every second. Below a fifth of his health, the heavy shot charges faster.
:::

:::plan
1. Circle him at a few tiles' distance and keep out of reach of his feet. Walk sideways while he fires and slip through the gaps between the balls.
2. When he stands still to charge, change direction just before the shot.
3. **Weaken all four legs first** without breaking any. Then finish them one after the other, so all four are broken within 22 seconds.
4. He falls for 10 seconds. His body opens after about 2, so get in place and hit it with everything. Step back before he rises. He gets up early if he has lost a quarter of his health.
5. If the lava is near, lead him over a pit: falling in costs him about 2,000 health a second.
6. In the second half, kill each void creature **far from yourself** with one ranged hit and walk away from the puddle. If you can't, run: one that fades after 12 seconds leaves nothing.
7. Hurt or out of potions? Leave the hall and heal. He waits 20 seconds, then regains only 3% every 5 seconds.
8. If you die, collect your tombstone, eat and place a new override on the circle where the console stood.
:::

Take everything from his chest. The [Void Idol](db:items/void-idol) is certain. The **Mortar Housing**, part of a legendary weapon, is in about one chest in four: keep it if you see it. The **Herald Void Neuron** has no use yet in this version, so just store it.

:::variant{when="mod:apostles-of-ambition"}
With your setup, the Mortar Housing is in about one chest in five. An **Advanced Extraction Log** is there 97% of the time: keep it.
:::

Done when: he's destroyed and you hold the Void Idol.
::::

::area[Back at your base]{ends="you return to Breaker's Reach"}

:::step{#44-sahabar-otherworldly kind=unlock priority=required est=10m at="Your merchants' rooms" learn="hb:07-base-and-merchants#merchants,hb:07-base-and-merchants#earning-coins"}
### House the Otherworldly Merchant
1. Build a closed room like the others: walls and a door, a bed, at most 64 tiles inside and one floor tile free.
2. Stand the **Void Idol** in it, leave, and come back after a short while.
3. Buy the [Schematic Parchment](db:items/schematic-parchment) for **5,000 coins**. You need it for the last legendary weapon.
4. Buy [the scanner](db:items/oblidra-the-void-lord-scanner) he sells for **500 coins**. It's for the next boss.
5. With 1,000 coins to spare, buy the **Relucite Smithing Table**. It makes the [Void-Fused](db:gear/void-fused-helmet) armour and more. The Metalcrafter's Table, also 1,000, makes only furniture and bridges.

Short of coins? Sell the valuables you found in the far north, such as **Geobot Legs** and **Disabled Datapads**. Never sell scepters, cards or weapon parts.

Done when: he has moved in and you own the Schematic Parchment and the scanner.
:::

:::step{#44-sahabar-colonel kind=unlock priority=required est=15m at="Your base, beside the transceiver" when="mod:apostles-of-ambition" learn="hb:20-railmen#how-it-starts"}
### Keep the Extraction Log and house the Colonel
You need to have found both the **Chronolith Beacon** and the **Advanced Extraction Log**. Neither is used up here, so keep both.

1. If the log wasn't in the machine's chest, open Relucite Chests as you find them (about 6% each) or [fight him again](step:45-credence-housing).
2. At your **Military Transceiver**, craft the **Improved Transceiver Blueprint** (10 Fiber).
3. Pick up the transceiver. Put it in your bag with 10 Scarlet Bars, 6 Copper Bars and 6 Ancient Gemstones.
4. Use the blueprint from your hotbar to build the **Improved Transceiver**.
5. Build a closed room with a bed and at least one free floor tile, and place the Improved Transceiver inside.
6. Leave the room and wait a moment. **Colonel Sonora** moves in and opens a shop. She can't be hurt while she lives there.

Don't use anything she gives you yet. A later phase covers the right order.

Done when: Colonel Sonora stands in her room.
:::
