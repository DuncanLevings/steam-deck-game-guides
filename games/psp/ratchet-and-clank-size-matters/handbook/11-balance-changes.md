---
id: 11-balance-changes
title: "What the balance codes change"
summary: "The Size Matters balance (PSP port): weapon damage per planet for eight weapons, the separate final boss code, what stays normal, and what the PS2 original changes that this port doesn't."
when: mod:balance
---

## What it is

The **Size Matters balance (PSP port)** is a PPSSPP cheat file, version 0.1, not yet tested in play. It carries over the weapon-damage half of "Size Matters Update 1.03", a fan balance patch by usernamecipher for the PS2 version of this game (GPL-3.0). The PS2 and PSP versions share the same weapon damage table, entry for entry, so the damage values port directly. Nothing else does yet ([Not ported](#not-ported)).

Install and switch-on steps are in [setup](step:00-setup-balance-cheats).

## How it works

- **One code per planet.** Each of the nine codes checks that its own planet is loaded and that the damage table is where it expects, then rewrites that planet's V1 to V4 damage values. Anywhere else it writes nothing, so all nine can stay on together.
- **Memory only.** The values live in memory while the planet is loaded. Nothing goes into a save; load a save with cheats off and the game is normal.
- **Switching a code off** doesn't restore normal damage straight away: the normal values come back the next time the planet loads.
- **If the codes don't take effect,** they found no match and wrote nothing. That can't harm the game or a save. The Concussion Gun check on Ryllus shows it ([the check](step:02-ryllus-arrival)).
- **Damage only.** Enemy health, enemy damage, experience, prices, ammo and bolts are all unchanged.

## Weapon damage by planet

Damage per hit, V1 / V2 / V3 / V4. "Later planets" means Kalidon, Dreamtime, Medical Outpost Omega, Challax, Dayni Moon, Inside Clank and Quodrona.

| Weapon | Where | Normal | With the codes |
|---|---|---|---|
| Lacerator | Pokitaru | 1 / 3 / 5 / 4 | 1 / 2 / 3 / 6 |
| Lacerator | Ryllus | 1 / 3 / 5 / 4 | 1 / 1.25 / 2 / 4 |
| Lacerator | later planets | 1 / 3 / 5 / 4 | 1 / 1.25 / 3 / 5 |
| Acid Bomb Glove, impact | Pokitaru | 2.5 / 5 / 10 / 12 | 4 / 6 / 8 / 10 |
| Acid Bomb Glove, impact | every other code | 2.5 / 5 / 10 / 12 | 3 / 4.5 / 6 / 7.5 |
| Concussion Gun | every code | 4 / 8 / 12 / 16 | 13 / 17 / 22 / 28 |
| Bee Mine Glove | Medical Outpost Omega onwards | 9.6 / 19.2 / 28.8 / 38.4 | 30 / 40 / 50 / 60 |
| Sniper Mine | Challax onwards | 21 / 32 / 43 / 54 | 70 / 75 / 80 / 90 |
| Shock Rocket | Dayni Moon, Inside Clank | 48 / 32 / 45 / 60 | 50 / 55 / 60 / 70 |
| Shock Rocket | Quodrona | 48 / 32 / 45 / 60 | 15.2 / 17.2 / 19.2 / 21.2 |

Three weapons deal damage every tick while they touch an enemy. Their values are per tick:

| Weapon | Where | Normal | With the codes |
|---|---|---|---|
| Acid pools | Pokitaru | 0.05 / 0.1 / 0.2 / 0.4 | 0.25 / 0.5 / 0.8 / 1 |
| Acid pools | every other code | 0.05 / 0.1 / 0.2 / 0.4 | 0.09 / 0.19 / 0.3 / 0.38 |
| Scorcher | Ryllus onwards | 0.53 / 0.8 / 1.07 / 2.13 | 1 / 1.5 / 2 / 3 |
| Laser Tracer | Quodrona | 5 / 7.2 / 10.2 / 13.3 | 59.5 / 68 / 76.5 / 102 |
| Laser Tracer | Medical Outpost Omega (V4 only) | 13.3 | 102 |

What this means in play:

- **The Concussion Gun** becomes a strong weapon from the moment you buy it, and the **Bee Mine Glove** and **Sniper Mine** hit between about 1.5 and 3 times as hard (the biggest gain at V1).
- **The Laser Tracer** on Quodrona is the biggest change: about 8 to 12 times normal. If the PS2 version ticks at a different rate, the PSP result could be about twice as strong as the patch intended. To be confirmed while playing.
- **The Lacerator** V2 and V3 and the **Acid Bomb Glove**'s V3 and V4 impact get weaker; the Lacerator V4 gets a little stronger on most planets.
- **Quodrona's Shock Rocket** is much weaker than normal. The PS2 patch's own notes describe stronger values, but it writes these, so the port copies what it writes.

## The final boss code

The last code, :spoiler[Quodrona: Otto boss fight damage], replaces the Quodrona code for the final boss only. The PS2 patch switches it on by itself from the boss's health; on the PSP that health has no fixed place in memory, so you switch it by hand ([story finale](step:14-quodrona-finale-otto), [Challenge Mode finale](step:27-cm1-finale-otto)).

| Weapon | With the fight code |
|---|---|
| Lacerator | 1 / 1 / 2 / 4 |
| Acid Bomb Glove, impact | 2 / 3 / 4 / 5 |
| Acid pools (per tick) | 0.13 / 0.25 / 0.4 / 0.5 |
| Concussion Gun | 10 / 15 / 20 / 25 |
| Scorcher (per tick) | 1 / 1.5 / 2 / 3 |
| Shock Rocket | 35 at every level |
| Bee Mine Glove | 15 / 20 / 25 / 30 |
| Laser Tracer (per tick) | 3 / 5 / 6 / 8 |

The Sniper Mine has no value in the fight code, so it keeps the Quodrona code's numbers. Most of the weapons the boss plans use come out weaker than normal here, so the fight runs longer than with no codes at all.

## What stays the same

- **Titan weapons (V5 to V8)** and the **RYNO**: normal damage everywhere. Challenge Mode fights with Titans play as written.
- **Agents of Doom, Suck Cannon, Mootator and Static Barrier**: no changes.
- **Metalis** has no code, and neither do the Giant Clank, Skyboard, Clank and treehouse levels.
- **Enemies, bolts, crates, the multiplier, experience, prices and ammo**: unchanged.

This guide's boss plans, readiness checks, time budgets and farm rates are written for the normal game. With the codes on, most fights go faster than the steps say; the final boss is the exception.

## Not ported

The PS2 patch also changes things this port can't reach yet, because their place in the PSP game wasn't found from the disc:

- Fire rate of the Lacerator and Shock Rocket, and the Concussion Gun's delay between shots.
- Heli-Pack climbing and forward speed.
- The Giant Clank laser on Metalis (four times normal on PS2).
- A Ryllus door that opens itself after a short wait.
- A hint during the final boss fight that your ammo was refilled.

So with the codes on you get the PS2 patch's damage values with the PSP game's normal handling, fire rates and Heli-Pack.
