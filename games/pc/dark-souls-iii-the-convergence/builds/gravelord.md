---
id: gravelord
title: "Gravelord"
summary: "A death knight with a heavy maul, later a cursed curved sword, and a skeleton at your side. A very strong start. Several bosses shrug off its magic, so you carry a lightning sword for them. The weapon that gives the build its name comes only after about 31 hours. How well summons hold up later is unknown. Planned from the game's numbers, not yet played."
sources:
  - { title: "The Convergence wiki: classes and schools. Stats, stages and weapon changes are ours", url: "https://the-convergence-mod.wikidot.com" }
online: "Level 23 with the maul you start with. Full plan at level 92"
stages:
  - { id: early, title: "Maul and bones", from: "level 23" }
  - { id: sword, title: "The cursed sword", from: "goal:gravelord-goal-sword" }
  - { id: bones, title: "Lord of graves", from: "level 58" }
  - { id: late, title: "Later playthroughs", from: "level 106" }
goals:
  - id: gravelord-goal-friend
    kind: item
    target: "[Call Skeleton](db:spells/spell-call-skeleton)"
    by: "09-shrine-1"
    unlocks: "A companion that draws attacks away from you"
    steps: []
  - id: gravelord-goal-claymore
    kind: item
    target: "The **Claymore** as a **Lightning** weapon, with 16 Strength and 13 Dexterity"
    by: "24-shrine-2"
    unlocks: "An answer to every boss that shrugs off magic"
    steps: []
  - id: gravelord-goal-sword
    kind: item
    target: "The **Gravelord Sword**, with 18 Dexterity"
    by: "26-lake-1"
    unlocks: "A quicker weapon than the maul, and it poisons"
    steps: []
  - id: gravelord-goal-dance
    kind: item
    target: "[Gravelord Dance](db:spells/spell-gravelord-dance) and Faith 35"
    by: "51-shrine-4"
    unlocks: "One of the strongest attacks on your teacher's list"
    steps: []
  - id: gravelord-goal-finish
    kind: other
    target: "The Gravelord Sword at **+10**"
    by: "67-statues-2"
    unlocks: "About a quarter more attack than at +5"
    steps: []
gear:
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "**Maul of the Dead** (18 Strength, 15 Faith), +3", via: "You start with it", fallback: "A second one lies in the Undead Settlement" }
      - { stage: sword, item: "**Gravelord Sword** (15 Strength, 18 Dexterity), +2 soon after you get it, +5 from the castle on", via: "step:26-lake-1-gravelord", fallback: "Maul of the Dead +3. It hits about as hard, but slower" }
      - { stage: bones, item: "Gravelord Sword, +10 during the rematches", via: "step:65-shrine-5-weapon", fallback: "The sword at +5" }
      - { stage: late, item: "Gravelord Sword +10", via: "step:67-statues-2-spend", fallback: "Maul of the Dead" }
  - slot: "Second right-hand place"
    tiers:
      - { stage: early, item: "**Demon's Spear** (8 Strength, 12 Dexterity, 20 Faith), for one boss", via: "step:06-settlement-1-spear", fallback: "Maul of the Dead" }
      - { stage: sword, item: "**Lightning Claymore** (16 Strength, 13 Dexterity), +6, then +8", via: "step:24-shrine-2-infuse", fallback: "Demon's Spear" }
      - { stage: bones, item: "Lightning Claymore +10", via: "step:51-shrine-4-ten", fallback: "Lightning Claymore +8" }
      - { stage: late, item: "Lightning Claymore +10", via: "step:51-shrine-4-ten", fallback: "Lightning Claymore +8" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "**Necromancer's Talisman**, then **Gravelord's Talisman** (18 Faith)", via: "step:14-catacombs-talisman", fallback: "Necromancer's Talisman. It is about a tenth weaker" }
      - { stage: sword, item: "Gravelord's Talisman, +4", via: "step:40-shrine-3-tool", fallback: "The same at +2" }
      - { stage: bones, item: "Gravelord's Talisman, as high as your Remains allow", via: "step:65-shrine-5-tool", fallback: "The same at +4" }
      - { stage: late, item: "Gravelord's Talisman", via: "step:65-shrine-5-tool", fallback: "The same at +4" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The Dark set", via: "You wear it", fallback: "None needed" }
      - { stage: bones, item: "The Dark set, or any pieces that keep you under 70% load with both weapons", via: "What you own by then", fallback: "Take the gauntlets off first if the load is too high" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Young Dragon Ring](db:rings/ring-young-dragon-ring) (you start with it), [Ring of Favor](db:rings/ring-ring-of-favor), [Bloodbite Ring](db:rings/ring-bloodbite-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:11-woods-flooded", fallback: "Any ring you own" }
      - { stage: sword, item: "[Crystalline Loop](db:rings/ring-crystalline-loop), Ring of Favor, Chloranthy Ring and [Hunter's Ring](db:rings/ring-hunters-ring) until you have 18 Dexterity of your own. Then [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring)", via: "step:07-settlement-2-birch", fallback: "Put 5 more levels into Dexterity and leave the ring off" }
      - { stage: bones, item: "Bellowing Dragoncrest Ring, Crystalline Loop, [Shell of Anse Syen](db:rings/ring-shell-of-anse-syen), Chloranthy Ring. With the lightning sword, [Static Ring](db:rings/ring-static-ring) for the Loop", via: "step:40-shrine-3-shells", fallback: "Young Dragon Ring" }
      - { stage: late, item: "The same, with [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3)", via: "step:62-midir-chloranthy", fallback: "Chloranthy Ring" }
  - slot: "Covenant badge"
    tiers:
      - { stage: early, item: "Students of the Dragon: enemies can drop Arcane Crystals for your talisman", via: "You start with it", fallback: "None needed" }
      - { stage: sword, item: "[Darkmoon Faithful](db:rings/ring-darkmoon-faithful): 5% more magic damage", via: "step:30-irithyll-2-covenant", fallback: "Students of the Dragon" }
---

::::play{#gravelord-play}
- **The idea:** raise the dead, let them draw the first blows, then hit from the side. Your weapon deals **magic** damage, not steel.
- **Start:** choose the class **Death Knight**, level 23. You begin with the Maul of the Dead, the Necromancer's Talisman, [Wither](db:spells/spell-wither) and [Putrid Fumes](db:spells/spell-putrid-fumes).
- **Hotbar:** weapon in the right hand, talisman in the left. **LB** casts. The up button on the D-pad changes the spell.
- **In a fight:** summon before the enemy sees you. Wait until it turns to your skeleton, then hit it from the side.
- **Your summons:** a **Targeting Crystal** sends them at an enemy. A **Green Separation Crystal** sends them away. Each costs 100 souls.
- **Both hands:** **Y** holds the weapon in both hands and counts your Strength half as much again. Press **Y** again to cast.
- **Positioning and defence:** no shield. Keep your summon between you and the enemy.
- **Flasks:** two or three blue ones. Your blue bar also fills by itself, about 5% a second.
- **What is unknown:** how many summons you can have at once, how long they last, and how they grow with your level. Try it on a weak enemy.
::::

::::play{#gravelord-play-early stage=early}
- **Hotbar:** Putrid Fumes and [Call Skeleton](db:spells/spell-call-skeleton). Wither waits until you have a third slot.
- **In a fight:** the maul is heavy. One hit, sometimes two, then step back.
- **The maul's skill** (**Y**, then **LT**) pours out poisonous smoke. Use it on a group and step back.
- **Bosses:** magic is right for most of them here. :spoiler[High Lord Wolnir] and :spoiler[the Abyss Watchers] are weak to it. Only :spoiler[the Crystal Sage] resists it strongly: take the lightning spear there.
- **Watch out for:** you start at level 23, so levels cost more at once. Spend on spells and stones first when a level is out of reach.
::::

::::play{#gravelord-play-sword stage=sword}
- **Hotbar:** Call Skeleton, [Putrefied Blade](db:spells/spell-putrefied-blade), and [Skull Throw](db:spells/spell-skull-throw), later [Bone Spike](db:spells/spell-bone-spike).
- **In a fight:** the curved sword is quick. Two or three cuts, then a step back. Every cut also fills the enemy's toxic bar.
- **Putrefied Blade** adds 80 magic damage for a while and costs 500 focus, half your bar or more. Cast it before the fog door and wait for the bar to fill.
- **Its skill** (**Y**, then **LT**) raises swords out of the ground around you. Good when you're surrounded.
- **Bosses, cursed sword:** the :spoiler[Old Demon King] takes a fifth more from magic.
- **Bosses, lightning sword:** :spoiler[Orcus], :spoiler[Yhorm] and :spoiler[Aldrich]. Aldrich takes off 40% of magic.
- **Watch out for:** 18 Dexterity. With the Hunter's Ring you need 13 of your own. Don't take the ring off while you hold the sword.
::::

::::play{#gravelord-play-bones stage=bones}
- **Hotbar:** [Gravelord Dance](db:spells/spell-gravelord-dance), Bone Spike, a summon, and in the fourth slot [Lich Form](db:spells/spell-lich-form) or Putrefied Blade.
- **Better summons:** [Call Warden Skeleton](db:spells/spell-call-warden-skeleton) from 33 Faith, [Call Darkwraith](db:spells/spell-call-darkwraith) from 35. Which one lasts longest is untested.
- **In a fight:** summon, cast Gravelord Dance while the enemy is busy, then walk in with the sword.
- **Lich Form** makes you hit harder and live longer, but weakens your resistances. Learn a boss without it first.
- **Bosses, cursed sword:** the :spoiler[Beheaded Knight], :spoiler[the Vessel], :spoiler[Lilianne], the :spoiler[Dragonslayer Armour], :spoiler[Faraam] and :spoiler[Euclus].
- **Bosses, lightning sword:** the :spoiler[Dancer], :spoiler[the Consumed King], :spoiler[the two princes], :spoiler[Pontiff Sulyvahn], the :spoiler[Demon Prince], and above all :spoiler[Darkeater Midir], who takes off 40% of magic and nothing of lightning.
- **Watch out for:** two swords are heavy together. Keep the load under 70%.
::::

::::play{#gravelord-play-late stage=late}
- **Hotbar:** Gravelord Dance, Bone Spike, Call Darkwraith and Lich Form. [Sacrifice](db:spells/spell-sacrifice) is open to you from 45 Faith and [Miasma](db:spells/spell-miasma) from 50.
- **In a fight:** the same order: summon, spell, sword.
- **What grows:** both swords and the talisman gain with every point of Faith.
- **Bosses:** the notes on each boss step say which of the two swords to hold.
- **Watch out for:** [Living Death](db:spells/spell-living-death) stops you from casting while it lasts. Own it, but don't put it in a slot.
::::

::::bracket{#gravelord-b-23-32 stage=early levels="23–32" after=13-yoel-kit}
- **Attributes:** Faith **21**, then Vigor **16**.
- **Spells:** Call Skeleton and Putrid Fumes.
- **Gear check:** Maul of the Dead at **+3** and no higher. Ring of Favor, Young Dragon Ring.
- **At 32:** 16 Vigor, 14 Attunement, 13 Endurance, 10 Vitality, 18 Strength, 12 Dexterity, 7 Intelligence, 21 Faith, 5 Luck.
::::

::::bracket{#gravelord-b-33-46 stage=early levels="33–46" after=24-shrine-2-level}
- **Attributes:** Dexterity **13**, Attunement **18**, Vigor **20**, then Faith **26**.
- **Spells:** Call Skeleton, Skull Throw, Putrefied Blade.
- **Gear check:** **Claymore** ready for its gem, **Gravelord's Talisman**, **Hunter's Ring** in your bag, Crystalline Loop.
- **At 46:** 20 Vigor, 18 Attunement, 13 Endurance, 10 Vitality, 18 Strength, 13 Dexterity, 7 Intelligence, 26 Faith, 5 Luck.
::::

::::bracket{#gravelord-b-47-57 stage=sword levels="47–57" after=40-shrine-3-weapon}
- **Attributes:** Dexterity **18**, Faith **30**, then Vigor **22**.
- **Spells:** Call Skeleton, Bone Spike, Putrefied Blade.
- **Gear check:** Lightning Claymore at **+8**, Gravelord Sword at **+2** or higher, talisman at **+4**. The Hunter's Ring comes off at 18 Dexterity.
- **At 57:** 22 Vigor, 18 Attunement, 13 Endurance, 10 Vitality, 18 Strength, 18 Dexterity, 7 Intelligence, 30 Faith, 5 Luck.
::::

::::bracket{#gravelord-b-58-70 stage=bones levels="58–70" after=46-archdragon-1-trade}
- **Attributes:** Faith **35**, Vigor **27**, then Endurance **16**.
- **Spells:** Gravelord Dance if you own it, Bone Spike, Call Skeleton or a better summon.
- **Gear check:** Gravelord Sword at **+4** or **+5**, Bellowing Dragoncrest Ring, Shell of Anse Syen.
- **At 70:** 27 Vigor, 18 Attunement, 16 Endurance, 10 Vitality, 18 Strength, 18 Dexterity, 7 Intelligence, 35 Faith, 5 Luck.
::::

::::bracket{#gravelord-b-71-78 stage=bones levels="71–78" after=51-shrine-4-ten}
- **Attributes:** Faith **40**, then Vigor **30**.
- **Spells:** Gravelord Dance, Bone Spike, Call Warden Skeleton.
- **Gear check:** Lightning Claymore at **+10**, Gravelord Sword at **+5**.
- **At 78:** 30 Vigor, 18 Attunement, 16 Endurance, 10 Vitality, 18 Strength, 18 Dexterity, 7 Intelligence, 40 Faith, 5 Luck.
::::

::::bracket{#gravelord-b-79-92 stage=bones levels="79–92" after=65-shrine-5-weapon}
- **Attributes:** Attunement **24**, Vigor **34**, then Endurance **20**.
- **Spells:** Gravelord Dance, Bone Spike, Call Darkwraith, Lich Form.
- **Gear check:** Metallic Titanite goes into the Gravelord Sword. Load under 70% with both swords.
- **At 92:** 34 Vigor, 24 Attunement, 20 Endurance, 10 Vitality, 18 Strength, 18 Dexterity, 7 Intelligence, 40 Faith, 5 Luck.
::::

::::bracket{#gravelord-b-93-105 stage=bones levels="93–105" after=71-ending-1-souls}
- **Attributes:** Faith **47**, Vigor **38**, then Endurance **22**.
- **Spells:** No change.
- **Gear check:** Gravelord Sword at **+10**, Chloranthy Ring+3.
- **At 105:** 38 Vigor, 24 Attunement, 22 Endurance, 10 Vitality, 18 Strength, 18 Dexterity, 7 Intelligence, 47 Faith, 5 Luck.
::::

::::bracket{#gravelord-b-106-115 stage=late levels="106–115" after=86-r2-kiln-boss}
- **Attributes:** Faith **50**, Vigor **40**, Vitality **14**, then Endurance **23**.
- **Spells:** Miasma at 50 Faith, if you like it.
- **Gear check:** Life Ring+1 if you die in two hits.
- **At 115:** 40 Vigor, 24 Attunement, 23 Endurance, 14 Vitality, 18 Strength, 18 Dexterity, 7 Intelligence, 50 Faith, 5 Luck.
::::

::::bracket{#gravelord-b-116-121 stage=late levels="116–121" after=92-r3-kiln-ready}
- **Attributes:** Faith **54**, then Endurance **25**.
- **Spells:** No change.
- **Gear check:** Nothing new. Load under 70%.
- **At 121:** 40 Vigor, 24 Attunement, 25 Endurance, 14 Vitality, 18 Strength, 18 Dexterity, 7 Intelligence, 54 Faith, 5 Luck.
::::

::::loot{#gravelord-loot-1 from=00-setup to=05-vordt}
- **Look for:** the Claymore on the High Wall and the first Twinkling Titanite.
- **Equip if found:** the [Claymore](step:03-high-wall-1-claymore), but only later. It waits in your bag for its gem.
- **Swap when:** never, in this part. Your maul is stronger than what lies here.
- **Keep:** all ordinary titanite. It is for the Claymore.
- **Leave:** shields and heavy armour.
::::

::::loot{#gravelord-loot-2 from=06-settlement-1 to=13-yoel}
- **Look for:** the Necromancer's Tome and the Hunter's Ring.
- **Equip if found:** [Demon's Spear](step:06-settlement-1-spear) for one boss, [Ring of Favor](step:06-settlement-1-blind-room), [Bloodbite Ring](step:07-settlement-2-rat), [Chloranthy Ring](step:11-woods-flooded).
- **Swap when:** you own the Chloranthy Ring. It fills your fourth place.
- **Keep:** the [Hunter's Ring](step:07-settlement-2-birch). You need it for the cursed sword in Part 26.
- **Leave:** the second Maul of the Dead. Take it for the list, give it no stones.
::::

::::loot{#gravelord-loot-3 from=14-catacombs to=19-deacons}
- **Look for:** your covenant's badge and a better talisman.
- **Equip if found:** [Gravelord's Talisman](step:14-catacombs-talisman), at once.
- **Swap when:** you hold the Gravelord's Talisman. All further Arcane Crystals go into it.
- **Keep:** every **Twinkling Titanite** from now on. Your next sword needs 14.
- **Leave:** the Gravelord's Khopesh. It is like the sword you get in Part 26, only weaker.
::::

::::loot{#gravelord-loot-4 from=20-farron-1 to=25-patches}
- **Look for:** the Crystalline Loop in the swamp.
- **Equip if found:** [Crystalline Loop](step:21-farron-2-loop), [Static Ring](step:22-farron-3-static), [Lightning Claymore](step:24-shrine-2-infuse).
- **Swap when:** you own the Crystalline Loop. It replaces the Young Dragon Ring.
- **Keep:** any Gravelord Relics you find. Your altar takes them in Part 40.
- **Leave:** the Astora Greatsword. It hits harder than the Claymore, but needs 18 Dexterity before you have it.
::::

::::loot{#gravelord-loot-5 from=26-lake-1 to=32-irithyll-4}
- **Look for:** the Gravelord Sword, in a cave by the lake.
- **Equip if found:** [Gravelord Sword](step:26-lake-1-gravelord), [Darkmoon Faithful](step:30-irithyll-2-covenant) badge.
- **Swap when:** the Gravelord Sword is at +2. It replaces the maul.
- **Keep:** the [Tome of the Dead](step:26-lake-1-dead-tome) for Brazius.
- **Leave:** the Magic Clutch Ring, unless you rarely get hit.
::::

::::loot{#gravelord-loot-6 from=33-dungeon-1 to=41-dancer}
- **Look for:** the ring under a prison window and the last tome in the maze.
- **Equip if found:** [Bellowing Dragoncrest Ring](step:33-dungeon-1-window), [Shell of Anse Syen](step:40-shrine-3-shells).
- **Swap when:** you have 18 Dexterity of your own. The Bellowing Dragoncrest Ring then takes the Hunter's Ring's place.
- **Keep:** the one **Titanite Slab** from the maze for the cursed sword.
- **Leave:** Call Writhing Corpse and the other small summons, except for the list.
::::

::::loot{#gravelord-loot-7 from=42-garden to=53-pontiff}
- **Look for:** Twinkling Titanite. The castle alone has about ten, enough for the Gravelord Sword.
- **Equip if found:** [Gravelord Dance](step:51-shrine-4-brazius), from 35 Faith.
- **Swap when:** you own Gravelord Dance. It replaces Putrefied Blade on the road. Put the blade spell back for a boss.
- **Keep:** every kind of Remains.
- **Leave:** the Miasmic Scepter. It needs 9 Intelligence and is no stronger than your talisman.
::::

::::loot{#gravelord-loot-8 from=54-ariandel-1 to=65-shrine-5}
- **Look for:** Titanite Slabs and Metallic Titanite.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy), [Lich Form](step:65-shrine-5-einar).
- **Swap when:** you have 24 Attunement. Lich Form takes the fourth slot.
- **Keep:** Metallic Titanite for the cursed sword.
- **Leave:** the Divine Blade. It needs 35 Intelligence.
::::

::::loot{#gravelord-loot-9 from=66-statues-1 to=71-ending-1}
- **Look for:** Remains for Metallic Titanite, and Gravelord Relics.
- **Equip if found:** [Miasma](step:68-farm-1-gravelord), from 50 Faith.
- **Swap when:** nothing needs to change here.
- **Keep:** both swords. They travel with you.
::::

::::loot{#gravelord-loot-10 from=72-r2-start to=86-r2-kiln}
- **Look for:** rings and Gravelord Relics.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring), [Sacrifice](step:84-r2-farm-2-dead) from 45 Faith.
- **Swap when:** you want to try the new spells. Put them in the fourth slot.
- **Leave:** the Sarcophagal Swordspear, unless you want a long weapon. It hits a little harder than your sword and weighs almost three times as much.
::::

::::loot{#gravelord-loot-11 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing. The build is complete.
- **Equip if found:** nothing new.
- **Swap when:** nothing needs to change here.
- **Keep:** your flasks for the last four bosses.
::::

::::note{#gravelord-note-01-cemetery-character for=01-cemetery-character}
- Choose **Death Knight**. You start with the maul, and it is strong.
- Any burial gift works. **Alchemy Reagents** are a good pick.
::::

::::note{#gravelord-note-01-cemetery-boss for=01-cemetery-boss}
- Maul in both hands. Your magic does a tenth **more** here.

:::plan
- One heavy hit after its slam with both paws. Don't try for two.
:::
::::

::::note{#gravelord-note-02-firelink-schools for=02-firelink-schools}
- Your teacher is **Brazius**, for the magic of the dead.
::::

::::note{#gravelord-note-02-firelink-spells for=02-firelink-spells}
- **Call Skeleton** (3,000) is the spell you want first. Brazius sells it from the start. No hurry: Part 9 is early enough.
::::

::::note{#gravelord-note-02-firelink-level for=02-firelink-level}
- **Faith 20** first, then **Vigor 16**.
::::

::::note{#gravelord-note-02-firelink-sword-master for=02-firelink-sword-master}
- Possible at level 23, but hard. The maul is slow against him.
::::

::::note{#gravelord-note-05-vordt-boss for=05-vordt-boss}
- Maul in both hands. Magic does full damage.
::::

::::note{#gravelord-note-05-vordt-spend for=05-vordt-spend}
- **2 Twinkling Titanite** for the maul's +1, 3 for +2.
::::

::::note{#gravelord-note-06-settlement-1-spear for=06-settlement-1-spear}
- **Keep this one.** From 20 Faith it is your lightning weapon for the boss in Part 12. Give it no stones.
::::

::::note{#gravelord-note-07-settlement-2-birch for=07-settlement-2-birch}
- The **Hunter's Ring** gives 5 Dexterity. You need it for the cursed sword in Part 26.
::::

::::note{#gravelord-note-08-settlement-3-maul for=08-settlement-3-maul}
- You have one already. Take it for the list.
::::

::::note{#gravelord-note-09-shrine-1-tomes for=09-shrine-1-tomes}
- Give Brazius the **Necromancer's Tome**.
::::

::::note{#gravelord-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
- Nothing here is for you. Leave it open.
::::

::::note{#gravelord-note-09-shrine-1-fire-earth for=09-shrine-1-fire-earth}
- Nothing here is for you. Leave it open.
::::

::::note{#gravelord-note-09-shrine-1-faith for=09-shrine-1-faith}
- Before this list, buy **Call Skeleton** (3,000) from Brazius. He isn't on it. Then **Heal** (1,000) for the road.
::::

::::note{#gravelord-note-09-shrine-1-tool for=09-shrine-1-tool}
- **3 Arcane Crystals** for +1 and stop. The route has given you two, so you may have to wait for a drop. Your Students badge lets enemies drop them.
- Don't farm for it. A better talisman comes in Part 14.
::::

::::note{#gravelord-note-09-shrine-1-weapon for=09-shrine-1-weapon}
- Maul up to **+3** (9 Twinkling Titanite in all) and **no higher**. You may be a stone or two short today. The next sword needs the rest. Plain titanite waits for the Claymore.
::::

::::note{#gravelord-note-09-shrine-1-infuse for=09-shrine-1-infuse}
- The maul has its own element and can't be infused. Skip this.
::::

::::note{#gravelord-note-12-sage-boss for=12-sage-boss}
- **Demon's Spear**, with 20 Faith. Lightning does a fifth more, and your magic loses 40%.

:::plan
- Your skeleton can busy the copies while you look for the real one.
:::
::::

::::note{#gravelord-note-14-catacombs-swordsman for=14-catacombs-swordsman}
- Let your skeleton go first, and hit him from the side with the maul.
::::

::::note{#gravelord-note-14-catacombs-talisman for=14-catacombs-talisman}
- **Your new talisman.** As strong as any other for this magic, and its skill weakens the enemy.
::::

::::note{#gravelord-note-14-catacombs-covenant for=14-catacombs-covenant}
- Your own covenant. Keep the Students badge on all the same while you need Arcane Crystals.
::::

::::note{#gravelord-note-15-wolnir-boss for=15-wolnir-boss}
- **A very good fight for you.** Magic and blunt hits both do a fifth more. Maul in both hands, one hit at the end of each string.
- His own ground attacks reach all round him. Walk away when he winds up slowly. Poison does nothing to him.
::::

::::note{#gravelord-note-15-wolnir-trade for=15-wolnir-trade}
- **Call Bonewheel** is also made from this soul. Take what the step says now. The spell comes from the rematch in Part 66.
::::

::::note{#gravelord-note-16-caimar-boss for=16-caimar-boss}
- Maul. Magic loses a quarter, and it is still your best weapon here.
::::

::::note{#gravelord-note-17-cathedral-1-spend for=17-cathedral-1-spend}
- **Dexterity 13** and **Attunement 18**, for a third spell.
::::

::::note{#gravelord-note-19-deacons-boss for=19-deacons-boss}
- Maul into the crowd. Keep your focus for the second part, when the archdeacon himself is the target.
::::

::::note{#gravelord-note-21-farron-2-knight for=21-farron-2-knight}
- Maul. He takes off 15% of magic.
::::

::::note{#gravelord-note-22-farron-3-demon for=22-farron-3-demon}
- Maul in both hands. He takes off a quarter of magic and far more of plain hits.
::::

::::note{#gravelord-note-23-watchers-boss for=23-watchers-boss}
- **Maul.** They take a fifth **more** from magic. Your summon and their own quarrel keep them busy.
::::

::::note{#gravelord-note-24-shrine-2-level for=24-shrine-2-level}
- **13 Dexterity** and **18 Attunement** today. Then Vigor and Faith.
::::

::::note{#gravelord-note-24-shrine-2-weapon for=24-shrine-2-weapon}
- Plain titanite goes into the **Claymore**, all of it. **No stones for the maul**: the cursed sword is only two parts away.
::::

::::note{#gravelord-note-24-shrine-2-infuse for=24-shrine-2-infuse}
- Buy **Giant's Coal** (1,000) and a **Lightning Gem** (2,500), and infuse the **Claymore**.
- It grows with your Faith and answers every boss that resists magic.
::::

::::note{#gravelord-note-24-shrine-2-tool for=24-shrine-2-tool}
- Raise the **Gravelord's Talisman** with your Arcane Crystals.
::::

::::note{#gravelord-note-24-shrine-2-brazius for=24-shrine-2-brazius}
- **Putrefied Blade** (5,000) is what you want: 80 more magic damage on your weapon. Ask for it even if this list doesn't name it. The rest waits.
::::

::::note{#gravelord-note-26-lake-1-gravelord for=26-lake-1-gravelord}
- **The sword this build is named after.** Put on the **Hunter's Ring**: with 13 Dexterity of your own it makes 18.
- Give it 5 Twinkling Titanite for +2 at your next visit to Andre.
::::

::::note{#gravelord-note-26-lake-1-demon for=26-lake-1-demon}
- **Lightning Claymore.** Lightning does full damage, magic loses a fifth.
::::

::::note{#gravelord-note-28-lake-3-tomes for=28-lake-3-tomes}
- **Bone Spike** (6,000) comes with the Tome of the Dead. It needs 30 Faith. Buy it when you get there.
::::

::::note{#gravelord-note-28-lake-3-boss for=28-lake-3-boss}
- **Gravelord Sword** or the maul. Magic does a fifth **more**.
::::

::::note{#gravelord-note-30-irithyll-2-covenant for=30-irithyll-2-covenant}
- **Wear this badge** from now on: 5% more magic damage.
::::

::::note{#gravelord-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
- **Not now.** 25,000 souls are better spent on weapons.
::::

::::note{#gravelord-note-31-irithyll-3-sword for=31-irithyll-3-sword}
- Lightning, but weaker than your Claymore. For the collection.
::::

::::note{#gravelord-note-32-irithyll-4-handin for=32-irithyll-4-handin}
- Your souls go into **Dexterity 18** first, so that you can take the Hunter's Ring off.
::::

::::note{#gravelord-note-33-dungeon-1-window for=33-dungeon-1-window}
- **Yours.** 15% more magic damage.
::::

::::note{#gravelord-note-36-labyrinth-champion for=36-labyrinth-champion}
- Weapons only. Strong spells may crash the game in the maze.
::::

::::note{#gravelord-note-37-yhorm-shrine for=37-yhorm-shrine}
- Give Brazius the **Tome of the Immortal**. It opens **Gravelord Dance** and **Call Darkwraith**, both for 35 Faith.
::::

::::note{#gravelord-note-37-yhorm-boss for=37-yhorm-boss}
- Use the sword from his hall once, as the step says, to bring him down. Then the **Lightning Claymore**: lightning does a fifth more.
::::

::::note{#gravelord-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
- **Cursed sword.** Magic does full damage, lightning loses a fifth.
::::

::::note{#gravelord-note-39-aldrich-boss for=39-aldrich-boss}
- **Lightning Claymore.** It does 15% more, and your magic loses 40%. Stay close in front of him, where he rarely casts.
::::

::::note{#gravelord-note-40-shrine-3-plan for=40-shrine-3-plan}
- Your order: **Claymore to +8**, Shell of Anse Syen, **Bone Spike**, the talisman to **+4**. Other schools wait.
::::

::::note{#gravelord-note-40-shrine-3-weapon for=40-shrine-3-weapon}
- **6 Chunks** for the Claymore. Keep the **Titanite Slab** from the maze for the cursed sword. Its Twinkling Titanite comes in the castle.
::::

::::note{#gravelord-note-40-shrine-3-shells for=40-shrine-3-shells}
- **Shell of Anse Syen** first: 10% more magic damage and a faster blue bar.
::::

::::note{#gravelord-note-40-shrine-3-dark for=40-shrine-3-dark}
- **Call Thrall** is the only new thing you might use. Your own Wither and Putrid Fumes count already.
::::

::::note{#gravelord-note-40-shrine-3-altar-gravelord for=40-shrine-3-altar-gravelord}
- **Your altar.** Soul Devouring needs 35 Faith. Trade when you have the Relics, but not before your weapon.
::::

::::note{#gravelord-note-41-dancer-boss for=41-dancer-boss}
- **Lightning Claymore.** It does a tenth more, and magic loses almost a third.
::::

::::note{#gravelord-note-42-garden-boss for=42-garden-boss}
- **Lightning Claymore.** Lightning loses nothing, magic a fifth.
::::

::::note{#gravelord-note-43-castle-1-barracks for=43-castle-1-barracks}
- Collect the **Twinkling Titanite** in this castle. The cursed sword still needs **9** for +4.
::::

::::note{#gravelord-note-44-castle-2-boss for=44-castle-2-boss}
- **Cursed sword.** Magic does a tenth more, and he doesn't harden against it after his big slam.
::::

::::note{#gravelord-note-45-untended-boss for=45-untended-boss}
- **Cursed sword** with Putrefied Blade. Magic does a tenth more against the first enemy and loses almost nothing against the second.
::::

::::note{#gravelord-note-46-archdragon-1-boss for=46-archdragon-1-boss}
- **Cursed sword.** Magic does 15% more, lightning loses a fifth.
::::

::::note{#gravelord-note-46-archdragon-1-trade for=46-archdragon-1-trade}
- The greataxe wants 40 Strength. For the collection only.
::::

::::note{#gravelord-note-47-archdragon-2-boss for=47-archdragon-2-boss}
- **Lightning Claymore** for the first part, **cursed sword** for the second.

:::plan
- The beast takes 15% more from lightning. The rider takes off 40% of it, and nothing of magic.
:::
::::

::::note{#gravelord-note-49-archives-2-sage for=49-archives-2-sage}
- **Lightning Claymore.** Others like him shrug off magic.
::::

::::note{#gravelord-note-50-princes-boss for=50-princes-boss}
- **Lightning Claymore.** It does 15% more in the first part. In the second it loses a fifth, but magic loses 40%.
::::

::::note{#gravelord-note-51-shrine-4-ten for=51-shrine-4-ten}
- The **Claymore** is the weapon for +10. It is an ordinary sword, so plain titanite does it. The next Slab goes into the cursed sword, if it isn't at **+5** yet.
::::

::::note{#gravelord-note-51-shrine-4-infuse for=51-shrine-4-infuse}
- Use the **Dagger**, never your Claymore.
::::

::::note{#gravelord-note-51-shrine-4-brazius for=51-shrine-4-brazius}
- **Gravelord Dance** (6,000) first, then **Call Warden Skeleton** (7,000). The rest is for the collection.
::::

::::note{#gravelord-note-53-pontiff-boss for=53-pontiff-boss}
- **Lightning Claymore.** It does a tenth more, and magic loses 30%. Keep half your flasks: he fills his bar again for the last part.
::::

::::note{#gravelord-note-54-ariandel-1-ready for=54-ariandel-1-ready}
- Your levels go into **Attunement 24** now, for a fourth spell.
::::

::::note{#gravelord-note-55-ariandel-2-duelist for=55-ariandel-2-duelist}
- Cursed sword. Let your summon take his first swings.
::::

::::note{#gravelord-note-56-ariandel-3-boss for=56-ariandel-3-boss}
- **Lightning Claymore** for the man. The wolf takes off 30% of both your elements.
- The wolf comes only when the man is almost dead. Summon again when about a quarter of his bar is left.
::::

::::note{#gravelord-note-57-friede-boss for=57-friede-boss}
- Either sword. Lightning does slightly more in the first part.

:::plan
- Summon again in both pauses between the parts. Don't cast from in front later on: she runs at you when you do.
:::
::::

::::note{#gravelord-note-58-dreg-1-lily for=58-dreg-1-lily}
- **Cursed sword.** Magic loses almost nothing.
::::

::::note{#gravelord-note-59-dreg-2-boss for=59-dreg-2-boss}
- **Lightning Claymore.** Lightning loses nothing, magic a fifth.
::::

::::note{#gravelord-note-60-ringed-1-archers for=60-ringed-1-archers}
- Your summons may draw arrows while you run. Don't count on them.
::::

::::note{#gravelord-note-62-midir-ready for=62-midir-ready}
- **Change everything to lightning.** Claymore, Static Ring, and the Lightning Clutch Ring if you can take a hit. Your magic loses 40% here, dark 80%.
::::

::::note{#gravelord-note-62-midir-boss for=62-midir-boss}
- **Lightning Claymore**, on the head. Your bone spells do little here.

:::plan
- Hits on the head count double. Hit once or twice after each breath.
- Putrefied Blade on the Claymore adds **magic**, which he resists. Leave it out.
:::
::::

::::note{#gravelord-note-63-euclus-boss for=63-euclus-boss}
- **Cursed sword** with Putrefied Blade. He takes off 60% of lightning and about a third of magic.
- Stay in front of him. He grabs whoever stays at his side or back.
::::

::::note{#gravelord-note-64-gael-boss for=64-gael-boss}
- Cursed sword or Claymore: he takes off 35% of both. Cast while he recovers.
::::

::::note{#gravelord-note-64-gael-divine-blade for=64-gael-divine-blade}
- Not for you: it needs 35 Intelligence. Forge it for the collection when you can spare 20,000 souls.
::::

::::note{#gravelord-note-65-shrine-5-plan for=65-shrine-5-plan}
- Your order: the **cursed sword** beyond +5, **Lich Form** and **Call Darkwraith**, Ludleth's rings, the talisman. Other schools come last.
::::

::::note{#gravelord-note-65-shrine-5-einar for=65-shrine-5-einar}
- **Lich Form** and **Call Darkwraith**, 8,000 each, are the two you use.
::::

::::note{#gravelord-note-65-shrine-5-weapon for=65-shrine-5-weapon}
- The cursed sword doesn't stop at +5. 3 **Metallic Shards**, 3 **Large** ones, 2 **Chunks** and 1 **Metallic Slab** take it to **+10**. Greirat trades them for Remains.
::::

::::note{#gravelord-note-65-shrine-5-tool for=65-shrine-5-tool}
- After the sword. Both need Remains.
::::

::::note{#gravelord-note-66-statues-1-check for=66-statues-1-check}
- Cursed sword first, Claymore second. Change as you did the first time.
::::

::::note{#gravelord-note-66-statues-1-wolnir for=66-statues-1-wolnir}
- Cursed sword. Magic does a fifth more. **His soul gives you Call Bonewheel** this time.
::::

::::note{#gravelord-note-66-statues-1-caimar-1 for=66-statues-1-caimar-1}
- **Lightning Claymore** now that it is at +10. Magic loses a quarter.
::::

::::note{#gravelord-note-67-statues-2-armour for=67-statues-2-armour}
- Cursed sword. Magic does 15% more.
::::

::::note{#gravelord-note-67-statues-2-king for=67-statues-2-king}
- Claymore for the first part, cursed sword for the second.
::::

::::note{#gravelord-note-67-statues-2-midir for=67-statues-2-midir}
- Lightning Claymore on the head.
::::

::::note{#gravelord-note-67-statues-2-euclus for=67-statues-2-euclus}
- Cursed sword again.
::::

::::note{#gravelord-note-67-statues-2-spend for=67-statues-2-spend}
- **Remains** go to Greirat for Metallic Titanite until the cursed sword is at **+10**. Then the talisman.
::::

::::note{#gravelord-note-68-farm-1-gravelord for=68-farm-1-gravelord}
- **Your altar.** Miasma needs 50 Faith, which you reach in the second playthrough. Own **Living Death**, but don't use it: it stops your casting.
::::

::::note{#gravelord-note-69-kiln-boss for=69-kiln-boss}
- Either sword. Lightning does a tenth more. Press him when he starts to heal himself.
::::

::::note{#gravelord-note-70-rekindled-watcher for=70-rekindled-watcher}
- **Cursed sword.** Magic does a fifth more.
::::

::::note{#gravelord-note-70-rekindled-yhorm for=70-rekindled-yhorm}
- **Lightning Claymore**, at his feet. Lightning does a fifth more.
::::

::::note{#gravelord-note-71-ending-1-souls for=71-ending-1-souls}
- Spend the rest on **Faith**.
::::

::::note{#gravelord-note-72-r2-start-plan for=72-r2-start-plan}
- Carry on with both swords. You need no new weapon.
::::

::::note{#gravelord-note-72-r2-start-guardian for=72-r2-start-guardian}
- Cursed sword. Magic does a tenth more.
::::

::::note{#gravelord-note-72-r2-start-boss for=72-r2-start-boss}
- Cursed sword. Nothing is resisted.
::::

::::note{#gravelord-note-73-r2-settlement-sage for=73-r2-settlement-sage}
- **Lightning Claymore.** It does a fifth more, magic loses 40%.
::::

::::note{#gravelord-note-73-r2-settlement-demon for=73-r2-settlement-demon}
- Either sword. Magic and lightning both lose a quarter.
::::

::::note{#gravelord-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
- Cursed sword. Magic does a fifth more.
::::

::::note{#gravelord-note-74-r2-catacombs-demon for=74-r2-catacombs-demon}
- Cursed sword. Magic does a fifth more.
::::

::::note{#gravelord-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
- **Lightning Claymore.** It does a fifth more.
::::

::::note{#gravelord-note-76-r2-graves-boss for=76-r2-graves-boss}
- Cursed sword. Magic does a tenth more.
::::

::::note{#gravelord-note-77-r2-farron-boss for=77-r2-farron-boss}
- Cursed sword. Magic does a fifth more.
::::

::::note{#gravelord-note-77-r2-farron-malphas for=77-r2-farron-malphas}
- Not for you: physical damage only. Trade for the collection.
::::

::::note{#gravelord-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
- Cursed sword. Lightning loses a fifth.
::::

::::note{#gravelord-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
- **Lightning Claymore.** Magic loses 40%.
::::

::::note{#gravelord-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
- The hall's own sword once, to bring him down. Then the Lightning Claymore.
::::

::::note{#gravelord-note-81-r2-castle-dancer for=81-r2-castle-dancer}
- **Lightning Claymore.** Magic loses almost a third.
::::

::::note{#gravelord-note-82-r2-archives-princes for=82-r2-archives-princes}
- **Lightning Claymore** for both parts.
::::

::::note{#gravelord-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
- **Lightning Claymore.** Magic loses 30%.
::::

::::note{#gravelord-note-84-r2-farm-2-dead for=84-r2-farm-2-dead}
- **Sacrifice** (45 Faith) and **Call Pus of Man** (40) are both open to you. Your altar, so come here first.
::::

::::note{#gravelord-note-85-r2-farm-3-dead for=85-r2-farm-3-dead}
- The **Sarcophagal Swordspear** is the only one worth a try. It hits a little harder than your sword, but weighs 14.5.
::::

::::note{#gravelord-note-86-r2-kiln-boss for=86-r2-kiln-boss}
- Either sword. Summon again between the two parts.
::::

::::note{#gravelord-note-87-r3-start-vordt for=87-r3-start-vordt}
- Cursed sword. Nothing is resisted.
::::

::::note{#gravelord-note-87-r3-start-wolnir for=87-r3-start-wolnir}
- Cursed sword. Magic does a fifth more.
::::

::::note{#gravelord-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
- Cursed sword. Magic does a fifth more.
::::

::::note{#gravelord-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
- **Lightning Claymore.** Magic loses 40%.
::::

::::note{#gravelord-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
- The hall's own sword once, then the Lightning Claymore.
::::

::::note{#gravelord-note-90-r3-castle-dancer for=90-r3-castle-dancer}
- **Lightning Claymore.** Magic loses almost a third.
::::

::::note{#gravelord-note-90-r3-castle-princes for=90-r3-castle-princes}
- **Lightning Claymore** for both parts.
::::

::::note{#gravelord-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
- **Lightning Claymore.** Magic loses 30%.
::::

::::note{#gravelord-note-92-r3-kiln-boss for=92-r3-kiln-boss}
- The last one. Either sword, and your best summon at the start of both parts.
::::
