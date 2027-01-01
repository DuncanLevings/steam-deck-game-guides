---
id: crystal-scholar
title: "Crystal scholar"
summary: "A caster to the end: arrows, homing orbs and crystal breath, with no big sword. The first two stages are the same as the Moonlight sorcerer's. After that he puts points into Strength and stamina and walks in with a blade. You put them into Intelligence and focus and stay far away. Very safe in areas, slow on the eight bosses that shrug off magic. Planned from the game's numbers, not yet played."
sources:
  - { title: "SeyroonTheMage: Glass Cannon Mage (levels 82 and 120). Base of the plan; the brackets are ours and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Mage_Build" }
  - { title: "GamerGuides: The Caster (2020)", url: "https://www.gamerguides.com/dark-souls-iii/guide/basics/character-builds/the-caster" }
  - { title: "Eluciddator: Windalf the Mage. Notes on the expansions", url: "https://darksouls3.wiki.fextralife.com/Windalf+The+Mage" }
online: "Level 23 with Great Heavy Soul Arrow. Full strength at level 82 with 60 Intelligence"
stages:
  - { id: early, title: "Soul arrows",            from: "level 6" }
  - { id: mid,   title: "Stronger staff and rings", from: "level 44" }
  - { id: late,  title: "Crystal sorceries",      from: "level 58" }
  - { id: again, title: "Later playthroughs",     from: "level 108" }
goals:
  - id: crystal-scholar-sword
    kind: item
    target: "A burning Broadsword at +3"
    by: "13-sage-boss"
    unlocks: "An answer to every boss that shrugs off magic"
    steps: [crystal-scholar-fire-sword]
  - id: crystal-scholar-arrow
    kind: item
    target: "[Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) set (18 Intelligence)"
    by: "14-cathedral-1"
    unlocks: "Your main boss spell, all game"
    steps: [crystal-scholar-first-arrow]
  - id: crystal-scholar-scroll
    kind: other
    target: "Orbeck holds his first scroll"
    by: "19-farron-2-demon"
    unlocks: "He stays, and his stock grows"
    steps: [crystal-scholar-scrolls]
  - id: crystal-scholar-court-staff
    kind: item
    target: "Court Sorcerer's Staff at +6"
    by: "34-anor-londo-1"
    unlocks: "The strongest staff in the game for sorceries"
    steps: [crystal-scholar-staff]
  - id: crystal-scholar-int-50
    kind: other
    target: "Intelligence 50"
    by: "42-castle-2"
    unlocks: "[White Dragon Breath](db:spells/spell-white-dragon-breath), a line of crystal that passes through everything"
    steps: [crystal-scholar-breath]
  - id: crystal-scholar-int-60
    kind: other
    target: "Intelligence 60"
    by: "46-peak-1"
    unlocks: "The last big gain from your staff"
    steps: [crystal-scholar-crystal]
gear:
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff at +3, no higher", via: "You start with it", fallback: "The same staff as it is. The Handmaid sells another for 500" }
      - { stage: mid, item: "Court Sorcerer's Staff at +6 (6 Strength, 14 Intelligence)", via: "step:32-capital-staff", fallback: "Sorcerer's Staff at +3" }
      - { stage: late, item: "Court Sorcerer's Staff at +10", via: "step:47-peak-2-shop", fallback: "The same staff at +6. The last four levels add only a few percent" }
  - slot: Sword
    tiers:
      - { stage: early, item: "Broadsword with the Fire Gem, at +3 (10 Strength, 10 Dexterity)", via: "step:03-high-wall-1-house", fallback: "Your Mail Breaker with the Fire Gem" }
      - { stage: mid, item: "Burning Broadsword at +7", via: "step:crystal-scholar-fire-sword", fallback: "The same sword at +6" }
      - { stage: late, item: "Burning Broadsword at +10", via: "step:47-peak-2-shop", fallback: "The same sword at +8" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The robes you start in (weight 10)", via: "You wear them", fallback: "Anything that keeps you under 70% load" }
      - { stage: mid, item: "Court Sorcerer clothes (weight 9). The Crown of Dusk instead of the hood strengthens spells, but magic hurts you more", via: "step:32-capital-staff", fallback: "Your first robes" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Young Dragon Ring](db:rings/ring-young-dragon-ring), [Saint's Ring](db:rings/ring-saints-ring), [Sage Ring](db:rings/ring-sage-ring), [Deep Ring](db:rings/ring-deep-ring)", via: "step:15-cathedral-2-deepring", fallback: "[Blue Tearstone Ring](db:rings/ring-blue-tearstone-ring) or [Life Ring](db:rings/ring-life-ring) in any empty place" }
      - { stage: mid, item: "[Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Young Dragon Ring](db:rings/ring-young-dragon-ring), [Sage Ring](db:rings/ring-sage-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring)", via: "step:30-dungeon-1-bellowing", fallback: "[Deep Ring](db:rings/ring-deep-ring) or [Life Ring](db:rings/ring-life-ring) in place of the Clutch ring" }
      - { stage: late, item: "[Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Young Dragon Ring](db:rings/ring-young-dragon-ring), [Sage Ring](db:rings/ring-sage-ring)", via: "You own all four from the dungeon on", fallback: "[Young Dragon Ring](db:rings/ring-young-dragon-ring) in any empty place" }
      - { stage: again, item: "[Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Sage Ring](db:rings/ring-sage-ring), [Darkmoon Ring](db:rings/ring-darkmoon-ring)", via: "step:64-farm-silver-offer", fallback: "[Deep Ring](db:rings/ring-deep-ring) for one extra slot" }
---

::::play{#crystal-scholar-play}
- **The idea:** nothing should reach you. When something does, a blade of souls answers it, and your one real sword is for bosses that shrug off magic.
- **Start:** class **Sorcerer**, burial gift **Fire Gem**. You begin with a staff, a Mail Breaker, [Soul Arrow](db:spells/spell-soul-arrow), [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) and the [Young Dragon Ring](db:rings/ring-young-dragon-ring).
- **Hotbar:** sword in the right hand, staff in the left. **LB** casts, **D-pad up** changes the spell.
- **Focus:** give about half the flask to Ashen Estus in areas, a third on bosses you fight by hand.
- **Stronger casts:** the staff's skill, **Steady Chant** (**LT**), strengthens sorceries for a few seconds. Use it before a big opening.
- **Positioning and defence:** cast after an attack, never during one. You can't block, so keep a clear path behind you and roll early.
- **Load:** 7 Vitality carries 47, and you wear about 20. Weight never matters here.
::::

::::play{#crystal-scholar-play-early stage=early}
- **Hotbar:** [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow), then [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) from 18 Intelligence, [Soul Arrow](db:spells/spell-soul-arrow) for weak enemies. [Farron Flashsword](db:spells/spell-farron-flashsword) from 23.
- **In a fight:** pull one enemy with an arrow, shoot again as it runs, finish with the sword. From 23 Intelligence the Flashsword does the finishing: a cast costs only 4 focus.
- **Focus:** 18 Attunement pays for about ten Great Heavy Soul Arrows. Then drink.
- **Bosses, by spell:** :spoiler[Iudex Gundyr, the Abyss Watchers and the Old Demon King] take normal or nearly normal damage from magic. :spoiler[Vordt] takes off a quarter, but your cuts lose more. Shoot after each big swing.
- **Bosses, by fire sword:** :spoiler[the Crystal Sage and the Deacons of the Deep] take off 40% or more from magic and nothing from fire. Cut them. On the :spoiler[Curse-rotted Greatwood] fire does double damage: hit the sores.
- **:spoiler[High Lord Wolnir]:** aim at a bracelet, not at his body. Magic loses a quarter, the sword more.
- **:spoiler[Fire demons]:** the fire half of your blade does next to nothing. Use arrows. The same goes for the :spoiler[Stray Demon] and the :spoiler[Old Demon King].
- **Watch out for:** magic grows slowly up to about 26 Intelligence. These hours lean on the sword as much as on the staff.
::::

::::play{#crystal-scholar-play-mid stage=mid}
- **Hotbar:** [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [Farron Flashsword](db:spells/spell-farron-flashsword), [Homing Soulmass](db:spells/spell-homing-soulmass), and [Soul Spear](db:spells/spell-soul-spear) for enemies in a line.
- **In a fight:** soulmass before you enter a room, arrows while they come, Flashsword when they arrive.
- **Which arrow?** One Soul Spear hits barely harder than one Great Heavy Soul Arrow and costs more than twice the focus. Its worth is that it passes **through** enemies.
- **Bosses:** :spoiler[Pontiff Sulyvahn] takes almost full magic damage. Let the pale helper hold him, and kill each copy while it forms. :spoiler[Yhorm] falls to the **Storm Ruler**, which asks for no stats at all.
- **[Pestilent Mist](db:spells/spell-pestilent-mist):** a cloud that eats a share of a target's health, yours too. Throw it and step away.
- **Watch out for:** the Clutch ring makes physical hits hurt more. Take it off when you fight by hand.
::::

::::play{#crystal-scholar-play-late stage=late}
- **Hotbar:** [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [White Dragon Breath](db:spells/spell-white-dragon-breath) from 50, [Homing Soulmass](db:spells/spell-homing-soulmass), [Farron Flashsword](db:spells/spell-farron-flashsword). Bosses: [Pestilent Mist](db:spells/spell-pestilent-mist) where it says so. The burning Broadsword stays in your right hand.
- **In a fight:** orbs before the door, breath down a corridor, arrows for what is left. The breath costs 25 focus and goes through everyone in its line.
- **Bosses, by spell:** :spoiler[the Dancer, Champion Gundyr, the Dragonslayer Armour, the Nameless King and his mount, the Gravetender, both demons of the Dreg Heap, the Demon Prince, Halflight and the Soul of Cinder]. Arrows after every big swing.
- **Dark spells help:** [Dark Edge](db:spells/spell-dark-edge) (30) hits :spoiler[the Dancer] hard, and :spoiler[Sister Friede] and the :spoiler[Nameless King] better than magic does. [Great Soul Dregs](db:spells/spell-great-soul-dregs) (40) does the same from afar once you have it.
- **Bosses, burning Broadsword:** :spoiler[Aldrich] takes off 65% from magic and is weak to fire. :spoiler[Oceiros] takes off 40% from magic, 20% from fire. Shoot :spoiler[Lorian], but cut :spoiler[Lothric] on his back.
- **:spoiler[Sister Friede]:** sword or dark spells for her. In her second part, breathe crystal at the giant: he takes full magic damage.
- **:spoiler[Darkeater Midir]:** he takes off 75% from magic, more from dark. [Pestilent Mist](db:spells/spell-pestilent-mist) first, then step out of it and hit his head with the sword. A long fight.
- **:spoiler[Slave Knight Gael]:** magic loses 44%, the sword about the same. Arrows from range are the safer half of that.
- **:spoiler[Ancient Wyvern]:** one falling attack, any weapon.
- **Watch out for:** 12 Endurance means three or four rolls. Start moving early and never swing the bar empty.
::::

::::play{#crystal-scholar-play-again stage=again}
- **Hotbar:** [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [White Dragon Breath](db:spells/spell-white-dragon-breath), [Old Moonlight](db:spells/spell-old-moonlight), [Great Soul Dregs](db:spells/spell-great-soul-dregs), [Homing Soulmass](db:spells/spell-homing-soulmass), [Farron Flashsword](db:spells/spell-farron-flashsword).
- **In a fight:** the same, with six slots and a deep focus bar. Hold **Old Moonlight** a moment before you let go: the charged swing and its wave are far stronger.
- **Bosses:** they shrug off the same things as before. The early ones have about three times the health, so bring more Ashen Estus. Broadsword for :spoiler[the Curse-rotted Greatwood, the Crystal Sage, the Deacons, Aldrich, Oceiros and Lothric]. Dark spells for :spoiler[Vordt and the Dancer]. Arrows for the rest.
- **Optional bosses:** :spoiler[Friede, the Demon Prince, Midir and Gael] wait in the expansions again. Skip them unless you want their weapons.
- **Third playthrough:** nothing new to learn. Health rises by about a tenth.
- **Watch out for:** a long fight can empty your focus. Keep the Broadsword at +10 and use it on slow targets.
::::

::::bracket{#crystal-scholar-b-06-21 stage=early levels="6–21" after=05-vordt}
- **Attributes:** Strength **10** for the Broadsword, then Vigor **18**, Attunement **18** for a third slot, Endurance **10**. Leave Intelligence at 16: more does nothing yet.
- **Spells:** Heavy Soul Arrow and Soul Arrow.
- **Gear check:** burning Broadsword at +1, Sorcerer's Staff, [Young Dragon Ring](db:rings/ring-young-dragon-ring).
::::

::::bracket{#crystal-scholar-b-22-32 stage=early levels="22–32" after=13-sage}
- **Attributes:** Intelligence **18** first, for the great arrow. Then Vigor **20**, Intelligence **23**, Endurance **12**.
- **Spells:** [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) at 18, [Farron Flashsword](db:spells/spell-farron-flashsword) at 23.
- **Gear check:** Broadsword at **+3** before the boss of the woods, [Saint's Ring](db:rings/ring-saints-ring) for a fourth slot, [Sage Ring](db:rings/ring-sage-ring).
::::

::::bracket{#crystal-scholar-b-33-43 stage=early levels="33–43" after=25-lake-1}
- **Attributes:** Intelligence **32**, Vigor **22**.
- **Spells:** nothing new to buy. [Deep Ring](db:rings/ring-deep-ring) gives one more slot.
- **Gear check:** Broadsword at +6 and staff at +3 by the lake. Save **12 Large Titanite Shards** after that.
::::

::::bracket{#crystal-scholar-b-44-57 stage=mid levels="44–57" after=33-yhorm}
- **Attributes:** Vigor **27**, Attunement **24** for the next slot, Intelligence **35**. Early spells and shards cost you about two of these levels. You get them back by the expansions.
- **Spells:** [Homing Soulmass](db:spells/spell-homing-soulmass) (20), [Pestilent Mist](db:spells/spell-pestilent-mist) (30), [Soul Spear](db:spells/spell-soul-spear) (32).
- **Gear check:** Court Sorcerer's Staff at **+6**, Broadsword at +7, [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring).
::::

::::bracket{#crystal-scholar-b-58-67 stage=late levels="58–67" after=39-garden}
- **Attributes:** Intelligence and nothing else: **45**.
- **Spells:** [Dark Edge](db:spells/spell-dark-edge) from :spoiler[Karla] is optional.
- **Gear check:** Broadsword at +7 for :spoiler[Aldrich], +8 for :spoiler[Oceiros]. [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Young Dragon Ring](db:rings/ring-young-dragon-ring), [Sage Ring](db:rings/ring-sage-ring).
::::

::::bracket{#crystal-scholar-b-68-82 stage=late levels="68–82" after=45-princes}
- **Attributes:** Intelligence **50** at level 72, **60** at level 82.
- **Spells:** [White Dragon Breath](db:spells/spell-white-dragon-breath) (50), then [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) (48) if you like one big hit.
- **Gear check:** staff at **+10**, [Scholar Ring](db:rings/ring-scholar-ring) for 5 more until you reach 60 yourself.
::::

::::bracket{#crystal-scholar-b-83-94 stage=late levels="83–94" after=57-demon-prince}
- **Attributes:** Attunement **30** for a fifth slot, Vigor **33**. The route now buys every spell, so levels come slowly.
- **Gear check:** Broadsword at **+10** too. Then you hold both answers.
::::

::::bracket{#crystal-scholar-b-95-107 stage=late levels="95–107" after=68-kiln}
- **Attributes:** Attunement **40** for a sixth slot, Vigor **36**.
- **Spells:** [Great Soul Dregs](db:spells/spell-great-soul-dregs) (40), [Old Moonlight](db:spells/spell-old-moonlight) (25).
- **Gear check:** [Darkmoon Ring](db:rings/ring-darkmoon-ring) for two more slots after the farm in Anor Londo.
::::

::::bracket{#crystal-scholar-b-108-122 stage=again levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Endurance **20**, Vigor **43**.
- **Gear check:** the same set. [Sage Ring+1](db:rings/ring-sage-ring-plus-1) comes late in this journey.
::::

::::bracket{#crystal-scholar-b-123-137 stage=again levels="123–137" after=90-r2-kiln}
- **Attributes:** Vigor **48**, Endurance **30**.
- **Gear check:** nothing missing.
::::

::::bracket{#crystal-scholar-b-138-152 stage=again levels="138–152" after=100-r3-kiln}
- **Attributes:** Attunement **50** for a seventh slot, Vitality **10**, Endurance **32**.
- **Gear check:** a second big spell in the new slot. Spend spare souls on Embers.
::::

::::loot{#crystal-scholar-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards. They go into the **sword**: at 16 Intelligence, stones in the staff change almost nothing.
- **Equip if found:** the [Broadsword](step:03-high-wall-1-house), and the [Blue Tearstone Ring](step:04-high-wall-2-greirat) from the man in the cell.
- **Swap when:** you have 10 Strength. The Broadsword replaces the Mail Breaker.
- **Keep:** the **Fire Gem** from your burial gift. Don't let [Andre](step:02-firelink-smith) put it on the Mail Breaker: it's for the Broadsword. The **Raw Gem** and **Refined Gem** are for the infusion checklist.
::::

::::loot{#crystal-scholar-loot-2 from=06-settlement-1 to=10-shrine-1}
- **Look for:** Titanite Shards for the sword, and souls for the sorcery teacher in the next area.
- **Equip if found:** [Saint's Ring](step:08-settlement-3-saints-ring) (300 souls, one more slot).
- **Swap when:** you own the Saint's Ring. It takes any free place.
- **Keep:** a second **Fire Gem**. If your gift was something else, this one goes on your sword.
::::

::::loot{#crystal-scholar-loot-3 from=11-road to=16-deacons}
- **Look for:** the sorcery teacher, and the shard that takes the sword to +3.
- **Equip if found:** [Sage Ring](step:13-sage-ring), then [Deep Ring](step:15-cathedral-2-deepring).
- **Swap when:** the Sage Ring drops. It goes on in place of the Blue Tearstone Ring, as shorter casts save more health.
- **Leave:** the **Heretic's Staff**. By the game's numbers it is no stronger than the one you have.
::::

::::loot{#crystal-scholar-loot-4 from=17-shrine-tower to=21-before-catacombs}
- **Look for:** the **Sage's** and **Golden Scrolls** in the swamp.
- **Equip if found:** the [Crown of Dusk](step:18-farron-1-crab) below Keep Ruins, and [Life Ring](step:18-farron-1-shop).
- **Swap when:** a boss throws magic. Then your old hood is better than the Crown.
::::

::::loot{#crystal-scholar-loot-5 from=22-catacombs to=26-lake-2}
- **Look for:** Large Titanite Shards. The sword goes to +6, then **stop** and save the next twelve.
- **Equip if found:** nothing new. The **Izalith Staff** needs 10 Faith, and you have 7.
- **Swap when:** you fight the boss of the lake. Put the sword away and use every slot for arrows.
::::

::::loot{#crystal-scholar-loot-6 from=27-irithyll-1 to=33-yhorm}
- **Look for:** the best stretch of all for you: two rings, a staff and a scroll.
- **Equip if found:** [Magic Clutch Ring](step:29-pontiff-altar), [Bellowing Dragoncrest Ring](step:30-dungeon-1-bellowing), [Court Sorcerer's Staff](step:32-capital-staff) and the clothes beside it.
- **Swap when:** the Court staff is at +3 or better. Before that your old one keeps up with it.
- **Leave:** [Dusk Crown Ring](db:rings/ring-dusk-crown-ring). It costs 15% of your health.
::::

::::loot{#crystal-scholar-loot-7 from=34-anor-londo-1 to=40-untended}
- **Look for:** Titanite Chunks. The first ones go into the Broadsword, as two bosses here shrug off magic.
- **Equip if found:** [Ashen Estus Ring](step:40-untended-ring) for more from each blue drink.
- **Swap when:** you reach 50 Intelligence. White Dragon Breath takes the slot of Soul Spear for good.
- **Keep:** the **Titanite Slab** from Siegward for the staff.
::::

::::loot{#crystal-scholar-loot-8 from=41-castle-1 to=50-spells-1}
- **Look for:** the **Crystal Scroll**, chunks and slabs.
- **Equip if found:** [Scholar Ring](step:43-archives-1-scholar). [Soul Stream](db:spells/spell-soul-stream) (45) is a long beam for 55 focus and two slots: for fun, not for bosses.
- **Swap when:** your own Intelligence is 60. Then the Scholar Ring makes room for the [Young Dragon Ring](db:rings/ring-young-dragon-ring).
- **Leave:** the **Sage's Crystal Staff**. It is weaker than yours.
::::

::::loot{#crystal-scholar-loot-9 from=51-ariandel-1 to=62-gael}
- **Look for:** a dark spell in the Dreg Heap. It is your best answer where magic fails but dark works.
- **Equip if found:** [Great Soul Dregs](step:55-dreg-1-dregs), [Old Moonlight](step:60-midir-trade) (:spoiler[Midir's] soul).
- **Swap when:** you own Great Soul Dregs. It replaces Dark Edge.
- **Leave:** [Frozen Weapon](db:spells/spell-frozen-weapon) and [Snap Freeze](db:spells/spell-snap-freeze). Own them for the list; they don't earn a slot.
::::

::::loot{#crystal-scholar-loot-10 from=63-farm-knights to=69-before-ng}
- **Look for:** ten Proofs in Anor Londo, for one ring.
- **Equip if found:** [Darkmoon Ring](step:64-farm-silver-offer). It replaces both rings that give one slot. For the farms wear the discovery set.
- **Swap when:** the farms are done. Put your fighting rings back on.
::::

::::loot{#crystal-scholar-loot-11 from=70-r2-start to=82-r2-archives}
- **Look for:** [Crystal Hail](db:spells/spell-crystal-hail) for the last place in your sorcery list.
- **Equip if found:** [Life Ring+1](step:72-r2-settlement-life), [Sage Ring+1](step:82-r2-archives-sage).
- **Swap when:** a better version of a ring you wear turns up.
::::

::::loot{#crystal-scholar-loot-12 from=83-r2-ariandel to=100-r3-kiln}
- **Look for:** nothing new for this plan. The rings of these journeys are for the collection.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you farm souls. Wear the best **Covetous Silver Serpent Ring** you own in place of the Clutch ring.
::::

::::note{#crystal-scholar-note-02-firelink-smith for=02-firelink-smith}
Save the **Fire Gem**. The next part has a **Broadsword**, and the gem belongs in it, not in the Mail Breaker. Turn about half your flasks into **Ashen Estus**.
::::

::::note{#crystal-scholar-note-04-high-wall-2-andre for=04-high-wall-2-andre}
Hold your shards for a moment. They go into the **Broadsword**, right after this step, not into the staff.
::::

::::note{#crystal-scholar-note-05-vordt-boss for=05-vordt-boss}
Magic loses a quarter here, your sword more. Use **Heavy Soul Arrow**. The step's resin won't hold on a burning blade.

:::plan
Shoot after each big swing, and all through his ice breath from behind.
:::
::::

::::note{#crystal-scholar-note-08-settlement-3-demon for=08-settlement-3-demon}
Your burning sword does little here. Use **arrows**: he has no defence against magic. Don't shoot while Siegward is in the line.
::::

::::note{#crystal-scholar-note-09-greatwood-boss for=09-greatwood-boss}
Put the staff second. The burning **Broadsword** does double damage on the sores.

:::plan
Cut the low sores and shoot the high ones.
:::
::::

::::note{#crystal-scholar-note-10-shrine-1-andre for=10-shrine-1-andre}
Your **Broadsword** already has its fire, and that counts for the list. Keep the spare gems and spend only shards here.
::::

::::note{#crystal-scholar-note-13-sage-boss for=13-sage-boss}
Take the burning **Broadsword**, at **+3** if you can. Your spells lose 40% here, the sword nothing.
::::

::::note{#crystal-scholar-note-16-deacons-boss for=16-deacons-boss}
Sword again: they take off almost half of your magic. The burning **Broadsword** loses nothing.
::::

::::note{#crystal-scholar-note-17-shrine-tower-spells for=17-shrine-tower-spells}
None of these five helps you, and Magic Weapon won't hold on a burning blade. Pay for levels first.
::::

::::note{#crystal-scholar-note-18-farron-1-shop for=18-farron-1-shop}
Shards never run out now. Take the **Sorcerer's Staff** to **+3**, but no higher. A better one comes later.
::::

::::note{#crystal-scholar-note-19-farron-2-demon for=19-farron-2-demon}
Your spells do what the step wants from a bow. Use **arrows** and leave the burning sword: he barely feels fire.
::::

::::note{#crystal-scholar-note-20-watchers-orbeck for=20-watchers-orbeck}
He has both scrolls from you already. Buy the two spells and go on.
::::

::::note{#crystal-scholar-note-20-watchers-boss for=20-watchers-boss}
No lightning needed. **Great Heavy Soul Arrow** does nearly full damage.

:::plan
Shoot the main one while the red-eyed one fights him. Roll first when he slides, then cast.
:::
::::

::::note{#crystal-scholar-note-21-before-catacombs-spells for=21-before-catacombs-spells}
**Great Heavy Soul Arrow** is yours already, so the list costs you **18,500**. Do buy Orbeck's **Soul Arrow** and **Heavy Soul Arrow**, though you know both.
::::

::::note{#crystal-scholar-note-23-wolnir-boss for=23-wolnir-boss}
Magic loses a quarter here, the sword a little more. Use **arrows**.

:::plan
Aim at a bracelet, never at his body.
:::
::::

::::note{#crystal-scholar-note-25-lake-1-demon for=25-lake-1-demon}
**Arrows** again. Fire does little to him, magic all of it.
::::

::::note{#crystal-scholar-note-25-lake-1-shards for=25-lake-1-shards}
The **Broadsword** gets large shards until **+6**. Save the next **12** for a new staff.
::::

::::note{#crystal-scholar-note-26-lake-2-staff for=26-lake-2-staff}
Not for you: the **Izalith Staff** needs 10 Faith and you have 7. Take it for the collection.
::::

::::note{#crystal-scholar-note-26-lake-2-boss for=26-lake-2-boss}
Put the sword away and set only **arrows**. He takes off almost no magic. Bring extra **Ashen Estus**.

:::plan
Shoot after each slow swing. If he turns to your helper, shoot at once to get his eyes back.
:::
::::

::::note{#crystal-scholar-note-29-pontiff-boss for=29-pontiff-boss}
No thrusts needed: he takes nearly full damage from your **arrows**.

:::plan
Shoot while your helper holds him. Kill the copy while it forms.
:::
::::

::::note{#crystal-scholar-note-30-dungeon-1-giant for=30-dungeon-1-giant}
You need no bow. Use **arrows** from the doorway.
::::

::::note{#crystal-scholar-note-31-dungeon-2-siegward for=31-dungeon-2-siegward}
Don't spend this **Titanite Slab**. It takes your new staff to **+10** later.
::::

::::note{#crystal-scholar-note-33-yhorm-boss for=33-yhorm-boss}
Put the staff away. The sword by his throne does the work and asks for no stats.
::::

::::note{#crystal-scholar-note-36-aldrich-boss for=36-aldrich-boss}
Leave the staff. He takes off 65% of magic and is weak to **fire**: use the burning **Broadsword** at **+7**.
::::

::::note{#crystal-scholar-note-37-dancer-boss for=37-dancer-boss}
She is weak to dark. If you bought **Dark Edge**, set it beside your arrows, which lose about a fifth.

:::plan
Dark Edge right after a combo ends. Stay at range the rest of the time.
:::
::::

::::note{#crystal-scholar-note-39-garden-boss for=39-garden-boss}
He takes off 40% of magic but only a fifth of fire. Use the burning **Broadsword**, at **+8** if you can.
::::

::::note{#crystal-scholar-note-39-garden-trade for=39-garden-trade}
This becomes your main spell, but it needs **50 Intelligence**. Buy it now and set it when you get there. The new chunks go into the **Broadsword**.
::::

::::note{#crystal-scholar-note-40-untended-boss for=40-untended-boss}
**Great Heavy Soul Arrow** does nearly full damage. Bring enough **Ashen Estus** for it.

:::plan
Shoot when he lands from a leap or after the long overhead swing.
:::
::::

::::note{#crystal-scholar-note-42-castle-2-boss for=42-castle-2-boss}
Magic loses only a quarter here, less than a plain blade. Use **arrows**, and **White Dragon Breath** if you have 50 Intelligence.
::::

::::note{#crystal-scholar-note-43-archives-1-sage for=43-archives-1-sage}
Like the first one of his kind, he shrugs off magic. Use the burning **Broadsword**.
::::

::::note{#crystal-scholar-note-43-archives-1-lever2 for=43-archives-1-lever2}
This **Titanite Slab** is for the **Broadsword**. Siegward's goes into the staff.
::::

::::note{#crystal-scholar-note-45-princes-boss for=45-princes-boss}
**Arrows** for the elder brother, the burning **Broadsword** for the younger, who halves magic.

:::plan
In the second half, get behind them and cut the one on the back.
:::
::::

::::note{#crystal-scholar-note-47-peak-2-boss for=47-peak-2-boss}
**Arrows** work in both halves. If you own **Dark Edge**, it does more in the second.

:::plan
Shoot after a leap or a missed wind blade.
:::
::::

::::note{#crystal-scholar-note-49-infusions-all for=49-infusions-all}
**Fire** is done: your Broadsword had it. That leaves 14 kinds for the dagger.
::::

::::note{#crystal-scholar-note-50-spells-1-orbeck for=50-spells-1-orbeck}
You own four of these from earlier, so his shelf costs you about **65,500**, or 50,500 if you have Crystal Soul Spear too.
::::

::::note{#crystal-scholar-note-50-spells-1-karla for=50-spells-1-karla}
No [Dark Edge](db:spells/spell-dark-edge) yet? Buy it first. It is your answer to bosses that dark hurts more than magic.
::::

::::note{#crystal-scholar-note-51-ariandel-1-ready for=51-ariandel-1-ready}
No bundles needed. The burning **Broadsword** does it for wolves and tree women.
::::

::::note{#crystal-scholar-note-52-ariandel-2-library for=52-ariandel-2-library}
Fight him with the **Broadsword**. He may silence you when you raise the staff.
::::

::::note{#crystal-scholar-note-53-gravetender-boss for=53-gravetender-boss}
**Arrows** and **White Dragon Breath** do nearly full damage. Keep a good part of the flask as Ashen Estus.

:::plan
Breathe through the three wolves as they run at you in a line.
:::
::::

::::note{#crystal-scholar-note-54-friede-boss for=54-friede-boss}
She takes off 39% of magic. Use the burning **Broadsword** or **Dark Edge** on her, and keep a third of the flask as Ashen Estus.

:::plan
In part 2, breathe crystal at the giant: he takes full magic damage.
:::
::::

::::note{#crystal-scholar-note-57-demon-prince-boss for=57-demon-prince-boss}
Leave the burning Broadsword behind. **Great Soul Dregs**, **arrows** and **White Dragon Breath** all work.
::::

::::note{#crystal-scholar-note-60-midir-bridge for=60-midir-bridge}
Save your focus: magic loses three quarters on this dragon. Use the **Broadsword**.
::::

::::note{#crystal-scholar-note-60-midir-boss for=60-midir-boss}
Your worst fight. Arrows and dark spells are wasted here. Set **Pestilent Mist**, keep some Ashen Estus for it, and take the **Broadsword** at **+10**.

:::plan
Mist first, then step out of it and cut his head.
:::
::::

::::note{#crystal-scholar-note-61-halflight-boss for=61-halflight-boss}
**Arrows** and **Great Soul Dregs**. He resists nothing much.

:::plan
Shoot the guardians at once.
:::
::::

::::note{#crystal-scholar-note-62-gael-boss for=62-gael-boss}
Magic loses 44%, and the sword about as much. **Arrows** from range are the safer half. No dark spells.
::::

::::note{#crystal-scholar-note-68-kiln-boss for=68-kiln-boss}
**Arrows** and **Great Soul Dregs**. Leave the burning sword: fire loses a third.
::::

::::note{#crystal-scholar-note-70-r2-start-boss for=70-r2-start-boss}
**Arrows** and **White Dragon Breath**. He takes off almost no magic.
::::

::::note{#crystal-scholar-note-71-r2-high-wall-boss for=71-r2-high-wall-boss}
Dark this time: **Great Soul Dregs**, or **Dark Edge** up close.
::::

::::note{#crystal-scholar-note-72-r2-settlement-boss for=72-r2-settlement-boss}
The burning **Broadsword**: fire still does double damage here.
::::

::::note{#crystal-scholar-note-73-r2-road-boss for=73-r2-road-boss}
The burning **Broadsword**, not magic.
::::

::::note{#crystal-scholar-note-74-r2-cathedral-boss for=74-r2-cathedral-boss}
The burning **Broadsword**, not magic.
::::

::::note{#crystal-scholar-note-75-r2-farron-demon for=75-r2-farron-demon}
**Arrows**. No burning sword.
::::

::::note{#crystal-scholar-note-75-r2-farron-boss for=75-r2-farron-boss}
**Arrows** and **White Dragon Breath**.
::::

::::note{#crystal-scholar-note-77-r2-catacombs-demon for=77-r2-catacombs-demon}
**Arrows** or **Great Soul Dregs**. No burning sword.
::::

::::note{#crystal-scholar-note-77-r2-catacombs-king for=77-r2-catacombs-king}
**Arrows** and **Great Soul Dregs**. No burning sword.
::::

::::note{#crystal-scholar-note-77-r2-catacombs-boss for=77-r2-catacombs-boss}
**Arrows** at the bracelets. No dark spells.
::::

::::note{#crystal-scholar-note-78-r2-irithyll-boss for=78-r2-irithyll-boss}
**Arrows**. He takes nearly full magic damage.

:::plan
Hit the copy while it forms.
:::
::::

::::note{#crystal-scholar-note-80-r2-anor-londo-anri for=80-r2-anor-londo-anri}
The burning **Broadsword**. This boss takes off most magic.
::::

::::note{#crystal-scholar-note-80-r2-anor-londo-boss for=80-r2-anor-londo-boss}
The burning **Broadsword**, not magic.
::::

::::note{#crystal-scholar-note-81-r2-castle-dancer for=81-r2-castle-dancer}
**Great Soul Dregs** from afar. She is weak to dark.
::::

::::note{#crystal-scholar-note-81-r2-castle-king for=81-r2-castle-king}
The burning **Broadsword**, not magic.
::::

::::note{#crystal-scholar-note-81-r2-castle-champion for=81-r2-castle-champion}
**Arrows**. Magic does nearly full damage.
::::

::::note{#crystal-scholar-note-81-r2-castle-armour for=81-r2-castle-armour}
**Arrows** and **White Dragon Breath**. No dark.
::::

::::note{#crystal-scholar-note-82-r2-archives-boss for=82-r2-archives-boss}
**Arrows** for the elder brother, the burning **Broadsword** for the younger.
::::

::::note{#crystal-scholar-note-82-r2-archives-storm for=82-r2-archives-storm}
**Arrows** or **Great Soul Dregs** for the first half, Dregs for the second.
::::

::::note{#crystal-scholar-note-83-r2-ariandel-boss for=83-r2-ariandel-boss}
**Great Soul Dregs** for her. Breathe crystal at her father.
::::

::::note{#crystal-scholar-note-84-r2-dreg-boss for=84-r2-dreg-boss}
**Great Soul Dregs** and **arrows**. No burning sword.
::::

::::note{#crystal-scholar-note-85-r2-ringed-dragon for=85-r2-ringed-dragon}
**Pestilent Mist**, then the **Broadsword**. No arrows.

:::plan
Aim only at the head.
:::
::::

::::note{#crystal-scholar-note-85-r2-ringed-spear for=85-r2-ringed-spear}
**Arrows** and **Great Soul Dregs**.
::::

::::note{#crystal-scholar-note-85-r2-ringed-knight for=85-r2-ringed-knight}
**Arrows** from range. No dark spells.
::::

::::note{#crystal-scholar-note-90-r2-kiln-boss for=90-r2-kiln-boss}
**Arrows** and **Great Soul Dregs**. No burning sword.
::::

::::note{#crystal-scholar-note-91-r3-start-gundyr for=91-r3-start-gundyr}
**Arrows** and **White Dragon Breath**.
::::

::::note{#crystal-scholar-note-91-r3-start-vordt for=91-r3-start-vordt}
**Great Soul Dregs**. He is weak to dark.
::::

::::note{#crystal-scholar-note-92-r3-settlement-tree for=92-r3-settlement-tree}
The burning **Broadsword**.
::::

::::note{#crystal-scholar-note-92-r3-settlement-sage for=92-r3-settlement-sage}
The burning **Broadsword**, not magic.
::::

::::note{#crystal-scholar-note-93-r3-cathedral-deacons for=93-r3-cathedral-deacons}
The burning **Broadsword**, not magic.
::::

::::note{#crystal-scholar-note-93-r3-cathedral-watchers for=93-r3-cathedral-watchers}
**Arrows** and **White Dragon Breath**.
::::

::::note{#crystal-scholar-note-94-r3-lake-wolnir for=94-r3-lake-wolnir}
**Arrows**. No dark spells.

:::plan
Only the bracelets count.
:::
::::

::::note{#crystal-scholar-note-94-r3-lake-king for=94-r3-lake-king}
**Arrows** and **Great Soul Dregs**.
::::

::::note{#crystal-scholar-note-95-r3-irithyll-pontiff for=95-r3-irithyll-pontiff}
**Arrows**. He takes nearly full magic damage.

:::plan
Hit the copy while it forms.
:::
::::

::::note{#crystal-scholar-note-95-r3-irithyll-aldrich for=95-r3-irithyll-aldrich}
The burning **Broadsword**, not magic.
::::

::::note{#crystal-scholar-note-96-r3-castle-dancer for=96-r3-castle-dancer}
**Great Soul Dregs**. She is weak to dark.
::::

::::note{#crystal-scholar-note-96-r3-castle-oceiros for=96-r3-castle-oceiros}
The burning **Broadsword**. Magic loses 40%.
::::

::::note{#crystal-scholar-note-96-r3-castle-champion for=96-r3-castle-champion}
**Arrows**.
::::

::::note{#crystal-scholar-note-96-r3-castle-armour for=96-r3-castle-armour}
**Arrows** and **White Dragon Breath**. No dark.
::::

::::note{#crystal-scholar-note-97-r3-peak-princes for=97-r3-peak-princes}
**Arrows** for the elder brother, the burning **Broadsword** for the younger.
::::

::::note{#crystal-scholar-note-97-r3-peak-king for=97-r3-peak-king}
**Great Soul Dregs** in both halves.
::::

::::note{#crystal-scholar-note-100-r3-kiln-boss for=100-r3-kiln-boss}
**Arrows** and **Great Soul Dregs**. No burning sword.
::::

:::step{#crystal-scholar-fire-sword kind=prep priority=required est=5m after=04-high-wall-2-andre before=04-high-wall-2-ring grants="A sword that hits hard without any damage stat"}
### Put your Fire Gem on the Broadsword
1. Level **Strength** to **10** at the Fire Keeper. You have the Dexterity.
2. Equip the **Broadsword** in your right hand.
3. Ask **Andre** to infuse it with the **Fire Gem** from your burial gift. Fire needs no coal.
4. Reinforce it to **+1**. All shards go here until it is **+3**.

No Fire Gem? The demon beside Siegward drops one in Part 8. Use the plain sword until then.

A burning blade can't take resins. That is fine for this plan.

Done when: the Broadsword burns, or you use it plain and wait for the gem.
:::

:::step{#crystal-scholar-first-arrow kind=prep priority=recommended est=5m after=12-woods-coal before=13-sage grants="Nearly twice the damage of Soul Arrow, and a cheap blade of souls for close range" ifSkipped="You buy the same spells after the swamp"}
### Buy your best arrow
**Orbeck** now sits in the shrine. He needs no scroll for these. Bring **7,000 souls**, or 4,000 for the first alone.

1. Buy [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) for **4,000**. It needs **18** Intelligence. It hits about an eighth harder than Heavy Soul Arrow.
2. Buy [Farron Flashsword](db:spells/spell-farron-flashsword) for **3,000**. It needs **23**, so it can wait a few levels.
3. Rest at a bonfire and set them under **Attune Spell**.
4. **Leave** Soul Arrow and Heavy Soul Arrow for now. You started with both. Still buy them from Orbeck when Part 21 asks: he only moves on once his **whole** shelf is empty, and a later trade needs that.

The next boss shrugs off magic. Take the burning sword for him.

Done when: Great Heavy Soul Arrow is set.
:::

:::step{#crystal-scholar-scrolls kind=unlock priority=required est=3m after=18-farron-1-shop before=19-farron-2 grants="Orbeck stays for good" missable="Without a scroll he leaves after a few more bosses."}
### Give Orbeck his scrolls right away
You are at the shrine with both scrolls. Everyone may wait with them until the next boss. You need him most, so don't.

1. Give **Orbeck** the **Sage's Scroll** and the **Golden Scroll**. One is enough to keep him.
2. If you skipped [Farron Flashsword](db:spells/spell-farron-flashsword), buy it now for **3,000**.
3. **Not needed to fight:** Great Farron Dart, Farron Hail and the Golden Scroll's spells. Buy them when the route asks. In Part 20 only the first two are left to do.

Is he gone already? His ashes let the Shrine Handmaid sell his stock. The route picks them up near the end of this playthrough.

Done when: Orbeck holds both scrolls.
:::

:::step{#crystal-scholar-dungeon-spells kind=prep priority=recommended est=5m after=31-dungeon-2-tomes before=32-capital grants="Homing orbs, a piercing spear and a cloud for huge health bars" ifSkipped="You buy them in the phase for all spells"}
### Spend on Logan's spells
You just gave Orbeck **Logan's Scroll**. Bring **12,000 souls**. That is about one level.

1. [Pestilent Mist](db:spells/spell-pestilent-mist), **1,000** (30 Intelligence).
2. [Homing Soulmass](db:spells/spell-homing-soulmass), **6,000** (20 Intelligence). Cast it before a fight starts.
3. [Soul Spear](db:spells/spell-soul-spear), **5,000** (32 Intelligence). For rooms, not for bosses: it costs 32 focus.
4. Short of souls? Buy them in this order.

You buy all three later anyway, so nothing is wasted.

Done when: you own what you can afford.
:::

:::step{#crystal-scholar-staff kind=prep priority=required est=6m after=32-capital-chests before=33-yhorm grants="The strongest staff for sorceries at your Intelligence and above"}
### Move your stones to the new staff
1. Travel to **Firelink Shrine**.
2. Buy up to **12 Titanite Shards** from the Handmaid, **800 souls** each. The staff needs 2, 4 and 6 for +3.
3. Add the **12 Large Titanite Shards** you saved, and **Andre** takes it to **+6**.
4. Too few large ones? Stop at **+3**. That already matches your old staff.
5. Put it in your left hand. No gem fits a staff.

Done when: you cast with the **Court Sorcerer's Staff** at **+3** or better.
:::

:::step{#crystal-scholar-dark-edge kind=prep priority=optional est=3m after=36-aldrich-trade before=37-dancer grants="A dark blade for bosses that magic hurts less" ifSkipped="You use arrows, which do a little less per cast here. You buy the spell later for the list anyway"}
### Buy a dark blade for the next boss
The next boss is weak to **dark** and takes a fifth off magic.

1. Talk to :spoiler[Karla] below Andre's hall. Buy [Dark Edge](db:spells/spell-dark-edge) for **8,000 souls**, about a third of a level. It needs **30** Intelligence and no book.
2. Set it beside your arrows. It is one heavy downward swing right in front of you, for 26 focus.
3. Use it only after a combo ends. Everything else stays at range.

Done when: the spell is set, or you stay with arrows.
:::

:::step{#crystal-scholar-breath kind=prep priority=recommended est=4m after=41-castle-1-knights-ring before=42-castle-2 grants="Your best spell against groups and large bosses" ifSkipped="You go on with arrows until you have the Intelligence"}
### Raise Intelligence to 50
You traded for [White Dragon Breath](db:spells/spell-white-dragon-breath) after the garden. Now you can cast it.

1. Put every level into Intelligence until it is **50**. That is level **72** in this plan.
2. Let **Andre** put your chunks into the **staff**, and use **Siegward's Titanite Slab** for **+10** when you get that far.
3. Set the spell. It travels along the floor in a straight line. Fire it down stairs, bridges and halls.

Done when: the spell is set, or you know how many levels are missing.
:::

:::step{#crystal-scholar-crystal kind=prep priority=optional est=4m after=44-archives-2-main-lift before=45-princes grants="The hardest single hit of any sorcery you can buy" ifSkipped="You buy it after the peak with all the others"}
### Decide on the Crystal Soul Spear
1. Give **Orbeck** the **Crystal Scroll** now. Nothing is gained by waiting.
2. [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) costs **15,000 souls**, about half a level. It needs **48** Intelligence.
3. It hits a quarter harder than your great arrow, and costs **46** focus against **14**. Take it to open a fight, not to win one.
4. Levels first: **60** Intelligence, at level **82**, is worth more.

Orbeck leaves once you own **every** spell he sells. Take his two rings and the gesture first, as the later phase says.

Done when: he has the scroll, and you've bought the spear or left it for later.
:::
