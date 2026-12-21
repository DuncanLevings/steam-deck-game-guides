---
id: 01-basics
title: "Basics"
summary: "The screen, the core loop, how difficulty works and what the main stats do."
---

## Controls & UI

The game is played with the controller layout chosen in [setup](step:00-setup-controls); its on-screen button prompts follow the controller.

- **The screen:** your health and energy sit at the bottom with the skill bar. Skills, potions and items you use often go on that bar.
- **Menus you'll use most:** the **inventory** (gear and bags), the **character** sheet (attributes and stats), **skills** (masteries and points), **devotion** (constellations), the **map**, and **factions** (reputation).
- **Riftgates** are fast-travel points you open by touching them, and you travel between them from any riftgate. The **Personal Rift** opens a portal to travel from where you stand.
- **Item rarity** goes Common, Magic, Rare, Epic, Legendary, with sets and Mythical items above some of them ([Items and loot](hb:05-items)).

## The core loop

1. **Fight through areas** and follow the main quest. Enemies drop gear, materials and money.
2. **Level up.** Each level gives skill points and one attribute point ([Levels, attributes and skills](hb:03-character-progression)).
3. **Restore shrines** for devotion points and spend them on constellations ([Devotion](hb:04-devotion)).
4. **Do faction quests and bounties** for reputation, which opens vendors with better gear and upgrades ([Factions](hb:09-factions)).
5. **Upgrade gear** with components, augments and crafting ([Crafting](hb:06-crafting)).
6. **Beat the campaign** on Normal, then again on Elite and Ultimate, then the endgame modes ([Endgame modes](hb:12-endgame-modes)).

The game saves on its own as you play and when you leave to the main menu; there are no save slots ([Death, saves and the stash](hb:10-death-and-saves)).

## Difficulty

The campaign is played three times, each on a harder difficulty. Beating the base game's final boss opens the next one.

- **Normal, with Veteran on:** Veteran adds tougher and denser monsters and better loot. It's only offered on Normal, and this guide always uses it.
- **Elite:** your fire, cold, lightning, pierce and poison resistances drop by 25%.
- **Ultimate:** those five drop by 50%, and aether, chaos, vitality and bleeding drop by 25%. Some quests, shrines and secret areas exist only here.
- **Ascendant:** an endgame mode opened at level 100 on Ultimate.

Enemies match your level within each area's range, so going back to an easy area doesn't make it trivial. On Elite and Ultimate the ranges have only a floor, so enemies stay at your level.

:::variant{when="mod:grimarillion"}
Grimarillion ties its extra spawns to the same switch: on Normal with Veteran on you get its toughest spawn setting, and it can't be turned off.
:::

## Key stats & attributes

Each level gives one **attribute point**, which adds **8** to one attribute.

All three raise health; Physique raises it most.

- **Physique:** the most health and health regeneration, +0.5 Defensive Ability per point, and fewer critical hits taken. Heavier gear asks for it.
- **Cunning:** +0.5 Offensive Ability per point, more critical hits, and damage: every 2.45 Cunning adds 1% to physical and pierce damage, and every 2.15 adds 1% to bleeding and internal trauma.
- **Spirit:** more energy, and every 2.15 Spirit adds 1% to magical damage (every 2.00 for its damage over time). More powerful enchanted gear asks for it.

The stats that decide fights:

- **Offensive Ability (OA)** against the enemy's **Defensive Ability (DA)** decides whether hits land and how often they crit. Your DA against their OA decides how often you get hit; no one is ever hit less than 55% of the time.
- **Resistances** cut the damage of each type, up to a cap that some gear raises. Elite and Ultimate lower them, so check them before each new difficulty ([Damage types and resistances](hb:07-damage-and-resistances)).
- **Health** and **armour**: armour reduces physical hits.
