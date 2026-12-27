---
id: knight-of-astora
title: "Knight of Astora"
summary: "Sword, shield and miracles. A holy blade of steel and lightning that heals you when you're badly hurt."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://www.nexusmods.com/darksouls/mods/1372" }
stages:
  - { id: early, title: "Squire with a mace", from: "level 2" }
  - { id: mid,   title: "Astora's blade",     from: "level 21" }
  - { id: late,  title: "Blade of sunlight",  from: "level 71" }
goals:
  - id: knight-of-astora-sword
    kind: item
    target: "[Astora's Straight Sword](db:rare-weapons/rare-209000) (10 Strength, 10 Dexterity, 14 Faith)"
    by: "06-darkroot"
    unlocks: "Your main weapon for the whole game"
  - id: knight-of-astora-faith-20
    kind: other
    target: "Faith 20"
    by: "08-depths"
    unlocks: "Casting [Lightning Spear](db:spells/spell-5500), which the route already gives you"
  - id: knight-of-astora-faith-30
    kind: other
    target: "Faith 30"
    by: "28-dark-sun"
    unlocks: "[Sunlight Blade](db:spells/spell-5900), [Darkmoon Blade](db:spells/spell-5910) and later [Great Lightning Spear](db:spells/spell-5510)"
  - id: knight-of-astora-faith-40
    kind: other
    target: "Faith 40"
    by: "50-dream-gwyn"
    unlocks: "Casting [Sunlight Spear](db:spells/spell-5520)"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Mace (12 Strength)", via: "You find it in the Asylum as a Cleric", fallback: "A Broadsword from Andre, 1,000 souls" }
      - { stage: mid, item: "[Astora's Straight Sword](db:rare-weapons/rare-209000), raised with Twinkling Titanite", via: "step:06-darkroot-astora", fallback: "The Mace, or a Broadsword at +5" }
      - { stage: late, item: "Astora's Straight Sword +5 with Sunlight Blade", via: "step:28-dark-sun-chest", fallback: "The same sword with Holy Weapon" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Claymore (16 Strength, or 11 in both hands)", via: "step:04-parish-black-knight", fallback: "Mace" }
      - { stage: mid, item: "Mace or Claymore at +10, for bosses that shrug off lightning", via: "step:20-anor-londo-2-smith", fallback: "The same weapon at +5" }
      - { stage: late, item: "The same weapon at +15", via: "step:46-smithing-1-strongest", fallback: "+10" }
  - slot: Shield
    tiers:
      - { stage: early, item: "East-West Shield, then the Heater Shield", via: "The first is in the Asylum. The [Burg merchant](step:03-upper-burg-merchant) sells the second for 1,000", fallback: "Any shield that blocks all physical damage" }
      - { stage: mid, item: "Heater Shield, raised a few levels", via: "step:06-darkroot-andre", fallback: "Heater Shield as it is" }
  - slot: Armour
    tiers:
      - { stage: early, item: "What you wear, as long as you roll fast", via: "You start in it", fallback: "Hard Leather set" }
      - { stage: mid, item: "Elite Knight set, or only its body and legs", via: "step:18-sens-2-merchant", fallback: "The same set lies free in the valley of the [Catacombs](step:30-catacombs-valley)" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Red-Blossom Ring](db:rings/ring-151) and [Cloranthy Ring](db:rings/ring-104)", via: "The first is your starting gift, the second lies by the [Darkroot bonfire](step:06-darkroot-bonfire)", fallback: "Any ring you find" }
      - { stage: mid, item: "[Ring of Favor and Protection](db:rings/ring-143) and Cloranthy Ring. The first is never taken off", via: "step:25-darkmoon-lautrec", fallback: "Cloranthy Ring and Red-Blossom Ring" }
---

::::play{#knight-of-astora-play}
- **The idea:** block, hit, heal. The safest of the six for somebody new. Your holy sword does steel and **lightning** damage in the same swing. Start as a **Cleric** with the **Red-Blossom Ring** as your gift.
- **Hotbar:** sword in the right hand, shield and Canvas Talisman in the left. Estus first in the items, miracles on the D-pad.
- **Positioning and defence:** walk with the shield up, lower it to get stamina back. Stay under half of your carry limit.
- **Watch out for:** your shield doesn't parry. Some bosses shrug off lightning, so carry a plain second weapon.
::::

::::play{#knight-of-astora-play-early stage=early}
- **Hotbar:** Mace and shield. [Heal](db:spells/spell-5000) for the walks between fights.
- **In a fight:** block the first swing, hit back twice, block again. [Force](db:spells/spell-5300) pushes a crowd off you.
- **Bosses:** hold the Mace or Claymore with **Y** and use a [Gold Pine Resin](step:03-upper-burg-yard). Drink Estus in a fight. Heal takes too long.
- **Watch out for:** put the first shards into the Mace. The holy sword uses another stone.
::::

::::play{#knight-of-astora-play-mid stage=mid}
- **Hotbar:** [Astora's Straight Sword](db:rare-weapons/rare-209000), shield, [Lightning Spear](db:spells/spell-5500) (20 Faith) and Heal. From Anor Londo, [Holy Weapon](db:spells/spell-5960) (14 Faith).
- **In a fight:** one Lightning Spear as they walk up, then shield and sword. Below half health the sword gives you 2 health every 3 seconds.
- **Bosses:** cast Holy Weapon first, then fight. Against :spoiler[Ornstein, Artorias, Manus and Kalameet], use the Mace or Claymore, and leave the spears alone. [The boss list](db:bosses) names the others.
- **Watch out for:** the sword's healing is slow. It helps on the way to the next fight, not in one.
::::

::::play{#knight-of-astora-play-late stage=late}
- **Hotbar:** Astora's Straight Sword, [Sunlight Blade](db:spells/spell-5900) and [Great Lightning Spear](db:spells/spell-5510) (both 30 Faith), and [Replenishment](db:spells/spell-5040) (16).
- **In a fight:** keep Replenishment running and play the same safe game.
- **Bosses:** cast Sunlight Blade just inside the fog. You have **one** cast for each rest. Where lightning is weak, take [Darkmoon Blade](db:spells/spell-5910), which adds magic, or Holy Weapon on the second weapon.
- **Watch out for:** a boss that resists both lightning and magic, such as :spoiler[Artorias], calls for plain steel.
::::

::::bracket{#knight-of-astora-b-02-20 stage=early levels="2–20"}
- **Attributes:** Dexterity **12**. The holy sword needs 10, and the Short Bow for the dragon's tail in the Parish needs 12. Vitality 16, Endurance 15, Strength 13, Faith 16.
- **Gear check:** the Mace at +3 or better, and a shield that blocks all physical damage.
::::

::::bracket{#knight-of-astora-b-21-45 stage=mid levels="21–45"}
- **Attributes:** Faith **20** first, then 25. Vitality 24, Endurance 20, Strength 16.
- **Gear check:** the holy sword at +1 or better, and Lightning Spear set.
::::

::::bracket{#knight-of-astora-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Faith **30**, Attunement 14 for a third slot, Vitality 30, Endurance 25, Strength 20, Dexterity 15.
- **Gear check:** the sword at +3 or better, the second weapon at +10.
::::

::::bracket{#knight-of-astora-b-71-95 stage=late levels="71–95"}
- **Attributes:** Faith 40, Vitality 35, Endurance 30, Dexterity 20.
- **Gear check:** the sword at +5, Sunlight Blade set.
::::

::::bracket{#knight-of-astora-b-96-120 stage=late levels="96 and up"}
- **Attributes:** Vitality 45, Endurance 35, Strength 30.
- **Gear check:** the second weapon at +15.
::::

::::loot{#knight-of-astora-loot-1 from=00-setup to=05-first-bell}
- **Look for:** Titanite Shards for the Mace, and Gold Pine Resin.
- **Equip if found:** Heater Shield (Burg merchant), Claymore (Undead Parish).
- **Swap when:** the Claymore is at the Mace's level. Before that the Mace does the job.
::::

::::loot{#knight-of-astora-loot-2 from=06-darkroot to=18-sens-2}
- **Look for:** **Twinkling Titanite**. All of it goes into the holy sword.
- **Equip if found:** [Astora's Straight Sword](db:rare-weapons/rare-209000), [Cloranthy Ring](db:rings/ring-104).
- **Swap when:** you have the sword and 14 Faith. Even at +0 it beats a Mace +5 on paper.
::::

::::loot{#knight-of-astora-loot-3 from=19-anor-londo to=29-four-kings}
- **Look for:** souls. The Giant Blacksmith sells Twinkling Titanite for 8,000 each.
- **Equip if found:** [Holy Weapon](db:spells/spell-5960), [Ring of Favor and Protection](db:rings/ring-143), [Darkmoon Blade](db:spells/spell-5910), [Sunlight Blade](db:spells/spell-5900).
- **Swap when:** the Kings are dead. Then put the Ring of Favor and Protection on for good. Before that, both ring slots have a job in the dark. With 24 Faith, the Darkmoon Talisman, a gift with Darkmoon Blade, can then replace the Canvas one. Compare the two on the status screen.
::::

::::loot{#knight-of-astora-loot-4 from=30-catacombs to=44-ash-lake-2}
- **Look for:** Sunlight Medals from the bugs in Lost Izalith. You offer ten later.
- **Equip if found:** [Replenishment](db:spells/spell-5040) and [Great Heal](db:spells/spell-5010) (Rhea).
- **Swap when:** a boss resists lightning. In Oolacile that is nearly all of them.
::::

::::loot{#knight-of-astora-loot-5 from=45-kiln-farm to=50-dream-gwyn}
- **Look for:** Titanite Chunks for the second weapon.
- **Equip if found:** [Great Lightning Spear](db:spells/spell-5510), [Sunlight Spear](db:spells/spell-5520) (40 Faith).
- **Swap when:** the Mace or Claymore can go to +15. Let it be the weapon for that achievement.
::::

::::loot{#knight-of-astora-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** [Endless Lightning Spear](db:spells/spell-6220) in Ash Lake. It needs 25 Faith and **2 slots**, and never runs out.
- **Equip if found:** [Homing Bolt](db:spells/spell-6090) (25 Faith), if you like it.
- **Swap when:** you own the endless spear. It replaces two smaller miracles.
::::

:::step{#knight-of-astora-mace kind=prep priority=recommended est=3m after=04-parish-andre before=05-first-bell grants="A weapon that lasts until the holy sword" ifSkipped="The first bosses take longer"}
### Raise the Mace with Andre
1. Give your **Titanite Shards** to the Mace, not to the holy sword you find later. That one takes Twinkling Titanite.
2. Stop at **+5** at the latest. Nine shards get you there.
3. Did you pick up the Claymore and like it better? Then choose one of them now, and stay with it.

You use this weapon to the end, against everything that shrugs off lightning.

Done when: the **Mace** or **Claymore** has taken all your shards.
:::

:::step{#knight-of-astora-twinkling kind=prep priority=recommended est=6m after=20-anor-londo-2-smith before=22-cathedral grants="A holy sword that keeps up with the bosses" ifSkipped="It stays weaker than a plain weapon at +10"}
### Raise Astora's Straight Sword
1. Count your **Twinkling Titanite**. The sword takes 1, 1, 2, 2 and then 4: **10** for +5.
2. The **Giant Blacksmith** sells it for 8,000 souls a piece. The round of the Silver Knights in the next part pays for it.
3. Buy what you need for **+3** first: 4 pieces. The rest can wait.

On paper, before the enemy's defence, the sword +5 does about **340**: 190 physical and 150 lightning.

Done when: the sword is at **+3** or better.
:::
