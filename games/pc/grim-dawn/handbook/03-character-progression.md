---
id: 03-character-progression
title: "Levels, attributes and skills"
summary: "How levels, attribute points, masteries and skill points work, and respecs."
---

## What it is

Every level gives you points to spend in three places:

- **Attribute points** raise Physique, Cunning or Spirit, which set your health, energy, accuracy and damage scaling.
- **Skill points** go into your two **masteries**: each mastery has a bar and a tree of skills.
- **Quest rewards** add a few extra points of both kinds on each difficulty.

The level cap is **100**. You can't max everything, so every point is a choice. Devotion points are separate and come from shrines ([Devotion](hb:04-devotion)).

## How it works

### Levels and points

| | From levels | From quests | Total at 100 |
|---|---|---|---|
| Skill points | 237 | 13 | 250 |
| Attribute points | 99 | 10 | 109 |

- **Skill points per level:** 3 a level up to 50, 2 a level from 51 to 90, then 1 a level to 100. That's 147 by level 50, 227 by 90 and 237 by 100.
- **Attribute points:** one per level, worth **+8** to the attribute you pick. Each attribute starts at 50.
- **Quest points:** on Normal and on Elite, Kasparov's Experiment and The Hidden Path give a skill point each, and A Merciful End and The Hidden Path give an attribute point each. Ultimate repeats those and adds more from the expansion campaigns and the Shattered Realm: 9 skill points and 6 attribute points on that difficulty alone. The [end-of-pass check](step:34-pass-wrap-up-points@normal) lists them all.

### What each attribute point gives

| Attribute (+8 per point) | Health | Other effects |
|---|---|---|
| **Physique** | +20 | +4 Defensive Ability; the stat heavy armour and shields ask for |
| **Cunning** | +8 | +4 Offensive Ability; +1% physical and pierce damage per 2.45 Cunning, +1% bleeding and internal trauma per 2.15 |
| **Spirit** | +12 | +16 energy; +1% fire, cold, lightning, acid, vitality, aether and chaos damage per 2.15 Spirit, +1% to their damage over time per 2.00 |

Item requirements also use these attributes, so a planned build reserves enough Physique, Cunning or Spirit for its gear ([Items and loot](hb:05-items)).

### Masteries

- There are ten masteries: Soldier, Demolitionist, Occultist, Nightblade, Arcanist, Shaman, Inquisitor, Necromancer, Oathkeeper and Berserker.
- You choose the first at **level 2** and the second at **level 10**. Once a mastery has points in it, it's yours for good.
- Each mastery has a **bar** you put points into. The bar raises your base stats, and filling it unlocks new skill tiers at bar levels **1, 5, 10, 15, 20, 25, 32, 40 and 50** (the cap).
- Skills in a tier need the bar at that tier first. **Modifiers** (the smaller nodes joined to a skill) need a point in their parent skill.
- Many active skills have a **cooldown**: once used, they can't be cast again until it runs out. The [skills database](db:skills) gives each skill's cooldown. Some modifiers and item bonuses shorten a skill's cooldown (a helm affix can halve the Blight Fiend's, for example).

### Respecs

| What | Where | Cost |
|---|---|---|
| Skill points | **Spirit Guide** (Sahdina in Devil's Crossing; [first met here](step:01-act-1-devils-crossing-helping-out@normal)) | Iron Bits per point, rising as you refund more (below) |
| A whole mastery | Spirit Guide | The bar can only drop to 1, so the mastery stays |
| Attribute points | **Tonic of Reshaping** | Two come from quests; more are crafted (below) |
| Devotion | Spirit Guide or **Tonic of Clarity** | See [Devotion](hb:04-devotion#how-it-works) |

- **Skill refund price:** 25 Iron Bits per point for the first 20 points you refund, then rising every 20 points: 50, 100, 150, 200, 300, 400, 500, 750, 1,000 and so on, up to **15,000 per point** after 380 points refunded.
- **Order:** refund a skill's modifiers before the skill itself.
- **Tonics:** the hidden Celestial blacksmiths, found on :spoiler[Elite and Ultimate], craft a Tonic of Reshaping for **150,000 Iron Bits and an [Aetherial Mutagen](db:items/item-craft-aetherialmutagen)**, and a Tonic of Clarity for **150,000 and 8 Aether Shards**. The sources disagree on which two quests give a free Tonic of Reshaping.
- **Gap in service:** after the base campaign's ending on each difficulty, the Spirit Guide is gone until a later Malmouth quest brings her back.

:::variant{when="mod:grimarillion"}
Skill and devotion refunds cost nothing. The Devil's Crossing vendor sells both tonics at Friendly for 12,000 Iron Bits each ([What Grimarillion changes](hb:02-grimarillion-changes#masteries)).
:::

## Using it effectively

- **Fill the mastery bar steadily.** The bar's own stats keep you alive, and the stronger skills sit behind it. Don't leave it far behind your skills.
- **Few skills, high ranks.** A handful of skills at high rank beats many at rank 1. Rank 1 is fine for a modifier or passive that's only there to open something.
- **Spend attributes on requirements, then survival.** Put in what your planned gear asks for, then the rest into Physique unless your build says otherwise. Physique gives the most health and Defensive Ability.
- **Collect the quest points on every difficulty.** They're one-time rewards per difficulty, so the end-of-pass check is worth the few minutes.
- **Plan respecs around price.** Refund costs climb for the whole character, so make big changes in one go, such as the [level-100 rebuild](step:40-level-100-rebuild), not a point here and there.

## Common mistakes

- **Spreading points thin.** Ranks in many skills at once leave each one weak at max difficulty.
- **Picking the second mastery on a whim at level 10.** It's permanent. Decide from your build before you reach 10.
- **Forgetting gear requirements.** Moving attributes away from Physique or Spirit can make your current gear unusable.
- **Refunding a skill before its modifiers.** The Spirit Guide won't take it; empty the modifiers first.
- **Planning a respec right after the Act 4 ending.** The Spirit Guide isn't there until the Malmouth campaign brings her back.
