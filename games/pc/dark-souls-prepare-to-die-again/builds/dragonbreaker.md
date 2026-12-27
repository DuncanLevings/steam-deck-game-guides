---
id: dragonbreaker
title: "Dragonbreaker"
summary: "The biggest weapons in both hands. Every hit counts, most enemies fall over."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://www.nexusmods.com/darksouls/mods/1372" }
stages:
  - { id: early, title: "Zweihander",    from: "level 7" }
  - { id: mid,   title: "Heavy hitter",  from: "level 21" }
  - { id: late,  title: "Dragon's tooth", from: "goal:dragonbreaker-tooth" }
goals:
  - id: dragonbreaker-zweihander
    kind: item
    target: "Zweihander (24 Strength, or 16 in both hands, and 10 Dexterity)"
    by: "04-parish"
    unlocks: "Your weapon for the first half"
  - id: dragonbreaker-wolf
    kind: item
    target: "[Wolf Ring](db:rings/ring-146)"
    by: "06-darkroot"
    unlocks: "40 poise, so that small hits don't stop your swing"
  - id: dragonbreaker-ten
    kind: item
    target: "Your main weapon at +10"
    by: "22-cathedral"
    unlocks: "Enough damage for the rest of Anor Londo"
  - id: dragonbreaker-tooth
    kind: item
    target: "[Dragon Tooth](db:rare-weapons/rare-854000) (35 Strength, or 24 in both hands)"
    by: "44-ash-lake-2"
    unlocks: "A huge club that needs only Dragon Scales"
    steps: [dragonbreaker-tooth-up]
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Bastard Sword (16 Strength, 10 Dexterity)", via: "You find it in the Asylum as a Bandit", fallback: "A Longsword from Andre, 1,000 souls" }
      - { stage: early, item: "Zweihander, held in both hands", via: "step:04-parish-lift", fallback: "Bastard Sword" }
      - { stage: mid, item: "Demon's Great Hammer, held in both hands (26 Strength; 38 in one hand)", via: "step:dragonbreaker-hammer", fallback: "Zweihander +10" }
      - { stage: late, item: "[Dragon Tooth](db:rare-weapons/rare-854000) +5, or the Demon's Great Hammer +15 if you have it", via: "step:dragonbreaker-tooth-up", fallback: "Zweihander +15" }
  - slot: Second weapon
    tiers:
      - { stage: mid, item: "Zweihander, for enemies that blunt weapons hurt less. Keep it in your bag until then", via: "step:04-parish-lift", fallback: "Claymore from the [Parish](step:04-parish-black-knight)" }
      - { stage: late, item: "Zweihander +10 or better", via: "step:46-smithing-1-strongest", fallback: "Zweihander at any level" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Large Leather Shield, for arrows. You lower it to swing with both hands", via: "You find it in the Asylum as a Bandit", fallback: "Heater Shield from the Burg merchant" }
      - { stage: mid, item: "Grass Crest Shield (10 Strength), which refills stamina faster", via: "step:06-darkroot-tower", fallback: "Large Leather Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "What you find, as long as you stay under half of your carry limit", via: "You start in it", fallback: "Hard Leather set" }
      - { stage: mid, item: "Elite Knight set, piece by piece as your limit grows", via: "step:18-sens-2-merchant", fallback: "The same set lies free in the valley of the [Catacombs](step:30-catacombs-valley)" }
      - { stage: late, item: "One or two pieces of Havel's armour, if you still roll fast", via: "step:44-ash-lake-2-havel", fallback: "Elite Knight set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Wolf Ring](db:rings/ring-146) and [Cloranthy Ring](db:rings/ring-104)", via: "step:06-darkroot-wolf", fallback: "Any ring you find" }
      - { stage: mid, item: "Wolf Ring and [Havel's Ring](db:rings/ring-100), 20% more carry limit", via: "step:14-gaping-dragon-havel", fallback: "Wolf Ring and Cloranthy Ring" }
      - { stage: late, item: "Wolf Ring and [Ring of Favor and Protection](db:rings/ring-143), never taken off", via: "step:25-darkmoon-lautrec", fallback: "Wolf Ring and Havel's Ring" }
---

::::play{#dragonbreaker-play}
- **The idea:** one hit from you is worth three from anyone else, and it knocks most enemies down. Start as a **Bandit**. Take the **10 Black Firebombs** as your gift: they win you a great hammer in the first ten minutes.
- **Hotbar:** big weapon in the right hand, a light shield in the left. Estus first in the items.
- **Positioning and defence:** press **Y** and hold the weapon in both hands. This makes your Strength count half as much again. Stay under half of your carry limit so that you roll fast.
- **Watch out for:** a missed swing costs a lot of time and stamina. Always keep enough stamina for one roll.
::::

::::play{#dragonbreaker-play-early stage=early}
- **Hotbar:** Bastard Sword, then the Zweihander from Firelink.
- **In a fight:** the heavy attack (**RT**) slams down and flattens hollows and soldiers. Hit them again as they get up.
- **Bosses:** one swing after each of their attacks, never two. Then roll.
- **Watch out for:** walls. A long sword bounces off them, so step back into the open before you swing.
::::

::::play{#dragonbreaker-play-mid stage=mid}
- **Hotbar:** Demon's Great Hammer if you have it. The Zweihander stays with you for slashing.
- **In a fight:** let the shield down and swing first. With the Wolf Ring, a light hit no longer stops you.
- **Bosses:** wait for the end of a combo, then one heavy hit. Resins work on both weapons.
- **Watch out for:** blunt weapons do less to :spoiler[the Stray Demon and the Demon Firesage]. Take the Zweihander there. The hammer weighs 20 and the Zweihander 10, and a spare weapon in the second slot counts too. Carry one and leave the other in your bag.
::::

::::play{#dragonbreaker-play-late stage=late}
- **Hotbar:** Dragon Tooth or Demon's Great Hammer, both in two hands.
- **In a fight:** one swing for one enemy. Rest your stamina behind the shield in between.
- **Bosses:** :spoiler[Artorias and Kalameet] take the most from blunt weapons. Your heavy hits also stop :spoiler[Artorias] sooner when he gathers dark light.
- **Watch out for:** Havel's whole set weighs 50. All of it together will end your fast roll.
::::

::::bracket{#dragonbreaker-b-07-20 stage=early levels="7–20"}
- **Attributes:** your 16 Strength is enough for the Zweihander in both hands. Vitality 16, Endurance 17, Strength 18.
- **Gear check:** the Zweihander at +3 or better, and a fast roll with it.
::::

::::bracket{#dragonbreaker-b-21-45 stage=mid levels="21–45"}
- **Attributes:** Vitality 25, Endurance 25, Strength **26** for the great hammer in both hands.
- **Gear check:** the Wolf Ring on. Your main weapon at +5 or better.
::::

::::bracket{#dragonbreaker-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Strength 35, Vitality 33, Endurance 33.
- **Gear check:** the main weapon at +10.
::::

::::bracket{#dragonbreaker-b-71-95 stage=late levels="71–95"}
- **Attributes:** Vitality 41, Endurance 40, Strength 45.
- **Gear check:** the main weapon at +12 or better, or the Dragon Tooth at +3.
::::

::::bracket{#dragonbreaker-b-96-120 stage=late levels="96 and up"}
- **Attributes:** Strength **50**, where it stops paying. Vitality 52, Endurance 49.
- **Gear check:** the hammer or Zweihander at +15, the Dragon Tooth at +5.
::::

::::loot{#dragonbreaker-loot-1 from=00-setup to=07-lower-burg}
- **Look for:** a **Short Bow** for the dragon's tail in the Parish. It wants 12 Dexterity and you have 10, so it shoots weaker. Bring more than 40 arrows. Then Titanite Shards. If you have the great hammer, save them for it until you have 26 Strength. If you don't, they go into the Zweihander.
- **Equip if found:** Zweihander, [Wolf Ring](db:rings/ring-146), Grass Crest Shield.
- **Swap when:** you hold the Zweihander. The Bastard Sword is done.
::::

::::loot{#dragonbreaker-loot-2 from=08-depths to=18-sens-2}
- **Look for:** Large Titanite Shards.
- **Equip if found:** [Havel's Ring](db:rings/ring-100).
- **Swap when:** the [Dragon King Greataxe](db:rare-weapons/rare-752000) (35 Strength) is in your bag: leave it there. On paper it is weaker than your weapons at +10, and it takes no resin.
::::

::::loot{#dragonbreaker-loot-3 from=19-anor-londo to=29-four-kings}
- **Look for:** Titanite Chunks. Keep the slab from the Asylum's cellar for your main weapon.
- **Equip if found:** the armour of Tarkus, one piece at a time.
- **Swap when:** the Kings are dead. Then put the [Ring of Favor and Protection](db:rings/ring-143) on for good. Before that, both ring slots have a job in the dark.
::::

::::loot{#dragonbreaker-loot-4 from=30-catacombs to=43-izalith}
- **Look for:** **Dragon Scales**, for the Dragon Tooth later. Don't spend them on anything else.
- **Equip if found:** the free Elite Knight set (Catacombs).
- **Swap when:** the skeletons in the Catacombs keep standing up. Kill the necromancer with the lantern first. Or let Andre, who has the Divine Ember from you, turn a cheap weapon at +5 into a Divine one, which keeps them down. You need a Divine weapon for an achievement later anyway.
::::

::::loot{#dragonbreaker-loot-5 from=44-ash-lake-2 to=50-dream-gwyn}
- **Look for:** the rest of the Dragon Scales, and Titanite Chunks for the smithing phases.
- **Equip if found:** [Dragon Tooth](db:rare-weapons/rare-854000), and Havel's gauntlets or helm.
- **Swap when:** the Dragon Tooth is at +3 or better, unless your hammer is already at +10. Then the hammer still hits harder on paper.
::::

::::loot{#dragonbreaker-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** the upgraded Wolf and Havel's rings along the way.
- **Equip if found:** the other hammers and axes, for fun. Smough's Hammer asks for 36 Strength or more.
- **Swap when:** you'd like a change. Nothing in the later runs is needed for this build.
::::

:::step{#dragonbreaker-hammer kind=collect priority=optional est=6m after=01-asylum-cell before=01-asylum-flee grants="The Demon's Great Hammer, the hardest hitter of this build on paper" ifSkipped="The Zweihander carries you, and the Dragon Tooth comes later"}
### Optional: Bomb the first demon
You can beat the first boss at the very first meeting, but only with the **10 Black Firebombs** from your gift. Only then does it leave its hammer.

1. Rest at the courtyard bonfire. Put the Black Firebombs in an item slot.
2. Go through the big doors. The demon lands in front of you.
3. Run round to the side and get some distance.
4. Wait for a slam, throw **one** bomb with **X**, and move again. It has about 800 health.
5. When it takes off, run out from under it.
6. Out of bombs, or nearly dead? Run through the doorway on the **left**, as the next step says. Nothing is lost but the hammer.

If you win, you get the **Demon's Great Hammer**. You still need your weapon, shield and flask, so go through the left doorway afterwards and follow the route. Tick the boss step when you reach it.

Done when: you have the **Demon's Great Hammer**, or you've run.
:::

:::step{#dragonbreaker-tooth-up kind=prep priority=recommended est=6m after=44-ash-lake-2-leave before=45-kiln-farm grants="A huge club ready for the last bosses" ifSkipped="Stay with your weapon at +10 or better"}
### Raise the Dragon Tooth
1. Count your **Dragon Scales**. The Dragon Tooth takes 1, 1, 2, 2 and then 4: **10** for +5.
2. Go to **Andre** or the Giant Blacksmith and give it all you have.
3. Hold it in both hands. That needs **24** Strength instead of 35.

On paper, before the enemy's defence and with 40 Strength, the Dragon Tooth +5 does about **620**. A Zweihander +15 does about 520, and the Demon's Great Hammer +15 about 700.

Done when: every **Dragon Scale** you had is in the Dragon Tooth, or you've chosen to keep your hammer.
:::
