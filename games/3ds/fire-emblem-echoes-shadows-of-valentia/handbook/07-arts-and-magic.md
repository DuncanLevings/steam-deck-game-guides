---
id: 07-arts-and-magic
title: "Combat arts and magic"
summary: "Learn arts by fighting with an item, spells by gaining levels."
---

## How arts are learned

A **combat art** is a stronger attack that costs the user some HP. Arts belong to **items**. Fight with the item in hand and you learn what it teaches.

- **Every combat counts as 1**, whether you attack or are attacked. Hitting twice still counts once.
- All arts of the item grow at the same time. The [Iron Sword](db:items/item-iron-sword) teaches Wrath Strike after 10 combats and Windsweep after 25 in all.
- Progress stays with the unit and the art. Start [Swap](db:arts/art-swap) on one shield and finish it on another that teaches it.
- A learned art is never lost, but you can only use it while holding **an item that teaches it**.
- Each unit learns for itself.

How they work in a fight:

- You can only use an art when **you** start the attack.
- An art strikes **once**, even if you are much faster. If a normal double attack does more, use that. Double Lion and Hunter's Volley strike twice.
- The HP is paid first. Check what is left against the enemy's counter.
- Shield arts are different: some move an ally, others are a stance you take instead of attacking.

## Arts worth having

| Art | Why |
|---|---|
| [Swap](db:arts/art-swap), 5 combats | Trade places with an ally. Saves lives. From the Leather Shield |
| [Shove](db:arts/art-shove), 10 | Push an ally one tile, out of reach or into it. From the Iron Shield |
| [Subdue](db:arts/art-subdue), 5 | Leaves the foe at 1 HP, so that a weak unit gets the kill. From the Royal Sword |
| [Wrath Strike](db:arts/art-wrath-strike), 10 | 5 more might for 1 HP. The first art to use |
| [Curved Shot](db:arts/art-curved-shot), 15 | 30 more hit for 1 HP. From the Iron Bow |
| [Windsweep](db:arts/art-windsweep), 25 | No counter-attack |
| [Tempest Lance](db:arts/art-tempest-lance), 20 | 10 more might for 5 HP. From the Steel Lance |
| [Armorcrush](db:arts/art-armorcrush), 15 | Might counts three times against armour. From the Steel Lance |
| [Double Lion](db:arts/art-double-lion), 20 | Two strong hits for 6 HP. From the Royal Sword |
| [Hunter's Volley](db:arts/art-hunters-volley), 20 | Two hits with extra critical for 8 HP. From the Killer Bow, and one of the best arts in the game |

**Two arts take the whole game to learn.** Start early:

- **Alm** holds the [Royal Sword](db:items/item-royal-sword) from the day you find it. After **50 combats** he learns Scendscale.
- **Celica** holds [Beloved Zofia](db:items/item-beloved-zofia), made from her own Golden Dagger, for **25 combats**. She learns Ragnarok Ω.

Using each of them once earns an accolade. Changing their swords back and forth is the common mistake: those combats teach nothing towards these arts.

## Spells by level

Mages, clerics and priestesses learn spells by **level in their class**, and each person has an own list. "Change" means on moving to the final class. "Priestess 6" means level 6 after the change.

A spell is never lost. Keep an eye on units one or two levels short of a good one.

### Alm's army

| Unit | Spells that matter |
|---|---|
| **Kliff** (Mage) | Thunder 4, Excalibur 9, Sagittae 15, Aura at Sage 5 |
| **Faye** (Cleric) | Physic 6, Rescue 10, Seraphim on the change, Anew at Saint 14 |
| **Silque** (Cleric) | Nosferatu from the start, Warp 7, Expel 14, Seraphim on the change |
| :spoiler[Luthier] (Mage) | Excalibur from the start, Thunder 10, Sagittae 15 |
| :spoiler[Delthea] (Mage) | Aura from the start, Seraphim 11, Ragnarok 16, Rewarp at Priestess 10 |
| :spoiler[Tatiana] (Saint) | Physic and Nosferatu from the start, Fortify 4, Warp 8 |

### Celica's army

| Unit | Spells that matter |
|---|---|
| **Celica** | Seraphim 5, Thunder 8, Recover 9, Excalibur 15, Ragnarok 20 |
| **Mae** (Mage) | Thunder from the start, Aura 9, Seraphim 14, Silence at Priestess 6 |
| **Boey** (Mage) | Thunder 3, Sagittae 12, Excalibur 18 |
| **Genny** (Cleric) | Nosferatu from the start, Physic 8, Expel 12, Seraphim on the change |
| :spoiler[Nomah] (Sage) | Thunder, Excalibur and Sagittae from the start |

Boey changes class at 12 and Mae at 14, right after their big spells. Spells above the level of the change, such as Boey's Excalibur, are not worth waiting for.

:::variant{when="!mod:lunatic"}
**Invoke** (12 HP) calls up to eight phantom soldiers. They hit weakly, but enemies attack them instead of your units. Genny has it at Cleric 4, :spoiler[Tatiana] at Saint 7 and Silque at Cleric 18.
:::
:::variant{when="mod:lunatic"}
**Nobody on your side learns Invoke.** Advice elsewhere that sends phantoms ahead as bait doesn't work here.
:::

Which attack spell when:

| Spell | Use |
|---|---|
| **Thunder** | Reach 3. Hits most foes without a counter |
| **Excalibur** | 95 hit, 20 critical and almost no weight |
| **Seraphim** | Might counts three times against Terrors |
| **Aura, Ragnarok** | The big hits: 12 and 20 might, for 6 and 10 HP |
| **Sagittae** | 16 might at reach 3, but heavy: expect to be hit twice |
| **Nosferatu** | Free, and heals the caster by the damage done. Only 60 hit |
| **Expel** | Destroys some of the Terrors in range, for 14 HP |

**Only Clerics and Saints get Nosferatu.** Mae and :spoiler[Delthea] don't learn it as Priestesses. It's one of the two things that can finish the last boss, but healers have too little Attack to do more than scratch him. Plan on Alm's sword.

:::variant{when="!mod:lunatic"}
It does the caster's Attack minus 20 to him.
:::
:::variant{when="mod:lunatic"}
It does the caster's Attack minus 35 to him.
:::

## Healing spells

| Spell | What it does |
|---|---|
| **Recover**, 1 HP | Heals an adjacent ally |
| **Physic**, 3 HP | Heals from a distance |
| **Fortify**, 12 HP | Heals everyone in range |
| **Warp**, 8 HP | Sends an adjacent ally up to half the caster's Attack in tiles |
| **Rescue**, 6 HP | Pulls an ally to the caster |
| **Anew**, 24 HP | Lets an ally act a second time |
| **Silence**, 10 HP | The target can't cast for a turn. 70 hit |

- **Healers need healing too.** Each cast costs them HP. Nosferatu on a weak foe fills them up again, and so does a second healer.
- Bring **two healers** to every bigger map.
- **Warp** is an attack tool: it drops a strong unit beside a boss or a Cantor. Send only somebody who survives the enemy's turn there.
- **Rescue** is the opposite: it takes back a unit that stepped too far, in the same turn.
- Healing gives experience as well. In long battles, past turn 20, it pays less and less.
