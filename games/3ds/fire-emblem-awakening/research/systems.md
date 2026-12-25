# Systems

## Battle

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-01 | Pair Up | Two units share a tile. The lead gets stats from the partner's class and own stats, and the partner is safe. Switch ends movement for that turn | S007 |
| SYS-02 | Partner's stats | +1 for each stat at 10 to 19, +2 at 20 to 29, +3 at 30 or more, on top of the class bonus. C or B support adds 1 to the class bonus, A or S adds 2 | S007, S009 |
| SYS-03 | Dual Strike | (lead Skill + partner Skill) / 4, plus 20, 30, 40, 50 or 60 for no support, C, B, A, S | S007 |
| SYS-04 | Dual Guard | (lead Def or Res + partner Def or Res) / 4, plus 0, 2, 5, 7 or 10. Uses Def against physical hits, Res against magic | S007 |
| SYS-05 | Adjacent allies | They add hit, avoid, critical and critical avoid by total support level, up to 12 levels | S007 |
| SYS-06 | Event tiles | Two on every map but the Endgame. Give EXP, weapon skill, an item, or a support point if paired | S007 |

## Growth

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-10 | Master Seal | Base class, level 10 or more, to an advanced class at level 1. 2,500 gold | S008, data |
| SYS-11 | Second Seal | From level 10 in a base class or any level in an advanced one, except that advanced classes under 10 may only pick base classes. Level returns to 1. 2,500 gold | S007, data |
| SYS-12 | Class skills | Base classes teach at levels 1 and 10, advanced at 5 and 15, special classes at 1 and 15 | S008, data |
| SYS-13 | Slower EXP | Class changes raise a hidden level count, which lowers EXP gain. Change as soon as the wanted skill is learned | S008 |
| SYS-14 | Forging | 8 points a weapon, 5 at most in one stat: +1 Mt, +5 Hit or +3 Crit each. Cost for one stat is 50, 150, 300, 500 or 750% of the weapon's price | S007 |
| SYS-15 | Tonics | One-map boosts, sold cheaply | S009 |
| SYS-16 | Barracks | After Chapter 4. One event every 2 real hours, 5 waiting at most: EXP, stats, items or support points | S007 |

## Supports and children

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-20 | Points needed for C, B, A, S | Fast 3, 8, 13, 18. Medium 4, 9, 14, 20. Slow 5, 10, 16, 22. Pairs that can't marry 4, 10, 18 | DAT-18 |
| SYS-21 | Earning points | Fighting with a partner 6/9, fighting beside another ally 2/9, healing or dancing 2/9, each Dual Strike or Guard 2/9. Barracks event, event tile while paired, Seed of Trust: 1 each | S007 |
| SYS-22 | Limit per map | A unit's best pair gains at most 3, the second 2, the third 1, the rest nothing. So a pair needs about 7 to 8 maps to reach S | S007, derived |
| SYS-23 | One marriage each | S support is one per unit, for good | S008 |
| SYS-24 | Chrom | At the end of Chapter 11 he marries automatically. **An S talk viewed before starting Chapter 11 settles it.** Otherwise he takes the free woman with the highest viewed rank, C or better; then the one closest to her next rank; then the order Sumia, Sully, Maribelle, Robin (f), Olivia. If nobody has C, Olivia wins with 2 points, about three fights beside him. With no points at all he marries a village maiden, and that Lucina has weaker inheritance. Same in the mod | Program code, S007 |
| SYS-25 | Children | Each mother's child, plus Lucina and Morgan. They open from Chapter 13. A child takes the last equipped skill of each parent, and stats from both | S007 |

## Money, renown, extras

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-30 | World map | Shops, skirmishes and wandering merchants open after Chapter 3. Merchants add a few items, sometimes at a discount, and can sell Master and Second Seals early | S009, data |
| SYS-31 | Renown | 10 a chapter, 10 a skirmish, 50 for a bonus unit. 33 rewards from 50 to 99,999, each once per file | S007, DAT-14 |
| SYS-32 | Renown carries over | A new file starts with the renown of the cleared file that has the most. **Run 1 feeds run 2** | S007 |
| SYS-33 | Avatar Logbook | Clearing the game stores a copy of Robin. Another file can hire it for gold after Chapter 3. It fights as a bonus unit: no real supports, no story role | S007 |
| SYS-34 | Double Duel, StreetPass | Need a second console. Left out | S007 |

## Paid DLC

| ID | System | Facts | Source |
|---|---|---|---|
| SYS-40 | Outrealm Gate | An island on the world map, open after Chapter 4. Every DLC map is played from there | S007 |
| SYS-41 | Replays | Maps can be played any number of times. Skill books come again on each clear; only one Silver Card per file | S007 |
| SYS-42 | Order | Champions of Yore 1, 2 and 3 had to be cleared in order in the Japanese version. The US version probably has no such rule; the sources differ. Playing them in order is safe either way | S007, S017 |
| SYS-43 | Legendary characters | 17 in all, hired as bonus units. Most need one clear. Est, Catria, Palla and Katarina have extra conditions (`stages-9.md`) | S007 |
| SYS-44 | Grinding maps | The Golden Gaffe gives gold, EXPonential Growth gives EXP, Infinite Regalia gives legendary weapons. Safe use on Lunatic: `stages-8.md` | S007, DAT-1B |
| SYS-45 | Dread Fighter, Bride | Classes for men and women, from the Dread Scroll and Wedding Bouquet. They teach Resistance +10 and Aggressor, or Rally Heart and Bond | S007, DAT-1B |
| SYS-46 | Skill books | All Stats +2, Paragon (double EXP), Iote's Shield, Limit Breaker (+10 to every cap) | S007, DAT-1B |

## Exploit check

- Normal play, all allowed: Pair Up, Second Seal class chains, Nosferatu, Galeforce, Rescue staff EXP, the Logbook, renown carry-over, restarting a map for better Lunatic+ skill rolls, replaying DLC maps for gold and EXP.
- Not used: moving the system clock for Barracks events. It works around the game's own timer.
