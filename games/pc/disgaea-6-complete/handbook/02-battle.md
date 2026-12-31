---
id: 02-battle
title: "Battle"
summary: "Combos, team attacks, elements and weapon types, lifting and throwing, awards, and how EXP is shared."
---

## What it is

Your side takes a full turn, then the enemy does. You win when no enemies are left, including reinforcements.

Fights are won by **one big turn**. Everything below helps you pile more damage onto one target before it can answer.

## How it works

**A turn, in order**

1. Send units out of the Base Panel, up to **10** on the map.
2. Each unit can **move** once and **act** once: Attack, Special, Lift, Defend or Item.
3. Attacks wait in a queue. **Execute** plays them in the order you gave them.
4. After Execute, units that haven't acted can still go. So clear a path first, then send the rest through it.
5. Turn your units to face the enemy, then choose **End Turn**.

**Change gear before you give the order.** A unit can't re-equip once its action is in the queue.

**The prediction gauge.** When you pick a target, the bar at the top left shows the expected result. **Red** means the attack should kill. **Yellow** means it won't. It counts that attack alone, so a combo does better.

## Damage

An attack's stat fights the target's DEF (physical) or RES (spells). Then these multiply it:

| What | Effect |
|---|---|
| Combo | +10% damage and +10% accuracy for each hit before it, up to +200% damage |
| From the side | About ×1.2 |
| From behind | About ×1.4 |
| Higher ground | More damage, and less taken |
| Element or weapon resistance | A negative number adds damage, a positive one removes it |
| Team attack | Each ally who joins adds 5% of their ATK |
| Critical hit | Much more damage; [Professional](db:innocents/innocent-16) Innocents raise it further |

Bonuses of **different kinds** multiply each other. Bonuses of the same kind only add up. That's why a mixed set of [Evilities](hb:14-evilities#how-bonuses-combine) beats five that all say "attack".

## Combos

Several attacks on the **same target** in one Execute make a combo.

1. Queue weak hits first: ranged units, then supports.
2. Queue physical attackers next, from behind if you can.
3. Put your **strongest attack last**. With nine hits before it, it does 90% more damage.
4. Then Execute once.

A target that dies early wastes the attacks queued after it. On a crowd, split the queue: two or three hits on each enemy. On a boss, send everything at him.

Combos also fill the [Bonus Gauge](hb:04-bonus-gauge) faster.

## Team attacks

An ally standing **next to the attacker** may join in for free. It works for normal attacks and Specials, melee and ranged.

- The base chance is **30%**. Being in the **same squad** adds **30%**.
- Sharing a **weapon type** raises it too.
- The bill **Make Everyone Friends For a Day!** (50 Mana) sets it to **100%** for one map. Use it on a boss you can't quite kill.
- Move an ally beside your attacker before you queue the attack.

Enemies do the same to you. Kill or throw away one of a pair before they act.

## Elements and resistances

There are four elements: **fire, wind, ice and star**. The spell line called **Ice** is the ice element.

- Open an enemy's status screen and read its resistances. A **negative** number is a weakness: -50% means it takes half as much again.
- Weapons have the same list. An enemy can be weak to axes and shrug off swords.
- **Star** is rarely resisted. It's the safe choice when you don't want to check.

Common weaknesses:

| Enemy | Weak to |
|---|---|
| Warrior, Prinny | Fire |
| Thief | Ice |
| Samurai | Wind |

Bosses can differ, so look every time. The [class cards](db:classes) list every class's resistances.

Spells grow through five sizes. A mage learns the next at about these levels: **Mega** 500, **Giga** 2,000, **Omega** 8,000, **Tera** 20,000. Raising a spell at the Skill Shop widens its area. Staff mastery lengthens its reach.

## Weapon types

Match the weapon to the unit's highest weapon aptitude, then to the stat you're raising.

| Weapon | Raises | Good to know |
|---|---|---|
| Fist | ATK, SPD | Adds counter-attacks |
| Sword | ATK, some INT | The safe physical choice |
| Spear | ATK, DEF | For fighters who take hits |
| Bow | ATK, HIT | Ranged |
| Gun | HIT, SPD | Ranged. Raise **HIT** aptitude, not ATK |
| Axe | The most ATK, extra HP | Lowers HIT and SPD, so it misses more |
| Staff | INT, RES | For spells. Weak normal attacks |

A **Special uses the stat of the weapon you hold**. A mage with a gun hits with HIT, so check the weapon before you spend Karma.

[Weapon Mastery](hb:10-juice-bar) multiplies the item's stats: at **100** the weapon gives three times as much.

## Lift and throw

- **Lift** an adjacent ally, enemy or object, then **Throw** it up to the unit's throw range. A thrown ally can still move and act, so throwing is free movement.
- **Relay**: throw one unit to the next to cross the whole map in a turn.
- **Lift stack**: pile several units onto one, move the bottom one, then throw them off one by one. This crosses gaps and climbs cliffs.
- **Hold an enemy** and it can't act that turn. Your lifter takes damage for it, so use someone sturdy.
- **Hold a weak ally** to protect it from attacks.
- **Height** can block a throw. Stand higher, or build steps out of crates.
- **Prinnies explode** when thrown, hurting everything nearby.

## Counter-attacks and defending

Melee attackers get hit back. A unit with two or more counters can even counter a counter.

- Finish the enemy in one queue, or attack from range.
- [Counter Dodge](db:evilities/evility-121) avoids counters altogether.
- **Defend** cuts damage but takes two off the unit's counters. An **Armor Knight** who defends also takes hits meant for the units beside her.

## Status ailments

Each lasts up to **3 turns**.

| Ailment | Effect |
|---|---|
| Poison | Loses up to 20% of max HP each turn |
| Sleep | Can't act. Hits always land and count as critical |
| Paralysis | Can't move. SPD drops to 1, so it can't evade |
| Amnesia | No Specials. INT drops to 1 |
| Weaken | All stats -30%, and no EXP or Mana from the fight |
| Charm | Attacks its own side |

Cure them with **Fairy Dust** or the spell **Espoir**. Before a map full of one ailment, buy its **Vaccine** Evility at the Skill Shop. Each costs 1 point, such as [Charm Vaccine](db:evilities/evility-265).

They work for you as well. Paralyze an enemy before you steal from it.

## EXP and awards

Every unit you deployed gets the **same** EXP and Mana, whoever got the kills. Send out ten units every time.

The end of a stage hands out **awards** that multiply one unit's share:

| Award | EXP or Mana bonus |
|---|---|
| Second unit defeated | EXP +100% |
| Most heals | EXP +70% |
| Most support Specials | EXP +50% |
| Most throws | EXP +30% |
| Highest hit dealt | EXP +20% |
| Most kills | EXP +10% |
| Never moved | Mana +50% |
| Most objects destroyed | Mana +40% |
| Most chests opened | Mana +25% |
| Most defending | Mana +20% |
| Highest hit taken | Mana +20% |
| Most panels moved | Mana +10% |

If one unit lags behind, let it do the healing and the throwing.

## Using it effectively

- Kill healers and mages first, then whoever buffs the others.
- Bosses with stacking defenses lose to one big turn. Defend and buff on the first turn, then attack with everyone on the next.
- Wait just outside the enemy's reach. They come to you, and you strike first from behind.
- Open chests before the last kill: the stage ends at once.
- Keep one or two units inside the Base Panel until you know where reinforcements appear.

## Common mistakes

- Pressing Execute after every attack. Queue first, or there's no combo.
- Ending the turn with a weak unit in front, or with your back to the enemy.
- Throwing a unit across a gap it can't jump back over.
- Leaving slots empty. An idle unit in the back still earns full EXP.
- Trying one element on everything. If the number is small, read the resistances.
