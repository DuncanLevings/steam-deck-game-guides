# Bosses

Health is calculated from the game data for Very Hard (double Normal). Attack rules come from the code (dungeon.md, section 5). Tactics come from S020, S021 and S022.

| Boss | Very Hard health | Tactics known | Perfect kill |
|---|---|---|---|
| Golem King | 7,000 | Three attacks plus a harmless push. Watch shadows; roll the slime arm twice and its recall | Fist, rocks and slime arm can't be blocked |
| Carnivorous Mutae | 14,400 | Kill the spore plants, keep moving when it roots | Spores can be blocked, its body can't |
| Naja | 6,400 per segment (4), 1,600 head | Each segment has one attack. After a segment dies the head chases you | Hardest. S022: Fabric armour for speed, kill the square segment first, hold the shield with your back to a wall when the body splits |
| Energy Flux | 48,000 | Teleports between edge nodes after each attack | Blocking works in the code and in a Japanese guide; S021 says it doesn't |
| Fifth-door boss | 40,000, then 48,000 | Bow plus a melee weapon; roll the light pulses in phase 2 | No achievement |
| The Wanderer (DLC) | 282,581, twice | Spin with the big sword or keep away with the bow; hit him while his arm is stuck | No achievement |
| Evil Will (DLC) | 158,812 | See below, from the code | No achievement |

## Conflicts

- **Blocking Energy Flux:** settled 2026-12-30. The code, a Japanese guide and S031 agree that the shield stops its attacks; S031 names the dash as the one exception, which explains S021.
- **Rolling through the Golem King's slime arm:** S022 did it; the code reading left it open.
- **Emblem portal retry:** S022 had to force-close the game once before the portal stayed open. Settled 2026-12-30: S031 has three players using it; quitting to the menu once in town before walking back fixes the retry point.

## Evil Will (S001, EvilWillBehaviour and its prefab)

Not seen in play. Distances are game units; Will is about 16 wide. He hits for about 2,220 on Very Hard before armour (200 x 5.55 floor scale x 2).

- **Range 60 is the switch.** Beyond it he uses the bow or walks in. Inside it he uses the big sword, spins, or rolls at you and then shoots.
- **Bow:** only when you are straight above, below, left or right of him. He decides every 0.2 s, with a 30% chance to shoot each time. Standing off his lines stops it.
- **Special arrow:** drifts sideways to follow you. Any arrow breaks on a raised shield or a wall.
- **Sword combo:** keeps going while you stay inside 60, so stepping out ends it. It goes straight to the damage call, with no shield check found.
- **Spin:** four turns while chasing at speed 180, about Will's own run speed (185, less in steel). It bounces off walls. Roll through it and keep away until it ends.
- **Roll:** at most once every 5 s, toward you; an arrow follows.
- He almost never dodges your attacks (0.01%), and never because of a bow.

Plan: stay diagonal to him at range with the bow, step into line only to shoot, and punish the end of a combo or spin.

## Dimensional Wizard and Corrupt Dimensional Watcher (S001, behaviour classes)

Not seen in play.

- **Wizard:** alternates vanish and appear, teleporting to a random point. Two attacks, never the same one three times. Portal attack: falling bombs (two seconds idle, then a blast of radius 30) and rocks (hit on landing, stay about four seconds as obstacles). Sphere attack: the green orb reflects off walls, the red one re-aims at Will on every bounce. All of them use the shield check.
- **Watcher:** closes in, then picks a shotgun attack (several cone volleys, recoiling after each) or a charge. The charge ends in a crash into the wall, then an expanding slime ring.
