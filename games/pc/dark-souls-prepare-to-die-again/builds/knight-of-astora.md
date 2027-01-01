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
      - { stage: late, item: "Mace or Claymore at +15", via: "step:46-smithing-1-strongest", fallback: "+10" }
  - slot: Shield
    tiers:
      - { stage: early, item: "East-West Shield, then the Heater Shield", via: "The first is in the Asylum. The [Burg merchant](step:03-upper-burg-merchant) sells the second for 1,000", fallback: "Any shield that blocks all physical damage" }
      - { stage: mid, item: "Heater Shield, raised a few levels, once your weapon has its shards", via: "step:08-depths-embers", fallback: "Heater Shield as it is" }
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

::::bracket{#knight-of-astora-b-02-20 stage=early levels="2–20" after=06-darkroot}
- **Attributes:** Dexterity **12**. The holy sword needs 10, and the Short Bow for the dragon's tail in the Parish needs 12. Vitality 16, Endurance 15, Strength 13, Faith 16.
- **Gear check:** the Mace at +3 or better, and a shield that blocks all physical damage.
::::

::::bracket{#knight-of-astora-b-21-45 stage=mid levels="21–45" after=18-sens-2}
- **Attributes:** Faith **20** first, then 25. Vitality 24, Endurance 20, Strength 16.
- **Gear check:** the holy sword at +1 or better, and Lightning Spear set.
::::

::::bracket{#knight-of-astora-b-46-70 stage=mid levels="46–70" after=32-oolacile}
- **Attributes:** Faith **30**, Attunement 14 for a third slot, Vitality 30, Endurance 25, Strength 20, Dexterity 15.
- **Gear check:** the sword at +3 or better, the second weapon at +10.
::::

::::bracket{#knight-of-astora-b-71-95 stage=late levels="71–95" after=45-kiln-farm}
- **Attributes:** Faith 40, Vitality 35, Endurance 30, Dexterity 20.
- **Gear check:** the sword at +5, Sunlight Blade set.
::::

::::bracket{#knight-of-astora-b-96-120 stage=late levels="96 and up" after=61-r2-kings}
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
- **Equip if found:** [Holy Weapon](step:20-anor-londo-2-upper), [Ring of Favor and Protection](db:rings/ring-143), [Darkmoon Blade](step:25-darkmoon-offer), [Sunlight Blade](db:spells/spell-5900).
- **Swap when:** the Kings are dead. Then put the Ring of Favor and Protection on for good. Before that, both ring slots have a job in the dark. With 24 Faith, the Darkmoon Talisman, a gift with Darkmoon Blade, can then replace the Canvas one. Compare the two on the status screen.
::::

::::loot{#knight-of-astora-loot-4 from=30-catacombs to=44-ash-lake-2}
- **Look for:** Sunlight Medals from the bugs in Lost Izalith. You offer ten later.
- **Equip if found:** [Replenishment](step:31-tomb-rescue) and [Great Heal](step:31-tomb-rhea) (Rhea).
- **Swap when:** a boss resists lightning. In Oolacile that is nearly all of them.
::::

::::loot{#knight-of-astora-loot-5 from=45-kiln-farm to=50-dream-gwyn}
- **Look for:** Titanite Chunks for the second weapon.
- **Equip if found:** [Great Lightning Spear](step:48-collections-medals), [Sunlight Spear](step:50-dream-gwyn-spear) (40 Faith).
- **Swap when:** the Mace or Claymore can go to +15. Let it be the weapon for that achievement.
::::

::::loot{#knight-of-astora-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** the endless spear in Ash Lake. It needs 25 Faith and **2 slots**, and never runs out.
- **Equip if found:** [Endless Lightning Spear](step:54-r2-fire-spear), and [Homing Bolt](step:56-r2-anor-londo-pair) (25 Faith), if you like it.
- **Swap when:** you own the endless spear. It replaces two smaller miracles.
::::

::::note{#knight-of-astora-note-01-asylum-class for=01-asylum-class}
Pick the **Cleric** and the **Red-Blossom Ring**.
::::

::::note{#knight-of-astora-note-01-asylum-demon for=01-asylum-demon}
**Mace** in both hands. The shield doesn't help here: walk out of the slams.
::::

::::note{#knight-of-astora-note-02-firelink-level for=02-firelink-level}
First Dexterity **12**: 10 for your holy sword, 12 for the bow in the Parish. Then Vitality.
::::

::::note{#knight-of-astora-note-02-firelink-miracles for=02-firelink-miracles}
[Heal](db:spells/spell-5000) and [Force](db:spells/spell-5300) are the two you use. Set them at the bonfire.
::::

::::note{#knight-of-astora-note-03-upper-burg-merchant for=03-upper-burg-merchant}
Buy the **Heater Shield** too, 1,000 souls. It is your shield for the rest of the game.
::::

::::note{#knight-of-astora-note-03-upper-burg-taurus for=03-upper-burg-taurus}
**Gold Pine Resin** on the Mace for the demon.

:::plan
Use the plain Mace with one hand on the knight. One hit, then look at his health.
:::
::::

::::note{#knight-of-astora-note-04-parish-black-knight for=04-parish-black-knight}
The **Claymore** behind him is a good second weapon: 16 Strength, or 11 in both hands. Take it or stay with the Mace, but raise only one of the two.
::::

::::note{#knight-of-astora-note-05-first-bell-gargoyles for=05-first-bell-gargoyles}
**Charcoal Pine Resin** from the Burg on the Mace or Claymore. Fire hurts these most.

:::plan
Your shield doesn't stop their fire. Step to the side of the head instead of blocking.
:::
::::

::::note{#knight-of-astora-note-05-first-bell-sunlight for=05-first-bell-sunlight}
[Lightning Spear](db:spells/spell-5500) is yours to use from **20** Faith on. Make that your next big goal.
::::

::::note{#knight-of-astora-note-06-darkroot-astora for=06-darkroot-astora}
This is your sword to the end: 10 Strength, 10 Dexterity, 14 Faith. Put it in your hand as soon as you have those. It grows only with **Twinkling Titanite**, so keep every piece.
::::

::::note{#knight-of-astora-note-06-darkroot-butterfly for=06-darkroot-butterfly}
[Astora's Straight Sword](db:rare-weapons/rare-209000) works better than the Mace here if you have 14 Faith. Your second **Charcoal Pine Resin** goes well on it.
::::

::::note{#knight-of-astora-note-06-darkroot-andre for=06-darkroot-andre}
Plain shards go into your **Mace** or **Claymore**, up to +5. The holy sword doesn't take them.
::::

::::note{#knight-of-astora-note-07-lower-burg-capra for=07-lower-burg-capra}
[Astora's Straight Sword](db:rare-weapons/rare-209000). Lightning hurts it most.

:::plan
With your shield up you can take the first charge. Then go to the ledge.
:::
::::

::::note{#knight-of-astora-note-08-depths-embers for=08-depths-embers}
Large Titanite Shards go into your **second weapon**. It needs +10 for the bosses that shrug off lightning.
::::

::::note{#knight-of-astora-note-12-quelaag-boss for=12-quelaag-boss}
[Astora's Straight Sword](db:rare-weapons/rare-209000): lightning is right for both sisters. With 20 Faith, set [Lightning Spear](db:spells/spell-5500).

:::plan
Throw a spear while the spider spits lava. Keep a few for the sister: she has no defence against lightning.
:::
::::

::::note{#knight-of-astora-note-13-ceaseless-boss for=13-ceaseless-boss}
Mace or Claymore in both hands, or [Astora's Straight Sword](db:rare-weapons/rare-209000). Leave the shield down: roll away from the arm.
::::

::::note{#knight-of-astora-note-14-gaping-dragon-boss for=14-gaping-dragon-boss}
[Astora's Straight Sword](db:rare-weapons/rare-209000) and [Lightning Spear](db:spells/spell-5500). Lightning hurts it most.

:::plan
Throw a spear each time it rears up and shows its belly, then run to the side.
:::
::::

::::note{#knight-of-astora-note-14-gaping-dragon-havel for=14-gaping-dragon-havel}
[Astora's Straight Sword](db:rare-weapons/rare-209000) for the backstabs. Don't block him, not even with a good shield.
::::

::::note{#knight-of-astora-note-15-valley-undead-dragon for=15-valley-undead-dragon}
[Lightning Spear](db:spells/spell-5500) from across the gap. Lightning is one of its weak sides.
::::

::::note{#knight-of-astora-note-15-valley-coin for=15-valley-coin}
The **Twinkling Titanite** here goes into [Astora's Straight Sword](db:rare-weapons/rare-209000).
::::

::::note{#knight-of-astora-note-16-asylum-return-knights for=16-asylum-return-knights}
Lightning hurts them most. One [Lightning Spear](db:spells/spell-5500) as they walk up, then shield and [Astora's Straight Sword](db:rare-weapons/rare-209000).
::::

::::note{#knight-of-astora-note-16-asylum-return-stray for=16-asylum-return-stray}
[Astora's Straight Sword](db:rare-weapons/rare-209000), not the Mace. Blunt weapons do less here and lightning does more.
::::

::::note{#knight-of-astora-note-18-sens-2-merchant for=18-sens-2-merchant}
Buy the **Elite Knight** body first, then the legs. Stay under half of your carry limit.
::::

::::note{#knight-of-astora-note-18-sens-2-golem for=18-sens-2-golem}
[Astora's Straight Sword](db:rare-weapons/rare-209000) and [Lightning Spear](db:spells/spell-5500). Lightning is its weak side.
::::

::::note{#knight-of-astora-note-19-anor-londo-archers for=19-anor-londo-archers}
Lightning hardly hurts Silver Knights. From here to the pair, fight them with the **Mace** or **Claymore**.
::::

::::note{#knight-of-astora-note-20-anor-londo-2-upper for=20-anor-londo-2-upper}
Set [Holy Weapon](db:spells/spell-5960). It adds a lot of plain damage for a minute, on any of your weapons, and your hits heal a little. You have **3** casts.
::::

::::note{#knight-of-astora-note-20-anor-londo-2-smith for=20-anor-londo-2-smith}
Bring your **second weapon** to +10 now. The next boss shrugs off lightning.
::::

::::note{#knight-of-astora-note-21-silver-knights-farm for=21-silver-knights-farm}
Use the **Mace** or **Claymore** with [Holy Weapon](db:spells/spell-5960), not the holy sword.
::::

::::note{#knight-of-astora-note-22-cathedral-pair for=22-cathedral-pair}
Second weapon with [Holy Weapon](db:spells/spell-5960) for the thin one: lightning does nothing to him. Against the big one, the **Claymore** beats the Mace.

:::plan
Cast behind a pillar, never in the open. Keep the second cast for the big one. He is charged with lightning by then, so leave your spears out.
:::
::::

::::note{#knight-of-astora-note-24-painted-world-2-priscilla for=24-painted-world-2-priscilla}
[Astora's Straight Sword](db:rare-weapons/rare-209000) and [Lightning Spear](db:spells/spell-5500). Lightning is one of her weak sides.

:::plan
Throw a spear only while you can see her.
:::
::::

::::note{#knight-of-astora-note-24-painted-world-2-dream for=24-painted-world-2-dream}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Holy Weapon](db:spells/spell-5960). Lightning works here too.

:::plan
A shield stops the blade, but watch your bleed bar.
:::
::::

::::note{#knight-of-astora-note-25-darkmoon-lautrec for=25-darkmoon-lautrec}
His ring is one of your two lasting ones. Leave it in the bag until the Kings are dead.

:::plan
[Lightning Spear](db:spells/spell-5500) hits the far helper from behind your pillar.
:::
::::

::::note{#knight-of-astora-note-25-darkmoon-offer for=25-darkmoon-offer}
[Darkmoon Blade](db:spells/spell-5910) needs **30** Faith. It is for bosses that fear magic. The talisman that comes with it can replace yours from 24 Faith on: compare the two.
::::

::::note{#knight-of-astora-note-26-sif-sif for=26-sif-sif}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with a **Charcoal Pine Resin**. Leave your spears out once Oscar is there.
::::

::::note{#knight-of-astora-note-28-dark-sun-trio for=28-dark-sun-trio}
[Darkmoon Blade](db:spells/spell-5910) if you have 30 Faith. Magic works best here, and one of the three shrugs off lightning.
::::

::::note{#knight-of-astora-note-28-dark-sun-gwyndolin for=28-dark-sun-gwyndolin}
He shrugs off lightning and magic. Mace or Claymore with **Charcoal Pine Resin**.
::::

::::note{#knight-of-astora-note-28-dark-sun-chest for=28-dark-sun-chest}
This is your best buff: 30 Faith, **one** cast for each rest. Use it on [Astora's Straight Sword](db:rare-weapons/rare-209000) just inside a boss's fog.
::::

::::note{#knight-of-astora-note-28-dark-sun-prince for=28-dark-sun-prince}
Same as the fight before: second weapon with **Charcoal Pine Resin**, no lightning.
::::

::::note{#knight-of-astora-note-29-four-kings-prep for=29-four-kings-prep}
Set [Sunlight Blade](db:spells/spell-5900) if you have 30 Faith. The [Cloranthy Ring](db:rings/ring-104) goes in the second slot. The [Ring of Favor and Protection](db:rings/ring-143) waits until you are out of here.
::::

::::note{#knight-of-astora-note-29-four-kings-boss for=29-four-kings-boss}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), or with Gold Pine Resin. Lightning hurts them most.
::::

::::note{#knight-of-astora-note-29-four-kings-leave for=29-four-kings-leave}
You are out of the dark. Wear the [Ring of Favor and Protection](db:rings/ring-143) and the [Cloranthy Ring](db:rings/ring-104) from now on, and never take the first one off.
::::

::::note{#knight-of-astora-note-30-catacombs-valley for=30-catacombs-valley}
This **Elite Knight** set is free. Take the pieces you didn't buy.
::::

::::note{#knight-of-astora-note-30-catacombs-pinwheel for=30-catacombs-pinwheel}
[Astora's Straight Sword](db:rare-weapons/rare-209000) and [Lightning Spear](db:spells/spell-5500) for the boss. The **Mace** breaks the wheels fastest.
::::

::::note{#knight-of-astora-note-31-tomb-rescue for=31-tomb-rescue}
[Replenishment](db:spells/spell-5040) heals you slowly while you fight. Keep it set from here on.
::::

::::note{#knight-of-astora-note-31-tomb-rhea for=31-tomb-rhea}
[Great Heal](db:spells/spell-5010) needs 24 Faith. Set it in the place of Heal.
::::

::::note{#knight-of-astora-note-32-oolacile-golem for=32-oolacile-golem}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900). Lightning and blunt weapons both work.
::::

::::note{#knight-of-astora-note-32-oolacile-guardian for=32-oolacile-guardian}
Lightning does little in this land. Take the **Mace** or **Claymore** at +10 with [Holy Weapon](db:spells/spell-5960).
::::

::::note{#knight-of-astora-note-33-artorias-boss for=33-artorias-boss}
The **Mace** is best: he is weak to blunt weapons. Put [Holy Weapon](db:spells/spell-5960) on it, because it adds plain damage and he resists all the rest.
::::

::::note{#knight-of-astora-note-35-manus-ring for=35-manus-ring}
If you wear the [Ring of Favor and Protection](db:rings/ring-143), this ring goes in the **other** slot.
::::

::::note{#knight-of-astora-note-35-manus-boss for=35-manus-boss}
Second weapon with [Holy Weapon](db:spells/spell-5960). Leave lightning and magic out.
::::

::::note{#knight-of-astora-note-36-kalameet-boss for=36-kalameet-boss}
**Mace** with [Holy Weapon](db:spells/spell-5960). Blunt weapons hurt him most, lightning does little.

:::plan
Cast again when he flies off. The buff lasts only a minute.
:::
::::

::::note{#knight-of-astora-note-37-dream-manus-fight for=37-dream-manus-fight}
Second weapon with [Holy Weapon](db:spells/spell-5960): the Mace is best for the knight. No spears.
::::

::::note{#knight-of-astora-note-39-archives-shelves for=39-archives-shelves}
There is **Twinkling Titanite** here and in the rooms with books. It goes into [Astora's Straight Sword](db:rare-weapons/rare-209000).
::::

::::note{#knight-of-astora-note-40-seath-boss for=40-seath-boss}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900). Lightning is one of his weak sides.
::::

::::note{#knight-of-astora-note-41-nito-boss for=41-nito-boss}
**Charcoal Pine Resin** on your second weapon. The Mace also breaks his small skeletons fastest.
::::

::::note{#knight-of-astora-note-42-demon-ruins-firesage for=42-demon-ruins-firesage}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), not the Mace. Lightning hurts it most.
::::

::::note{#knight-of-astora-note-42-demon-ruins-centipede for=42-demon-ruins-centipede}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Darkmoon Blade](db:spells/spell-5910). Magic hurts it most. The ring from this place goes in the slot of the [Cloranthy Ring](db:rings/ring-104).
::::

::::note{#knight-of-astora-note-43-izalith-bug for=43-izalith-bug}
The bugs here drop **Sunlight Medals**. Keep them: you offer ten later for a stronger spear.
::::

::::note{#knight-of-astora-note-43-izalith-bed for=43-izalith-bed}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900) or [Darkmoon Blade](db:spells/spell-5910). Both work.
::::

::::note{#knight-of-astora-note-44-ash-lake-2-havel for=44-ash-lake-2-havel}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900). Lightning gets through his armour better than steel.

:::plan
Don't block. Step past the club and hit once.
:::
::::

::::note{#knight-of-astora-note-45-kiln-farm-knights for=45-kiln-farm-knights}
[Lightning Spear](db:spells/spell-5500), then [Astora's Straight Sword](db:rare-weapons/rare-209000): lightning hurts them most. The Gold Serpent Ring goes in the slot of the [Cloranthy Ring](db:rings/ring-104).
::::

::::note{#knight-of-astora-note-46-smithing-1-strongest for=46-smithing-1-strongest}
Take your **Mace** or **Claymore**. The holy sword can't be used here: it stops at +5.
::::

::::note{#knight-of-astora-note-48-collections-medals for=48-collections-medals}
[Great Lightning Spear](db:spells/spell-5510) (30 Faith) replaces [Lightning Spear](db:spells/spell-5500) in its slot. It has as many casts.
::::

::::note{#knight-of-astora-note-49-gwyn-prepare for=49-gwyn-prepare}
The first enemy shrugs off lightning, the second one fears it. Take **both** weapons, a **Charcoal Pine Resin** for the first, and keep [Sunlight Blade](db:spells/spell-5900) for the second.
::::

::::note{#knight-of-astora-note-49-gwyn-boss for=49-gwyn-boss}
Second weapon with **Charcoal Pine Resin**. No spears.

:::plan
Block two slashes at most, then step away. [Replenishment](db:spells/spell-5040) before the fog helps through the whole fight.
:::
::::

::::note{#knight-of-astora-note-49-gwyn-oscar for=49-gwyn-oscar}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900). Lightning hurts him most.

:::plan
Cast behind the rock before he reaches you, or open with [Great Lightning Spear](db:spells/spell-5510).
:::
::::

::::note{#knight-of-astora-note-50-dream-gwyn-spear for=50-dream-gwyn-spear}
[Sunlight Spear](db:spells/spell-5520) needs **40** Faith and 2 slots. It has 5 casts.
::::

::::note{#knight-of-astora-note-50-dream-gwyn-boss for=50-dream-gwyn-boss}
Second weapon with **Charcoal Pine Resin** or [Holy Weapon](db:spells/spell-5960). Lightning does almost nothing in all four stages.
::::

::::note{#knight-of-astora-note-51-r2-bell-asylum-demon for=51-r2-bell-asylum-demon}
[Great Lightning Spear](db:spells/spell-5510). Lightning hurts it most.
::::

::::note{#knight-of-astora-note-51-r2-bell-stray for=51-r2-bell-stray}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), not the Mace.
::::

::::note{#knight-of-astora-note-52-r2-darkroot-butterfly for=52-r2-darkroot-butterfly}
Lightning spears reach it in the air.
::::

::::note{#knight-of-astora-note-53-r2-depths-quelaag for=53-r2-depths-quelaag}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900). Keep a spear for the sister.
::::

::::note{#knight-of-astora-note-54-r2-fire-ceaseless for=54-r2-fire-ceaseless}
[Darkmoon Blade](db:spells/spell-5910) on your second weapon. Magic hurts him most.
::::

::::note{#knight-of-astora-note-54-r2-fire-spear for=54-r2-fire-spear}
This is yours: 25 Faith and **2 slots**, and it never runs out. It replaces two smaller miracles.
::::

::::note{#knight-of-astora-note-55-r2-sens-golem for=55-r2-sens-golem}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900). Lightning is its weak side.
::::

::::note{#knight-of-astora-note-56-r2-anor-londo-pair for=56-r2-anor-londo-pair}
[Astora's Straight Sword](db:rare-weapons/rare-209000) and spears on the big one. The other, who then grows, shrugs off all lightning: second weapon with [Darkmoon Blade](db:spells/spell-5910). The prize, [Homing Bolt](db:spells/spell-6090), needs 25 Faith.
::::

::::note{#knight-of-astora-note-57-r2-painted-priscilla for=57-r2-painted-priscilla}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), and spears while you can see her.
::::

::::note{#knight-of-astora-note-58-r2-oolacile-1-golem for=58-r2-oolacile-1-golem}
[Astora's Straight Sword](db:rare-weapons/rare-209000) or the **Mace**. Both work.
::::

::::note{#knight-of-astora-note-58-r2-oolacile-1-guardians for=58-r2-oolacile-1-guardians}
Second weapon with [Holy Weapon](db:spells/spell-5960). No lightning.
::::

::::note{#knight-of-astora-note-58-r2-oolacile-1-artorias for=58-r2-oolacile-1-artorias}
**Mace** with [Holy Weapon](db:spells/spell-5960).
::::

::::note{#knight-of-astora-note-59-r2-oolacile-2-kalameet for=59-r2-oolacile-2-kalameet}
**Mace** with [Holy Weapon](db:spells/spell-5960).
::::

::::note{#knight-of-astora-note-59-r2-oolacile-2-manus for=59-r2-oolacile-2-manus}
Second weapon with [Holy Weapon](db:spells/spell-5960).
::::

::::note{#knight-of-astora-note-60-r2-tomb-pinwheel for=60-r2-tomb-pinwheel}
Lightning spears at once. The **Mace** for the wheels.
::::

::::note{#knight-of-astora-note-61-r2-kings-gwyndolin for=61-r2-kings-gwyndolin}
Second weapon with **Charcoal Pine Resin**. The Darkmoon Seance Ring goes in the slot of the [Cloranthy Ring](db:rings/ring-104).
::::

::::note{#knight-of-astora-note-61-r2-kings-way for=61-r2-kings-way}
The ring against the dark goes in the slot of the [Cloranthy Ring](db:rings/ring-104). The [Ring of Favor and Protection](db:rings/ring-143) stays on.
::::

::::note{#knight-of-astora-note-61-r2-kings-boss for=61-r2-kings-boss}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), and lightning spears at one King only.
::::

::::note{#knight-of-astora-note-62-r2-seath-boss for=62-r2-seath-boss}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), and spears between his breaths.
::::

::::note{#knight-of-astora-note-63-r2-izalith-firesage for=63-r2-izalith-firesage}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), not the Mace.
::::

::::note{#knight-of-astora-note-63-r2-izalith-sisters for=63-r2-izalith-sisters}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900). Lightning hurts both most, blunt weapons do less.

:::plan
Throw spears at the first one from the entrance, before she reaches you.
:::
::::

::::note{#knight-of-astora-note-64-r2-nito-boss for=64-r2-nito-boss}
Second weapon with **Charcoal Pine Resin**.
::::

::::note{#knight-of-astora-note-65-r2-end-gwyn for=65-r2-end-gwyn}
Second weapon with **Charcoal Pine Resin** first. Then [Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), and spears.
::::

::::note{#knight-of-astora-note-66-r3-bell-stray for=66-r3-bell-stray}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), not the Mace.
::::

::::note{#knight-of-astora-note-68-r3-sens-golem for=68-r3-sens-golem}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900).
::::

::::note{#knight-of-astora-note-69-r3-dark-city-gwyndolin for=69-r3-dark-city-gwyndolin}
Second weapon with **Charcoal Pine Resin**, no lightning.
::::

::::note{#knight-of-astora-note-69-r3-dark-city-smough for=69-r3-dark-city-smough}
He shrugs off lightning and blunt weapons. **Claymore** or [Astora's Straight Sword](db:rare-weapons/rare-209000) with [Darkmoon Blade](db:spells/spell-5910).
::::

::::note{#knight-of-astora-note-71-r3-oolacile-guardian for=71-r3-oolacile-guardian}
Second weapon with [Holy Weapon](db:spells/spell-5960).
::::

::::note{#knight-of-astora-note-71-r3-oolacile-artorias for=71-r3-oolacile-artorias}
**Mace** with [Holy Weapon](db:spells/spell-5960).
::::

::::note{#knight-of-astora-note-72-r3-archives-quelaag for=72-r3-archives-quelaag}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), and spears.
::::

::::note{#knight-of-astora-note-73-r3-lords-1-seath for=73-r3-lords-1-seath}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900).
::::

::::note{#knight-of-astora-note-73-r3-lords-1-abyss for=73-r3-lords-1-abyss}
The **Abyss Greatsword** fills your left hand, so there is no shield and no talisman beside it. The [Covenant of Artorias](db:rings/ring-138) is the better choice for you.
::::

::::note{#knight-of-astora-note-73-r3-lords-1-kings for=73-r3-lords-1-kings}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900).
::::

::::note{#knight-of-astora-note-74-r3-lords-2-nito for=74-r3-lords-2-nito}
Second weapon with **Charcoal Pine Resin**.
::::

::::note{#knight-of-astora-note-75-r3-lords-3-ceaseless for=75-r3-lords-3-ceaseless}
Second weapon with [Darkmoon Blade](db:spells/spell-5910).
::::

::::note{#knight-of-astora-note-75-r3-lords-3-firesage for=75-r3-lords-3-firesage}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900).
::::

::::note{#knight-of-astora-note-75-r3-lords-3-twins for=75-r3-lords-3-twins}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900).
::::

::::note{#knight-of-astora-note-76-r3-gwyn-gwyn for=76-r3-gwyn-gwyn}
Second weapon with **Charcoal Pine Resin**. No lightning.
::::

::::note{#knight-of-astora-note-76-r3-gwyn-oscar for=76-r3-gwyn-oscar}
[Astora's Straight Sword](db:rare-weapons/rare-209000) with [Sunlight Blade](db:spells/spell-5900), and spears.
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
