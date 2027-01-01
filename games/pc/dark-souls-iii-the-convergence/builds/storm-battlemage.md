---
id: storm-battlemage
title: "Storm battlemage"
summary: "An axe in one hand, a staff full of wind in the other. Most of your damage is a plain axe, so you can learn the game in peace. A crystal sword covers what shrugs off steel, and a giant blade waits near the end. Weakest in the castle and against the dragon in the second expansion. Planned from the game's numbers, not yet played."
sources:
  - { title: "YouTube: The Convergence 1.6.3, Aeromancer. The idea of an axe with wind sorcery; stages, levels and weapon changes are ours", url: "https://www.youtube.com/watch?v=9x_OS-wXN-o" }
  - { title: "The Convergence wiki: classes and schools", url: "https://the-convergence-mod.wikidot.com" }
online: "Level 18 with the axe you start with. Full plan at level 92 with the Divine Blade"
stages:
  - { id: early, title: "Axe and wind", from: "level 18" }
  - { id: crystal, title: "Axe and crystal sword", from: "goal:storm-battlemage-goal-crystal" }
  - { id: blade, title: "The giant blade", from: "goal:storm-battlemage-goal-blade" }
  - { id: late, title: "Later playthroughs", from: "level 106" }
goals:
  - id: storm-battlemage-goal-vortex
    kind: item
    target: "[Air Blade](db:spells/spell-air-blade) and Intelligence 20"
    by: "09-shrine-1"
    unlocks: "Your first wind spell that really hurts"
    steps: []
  - id: storm-battlemage-goal-crystal
    kind: item
    target: "The **Claymore** as a **Crystal** weapon, with 16 Strength and 13 Dexterity"
    by: "24-shrine-2"
    unlocks: "An answer to every boss that shrugs off steel"
    steps: []
  - id: storm-battlemage-goal-darkmoon
    kind: item
    target: "[Darkmoon Blade](db:spells/spell-darkmoon-blade) and Intelligence 40"
    by: "46-archdragon-1"
    unlocks: "160 more magic damage on any weapon you hold"
    steps: []
  - id: storm-battlemage-goal-fragments
    kind: item
    target: "All **six Divine Fragments** of this playthrough"
    by: "64-gael"
    unlocks: "The only way to the Divine Blade"
    steps: []
  - id: storm-battlemage-goal-blade
    kind: item
    target: "The **Divine Blade**"
    by: "64-gael"
    unlocks: "Even without upgrades it hits harder than your finished axe"
    steps: []
  - id: storm-battlemage-goal-finish
    kind: other
    target: "Divine Blade at **+10**"
    by: "67-statues-2"
    unlocks: "More than one and a half times its first attack"
    steps: []
gear:
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "**Lion Knight Axe** (15 Strength, 10 Dexterity), +3 or +4 by the second shopping visit", via: "You start with it", fallback: "None needed" }
      - { stage: crystal, item: "**Lion Knight Axe** +5", via: "step:40-shrine-3-weapon", fallback: "The axe at +4, if you have no Titanite Slab yet" }
      - { stage: blade, item: "**Divine Blade** (25 Strength, 15 Dexterity, 35 Intelligence)", via: "step:64-gael-divine-blade", fallback: "Crystal Claymore +10. Everything in this plan works without the blade" }
      - { stage: late, item: "Divine Blade +10", via: "step:67-statues-2-spend", fallback: "Crystal Claymore +10" }
  - slot: "Second right-hand place"
    tiers:
      - { stage: early, item: "Empty. Carry the Claymore in your bag until it has its gem", via: "Nothing to do", fallback: "None needed" }
      - { stage: crystal, item: "**Crystal Claymore** (16 Strength, 13 Dexterity), +8 at the third shopping visit and +10 at the fourth", via: "step:24-shrine-2-infuse", fallback: "Moonlight Greatsword, if you would rather use that" }
      - { stage: blade, item: "Crystal Claymore +10", via: "step:51-shrine-4-ten", fallback: "Lion Knight Axe +5" }
      - { stage: late, item: "Crystal Claymore +10", via: "step:51-shrine-4-ten", fallback: "Lion Knight Axe +5" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "**Forossan Drake Staff**, +1 or +2", via: "You start with it", fallback: "None needed" }
      - { stage: crystal, item: "**Azal's Staff**, +3, later more", via: "step:22-farron-3-azal", fallback: "Your first staff. It is about a tenth weaker" }
      - { stage: blade, item: "Azal's Staff, as high as your Glimmering Dust and Remains allow", via: "step:65-shrine-5-tool", fallback: "The same at +3" }
      - { stage: late, item: "Azal's Staff or **Tempest Staff**. They are equally strong", via: "step:46-archdragon-1-steel", fallback: "Whichever one you raised" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The Battlemage set", via: "You wear it", fallback: "Volaris sells the same set" }
      - { stage: blade, item: "The Battlemage set, or any pieces that keep you under 70% load with both weapons", via: "What you own by then", fallback: "Take the gauntlets off first if the load is too high" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Ring of Manipulation](db:rings/ring-ring-of-manipulation) (you start with it), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Hunter's Ring](db:rings/ring-hunters-ring)", via: "step:06-settlement-1-blind-room", fallback: "Any ring you own" }
      - { stage: crystal, item: "Always Ring of Favor and Chloranthy Ring. With the axe add [Telekinetic Band](db:rings/ring-telekinetic-band) and, from the castle on, [Battlemage Band](db:rings/ring-battlemage-band). With the crystal sword add [Crystalline Loop](db:rings/ring-crystalline-loop) and [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring)", via: "step:22-farron-3-band", fallback: "Ring of Manipulation" }
      - { stage: blade, item: "Battlemage Band, Telekinetic Band, [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3)", via: "step:62-midir-chloranthy", fallback: "Chloranthy Ring" }
      - { stage: late, item: "The same, with [Shell of Malphas](db:rings/ring-shell-of-malphas) in place of Asmodeus if you cast a lot", via: "step:77-r2-farron-malphas", fallback: "Shell of Asmodeus" }
  - slot: "Covenant badge"
    tiers:
      - { stage: early, item: "Forossan Survivors", via: "You start with it", fallback: "None needed" }
      - { stage: crystal, item: "[Forossan Sages](db:rings/ring-forossan-sages): faster casting, and enemies can drop Storm Debris", via: "step:07-settlement-2-giant", fallback: "Forossan Survivors" }
---

::::play{#storm-battlemage-play}
- **The idea:** you are an axe fighter who can also throw wind. Hit with steel, and cast when the enemy is too far or too many.
- **Start:** choose the class **Battlemage**, level 18. You begin with the Lion Knight Axe, the Forossan Drake Staff, [Cloud Form](db:spells/spell-cloud-form) and [Repulse](db:spells/spell-repulse).
- **Hotbar:** weapon in the right hand, staff in the left. **LB** casts. The up button on the D-pad changes the spell.
- **In a fight:** two hits, one step back, look. Three hits only after a long enemy attack.
- **Both hands:** **Y** holds the weapon in both hands and counts your Strength half as much again. **LT** is then the weapon skill. Press **Y** again to cast.
- **Positioning and defence:** you carry no shield. Roll past the enemy, not away from it.
- **Flasks:** two blue ones at first, a third of all flasks later. Your blue bar also fills by itself, so wait before you drink.
- **What is calculated:** attack values come from the game's files. How the wind spells feel on a moving boss is untested.
::::

::::play{#storm-battlemage-play-early stage=early}
- **Hotbar:** Repulse and Cloud Form at first, then [Air Blade](db:spells/spell-air-blade) and Repulse. Keep [Magic Weapon](db:spells/spell-magic-weapon) ready to swap in at a bonfire.
- **In a fight:** [Repulse](db:spells/spell-repulse) pushes back whatever stands close. Use it when you are cornered, then hit. Air Blade opens a fight from range.
- **The axe skill** (**Y**, then **LT**) wraps the blade in a storm for a little more damage. Use it before a fog door.
- **Bosses:** steel works on nearly all of them. :spoiler[The Crystal Sage] and :spoiler[the Deacons] take full damage from the axe and from wind. :spoiler[High Lord Wolnir] and :spoiler[the Abyss Watchers] are weak to magic, so cast Magic Weapon on the axe.
- **Watch out for:** Repulse costs 325 focus, over a third of your bar. It is an escape, not an attack.
::::

::::play{#storm-battlemage-play-crystal stage=crystal}
- **Hotbar:** [Vortex](db:spells/spell-vortex), a weapon spell, Cloud Form. [Lion Knight's Gambit](db:spells/spell-lion-knights-gambit) can replace Cloud Form from 35 Intelligence: more damage and toughness, but your blue bar stops filling by itself.
- **In a fight:** look at the enemy first. Thick armour or stone: crystal sword. Robes, casters and everything that throws blue magic: axe. The D-pad's right button swaps them.
- **Weapon spells:** Magic Weapon adds 40 damage for 90 seconds, [Great Magic Weapon](db:spells/spell-great-magic-weapon) 60 for 60 seconds. [Darkmoon Blade](db:spells/spell-darkmoon-blade) adds **160** for 60 seconds and needs 40 Intelligence. Cast before the fog door.
- **Bosses, crystal sword:** the :spoiler[Old Demon King], the :spoiler[Dragonslayer Armour], the :spoiler[Vessel of Kaathe], the :spoiler[Demon Prince] and :spoiler[Darkeater Midir].
- **Bosses, axe:** :spoiler[Aldrich], the :spoiler[Dancer], :spoiler[Pontiff Sulyvahn] and :spoiler[the younger prince]. They take off 30 to 40% of all magic.
- **Worst fight:** :spoiler[Darkeater Midir] takes off 60% of plain blows, 70% of slashes and 40% of magic, so bring the **crystal sword**. Hit only his **head**, where hits count double, and bring every flask you own.
- **Watch out for:** rings. Physical rings do nothing for the crystal sword, and magic rings nothing for the axe.
::::

::::play{#storm-battlemage-play-blade stage=blade}
- **Hotbar:** Vortex, Darkmoon Blade, Cloud Form or [Hurricane](db:spells/spell-hurricane).
- **In a fight:** the Divine Blade is slow and far-reaching. One long swing, then wait. Two swings only when the enemy lies down or is recovering.
- **Its skill** (**Y**, then **LT**) chains wide swings or calls thunder. Try both on a weak enemy before you need them.
- **Bosses:** the blade for nearly everything. Against the :spoiler[Dragonslayer Armour] the crystal sword stays as good.
- **Leave Darkmoon Blade out** against the bosses that resist magic: :spoiler[the Sage, Aldrich, Pontiff Sulyvahn, the Dancer and the younger prince].
- **Watch out for:** your load. Blade and Claymore together weigh almost 20. Drop the Claymore into the box if you go over 70%.
::::

::::play{#storm-battlemage-play-late stage=late}
- **Hotbar:** Vortex, Darkmoon Blade, Hurricane, and [Tempest Lance](db:spells/spell-tempest-lance) for big slow targets. [Storm's Eye](db:spells/spell-storms-eye) needs 55 Intelligence, which you reach at the very end.
- **In a fight:** nothing changes. Enemies have more health, so stamina and patience matter more than another point of damage.
- **What grows:** the blade gains about 7 attack for every point of Intelligence. Nothing else you can buy does as much.
- **Bosses:** Divine Blade, with Darkmoon Blade on it where magic works. The notes on each boss step say where it doesn't.
- **Watch out for:** the six fragments are for one blade. Don't spend souls on a second one.
::::

::::bracket{#storm-battlemage-b-18-28 stage=early levels="18–28" after=13-yoel-kit}
- **Attributes:** Intelligence **20**, then Vigor **18**.
- **Spells:** Air Blade and Repulse. Magic Weapon instead of Repulse for a boss that is weak to magic.
- **Gear check:** Lion Knight Axe at **+3**, staff at **+1**, Ring of Manipulation, Ring of Favor.
- **At 28:** 18 Vigor, 14 Attunement, 12 Endurance, 10 Vitality, 18 Strength, 10 Dexterity, 20 Intelligence, 5 Faith, 10 Luck.
::::

::::bracket{#storm-battlemage-b-29-44 stage=early levels="29–44" after=24-shrine-2-level}
- **Attributes:** Dexterity **13**, Attunement **18**, Intelligence **25**, then Vigor **22**.
- **Spells:** Vortex, Magic Weapon, Cloud Form.
- **Gear check:** Lion Knight Axe at **+4**, the Claymore ready for its gem, **Azal's Staff**, Telekinetic Band. Load under 70%.
- **At 44:** 22 Vigor, 18 Attunement, 12 Endurance, 10 Vitality, 18 Strength, 13 Dexterity, 25 Intelligence, 5 Faith, 10 Luck.
::::

::::bracket{#storm-battlemage-b-45-56 stage=crystal levels="45–56" after=40-shrine-3-weapon}
- **Attributes:** Vigor **24**, Intelligence **32**, then Endurance **15**.
- **Spells:** Vortex, Great Magic Weapon, Cloud Form.
- **Gear check:** Crystal Claymore at **+8**, Lion Knight Axe at **+5** with the Slab from the maze, staff at **+3**.
- **At 56:** 24 Vigor, 18 Attunement, 15 Endurance, 10 Vitality, 18 Strength, 13 Dexterity, 32 Intelligence, 5 Faith, 10 Luck.
::::

::::bracket{#storm-battlemage-b-57-69 stage=crystal levels="57–69" after=46-archdragon-1-trade}
- **Attributes:** Intelligence **40**, Vigor **27**, then Endurance **17**.
- **Spells:** Vortex, Darkmoon Blade, Lion Knight's Gambit or Cloud Form.
- **Gear check:** Battlemage Band. Three **Divine Fragments** in your bag. All **Titanite Scales** kept.
- **At 69:** 27 Vigor, 18 Attunement, 17 Endurance, 10 Vitality, 18 Strength, 13 Dexterity, 40 Intelligence, 5 Faith, 10 Luck.
::::

::::bracket{#storm-battlemage-b-70-78 stage=crystal levels="70–78" after=51-shrine-4-ten}
- **Attributes:** Dexterity **15**, Vigor **30**, Strength **20**, then Vitality **12**.
- **Spells:** The same three.
- **Gear check:** Crystal Claymore at **+10**, Shell of Asmodeus, at least **14 Titanite Scales** and one Titanite Slab put aside.
- **At 78:** 30 Vigor, 18 Attunement, 17 Endurance, 12 Vitality, 20 Strength, 15 Dexterity, 40 Intelligence, 5 Faith, 10 Luck.
::::

::::bracket{#storm-battlemage-b-79-92 stage=crystal levels="79–92" after=64-gael-divine-blade}
- **Attributes:** Strength **25**, Vigor **34**, Endurance **20**, then Vitality **14**.
- **Spells:** The same three.
- **Gear check:** Six **Divine Fragments** and **20,000 souls**. Strength **25** must be there before you forge.
- **At 92:** 34 Vigor, 18 Attunement, 20 Endurance, 14 Vitality, 25 Strength, 15 Dexterity, 40 Intelligence, 5 Faith, 10 Luck.
::::

::::bracket{#storm-battlemage-b-93-105 stage=blade levels="93–105" after=71-ending-1-souls}
- **Attributes:** Intelligence **47**, Vigor **38**, then Endurance **22**.
- **Spells:** Vortex, Darkmoon Blade, Hurricane.
- **Gear check:** Divine Blade at **+10**, Chloranthy Ring+3, Battlemage Band, Telekinetic Band.
- **At 105:** 38 Vigor, 18 Attunement, 22 Endurance, 14 Vitality, 25 Strength, 15 Dexterity, 47 Intelligence, 5 Faith, 10 Luck.
::::

::::bracket{#storm-battlemage-b-106-115 stage=late levels="106–115" after=86-r2-kiln-boss}
- **Attributes:** Attunement **24**, then Intelligence **51**.
- **Spells:** Tempest Lance joins in the fourth slot.
- **Gear check:** Shell of Malphas or Asmodeus. Life Ring+1 if you die in two hits.
- **At 115:** 38 Vigor, 24 Attunement, 22 Endurance, 14 Vitality, 25 Strength, 15 Dexterity, 51 Intelligence, 5 Faith, 10 Luck.
::::

::::bracket{#storm-battlemage-b-116-121 stage=late levels="116–121" after=92-r3-kiln-ready}
- **Attributes:** Intelligence **55**, then Vigor **40**.
- **Spells:** Storm's Eye can replace Hurricane at 55 Intelligence.
- **Gear check:** Nothing new. Load under 70%.
- **At 121:** 40 Vigor, 24 Attunement, 22 Endurance, 14 Vitality, 25 Strength, 15 Dexterity, 55 Intelligence, 5 Faith, 10 Luck.
::::

::::loot{#storm-battlemage-loot-1 from=00-setup to=05-vordt}
- **Look for:** the Claymore on the High Wall and the first Divine Fragment.
- **Equip if found:** the [Claymore](step:03-high-wall-1-claymore), but only later. It waits in your bag for its gem.
- **Swap when:** never, in this part. The axe is better than anything here.
- **Keep:** the [first Divine Fragment](step:04-high-wall-2-plaza), all **Titanite Scales** and every **Twinkling Titanite**.
- **Leave:** ordinary axes and hammers.
::::

::::loot{#storm-battlemage-loot-2 from=06-settlement-1 to=13-yoel}
- **Look for:** the Forossan Scroll. Volaris sells nothing that hurts without it.
- **Equip if found:** [Ring of Favor](step:06-settlement-1-blind-room), [Hunter's Ring](step:07-settlement-2-birch), [Forossan Sages](step:07-settlement-2-giant) badge, [Air Blade](step:09-shrine-1-sorcery), [Chloranthy Ring](step:11-woods-flooded).
- **Swap when:** the Chloranthy Ring is yours. It takes the Hunter's Ring's place.
- **Keep:** the second Forossan Drake Staff. It is the same as yours.
- **Leave:** the Demon's Spear. It needs 20 Faith.
::::

::::loot{#storm-battlemage-loot-3 from=14-catacombs to=19-deacons}
- **Look for:** Twinkling Titanite for the axe, Glimmering Dust for the staff.
- **Equip if found:** nothing that beats what you wear. The [Witchtree Branch](step:17-cathedral-1-branch) is for the collection.
- **Swap when:** you meet a boss that is weak to magic. Put Magic Weapon in a slot at the bonfire before it.
- **Keep:** the stones you find here. The next staff deserves them more than your first.
- **Leave:** the Astora Greatsword. It needs 18 Dexterity.
::::

::::loot{#storm-battlemage-loot-4 from=20-farron-1 to=25-patches}
- **Look for:** Azal's Staff and the Telekinetic Band on the Great Bridge.
- **Equip if found:** [Crystalline Loop](step:21-farron-2-loop), [Azal's Staff](step:22-farron-3-azal), [Telekinetic Band](step:22-farron-3-band), [Crystal Claymore](step:24-shrine-2-infuse), [Great Magic Weapon](step:24-shrine-2-orbeck).
- **Swap when:** you own Azal's Staff. All further stones go into it.
- **Keep:** ordinary titanite. It is all for the Claymore.
- **Leave:** the Mound-makers badge. It adds 5% physical damage, but the Sages' faster casting helps more.
::::

::::loot{#storm-battlemage-loot-5 from=26-lake-1 to=32-irithyll-4}
- **Look for:** Proofs of a Concord Kept and the second Divine Fragment.
- **Equip if found:** [Magic Clutch Ring](step:30-irithyll-2-clutch-ring) with the crystal sword, if you can live with taking 10% more damage. [Darkmoon Blade](step:32-irithyll-4-darkmoon-blade) from 40 Intelligence.
- **Swap when:** the enemy is made of stone, bone or heavy plate. Take the crystal sword.
- **Keep:** the [second Divine Fragment](step:31-irithyll-3-fragment).
- **Leave:** titanite for the Moonlight Greatsword. It is a fine blade, but it eats the same Twinkling Titanite as your axe.
::::

::::loot{#storm-battlemage-loot-6 from=33-dungeon-1 to=41-dancer}
- **Look for:** the Tempest Scroll, the third fragment and the one Titanite Slab in the maze.
- **Equip if found:** [Bellowing Dragoncrest Ring](step:33-dungeon-1-window), [Stone Clutch Ring](step:35-capital-clutch) for short fights, [Ring of Valor](step:40-shrine-3-altar-giants).
- **Swap when:** you own the Bellowing Dragoncrest Ring. With the crystal sword it takes the Ring of Manipulation's place.
- **Keep:** the [third Divine Fragment](step:36-labyrinth-fragment) and every kind of Remains.
- **Leave:** the second Ring of Manipulation. You wear one already.
::::

::::loot{#storm-battlemage-loot-7 from=42-garden to=53-pontiff}
- **Look for:** the Battlemage Band in the castle and the fourth fragment on the mountain.
- **Equip if found:** [Battlemage Band](step:44-castle-2-altar), [Tempest Staff](step:46-archdragon-1-steel), [Scholar Ring](step:48-archives-1-scholar), [Hurricane](step:51-shrine-4-volaris), [Shell of Asmodeus](step:51-shrine-4-shells).
- **Swap when:** you own the Battlemage Band. It replaces the Ring of Manipulation for good.
- **Keep:** the [fourth Divine Fragment](step:47-archdragon-2-fragment), 14 Titanite Scales and one Titanite Slab.
- **Leave:** the second Lion Knight Axe. One is enough.
::::

::::loot{#storm-battlemage-loot-8 from=54-ariandel-1 to=65-shrine-5}
- **Look for:** the last two fragments. One is in the painted world, one in the ash desert at the end.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy), then the [Divine Blade](step:64-gael-divine-blade).
- **Swap when:** the Divine Blade is forged. It goes in the first place, and the axe into the box.
- **Keep:** the [fifth fragment](step:56-ariandel-3-fragment), the [sixth](step:64-gael-fragment) and **20,000 souls**.
- **Leave:** Life Ring, unless you die in one hit.
::::

::::loot{#storm-battlemage-loot-9 from=66-statues-1 to=71-ending-1}
- **Look for:** Remains. Each one buys Metallic Titanite for the blade.
- **Equip if found:** [Tempest Lance](step:68-farm-1-sages), from 45 Intelligence.
- **Swap when:** a boss lies down often. Then Tempest Lance replaces Vortex.
- **Keep:** the blade. It travels with you to the next playthrough.
::::

::::loot{#storm-battlemage-loot-10 from=72-r2-start to=86-r2-kiln}
- **Look for:** rings, and Storm Debris for the last wind spells.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring), [Shell of Malphas](step:77-r2-farron-malphas), [Storm's Eye](step:84-r2-farm-2-sages).
- **Swap when:** you cast more than you swing. Then Malphas replaces Asmodeus.
- **Leave:** the storm weapons at the altar, except for the collection. None beats the blade.
::::

::::loot{#storm-battlemage-loot-11 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing. The build is complete.
- **Equip if found:** nothing new.
- **Swap when:** you reach 55 Intelligence. Storm's Eye may then replace Hurricane.
- **Keep:** your flasks for the last four bosses.
::::

::::note{#storm-battlemage-note-01-cemetery-character for=01-cemetery-character}
- Choose **Battlemage**. The axe and the staff last you a long way.
- Any burial gift works. **Alchemy Reagents** are a good pick.
::::

::::note{#storm-battlemage-note-01-cemetery-boss for=01-cemetery-boss}
- Hold the axe in both hands (**Y**). You do a tenth less than usual here.

:::plan
- Repulse throws nothing at him from afar. Keep it for when he has you against a wall.
:::
::::

::::note{#storm-battlemage-note-02-firelink-schools for=02-firelink-schools}
- Your teacher is **Volaris**. Buy nothing from him today: what you start with is better.
::::

::::note{#storm-battlemage-note-02-firelink-level for=02-firelink-level}
- **Intelligence 20** first, then **Vigor 18**.
::::

::::note{#storm-battlemage-note-02-firelink-sword-master for=02-firelink-sword-master}
- Possible at level 18, but hard. Come back after the High Wall if he kills you twice.
::::

::::note{#storm-battlemage-note-04-high-wall-2-plaza for=04-high-wall-2-plaza}
- **The first of six Divine Fragments.** The best weapon of this build needs all six. They must come from **this** playthrough.
::::

::::note{#storm-battlemage-note-05-vordt-boss for=05-vordt-boss}
- Axe in both hands, no weapon spell. He resists nothing you have.
::::

::::note{#storm-battlemage-note-05-vordt-spend for=05-vordt-spend}
- The axe first: **2 Twinkling Titanite** for +1, 3 for +2. Then levels.
::::

::::note{#storm-battlemage-note-07-settlement-2-giant for=07-settlement-2-giant}
- Put the **Forossan Sages** badge on. Faster casting, and storm enemies may drop Storm Debris for you.
::::

::::note{#storm-battlemage-note-07-settlement-2-eden for=07-settlement-2-eden}
- She drops the staff you already hold. Kill her for the collection, not for the build.
::::

::::note{#storm-battlemage-note-07-settlement-2-scythe for=07-settlement-2-scythe}
- The **Forossan Scroll** here opens your real spell list. Don't skip it.
::::

::::note{#storm-battlemage-note-09-shrine-1-tomes for=09-shrine-1-tomes}
- Give Volaris the **Forossan Scroll** before you spend anything.
::::

::::note{#storm-battlemage-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
- Buy first: **Magic Weapon** (2,000) from Orbeck. Then, from Volaris, [Air Blade](db:spells/spell-air-blade) for **5,000**. It isn't on this step's list, but he sells it once he has the scroll.
- **Gust** and the other five can wait until you have souls to spare.
::::

::::note{#storm-battlemage-note-09-shrine-1-fire-earth for=09-shrine-1-fire-earth}
- Nothing here is for you. Leave it open.
::::

::::note{#storm-battlemage-note-09-shrine-1-faith for=09-shrine-1-faith}
- Nothing here is for you. Leave it open.
::::

::::note{#storm-battlemage-note-09-shrine-1-tool for=09-shrine-1-tool}
- Give the staff **3 Glimmering Dust** for +1 and stop. A better staff comes in Part 22.
::::

::::note{#storm-battlemage-note-09-shrine-1-weapon for=09-shrine-1-weapon}
- All **Twinkling Titanite** goes into the axe. Keep **Titanite Scales** and plain shards: other weapons need them.
::::

::::note{#storm-battlemage-note-09-shrine-1-infuse for=09-shrine-1-infuse}
- Your axe can't be infused. Skip this.
::::

::::note{#storm-battlemage-note-12-sage-boss for=12-sage-boss}
- **Axe and wind only.** This boss takes off 40% of all magic, so leave Magic Weapon out.
::::

::::note{#storm-battlemage-note-14-catacombs-swordsman for=14-catacombs-swordsman}
- Repulse gives you the gap you need when he won't stop swinging.
::::

::::note{#storm-battlemage-note-15-wolnir-boss for=15-wolnir-boss}
- Cast **Magic Weapon** on the axe before you go in. Magic does a fifth **more** here, steel a fifth less.
- Repulse is risky: a burst of his own often follows when he winds up slowly. Walk away instead.
::::

::::note{#storm-battlemage-note-16-caimar-boss for=16-caimar-boss}
- Axe without a weapon spell. Magic loses a quarter.
::::

::::note{#storm-battlemage-note-17-cathedral-1-spend for=17-cathedral-1-spend}
- **Vortex** first, if you have 25 Intelligence and 5,000 souls. Then levels.
::::

::::note{#storm-battlemage-note-18-cathedral-2-evangelist for=18-cathedral-2-evangelist}
- Fight with the axe in both hands. Nothing about this build changes the fight.
::::

::::note{#storm-battlemage-note-19-deacons-boss for=19-deacons-boss}
- Air Blade or Vortex into the crowd, then the axe on the one that glows.
::::

::::note{#storm-battlemage-note-21-farron-2-knight for=21-farron-2-knight}
- Plain axe. He takes full damage from steel, and a little less from magic.
::::

::::note{#storm-battlemage-note-22-farron-3-azal for=22-farron-3-azal}
- **Azal's Staff** is your staff from now on. Put your next Glimmering Dust here.
::::

::::note{#storm-battlemage-note-22-farron-3-demon for=22-farron-3-demon}
- Cast **Magic Weapon** on the axe. He takes off 40% of steel and 25% of magic.
::::

::::note{#storm-battlemage-note-23-watchers-boss for=23-watchers-boss}
- Cast **Magic Weapon** on the axe. They take a fifth **more** from magic.

:::plan
- Cast it again at the start of the second part, while the blood flows. Vortex hits all of them when they stand together.
:::
::::

::::note{#storm-battlemage-note-24-shrine-2-level for=24-shrine-2-level}
- Strength stays at 18. You need **13 Dexterity** and **25 Intelligence** today.
::::

::::note{#storm-battlemage-note-24-shrine-2-weapon for=24-shrine-2-weapon}
- Axe to **+4** and stop. Plain titanite goes into the **Claymore**, all of it.
::::

::::note{#storm-battlemage-note-24-shrine-2-infuse for=24-shrine-2-infuse}
- Infuse the **Claymore**, not the axe. Buy **Giant's Coal** (1,000) and a **Crystal Gem** (2,500).
- It now deals pure magic and grows with Intelligence. This comes before any spell.
::::

::::note{#storm-battlemage-note-24-shrine-2-tool for=24-shrine-2-tool}
- Raise **Azal's Staff**. +2 takes 8 Glimmering Dust in all.
- Short of Dust? Wear the **Forossan Survivors** badge for a while. Enemies can then drop it.
::::

::::note{#storm-battlemage-note-24-shrine-2-orbeck for=24-shrine-2-orbeck}
- **Great Magic Weapon** (3,000) is the one you want. Cast it from 30 Intelligence. The rest waits.
::::

::::note{#storm-battlemage-note-24-shrine-2-volaris for=24-shrine-2-volaris}
- **Vortex** (5,000) before anything else here, if you don't own it yet.
::::

::::note{#storm-battlemage-note-25-patches-badge for=25-patches-badge}
- 5% more physical weapon damage. Wear it only if you hardly cast.
::::

::::note{#storm-battlemage-note-26-lake-1-demon for=26-lake-1-demon}
- Either weapon. He takes off a fifth of steel and of magic alike.
::::

::::note{#storm-battlemage-note-28-lake-3-boss for=28-lake-3-boss}
- **Crystal Claymore.** He takes a fifth **more** from magic and a fifth less from steel.
::::

::::note{#storm-battlemage-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
- Three more slots for 25,000 souls. **Not now**: three slots are enough, and your weapons need the souls.
::::

::::note{#storm-battlemage-note-31-irithyll-3-pontiff-knight for=31-irithyll-3-pontiff-knight}
- Axe in both hands. Vortex when he charges up the stairs.
::::

::::note{#storm-battlemage-note-31-irithyll-3-fragment for=31-irithyll-3-fragment}
- **Divine Fragment number two.** Don't leave this area without it.
::::

::::note{#storm-battlemage-note-32-irithyll-4-moonlight for=32-irithyll-4-moonlight}
- You can use this blade, and it is good. But it eats Twinkling Titanite, which the axe needs. Trade for it only for the collection, and not before **Darkmoon Blade**.
::::

::::note{#storm-battlemage-note-32-irithyll-4-darkmoon-blade for=32-irithyll-4-darkmoon-blade}
- **Your best weapon spell.** It wants 40 Intelligence, so you cast it from about level 69. Get it today all the same if you have the 5 Proofs.
::::

::::note{#storm-battlemage-note-34-dungeon-2-handin for=34-dungeon-2-handin}
- Give Volaris the **Tempest Scroll**. Buy nothing yet: weapons come first in Part 40.
::::

::::note{#storm-battlemage-note-36-labyrinth-champion for=36-labyrinth-champion}
- Axe or crystal sword, no big spells. Strong spells may crash the game in the maze.
::::

::::note{#storm-battlemage-note-36-labyrinth-fragment for=36-labyrinth-fragment}
- **Divine Fragment number three.**
::::

::::note{#storm-battlemage-note-37-yhorm-boss for=37-yhorm-boss}
- Use the sword from his hall once, as the step says, to bring him down. Then fight on with the axe and overhead blows. Sweeping cuts lose 40%.
::::

::::note{#storm-battlemage-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
- **Crystal Claymore.** Magic does full damage, steel a fifth less.
::::

::::note{#storm-battlemage-note-39-aldrich-boss for=39-aldrich-boss}
- **Axe**, no weapon spell. He takes off 40% of all magic. Stay close in front of him, where he rarely casts.
::::

::::note{#storm-battlemage-note-40-shrine-3-plan for=40-shrine-3-plan}
- Your order: **Claymore to +8**, axe to **+5**, staff to **+3**, Shell or Ring of Valor. Spells come last.
::::

::::note{#storm-battlemage-note-40-shrine-3-weapon for=40-shrine-3-weapon}
- **6 Chunks** for the Claymore, and the **Titanite Slab** from the maze for the axe. Never put Metallic Titanite into the axe. The Divine Blade needs it.
::::

::::note{#storm-battlemage-note-40-shrine-3-tool for=40-shrine-3-tool}
- **+3** takes 15 Glimmering Dust in all, **+4** takes 24. What lies on the ground reaches +2, and a few drops make it +3. That is enough. For more, wear the **Forossan Survivors** badge.
- Stop at **+4**. Keep the Remains for the Divine Blade.
::::

::::note{#storm-battlemage-note-40-shrine-3-shells for=40-shrine-3-shells}
- None of these four is for you. **Anse Syen** (magic) is the best of them if you like the crystal sword. Your own Shell comes in Part 51.
::::

::::note{#storm-battlemage-note-40-shrine-3-altar-giants for=40-shrine-3-altar-giants}
- The **Ring of Valor** is yours: 7.5% more physical attack.
::::

::::note{#storm-battlemage-note-40-shrine-3-altar-storm for=40-shrine-3-altar-storm}
- **Storm Front** needs 40 Intelligence and stands still while it works. Trade for the collection later.
::::

::::note{#storm-battlemage-note-41-dancer-boss for=41-dancer-boss}
- **Axe**, held in both hands. Magic loses almost a third here.
::::

::::note{#storm-battlemage-note-42-garden-boss for=42-garden-boss}
- Either weapon. Steel and magic both lose a fifth.
::::

::::note{#storm-battlemage-note-44-castle-2-boss for=44-castle-2-boss}
- **Crystal Claymore**, with a weapon spell on it. Magic does a tenth more. After his big slam he takes still less from steel, but not from magic.
::::

::::note{#storm-battlemage-note-44-castle-2-altar for=44-castle-2-altar}
- **Battlemage Band**: 15% more physical damage. Wear it with the axe, and later with the Divine Blade.
::::

::::note{#storm-battlemage-note-45-untended-boss for=45-untended-boss}
- **Crystal Claymore.** Steel loses a quarter, magic gains a tenth. Don't cast from afar at the second enemy: she runs at you when you do.
::::

::::note{#storm-battlemage-note-46-archdragon-1-boss for=46-archdragon-1-boss}
- **Crystal Claymore**, both hands. Steel loses **40%**, magic gains 15%.
::::

::::note{#storm-battlemage-note-46-archdragon-1-trade for=46-archdragon-1-trade}
- The greataxe wants 40 Strength. Trade for the collection, and keep every **Titanite Scale** away from it.
::::

::::note{#storm-battlemage-note-47-archdragon-2-fragment for=47-archdragon-2-fragment}
- **Divine Fragment number four.**
::::

::::note{#storm-battlemage-note-47-archdragon-2-boss for=47-archdragon-2-boss}
- **Crystal Claymore** with **Darkmoon Blade**. Neither part of this boss resists magic or steel.
::::

::::note{#storm-battlemage-note-47-archdragon-2-trade for=47-archdragon-2-trade}
- **Faraam's Fury** is a wind spell you can cast (35 Intelligence). Vortex costs less focus, so this is for variety.
::::

::::note{#storm-battlemage-note-49-archives-2-sage for=49-archives-2-sage}
- **Axe.** Casters like him shrug off magic.
::::

::::note{#storm-battlemage-note-50-princes-boss for=50-princes-boss}
- **Crystal Claymore** first, **axe** for the second part. The first resists steel a little, the second takes off 40% of magic.
::::

::::note{#storm-battlemage-note-51-shrine-4-ten for=51-shrine-4-ten}
- The **Claymore** is the weapon for +10. It is an ordinary sword, so plain titanite does it. Keep **one Titanite Slab** aside for the Divine Blade.
::::

::::note{#storm-battlemage-note-51-shrine-4-shells for=51-shrine-4-shells}
- **Shell of Asmodeus** first: 12% more weapon damage with every weapon you own.
::::

::::note{#storm-battlemage-note-51-shrine-4-infuse for=51-shrine-4-infuse}
- Never put your Claymore in this row. Use the Dagger.
::::

::::note{#storm-battlemage-note-51-shrine-4-volaris for=51-shrine-4-volaris}
- Your first two: **Lion Knight's Gambit** and **Hurricane**, 8,000 each. Tornado and the rest are for the collection.
::::

::::note{#storm-battlemage-note-51-shrine-4-orbeck for=51-shrine-4-orbeck}
- You own Darkmoon Blade, so even **Crystal Magic Weapon** is only for the collection.
::::

::::note{#storm-battlemage-note-53-pontiff-boss for=53-pontiff-boss}
- **Axe**, no magic. He takes off 30% of magic and little or nothing of plain hits. Keep half your flasks: he fills his bar again for the last part.
::::

::::note{#storm-battlemage-note-54-ariandel-1-ready for=54-ariandel-1-ready}
- Pack the Claymore **and** the axe. This world has enemies for both.
::::

::::note{#storm-battlemage-note-55-ariandel-2-duelist for=55-ariandel-2-duelist}
- Either weapon. Repulse buys you room to drink.
::::

::::note{#storm-battlemage-note-56-ariandel-3-boss for=56-ariandel-3-boss}
- **Crystal Claymore** for the man, who takes off 30% of plain hits. **Axe** for the wolf, who resists magic more.
- The wolf comes only when the man is almost dead. Save Darkmoon Blade until about a quarter of his bar is left.
::::

::::note{#storm-battlemage-note-56-ariandel-3-fragment for=56-ariandel-3-fragment}
- **Divine Fragment number five.** One left, in the far end of the second expansion.
::::

::::note{#storm-battlemage-note-57-friede-boss for=57-friede-boss}
- **Crystal Claymore** with **Darkmoon Blade**. She resists neither magic nor steel.

:::plan
- Cast again in both pauses between the parts. 60 seconds won't cover a whole part.
- Keep wind spells out of the later parts: she runs at you when you cast from in front.
:::
::::

::::note{#storm-battlemage-note-58-dreg-1-lily for=58-dreg-1-lily}
- **Crystal Claymore.** Steel loses a fifth.
::::

::::note{#storm-battlemage-note-59-dreg-2-boss for=59-dreg-2-boss}
- **Crystal Claymore** with **Darkmoon Blade**. Magic loses a fifth, steel almost a third.
::::

::::note{#storm-battlemage-note-60-ringed-1-champion for=60-ringed-1-champion}
- Spend your levels on **Strength** from here on. You need **25** in Part 64.
::::

::::note{#storm-battlemage-note-61-ringed-2-dragon for=61-ringed-2-dragon}
- **Crystal sword.** He takes 40% off magic, and more off your axe. Save focus: no weapon spell.
::::

::::note{#storm-battlemage-note-62-midir-ready for=62-midir-ready}
- **Your hardest fight.** Magic loses 40%, your axe 60% or more. So take the **Crystal Claymore** and its rings. Nearly all flasks red, one or two blue for Darkmoon Blade.
::::

::::note{#storm-battlemage-note-62-midir-boss for=62-midir-boss}
- **Crystal Claymore** with **Darkmoon Blade**, on the **head** only. Leave the wind spells at home.

:::plan
- Hits on the head count double. Hit once after each breath and run back in front of him.
- You can also leave him for after Part 65 and come back with the Divine Blade.
:::
::::

::::note{#storm-battlemage-note-63-euclus-boss for=63-euclus-boss}
- **Crystal Claymore** with **Darkmoon Blade**. He takes off about a third of everything.
- Stay in front of him. He grabs whoever stays at his side or back.
::::

::::note{#storm-battlemage-note-64-gael-fragment for=64-gael-fragment}
- **Divine Fragment number six.** Keep **20,000 souls** from here on.
::::

::::note{#storm-battlemage-note-64-gael-boss for=64-gael-boss}
- **Crystal Claymore** with **Darkmoon Blade**. Magic loses 35%, steel a little more.
::::

::::note{#storm-battlemage-note-64-gael-divine-blade for=64-gael-divine-blade}
- **This is what you saved for.** 25 Strength, 15 Dexterity, 35 Intelligence. At +0 it already beats your axe at +5.
- The fragments don't come back in later playthroughs for this. Don't start the next one without the blade.
::::

::::note{#storm-battlemage-note-65-shrine-5-plan for=65-shrine-5-plan}
- Your order: **Divine Blade to +4** and **+5**, its Metallic Titanite, then Ludleth's rings. Your staff and the spells come last.
::::

::::note{#storm-battlemage-note-65-shrine-5-weapon for=65-shrine-5-weapon}
- The **Divine Blade** takes **14 Titanite Scales** to +4 and a **Slab** for +5.
- It doesn't stop there: 3 **Metallic Shards**, 3 **Large** ones, 2 **Chunks** and 1 **Metallic Slab** take it to **+10**. Greirat trades them for Remains.
::::

::::note{#storm-battlemage-note-65-shrine-5-tool for=65-shrine-5-tool}
- Last of all. The blade needs the same Remains. Stop wherever the rest runs out.
::::

::::note{#storm-battlemage-note-66-statues-1-check for=66-statues-1-check}
- Divine Blade for all of these. The crystal sword stays as the second weapon.
::::

::::note{#storm-battlemage-note-66-statues-1-wolnir for=66-statues-1-wolnir}
- Darkmoon Blade on your weapon. Magic does a fifth more.
::::

::::note{#storm-battlemage-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
- Darkmoon Blade. Magic does a fifth more here.
::::

::::note{#storm-battlemage-note-66-statues-1-demon-king for=66-statues-1-demon-king}
- **Crystal Claymore** or the blade with Darkmoon Blade. Steel alone loses a fifth.
::::

::::note{#storm-battlemage-note-67-statues-2-armour for=67-statues-2-armour}
- **Crystal Claymore** with Darkmoon Blade. Steel loses 40% here, so even your big blade is no better.
::::

::::note{#storm-battlemage-note-67-statues-2-midir for=67-statues-2-midir}
- Divine Blade on the head. Much quicker than the first time.
::::

::::note{#storm-battlemage-note-67-statues-2-spend for=67-statues-2-spend}
- Every **Remains** from these fights goes to Greirat for **Metallic Titanite**, until the Divine Blade is at **+10**.
::::

::::note{#storm-battlemage-note-68-farm-1-sages for=68-farm-1-sages}
- **Tempest Lance** (45 Intelligence) is a spell you will really use. Farm this altar first.
::::

::::note{#storm-battlemage-note-69-kiln-boss for=69-kiln-boss}
- **Divine Blade** with **Darkmoon Blade**. Nothing here resists steel or magic.
::::

::::note{#storm-battlemage-note-70-rekindled-watcher for=70-rekindled-watcher}
- **Darkmoon Blade** on the blade. Magic does a fifth more.
::::

::::note{#storm-battlemage-note-70-rekindled-yhorm for=70-rekindled-yhorm}
- Divine Blade in both hands. Sweeping cuts lose 40%, so use the overhead swings.
::::

::::note{#storm-battlemage-note-71-ending-1-souls for=71-ending-1-souls}
- Spend the rest on **Intelligence**.
::::

::::note{#storm-battlemage-note-72-r2-start-plan for=72-r2-start-plan}
- Carry on with the Divine Blade. You don't collect fragments again.
::::

::::note{#storm-battlemage-note-72-r2-start-guardian for=72-r2-start-guardian}
- Divine Blade with Darkmoon Blade. Magic does a tenth more.
::::

::::note{#storm-battlemage-note-72-r2-start-boss for=72-r2-start-boss}
- Divine Blade. Nothing is resisted.
::::

::::note{#storm-battlemage-note-73-r2-settlement-sage for=73-r2-settlement-sage}
- Blade without Darkmoon. Magic loses 40%.
::::

::::note{#storm-battlemage-note-73-r2-settlement-demon for=73-r2-settlement-demon}
- Blade with **Darkmoon Blade**. Steel loses 40%, magic only 25%.
::::

::::note{#storm-battlemage-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
- Darkmoon Blade on the blade. Magic does a fifth more.
::::

::::note{#storm-battlemage-note-74-r2-catacombs-demon for=74-r2-catacombs-demon}
- Darkmoon Blade on the blade. Magic does a fifth more, and the wind spells only lose a fifth.
::::

::::note{#storm-battlemage-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
- Hurricane or Vortex into the crowd, the blade for the glowing one.
::::

::::note{#storm-battlemage-note-76-r2-graves-boss for=76-r2-graves-boss}
- Darkmoon Blade on the blade. Steel alone loses a quarter.
::::

::::note{#storm-battlemage-note-77-r2-farron-malphas for=77-r2-farron-malphas}
- **Yours.** 10% more physical damage and faster casting in one ring. Trade for this before Vepar.
::::

::::note{#storm-battlemage-note-77-r2-farron-boss for=77-r2-farron-boss}
- Darkmoon Blade on the blade. Magic does a fifth more.
::::

::::note{#storm-battlemage-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
- Darkmoon Blade on the blade. Magic does full damage, steel loses a fifth.
::::

::::note{#storm-battlemage-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
- Blade without Darkmoon. Magic loses 40%.
::::

::::note{#storm-battlemage-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
- The hall's own sword once, to bring him down. Then the Divine Blade with overhead swings.
::::

::::note{#storm-battlemage-note-81-r2-castle-dancer for=81-r2-castle-dancer}
- Blade without Darkmoon. Magic loses almost a third.
::::

::::note{#storm-battlemage-note-82-r2-archives-princes for=82-r2-archives-princes}
- Darkmoon Blade for the first part only. The second takes off 40% of magic.
::::

::::note{#storm-battlemage-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
- Blade without Darkmoon. Magic loses 30%.
::::

::::note{#storm-battlemage-note-84-r2-farm-2-sages for=84-r2-farm-2-sages}
- **Storm's Eye** needs 55 Intelligence. You can cast it in the third playthrough, so trade for it now.
::::

::::note{#storm-battlemage-note-85-r2-farm-3-sages for=85-r2-farm-3-sages}
- For the collection. None of these weapons beats your blade.
::::

::::note{#storm-battlemage-note-86-r2-kiln-boss for=86-r2-kiln-boss}
- Divine Blade with Darkmoon Blade. Cast again between the two parts.
::::

::::note{#storm-battlemage-note-87-r3-start-vordt for=87-r3-start-vordt}
- Divine Blade. Nothing is resisted.
::::

::::note{#storm-battlemage-note-87-r3-start-wolnir for=87-r3-start-wolnir}
- Darkmoon Blade on the blade. Magic does a fifth more.
::::

::::note{#storm-battlemage-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
- Darkmoon Blade on the blade. Hurricane when they stand together.
::::

::::note{#storm-battlemage-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
- Blade without Darkmoon. Magic loses 40%.
::::

::::note{#storm-battlemage-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
- The hall's own sword once, then the Divine Blade.
::::

::::note{#storm-battlemage-note-90-r3-castle-dancer for=90-r3-castle-dancer}
- Blade without Darkmoon.
::::

::::note{#storm-battlemage-note-90-r3-castle-princes for=90-r3-castle-princes}
- Darkmoon Blade for the first part, plain steel for the second.
::::

::::note{#storm-battlemage-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
- Blade without Darkmoon.
::::

::::note{#storm-battlemage-note-92-r3-kiln-boss for=92-r3-kiln-boss}
- The last one. Divine Blade with Darkmoon Blade, and **Storm's Eye** if you reached 55 Intelligence.
::::
