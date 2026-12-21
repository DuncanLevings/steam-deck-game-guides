---
id: 07-damage-and-resistances
title: "Damage types and resistances"
summary: "Damage types, resistances, the difficulty penalties and how to reach the cap."
---

## What it is

Every hit in the game has a **damage type**, and every type has a **resistance** that cuts it. Most types also have a **damage over time** version that ticks for a few seconds after the hit. What you deal is scaled by your attributes and gear; what you take is cut by your resistances and armour, and by whether the hit lands at all.

## How it works

### Damage types

| Damage | Its damage over time | Resisted by | Scaled by |
|---|---|---|---|
| Physical | [Internal Trauma](db:skills/skill-playerclass01-shieldhammer3) | Physical | Cunning |
| Pierce | none | Pierce | Cunning |
| none | Bleeding | Bleeding | Cunning |
| Fire | Burn | Fire | Spirit |
| Cold | Frostburn | Cold | Spirit |
| Lightning | Electrocute | Lightning | Spirit |
| Acid | Poison | Poison & Acid | Spirit |
| Vitality | Vitality Decay | Vitality | Spirit |
| Aether | none | Aether | Spirit |
| Chaos | none | Chaos | Spirit |

How much each attribute adds is in [Levels, attributes and skills](hb:03-character-progression#how-it-works). There are also **Knockdown** and **Disruption** resistances, which protect against being knocked down and against effects that interrupt your skills.

### The resistance cap

- Each resistance stops at **80%**, on every difficulty. Some gear and skills raise the maximum for one type.
- Anything above the maximum shows on the character sheet as **Over Maximum**.

### The difficulty penalty

Elite and Ultimate subtract a flat amount from your resistances. The character sheet already shows the reduced values once you're playing on that difficulty.

| Difficulty | Fire, cold, lightning, pierce, poison & acid | Aether, chaos, vitality, bleeding | Physical |
|---|---|---|---|
| Normal | 0 | 0 | 0 |
| Elite | −25 | 0 | 0 |
| Ultimate | −50 | −25 | 0 |

So to sit at 80% on Ultimate, your gear, skills and devotion together need **130%** in each of the first five and **105%** in each of the next four.

### Armour

Armour cuts **physical** hits only. It soaks a share of each hit up to your armour value, so it helps most against many small hits and less against one huge one.

### Hitting and being hit

- **Offensive Ability (OA)** against the target's **Defensive Ability (DA)** sets the chance to hit. Both grow by **12 per character level** and **0.5 per point** of Cunning (OA) or Physique (DA), then get any percentage bonuses from gear and skills.
- With **equal OA and DA** the attacker hits **90%** of the time. Each side's lead moves this up or down, but nothing is ever hit less than **55%** of the time.
- Hit chance above 90% turns into **critical hits**: from 90 hits deal ×1.1, from 105 ×1.2, from 120 ×1.3, from 130 ×1.4, and from 135 ×1.5.
- The same rules work against you: high DA means fewer hits and fewer crits taken.

### Changing the enemy's numbers

- Some skills, devotions and items **reduce enemy resistances**. These help most against bosses, which often resist a lot: the superbosses resist around 90% of everything.
- **Conversion** bonuses on skills and items turn one damage type into another, so a build can stack one type.

### Other caps

Attack speed and casting speed stop at **+200%**, and run speed at **135%**.

## Using it effectively

- **Cap your resistances before each new difficulty.** Check the sheet on arrival in Elite and in Ultimate, and swap gear, components or augments until every penalised resistance is back to 80%.
- **Fix the lowest resistance first.** One low resistance is how a character dies to a single enemy type; an uncapped one that you face often matters more than an overcapped one.
- **Stack one or two damage types.** Your attributes, gear and devotion multiply better when they all push the same types.
- **Keep some DA.** A high DA lowers how often heroes and bosses crit you, which matters more than a little extra damage at max difficulty.
- **Use the cheap fixes:** components, augments and the blacksmith's resistance bonus can each plug a gap ([Items and loot](hb:05-items), [Crafting](hb:06-crafting)).

## Common mistakes

- **Going into Elite or Ultimate with Normal's resistances.** You lose 25 or 50 points overnight.
- **Forgetting aether, chaos, vitality and bleeding on Ultimate.** They're untouched on Elite, so they're easy to miss when Ultimate cuts them.
- **Ignoring physical resistance.** No difficulty lowers it, so it's easy to forget, but it's the only resistance that cuts physical and internal trauma damage.
- **Chasing damage over OA.** Hits that miss deal nothing; low OA also means fewer crits.
