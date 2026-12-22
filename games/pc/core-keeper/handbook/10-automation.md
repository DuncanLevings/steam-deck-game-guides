---
id: 10-automation
title: "Automation"
summary: "Power, drills, belts and arms for steady ore."
firstSeen: 05-forgotten-ruins
---

Walls run out of ore, but the big **ore boulders** hold 1,800 ore each. No pickaxe can break one: only a powered drill gets the ore out. A small drill site gives you more bars than hours of digging, so build one as soon as you have tin.

Three workbenches hold the parts:

| Workbench | Made at | Materials |
|---|---|---|
| [Electronics Table](db:items/electronics-table) | Copper Workbench | 8 Wood, 8 Copper Bars |
| [Automation Table](db:items/automation-table) | Tin Workbench | 5 Copper Bars, 8 Tin Bars |
| [Advanced Automation Table](db:items/advanced-automation-table) | Octarine Workbench | 20 Octarine Bars, 15 Scarlet Bars |

## Power and wires

Power is only on or off. Nothing burns fuel, and more machines don't use more power. What counts is **distance**: each source reaches a set number of tiles, counted along the wire and through machines that touch.

| Source | Reach | Works |
|---|---|---|
| [Electricity Generator](db:items/electricity-generator) | 25 tiles | Always |
| Lever | 13 tiles | While switched on |
| Pressure plate, pedestal | 13 tiles | While something stands or lies on it |
| Sensor | 8 tiles | While it detects something |

- **Wire** costs 1 Copper Bar. Lay it from the source to the machine. If the far end is dead, put another generator there.
- **Cross circuit:** lets two wires cross without joining.
- **Delay circuit:** passes the signal on a second later.
- **Logic circuit:** passes power only when exactly two of its three inputs are on.

**Everything stops when you're more than about 100 tiles away**: machines, furnaces, pots, crops and incubators. Nothing is lost, but nothing catches up either. Build drill sites within 100 tiles of a place where you spend time, such as your base, a fishing spot or a boss arena.

## Ore drills

1. Find an ore boulder. It covers 2 × 2 tiles, so up to **eight** drills fit around it, two on each side.
2. Place drills so they **face** the boulder, then connect them to a generator.
3. The ore drops out **behind** each drill. Put a belt there, or pick it up by hand.

| Drill | Made at | Materials | Mining damage |
|---|---|---|---|
| [Crude Drill](db:items/crude-drill) | Automation Table | 8 Tin Bars | 30 a second |
| [Drill](db:items/drill) | Automation Table | 10 Iron Bars, 10 Scarlet Bars | 60 a second |

Drills on the same boulder speed each other up. Start with a tin or iron boulder near your base, then keep one site for each new metal.

::callout[A running drill pulls you in and hurts you. It also breaks whatever stands in front of it, chests included. Switch the power off before you work on a site.]{type=danger}

**Wood without trees.** Watered root seeds keep spreading every few minutes. Point drills at the ground the roots grow into, but never let a drill touch the seed itself.

## Moving and smelting

| Part | Materials | What it does |
|---|---|---|
| [Conveyor Belt](db:items/conveyor-belt) | 2 Tin Bars | Moves items one tile a second, without power. It carries creatures too |
| [Conveyor Belt Splitter](db:items/conveyor-belt-splitter) | 2 Tin Bars, 1 Scarlet Bar | Shares items between paths |
| [Robot Arm](db:items/robot-arm) | 5 Iron Bars, 5 Scarlet Bars | Takes from the tile in front and puts it on the tile behind, in a straight line. Put a sample item in it to move only that item |
| [Item Collector](db:items/item-collector) | 5 Scarlet Bars, 5 Octarine Bars | Picks up loose items in a 5 × 5 area in front and fills a chest or machine with them. It never empties a machine |

**A simple line:** drills → belt → robot arm → furnace → robot arm → chest. The first arm feeds the furnace and the second one takes the bars out.

Furnaces need no power, only ore:

| Furnace | Smelts |
|---|---|
| [Furnace](db:items/furnace) | Copper, tin, iron |
| [Smelter Kiln](db:items/smelter-kiln) | Also gold, scarlet and octarine |
| [Fury Forge](db:items/fury-forge) | Also galaxite and later metals |

The Fury Forge covers 2 × 2 tiles and takes about 27 seconds a bar. One forge needs over 13 hours for a full boulder, so build several.

**Farm helpers.** The Sprinkler is made at the Automation Table, the other two at the Advanced Automation Table:

- **[Sprinkler](db:items/sprinkler):** waters a 5 × 5 area without power.
- **[Robot Farm Arm](db:items/robot-farm-arm):** harvests ripe crops. It gives no seeds back and no golden crop bonus, so harvest by hand when you want those ([Farming](hb:08-farming-and-animals)).
- **[Seed Extractor](db:items/seed-extractor):** turns one crop into two seeds.

:::variant{when="mod:auto-farmer-npc"}
Your setup also has a farm worker who harvests and replants for you. See [Helper mods](hb:23-helper-mods#automation).
:::

## Enemy farms

Enemies appear on their own kind of ground, for example slimes on slime ground. You can use this to collect materials without hunting.

1. **Pick a spot away from your walls**, but within 100 tiles of somewhere you stay for a long time, such as your base or a fishing spot.
2. **Lay the right ground.** The world is checked in 16 × 16 squares. About 13 tiles of one ground type in a square is already enough for most enemies, and more adds little.
3. **Leave the ground bare.** Any object on a tile stops enemies appearing there. They also never appear within 6 tiles of you or 12 of the Core.
4. **Kill them with [Spike Traps](db:items/spike-trap)** (1 Tin Bar each). Spike Traps hurt enemies only, never you.
5. **Clear up.** Each square gets a new chance every 15 to 22 minutes, and enemies left alive lower it.

A belt can carry the enemies to the traps and the drops to a chest. End the belt in a closed lane and pass the drops through the wall with a robot arm, so no creature ever rides into your base.

## Common mistakes

- **Wire that is too long.** A drill that won't start usually lies past the source's reach.
- **Arms at an angle.** A robot arm never works diagonally.
- **Leaving the area.** Beyond about 100 tiles the machines stop. That's normal, and nothing is lost.
- **Throwing things in the wrong machine.** The Shredder gives part of the materials back. The Incinerator destroys items for good.
