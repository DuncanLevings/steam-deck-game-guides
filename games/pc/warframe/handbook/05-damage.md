---
id: 05-damage
title: "Damage"
summary: "Which damage to use on which enemy, how elements combine, and how to get through armour."
---

## Damage types

Every weapon deals one or more **damage types**. Each enemy group is weak to some (**1.5 times** damage) and may resist one (**half** damage). Everything else is normal.

| Enemy | Use | Avoid |
|---|---|---|
| Grineer | Impact, Corrosive | none |
| Corpus | Puncture, Magnetic | none |
| Infested | Slash, Heat | none |
| Infested on Deimos | Blast, Gas | Viral |
| Corrupted (the Void) | Puncture, Viral | Radiation |
| Kuva Grineer | Impact, Corrosive | Heat |
| Corpus Amalgams | Electricity, Magnetic | Blast |

Later groups, hidden until you want them:

- :spoiler[Sentients: use Cold or Radiation, avoid Corrosive.]
- :spoiler[Narmer: use Slash or Toxin, avoid Magnetic.]
- :spoiler[Zariman enemies: use Void.]
- :spoiler[The Murmur: use Electricity or Radiation, avoid Viral.]
- :spoiler[Scaldra: use Impact or Corrosive, avoid Gas. Techrot: use Gas or Magnetic, avoid Cold.]
- :spoiler[Anarchs: use Impact or Electricity, avoid Radiation.]
- :spoiler[Fornax Drowners: use Cold or Electricity, avoid Toxin. Sump Dazannah: use Impact or Tau, avoid Radiation.]

**In short, for the star chart:** Corrosive for Grineer, Magnetic for Corpus, Heat for Infested. Viral is good almost everywhere, because its status effect raises all damage to health.

**Physical types** are Impact, Puncture and Slash. A mod for one only strengthens what the weapon already has. It can't add a type the weapon lacks.

Update 45 made many physical mods much stronger. Several that gave +90% now give +150%. They still only help a weapon that deals mostly that type.

## Combining elements

Mods can add four basic elements to any weapon: **Heat, Cold, Electricity, Toxin**. Two different ones on the same weapon **merge**:

- **Corrosive:** Electricity + Toxin
- **Viral:** Cold + Toxin
- **Magnetic:** Cold + Electricity
- **Radiation:** Heat + Electricity
- **Gas:** Heat + Toxin
- **Blast:** Heat + Cold

**Slot order decides what merges.** The game reads mods from the top left, along the row, then the second row. The first two basic elements merge, then the next two. If the weapon has an element of its own, that one usually joins last.

**Example:** you want Viral and Heat. Place Cold, Toxin, then Heat. If you place Heat, Cold, Toxin instead, you get Blast and Toxin.

**Always check:** the damage list beside the weapon in the Arsenal shows the finished result. If it isn't what you wanted, swap two mods.

**Tau** is a later element that doesn't merge with the other four. With physical mods it makes three new types. :spoiler[Impact + Tau is Bind, which pulls nearby enemies to the one you kill. Puncture + Tau is Marrow, which sends part of the damage you take to the enemy. Slash + Tau is Rend, which makes enemies drop health and energy orbs.] Each costs two mod slots, so treat them as experiments and not as an upgrade everyone needs.

## Critical hits and status

Look at two numbers on a weapon: **critical chance** and **status chance**. Build for the one that is already high.

**Critical hits** multiply a shot's damage.

- Mods multiply the weapon's **own** chance. A weapon with 30% and a +150% mod reaches 75%. One with 5% reaches only 12.5%, so critical mods are wasted on it.
- Above 100%, every hit is critical and some are stronger again.
- Add critical chance and critical damage together. One without the other does little.
- Hits to the head usually do 3 times the damage, and more on a critical.

**Status** is a chance to add an effect. A weapon picks the effect according to its damage: the type with the largest share appears most often. Above 100%, each hit gives more than one.

| Status | What it does |
|---|---|
| Slash | Bleeding that **ignores armour** |
| Toxin | Poison that **ignores shields** |
| Viral | Health takes +100% damage, up to +325% |
| Magnetic | Shields take +100% damage, up to +325%, and stop refilling |
| Corrosive | Removes 26% of armour, up to 80% at 10 stacks |
| Heat | Burns, and removes up to half of armour |
| Cold | Slows by 50% or more. At 10 stacks it freezes |
| Electricity | Damages and stuns everyone within 3 m |
| Radiation | Enemies fight each other |
| Blast | Explodes after a moment, and harder at 10 stacks |
| Gas | A poison cloud, 3 m wide and growing |
| Puncture | The enemy deals 40% less damage, up to 80% less |
| Impact | Staggers, and makes finishing moves possible sooner |

**A simple plan that works for a long time:** one weapon that spreads statuses quickly, and another that hits hard on weakened targets.

## Faction mods

A **faction mod** raises all your damage against one enemy group: **30%** at full rank, and **55%** for the Primed one. It multiplies everything else you have, so on a weapon with its basic mods done it's often the best next mod.

| Weapon | Mod name starts with |
|---|---|
| Rifle, bow, sniper | **Bane of** |
| Shotgun | **Cleanse** |
| Pistol | **Expel** |
| Melee | **Smite** |

- **Bleeding, poison and burning get the bonus twice.** That makes 1.3 into 1.69, and Primed 1.55 into 2.4.
- They exist for Grineer, Corpus, Infested, Orokin (Corrupted) and :spoiler[the Murmur]. They do **nothing** against the wrong group. A Grineer mod also works on Kuva Grineer, but not on Corrupted or :spoiler[Narmer] ones.
- **Roar** adds to this bonus instead of multiplying it. If your Warframe casts Roar all the time, the mod gives you less.
- **How to use them:** copy your weapon's setup in the Arsenal, one per faction, and change only the elements and this mod.
- [Where to get them](hb:24-power-farms#mods).

## Enemy armour

Armour is why bullets stop working around Saturn. Grineer have the most.

- Armour cuts the damage that reaches health, up to **90%** at 2,700, which is the limit.
- At that limit only a tenth of your damage gets through. Removing all of it means **ten times** the damage.
- Armour grows with enemy level, so a weapon that was fine at level 20 may feel broken at level 60.

**Three answers**

1. **Strip it.** Ten Corrosive stacks turn 2,700 armour into 540. That lets about 60% of your damage through instead of 10%, so you hit six times as hard. Heat removes up to half. Some Warframe abilities remove all of it.
2. **Ignore it.** Slash bleeding goes straight through.
3. **Add Viral.** It multiplies whatever damage reaches health, so it works best with either of the first two.

**Shields** work differently: Magnetic or Toxin deals with them. Enemies also survive for a split second when their shields break, unless you hit a weak point such as the head.

**Eximus** enemies glow and have a second bar called **Overguard**. While it's up they can't be stunned or slowed. Shoot them first. Magnetic helps.

Common mistakes:

- Leaving a Grineer faction mod on for a Corpus mission.
- Stacking four elements without checking what they merged into.
- Critical mods on a weapon with 5% critical chance.
- Using one set of elements against every enemy. Save two or three setups in the Arsenal and switch.
- Following old guides. Enemy weaknesses, physical mods and armour have all changed.
