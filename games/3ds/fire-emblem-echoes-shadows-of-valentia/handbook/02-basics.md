---
id: 02-basics
title: "How the game works"
summary: "Goals, numbers, terrain, magic and saving, in ten minutes."
---

## Goal of this guide

One playthrough on **Hard** and **Classic**, with nobody lost and everything collected. On Classic a fallen unit is gone for good, so every loss means the same thing: [reset and play the fight again](#saving-and-restarting).

Everything means the 32 accolades (the game's medals), every recruit one file can hold, every quest, chest and conversation, the extra maps, and a finished team for the last dungeon.

You lead two armies. **Alm** and **Celica** each have their own units, gear and money, and the guide switches between them: see [Two armies, one map](hb:05-two-armies). If Alm falls in his army's battle, or Celica in hers, it is Game Over.

## The battle screen

You move all your units, then the enemy moves all of theirs. That is one turn. The upper screen shows the map. The lower screen shows everything about the unit under the cursor.

| Button | What it does |
|---|---|
| **A** | Select, confirm |
| **B** | Back |
| **X** | Danger area: every tile that some enemy can attack |
| **L** | Next unit that can still act |
| **Y** (hold) | Faster cursor |
| **R** | Zoom |
| **Start** | Skip a scene |

Press **X** before you end any turn. Before you confirm an attack, read the forecast: damage, hit and critical chance, for both sides.

A **rout** map ends when the last enemy falls. Collect what you want from the map before that.

## Hit, damage and double attacks

- **Attack** is the unit's Attack stat plus the weapon's or spell's **might**.
- **Damage** is Attack minus the target's **Defence**. For magic it is minus **Resistance**. Every hit does at least 1.
- **Attack speed** is Speed minus the weight of the item in hand. Most shields weigh something too.
- **Double attack:** the side whose attack speed is higher by **1 or more** strikes twice. This single point decides most fights.
- **Critical hit:** three times the damage. The chance is half of Skill plus Luck, plus the weapon's bonus, minus half the target's Luck.

Example: a foe with Attack 14 hits a unit with 5 Defence for 9. If the foe is 1 point faster, it is 18. If one of those hits is a critical, that hit alone is 27.

Things players of other strategy games expect, and that are **not** here:

- **No weapon triangle.** A sword is as good against a lance as against an axe.
- **Weapons never break.** Use your best one all the time.
- **One item per unit.** The same slot holds a weapon, a shield, a ring or food. Everyone can still fight with a basic weapon of 0 might, and magic needs no item at all, so casters are free to wear a ring or a shield.
- **Bows also hit adjacent foes.** Archers reach 1 to 3 tiles, one more with a bow in hand and one more as a Sniper. An archer can shoot from outside most enemies' reach.

**Effective** weapons count their might three times: every bow against fliers, the [Ridersbane](db:items/item-ridersbane) against riders, the Blessed weapons and Seraphim against Terrors (the undead and monsters). Never leave a Pegasus Knight inside a bow's range.

:::variant{when="!mod:lunatic"}
Most enemies have **0 Luck**, so nothing lowers your critical chance. Weapons with a critical bonus are very strong all game.
:::
:::variant{when="mod:lunatic"}
Enemies have real Luck and Resistance. Expect fewer criticals from your side and more from theirs, and count on enemies striking twice until you have checked their Speed.
:::

## Terrain

Terrain raises **avoid**, the number taken off the attacker's hit chance. It never adds Defence.

| Tile | Effect |
|---|---|
| **Grave** | 60 avoid, the best cover |
| **Forest** | 40 avoid |
| **Supplies, fort** | 40 avoid, heals 5 HP a turn |
| **Mountain, pillar, coral** | 30 avoid |
| **Castle tile, broken bridge** | 20 avoid |
| **Ruin** | 20 **less** avoid |
| **Lava, swamp** | Costs 5 HP a turn |

- **Magic ignores terrain.** Use it on foes that hide in a forest, and don't trust a forest against mages.
- **Fliers** get nothing from terrain.
- **Badly hurt enemies walk to supply tiles** to heal. Stand on the tile first.
- **Desert** slows riders most (5 movement a tile). Fliers cross it freely.

## Magic costs HP

There are no spell charges. Each cast takes HP from the caster, hit or miss.

| Spell | HP per cast |
|---|---|
| Fire, Recover | 1 |
| Thunder | 2 |
| Excalibur, Physic | 3 |
| Seraphim | 4 |
| Aura | 6 |
| Warp, Sagittae | 8 |
| Ragnarok | 10 |
| Nosferatu | 0, and it heals the caster by the damage dealt |

- A caster who strikes twice pays twice.
- A spell that would bring the caster to 0 HP can't be cast. That also means no counter-attack.
- A spell's hit chance is its own. The caster's Skill adds nothing.

The common mistake: a mage at 20 HP fires a big spell, stands at 10, and falls in the enemy's turn. Look at the HP **after** the cast, then decide where to stand. More in [Combat arts and magic](hb:07-arts-and-magic).

## Saving and restarting

You can save on the world map, in towns, inside dungeons outside of fights, and after each battle. **Not during a battle.** The last dungeon of the game has no saving inside at all.

**Bookmark**, in battle, is only a pause: it returns you to the title screen and is used up when you go on. Don't count on it as a second try.

When someone falls, or something you want is lost:

1. Hold **L + R** and press **Start**. The game returns to its opening. If nothing happens, hold **L5** to restart it.
2. Load **slot 1**.
3. Play the fight again.

Save before **and** after every battle, so a retry costs only that battle.

| Slot | What it holds |
|---|---|
| 1 | The game you are playing |
| 2 | A spare copy, renewed at the start of each act and before each round of class changes |
| 3 | A fixed point the guide names, such as the start of an act |

**Copy** on the title screen copies a slot. Stay away from **Erase Data** under Extras: it wipes every save.

**Mila's Turnwheel**, an item both armies get, takes back moves inside a battle. This guide uses it **once**, for an accolade, in a fight that is already safe. It never uses it to undo a loss.

## Words used in this guide

| Word | Meaning |
|---|---|
| **Rout** | Win by defeating every enemy |
| **Lure** | End a turn so that exactly one sturdy unit can be attacked |
| **Reach** | The tiles an enemy can move to, plus its attack range |
| **Counter** | The defender's strike back |
| **Wall** | A unit that takes almost no damage and blocks the way |
| **Terrors** | Undead and monsters |
| **Convoy** | The army's shared store of items |
| **Mila statue** | Where you change class and offer food |
| **Class change** | Moving to a better class, at a Mila statue |
| **Renown** | Points for kills, quests and accolades. They only raise your rank |
| **Marks** | The money: silver and gold |
