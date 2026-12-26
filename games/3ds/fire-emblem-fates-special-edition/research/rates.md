# Rates and budgets

Lunatic unless a line says otherwise. `code`, `data`, S010, S012 and (inf.) as in `systems.md`. The mod keeps every table here except where noted.

## Overview

| ID | Grind | Rate | Budget |
|---|---|---|---|
| RAT-01 | Marriage, fast pair (14 points) | 3 a map at most | 5 maps |
| RAT-02 | Marriage, medium pair (16) | same | 6 maps |
| RAT-03 | A+ after A, fast / medium | same | 3 / 4 more maps |
| RAT-04 | Seed of Trust | 1 extra point a use, outside the cap | Saves a map for every 3 used. The mod sells them at 500 gold, stock 3 / 5 / 10 |
| RAT-05 | Dragon Vein Points | 1 a battle won | About 38 a file (Birthright, Conquest), 46 (Revelation) |
| RAT-06 | All castle recruits, original | About 6 points a route | Fits easily. With the mod 0 |
| RAT-07 | Gold: Ghostly Gold | About 69,000 in 15 groups if all die, half that for a normal run | `Ghostly Gold` below |
| RAT-08 | Experience: Boo Camp | 35 enemies, about 950 experience between equals | `Boo Camp` below |
| RAT-09 | Private Quarters, Love Bracelet | 20 sessions, two a castle day | About 10 castle days |
| RAT-10 | Prisoner by persuasion | 1 point an attempt, score / 5 attempts | Low-stat captive: 1 to 3. Late one with five skills: 10 or more |
| RAT-11 | Scouting (Birthright, Revelation) | 1,000 + 80 x level gold | 1,480 at level 6, 2,600 at 20, 4,200 at 40 |
| RAT-12 | 80 visit and 80 battle rewards | Need other players | Not reachable offline |

Supports count only maps where the pair fights together and hits the cap: six pair actions for a point, so 18 for all three. Two fights with the partner attached make one point.

## Experience for one fight, Lunatic

A kill pays the damage part **and** the kill part. "Gap" = enemy level minus own level, both with hidden levels, own level capped at 40.

| ID | Gap | -6 or less | -5 | -4 | -3 | -2 | -1 | 0 | +1 | +2 | +3 | +5 | +10 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| RAT-20 | Damage only | 0 | 1 | 2 | 4 | 7 | 9 | 10 | 10 | 10 | 10 | 10 | 10 |
| RAT-21 | Kill, in all | 1 | 3 | 8 | 13 | 19 | 25 | 30 | 33 | 36 | 39 | 45 | 60 |
| RAT-22 | Hard, kill in all | 1 to 5 | 7 | 12 | 17 | 22 | 26 | 30 | more | more | more | more | more |
| RAT-23 | Normal, kill in all | 1 to 10 | 12 | 16 | 20 | 23 | 26 | 30 | more | more | more | more | more |

Source: code 52d418, 52e184, 36bf98 and the decoded tables. Hard and Normal also raise the damage part above gap 0; Lunatic doesn't.

- **RAT-24** Bosses pay the kill part again, 20 more at most. A capture pays about half the kill part more, 10 at most. The capture reading is (inf.).
- **RAT-25** On Lunatic, hitting the same enemy again and again fades to nothing.
- **RAT-26** Staff use: the item's value minus 10 at level 1, down to minus 26 at level 40, never under 1. Heal starts at 25, Mend 30, Freeze 35, Rescue 35, Silence and Enfeeble 40, Entrap 50, Fortify 70. Freeze and Rescue are the good early source. Hard loses 5 less, Normal 10 less.
- **RAT-27** Song: 17 at level 1, 10 from level 21, the same on all difficulties.
- **RAT-28** Early promotion costs five phantom levels at level 10, so an advanced level 1 unit earns like level 15 or 16. Against a level 15 enemy that is about 27 a kill.

## Story money, Lunatic

Marked drops, chests and village gifts in the map data. No scouting, no DLC, no sales. Thieves that escape with a chest take the money along.

| ID | Route | Chapters | Total |
|---|---|---|---|
| RAT-30 | Birthright | Ch 6 5,000; 7 12,000; 9 7,000; 12 3,000; 13 19,000; 15 6,000; 16 22,000; 17 15,000; 20 5,000; 22 8,000; 23, 24 and 25 10,000 each | 132,000 |
| RAT-31 | Conquest | Ch 6 3,000; 8 10,000 at best; 9 3,000; 10 10,000; 12 5,000; 13 5,000; 14 10,000; 16 10,000 less 300 a turn; 17 5,000; 18 10,000; 19 5,000; 20 10,000; 22 5,000; 23 10,000; 25 10,000; 26 20,000 | up to 141,000 |
| RAT-32 | Revelation | Ch 6 5,000; 7 5,000; 9 10,000; 10 5,000; 19 20,000; 23 10,000; 24 10,000 | 65,000 |
| RAT-33 | Paralogues | 16 5,000; 19 500 for each villager saved; 22 3,000 | Conquest side |
| RAT-34 | Conquest Chapter 8 | One village visited pays 1,000, two 5,000, three or more 10,000 | Visit three |

- **RAT-35** Conquest with the mod is lower early: 41,000 instead of 46,000 before Chapter 16 (`stages-4.md`). Full mod totals belong to the mod's stage notes.
- **RAT-36** Revelation has the least story money and the largest army. It must lean on challenges for experience and on Ghostly Gold for gold, or keep a small team.
- **RAT-37** Gold Bars sell for 300. Eleven drop in Conquest Chapter 27, too late to spend.

### What it buys

| ID | Purchase | Original | Mod |
|---|---|---|---|
| RAT-40 | Master, Heart, Partner, Friendship Seal | 2,000 | 2,000 |
| RAT-41 | Eternal Seal | 12,000 | 5,000 |
| RAT-42 | Steel / Silver weapon | 2,000 / 4,000 | 1,500 / 2,000 |
| RAT-43 | Brave, Venge, Spy weapon | 8,000, one at shop level 3 | stock differs |
| RAT-44 | Stat booster | 10,000, one of each at level 3 | see shop data |
| RAT-45 | Tonic | 150 | 250 for HP, Str, Mag, Spd, Def |
| RAT-46 | Eight tonics for one unit | 1,200 | about 1,700 |
| RAT-47 | Generic Einherjar | from 1,500 | same |

A master-seal round for 12 units is 24,000 gold: close to a fifth of the Birthright or Conquest money, more than a third of Revelation's. Master Seal stock is 2, then 7 at shop level 2, unlimited at level 3, so upgrade the Rod Shop or Staff Store at Chapter 13.

## DLC maps from their own data

All repeat without limit. Enemy strength follows story progress, not the number of visits.

### Ghostly Gold (E001)

- **RAT-50** Eight turns. Gold only from enemies you kill. Ten starters worth little, then groups at the end of turns 1 to 7: 2, 1, 2, 2, 2, 3 and 3 groups, so 15.
- **RAT-51** Sixteen kinds of group. One pays 3,000 to 6,000, 4,625 on average. **15 groups are worth about 69,000** at equal odds. The odds were not decoded, so this is an estimate.
- **RAT-52** Runners leave by the map edge. Plan on half, about 35,000 a run (inf.).
- **RAT-53** New groups wait while more than 14 enemies stand on Lunatic, so a slow team sees fewer.
- **RAT-54** No experience on Conquest. Normal experience on Birthright and Revelation (SYS-136).
- **RAT-55** Two runs right after Chapter 7 cover a route's seals. That much gold makes money a non-issue on every route, so the guide should offer it as an option, not build on it.

### Boo Camp (E002)

- **RAT-60** Ten Faceless at the start and 25 in waves: 35 in all. Normal experience on **every** route, the only repeatable experience on Conquest.
- **RAT-61** They walk to an exit. Escaped ones pay nothing.

| ID | Story progress | Enemy levels | Own level 5 under the middle one | Equal | 2 above | 4 above |
|---|---|---|---|---|---|---|
| RAT-62 | before Ch 13 is cleared | 5, 8, 9, 9, 10, 11 | 44 a kill | 27 | 18 | 9 |
| RAT-63 | after Ch 13 | 9 to 15, middle 13 | 44 | 27 | 18 | 9 |
| RAT-64 | after Ch 17 | 15 to 21, middle 19 | 44 | 27 | 18 | 9 |
| RAT-65 | after Ch 21 | 23 to 29, middle 27 | 44 | 27 | 18 | 9 |
| RAT-66 | after Ch 26 | 33 to 39, middle 37 | 44 | 27 | 18 | 9 |

- One full run is about 950 experience for units of equal level: nine level-ups to share. For units five levels below, about 1,540: fifteen. Four levels above, 300: three.
- The table assumes the six enemy kinds are equally common. The real mix was not decoded. Fights that don't kill add a little.
- **The map moves in five steps.** Just before Chapters 13, 17, 21 and 26 are cleared it is at its easiest for your team; just after, it pays most.

### Museum Melee (E003)

- **RAT-70** No gold. Five locked chests plus one item from each captain, at random from pools that include Master, Heart, Partner and Friendship Seals and, rarely, an Eternal Seal, or a stat booster. Odds not decoded.
- **RAT-71** No experience on Conquest, normal on the others.
- **RAT-72** Opening the chests needs Locktouch or keys. The boss and thieves race you for them.
- **RAT-73** Ends when the boss falls or escapes, so kill her last.

## Offspring Seal

| ID | Next chapter | Progress level |
|---|---|---|
| RAT-80 | 18 | 22 |
| RAT-81 | 19 | 24 |
| RAT-82 | 20 | 26 |
| RAT-83 | 21, 22, 23 | 28, 30, 32 |
| RAT-84 | 24, 25, 26 | 34, 36, 38 |
| RAT-85 | 27 and Endgame | 40 |

Progress level 24 means advanced level 4, and so on. Source: chapter data; S010 and S012 for the rule. The step from Chapter 18 to 19 is where the seal first comes.

## Castle clock

Six real hours or one battle move the day on. Four slots make a castle day, so four battles, or 24 hours, refill both crops. Offline and with a map a session, count on one harvest of each kind every four maps, and spend minerals on +1 and +2 only.

**Time per map** is a planning budget: 30 to 60 minutes on Lunatic, up to 90 on late Conquest, restarts not counted. No sourced figure.
