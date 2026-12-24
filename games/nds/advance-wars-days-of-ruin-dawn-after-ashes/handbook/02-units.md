---
id: "02-units"
title: "Units and combat"
summary: "What each unit does, how damage works, and what beats what."
---

## Unit roles and counters

Every price, range and damage number is in the [unit list](db:units). These are the ideas behind it.

- **[Infantry](db:units/unit-1)** capture and block tiles. **[Mechs](db:units/unit-2)** also hurt vehicles and beat other foot soldiers. **[Bikes](db:units/unit-3)** capture and cover open ground fast.
- **[Recons](db:units/unit-4)** kill foot soldiers almost in one hit, and see far.
- **[Tanks](db:units/unit-7)** are the backbone: cheap, fast and good against most things.
- **[Medium Tanks](db:units/unit-8)** beat Tanks. **[War Tanks](db:units/unit-9)** move 5, kill a Tank in one hit and barely notice Artillery (20%) or Rockets (30%).
- **[Anti-Tanks](db:units/unit-26)** are the answer to War Tanks: 60% from up to 3 tiles away. They move 5, and foot soldiers kill them.
- **[Artillery](db:units/unit-10)** and **[Rockets](db:units/unit-11)** hit from a distance and can't be hit back.
- **[Anti-Air](db:units/unit-6)** shreds copters and foot soldiers, but a Bomber survives one hit (60%). **[Missiles](db:units/unit-12)** kill any aircraft in one hit, from up to 6 tiles.
- **[Bombers](db:units/unit-15)** and **[B Copters](db:units/unit-18)** punish an army with no Anti-Air. **[Fighters](db:units/unit-14)** clear the sky.

When you don't know what to build, build Tanks with Artillery behind them and Infantry in front.

## Ships

- **[Battleship](db:units/unit-20)**: hits 3 to 5 tiles away, and may move first. The strongest unit near water.
- **[Submarine](db:units/unit-22)**: sinks Battleships and Landers. It can dive to hide.
- **[Cruiser](db:units/unit-23)**: hunts Submarines and aircraft. Its gun also sweeps the coast: 110% to Infantry, 45% to a Tank.
- **[Carrier](db:units/unit-21)**: shoots aircraft next to it, and Missiles far away. Its gun does 80% to Infantry and 40% to a Tank. It also builds Seaplanes.
- **[Gunboat](db:units/unit-25)** and **[Lander](db:units/unit-24)** carry troops. A Gunboat's one missile is a cheap way to finish a ship.

Guns on land do little to big ships. Use Submarines, Battleships, Bombers and Seaplanes.

## How damage works

Each pairing has a **base damage** in percent. 100% is a full-health unit (10 HP). Then:

1. Multiply by the attacker's health. A unit with 5 HP does half damage.
2. Attack bonuses raise it: unit level, a commander's zone, Com Towers.
3. The defender's terrain stars, level and zone lower it.
4. Luck adds 0 to 10 points.

What this means in play:

- **Hit first.** The defender strikes back with what it has left, so a strong first hit makes the reply weak.
- **Order your attacks.** Units that take no reply fire first, units that do take one finish the job.
- **Kill, don't spread.** One dead enemy can't shoot. Two half-dead ones can.
- The game shows the expected damage before you confirm. Check it every time.

Most vehicles have two weapons. The main gun has limited **ammo**, often only 5 or 6 shots. The machine gun never runs out, but does little to tanks and almost nothing to ships.

## Direct and indirect attacks

**Direct** units attack the tile next to them and may move first. The defender strikes back if it can.

**Indirect** units fire over a distance and take no reply:

- Artillery reaches 2–3 tiles, Rockets 3–5, Missiles 3–6.
- They can **move or fire**, never both in a day. The Battleship is the exception.
- They can't hit the tile next to them, and can't strike back.

So a gun needs a wall. Put a tough unit in a gap one tile wide with an Artillery behind it. The **Anti-Tank** breaks the pattern: it reaches 1–3 tiles and does strike back at a neighbour.

Against enemy guns, press **B** to see their reach and stop one tile outside. Next day, rush in with a fast unit.

## Unit levels

Each kill raises the unit that made it by one level, up to three.

- **Level 1**: +5% attack. **Level 2**: +10% attack.
- **Veteran**: +20% attack and +20% defence.

Give kills to one or two units that will survive. When two units join, the better level is kept.

## Transport, supply and joining

- **[Rig](db:units/unit-13)**: carries one foot unit, and refills fuel and ammo for its neighbours at the start of your turn. On long maps it's your most valuable cheap unit.
- **[T Copter](db:units/unit-19)** carries one foot unit over anything. A **Lander** carries two ground units, a **Gunboat** one foot unit.
- **Fuel**: ground units only use it when they move. Aircraft and ships use it every day and are lost when it runs out.
- **Join**: move a hurt unit onto another of the same type to merge their HP, up to 10.
- **Temporary bases**: a Rig has material for two. Stand it on a plain for a **temporary airport**, or on a beach for a **temporary port**. They refuel, rearm and repair, but build nothing.

## How the computer fights

- It goes for the hits that hurt you most, and often for whoever is **capturing**.
- It pulls hurt units back to repair, joins damaged ones and puts commanders in useful units.
- Its Bombers attack boldly, its Fighters keep their distance.
- It still takes **bait**. A cheap or well-covered unit just inside its reach draws it into your guns.

So don't count on the enemy standing still. Plans in this guide are exact for the first days, then they give you targets.
