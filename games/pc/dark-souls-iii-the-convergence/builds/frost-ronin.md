---
id: frost-ronin
title: "Frost ronin"
summary: "A long scythe, later a pale katana, and a cold black flame in the other hand. Each freeze tears off a piece of health, and your dark hits clear the frost so that you can freeze again. Great against anything that can be frozen, plain and slower against the bosses that can't. Needs two casting stats, so the damage comes late. Worked out from the mod's own numbers, not yet played."
sources:
  - { title: "Cryomancer build video for version 1.6.3. The idea of frost with a melee weapon; stats and stages here are ours", url: "https://www.youtube.com/watch?v=2Py0XF0MIX4" }
  - { title: "The Convergence Mod Wiki: Cryomancer. School and spells, written before 2.2.1", url: "https://the-convergence-mod.wikidot.com/cryomancer" }
online: "Level 34 with Oblivion. Full plan at level 78 with White Mist"
stages:
  - { id: early, title: "Frost scythe", from: "level 18" }
  - { id: oblivion, title: "Freeze and burst", from: "goal:frost-ronin-goal-oblivion" }
  - { id: mist, title: "White Mist", from: "goal:frost-ronin-goal-white-mist" }
  - { id: late, title: "Later playthroughs", from: "level 106" }
goals:
  - id: frost-ronin-goal-frost-orb
    kind: item
    target: "[Frost Orb](db:spells/spell-frost-orb) from Einar"
    by: "09-shrine-1"
    unlocks: "Frost from a distance. You can learn it from the first visit"
    steps: []
  - id: frost-ronin-goal-oblivion
    kind: item
    target: "[Oblivion](db:spells/spell-oblivion) and [Black Flame](db:spells/spell-black-flame), with 17 Intelligence and 17 Faith"
    by: "15-wolnir"
    unlocks: "The whole rhythm of the build: freeze, mark, burst, freeze again"
    steps: []
  - id: frost-ronin-goal-scythe
    kind: other
    target: "**Pontiff Knight Great Scythe** at +4"
    by: "19-deacons"
    unlocks: "As far as your scythe goes without a slab"
    steps: []
  - id: frost-ronin-goal-magic-sword
    kind: item
    target: "An **Essence Broadsword**, +5 if your shards allow"
    by: "21-farron-2"
    unlocks: "An answer to enemies that resist darkness"
    steps: [frost-ronin-magic-sword]
  - id: frost-ronin-goal-void-flame
    kind: other
    target: "[Void Flame](db:weapons/weapon-void-flame) at +4"
    by: "40-shrine-3"
    unlocks: "A stronger flame for every spell you own"
    steps: []
  - id: frost-ronin-goal-white-mist
    kind: item
    target: "[White Mist](db:weapons/weapon-white-mist) at +4"
    by: "54-ariandel-1"
    unlocks: "A dark katana with frost in its skill, the weapon for the rest of the game"
    steps: []
gear:
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "**Pontiff Knight Great Scythe**, +4 by the end of the Cathedral", via: "You start with it", fallback: "None needed" }
      - { stage: oblivion, item: "Pontiff Knight Great Scythe +4", via: "You have it", fallback: "The same at a lower level. Feed it before anything else" }
      - { stage: mist, item: "[White Mist](db:weapons/weapon-white-mist) +4, later +10 (15 Dexterity, 15 Intelligence, 15 Faith)", via: "step:54-ariandel-1-white-mist", fallback: "The scythe at +5" }
      - { stage: late, item: "White Mist +10", via: "step:54-ariandel-1-white-mist", fallback: "The scythe at +10. It is only a little weaker" }
  - slot: "Second right-hand place"
    tiers:
      - { stage: early, item: "Plain **Broadsword** +3, kept ready for its magic gem (10 Strength, 10 Dexterity)", via: "step:03-high-wall-1-house", fallback: "Empty. A light load helps you more" }
      - { stage: oblivion, item: "**Essence Broadsword**, +5 in the swamp, +8 in the castle", via: "step:frost-ronin-magic-sword", fallback: "The scythe with [Living Flame Arc](db:spells/spell-living-flame-arc) on it" }
      - { stage: mist, item: "Essence Broadsword +10", via: "step:51-shrine-4-ten", fallback: "The same at +9" }
      - { stage: late, item: "Essence Broadsword +10", via: "step:51-shrine-4-ten", fallback: "The same at +9" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "**Dark Flame** +2", via: "You start with it", fallback: "None needed" }
      - { stage: oblivion, item: "[Void Flame](db:weapons/weapon-void-flame) +4", via: "step:34-dungeon-2-void-flame", fallback: "Dark Flame +4" }
      - { stage: mist, item: "Void Flame +5 and higher", via: "step:65-shrine-5-tool", fallback: "The same at +4" }
      - { stage: late, item: "Void Flame +10", via: "step:59-dreg-2-pool", fallback: "The same at +5" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The Follower clothes you start in", via: "You wear them", fallback: "Any light pieces that keep you under 70% weight" }
      - { stage: mist, item: "The heaviest pieces that still keep you under 70% with both weapons", via: "What you own by then", fallback: "What you wear now" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Deep Ring](db:rings/ring-deep-ring), [Ring of Favor](db:rings/ring-ring-of-favor), [Saint's Ring](db:rings/ring-saints-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:09-shrine-1-ring", fallback: "The rings you have. None of them is a must" }
      - { stage: oblivion, item: "[Shell of Polarri](db:rings/ring-shell-of-polarri), [Ring of Manus](db:rings/ring-ring-of-manus), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Saint's Ring](db:rings/ring-saints-ring)", via: "step:30-irithyll-2-manus-ring", fallback: "[Nether Ring](db:rings/ring-nether-ring) until you have the Ring of Manus" }
      - { stage: mist, item: "[Shell of Polarri](db:rings/ring-shell-of-polarri), [Ring of Manus](db:rings/ring-ring-of-manus), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Darkmoon Ring](db:rings/ring-darkmoon-ring)", via: "step:30-irithyll-2-darkmoon-ring", fallback: "[Saint's Ring](db:rings/ring-saints-ring) for one slot instead of three, [Ring of Favor](db:rings/ring-ring-of-favor) for any other missing one" }
      - { stage: late, item: "The same. [Life Ring+1](db:rings/ring-life-ring-plus-1) in place of the Ring of Manus if you die too often", via: "step:72-r2-start-ring", fallback: "The plain Life Ring" }
  - slot: "Badge"
    tiers:
      - { stage: early, item: "[Children of Velka](db:rings/ring-children-of-velka): faster casting, and enemies drop the stones for your flame", via: "step:02-firelink-badges", fallback: "None needed. It costs nothing" }
      - { stage: mist, item: "[Forlorn Dissenters](db:rings/ring-forlorn-dissenters): 5% more dark, and Frozen Tears", via: "step:54-ariandel-1-badge", fallback: "[Aldrich Faithful](db:rings/ring-aldrich-faithful) gives the same 5%" }
---

::::play{#frost-ronin-play}
- **The idea:** hit until the enemy freezes. That takes about 5% of its full health at once. Oblivion and your black flames clear the frost, so you can freeze it again soon. By the mod's numbers a frozen enemy doesn't take more damage from your other hits. To be confirmed while playing.
- **Start:** choose the class **Forlorn Soldier** and the gift **Alchemy Reagents**. You begin with the **Pontiff Knight Great Scythe**, the **Dark Flame**, [Frost Form](db:spells/spell-frost-form) and the [Deep Ring](db:rings/ring-deep-ring).
- **Hotbar:** scythe in the right hand, Dark Flame in the left. **LB** casts. The up button on the D-pad changes the spell, the right button changes the weapon.
- **In a fight:** the scythe reaches far. Hit with its end, not from close up. One swing, roll, one swing.
- **Both hands:** **Y** holds the scythe in both hands for harder hits and its skill. Press it again before you cast.
- **Positioning and defence:** no shield. Keep the distance at which your scythe just reaches, and roll past a swing instead of away from it.
- **Flasks:** FP comes back by itself. One Ashen Estus is enough until you own Oblivion, then take two.
- **Load:** stay under **70%**. Take off armour first.
- **Your stones:** the scythe, and later the katana, eat Twinkling Titanite. Ordinary titanite is free for a magic Broadsword.
- **Is it strong?** In the middle of the game, yes. Early you have thin health and one weak spell. About a third of the bosses can't be frozen at all, and there you are just a scythe fighter with good spells.
::::

::::play{#frost-ronin-play-early stage=early}
- **Hotbar:** Frost Form, then [Frost Orb](db:spells/spell-frost-orb) as soon as you can pay 2,000 souls. Later [Ice Burst](db:spells/spell-ice-burst).
- **In a fight:** [Frost Form](db:spells/spell-frost-form) puts a cold aura round you. Cast it, then stay close with the scythe: both fill the same bar. Frost Orb starts the bar from far away.
- **After the freeze:** stay patient. The freeze has already taken its piece of health, and the enemy still hits as hard as before.
- **Bosses:** :spoiler[the Watchdog, the Deacons and the Abyss Watchers] freeze quickly. :spoiler[Vordt] never does, but he is weak to dark, and your scythe is dark.
- **Positioning and defence:** scythes are slow. If an enemy is faster than you, let it swing first.
- **Watch out for:** narrow rooms. The long blade gets stuck on walls. Use the Broadsword there.
- **The weak stretch:** levels 18 to 34. You need health, and your spells wait for 17 and 17.
::::

::::play{#frost-ronin-play-oblivion stage=oblivion}
- **Hotbar:** Frost Orb, [Oblivion](db:spells/spell-oblivion), [Black Flame](db:spells/spell-black-flame). A fourth slot takes [Black Fire Orb](db:spells/spell-black-fire-orb).
- **In a fight:** freeze the enemy with the scythe. Cast **Oblivion** on it: while the black flames circle it, it takes 10 to 20% more dark damage, and its frost is cleared, so the bar can fill again. Add **Black Flame** at arm's length in that moment. This works by the mod's numbers; nobody has timed it in play.
- **Cheap version:** Oblivion costs 200 FP, Black Flame 350. Low on FP? Oblivion and two swings do fine.
- **Bosses:** the :spoiler[Dancer], the :spoiler[Beheaded Knight] and :spoiler[Yhorm] are weak to dark. Of the three, only the :spoiler[Beheaded Knight] can be frozen, and slowly.
- **Bosses, magic sword:** :spoiler[the Royal Darkwraith, the Abyss Watchers, the Old Demon King, the wyvern on the steps, the Consumed King, the Dragonslayer Armour, and Lilianne with the Vessel]. Put [Living Flame Arc](db:spells/spell-living-flame-arc) on the **Essence Broadsword** for them, if you own it: 80 more magic damage for 60 seconds.
- **A wall for both:** :spoiler[Aldrich]. Scythe with a fire resin, and patience.
- **Positioning and defence:** Black Flame needs you very close. Cast it only into a long recovery, never to trade.
- **Watch out for:** two stats grow at once, so you are weaker than others until about level 60. Use Embers.
::::

::::play{#frost-ronin-play-mist stage=mist}
- **Hotbar:** Frost Orb or [Seething Frost](db:spells/spell-seething-frost), Oblivion, Black Flame, and [Ice Spear](db:spells/spell-ice-spear) for range.
- **In a fight:** [White Mist](db:weapons/weapon-white-mist) is quicker than the scythe. Its skill sends a long frozen slash or a wave of ice: use it to start the frost, then cut. Oblivion and Black Flame follow as before.
- **Bosses:** the :spoiler[Demon Prince] takes dark in full, :spoiler[Friede] takes extra in her first and last part. :spoiler[Friede] can be frozen only in the middle part, :spoiler[Pontiff Sulyvahn] never.
- **Bosses, magic sword:** the :spoiler[Master of the Depths], the :spoiler[dragon at the church] and :spoiler[Darkeater Midir]. Hit :spoiler[Midir] on the head only: it takes double damage.
- **The slow ones:** :spoiler[Euclus] and :spoiler[Gael] take off a third of dark and magic. Oblivion helps, because it makes dark hit harder. Save half your flasks.
- **Positioning and defence:** a katana wants you closer than a scythe did. Roll into swings now.
- **Watch out for:** don't forget Oblivion's turn. Without it the enemy stays frozen until the frost runs out, and you can't freeze it again so soon.
::::

::::play{#frost-ronin-play-late stage=late}
- **Hotbar:** Seething Frost, Oblivion, Black Flame, and [Hoar Frost](db:spells/spell-hoar-frost) once you own it.
- **In a fight:** the early bosses have far more health now, so each freeze takes off more, and you go through the cycle several times in a fight. Count your stamina, not your hits.
- **Bosses:** the same split as before. Dark and frost for most, the Essence Broadsword for the :spoiler[Royal Darkwraith] and the :spoiler[Abyss Watchers].
- **Positioning and defence:** wear the plain [Ring of Steel Protection](db:rings/ring-ring-of-steel-protection) in place of the Ring of Manus if single hits kill you. It takes a quarter off physical damage. The **+1** ring takes off only an eighth.
- **Later playthroughs:** weapons, flames, spells and rings come with you. Andre's coals don't, so infuse the Broadsword before you leave the first playthrough.
- **What still grows:** White Mist gains from every point in both stats. Your flame stops at 50 in each.
::::

::::bracket{#frost-ronin-b-18-20 stage=early levels="18–20" after=06-settlement-1-gifts}
- **Attributes:** Vigor **13**. Nothing else yet.
- **Spells:** Frost Form. Then Frost Orb: you have 13 and 13 from the start.
- **Gear check:** Scythe at **+1** with your first two Twinkling Titanite, Dark Flame, Deep Ring.
- **At 20:** 13 Vigor, 14 Attunement, 10 Endurance, 12 Vitality, 8 Strength, 18 Dexterity, 13 Intelligence, 13 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-21-26 stage=early levels="21–26" after=13-yoel-kit}
- **Attributes:** Vigor **17**, then Intelligence **14** and Faith **14**.
- **Spells:** Frost Form and Frost Orb. With Saint's Ring, Ice Burst.
- **Gear check:** Scythe at **+2**, Dark Flame at **+1**, Ring of Favor, Chloranthy Ring.
- **At 26:** 17 Vigor, 14 Attunement, 10 Endurance, 12 Vitality, 8 Strength, 18 Dexterity, 14 Intelligence, 14 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-27-34 stage=early levels="27–34" after=15-wolnir-spend}
- **Attributes:** Strength **10** for the Broadsword, then Intelligence **17** and Faith **17**.
- **Spells:** Frost Orb, Oblivion, Black Flame. The third needs Saint's Ring.
- **Gear check:** Scythe at **+3**, Dark Flame at **+2**, Broadsword at **+3**, Nether Ring.
- **At 34:** 17 Vigor, 14 Attunement, 10 Endurance, 12 Vitality, 10 Strength, 18 Dexterity, 17 Intelligence, 17 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-35-43 stage=oblivion levels="35–43" after=24-shrine-2-level}
- **Attributes:** Attunement **18** for a slot, Vigor **18**, Intelligence **19**, Faith **19**.
- **Spells:** Frost Orb, Oblivion, Black Flame, Ice Burst.
- **Gear check:** Scythe at **+4**, Essence Broadsword at **+5**, [Shell of Polarri](db:rings/ring-shell-of-polarri).
- **At 43:** 18 Vigor, 18 Attunement, 10 Endurance, 12 Vitality, 10 Strength, 18 Dexterity, 19 Intelligence, 19 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-44-56 stage=oblivion levels="44–56" after=40-shrine-3-plan}
- **Attributes:** Vigor **23**, Endurance **14**, then Intelligence **21** and Faith **21**.
- **Spells:** Frost Orb, Oblivion, Black Flame, Black Fire Orb.
- **Gear check:** Scythe at **+4**, Essence Broadsword at **+6** or higher, Void Flame, Ring of Manus.
- **At 56:** 23 Vigor, 18 Attunement, 14 Endurance, 12 Vitality, 10 Strength, 18 Dexterity, 21 Intelligence, 21 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-57-78 stage=oblivion levels="57–78" after=53-pontiff-ready}
- **Attributes:** Vigor **30**, Endurance **17**, then Intelligence **27** and Faith **27**, always in step.
- **Spells:** As before.
- **Gear check:** Scythe at **+4**, Essence Broadsword at **+8** or higher, Void Flame at **+4**. Fourteen Twinkling Titanite and a slab saved.
- **At 78:** 30 Vigor, 18 Attunement, 17 Endurance, 12 Vitality, 10 Strength, 18 Dexterity, 27 Intelligence, 27 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-79-92 stage=mist levels="79–92" after=65-shrine-5-plan}
- **Attributes:** Vigor **35**, Endurance **20**, Intelligence **30**, Faith **30**.
- **Spells:** Seething Frost, Oblivion, Black Flame, Ice Spear, and Living Flame Arc for the magic sword. The Darkmoon Ring holds them all. With Saint's Ring, take four.
- **Gear check:** White Mist at **+8**, Essence Broadsword at **+10**, Chloranthy Ring+3, Darkmoon Ring.
- **At 92:** 35 Vigor, 18 Attunement, 20 Endurance, 12 Vitality, 10 Strength, 18 Dexterity, 30 Intelligence, 30 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-93-105 stage=mist levels="93–105" after=70-rekindled-ready}
- **Attributes:** Vigor **38**, Attunement **20**, Endurance **22**, Intelligence **33**, Faith **33**.
- **Spells:** As before.
- **Gear check:** White Mist at **+10**, Void Flame as high as your Remains allow.
- **At 105:** 38 Vigor, 20 Attunement, 22 Endurance, 12 Vitality, 10 Strength, 18 Dexterity, 33 Intelligence, 33 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-106-115 stage=late levels="106–115" after=86-r2-kiln-ready}
- **Attributes:** Vigor **40**, Endurance **24**, Intelligence **36**, Faith **36**.
- **Spells:** Hoar Frost joins the others.
- **Gear check:** Everything at **+10**, Darkmoon Ring.
- **At 115:** 40 Vigor, 20 Attunement, 24 Endurance, 12 Vitality, 10 Strength, 18 Dexterity, 36 Intelligence, 36 Faith, 8 Luck.
::::

::::bracket{#frost-ronin-b-116-121 stage=late levels="116–121" after=92-r3-kiln-ready}
- **Attributes:** Attunement **24** for FP, Intelligence **37**, Faith **37**.
- **Spells:** As before.
- **Gear check:** Everything from the last checkpoint. Nothing new to find.
- **At 121:** 40 Vigor, 24 Attunement, 24 Endurance, 12 Vitality, 10 Strength, 18 Dexterity, 37 Intelligence, 37 Faith, 8 Luck.
::::

::::loot{#frost-ronin-loot-1 from=00-setup to=05-vordt}
- **Look for:** Twinkling Titanite and Murky Sediment. Both feed your gear for good.
- **Equip if found:** the plain [Broadsword](step:03-high-wall-1-house), for narrow rooms, once you have 10 Strength.
- **Swap when:** nothing beats your scythe here.
- **Keep:** the first boss's soul, as the route says.
::::

::::loot{#frost-ronin-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** five more Twinkling Titanite. They take the scythe to +2.
- **Equip if found:** [Ring of Favor](step:06-settlement-1-blind-room), [Saint's Ring](step:09-shrine-1-ring).
- **Swap when:** you own Frost Orb. It takes the second slot and stays there for a long time.
- **Leave:** the [Irithyll Straight Sword](step:06-settlement-1-outrider). Take it for the list. Your scythe has the same two elements, reaches further and needs all your stones.
::::

::::loot{#frost-ronin-loot-3 from=10-road to=16-caimar}
- **Look for:** the [cold tome](step:15-wolnir-tome) in the Catacombs. It makes this build work.
- **Equip if found:** [Chloranthy Ring](step:11-woods-flooded), [Nether Ring](step:15-wolnir-nether).
- **Swap when:** you own the Nether Ring. It gives twice what the Deep Ring gives and takes its place.
- **Keep:** the **Soul of a Greater Foe** from the [named swordsman](step:14-catacombs-swordsman). It buys your best ring.
::::

::::loot{#frost-ronin-loot-4 from=17-cathedral-1 to=20-farron-1}
- **Look for:** the last Twinkling Titanite for the scythe's +4, and Large Titanite Shards for the Broadsword.
- **Equip if found:** the badge [Aldrich Faithful](step:17-cathedral-1-light), once your flame has the sediment it needs.
- **Swap when:** a fight is short and you start it with full health: then [Lloyd's Sword Ring](step:17-cathedral-1-ring) can beat the Chloranthy Ring.
- **Keep:** a second Deep Ring for the list.
::::

::::loot{#frost-ronin-loot-5 from=21-farron-2 to=25-patches}
- **Look for:** the [ashes up the ladder](step:21-farron-2-ashes). They let you make your magic sword.
- **Equip if found:** nothing for your hands here. The [Shell of Polarri](step:51-shrine-4-shells) is for sale at Ludleth's long before its step.
- **Swap when:** an enemy resists dark: the Essence Broadsword comes out.
- **Leave:** the [Dark Sword](step:21-farron-2-dark-sword) and the [Royal Dark Sword](step:21-farron-2-trade). Both need Strength you don't have.
::::

::::loot{#frost-ronin-loot-6 from=26-lake-1 to=32-irithyll-4}
- **Look for:** eight **Frozen Tears** in Irithyll. They pay for your katana, so never spend one elsewhere.
- **Equip if found:** [Ring of Manus](step:30-irithyll-2-manus-ring). Later, when 25,000 souls are easy, the [Darkmoon Ring](step:30-irithyll-2-darkmoon-ring).
- **Swap when:** you own the Ring of Manus. It takes the Nether Ring's place.
- **Leave:** the [Moonlight Greatsword](step:32-irithyll-4-moonlight). It wants 16 Strength and 26 Intelligence.
::::

::::loot{#frost-ronin-loot-7 from=33-dungeon-1 to=40-shrine-3}
- **Look for:** Murky Sediment. Your new flame eats 24.
- **Equip if found:** [Void Flame](step:34-dungeon-2-void-flame), [Dark Clutch Ring](step:33-dungeon-1-two-chests) for fights you know well.
- **Swap when:** the Void Flame is one level below the Dark Flame. It's the better tool from there.
- **Keep:** every **Titanite Slab**. The first belongs to the katana.
::::

::::loot{#frost-ronin-loot-8 from=41-dancer to=47-archdragon-2}
- **Look for:** Twinkling Titanite. Stop spending it: the katana wants fourteen.
- **Equip if found:** [Ring of Steel Protection](step:46-archdragon-1-steel) for bosses that kill you in two hits. The [Chunks](step:43-castle-1-cellar) you find go into the Essence Broadsword.
- **Swap when:** a boss resists dark. Five of the fights here ask for the Essence Broadsword.
- **Leave:** the [Morion Greatsword](step:45-untended-roof). It wants 15 Strength, five levels for a weapon without frost.
::::

::::loot{#frost-ronin-loot-9 from=48-archives-1 to=57-friede}
- **Look for:** two more **Frozen Tears** by the [flame in the snow](step:54-ariandel-1-frozen-flame).
- **Equip if found:** [White Mist](step:54-ariandel-1-white-mist), at once.
- **Swap when:** White Mist is at **+4**, which your saved stones allow in one go. It hits a little harder than the scythe at +4, and faster.
- **Keep:** the scythe. In open fields against big enemies its reach is still good.
::::

::::loot{#frost-ronin-loot-10 from=58-dreg-1 to=65-shrine-5}
- **Look for:** Metallic Titanite and Remains for White Mist.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy). The [Life Ring](step:65-shrine-5-handmaid) is for fights where you need health more than damage.
- **Swap when:** you own Seething Frost. It can take Frost Orb's place against slow targets.
- **Keep:** the [Ebony Titanite Slab](step:59-dreg-2-pool). It is the last stone for your flame.
- **Leave:** the [Frayed Blade](step:60-ringed-1-frayed-blade). A famous katana, but it needs far more Dexterity than you have.
::::

::::loot{#frost-ronin-loot-11 from=66-statues-1 to=71-ending-1}
- **Look for:** Remains from the rematches.
- **Equip if found:** the [Abyssal Flame](step:66-statues-1-darkwraith) only if you like its skill. Feeding a third flame isn't worth it.
- **Swap when:** you farm tokens: wear the badge whose token you want, not the one for damage.
- **Keep:** unused upgrade stones. They come with you.
::::

::::loot{#frost-ronin-loot-12 from=72-r2-start to=86-r2-kiln}
- **Look for:** the beast on the city's steps. Its soul pays for your last spell.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring), if health is your problem.
- **Swap when:** you own [Hoar Frost](step:78-r2-irithyll-trade). Cast it at the start of each boss that can be frozen.
- **Keep:** the Shell of Polarri on your finger. None of this run's new shells adds frost.
- **Leave:** the [Ring of Steel Protection+1](step:81-r2-castle-ring). The plain one protects twice as well.
::::

::::loot{#frost-ronin-loot-13 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing. Your gear is complete.
- **Equip if found:** nothing new. [Lion's Fury](step:88-r3-lords-1-fury) is for the list.
- **Swap when:** a boss resists dark: Essence Broadsword out, Living Flame Arc on.
- **Use up:** every ember, resin and elixir you've saved.
::::

:::step{#frost-ronin-magic-sword kind=prep priority=recommended est=9m after=21-farron-2-ashes before=21-farron-2-knight grants="A magic sword for everything that resists dark" ifSkipped="You fight the next guardian and the first Lord with a dark scythe that loses a third to a half of its damage"}
### Turn the Broadsword into a magic sword
The next guardian takes off a third of all dark damage, and the Lord after him half. Magic does far better on both, and your plain **Broadsword** can carry it.

1. Travel from **Depths of the Swamp** to **Firelink Shrine**.
2. Have **10 Strength**. The sword needs it.
3. Give the **Dreamchaser's Ashes** to the **Shrine Handmaid**. She now sells gems.
4. Buy the **Sage's Coal** (1,000 souls), unless Andre has it already, and an **Essence Gem** (2,500 souls). Give the coal to **Andre**.
5. Ask **Andre** to infuse the **Broadsword** with the Essence Gem. It grows with Intelligence and Faith together.
6. Reinforce it with your **Titanite Shards** and **Large Titanite Shards**. Nothing else of yours needs them. Aim for **+5**.
7. Put it in the second right-hand place and travel back to **Depths of the Swamp**.

Got 5,000 souls more? **Olek** sells Living Flame Arc, which adds magic to this sword. It can also wait.

A later shopping step asks for the same ashes. Just tick that line.

Done when: an **Essence Broadsword** sits beside your scythe.
:::

::::note{#frost-ronin-note-00-setup-controls for=00-setup-controls}
You will press **Y** all the time: both hands for the scythe, one hand to cast. Try it here.
::::

::::note{#frost-ronin-note-01-cemetery-character for=01-cemetery-character}
Choose the **Forlorn Soldier**, and **Alchemy Reagents** as your gift. You start with a great scythe, a dark flame and a frost aura.
::::

::::note{#frost-ronin-note-01-cemetery-boss for=01-cemetery-boss}
Dark does full damage, and he freezes **very** quickly.

:::plan
Cast Frost Form, stay close at his side and swing after the big slam with both paws. The freeze itself takes a piece of his health.
:::
::::

::::note{#frost-ronin-note-02-firelink-smith for=02-firelink-smith}
The first two **Twinkling Titanite** you find go into the **scythe**. It is a good weapon for more than half the game.
::::

::::note{#frost-ronin-note-02-firelink-badges for=02-firelink-badges}
Wear the **Children of Velka** badge. You cast faster, and about one enemy in ten drops **Murky Sediment**, the stone your flame needs.
::::

::::note{#frost-ronin-note-02-firelink-level for=02-firelink-level}
All first levels go into **Vigor**.
::::

::::note{#frost-ronin-note-02-firelink-spells for=02-firelink-spells}
Skip the list for now. **Einar** sells [Frost Orb](db:spells/spell-frost-orb) (2,000 souls), and you can cast it from the start. Save for that.
::::

::::note{#frost-ronin-note-02-firelink-coals for=02-firelink-coals}
You need **one** coal: **Sage's Coal**, and only in Part 21.
::::

::::note{#frost-ronin-note-03-high-wall-1-house for=03-high-wall-1-house}
Keep the **Broadsword**. It becomes your magic sword later, so give it every ordinary **Titanite Shard** you find.
::::

::::note{#frost-ronin-note-05-vordt-boss for=05-vordt-boss}
Frost does nothing to him, but dark hurts him **more**.

:::plan
Leave Frost Form off. Hold the scythe in both hands and stay at his back legs. Don't step into the ice he leaves on the floor.
:::
::::

::::note{#frost-ronin-note-05-vordt-statue for=05-vordt-statue}
The same again. He can't be frozen, but Frost Orb still does its dark damage.
::::

::::note{#frost-ronin-note-05-vordt-trade for=05-vordt-trade}
You own **Frost Form**, one of his trades, from the start. The hammer is only for the list, so pay your spells first.
::::

::::note{#frost-ronin-note-06-settlement-1-outrider for=06-settlement-1-outrider}
For the list only. Your **scythe** has dark and frost too, and your stones belong to it.
::::

::::note{#frost-ronin-note-06-settlement-1-gifts for=06-settlement-1-gifts}
Free levels: **Vigor** first.
::::

::::note{#frost-ronin-note-06-settlement-1-blind-room for=06-settlement-1-blind-room}
Wear the **Ring of Favor** at once. You have empty ring places.
::::

::::note{#frost-ronin-note-07-settlement-2-spend for=07-settlement-2-spend}
If you still lack [Frost Orb](db:spells/spell-frost-orb), buy it now, before any level.
::::

::::note{#frost-ronin-note-09-shrine-1-fire-earth for=09-shrine-1-fire-earth}
[Frost Orb](db:spells/spell-frost-orb) first. [Ice Burst](db:spells/spell-ice-burst) (3,000, also Einar) is your second buy, though it isn't on this list.
::::

::::note{#frost-ronin-note-09-shrine-1-ring for=09-shrine-1-ring}
Buy this one. [Saint's Ring](db:rings/ring-saints-ring) makes room for another spell, and that saves levels in Attunement.
::::

::::note{#frost-ronin-note-09-shrine-1-tool for=09-shrine-1-tool}
**Dark Flame**: three Murky Sediment for **+1**, five more for **+2**. Stop there. A better flame comes in the dungeon.
::::

::::note{#frost-ronin-note-09-shrine-1-weapon for=09-shrine-1-weapon}
Scythe to **+2**. Ordinary shards go into the plain **Broadsword**.
::::

::::note{#frost-ronin-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Skip this. Your scythe can't take a gem, and the Broadsword waits for the **Essence Gem** in Part 21.
::::

::::note{#frost-ronin-note-09-shrine-1-level for=09-shrine-1-level}
Vigor **17** comes before the casting stats.
::::

::::note{#frost-ronin-note-12-sage-boss for=12-sage-boss}
Full dark damage.

:::plan
Your scythe reaches it as it lands. Swing once on arrival and once more before it vanishes. Frost Orb for the moments when it stands far off.
:::
::::

::::note{#frost-ronin-note-12-sage-trade for=12-sage-trade}
Not a spell for you. Keep the soul and trade when 5,000 souls don't hurt.
::::

::::note{#frost-ronin-note-13-yoel-kit for=13-yoel-kit}
Scythe +2, Dark Flame +1, Frost Orb and 17 Vigor. That is enough.
::::

::::note{#frost-ronin-note-14-catacombs-swordsman for=14-catacombs-swordsman}
Keep his **Soul of a Greater Foe**. It pays for your best ring, the [Shell of Polarri](db:rings/ring-shell-of-polarri).

:::plan
He is faster than your scythe. Throw Frost Orb, roll his whole chain, and swing once when it ends.
:::
::::

::::note{#frost-ronin-note-15-wolnir-tome for=15-wolnir-tome}
**Your most important book.** Einar turns it into Oblivion and Black Flame.
::::

::::note{#frost-ronin-note-15-wolnir-nether for=15-wolnir-nether}
Your ring. It adds 10% dark damage. Put it on in place of the Deep Ring.
::::

::::note{#frost-ronin-note-15-wolnir-boss for=15-wolnir-boss}
Dark does full damage to him.

:::plan
He fights on foot like a big knight. Circle, swing once after his last blow, and use the scythe's reach. Any wind-up longer than a second and a half ends in a dark burst, so back off. Step sideways out of the black snake's line.
:::
::::

::::note{#frost-ronin-note-15-wolnir-trade for=15-wolnir-trade}
[Black Ice Burst](db:spells/spell-black-ice-burst) needs 25 Intelligence and 25 Faith and costs 750 FP. Trade for the list, and try it much later.
::::

::::note{#frost-ronin-note-15-wolnir-spend for=15-wolnir-spend}
Give Einar the **Grave Warden Cryomancy Tome** now. Buy [Oblivion](db:spells/spell-oblivion) (4,000), then [Black Flame](db:spells/spell-black-flame) (4,000). After that, the [Shell of Polarri](db:rings/ring-shell-of-polarri) from Ludleth (7,500 and the champion's soul). Levels come last, but reach 17 Intelligence and 17 Faith.
::::

::::note{#frost-ronin-note-16-caimar-damage for=16-caimar-damage}
The scythe. He takes extra damage from dark.
::::

::::note{#frost-ronin-note-16-caimar-boss for=16-caimar-boss}
Weak to dark.

:::plan
Swing in the pauses when he circles you. Oblivion, then Black Flame after a long chain. Don't hit during his stomp at about half health.
:::
::::

::::note{#frost-ronin-note-17-cathedral-1-spend for=17-cathedral-1-spend}
Twinkling Titanite into the scythe, large shards into the Broadsword.
::::

::::note{#frost-ronin-note-18-cathedral-2-evangelist for=18-cathedral-2-evangelist}
A **Soul of a Greater Foe** from a champion is worth a ring to you. Keep them all.
::::

::::note{#frost-ronin-note-19-deacons-boss for=19-deacons-boss}
They take off a fifth of dark but freeze very fast. This fight is made for you.

:::plan
Frost Form on, scythe in both hands, and sweep through the crowd round the red glow. Don't chase wounded ones: they heal. When the leader stands alone, freeze him and use Black Flame.
:::
::::

::::note{#frost-ronin-note-19-deacons-spend for=19-deacons-spend}
The scythe should reach **+4** about now. That is its last level without a slab, and a slab is too good for it.
::::

::::note{#frost-ronin-note-20-farron-1-elder for=20-farron-1-elder}
Frost Orb from dry ground first. Your long swings are slow in the mud.
::::

::::note{#frost-ronin-note-21-farron-2-dark-sword for=21-farron-2-dark-sword}
For the list. It needs 16 Strength.
::::

::::note{#frost-ronin-note-21-farron-2-knight for=21-farron-2-knight}
He takes off a third of dark, magic only a seventh. Use the **Essence Broadsword**.

:::plan
Roll, don't block: half of each hit is dark. Keep stamina for two rolls at all times, because his open hand takes half your health. Frost Orb after a chain: he can be frozen, and each freeze takes a piece of his health.
:::
::::

::::note{#frost-ronin-note-21-farron-2-trade for=21-farron-2-trade}
It needs 16 Strength and 20 Faith. For the list, once your own spells are paid.
::::

::::note{#frost-ronin-note-22-farron-3-demon for=22-farron-3-demon}
He takes off a quarter of dark and magic, far more of plain damage and fire. Use the scythe, and Oblivion before Black Flame.
::::

::::note{#frost-ronin-note-23-watchers-boss for=23-watchers-boss}
Dark loses **half** here, magic does a fifth **more**, and he freezes quickly.

:::plan
Essence Broadsword in the right hand, with [Living Flame Arc](db:spells/spell-living-flame-arc) on it if you own it. Frost Orb when he stands alone: a freeze takes its piece of health whatever he resists. Leave Black Flame at home.
:::
::::

::::note{#frost-ronin-note-23-watchers-trade for=23-watchers-trade}
His sword isn't for you. Pay it after your own spells.
::::

::::note{#frost-ronin-note-24-shrine-2-tomes for=24-shrine-2-tomes}
Give Einar his tome, if he doesn't have it yet.
::::

::::note{#frost-ronin-note-24-shrine-2-level for=24-shrine-2-level}
Attunement **18** first, then Intelligence and Faith to **19** each. Always raise them in step.
::::

::::note{#frost-ronin-note-24-shrine-2-weapon for=24-shrine-2-weapon}
Scythe to **+4** if it isn't there. From now on, **save** Twinkling Titanite. Large shards go into the Essence Broadsword.
::::

::::note{#frost-ronin-note-24-shrine-2-tool for=24-shrine-2-tool}
Dark Flame stays at **+2**. Collect sediment for the next flame.
::::

::::note{#frost-ronin-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Done already, if you made the Essence Broadsword. If not, do it now.
::::

::::note{#frost-ronin-note-24-shrine-2-einar for=24-shrine-2-einar}
All five are your school. Order: [Oblivion](db:spells/spell-oblivion), [Black Flame](db:spells/spell-black-flame), Ice Burst. Black Serpent and Black Flame Arc can wait.
::::

::::note{#frost-ronin-note-24-shrine-2-olek for=24-shrine-2-olek}
**Your** spell here isn't on the list yet: [Living Flame Arc](db:spells/spell-living-flame-arc) (5,000). It adds 80 magic damage to the Essence Broadsword for 60 seconds. Test it on a weak enemy first.
::::

::::note{#frost-ronin-note-26-lake-1-demon for=26-lake-1-demon}
Full dark damage, and he takes off a fifth of magic. Use the scythe.

:::plan
His swings are fire. Reach his legs from behind with the end of the blade, and run out at the slow, high wind-up: the ground explodes after it.
:::
::::

::::note{#frost-ronin-note-28-lake-3-boss for=28-lake-3-boss}
He takes off a fifth of dark but takes **more** from magic, and he can be frozen.

:::plan
Essence Broadsword with [Living Flame Arc](db:spells/spell-living-flame-arc). Frost Orb while he walks, cut at his side after a slam. When he slams three times, stay away until the fourth burst is over.
:::
::::

::::note{#frost-ronin-note-28-lake-3-stifled for=28-lake-3-stifled}
An odd cold flame, but fire is not your element. For the list.
::::

::::note{#frost-ronin-note-30-irithyll-2-manus-ring for=30-irithyll-2-manus-ring}
**Yours.** 15% more dark damage. It takes the Nether Ring's place.
::::

::::note{#frost-ronin-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
Three more spell slots for 25,000 souls and Proofs you don't need elsewhere. Not urgent, but have it by Part 65: your last set of spells needs the room. Once you wear it, [Saint's Ring](db:rings/ring-saints-ring) can go.
::::

::::note{#frost-ronin-note-30-irithyll-2-lost-ring for=30-irithyll-2-lost-ring}
It raises both your casting stats, but 75,000 souls buy more than that in levels now. Come back at the end.
::::

::::note{#frost-ronin-note-31-irithyll-3-pontiff-knight for=31-irithyll-3-pontiff-knight}
Keep the tip of the scythe between you and him. His champion soul goes on the pile.
::::

::::note{#frost-ronin-note-32-irithyll-4-stoneplate for=32-irithyll-4-stoneplate}
Enemies here deal frost and dark like you. Keep this ring in your bag for them.
::::

::::note{#frost-ronin-note-32-irithyll-4-moonlight for=32-irithyll-4-moonlight}
For the list. You don't have the Strength, and the Essence Broadsword does the same job.
::::

::::note{#frost-ronin-note-33-dungeon-1-two-chests for=33-dungeon-1-two-chests}
15% more dark damage, but you take 10% more of everything. Wear it for bosses you have already learned.
::::

::::note{#frost-ronin-note-34-dungeon-2-void-flame for=34-dungeon-2-void-flame}
**Your new flame.** At the same level it is clearly stronger than the Dark Flame. All sediment goes here now.
::::

::::note{#frost-ronin-note-36-labyrinth-maze for=36-labyrinth-maze}
Keep the **Titanite Slab** from here for your katana. Cast no big spells in the maze, as the step says.
::::

::::note{#frost-ronin-note-37-yhorm-boss for=37-yhorm-boss}
Weak to dark, but he can't be frozen.

:::plan
Oblivion first, then the scythe on his hand and his head. Use the :spoiler[Storm Ruler] once after he has lost about a quarter: it can bring him down. Then back to the scythe, and leave his head before the fire bursts.
:::
::::

::::note{#frost-ronin-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
It can't be frozen and takes off a quarter of dark. Magic does full damage: **Essence Broadsword**, on the head.
::::

::::note{#frost-ronin-note-39-aldrich-ready for=39-aldrich-ready}
He resists dark **and** magic. Bring three or four **Charcoal Pine Resins**: fire hurts him a little more than normal.
::::

::::note{#frost-ronin-note-39-aldrich-boss for=39-aldrich-boss}
A hard one. He takes off 40% of both your elements and freezes slowly.

:::plan
Scythe with a fire resin. Stay within a few steps of his upper body, so he has no room to cast, and keep away from his tail. When he sinks, keep running: he bursts up where you stand. Oblivion is worth its FP here.
:::
::::

::::note{#frost-ronin-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: [Black Fire Orb](db:spells/spell-black-fire-orb), the Void Flame's sediment, the [Shell of Polarri](db:rings/ring-shell-of-polarri) if you lack it, then everything else.
::::

::::note{#frost-ronin-note-40-shrine-3-fire for=40-shrine-3-fire}
[Black Fire Orb](db:spells/spell-black-fire-orb) (5,000) is yours: Black Flame for enemies out of reach.
::::

::::note{#frost-ronin-note-40-shrine-3-nature for=40-shrine-3-nature}
[Living Flame Arc](db:spells/spell-living-flame-arc) is here, if you still don't own it. It counts as your weapon spell for the whole game.
::::

::::note{#frost-ronin-note-40-shrine-3-shells for=40-shrine-3-shells}
Champion souls left over? Buy the [Shell of Polarri](db:rings/ring-shell-of-polarri) first. Its own step comes in Part 51, but Ludleth sells it now.
::::

::::note{#frost-ronin-note-40-shrine-3-weapon for=40-shrine-3-weapon}
The Essence Broadsword gets every chunk. Twinkling Titanite stays in the bag.
::::

::::note{#frost-ronin-note-40-shrine-3-tool for=40-shrine-3-tool}
Void Flame to **+4**. That takes 24 Murky Sediment in all.
::::

::::note{#frost-ronin-note-41-dancer-boss for=41-dancer-boss}
Weak to dark, but she can't be frozen.

:::plan
Oblivion first, then one swing after each spin. Wait a moment before you swing: a string often has one more hit than you think. Black Flame only when she kneels or stands still.
:::
::::

::::note{#frost-ronin-note-42-garden-boss for=42-garden-boss}
He takes off 40% of dark but only a fifth of magic. **Essence Broadsword**, with [Living Flame Arc](db:spells/spell-living-flame-arc) on it.

:::plan
He fights with a halberd. Stay at his side, roll into the swing, hit after the string. Just above half health, run out: a dark blast follows. From then on roll his dark bolts.
:::
::::

::::note{#frost-ronin-note-42-garden-tome for=42-garden-tome}
This **Titanite Slab** is a second one for your last weapons. Keep it.
::::

::::note{#frost-ronin-note-43-castle-1-cellar for=43-castle-1-cellar}
Save the **Twinkling Titanite** from here on. Fourteen make a White Mist +4.
::::

::::note{#frost-ronin-note-44-castle-2-boss for=44-castle-2-boss}
Weak to dark.
:::plan
Oblivion, then the scythe after his slam.
:::
::::

::::note{#frost-ronin-note-45-untended-boss for=45-untended-boss}
Both take almost **no** dark damage, and frost is no help either. Your hardest fight. **Essence Broadsword** and [Living Flame Arc](db:spells/spell-living-flame-arc).

:::plan
The first is big and slow: stay behind his legs and leave at the long wind-up. The second rushes you when you cast from afar, so stay close and cut after her two-hit strings. Renew the weapon spell between the two.
:::
::::

::::note{#frost-ronin-note-45-untended-roof for=45-untended-roof}
The sword is for the list. Keep the **Champion's Remains** for White Mist's last level.
::::

::::note{#frost-ronin-note-46-archdragon-1-steel for=46-archdragon-1-steel}
Keep the **ring** in your bag. It takes a quarter off physical damage, so it can stand in for the Ring of Manus against a boss that kills you in two hits. No later version is better.
::::

::::note{#frost-ronin-note-46-archdragon-1-boss for=46-archdragon-1-boss}
Magic does extra damage, dark loses a fifth, and it freezes fast.
:::plan
Start with a Frost Orb, then the Essence Broadsword.
:::
::::

::::note{#frost-ronin-note-46-archdragon-1-trade for=46-archdragon-1-trade}
Chunks are for sale without limit soon. They take the Essence Broadsword to **+9**.
::::

::::note{#frost-ronin-note-47-archdragon-2-boss for=47-archdragon-2-boss}
Both parts take full dark damage, and the first one freezes easily.

:::plan
First part: hit only the beast's head. The scythe reaches it well. Second part: Oblivion, one swing after each combo, and step well back when lightning gathers round him.
:::
::::

::::note{#frost-ronin-note-49-archives-2-sage for=49-archives-2-sage}
The second sage: scythe and dark again, not the magic sword.
::::

::::note{#frost-ronin-note-50-princes-boss for=50-princes-boss}
The elder takes magic in full and loses a fifth of dark. The younger is the other way round.

:::plan
First part: Essence Broadsword. Second part: scythe and Black Flame, because its long blade hits both at once.
:::
::::

::::note{#frost-ronin-note-51-shrine-4-ten for=51-shrine-4-ten}
The Essence Broadsword is your way to the achievement: **+10** needs only stones you can buy. It's worth it, because you use it to the end.
::::

::::note{#frost-ronin-note-51-shrine-4-infuse for=51-shrine-4-infuse}
Your Essence Broadsword already counts as one kind if you made it. Use the Dagger for the others.
::::

::::note{#frost-ronin-note-51-shrine-4-shells for=51-shrine-4-shells}
[Shell of Polarri](db:rings/ring-shell-of-polarri), if you still lack it. It adds to your frost and makes your spells cheaper.
::::

::::note{#frost-ronin-note-52-moonlight-scythe for=52-moonlight-scythe}
The same scythe you start with. Take it for the list only.
::::

::::note{#frost-ronin-note-53-pontiff-boss for=53-pontiff-boss}
Full dark damage in every part, but he can't be frozen.

:::plan
Oblivion and Black Flame on the copy while it forms. He later heals to full and takes up a spear: don't hit during the heal. Save half your flasks for it.
:::
::::

::::note{#frost-ronin-note-54-ariandel-1-ready for=54-ariandel-1-ready}
Bring all your **Frozen Tears**, 15 or more **Murky Sediment**, your Twinkling Titanite and the slab. Your last weapon waits here.
::::

::::note{#frost-ronin-note-54-ariandel-1-badge for=54-ariandel-1-badge}
**Your badge** from now on: 5% dark damage, and enemies drop Frozen Tears.
::::

::::note{#frost-ronin-note-54-ariandel-1-frozen-flame for=54-ariandel-1-frozen-flame}
Another good flame, as strong as the Void Flame. Take its two tears, and leave your stones in the Void Flame.
::::

::::note{#frost-ronin-note-54-ariandel-1-white-mist for=54-ariandel-1-white-mist}
**This is your weapon.** Trade the first ten tears for it. Then put 14 Twinkling Titanite in for **+4** and the slab for **+5**.
::::

::::note{#frost-ronin-note-54-ariandel-1-sphere for=54-ariandel-1-sphere}
[Glacial Sphere](db:spells/spell-glacial-sphere) is strong and costs 500 FP. Good against something big that stands still.
::::

::::note{#frost-ronin-note-55-ariandel-2-duelist for=55-ariandel-2-duelist}
White Mist's first real fight. Its skill from far away, then quick cuts.
::::

::::note{#frost-ronin-note-56-ariandel-3-boss for=56-ariandel-3-boss}
The old man can't be frozen and takes off a third of dark, little of magic. Start with the **Essence Broadsword**.

:::plan
Go slowly until he has about a quarter left. Then give him everything: the wolf comes near his end. Against the wolf both elements lose a third, so use White Mist with Oblivion.
:::
::::

::::note{#frost-ronin-note-56-ariandel-3-trade for=56-ariandel-3-trade}
[Frozen Memory](db:spells/spell-frozen-memory) sends shards that find their target by themselves. Try it in Frost Orb's slot.
::::

::::note{#frost-ronin-note-56-ariandel-3-hand-in for=56-ariandel-3-hand-in}
The **Frozen Cryomancy Tome** holds the rest of your school. Buy [Seething Frost](db:spells/spell-seething-frost) (7,500) and [Ice Spear](db:spells/spell-ice-spear) (8,000) when you can.
::::

::::note{#frost-ronin-note-57-friede-boss for=57-friede-boss}
She takes extra dark in the first and last part but can't be frozen there. The middle part can.

:::plan
First and last: Oblivion, Black Flame, one cut after a landing. Don't cast from far away in front of her: she dashes in. Middle part: get behind the big one, freeze him, then Oblivion and Black Flame.
:::
::::

::::note{#frost-ronin-note-57-friede-trade for=57-friede-trade}
A real choice. [Friede's Great Scythe](db:weapons/weapon-friedes-great-scythe) hits slightly harder than White Mist, but is slower, weighs 13 and needs **12 Strength**, two levels for you. It takes Titanite Scales, which nothing else of yours uses.
::::

::::note{#frost-ronin-note-59-dreg-2-pool for=59-dreg-2-pool}
The **Ebony Titanite Slab** is the last stone for your **Void Flame**.
::::

::::note{#frost-ronin-note-59-dreg-2-boss for=59-dreg-2-boss}
The pair takes off a fifth of dark and of magic. What follows takes dark in full and no fire at all.

:::plan
Cut the one who isn't burning. Keep your FP for the last one: Oblivion, then Black Flame after each long attack.
:::
::::

::::note{#frost-ronin-note-60-ringed-1-frayed-blade for=60-ringed-1-frayed-blade}
You will want it, but it needs far more Dexterity than you have. White Mist stays.
::::

::::note{#frost-ronin-note-60-ringed-1-champion for=60-ringed-1-champion}
His **Champion's Remains** pay for White Mist's last stone.
::::

::::note{#frost-ronin-note-61-ringed-2-dragon for=61-ringed-2-dragon}
Dark is almost useless. **Essence Broadsword** with [Living Flame Arc](db:spells/spell-living-flame-arc).
::::

::::note{#frost-ronin-note-62-midir-chloranthy for=62-midir-chloranthy}
Swap your plain Chloranthy Ring for this one.
::::

::::note{#frost-ronin-note-62-midir-ready for=62-midir-ready}
Finish the **Essence Broadsword** now and set [Living Flame Arc](db:spells/spell-living-flame-arc) in a slot. Frost isn't worth trying.
::::

::::note{#frost-ronin-note-62-midir-boss for=62-midir-boss}
Dark does a fifth of its damage. Every hit must be magic, and on the **head**.

:::plan
[Living Flame Arc](db:spells/spell-living-flame-arc) on, stand in front, cut the head after a long bite or breath, and step back. Never hit his legs. This is your longest fight, and that is normal.
:::
::::

::::note{#frost-ronin-note-63-euclus-boss for=63-euclus-boss}
No good element for you here: a third off both.

:::plan
White Mist, and Oblivion again and again. Stay in front and a little to one side. Behind him, one cut and out: he grabs. Heal during his lightning change instead of hitting.
:::
::::

::::note{#frost-ronin-note-64-gael-boss for=64-gael-boss}
A third off both elements. Expect a long duel.

:::plan
Oblivion, two cuts, roll. When his sword sticks in the ground, Black Flame.
:::
::::

::::note{#frost-ronin-note-65-shrine-5-plan for=65-shrine-5-plan}
Order: White Mist's stones, the Void Flame, then the spells.
::::

::::note{#frost-ronin-note-65-shrine-5-einar for=65-shrine-5-einar}
**Your school.** [Ice Spear](db:spells/spell-ice-spear) and [Seething Frost](db:spells/spell-seething-frost) first, if you lack them. The rest is for the list.
::::

::::note{#frost-ronin-note-65-shrine-5-tool for=65-shrine-5-tool}
**Void Flame** to **+10**. You already have its slab from the pool.
::::

::::note{#frost-ronin-note-65-shrine-5-weapon for=65-shrine-5-weapon}
White Mist goes past +5: look at the stone Andre asks for next. Greirat trades Metallic Titanite for souls and Remains.
::::

::::note{#frost-ronin-note-66-statues-1-vordt for=66-statues-1-vordt}
You own Frost Form from the start. Tick this step, unless you want the Remains.
::::

::::note{#frost-ronin-note-66-statues-1-darkwraith for=66-statues-1-darkwraith}
**Essence Broadsword** and Frost Orb again. The Abyssal Flame is for the list: the Void Flame already has your stones.
::::

::::note{#frost-ronin-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
**Essence Broadsword**, and freeze him.
::::

::::note{#frost-ronin-note-66-statues-1-wolnir for=66-statues-1-wolnir}
White Mist. Dark does full damage, so you need no blunt weapon.
::::

::::note{#frost-ronin-note-66-statues-1-demon-king for=66-statues-1-demon-king}
**Essence Broadsword**: he still takes extra magic damage.
::::

::::note{#frost-ronin-note-67-statues-2-armour for=67-statues-2-armour}
Freeze it, then the **Essence Broadsword**.
::::

::::note{#frost-ronin-note-67-statues-2-headless for=67-statues-2-headless}
White Mist and Oblivion. He freezes slowly, so count on the dark.
::::

::::note{#frost-ronin-note-67-statues-2-yhorm-1 for=67-statues-2-yhorm-1}
Weak to dark, never frozen. Oblivion, then White Mist on the hand and the head.
::::

::::note{#frost-ronin-note-67-statues-2-princes for=67-statues-2-princes}
**Essence Broadsword** for the elder, White Mist once the younger joins.
::::

::::note{#frost-ronin-note-67-statues-2-pontiff for=67-statues-2-pontiff}
White Mist, Oblivion, and Black Flame on the copy.
::::

::::note{#frost-ronin-note-67-statues-2-euclus for=67-statues-2-euclus}
White Mist with Oblivion on him, a few cuts at a time. Dark and magic both lose a third.
::::

::::note{#frost-ronin-note-67-statues-2-gael for=67-statues-2-gael}
Oblivion, two cuts, roll. He freezes slowly.
::::

::::note{#frost-ronin-note-67-statues-2-midir for=67-statues-2-midir}
The same plan as before: magic, on the head.
::::

::::note{#frost-ronin-note-67-statues-2-spend for=67-statues-2-spend}
White Mist +10 first, then the Void Flame.
::::

::::note{#frost-ronin-note-68-farm-1-dissenters for=68-farm-1-dissenters}
[Avalanche](db:spells/spell-avalanche) needs 25 and 25, which you have, and costs 800 FP. Use it once at the start of a fight.
::::

::::note{#frost-ronin-note-69-kiln-supplies for=69-kiln-supplies}
Oblivion, Black Flame, Seething Frost. Two or three Ashen Estus.
::::

::::note{#frost-ronin-note-69-kiln-boss for=69-kiln-boss}
He is weak to dark **and** freezes quickly. Your best boss of the game.

:::plan
Freeze him with the blade's skill, Oblivion, Black Flame, and again. If he starts to heal himself, press him at once.
:::
::::

::::note{#frost-ronin-note-70-rekindled-watcher for=70-rekindled-watcher}
**Essence Broadsword** with [Living Flame Arc](db:spells/spell-living-flame-arc). Dark loses half.
::::

::::note{#frost-ronin-note-70-rekindled-yhorm for=70-rekindled-yhorm}
Weak to dark, never frozen. Oblivion, then White Mist at his feet. Don't count on the giant-killing sword this time.
::::

::::note{#frost-ronin-note-71-ending-1-lists for=71-ending-1-lists}
Andre loses his coals in the next playthrough. Your Essence Broadsword must be infused by now.
::::

::::note{#frost-ronin-note-71-ending-1-greirat-shop for=71-ending-1-greirat-shop}
Any **Metallic Titanite** still missing for White Mist? Buy it here.
::::

::::note{#frost-ronin-note-71-ending-1-souls for=71-ending-1-souls}
Intelligence and Faith in step, after Vigor **38**.
::::

::::note{#frost-ronin-note-72-r2-start-kept for=72-r2-start-kept}
You keep both weapons, your flames and every spell. Only the coals are gone, and you don't need them.
::::

::::note{#frost-ronin-note-72-r2-start-ring for=72-r2-start-ring}
A tenth more health. Wear it in the Ring of Manus' place if you die too often. Otherwise it is for the list.
::::

::::note{#frost-ronin-note-72-r2-start-boss for=72-r2-start-boss}
Dark only, no frost. Oblivion and White Mist at the back legs.
::::

::::note{#frost-ronin-note-73-r2-settlement-sage for=73-r2-settlement-sage}
White Mist reaches it faster than the scythe did. Dark in full.
::::

::::note{#frost-ronin-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
Dark in full. Oblivion first, and cut after his last blow.
::::

::::note{#frost-ronin-note-74-r2-catacombs-demon for=74-r2-catacombs-demon}
White Mist. He still hardly feels fire.
::::

::::note{#frost-ronin-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
Freeze the crowd with [Seething Frost](db:spells/spell-seething-frost), then cut through it.
::::

::::note{#frost-ronin-note-76-r2-graves-boss for=76-r2-graves-boss}
**Essence Broadsword** with [Living Flame Arc](db:spells/spell-living-flame-arc). Neither dark nor frost works here.
::::

::::note{#frost-ronin-note-77-r2-farron-darkwraith for=77-r2-farron-darkwraith}
**Essence Broadsword**, and freeze him.
::::

::::note{#frost-ronin-note-77-r2-farron-boss for=77-r2-farron-boss}
**Essence Broadsword**. He takes more magic and freezes quickly.
::::

::::note{#frost-ronin-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
**Essence Broadsword** on the head. **Keep its soul**: it pays for your last spell.
::::

::::note{#frost-ronin-note-78-r2-irithyll-trade for=78-r2-irithyll-trade}
**Yours.** [Hoar Frost](db:spells/spell-hoar-frost) builds frost on a target for 60 seconds while you do something else.
::::

::::note{#frost-ronin-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
Still 40% off both elements. White Mist with a fire resin, close to his upper body.
::::

::::note{#frost-ronin-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
Dark does extra, frost nothing. Hand first, then head.
::::

::::note{#frost-ronin-note-81-r2-castle-ready for=81-r2-castle-ready}
The step asks for dark. White Mist is exactly that. Frost spells can't freeze her, but they still do their dark damage.
::::

::::note{#frost-ronin-note-81-r2-castle-dancer for=81-r2-castle-dancer}
Oblivion and Black Flame after each spin. No frost.
::::

::::note{#frost-ronin-note-82-r2-archives-princes for=82-r2-archives-princes}
**Essence Broadsword** for the elder, White Mist once the younger joins.
::::

::::note{#frost-ronin-note-82-r2-archives-knight for=82-r2-archives-knight}
Oblivion first, then White Mist after the lightning slam.
::::

::::note{#frost-ronin-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
Dark in full, no frost. Oblivion on the copy, and FP saved for the spear.
::::

::::note{#frost-ronin-note-84-r2-farm-2-snow for=84-r2-farm-2-snow}
[Abyssal Comet](db:spells/spell-abyssal-comet) is the last spell of your school. 27 and 27, which you have. It costs 1,100 FP, more than your whole bar holds, so it's for the list.
::::

::::note{#frost-ronin-note-85-r2-farm-3-snow for=85-r2-farm-3-snow}
You have your weapon. These two are for the list.
::::

::::note{#frost-ronin-note-86-r2-kiln-trades for=86-r2-kiln-trades}
Check that you own **Hoar Frost**. The rest is for the list.
::::

::::note{#frost-ronin-note-86-r2-kiln-boss for=86-r2-kiln-boss}
Hoar Frost at the start, then freeze him again and again in both bars.
::::

::::note{#frost-ronin-note-87-r3-start-shrine for=87-r3-start-shrine}
Nothing to buy or trade for your build. Put all souls into levels as you go.
::::

::::note{#frost-ronin-note-87-r3-start-vordt for=87-r3-start-vordt}
Dark at the back legs, no frost.
::::

::::note{#frost-ronin-note-87-r3-start-wolnir for=87-r3-start-wolnir}
Dark in full. Circle, and cut after his last blow.
::::

::::note{#frost-ronin-note-88-r3-lords-1-knight for=88-r3-lords-1-knight}
**Essence Broadsword** and frost.
::::

::::note{#frost-ronin-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
**Essence Broadsword** with [Living Flame Arc](db:spells/spell-living-flame-arc), and frost.
::::

::::note{#frost-ronin-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
White Mist with a fire resin. He still takes off 40% of both your elements.
::::

::::note{#frost-ronin-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
Dark does extra, frost nothing. Hand, then head.
::::

::::note{#frost-ronin-note-90-r3-castle-dancer for=90-r3-castle-dancer}
Oblivion, White Mist, no frost.
::::

::::note{#frost-ronin-note-90-r3-castle-knight for=90-r3-castle-knight}
Weak to dark. Oblivion first.
::::

::::note{#frost-ronin-note-90-r3-castle-princes for=90-r3-castle-princes}
**Essence Broadsword** first, White Mist for the second part.
::::

::::note{#frost-ronin-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
Dark does full damage. You don't need the fire the last step asks for.
::::

::::note{#frost-ronin-note-92-r3-kiln-trades for=92-r3-kiln-trades}
Nothing left to buy. All souls into levels.
::::

::::note{#frost-ronin-note-92-r3-kiln-boss for=92-r3-kiln-boss}
Dark does extra to the end, and he freezes quickly. Hoar Frost again when his bar fills up.
::::
