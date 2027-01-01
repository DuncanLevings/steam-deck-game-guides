---
id: moonlight-sorcerer
title: "Moonlight sorcerer"
summary: "Soul arrows first, then a big sword of moonlight that throws waves. You shoot from range and step in to cut. For two thirds of the first playthrough you're a plain sorcerer with a burning sword. Eight bosses shrug off magic. Planned from the game's numbers, not yet played."
sources:
  - { title: "Paledrake Sorcerer (level 120, player fights with notes on bosses). Base for the end; the brackets are ours and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Paledrake+Sorcerer" }
  - { title: "SeyroonTheMage: Glass Cannon Mage. Base for the start", url: "https://darksouls3.wiki.fextralife.com/Mage_Build" }
  - { title: "Eluciddator: Windalf the Mage. Notes on the expansions", url: "https://darksouls3.wiki.fextralife.com/Windalf+The+Mage" }
  - { title: "Steam thread on the Moonlight Greatsword (2019 to 2022)", url: "https://steamcommunity.com/app/374320/discussions/0/1636416951446849965" }
online: "Level 23 with Great Heavy Soul Arrow. The Moonlight Greatsword comes at level 67, and reaches +5 at about level 72"
skip:
  - { step: 39-garden-trade, why: "You trade this soul for the Moonlight Greatsword instead. White Dragon Breath moves to the second playthrough. Save this step for later and tick it then" }
stages:
  - { id: early, title: "Soul arrows",            from: "level 6" }
  - { id: mid,   title: "Stronger staff and rings", from: "level 44" }
  - { id: late,  title: "Moonlight Greatsword",   from: "level 58" }
  - { id: again, title: "Later playthroughs",     from: "level 108" }
goals:
  - id: moonlight-sorcerer-sword
    kind: item
    target: "A burning Broadsword at +3"
    by: "13-sage-boss"
    unlocks: "An answer to every boss that shrugs off magic"
    steps: [moonlight-sorcerer-fire-sword]
  - id: moonlight-sorcerer-arrow
    kind: item
    target: "[Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) set (18 Intelligence)"
    by: "14-cathedral-1"
    unlocks: "Your main boss spell, all game"
    steps: [moonlight-sorcerer-first-arrow]
  - id: moonlight-sorcerer-scroll
    kind: other
    target: "Orbeck holds his first scroll"
    by: "19-farron-2-demon"
    unlocks: "He stays, and his stock grows"
    steps: [moonlight-sorcerer-scrolls]
  - id: moonlight-sorcerer-court-staff
    kind: item
    target: "Court Sorcerer's Staff at +6"
    by: "34-anor-londo-1"
    unlocks: "The strongest staff in the game for sorceries"
    steps: [moonlight-sorcerer-staff]
  - id: moonlight-sorcerer-moonlight
    kind: item
    target: "[Moonlight Greatsword](db:boss-weapons/boss-moonlight-greatsword) (16 Strength, 11 Dexterity, 26 Intelligence)"
    by: "40-untended"
    unlocks: "The sword this plan is named after"
    steps: [moonlight-sorcerer-moon-trade, moonlight-sorcerer-moon-max]
  - id: moonlight-sorcerer-breath
    kind: item
    target: "[White Dragon Breath](db:spells/spell-white-dragon-breath), from the second playthrough's soul"
    by: "82-r2-archives"
    unlocks: "The missing sorcery for the achievement"
    steps: [moonlight-sorcerer-breath-trade]
gear:
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff at +3, no higher", via: "You start with it", fallback: "The same staff as it is. The Handmaid sells another for 500" }
      - { stage: mid, item: "Court Sorcerer's Staff at +6 (6 Strength, 14 Intelligence)", via: "step:32-capital-staff", fallback: "Sorcerer's Staff at +3" }
      - { stage: late, item: "Court Sorcerer's Staff at +10", via: "step:47-peak-2-shop", fallback: "The same staff at +6. The last four levels add only a few percent" }
  - slot: Sword
    tiers:
      - { stage: early, item: "Broadsword with the Fire Gem, at +3 (10 Strength, 10 Dexterity)", via: "step:03-high-wall-1-house", fallback: "Your Mail Breaker with the Fire Gem" }
      - { stage: mid, item: "Burning Broadsword at +7", via: "step:moonlight-sorcerer-fire-sword", fallback: "The same sword at +6" }
      - { stage: late, item: "[Moonlight Greatsword](db:boss-weapons/boss-moonlight-greatsword) at +5, with the burning Broadsword in the second place", via: "step:moonlight-sorcerer-moon-trade", fallback: "The burning Broadsword at +10" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The robes you start in (weight 10)", via: "You wear them", fallback: "Anything that keeps you under 70% load" }
      - { stage: mid, item: "Court Sorcerer clothes (weight 9). The Crown of Dusk instead of the hood strengthens spells, but magic hurts you more", via: "step:32-capital-staff", fallback: "Your first robes" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Young Dragon Ring](db:rings/ring-young-dragon-ring), [Saint's Ring](db:rings/ring-saints-ring), [Sage Ring](db:rings/ring-sage-ring), [Deep Ring](db:rings/ring-deep-ring)", via: "step:15-cathedral-2-deepring", fallback: "[Blue Tearstone Ring](db:rings/ring-blue-tearstone-ring) or [Life Ring](db:rings/ring-life-ring) in any empty place" }
      - { stage: mid, item: "[Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Young Dragon Ring](db:rings/ring-young-dragon-ring), [Sage Ring](db:rings/ring-sage-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring)", via: "step:30-dungeon-1-bellowing", fallback: "[Deep Ring](db:rings/ring-deep-ring) or [Life Ring](db:rings/ring-life-ring) in place of the Clutch ring" }
      - { stage: late, item: "[Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Young Dragon Ring](db:rings/ring-young-dragon-ring), [Prisoner's Chain](db:rings/ring-prisoners-chain)", via: "step:40-untended-trade", fallback: "[Young Dragon Ring](db:rings/ring-young-dragon-ring) in any empty place" }
      - { stage: again, item: "[Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Prisoner's Chain](db:rings/ring-prisoners-chain), [Darkmoon Ring](db:rings/ring-darkmoon-ring)", via: "step:64-farm-silver-offer", fallback: "[Deep Ring](db:rings/ring-deep-ring) for one extra slot" }
---

::::play{#moonlight-sorcerer-play}
- **The idea:** hurt it before it reaches you. Later, a heavy sword of light does the close work and still hits from a few steps away.
- **Start:** class **Sorcerer**, burial gift **Fire Gem**. You begin with a staff, a Mail Breaker, [Soul Arrow](db:spells/spell-soul-arrow), [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) and the [Young Dragon Ring](db:rings/ring-young-dragon-ring).
- **Hotbar:** sword in the right hand, staff in the left. **LB** casts, **D-pad up** changes the spell.
- **Focus:** give about half the flask to Ashen Estus in areas, a third on bosses you fight by hand.
- **Stronger casts:** the staff's skill, **Steady Chant** (**LT**), strengthens sorceries for a few seconds. Use it before a big opening.
- **Positioning and defence:** cast after an attack, never during one. You can't block, so keep a clear path behind you and roll early.
- **Load:** 7 Vitality carries 47. Stay under **32**. The big sword weighs 10.5, the staff 2, the Broadsword 3 and the robes 10, so all of it fits with your rings.
::::

::::play{#moonlight-sorcerer-play-early stage=early}
- **Hotbar:** [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow), then [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) from 18 Intelligence, [Soul Arrow](db:spells/spell-soul-arrow) for weak enemies. [Farron Flashsword](db:spells/spell-farron-flashsword) from 23.
- **In a fight:** pull one enemy with an arrow, shoot again as it runs, finish with the sword. From 23 Intelligence the Flashsword does the finishing: a cast costs only 4 focus.
- **Focus:** 18 Attunement pays for about ten Great Heavy Soul Arrows. Then drink.
- **Bosses, by spell:** :spoiler[Iudex Gundyr, the Abyss Watchers and the Old Demon King] take normal or nearly normal damage from magic. :spoiler[Vordt] takes off a quarter, but your cuts lose more. Shoot after each big swing.
- **Bosses, by fire sword:** :spoiler[the Crystal Sage and the Deacons of the Deep] take off 40% or more from magic and nothing from fire. Cut them. On the :spoiler[Curse-rotted Greatwood] fire does double damage: hit the sores.
- **:spoiler[High Lord Wolnir]:** aim at a bracelet, not at his body. Magic loses a quarter, the sword more.
- **:spoiler[Fire demons]:** the fire half of your blade does next to nothing. Use arrows. The same goes for the :spoiler[Stray Demon] and the :spoiler[Old Demon King].
- **Watch out for:** magic grows slowly up to about 26 Intelligence. These hours lean on the sword as much as on the staff.
::::

::::play{#moonlight-sorcerer-play-mid stage=mid}
- **Hotbar:** [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [Farron Flashsword](db:spells/spell-farron-flashsword), [Homing Soulmass](db:spells/spell-homing-soulmass), and [Soul Spear](db:spells/spell-soul-spear) for enemies in a line.
- **In a fight:** soulmass before you enter a room, arrows while they come, Flashsword when they arrive.
- **Which arrow?** One Soul Spear hits barely harder than one Great Heavy Soul Arrow and costs more than twice the focus. Its worth is that it passes **through** enemies.
- **Bosses:** :spoiler[Pontiff Sulyvahn] takes almost full magic damage. Let the pale helper hold him, and kill each copy while it forms. :spoiler[Yhorm] falls to the **Storm Ruler**, which asks for no stats at all.
- **[Pestilent Mist](db:spells/spell-pestilent-mist):** a cloud that eats a share of a target's health, yours too. Throw it and step away.
- **Watch out for:** the Clutch ring makes physical hits hurt more. Take it off when you fight by hand.
::::

::::play{#moonlight-sorcerer-play-late stage=late}
- **Hotbar:** right hand Moonlight Greatsword, then the burning Broadsword. Left hand the staff. [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [Homing Soulmass](db:spells/spell-homing-soulmass), [Farron Flashsword](db:spells/spell-farron-flashsword), [Pestilent Mist](db:spells/spell-pestilent-mist); [Old Moonlight](db:spells/spell-old-moonlight) after the dragon of the far city.
- **The sword:** a **fully charged RT** sends out a wave of light. In both hands (**Y**), **LT** draws it back for its skill, which costs focus.
- **In a fight:** soulmass, arrows while it comes, one or two cuts when it has missed. Charge a wave only while it recovers.
- **Bosses, sword and arrows:** :spoiler[the Dancer, Champion Gundyr, the Dragonslayer Armour, the Nameless King and his mount, the Gravetender, Halflight and the Soul of Cinder].
- **Bosses, never the burning sword:** :spoiler[both demons of the Dreg Heap and the Demon Prince]. Fire does little or nothing. The first two take off a fifth from magic but are weak to cuts, so the big sword works as well as arrows.
- **Bosses, burning Broadsword:** :spoiler[Aldrich] takes off 65% from magic and is weak to fire. :spoiler[Oceiros] takes off 40% from magic, 20% from fire. Shoot :spoiler[Lorian], but cut :spoiler[Lothric] on his back.
- **:spoiler[Sister Friede]:** cut her with either sword. In her second part, shoot the giant: he takes full magic damage.
- **:spoiler[Darkeater Midir]:** the worst fight for you. He takes off 75% from magic and half of a blade. Cast [Pestilent Mist](db:spells/spell-pestilent-mist) at him, step out of it, then cut his head with the big sword.
- **:spoiler[Slave Knight Gael]:** he resists every element. The big sword at +5 still does the most.
- **:spoiler[Ancient Wyvern]:** one falling attack, any weapon.
- **Watch out for:** the sword is slow and starts weak. Until +5 the Broadsword does as much against many bosses.
::::

::::play{#moonlight-sorcerer-play-again stage=again}
- **Hotbar:** Moonlight Greatsword, staff, [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [Old Moonlight](db:spells/spell-old-moonlight), [Homing Soulmass](db:spells/spell-homing-soulmass), [Farron Flashsword](db:spells/spell-farron-flashsword). [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) when you want one big hit.
- **In a fight:** hold Old Moonlight for a moment before you let go: the charged swing and its wave are far stronger than a quick one.
- **Bosses:** they shrug off the same things as before. The early ones have about three times the health. So use the burning Broadsword for :spoiler[the Curse-rotted Greatwood, the Crystal Sage, the Deacons, Aldrich, Oceiros and Lothric], arrows for :spoiler[the Old Demon King], and the big sword for the rest.
- **Optional bosses:** :spoiler[Friede, the Demon Prince, Midir and Gael] wait in the expansions again. Only weapon trades hang on them.
- **Third playthrough:** nothing new to learn. Health rises by about a tenth.
- **Watch out for:** your teachers aren't needed any more. Spells stay with you, but coals don't: finish infusions before each new journey.
::::

::::bracket{#moonlight-sorcerer-b-06-21 stage=early levels="6–21" after=05-vordt}
- **Attributes:** Strength **10** for the Broadsword, then Vigor **18**, Attunement **18** for a third slot, Endurance **10**. Leave Intelligence at 16: more does nothing yet.
- **Spells:** Heavy Soul Arrow and Soul Arrow.
- **Gear check:** burning Broadsword at +1, Sorcerer's Staff, [Young Dragon Ring](db:rings/ring-young-dragon-ring).
::::

::::bracket{#moonlight-sorcerer-b-22-32 stage=early levels="22–32" after=13-sage}
- **Attributes:** Intelligence **18** first, for the great arrow. Then Vigor **20**, Intelligence **23**, Endurance **12**.
- **Spells:** [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) at 18, [Farron Flashsword](db:spells/spell-farron-flashsword) at 23.
- **Gear check:** Broadsword at **+3** before the boss of the woods, [Saint's Ring](db:rings/ring-saints-ring) for a fourth slot, [Sage Ring](db:rings/ring-sage-ring).
::::

::::bracket{#moonlight-sorcerer-b-33-43 stage=early levels="33–43" after=25-lake-1}
- **Attributes:** Intelligence **32**, Vigor **22**.
- **Spells:** nothing new to buy. [Deep Ring](db:rings/ring-deep-ring) gives one more slot.
- **Gear check:** Broadsword at +6 and staff at +3 by the lake. Save **12 Large Titanite Shards** after that.
::::

::::bracket{#moonlight-sorcerer-b-44-57 stage=mid levels="44–57" after=33-yhorm}
- **Attributes:** Vigor **27**, Attunement **24** for the next slot, Intelligence **35**. Early spells and shards cost you about two of these levels. You get them back by the expansions.
- **Spells:** [Homing Soulmass](db:spells/spell-homing-soulmass) (20), [Pestilent Mist](db:spells/spell-pestilent-mist) (30), [Soul Spear](db:spells/spell-soul-spear) (32).
- **Gear check:** Court Sorcerer's Staff at **+6**, Broadsword at +7, [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring).
::::

::::bracket{#moonlight-sorcerer-b-58-67 stage=late levels="58–67" after=39-garden}
- **Attributes:** Strength **16** for the big sword, then Intelligence **39**.
- **Spells:** the same.
- **Gear check:** Broadsword at +7 for :spoiler[Aldrich], +8 for :spoiler[Oceiros]. All **Titanite Scales** saved. At the end, the [Moonlight Greatsword](db:boss-weapons/boss-moonlight-greatsword) at +3.
::::

::::bracket{#moonlight-sorcerer-b-68-82 stage=late levels="68–82" after=45-princes}
- **Attributes:** Endurance **18**, as the sword eats stamina. Intelligence **48**.
- **Spells:** none needed. [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) can wait: a quarter more damage for three times the focus.
- **Gear check:** Moonlight Greatsword at **+5**, [Prisoner's Chain](db:rings/ring-prisoners-chain), [Scholar Ring](db:rings/ring-scholar-ring) (5 Intelligence) in place of the [Sage Ring](db:rings/ring-sage-ring).
::::

::::bracket{#moonlight-sorcerer-b-83-94 stage=late levels="83–94" after=57-demon-prince}
- **Attributes:** Vigor **32**, Endurance **21**, Intelligence **52**. The route now buys every spell, so levels come slowly.
- **Gear check:** staff and Broadsword at **+10**, or on the way there.
::::

::::bracket{#moonlight-sorcerer-b-95-107 stage=late levels="95–107" after=68-kiln}
- **Attributes:** Attunement **30** for a fifth slot, Vigor **35**, Intelligence **55**, Endurance **22**.
- **Spells:** [Old Moonlight](db:spells/spell-old-moonlight) (25).
- **Gear check:** three weapons at their limit, [Darkmoon Ring](db:rings/ring-darkmoon-ring) for two slots after the farm in Anor Londo.
::::

::::bracket{#moonlight-sorcerer-b-108-122 stage=again levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Intelligence **60**, Endurance **27**, Vigor **40**.
- **Gear check:** the same set. [Sage Ring+1](db:rings/ring-sage-ring-plus-1) comes late in this journey.
::::

::::bracket{#moonlight-sorcerer-b-123-137 stage=again levels="123–137" after=90-r2-kiln}
- **Attributes:** Attunement **40** for a sixth slot, Endurance **32**.
- **Gear check:** [White Dragon Breath](db:spells/spell-white-dragon-breath) owned, so your sorceries are complete.
::::

::::bracket{#moonlight-sorcerer-b-138-152 stage=again levels="138–152" after=100-r3-kiln}
- **Attributes:** Vigor **46**, Endurance **38**, Vitality **10**.
- **Gear check:** nothing missing. Spend spare souls on Embers.
::::

::::loot{#moonlight-sorcerer-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards. They go into the **sword**: at 16 Intelligence, stones in the staff change almost nothing.
- **Equip if found:** the [Broadsword](step:03-high-wall-1-house), and the [Blue Tearstone Ring](step:04-high-wall-2-greirat) from the man in the cell.
- **Swap when:** you have 10 Strength. The Broadsword replaces the Mail Breaker.
- **Keep:** the **Fire Gem** from your burial gift. Don't let [Andre](step:02-firelink-smith) put it on the Mail Breaker: it's for the Broadsword. The **Raw Gem** and **Refined Gem** are for the infusion checklist.
::::

::::loot{#moonlight-sorcerer-loot-2 from=06-settlement-1 to=10-shrine-1}
- **Look for:** Titanite Shards for the sword, and souls for the sorcery teacher in the next area.
- **Equip if found:** [Saint's Ring](step:08-settlement-3-saints-ring) (300 souls, one more slot).
- **Swap when:** you own the Saint's Ring. It takes any free place.
- **Keep:** a second **Fire Gem**. If your gift was something else, this one goes on your sword.
::::

::::loot{#moonlight-sorcerer-loot-3 from=11-road to=16-deacons}
- **Look for:** the sorcery teacher, and the shard that takes the sword to +3.
- **Equip if found:** [Sage Ring](step:13-sage-ring), then [Deep Ring](step:15-cathedral-2-deepring).
- **Swap when:** the Sage Ring drops. It goes on in place of the Blue Tearstone Ring, as shorter casts save more health.
- **Leave:** the **Heretic's Staff**. By the game's numbers it is no stronger than the one you have.
::::

::::loot{#moonlight-sorcerer-loot-4 from=17-shrine-tower to=21-before-catacombs}
- **Look for:** the **Sage's** and **Golden Scrolls** in the swamp.
- **Equip if found:** the [Crown of Dusk](step:18-farron-1-crab) below Keep Ruins, and [Life Ring](step:18-farron-1-shop).
- **Swap when:** a boss throws magic. Then your old hood is better than the Crown.
::::

::::loot{#moonlight-sorcerer-loot-5 from=22-catacombs to=26-lake-2}
- **Look for:** Large Titanite Shards. The sword goes to +6, then **stop** and save the next twelve.
- **Equip if found:** nothing new. The **Izalith Staff** needs 10 Faith, and you have 7.
- **Swap when:** you fight the boss of the lake. Put the sword away and use every slot for arrows.
::::

::::loot{#moonlight-sorcerer-loot-6 from=27-irithyll-1 to=33-yhorm}
- **Look for:** the best stretch of all for you: two rings, a staff and a scroll.
- **Equip if found:** [Magic Clutch Ring](step:29-pontiff-altar), [Bellowing Dragoncrest Ring](step:30-dungeon-1-bellowing), [Court Sorcerer's Staff](step:32-capital-staff) and the clothes beside it.
- **Swap when:** the Court staff is at +3 or better. Before that your old one keeps up with it.
- **Leave:** [Dusk Crown Ring](db:rings/ring-dusk-crown-ring). It costs 15% of your health.
::::

::::loot{#moonlight-sorcerer-loot-7 from=34-anor-londo-1 to=40-untended}
- **Look for:** **Titanite Scales**. Every one belongs to the big sword: 7 for +3, 8 more for +4, then a slab for +5.
- **Equip if found:** Moonlight Greatsword, [Ashen Estus Ring](step:40-untended-ring) for more from each blue drink, [Prisoner's Chain](step:40-untended-trade).
- **Swap when:** the big sword is at +3 and you have 16 Strength. The Broadsword moves to the second place and stays there.
- **Keep:** the **Titanite Slab** from Siegward for this sword.
::::

::::loot{#moonlight-sorcerer-loot-8 from=41-castle-1 to=50-spells-1}
- **Look for:** Titanite Scales in the castle's chests, slabs in the Archives.
- **Equip if found:** [Scholar Ring](step:43-archives-1-scholar).
- **Swap when:** the sword reaches +5. From then on it is your main weapon wherever magic works.
- **Leave:** the **Sage's Crystal Staff**. It eats scales and is weaker than yours.
::::

::::loot{#moonlight-sorcerer-loot-9 from=51-ariandel-1 to=62-gael}
- **Look for:** Titanite Chunks and slabs for staff and Broadsword.
- **Equip if found:** [Old Moonlight](step:60-midir-trade) (:spoiler[Midir's] soul). Nothing here beats your sword.
- **Swap when:** you own Old Moonlight. It goes in the fifth slot, from 30 Attunement.
- **Keep:** [Great Soul Dregs](db:spells/spell-great-soul-dregs) (40 Intelligence), a dark bolt for :spoiler[the Dancer and the Nameless King] in the next journey.
::::

::::loot{#moonlight-sorcerer-loot-10 from=63-farm-knights to=69-before-ng}
- **Look for:** ten Proofs in Anor Londo, for one ring.
- **Equip if found:** [Darkmoon Ring](step:64-farm-silver-offer). It replaces both rings that give one slot. For the farms wear the discovery set.
- **Swap when:** the farms are done. Put your fighting rings back on.
::::

::::loot{#moonlight-sorcerer-loot-11 from=70-r2-start to=82-r2-archives}
- **Look for:** the second soul of the :spoiler[mad king]. It becomes the spell you left out.
- **Equip if found:** [Havel's Ring](db:rings/ring-havels-ring) if you want heavier clothes, [Life Ring+1](step:72-r2-settlement-life).
- **Swap when:** a better version of a ring you wear turns up.
::::

::::loot{#moonlight-sorcerer-loot-12 from=83-r2-ariandel to=100-r3-kiln}
- **Look for:** nothing new for this plan. The rings of these journeys are for the collection.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you farm souls. Wear the best **Covetous Silver Serpent Ring** you own in place of the Clutch ring.
::::

::::note{#moonlight-sorcerer-note-02-firelink-smith for=02-firelink-smith}
Save the **Fire Gem**. The next part has a **Broadsword**, and the gem belongs in it, not in the Mail Breaker. Turn about half your flasks into **Ashen Estus**.
::::

::::note{#moonlight-sorcerer-note-04-high-wall-2-andre for=04-high-wall-2-andre}
Hold your shards for a moment. They go into the **Broadsword**, right after this step, not into the staff.
::::

::::note{#moonlight-sorcerer-note-05-vordt-boss for=05-vordt-boss}
Magic loses a quarter here, your sword more. Use **Heavy Soul Arrow**. The step's resin won't hold on a burning blade.

:::plan
Shoot after each big swing, and all through his ice breath from behind.
:::
::::

::::note{#moonlight-sorcerer-note-08-settlement-3-demon for=08-settlement-3-demon}
Your burning sword does little here. Use **arrows**: he has no defence against magic. Don't shoot while Siegward is in the line.
::::

::::note{#moonlight-sorcerer-note-09-greatwood-boss for=09-greatwood-boss}
Put the staff second. The burning **Broadsword** does double damage on the sores.

:::plan
Cut the low sores and shoot the high ones.
:::
::::

::::note{#moonlight-sorcerer-note-10-shrine-1-andre for=10-shrine-1-andre}
Your **Broadsword** already has its fire, and that counts for the list. Keep the spare gems and spend only shards here.
::::

::::note{#moonlight-sorcerer-note-13-sage-boss for=13-sage-boss}
Take the burning **Broadsword**, at **+3** if you can. Your spells lose 40% here, the sword nothing.
::::

::::note{#moonlight-sorcerer-note-16-deacons-boss for=16-deacons-boss}
Sword again: they take off almost half of your magic. The burning **Broadsword** loses nothing.
::::

::::note{#moonlight-sorcerer-note-17-shrine-tower-spells for=17-shrine-tower-spells}
None of these five helps you, and Magic Weapon won't hold on a burning blade. Pay for levels first.
::::

::::note{#moonlight-sorcerer-note-18-farron-1-shop for=18-farron-1-shop}
Shards never run out now. Take the **Sorcerer's Staff** to **+3**, but no higher. A better one comes later.
::::

::::note{#moonlight-sorcerer-note-19-farron-2-demon for=19-farron-2-demon}
Your spells do what the step wants from a bow. Use **arrows** and leave the burning sword: he barely feels fire.
::::

::::note{#moonlight-sorcerer-note-20-watchers-orbeck for=20-watchers-orbeck}
He has both scrolls from you already. Buy the two spells and go on.
::::

::::note{#moonlight-sorcerer-note-20-watchers-boss for=20-watchers-boss}
No lightning needed. **Great Heavy Soul Arrow** does nearly full damage.

:::plan
Shoot the main one while the red-eyed one fights him. Roll first when he slides, then cast.
:::
::::

::::note{#moonlight-sorcerer-note-21-before-catacombs-spells for=21-before-catacombs-spells}
**Great Heavy Soul Arrow** is yours already, so the list costs you **18,500**. Do buy Orbeck's **Soul Arrow** and **Heavy Soul Arrow**, though you know both.
::::

::::note{#moonlight-sorcerer-note-23-wolnir-boss for=23-wolnir-boss}
Magic loses a quarter here, the sword a little more. Use **arrows**.

:::plan
Aim at a bracelet, never at his body.
:::
::::

::::note{#moonlight-sorcerer-note-25-lake-1-demon for=25-lake-1-demon}
**Arrows** again. Fire does little to him, magic all of it.
::::

::::note{#moonlight-sorcerer-note-25-lake-1-shards for=25-lake-1-shards}
The **Broadsword** gets large shards until **+6**. Save the next **12** for a new staff.
::::

::::note{#moonlight-sorcerer-note-26-lake-2-staff for=26-lake-2-staff}
Not for you: the **Izalith Staff** needs 10 Faith and you have 7. Take it for the collection.
::::

::::note{#moonlight-sorcerer-note-26-lake-2-boss for=26-lake-2-boss}
Put the sword away and set only **arrows**. He takes off almost no magic. Bring extra **Ashen Estus**.

:::plan
Shoot after each slow swing. If he turns to your helper, shoot at once to get his eyes back.
:::
::::

::::note{#moonlight-sorcerer-note-29-pontiff-boss for=29-pontiff-boss}
No thrusts needed: he takes nearly full damage from your **arrows**.

:::plan
Shoot while your helper holds him. Kill the copy while it forms.
:::
::::

::::note{#moonlight-sorcerer-note-30-dungeon-1-giant for=30-dungeon-1-giant}
You need no bow. Use **arrows** from the doorway.
::::

::::note{#moonlight-sorcerer-note-31-dungeon-2-siegward for=31-dungeon-2-siegward}
Don't spend this **Titanite Slab**. It is for the big sword you trade for in a few parts.
::::

::::note{#moonlight-sorcerer-note-33-yhorm-boss for=33-yhorm-boss}
Put the staff away. The sword by his throne does the work and asks for no stats.
::::

::::note{#moonlight-sorcerer-note-36-aldrich-boss for=36-aldrich-boss}
Leave the staff. He takes off 65% of magic and is weak to **fire**: use the burning **Broadsword** at **+7**.
::::

::::note{#moonlight-sorcerer-note-37-dancer-boss for=37-dancer-boss}
You have no dark worth using. **Arrows** and the **Broadsword** both lose about a fifth, so use what the opening allows.
::::

::::note{#moonlight-sorcerer-note-39-garden-boss for=39-garden-boss}
He takes off 40% of magic but only a fifth of fire. Use the burning **Broadsword**, at **+8** if you can.
::::

::::note{#moonlight-sorcerer-note-40-untended-boss for=40-untended-boss}
First fight for the **Moonlight Greatsword**, even at **+3**. Arrows work as well.

:::plan
One cut after the overhead swing. Shoot when he lands from a leap.
:::
::::

::::note{#moonlight-sorcerer-note-42-castle-2-boss for=42-castle-2-boss}
**Moonlight Greatsword** and **arrows**. Magic loses only a quarter, less than a plain blade.
::::

::::note{#moonlight-sorcerer-note-43-archives-1-sage for=43-archives-1-sage}
Like the first one of his kind, he shrugs off magic. Use the burning **Broadsword**.
::::

::::note{#moonlight-sorcerer-note-45-princes-boss for=45-princes-boss}
Two weapons: magic for the elder brother, the burning **Broadsword** for the younger, who halves magic.

:::plan
In the second half, get behind them and cut the one on the back.
:::
::::

::::note{#moonlight-sorcerer-note-47-peak-2-boss for=47-peak-2-boss}
**Moonlight Greatsword** and **arrows** for both halves. The burning sword loses a third in the first.
::::

::::note{#moonlight-sorcerer-note-49-infusions-all for=49-infusions-all}
**Fire** is done: your Broadsword had it. That leaves 14 kinds for the dagger.
::::

::::note{#moonlight-sorcerer-note-50-spells-1-orbeck for=50-spells-1-orbeck}
You own four of these from earlier, so his shelf costs you about **65,500**. None of the rest is urgent for fighting: levels are worth as much.
::::

::::note{#moonlight-sorcerer-note-51-ariandel-1-ready for=51-ariandel-1-ready}
No bundles needed. The burning **Broadsword** does it for wolves and tree women.
::::

::::note{#moonlight-sorcerer-note-52-ariandel-2-library for=52-ariandel-2-library}
Fight him with the **sword**. He may silence you when you raise the staff.
::::

::::note{#moonlight-sorcerer-note-53-gravetender-boss for=53-gravetender-boss}
You don't need fire here. The **Moonlight Greatsword** at **+5** does more than the burning Broadsword. Keep some Ashen Estus for arrows.
::::

::::note{#moonlight-sorcerer-note-54-friede-boss for=54-friede-boss}
She takes off 39% of magic, so don't cast at her. Cut her with **either sword**.

:::plan
In part 2, shoot the giant: he takes full magic damage.
:::
::::

::::note{#moonlight-sorcerer-note-57-demon-prince-boss for=57-demon-prince-boss}
Leave the burning Broadsword behind. The **Moonlight Greatsword** slashes, which the first two are weak to, and **arrows** work too.
::::

::::note{#moonlight-sorcerer-note-60-midir-bridge for=60-midir-bridge}
Take the **Moonlight Greatsword** and save your focus. Magic loses three quarters on this dragon.
::::

::::note{#moonlight-sorcerer-note-60-midir-boss for=60-midir-boss}
Your worst fight. Arrows are wasted here. Set **Pestilent Mist** and keep some Ashen Estus for it. Everything else is the **Moonlight Greatsword**.

:::plan
Mist first, then step out of it and cut his head.
:::
::::

::::note{#moonlight-sorcerer-note-61-halflight-boss for=61-halflight-boss}
**Moonlight Greatsword** and **arrows**. He resists nothing much.

:::plan
Shoot the guardians at once.
:::
::::

::::note{#moonlight-sorcerer-note-62-gael-boss for=62-gael-boss}
He resists every element. The **Moonlight Greatsword** at **+5** still does the most.
::::

::::note{#moonlight-sorcerer-note-68-kiln-boss for=68-kiln-boss}
**Moonlight Greatsword** and **arrows**. Leave the burning sword: fire loses a third.
::::

::::note{#moonlight-sorcerer-note-70-r2-start-boss for=70-r2-start-boss}
**Moonlight Greatsword** and **arrows**. He takes off almost no magic.
::::

::::note{#moonlight-sorcerer-note-71-r2-high-wall-boss for=71-r2-high-wall-boss}
Take [Great Soul Dregs](db:spells/spell-great-soul-dregs) into a slot: he is weak to dark. The big sword does the rest.
::::

::::note{#moonlight-sorcerer-note-72-r2-settlement-boss for=72-r2-settlement-boss}
The burning **Broadsword**: fire still does double damage here.
::::

::::note{#moonlight-sorcerer-note-73-r2-road-boss for=73-r2-road-boss}
The burning **Broadsword**, not magic.
::::

::::note{#moonlight-sorcerer-note-73-r2-road-trade for=73-r2-road-trade}
Your list still lacks **White Dragon Breath**, so no achievement yet. It comes at the castle.
::::

::::note{#moonlight-sorcerer-note-74-r2-cathedral-boss for=74-r2-cathedral-boss}
The burning **Broadsword**, not magic.
::::

::::note{#moonlight-sorcerer-note-75-r2-farron-demon for=75-r2-farron-demon}
**Moonlight Greatsword** or **arrows**. No burning sword.
::::

::::note{#moonlight-sorcerer-note-75-r2-farron-boss for=75-r2-farron-boss}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-77-r2-catacombs-demon for=77-r2-catacombs-demon}
**Moonlight Greatsword** or **arrows**. No burning sword.
::::

::::note{#moonlight-sorcerer-note-77-r2-catacombs-king for=77-r2-catacombs-king}
**Arrows** in every slot, as last time. The big sword works too.
::::

::::note{#moonlight-sorcerer-note-77-r2-catacombs-boss for=77-r2-catacombs-boss}
Magic loses a quarter here. The **Moonlight Greatsword** reaches the bracelets well enough.
::::

::::note{#moonlight-sorcerer-note-78-r2-irithyll-boss for=78-r2-irithyll-boss}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-80-r2-anor-londo-anri for=80-r2-anor-londo-anri}
The burning **Broadsword**. This boss takes off most magic.
::::

::::note{#moonlight-sorcerer-note-80-r2-anor-londo-boss for=80-r2-anor-londo-boss}
The burning **Broadsword**, not magic.
::::

::::note{#moonlight-sorcerer-note-81-r2-castle-dancer for=81-r2-castle-dancer}
Dark is right: **Great Soul Dregs** from afar, the big sword up close.
::::

::::note{#moonlight-sorcerer-note-81-r2-castle-king for=81-r2-castle-king}
The burning **Broadsword**, not magic. His soul becomes your missing sorcery.
::::

::::note{#moonlight-sorcerer-note-81-r2-castle-champion for=81-r2-castle-champion}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-81-r2-castle-armour for=81-r2-castle-armour}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-81-r2-castle-trade for=81-r2-castle-trade}
Three trades for you, not four. You own the **Moonlight Greatsword**, and this soul went into **White Dragon Breath**.
::::

::::note{#moonlight-sorcerer-note-82-r2-archives-boss for=82-r2-archives-boss}
Magic for the elder brother, the burning **Broadsword** for the younger.
::::

::::note{#moonlight-sorcerer-note-82-r2-archives-storm for=82-r2-archives-storm}
**Moonlight Greatsword** for the first half. For the second, add **Great Soul Dregs**: dark is what the king takes worst.
::::

::::note{#moonlight-sorcerer-note-83-r2-ariandel-boss for=83-r2-ariandel-boss}
Cut her with either sword. Shoot only her father.
::::

::::note{#moonlight-sorcerer-note-84-r2-dreg-boss for=84-r2-dreg-boss}
**Moonlight Greatsword** and **arrows**. No burning sword.
::::

::::note{#moonlight-sorcerer-note-85-r2-ringed-dragon for=85-r2-ringed-dragon}
**Pestilent Mist**, then the **Moonlight Greatsword**. No arrows.

:::plan
Aim only at the head.
:::
::::

::::note{#moonlight-sorcerer-note-85-r2-ringed-spear for=85-r2-ringed-spear}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-85-r2-ringed-knight for=85-r2-ringed-knight}
**Moonlight Greatsword**. He resists every element.
::::

::::note{#moonlight-sorcerer-note-90-r2-kiln-boss for=90-r2-kiln-boss}
**Moonlight Greatsword** and **arrows**. No burning sword.
::::

::::note{#moonlight-sorcerer-note-91-r3-start-gundyr for=91-r3-start-gundyr}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-91-r3-start-vordt for=91-r3-start-vordt}
**Great Soul Dregs**, then the big sword.
::::

::::note{#moonlight-sorcerer-note-92-r3-settlement-tree for=92-r3-settlement-tree}
The burning **Broadsword**.
::::

::::note{#moonlight-sorcerer-note-92-r3-settlement-sage for=92-r3-settlement-sage}
The burning **Broadsword**, not magic.
::::

::::note{#moonlight-sorcerer-note-93-r3-cathedral-deacons for=93-r3-cathedral-deacons}
The burning **Broadsword**, not magic.
::::

::::note{#moonlight-sorcerer-note-93-r3-cathedral-watchers for=93-r3-cathedral-watchers}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-94-r3-lake-wolnir for=94-r3-lake-wolnir}
**Moonlight Greatsword**. Magic loses only a quarter.

:::plan
Only the bracelets count.
:::
::::

::::note{#moonlight-sorcerer-note-94-r3-lake-king for=94-r3-lake-king}
**Arrows** or the big sword. No burning sword.
::::

::::note{#moonlight-sorcerer-note-95-r3-irithyll-pontiff for=95-r3-irithyll-pontiff}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-95-r3-irithyll-aldrich for=95-r3-irithyll-aldrich}
The burning **Broadsword**, not magic.
::::

::::note{#moonlight-sorcerer-note-96-r3-castle-dancer for=96-r3-castle-dancer}
**Great Soul Dregs** and the big sword.
::::

::::note{#moonlight-sorcerer-note-96-r3-castle-oceiros for=96-r3-castle-oceiros}
The burning **Broadsword**. Magic loses 40%.
::::

::::note{#moonlight-sorcerer-note-96-r3-castle-champion for=96-r3-castle-champion}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-96-r3-castle-armour for=96-r3-castle-armour}
**Moonlight Greatsword** and **arrows**.
::::

::::note{#moonlight-sorcerer-note-97-r3-peak-princes for=97-r3-peak-princes}
Magic for the elder brother, the burning **Broadsword** for the younger.
::::

::::note{#moonlight-sorcerer-note-97-r3-peak-king for=97-r3-peak-king}
**Moonlight Greatsword** first, **Great Soul Dregs** for the second half.
::::

::::note{#moonlight-sorcerer-note-100-r3-kiln-boss for=100-r3-kiln-boss}
**Moonlight Greatsword** and **arrows**. No burning sword.
::::

:::step{#moonlight-sorcerer-fire-sword kind=prep priority=required est=5m after=04-high-wall-2-andre before=04-high-wall-2-ring grants="A sword that hits hard without any damage stat"}
### Put your Fire Gem on the Broadsword
1. Level **Strength** to **10** at the Fire Keeper. You have the Dexterity.
2. Equip the **Broadsword** in your right hand.
3. Ask **Andre** to infuse it with the **Fire Gem** from your burial gift. Fire needs no coal.
4. Reinforce it to **+1**. All shards go here until it is **+3**.

No Fire Gem? The demon beside Siegward drops one in Part 8. Use the plain sword until then.

A burning blade can't take resins. That is fine for this plan.

Done when: the Broadsword burns, or you use it plain and wait for the gem.
:::

:::step{#moonlight-sorcerer-first-arrow kind=prep priority=recommended est=5m after=12-woods-coal before=13-sage grants="Nearly twice the damage of Soul Arrow, and a cheap blade of souls for close range" ifSkipped="You buy the same spells after the swamp"}
### Buy your best arrow
**Orbeck** now sits in the shrine. He needs no scroll for these. Bring **7,000 souls**, or 4,000 for the first alone.

1. Buy [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) for **4,000**. It needs **18** Intelligence. It hits about an eighth harder than Heavy Soul Arrow.
2. Buy [Farron Flashsword](db:spells/spell-farron-flashsword) for **3,000**. It needs **23**, so it can wait a few levels.
3. Rest at a bonfire and set them under **Attune Spell**.
4. **Leave** Soul Arrow and Heavy Soul Arrow for now. You started with both. Still buy them from Orbeck when Part 21 asks: he only moves on once his **whole** shelf is empty, and a later trade needs that.

The next boss shrugs off magic. Take the burning sword for him.

Done when: Great Heavy Soul Arrow is set.
:::

:::step{#moonlight-sorcerer-scrolls kind=unlock priority=required est=3m after=18-farron-1-shop before=19-farron-2 grants="Orbeck stays for good" missable="Without a scroll he leaves after a few more bosses."}
### Give Orbeck his scrolls right away
You are at the shrine with both scrolls. Everyone may wait with them until the next boss. You need him most, so don't.

1. Give **Orbeck** the **Sage's Scroll** and the **Golden Scroll**. One is enough to keep him.
2. If you skipped [Farron Flashsword](db:spells/spell-farron-flashsword), buy it now for **3,000**.
3. **Not needed to fight:** Great Farron Dart, Farron Hail and the Golden Scroll's spells. Buy them when the route asks. In Part 20 only the first two are left to do.

Is he gone already? His ashes let the Shrine Handmaid sell his stock. The route picks them up near the end of this playthrough.

Done when: Orbeck holds both scrolls.
:::

:::step{#moonlight-sorcerer-dungeon-spells kind=prep priority=recommended est=5m after=31-dungeon-2-tomes before=32-capital grants="Homing orbs, a piercing spear and a cloud for huge health bars" ifSkipped="You buy them in the phase for all spells"}
### Spend on Logan's spells
You just gave Orbeck **Logan's Scroll**. Bring **12,000 souls**. That is about one level.

1. [Pestilent Mist](db:spells/spell-pestilent-mist), **1,000** (30 Intelligence).
2. [Homing Soulmass](db:spells/spell-homing-soulmass), **6,000** (20 Intelligence). Cast it before a fight starts.
3. [Soul Spear](db:spells/spell-soul-spear), **5,000** (32 Intelligence). For rooms, not for bosses: it costs 32 focus.
4. Short of souls? Buy them in this order.

You buy all three later anyway, so nothing is wasted.

Done when: you own what you can afford.
:::

:::step{#moonlight-sorcerer-staff kind=prep priority=required est=6m after=32-capital-chests before=33-yhorm grants="The strongest staff for sorceries at your Intelligence and above"}
### Move your stones to the new staff
1. Travel to **Firelink Shrine**.
2. Buy up to **12 Titanite Shards** from the Handmaid, **800 souls** each. The staff needs 2, 4 and 6 for +3.
3. Add the **12 Large Titanite Shards** you saved, and **Andre** takes it to **+6**.
4. Too few large ones? Stop at **+3**. That already matches your old staff.
5. Put it in your left hand. No gem fits a staff.

Done when: you cast with the **Court Sorcerer's Staff** at **+3** or better.
:::

:::step{#moonlight-sorcerer-moon-trade kind=unlock priority=required est=6m after=39-garden-gesture before=40-untended grants="The Moonlight Greatsword, a whole playthrough earlier than on the shared route" missable="One soul makes one thing. Pick the sword here and the spell next time."}
### Trade the king's soul for the sword
The shared route takes a spell for this soul. You take the sword, and the two change places.

1. Travel to **Firelink Shrine**. Have **16 Strength** and **10,000 souls** ready.
2. Trade the soul with **Ludleth** for the [Moonlight Greatsword](db:boss-weapons/boss-moonlight-greatsword).
3. Give **Andre** your **Estus Shard**, and let him take the sword to **+3** with 7 **Titanite Scales**. New **Titanite Chunks** go into the Broadsword.
4. Set the next step, the shared trade, to **Later**. [White Dragon Breath](db:spells/spell-white-dragon-breath) comes from the same boss in the second playthrough.
5. **What this moves:** your sorcery count is one lower until then. The achievement for all sorceries comes at the castle of the second playthrough, not at the woods.

Done when: you own the **Moonlight Greatsword**.
:::

:::step{#moonlight-sorcerer-moon-max kind=prep priority=recommended est=4m after=41-castle-1-knights-ring before=42-castle-2 grants="More than a quarter more damage than at +3" ifSkipped="You carry a half-finished sword through the castle and lean on arrows"}
### Finish the moonlight sword
1. Count your **Titanite Scales**. The step to **+4** takes **8**. The castle's first half has enough if you opened its chests.
2. Let **Andre** do it, then use **Siegward's Titanite Slab** for **+5**.
3. Short of scales? The chest on the way to the next boss holds three more. After Archdragon Peak the Handmaid sells them for 20,000 each.
4. The next slabs go to the **staff** and the **Broadsword**. The Archives have several.

Done when: the sword is at **+5**, or you know how many scales are missing.
:::

:::step{#moonlight-sorcerer-count-kiln kind=info priority=required est=1m before=67-before-kiln-trades}
### Expect one sorcery fewer than the lists say
You took the sword for the garden king's soul, so two lines in this part read differently for you.

1. **Trades:** White Dragon Breath isn't yours yet. That is right.
2. **Sorceries:** your count is **32 of 34**, not 33. Open are Crystal Hail and White Dragon Breath.

Done when: you've read it.
:::

:::step{#moonlight-sorcerer-count-hail kind=info priority=required est=1m before=73-r2-road-trade}
### Don't expect the sorcery achievement yet
The next step calls its spell the last sorcery. For you one more is missing.

1. Do the trade and light the bonfire as it says.
2. The achievement doesn't come. Set that step to **Later** instead of ticking it.
3. It comes with [White Dragon Breath](db:spells/spell-white-dragon-breath), at the castle of this playthrough.

Done when: you've read it.
:::

:::step{#moonlight-sorcerer-breath-trade kind=unlock priority=required est=4m after=81-r2-castle-dark before=81-r2-castle-trade grants="White Dragon Breath, the sorcery you left out" missable="Do this before the kingdom's last door opens. Ludleth is gone afterwards."}
### Take the spell you left out
You own the Moonlight Greatsword already. So this soul becomes the spell.

1. Travel to **Firelink Shrine**. Trade the **Soul of Consumed Oceiros** with **Ludleth** for [White Dragon Breath](db:spells/spell-white-dragon-breath), **10,000 souls**.
2. If it was your last sorcery, the achievement for all of them comes now.
3. In the next step, leave out the line about the Moonlight Greatsword and do the other three trades.
4. Now tick the two steps you saved for later: the king's trade in Part 39, and the sorcery trade in the second playthrough's woods.

Done when: you own **White Dragon Breath**.
:::
