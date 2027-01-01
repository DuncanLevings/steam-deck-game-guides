---
id: deep-apostle
title: "Deep apostle"
summary: "Slow dark orbs that chase, swarms of insects that make enemies bleed, a scythe that steals life. Fire carries you until about level 43, and the dark miracles hit hard only from about level 74. Ten bosses resist dark, so the fire never leaves your belt. Planned from the numbers, not yet played."
sources:
  - { title: "Fextralife: Izali (45 Intelligence and 45 Faith; no game version named). Source of the even split only; the plan and brackets are ours and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Izali" }
  - { title: "Steam discussion, March 2019: players disagree on Lifehunt Scythe", url: "https://steamcommunity.com/app/374320/discussions/0/3454730619112456283" }
online: "Level 43 with Deep Soul and the Izalith Staff, full strength from level 74 with Caitha's Chime"
stages:
  - { id: early, title: "Fire first",        from: "level 8" }
  - { id: mid,   title: "First dark spells", from: "level 44" }
  - { id: late,  title: "Caitha's Chime",    from: "level 73" }
goals:
  - id: deep-apostle-fire-mace
    kind: item
    target: "A **fire** Mace"
    by: "05-vordt-boss"
    unlocks: "Your weapon for every boss that shrugs off dark"
    steps: [deep-apostle-mace]
  - id: deep-apostle-staff-ready
    kind: item
    target: "**Izalith Staff** at +3"
    by: "26-lake-2-boss"
    unlocks: "About a third more from every dark sorcery"
    steps: [deep-apostle-izalith]
  - id: deep-apostle-thirty
    kind: other
    target: "Intelligence 30 and Faith 30"
    by: "36-aldrich"
    unlocks: "Four fifths of what stats can give your dark tools, and [Dark Edge](db:spells/spell-dark-edge)"
  - id: deep-apostle-chime-ready
    kind: item
    target: "**Caitha's Chime** as high as your Twinkling Titanite allows"
    by: "47-peak-2-boss"
    unlocks: "Dark miracles at full strength"
    steps: [deep-apostle-chime]
  - id: deep-apostle-forty
    kind: other
    target: "Intelligence 40 and Faith 40"
    by: "68-kiln"
    unlocks: "[Great Soul Dregs](db:spells/spell-great-soul-dregs) without a ring"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "The **Hand Axe** you start with, then a **Mace** with the burial gift's Fire Gem", via: "step:deep-apostle-mace", fallback: "Chose another gift? The Settlement's demon leaves a Fire Gem in [Part 8](step:08-settlement-3-demon)" }
      - { stage: mid, item: "**Dark Mace** +6 and the Fire Mace +7", via: "step:deep-apostle-karla", fallback: "The same mace with its Deep infusion" }
      - { stage: late, item: "**Dark Mace** +10 first, then the **Fire Mace** +10", via: "step:41-castle-1-feeder", fallback: "Fire Mace at +7" }
  - slot: Staff
    tiers:
      - { stage: early, item: "**Heretic's Staff** (16 Intelligence, 8 Strength), at +0", via: "step:12-woods-staff", fallback: "Sorcerer's Staff from the Handmaid, 500 souls" }
      - { stage: mid, item: "**Izalith Staff** (12 Strength, 14 Intelligence, 10 Faith), +3", via: "step:26-lake-2-staff", fallback: "The same at +0. It still beats any normal staff here" }
      - { stage: late, item: "Izalith Staff +3. More Twinkling Titanite goes to the chime first", via: "step:deep-apostle-izalith", fallback: "The same" }
  - slot: Miracle tool
    tiers:
      - { stage: mid, item: "**Saint's Talisman** (16 Faith), at +0", via: "step:07-settlement-2-tunnel", fallback: "Talisman from the Handmaid, 500 souls" }
      - { stage: late, item: "**Caitha's Chime** (12 Intelligence, 12 Faith), up to +5", via: "step:42-castle-2-tearstone", fallback: "The same at +0. By our numbers even that is far ahead of the talisman" }
  - slot: Pyromancy Flame
    tiers:
      - { stage: early, item: "The flame you start with, +0 and then +3", via: "You start with it", fallback: "The same at +0" }
      - { stage: mid, item: "**Pyromancy Flame** at +3, for fire and later [Black Flame](db:spells/spell-black-flame)", via: "step:18-farron-1-shop", fallback: "The same at +0" }
      - { stage: late, item: "The same at +3. Beyond that it gains little", via: "You own it", fallback: "The same" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The clothes you start in, then the **Brigand Set** (14.9)", via: "step:11-road-brigand", fallback: "Your first clothes" }
      - { stage: mid, item: "**Sellsword Set** (18.7) with one mace on you, Brigand Set with both", via: "step:12-woods-coal", fallback: "Brigand Set" }
      - { stage: late, item: "The same two, or the even lighter **Maiden** or **Archdeacon** robes for the look", via: "You own them", fallback: "Anything under your limit" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Great Swamp Ring](db:rings/ring-great-swamp-ring) (you start with it), [Saint's Ring](db:rings/ring-saints-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Sage Ring](db:rings/ring-sage-ring), then [Deep Ring](db:rings/ring-deep-ring)", via: "step:08-settlement-3-saints-ring", fallback: "Any ring you find" }
      - { stage: mid, item: "Saint's Ring, Deep Ring, [Dark Clutch Ring](db:rings/ring-dark-clutch-ring), [Life Ring](db:rings/ring-life-ring)", via: "step:30-dungeon-1-chests", fallback: "Sage Ring in place of the clutch ring" }
      - { stage: late, item: "Dark Clutch Ring, Deep Ring, [Ring of the Sun's First Born](db:rings/ring-ring-of-the-suns-first-born) for miracles or [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring) for sorceries, and Sage Ring or Life Ring", via: "step:29-pontiff-altar", fallback: "Saint's Ring for one more slot" }
---

::::play{#deep-apostle-play}
- **The idea:** two halves. **Dark** for everything that takes it, **fire** for everything that doesn't. Your Intelligence and Faith feed both.
- **Start:** choose the class **Pyromancer** and the gift **Fire Gem**. It has 14 Intelligence and 14 Faith already, which saves this plan about four levels against a Cleric. You throw [Fireball](db:spells/spell-fireball) from the first minute, and you wear the [Great Swamp Ring](db:rings/ring-great-swamp-ring) already: about 12% more from every fire spell.
- **Honest warning:** nobody has played this plan. There is no dark spell before Part 16 (level 34), no dark miracle before Part 27 (level 47), and that one is weak in your hands until Part 42. If you want dark from early on, take the **Black-flame swordsman** in the Build tab.
- **Skill bar:** two maces in the right hand. Flame, staff and miracle tool in the left. There is no room for a shield, so rolling is your defence.
- **Load:** 8 Vitality for the whole game. Keep everything you wear and hold, rings included, under **33.6**. Two maces, staff and chime weigh 13.5.
- **Watch out for:** the dark miracles come from :spoiler[Karla] in the dungeon. **Never** give :spoiler[Irina] the Deep or Londor book, and never buy a dark miracle from her. That would ruin her story and gain you nothing.
::::

::::play{#deep-apostle-play-early stage=early}
- **Skill bar:** Fireball, then [Great Combustion](db:spells/spell-great-combustion) from Part 7: a burst right in front of your hand. From Part 16 [Deep Soul](db:spells/spell-deep-soul) with the Heretic's Staff.
- **In a fight:** one Fireball as it comes, another if there is time. Up close, wait for the miss, then one Great Combustion **or** two hits with the mace.
- **Deep Soul:** a slow orb that follows its target, for only **6 focus**. That is 19 casts from a full bar. Send it from behind a corner, then step back.
- **Positioning and defence:** roll past swings, never away. Let the orb work while you circle.
- **Flasks:** half of them blue from the start.
- **Fire:** :spoiler[Iudex Gundyr, the Crystal Sage and the Deacons] take it in full, :spoiler[Vordt, the Abyss Watchers] a little less, :spoiler[the Curse-rotted Greatwood] about double.
- **Deep Mace and Deep Soul:** :spoiler[the Stray Demon] on the bridge in Part 19. Fire does little there.
- **Fire Mace by hand:** :spoiler[Wolnir]. Dark loses seven tenths on him. Hit the bracelets.
- **Bosses:** no dark on :spoiler[the Deacons and the Watchers] either. For :spoiler[the Old Demon King] it is the other way round: fire is wasted, so send Deep Souls from the Izalith Staff and use the **Deep** Mace.
- **Watch out for:** you start with 11 Vigor. Put your first nine or so levels there.
::::

::::play{#deep-apostle-play-mid stage=mid}
- **Skill bar:** Deep Soul, [Dorhys' Gnawing](db:spells/spell-dorhys-gnawing), [Black Flame](db:spells/spell-black-flame) and Great Combustion. Four slots need Saint's Ring and Deep Ring.
- **In a fight:** Deep Souls from far away. **Black Flame** when something has just missed you: it hits hardest of all you own now and makes most enemies stagger. The insects are for enemies that bleed, two casts and then a pause.
- **Positioning and defence:** you still have only about 115 focus. That is four Black Flames, or many Deep Souls. The Dark Clutch Ring makes weapon hits hurt 10% more.
- **Dark, weak to it:** :spoiler[the Dancer]. Everything you have, Dark Mace included.
- **Dark, normal or nearly:** :spoiler[Pontiff Sulyvahn and Champion Gundyr]. A fifth less on :spoiler[Oceiros], and fire is no better there.
- **Fire:** :spoiler[Aldrich]. He is weak to it and shrugs off three quarters of dark. Set [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) in two slots and finish with the Fire Mace.
- **Bosses:** :spoiler[Yhorm] falls to the Storm Ruler by his throne, not to your spells.
- **Watch out for:** all your levels from 44 to 60 go into spells. An Ember for every boss.
::::

::::play{#deep-apostle-play-late stage=late}
- **Skill bar:** Deep Soul, Dorhys' Gnawing, Black Flame, then [Lifehunt Scythe](db:spells/spell-lifehunt-scythe). Later [Great Soul Dregs](db:spells/spell-great-soul-dregs), one very strong slow bolt, and [Great Deep Soul](db:spells/spell-great-deep-soul) in place of Deep Soul.
- **In a fight:** orbs first, insects while they fly, Black Flame when it stands before you. The **scythe** gives health back, so use it on slow enemies when you are hurt.
- **Positioning and defence:** three tools in the left hand is a lot. Before a boss, put away the one you won't need.
- **Dark, weak or normal:** :spoiler[the Nameless King and his dragon, Sister Friede and the Demon Prince]. A sixth less on :spoiler[the first two demons of the Dreg Heap and the Soul of Cinder].
- **Fire Mace and fire spells:** :spoiler[the Dragonslayer Armour, Lorian and Lothric]. They shrug off about seven tenths of dark. Great Combustion and Chaos Bed Vestiges in the slots. :spoiler[The Gravetender's great wolf] is weak to fire too.
- **Bosses that resist nearly everything:** :spoiler[Midir and Gael]. This is the worst plan of all for the first: nine tenths of dark are lost. Turn the Dark Mace to **lightning** for these two, as the [step](step:deep-apostle-lightning) says, hit the head, and take most flasks as Estus. Expect many tries.
- **Unknown:** we have no dark numbers for :spoiler[Halflight]. In the first playthrough your mace is still lightning there, and lightning works. Later, start with dark and switch to fire if it does little.
- :spoiler[The Ancient Wyvern] dies to the falling attack in its step, not to damage.
- **Later playthroughs:** now you have every spell from the first minute. :spoiler[Vordt] is weak to dark. :spoiler[The Greatwood] burns, and :spoiler[the Crystal Sage and Yhorm] take dark in full. Fire for :spoiler[Iudex Gundyr, the Deacons and the Watchers], Fire Mace for :spoiler[Wolnir], dark for :spoiler[the Old Demon King]. The rest stays as above. The coals are gone, so the Dark Mace must be dark again before you leave. Skip :spoiler[Midir] there, the shared route calls him optional.
- **Watch out for:** [Dark Blade](db:spells/spell-dark-blade) and [Deep Protection](db:spells/spell-deep-protection). The first doesn't work on your maces, the second does little. Buy them for the collection.
::::

::::bracket{#deep-apostle-b-08-21 stage=early levels="8–21" after=05-vordt}
- **Attributes:** Vigor **20**, Attunement **14** for a second slot, Intelligence and Faith **15** each.
- **Spells:** Fireball, then Great Combustion beside it in Part 7.
- **Gear check:** Fire Mace at +1.
::::

::::bracket{#deep-apostle-b-22-43 stage=early levels="22–43" after=26-lake-2}
- **Attributes:** by level 27 Vigor **22**, Endurance **12**, Intelligence and Faith **16**. By 38 Vigor **25**, Endurance **14**, Intelligence **18**, Faith **20**. By 43 Intelligence **20**, Faith **23**.
- **Spells:** Deep Soul at level 34. [Black Serpent](db:spells/spell-black-serpent) from Part 23, a dark wave along the floor.
- **Gear check:** Fire Mace at +5, a Deep Mace at +3, flame at +3, Izalith Staff.
::::

::::bracket{#deep-apostle-b-44-60 stage=mid levels="44–60" after=34-anor-londo-1}
- **Attributes:** Faith **25** at level 47 for Dorhys' Gnawing. Then Intelligence and Faith **30** each.
- **Spells:** Black Flame, 10,000 souls. [Dark Edge](db:spells/spell-dark-edge) (8,000) at 30 Intelligence, if you like a heavy close swing. Bought this early, the two together keep you about one level lower until Part 50, where the plan pays for them anyway.
- **Gear check:** Dark Mace at +6 and Fire Mace at +6 or +7, Izalith Staff at +3, [Dark Clutch Ring](db:rings/ring-dark-clutch-ring).
::::

::::bracket{#deep-apostle-b-61-72 stage=mid levels="61–72" after=41-castle-1}
- **Attributes:** Vigor **30**, Attunement **18** for a third slot, Endurance **17**.
- **Spells:** Lifehunt Scythe.
- **Gear check:** Dark Mace at +10 with Siegward's slab, Fire Mace at +8, and all Twinkling Titanite saved for the chime.
::::

::::bracket{#deep-apostle-b-73-87 stage=late levels="73–87" after=47-peak-2}
- **Attributes:** Vigor **35**, Intelligence and Faith **35** each.
- **Spells:** the same, now through Caitha's Chime.
- **Gear check:** Caitha's Chime at +4 or +5, both maces at +10, [Scholar Ring](db:rings/ring-scholar-ring) in the bag.
::::

::::bracket{#deep-apostle-b-88-107 stage=late levels="88–107" after=68-kiln}
- **Attributes:** Attunement **24** for a fourth slot. Then Intelligence and Faith **40** each, Vigor **39**.
- **Spells:** Great Soul Dregs. With the Scholar Ring you can cast it as soon as you find it. Great Deep Soul from the dregs at the end.
- **Gear check:** a Lightning Gem and a Dark Gem set aside until Part 60, and the mace **dark** again after Part 62. 15 flasks, six of them blue.
::::

::::bracket{#deep-apostle-b-108-118 stage=late levels="108–118" after=77-r2-catacombs}
- **Attributes:** Attunement **30** for a fifth slot, Vigor **42**, Endurance **19**.
- **Spells:** Lifehunt Scythe and Chaos Bed Vestiges can stay set now.
- **Gear check:** the Dark Mace is dark again, not lightning.
::::

::::bracket{#deep-apostle-b-119-137 stage=late levels="119–137" after=90-r2-kiln}
- **Attributes:** Vigor **50**, Endurance **30**.
- **Gear check:** [Life Ring+2](db:rings/ring-life-ring-plus-2), [Sage Ring+1](db:rings/ring-sage-ring-plus-1).
::::

::::bracket{#deep-apostle-b-138-152 stage=late levels="138–152" after=100-r3-kiln}
- **Attributes:** Intelligence and Faith **45** each, Endurance **35**. After that, nothing is missing.
- **Gear check:** the same gear with the best version of each ring.
::::

::::loot{#deep-apostle-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards. All go into the mace.
- **Equip if found:** nothing here beats your starting gear. Keep the Great Swamp Ring on.
- **Swap when:** you own the [Mace](step:deep-apostle-mace). The Hand Axe goes into the box.
- **Keep:** the **Fire Gem** from your burial gift until you have that Mace. Don't put it on the Hand Axe.
::::

::::loot{#deep-apostle-loot-2 from=06-settlement-1 to=10-shrine-1}
- **Look for:** 3,000 souls for [Great Combustion](step:07-settlement-2-pyromancies).
- **Equip if found:** [Saint's Ring](step:08-settlement-3-saints-ring), one more slot. [Chloranthy Ring](step:08-settlement-3-chloranthy).
- **Swap when:** you have 14 Attunement. Great Combustion joins Fireball.
- **Keep:** the [Saint's Talisman](step:07-settlement-2-tunnel) for Part 27.
::::

::::loot{#deep-apostle-loot-3 from=11-road to=16-deacons}
- **Look for:** the two dark books. The first is in the [Cathedral's mimic](step:15-cathedral-2-mimic).
- **Equip if found:** the [Brigand Set](step:11-road-brigand), [Heretic's Staff](step:12-woods-staff), [Sellsword Set](step:12-woods-coal) while you carry one mace, [Sage Ring](step:13-sage-ring), [Deep Ring](step:15-cathedral-2-deepring), and [Deep Soul](step:16-deacons-trade).
- **Swap when:** you have Deep Soul. It takes Fireball's place on the road.
- **Extra copy:** the crab's [Great Swamp Ring](step:12-woods-crab) is the one you wear already. Take it anyway, the step counts it.
- **Keep:** the **Deep Braille Divine Tome**, for :spoiler[Karla] only, and the [Deep Gem](step:14-cathedral-1-lift).
::::

::::loot{#deep-apostle-loot-4 from=17-shrine-tower to=21-before-catacombs}
- **Look for:** the **Sage's Coal** in the [swamp](step:18-farron-1-coal), and shards for mace and flame.
- **Equip if found:** [Life Ring](step:18-farron-1-shop).
- **Swap when:** an enemy resists fire. Then use the [Deep Mace](step:deep-apostle-deep-mace).
- **Keep:** the **Londor Braille Divine Tome** from :spoiler[Yuria]. Also every Twinkling Titanite.
::::

::::loot{#deep-apostle-loot-5 from=22-catacombs to=29-pontiff}
- **Look for:** Twinkling Titanite from every lizard. Seven take the staff to +3.
- **Equip if found:** [Izalith Staff](step:26-lake-2-staff), [Dorhys' Gnawing](step:27-irithyll-1-railing), [Ring of the Sun's First Born](step:29-pontiff-altar) for miracles.
- **Swap when:** you hold the staff. By our numbers it adds about a third over the Heretic's.
- **Keep:** the [Dark Gem](step:22-catacombs-ashes) and [Chaos Bed Vestiges](step:26-lake-2-trade).
::::

::::loot{#deep-apostle-loot-6 from=30-dungeon-1 to=36-aldrich}
- **Look for:** the **Profaned Coal** and the teacher of dark spells, both in the [dungeon](step:31-dungeon-2-karla).
- **Equip if found:** [Dark Clutch Ring](step:30-dungeon-1-chests), 15% more dark. [Bellowing Dragoncrest Ring](step:30-dungeon-1-bellowing) for sorceries.
- **Swap when:** Andre has the coal. Deep becomes [dark](step:deep-apostle-karla).
- **Keep:** the second Deep Gem from the Water Reserve as a spare.
::::

::::loot{#deep-apostle-loot-7 from=37-dancer to=42-castle-2}
- **Look for:** Twinkling Titanite. The castle alone has eight.
- **Equip if found:** [Lifehunt Scythe](step:36-aldrich-trade) is yours already. The real prize is [Caitha's Chime](step:42-castle-2-tearstone).
- **Swap when:** you have the chime. The talisman goes into the box for good.
- **Keep:** the Dark Gem from the [garden](step:39-garden-pool). You need it in Part 62.
::::

::::loot{#deep-apostle-loot-8 from=43-archives-1 to=50-spells-1}
- **Look for:** slabs. The second goes to the Fire Mace, the third to the chime.
- **Equip if found:** [Scholar Ring](step:43-archives-1-scholar) when a spell is five points away.
- **Swap when:** you fight :spoiler[Lorian and Lothric]: fire spells and Fire Mace, clutch ring off.
- **Keep:** the [Lightning Gem](step:46-peak-1-climb) from the peak. It is for the two bosses at the end.
::::

::::loot{#deep-apostle-loot-9 from=51-ariandel-1 to=62-gael}
- **Look for:** the slow, heavy bolt in the [house by the fountain](step:55-dreg-1-dregs).
- **Equip if found:** [Great Soul Dregs](step:55-dreg-1-dregs), [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** you face :spoiler[Midir and Gael]: the mace turns to lightning.
- **Keep:** one Dark Gem to turn it back.
::::

::::loot{#deep-apostle-loot-10 from=63-farm-knights to=69-before-ng}
- **Look for:** ten Human Dregs. They buy [Great Deep Soul](step:66-farm-ghrus-dregs-offer).
- **Equip if found:** [Darkmoon Ring](step:64-farm-silver-offer), two more slots.
- **Swap when:** you own Great Deep Soul: 9 focus instead of 6, about a third stronger.
- **Keep:** both maces as they are. The coals are gone after this.
::::

::::loot{#deep-apostle-loot-11 from=70-r2-start to=82-r2-archives}
- **Look for:** the +1 and +2 rings on the way.
- **Equip if found:** [Life Ring+2](step:81-r2-castle-life), [Sage Ring+1](step:82-r2-archives-sage).
- **Swap when:** you find the better version of a ring you wear.
- **Keep:** the rest as it is.
::::

::::loot{#deep-apostle-loot-12 from=83-r2-ariandel to=100-r3-kiln}
- **Look for:** nothing new for this plan. Only collection items are left.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life), [Sage Ring+2](step:96-r3-castle-sage).
- **Swap when:** you find them.
- **Keep:** the Fire Mace to the end.
::::

::::note{#deep-apostle-note-class for=01-cemetery-character}
Take the **Pyromancer** and the **Fire Gem**.
::::

::::note{#deep-apostle-note-gundyr for=01-cemetery-boss}
[Fireball](db:spells/spell-fireball) lands in full. Use your focus here, all of it, and the Hand Axe only when it is gone.

:::plan
Save two or three Fireballs for the black mass. Throw them from a distance.
:::
::::

::::note{#deep-apostle-note-fire-gem for=02-firelink-smith}
Don't put the **Fire Gem** on your Hand Axe. It is for the Mace you buy in Part 4.
::::

::::note{#deep-apostle-note-vordt for=05-vordt-boss}
**Fire Mace** and [Fireball](db:spells/spell-fireball). The mace's blunt hit and the fire both do better than a blade would.

:::plan
Throw while he breathes ice, from behind him.
:::
::::

::::note{#deep-apostle-note-combustion for=07-settlement-2-pyromancies}
Buy [Great Combustion](db:spells/spell-great-combustion) first, 3,000 souls. It becomes your hardest hit for many parts.
::::

::::note{#deep-apostle-note-settlement-demon for=08-settlement-3-demon}
Everything you have is fire, and fire does next to nothing here. Let Siegward do the damage and look after your own health.
::::

::::note{#deep-apostle-note-greatwood for=09-greatwood-boss}
Your best fight for a long time: fire does about double. Great Combustion up close, [Fireball](db:spells/spell-fireball) at the high sores.
::::

::::note{#deep-apostle-note-sage for=13-sage-boss}
Fire lands in full. [Great Combustion](db:spells/spell-great-combustion) or the **Fire Mace** once you reach it.

:::plan
A Fireball at the purple light saves you a run when the copies come.
:::
::::

::::note{#deep-apostle-note-deep-gem for=14-cathedral-1-lift}
Keep the **Deep Gem**. It goes on your second Mace in Part 18.
::::

::::note{#deep-apostle-note-deacons for=16-deacons-boss}
Fire only: Great Combustion and the **Fire Mace**.

:::plan
Save the focus for the carriers of the red glow and for the leader.
:::
::::

::::note{#deep-apostle-note-deep-soul for=16-deacons-trade}
[Deep Soul](db:spells/spell-deep-soul) is your first dark spell. Set it in Fireball's place and hold the **Heretic's Staff**.
::::

::::note{#deep-apostle-note-stray-demon for=19-farron-2-demon}
**Deep Mace** and [Deep Soul](db:spells/spell-deep-soul). Fire does little, dark is one of the two things that work.

:::plan
Send orbs from the stairs and step down out of sight when it spits.
:::
::::

::::note{#deep-apostle-note-watchers for=20-watchers-boss}
Back to fire: **Fire Mace** and Great Combustion. Dark loses a third here.

:::plan
Burst when his long slide has ended, then roll away. Their backs are open while they fight each other.
:::
::::

::::note{#deep-apostle-note-dark-gem for=22-catacombs-ashes}
Keep this **Dark Gem** for your second Mace in Part 31.
::::

::::note{#deep-apostle-note-wolnir for=23-wolnir-boss}
**Fire Mace** by hand. Dark loses seven tenths, fire three. Blunt hits do best on him.
::::

::::note{#deep-apostle-note-bridge-beast for=24-irithyll-gate-beast}
Fire works well: Great Combustion and the **Fire Mace**.
::::

::::note{#deep-apostle-note-hall-demon for=25-lake-1-demon}
No fire here. **Deep Mace** and [Deep Soul](db:spells/spell-deep-soul).

:::plan
Send orbs from the doorway and step out of sight.
:::
::::

::::note{#deep-apostle-note-large-shards for=25-lake-1-shards}
**Large Titanite Shards:** the Fire Mace first, to +6. The next twelve are for the Deep Mace.
::::

::::note{#deep-apostle-note-demon-king for=26-lake-2-boss}
Fire is wasted, dark lands in full. [Deep Soul](db:spells/spell-deep-soul) with the **Izalith Staff**, Deep Mace in hand.

:::plan
Send orbs while he spits lava. They follow him, so you can keep walking.
:::
::::

::::note{#deep-apostle-note-vestiges for=26-lake-2-trade}
[Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) is for the Lord in Part 36, who is weak to fire. It fills two slots and needs 20 Intelligence.
::::

::::note{#deep-apostle-note-pontiff for=29-pontiff-boss}
Fire and dark both land nearly in full. [Deep Soul](db:spells/spell-deep-soul) from far, Great Combustion or the **Fire Mace** up close.

:::plan
Send orbs while your helper has him. Burst the copy while it forms.
:::
::::

::::note{#deep-apostle-note-giant for=30-dungeon-1-giant}
You need no bow: [Deep Soul](db:spells/spell-deep-soul) does the job.
Put a **Titanite Chunk** or two into the Fire Mace.

:::plan
Send orbs from the doorway, then step back inside.
:::
::::

::::note{#deep-apostle-note-slab for=31-dungeon-2-siegward}
Save the **Titanite Slab** for the Dark Mace, which you make next.
::::

::::note{#deep-apostle-note-yhorm for=33-yhorm-boss}
Don't cast here. Fire does nothing to him at all, and the sword by his throne does the work.
::::

::::note{#deep-apostle-note-beasts for=34-anor-londo-1-beasts}
Fire again, as on the bridge. The **Deep Gem** down here is a spare.
::::

::::note{#deep-apostle-note-aldrich for=36-aldrich-boss}
Put all dark away: he shrugs off three quarters of it. Set [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) and Great Combustion, and take the **Fire Mace**.

:::plan
Throw Vestiges when he rises far away. Up close, burst the upper body.
:::
::::

::::note{#deep-apostle-note-dancer for=37-dancer-boss}
Your turn: she is weak to dark. [Black Flame](db:spells/spell-black-flame), [Deep Soul](db:spells/spell-deep-soul) and the **Dark Mace**, with the [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) if you dare.

:::plan
Orbs while she is far away. Black Flame when a combo has just missed you.
:::
::::

::::note{#deep-apostle-note-second-dark-gem for=39-garden-pool}
Don't spend this **Dark Gem**. You need it in Part 62 to turn your mace dark again.
::::

::::note{#deep-apostle-note-garden for=39-garden-boss}
Dark and fire both lose a fifth. Stay with dark: the **Dark Mace** hits harder than the fire one.

:::plan
Send orbs when he charges off. Black Flame while he turns round.
:::
::::

::::note{#deep-apostle-note-champion for=40-untended-boss}
Dark lands nearly in full: **Dark Mace** and [Black Flame](db:spells/spell-black-flame).

:::plan
Send orbs only while a helper has him. Alone, burst as he lands from his leap.
:::
::::

::::note{#deep-apostle-note-twinkling for=41-castle-1-under}
Save every **Twinkling Titanite** in this castle. The next part has the miracle tool they are for.
::::

::::note{#deep-apostle-note-armour for=42-castle-2-boss}
Fire, not dark: dark loses two thirds. Great Combustion, [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) and the **Fire Mace**.

:::plan
Throw Vestiges when your helper has its attention. Up close, burst after the lightning slam.
:::
::::

::::note{#deep-apostle-note-second-slab for=43-archives-1-lever2}
This **Titanite Slab** is for the Fire Mace, which you need for the last Lord.
::::

::::note{#deep-apostle-note-third-slab for=44-archives-2-winged}
This **Titanite Slab** is for Caitha's Chime.
::::

::::note{#deep-apostle-note-princes for=45-princes-boss}
Fire for both: they shrug off seven tenths of dark. Great Combustion, [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) and the **Fire Mace**, Dark Clutch Ring off.

:::plan
Burst from behind in the second half. It has to reach the younger one.
:::
::::

::::note{#deep-apostle-note-lightning-gem for=46-peak-1-climb}
Keep the **Lightning Gem**. Your Dark Mace turns to lightning for two late bosses.
::::

::::note{#deep-apostle-note-nameless for=47-peak-2-boss}
Dark for both halves. It lands in full at first and a little better in the second. Leave fire at home.

:::plan
Send orbs while he is out of reach. On foot, one Black Flame after his long jump attack.
:::
::::

::::note{#deep-apostle-note-infusions for=49-infusions-all}
**Fire**, **Deep** and **Dark** are done already with your maces. Put the other twelve on the dagger. Keep one spare **Lightning** and one spare **Dark Gem**.
::::

::::note{#deep-apostle-note-karla for=50-spells-1-karla}
Black Flame is yours already. Buy [Dark Edge](db:spells/spell-dark-edge) next if you like a heavy close swing. The rest is for the collection.
::::

::::note{#deep-apostle-note-no-bundles for=51-ariandel-1-ready}
Skip the pine bundles. Your **Fire Mace** can't take them and does the same job, and so does Great Combustion.
::::

::::note{#deep-apostle-note-library for=52-ariandel-2-library}
Fight this one with a mace. He can silence your spells when you raise the flame or the chime.
::::

::::note{#deep-apostle-note-gravetender for=53-gravetender-boss}
Dark lands nearly in full. For :spoiler[the great wolf], change to fire: Great Combustion and the **Fire Mace**.

:::plan
Send orbs round the pillar. Burst its side after the last dash.
:::
::::

::::note{#deep-apostle-note-friede for=54-friede-boss}
Dark in all three parts, best on the giant in the second. Fire is the weaker choice.

:::plan
In the second part stand behind him with [Black Flame](db:spells/spell-black-flame). The insects make him bleed quickly.
:::
::::

::::note{#deep-apostle-note-soul-dregs for=55-dreg-1-dregs}
[Great Soul Dregs](db:spells/spell-great-soul-dregs) needs 40 Intelligence. The [Scholar Ring](db:rings/ring-scholar-ring) gives you the last five points.
::::

::::note{#deep-apostle-note-demon-prince for=57-demon-prince-boss}
Dark only, no fire at all. The first two take about a sixth less, the last one takes it in full.

:::plan
Great Soul Dregs when one is tired. Send orbs while they are far apart.
:::
::::

::::note{#deep-apostle-note-midir-bridge for=60-midir-bridge}
He shrugs off nine tenths of dark. Take the **Fire Mace**. Your other mace turns to lightning before the real fight.
::::

::::note{#deep-apostle-note-midir for=60-midir-boss}
This plan's worst fight. **Lightning Mace** in hand, no spells, all but three flasks as Estus. Expect many tries.

:::plan
Hit only the head.
:::
::::

::::note{#deep-apostle-note-halflight for=61-halflight-boss}
Your mace is still **lightning**, and that is the right one here. Nobody has numbers for dark on this boss, so try an orb and see.
::::

::::note{#deep-apostle-note-gael for=62-gael-boss}
**Lightning Mace** again. Dark is what he resists most. Afterwards the mace turns dark again.
::::

::::note{#deep-apostle-note-deep-soul-2 for=66-farm-ghrus-dregs-offer}
Set [Great Deep Soul](db:spells/spell-great-deep-soul) in place of Deep Soul. It is about a third stronger, for 9 focus and not 6.
::::

::::note{#deep-apostle-note-cinder for=68-kiln-boss}
Dark, not fire. **Dark Mace**, [Black Flame](db:spells/spell-black-flame) and Great Soul Dregs.

:::plan
Send the slow bolt while he turns to your ally.
:::
::::

::::note{#deep-apostle-note-dark-mace for=69-before-ng-check}
Check that one Mace is **dark** and the other **fire**. The coals are gone after this.
::::

::::note{#deep-apostle-note-r2-start for=70-r2-start-boss}
Fire, not dark: **Fire Mace** and Great Combustion. He shrugs off four tenths of dark.
::::

::::note{#deep-apostle-note-r2-gate for=71-r2-high-wall-boss}
He is weak to dark, and now you have it. **Dark Mace**, [Black Flame](db:spells/spell-black-flame), orbs.

:::plan
Send Great Soul Dregs at the end of his third charge.
:::
::::

::::note{#deep-apostle-note-r2-village for=72-r2-settlement-boss}
Fire. Great Combustion, [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) and the **Fire Mace**.
::::

::::note{#deep-apostle-note-r2-hall for=73-r2-road-boss}
Dark lands in full: **Dark Mace** and [Black Flame](db:spells/spell-black-flame).
::::

::::note{#deep-apostle-note-r2-crowd for=74-r2-cathedral-boss}
Fire, not dark. Great Combustion and the **Fire Mace**.
::::

::::note{#deep-apostle-note-r2-tower for=75-r2-farron-demon}
**Dark Mace** and dark spells. Fire does little.
::::

::::note{#deep-apostle-note-r2-keep for=75-r2-farron-boss}
**Fire Mace** and Great Combustion. Dark loses a third.
::::

::::note{#deep-apostle-note-r2-fire-demon for=77-r2-catacombs-demon}
**Dark Mace** and orbs. Fire does next to nothing.
::::

::::note{#deep-apostle-note-r2-old-king for=77-r2-catacombs-king}
Dark only. Send Great Soul Dregs after his big burst.
::::

::::note{#deep-apostle-note-r2-goblet for=77-r2-catacombs-boss}
**Fire Mace** by hand. Dark loses seven tenths.
::::

::::note{#deep-apostle-note-r2-bridge for=78-r2-irithyll-bridge}
**Fire Mace** and fire spells.
::::

::::note{#deep-apostle-note-r2-city for=78-r2-irithyll-boss}
Dark now, with the **Dark Mace** and the chime. It lands nearly in full.

:::plan
Great Soul Dregs while he kneels.
:::
::::

::::note{#deep-apostle-note-r2-lord for=80-r2-anor-londo-boss}
Fire only: [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges), Great Combustion, **Fire Mace**.
::::

::::note{#deep-apostle-note-r2-dancer for=81-r2-castle-dancer}
She is weak to dark. Bring all of it.
::::

::::note{#deep-apostle-note-r2-garden for=81-r2-castle-king}
Dark. It loses a fifth, and fire does no better.
::::

::::note{#deep-apostle-note-r2-champion for=81-r2-castle-champion}
**Dark Mace** and [Black Flame](db:spells/spell-black-flame).
::::

::::note{#deep-apostle-note-r2-armour for=81-r2-castle-armour}
Fire, not dark: **Fire Mace**, Great Combustion, [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges).
::::

::::note{#deep-apostle-note-r2-princes for=82-r2-archives-boss}
Fire for both brothers. Dark does little.
::::

::::note{#deep-apostle-note-r2-storm for=82-r2-archives-storm}
Dark for the mount and for the king.
::::

::::note{#deep-apostle-note-r2-sister for=83-r2-ariandel-boss}
Dark in all three parts. [Dorhys' Gnawing](db:spells/spell-dorhys-gnawing) makes them bleed.
::::

::::note{#deep-apostle-note-r2-demons for=84-r2-dreg-boss}
Dark only.
::::

::::note{#deep-apostle-note-r2-dragon for=85-r2-ringed-dragon}
Skip this one. No coal is left to turn a mace to lightning, and dark does almost nothing. Set on it? **Fire Mace**, on the head only.
::::

::::note{#deep-apostle-note-r2-knight for=85-r2-ringed-knight}
**Fire Mace** and fire spells. Dark is what he resists most.
::::

::::note{#deep-apostle-note-r2-cinder for=90-r2-kiln-boss}
Dark, not fire.
::::

::::note{#deep-apostle-note-r3-start for=91-r3-start-gundyr}
**Fire Mace** and fire spells. Great Combustion suits the black mass too.
::::

::::note{#deep-apostle-note-r3-gate for=91-r3-start-vordt}
**Dark Mace** and dark spells. He is weak to them.
::::

::::note{#deep-apostle-note-r3-tree for=92-r3-settlement-tree}
**Fire Mace** and fire spells.
::::

::::note{#deep-apostle-note-r3-hall for=92-r3-settlement-sage}
**Dark Mace** and dark spells.
::::

::::note{#deep-apostle-note-r3-crowd for=93-r3-cathedral-deacons}
**Fire Mace** and fire spells.
::::

::::note{#deep-apostle-note-r3-keep for=93-r3-cathedral-watchers}
**Fire Mace** and fire spells.
::::

::::note{#deep-apostle-note-r3-goblet for=94-r3-lake-wolnir}
**Fire Mace** by hand.
::::

::::note{#deep-apostle-note-r3-old-king for=94-r3-lake-king}
**Dark Mace** and dark spells. No fire.
::::

::::note{#deep-apostle-note-r3-city for=95-r3-irithyll-pontiff}
**Dark Mace** and dark spells.
::::

::::note{#deep-apostle-note-r3-lord for=95-r3-irithyll-aldrich}
**Fire Mace** and fire spells. He is weak to them.
::::

::::note{#deep-apostle-note-r3-dancer for=96-r3-castle-dancer}
**Dark Mace** and dark spells. She is weak to them.
::::

::::note{#deep-apostle-note-r3-garden for=96-r3-castle-oceiros}
**Dark Mace** and dark spells.
::::

::::note{#deep-apostle-note-r3-champion for=96-r3-castle-champion}
**Dark Mace** and dark spells.
::::

::::note{#deep-apostle-note-r3-armour for=96-r3-castle-armour}
**Fire Mace** and fire spells.
::::

::::note{#deep-apostle-note-r3-princes for=97-r3-peak-princes}
**Fire Mace** and fire spells. Both brothers shrug off dark.
::::

::::note{#deep-apostle-note-r3-storm for=97-r3-peak-king}
**Dark Mace** and dark spells. For both halves.
::::

::::note{#deep-apostle-note-r3-cinder for=100-r3-kiln-boss}
**Dark Mace** and dark spells. He resists fire most.
::::

:::step{#deep-apostle-mace kind=prep priority=required est=4m at="Greirat and Andre" after=04-high-wall-2-andre before=04-high-wall-2-ring grants="Your weapon for the whole game"}
### Buy a Mace and set it on fire
**Greirat** is at the shrine now.

1. Buy a **Mace** from him for **600 souls**. You can hold it at once: it needs 12 Strength and 7 Dexterity.
2. Ask **Andre** to infuse it with your burial gift, the **Fire Gem**. That needs no coal.
3. Put your shards into it.

No Fire Gem? Use the plain Mace. The demon in the Settlement leaves a gem in Part 8.

Done when: the Mace is in your right hand, with fire if you have the gem.
:::

:::step{#deep-apostle-deep-mace kind=prep priority=recommended est=4m at="Greirat and Andre" after=18-farron-1-shop grants="Dark damage in your hand, whatever your stats" ifSkipped="You have only fire for a boss that shrugs it off, and you need this mace in Part 31"}
### Make a second Mace deep
**Andre** has just received the **Sage's Coal**.

1. Buy a second **Mace** from **Greirat** for **600 souls**. Is he away? Do this on your next visit.
2. Infuse it with the **Deep Gem** from the [Cathedral](step:14-cathedral-1-lift). It counts for the fifteen infusions.
3. Put your spare shards into it. +3 takes 12, and the Handmaid sells them for 800 each. Buy them over the next parts, not all at once: that is a whole level. You want +3 for Part 26.

Done when: you own a fire Mace and a deep Mace.
:::

:::step{#deep-apostle-izalith kind=prep priority=recommended est=5m at="Travel to Firelink from the lake" after=26-lake-2-ballista before=26-lake-2-boss grants="About a third more damage from Deep Soul" ifSkipped="You fight the lake's boss with weaker orbs"}
### Strengthen the new staff
The boss ahead barely feels fire. Dark hurts it in full.

1. Rest at **Demon Ruins** and travel to **Firelink**. Take the **Izalith Staff** to **+3** with **7 Twinkling Titanite**. Fewer? Go as far as they last.
2. Set [Deep Soul](db:spells/spell-deep-soul) and [Black Serpent](db:spells/spell-black-serpent). Fire spells stay behind.
3. Put the **Deep Mace** in your right hand.
4. Make half of your flasks blue.

Done when: the staff is stronger and no fire spell is set.
:::

:::step{#deep-apostle-karla kind=prep priority=required est=5m at="Firelink Shrine, below Andre's hall" after=31-dungeon-2-tomes grants="Black Flame and a Dark Mace"}
### Buy Black Flame and turn the mace dark
The shared step says to buy nothing unless you use it. You use this.

1. Buy [Black Flame](db:spells/spell-black-flame) from :spoiler[Karla], **10,000 souls**. Skip [Gnaw](db:spells/spell-gnaw) for now: Dorhys' Gnawing is the stronger one, and you have it.
2. Take the Deep Mace up with your large shards. +6 takes 12, if the Fire Mace has had its own 12.
3. **Andre** has the **Profaned Coal** now. Infuse the Deep Mace with the **Dark Gem** from the [Catacombs](step:22-catacombs-ashes). Both infusions count for the fifteen.
4. Set Black Flame beside Deep Soul, Dorhys' Gnawing and Great Combustion.

Short of souls? The mace comes first, the spell on your next visit.

Done when: the mace is dark and you own Black Flame, or know what it still costs.
:::

:::step{#deep-apostle-chime kind=prep priority=required est=4m at="Andre" after=42-castle-2-tearstone before=42-castle-2-ready grants="Dark miracles at full strength"}
### Strengthen Caitha's Chime
1. Use the **Coiled Sword Fragment**, then travel to **Firelink**. Put all your **Twinkling Titanite** into **Caitha's Chime**. +4 takes 15. With every lizard so far you have about that many.
2. The slab for +5 comes later. The first one belongs to a mace.
3. Use the chime for [Dorhys' Gnawing](db:spells/spell-dorhys-gnawing) and [Lifehunt Scythe](db:spells/spell-lifehunt-scythe). The staff stays for Deep Soul.
4. For the boss ahead set **fire** spells and take the Fire Mace. Dark barely hurts it.

Done when: the chime is as high as your stones allow.
:::

:::step{#deep-apostle-lightning kind=prep priority=recommended est=4m at="Andre" after=60-midir-statue before=60-midir-ready grants="Nearly twice your dark damage on the next boss" ifSkipped="The next boss takes only about a tenth of your dark damage. The Fire Mace is your second choice"}
### Turn the Dark Mace to lightning
The dragon below shrugs off nine tenths of dark. Lightning suffers least of your elements.

1. Use the **Coiled Sword Fragment**, then travel to **Firelink**. Infuse the **Dark Mace** with a **Lightning Gem**. You found spare ones on the [peak](step:46-peak-1-climb) and in the [graves](step:59-ringed-2-mimic).
2. Keep a **Dark Gem** in the bag. You change back after the last fight of this expansion.
3. Take all flasks but three as Estus.

Done when: the mace is lightning and a Dark Gem is in your bag.
:::

:::step{#deep-apostle-dark-again kind=prep priority=required est=3m at="Andre" after=62-gael-trade grants="Your Dark Mace for the next playthroughs"}
### Turn the mace dark again
1. Infuse the lightning Mace with your spare **Dark Gem**. One lies in the garden, one in the crow village and one by the Ringed City's swamp.
2. Do it now. The coals are gone in the next playthrough, and then nothing can change it back.

Never turned it to lightning? Tick this step.

Done when: the mace is dark.
:::
