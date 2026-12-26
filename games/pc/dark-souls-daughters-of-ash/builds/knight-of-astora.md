---
id: knight-of-astora
title: "Knight of Astora"
summary: "Sword, shield and lightning. Good armour from the first minute, and the easiest build to survive with."
sources:
  - { title: "Knight of Astora, Fextralife wiki (original game). Gear refitted from the mod's data", url: "https://darksouls.wiki.fextralife.com/Knight+of+Astora" }
stages:
  - { id: early, title: "Knight's blade",   from: "level 5" }
  - { id: mid,   title: "Lightning",        from: "level 40" }
  - { id: late,  title: "Sunlight",         from: "level 70" }
goals:
  - id: knight-of-astora-sword
    kind: item
    target: "[Astora's Sword](db:rare-weapons/rare-209000)"
    by: "09-gravestalkers"
    unlocks: "Magic and plain damage in one light sword"
  - id: knight-of-astora-faith
    kind: other
    target: "Faith 25"
    by: "15-slagmire"
    unlocks: "The Warriors of Sunlight and [Lightning Spear](db:spells/spell-5500)"
    steps: [knight-of-astora-sunlight]
  - id: knight-of-astora-faith-30
    kind: other
    target: "Faith 30"
    by: "26-siege"
    unlocks: "[Sunlight Blade](db:spells/spell-5900)"
gear:
  - slot: Right hand
    tiers:
      - { stage: early, item: "Broadsword, then the [Hellkite Sword](db:rare-weapons/rare-211000) in both hands, then [Astora's Sword](db:rare-weapons/rare-209000) (10 Strength, 10 Dexterity, 14 Faith)", via: "step:09-gravestalkers-rings", fallback: "Hellkite Sword" }
      - { stage: mid, item: "Voltaic Claymore (16 Strength, 10 Dexterity)", via: "step:knight-of-astora-voltaic", fallback: "Claymore +10 with a resin" }
      - { stage: late, item: "A plain sword at +15 with Sunlight Blade, and the Voltaic Claymore", via: "step:37-smithing-1-standard", fallback: "Voltaic Claymore" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Tower Kite Shield, then the Dragon Crest Shield against fire", via: "You start with the first. The second is in [this step](step:07-undercrypt-bonfire)", fallback: "Tower Kite Shield" }
      - { stage: mid, item: "[Silver Knight Shield](db:rare-weapons/rare-1473000), or the Crest Shield against magic", via: "step:20-anor-londo-1-knights", fallback: "Dragon Crest Shield" }
  - slot: Spell tools
    tiers:
      - { stage: early, item: "Talisman, from a chest", via: "step:02-firelink-loot", fallback: "Petrus sells one for 1,000 souls" }
      - { stage: mid, item: "Ivory Talisman (16 Faith), and a Pyromancy Flame", via: "step:14-first-bell-petrus", fallback: "Talisman" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Knight set, as many pieces as keep you under half your carry weight", via: "You start in it", fallback: "Leave off the helmet and gauntlets" }
      - { stage: mid, item: "Elite Knight set: 46 poise for 26.8 weight", via: "step:11-cloister-1-bonfire", fallback: "Knight set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Ring of the Sun's Firstborn](db:rings/ring-148), when you use miracles", via: "step:09-gravestalkers-rings", fallback: "Any ring you own" }
      - { stage: mid, item: "[Ring of the Embraced](db:rings/ring-143), never taken off, and the Ring of the Sun's Firstborn or the [Ring of the Rock](db:rings/ring-100)", via: "step:25-darkmoon-lautrec", fallback: "Dark Wood Grain Ring" }
---

::::play{#knight-of-astora-play}
- **The idea:** a sword-and-shield fighter who adds lightning. Start as a **Knight** with the **Sunlight Elixir**.
- **Hotbar:** weapon in the right hand, shield and talisman in the left. Estus first in the items.
- **Positioning and defence:** shield up, roll the big hits. Stay under half your carry weight.
- **Watch out for:** the full Knight set makes you roll slowly at the start. Take off the helmet and gauntlets until your Endurance grows.
::::

::::play{#knight-of-astora-play-early stage=early}
- **Hotbar:** Broadsword and Tower Kite Shield. Hellkite Sword in both hands for bosses.
- **In a fight:** block, step round, then hit twice or backstab. Lower the shield when nothing is swinging: stamina comes back faster.
- **Bosses:** two hits after each miss, never three. Gold Pine Resin helps on most early ones.
- **Watch out for:** Astora's Sword and the Hellkite Sword can't take a resin. Your Broadsword can.
::::

::::play{#knight-of-astora-play-mid stage=mid}
- **Hotbar:** [Lightning Spear](db:spells/spell-5500), [Replenishment](db:spells/spell-5040) and, once you own a flame, Combustion.
- **In a fight:** Lightning Spear as they walk up, then the sword. Replenishment between fights saves Estus.
- **Bosses:** look up the weakness in [the boss list](db:bosses). Many here fear lightning. Use plain steel or fire on the ones that shrug it off.
- **Watch out for:** the spear knight in the cathedral and the lord at the very end both resist lightning.
::::

::::play{#knight-of-astora-play-late stage=late}
- **Hotbar:** [Sunlight Blade](db:spells/spell-5900), Lightning Spear and [Wrath of the Gods](db:spells/spell-5310) (28 Faith).
- **In a fight:** Wrath of the Gods when you're surrounded.
- **Bosses:** cast Sunlight Blade on a **plain** weapon just before the fog. It has one cast. Then sword up close and spears from afar.
- **Watch out for:** a Voltaic weapon can't take Sunlight Blade.
::::

::::bracket{#knight-of-astora-b-05-25 stage=early levels="5–25"}
- **Attributes:** Endurance 18 first, for your armour. Then Strength 16, Vitality 18, Faith 14 for Astora's Sword.
- **Gear check:** a roll that isn't slow, the Hellkite Sword, and your Tower Kite Shield, which blocks 95% physical.
::::

::::bracket{#knight-of-astora-b-26-50 stage=early levels="26–50"}
- **Attributes:** Faith **25**, then Vitality 24, Endurance 24, Attunement 12 for a second slot.
- **Gear check:** the Claymore at +5 or better, and Lightning Spear set.
::::

::::bracket{#knight-of-astora-b-51-70 stage=mid levels="51–70"}
- **Attributes:** Faith 30 before the great doors of Anor Londo. Vitality 30, Attunement 14, Endurance 31.
- **Gear check:** the Voltaic Claymore, Elite Knight set, both good rings.
::::

::::bracket{#knight-of-astora-b-71-90 stage=late levels="71–90"}
- **Attributes:** Vitality 38, Endurance 38, Faith 35.
- **Gear check:** about half your health left after any single hit.
::::

::::bracket{#knight-of-astora-b-91-120 stage=late levels="91 and up"}
- **Attributes:** Vitality 48, Endurance 43, Faith 40. Put the last 10 levels into Faith 50 if you want to cast Sunlight Spear, or into Strength 26 if not.
- **Gear check:** one weapon at the end of its path.
::::

::::loot{#knight-of-astora-loot-1 from=00-setup to=06-bone-chimney}
- **Look for:** Titanite Shards for the Claymore.
- **Equip if found:** [Hellkite Sword](db:rare-weapons/rare-211000), and the Claymore beside the ladder you kick down in the Outskirts.
- **Swap when:** you meet the Claymore's 16 Strength and it's at +5. It takes resins; the Hellkite Sword doesn't.
::::

::::loot{#knight-of-astora-loot-2 from=07-undercrypt to=13-darkroot-sif}
- **Look for:** Twinkling Titanite. Astora's Sword needs 8 for +5.
- **Equip if found:** Dragon Crest Shield (Undercrypt), [Astora's Sword](db:rare-weapons/rare-209000) and [Ring of the Sun's Firstborn](db:rings/ring-148) (Asylum), Elite Knight set (Cloister).
- **Swap when:** a boss resists magic. Astora's Sword does half its damage that way.
::::

::::loot{#knight-of-astora-loot-3 from=14-first-bell to=20-anor-londo-1}
- **Look for:** Large Titanite Shards and a Titanite Chunk.
- **Equip if found:** Ivory Talisman (Petrus), [Silver Knight Shield](db:rare-weapons/rare-1473000).
- **Swap when:** the Claymore reaches +10. Turn it to Voltaic.
::::

::::loot{#knight-of-astora-loot-4 from=21-ornstein-smough to=29-four-kings}
- **Look for:** armour is settled, so save for the smithing phases.
- **Equip if found:** [Ring of the Rock](db:rings/ring-100) (Ash Lake), [Ring of the Embraced](db:rings/ring-143) (Lautrec), Sunlight Blade (the princess's room).
- **Swap when:** the Ring of the Rock lets you wear a heavier piece and still roll well.
::::

::::loot{#knight-of-astora-loot-5 from=30-oolacile-township to=41-wolf-knight}
- **Look for:** Reah's bigger miracles.
- **Equip if found:** [Wolf Ring](db:rings/ring-146) (Chasm), for 40 poise.
- **Swap when:** your plain +15 sword with Sunlight Blade beats the Voltaic one. Compare them on the same enemy.
::::

::::loot{#knight-of-astora-loot-6 from=42-r2-start to=63-r4-forge}
- **Look for:** nothing you need. Boss weapons go into your bag.
- **Equip if found:** [Great Lightning Spear](db:spells/spell-5510) (30 Faith) and [Darkmoon Blade](db:spells/spell-5910) (30 Faith).
- **Swap when:** you own Great Lightning Spear. It replaces the first one.
::::

:::step{#knight-of-astora-sunlight kind=prep priority=recommended est=12m after=14-first-bell before=15-slagmire grants="Lightning Spear for the spider and most of what follows" ifSkipped="You join in Part 36, when the shared route sends you there"}
### Join the Warriors of Sunlight early
You leave the Forest Hunters when you do this, and **Shiva stops selling**. So check first.

1. Do you own the **Dark Wood Grain Ring**, the **East Wood Grain Ring** and the **Stone Greatsword**? If one is missing, wait.
2. Raise **Faith to 25**. The soul items in your bag usually close the gap.
3. Warp to **Parish Turret** and climb down to the balcony with the **broken statue**. Pray and **join**.
4. Set **Lightning Spear** at a bonfire and hold a talisman.

**Offer no Sunlight Medals.** The next covenants on the route replace this one, and you come back in [this step](step:36-sunlight-join).

Done when: you can cast **Lightning Spear**.
:::

:::step{#knight-of-astora-voltaic kind=prep priority=recommended est=8m after=20-anor-londo-1-smith before=21-ornstein-smough grants="A Voltaic Claymore, whose lightning doesn't depend on your stats" ifSkipped="Keep the Claymore on the plain path and use resin"}
### Turn the Claymore to Voltaic
1. Raise the Claymore to **+10**. Andre and the Giant Blacksmith both have the shards.
2. Have the **Giant Blacksmith** turn it into a **Voltaic** weapon. That takes a **Titanite Chunk** and no ember.
3. One of the two knights in the cathedral resists lightning. Use plain steel or fire on him.

Raised to +5 later, this sword also earns [that path's achievement](step:37-smithing-1-voltaic).

Done when: you hold a **Voltaic Claymore**.
:::
