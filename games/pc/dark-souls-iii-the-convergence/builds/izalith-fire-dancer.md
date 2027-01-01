---
id: izalith-fire-dancer
title: "Izalith fire dancer"
summary: "A curved blade of pure fire in one hand, a flame in the other, and a dash that carries you through attacks. It has one of the strongest starts in the game and stays simple to play. Fire is also its weakness: a good dozen bosses shrug off a third of it or nearly all, so you carry a sword of magic, later one of dark, and a second flame. Planned from the game's numbers, not yet played."
sources:
  - { title: "The Convergence wiki. Background on classes and schools, no version given. No published plan for this class was found: stats, weapons and order are ours, calculated from the game's files", url: "https://the-convergence-mod.wikidot.com/" }
online: "No plan for this class was found. Everything here is calculated from the game's own numbers"
stages:
  - { id: early, title: "Cutlass and dash", from: "level 16" }
  - { id: chaos, title: "Chaos flame", from: "goal:izalith-fire-dancer-goal-flame" }
  - { id: mist, title: "Fire and dark", from: "goal:izalith-fire-dancer-goal-mist" }
  - { id: late, title: "Later playthroughs", from: "level 106" }
goals:
  - id: izalith-fire-dancer-goal-jade
    kind: item
    target: "[Jade Sword](db:weapons/weapon-jade-sword), a light sword of pure magic"
    by: "11-woods"
    unlocks: "An answer to everything made of fire"
    steps: []
  - id: izalith-fire-dancer-goal-combustion
    kind: item
    target: "[Great Combustion](db:spells/spell-great-combustion) and Attunement 18"
    by: "24-shrine-2"
    unlocks: "Cut twice, then burn: the move of the whole game"
    steps: []
  - id: izalith-fire-dancer-goal-flame
    kind: item
    target: "[Chaos Flame](db:weapons/weapon-chaos-flame) at +2"
    by: "28-lake-3"
    unlocks: "Every fire spell hits harder at once"
    steps: []
  - id: izalith-fire-dancer-goal-cutlass
    kind: other
    target: "Legionnaire's Cutlass at +5"
    by: "43-castle-1"
    unlocks: "About a sixth more damage than at +2"
    steps: []
  - id: izalith-fire-dancer-goal-mist
    kind: item
    target: "[White Mist](db:weapons/weapon-white-mist), a long blade of pure dark"
    by: "54-ariandel-1"
    unlocks: "Full strength against the burning bosses of both expansions"
    steps: []
  - id: izalith-fire-dancer-goal-ten
    kind: other
    target: "Cutlass and Chaos Flame at +10"
    by: "67-statues-2"
    unlocks: "Nearly all the damage this build can have"
    steps: []
gear:
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "**Legionnaire's Cutlass**, +1 on the High Wall, +2 in the settlement, +3 in the swamp", via: "You start with it. Andre [raises it](step:09-shrine-1-weapon)", fallback: "None needed. You start with it" }
      - { stage: chaos, item: "Legionnaire's Cutlass, +4 in the castle's yard, then +5 with a Titanite Slab", via: "step:43-castle-1-straight", fallback: "The same at +3. Greirat sells the missing Titanite Scales later" }
      - { stage: mist, item: "Legionnaire's Cutlass, +10 after the rematches", via: "step:67-statues-2-spend", fallback: "The same at +5 or +7" }
      - { stage: late, item: "Legionnaire's Cutlass +10", via: "step:67-statues-2-spend", fallback: "The same at +5 or +7" }
  - slot: "Second right-hand place"
    tiers:
      - { stage: early, item: "[Jade Sword](db:weapons/weapon-jade-sword), +3 on the road, +4 at the cathedral (10 Strength, 10 Dexterity, 12 Intelligence, 12 Faith)", via: "step:11-woods-arch", fallback: "[Bloodoath Rapier](db:weapons/weapon-bloodoath-rapier), a light dark blade in the settlement" }
      - { stage: chaos, item: "[Jade Sword](db:weapons/weapon-jade-sword) +4", via: "step:11-woods-arch", fallback: "[Silver Knight Sword](db:weapons/weapon-silver-knight-sword), from a chest in Irithyll" }
      - { stage: mist, item: "[White Mist](db:weapons/weapon-white-mist) +4 (15 Dexterity, 15 Intelligence, 15 Faith)", via: "step:54-ariandel-1-white-mist", fallback: "[Jade Sword](db:weapons/weapon-jade-sword) +4, about an eighth weaker" }
      - { stage: late, item: "[White Mist](db:weapons/weapon-white-mist) +5", via: "step:86-r2-kiln-trades", fallback: "The same at +4" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "**Pyromancy Flame** +1, for fire", via: "You start with it", fallback: "The [Handmaid](step:02-firelink-schools) sells one for 1,000 souls" }
      - { stage: chaos, item: "[Chaos Flame](db:weapons/weapon-chaos-flame), +2 at the lake, +4, then +6", via: "step:27-lake-2-chaos-flame", fallback: "Pyromancy Flame, about an eighth weaker at the same level" }
      - { stage: mist, item: "[Chaos Flame](db:weapons/weapon-chaos-flame), +10 after the rematches", via: "step:65-shrine-5-tool", fallback: "The same at +8" }
      - { stage: late, item: "[Chaos Flame](db:weapons/weapon-chaos-flame) +10", via: "step:65-shrine-5-tool", fallback: "The same at +8" }
  - slot: "Second left-hand place"
    tiers:
      - { stage: early, item: "**Dark Flame** for [Black Flame](db:spells/spell-black-flame). Flames weigh nothing", via: "The Handmaid, 1,000 souls, when you [buy Black Flame](step:24-shrine-2-einar)", fallback: "Your fire flame casts it too, but at about 60% of its strength" }
      - { stage: chaos, item: "[Void Flame](db:weapons/weapon-void-flame), raised with all your Murky Sediment", via: "step:34-dungeon-2-void-flame", fallback: "Dark Flame" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The set you start in, or any light pieces that keep you under 70% load", via: "You wear it", fallback: "None needed" }
      - { stage: mist, item: "The heaviest pieces that still keep you under 70% with both swords", via: "What you own by then", fallback: "What you wear now" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Great Swamp Ring](db:rings/ring-great-swamp-ring) (you start with it), [Charred Band](db:rings/ring-charred-band), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:06-settlement-1-roof", fallback: "[Sage Ring](db:rings/ring-sage-ring) for a missing one" }
      - { stage: chaos, item: "[Witch's Ring](db:rings/ring-witchs-ring), [Charred Band](db:rings/ring-charred-band), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring). From the third shopping trip on, [Shell of Orcus](db:rings/ring-shell-of-orcus) replaces the Charred Band", via: "step:26-lake-1-witch", fallback: "[Great Swamp Ring](db:rings/ring-great-swamp-ring)" }
      - { stage: mist, item: "[Witch's Ring](db:rings/ring-witchs-ring), [Shell of Orcus](db:rings/ring-shell-of-orcus), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3). With White Mist, [Ring of Manus](db:rings/ring-ring-of-manus) replaces the Witch's Ring", via: "step:62-midir-chloranthy", fallback: "[Chloranthy Ring](db:rings/ring-chloranthy-ring)" }
      - { stage: late, item: "The same, or [Life Ring+1](db:rings/ring-life-ring-plus-1) for more health", via: "step:72-r2-start-ring", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor)" }
  - slot: "Badge"
    tiers:
      - { stage: early, item: "**Followers of Flame**. Enemies then sometimes drop Smoldering Stones, which your flame eats", via: "You start with it", fallback: "[Cornyx](step:02-firelink-badges) gives it for free" }
      - { stage: chaos, item: "**Izalith Disciples** for bosses, 5% more fire damage. **Followers of Flame** while you still need stones", via: "step:28-lake-3-disciples", fallback: "**Followers of Flame**" }
---

::::play{#izalith-fire-dancer-play}
- **The idea:** dash in, cut two or three times, burn, dash out. You are never in one place for long.
- **Start:** choose the class **Izalith Legionnaire**. You begin at level 16 with the cutlass, a Pyromancy Flame, the [Great Swamp Ring](db:rings/ring-great-swamp-ring), [Flame Dash](db:spells/spell-flame-dash) and [Fire Surge](db:spells/spell-fire-surge). As a gift, take the **Alchemy Reagents**.
- **Hotbar:** cutlass in the right hand, flame in the left. The up button on the D-pad changes the spell, the right one swaps the sword, the left one the flame.
- **In a fight:** a short stream of Fire Surge makes an enemy take 5% more fire for each layer, for 10 seconds. Then cut. That helps your fire spells. It should help the cutlass too, but nobody has tested it.
- **Blade's skill:** the cutlass lunges forward and follows with a double slash. Use it to close a gap, not in front of a boss that is about to swing.
- **Resins:** the cutlass should take weapon spells such as [Carthus Flame Arc](db:spells/spell-carthus-flame-arc). That is read from the game's tables, not seen in play. None of your weapons can be infused.
- **When fire fails:** look at the boss note in the step. It names the sword and the flame to bring.
- **Positioning and defence:** you have no shield. Roll **towards** the enemy. Flame Dash moves you at once, but it costs 150 focus and nobody has tested whether it lets hits pass through you. Use it to get away, not through a blade.
- **Load:** stay under 70%. The cutlass weighs 4, the Jade Sword 3, White Mist 8, the flames nothing.
- **Flasks:** mostly Estus. Focus refills by itself in about 20 seconds. One blue flask is enough on the road, two or three for a boss.
::::

::::play{#izalith-fire-dancer-play-early stage=early}
- **Hotbar:** Fire Surge and Flame Dash. [Fireball](db:spells/spell-fireball) takes Flame Dash's place when something shoots at you. From 18 Attunement, [Great Combustion](db:spells/spell-great-combustion) is the third.
- **In a fight:** Fire Surge costs next to nothing, 15 focus. Hold it for a second as an enemy walks up, then cut. Two or three hits kill most things of the first areas.
- **Groups:** back into a doorway and let Fire Surge wash over them.
- **Bosses, cutlass:** :spoiler[Vordt, Caimar] and :spoiler[the Royal Darkwraith] take fire in full. :spoiler[The Crystal Sage and the Deacons] are weak to it.
- **Bosses, Jade Sword:** :spoiler[Wolnir, the Stray Demon] and :spoiler[the Abyss Watchers]. Magic does a fifth more on the first and the last. The demon loses 70% of your fire.
- **Watch out for:** feeling too strong. The first areas fall quickly, but you have only 1,000 health at 20 Vigor. Learn to roll now, while it is cheap.
::::

::::play{#izalith-fire-dancer-play-chaos stage=chaos}
- **Hotbar:** Great Combustion, Fire Surge, Flame Dash. For a boss, put [Erupting Flames](db:spells/spell-erupting-flames) or [Black Flame](db:spells/spell-black-flame) in the place of Flame Dash.
- **In a fight:** two cuts, [Great Combustion](db:spells/spell-great-combustion), dash out. [Profaned Flame](db:spells/spell-profaned-flame) burns an enemy far away. [Erupting Flames](db:spells/spell-erupting-flames) rises under the nearest one.
- **Two flames:** Chaos Flame for fire, the dark one for Black Flame. The D-pad's left button swaps them. A flame casts every spell of the four flame schools, but only its own element at full strength.
- **Bosses, cutlass:** :spoiler[Aldrich, the Frigid Wyvern, the Consumed King, the Beheaded Knight, the Dragonslayer Armour, Lorian and Lothric, Pontiff Sulyvahn]. None of them resists fire.
- **Bosses, Jade Sword:** :spoiler[Orcus, the Old Demon King], the first fighter in :spoiler[the dark court], and the winged half of :spoiler[the King of the Storm].
- **Bosses, dark:** :spoiler[the Dancer] and :spoiler[Yhorm] take 20% more from Black Flame, and 30% and 60% less from fire.
- **Watch out for:** the [Fire Clutch Ring](db:rings/ring-fire-clutch-ring). You take 10% more damage with it. Leave it off until you know a boss well.
- **Weak stretch:** the prison and the capital below it. Many things there shrug off fire, and the cutlass waits for stones. Use Black Flame.
::::

::::play{#izalith-fire-dancer-play-mist stage=mist}
- **Hotbar:** Great Combustion, Fire Surge, [Seething Chaos](db:spells/spell-seething-chaos), and at 24 Attunement Black Flame or [Black Fire Orb](db:spells/spell-black-fire-orb). [Great Chaos Fire Orb](db:spells/spell-great-chaos-fire-orb) replaces Seething Chaos if you like a quicker throw.
- **In a fight:** the cutlass for everything that burns. White Mist is slower and reaches farther: one long swing, then step back. Its skill is a stance that sends a frozen blade or a wave of ice along the ground.
- **Openers:** Seething Chaos sticks, then bursts hard. Throw it while a boss is busy with a long attack.
- **Bosses, cutlass:** :spoiler[Friede] in her first and second part, and :spoiler[the Master of the Depths and his wolf]. Use whichever sword is higher on :spoiler[Gael].
- **Bosses, White Mist:** :spoiler[the two demons and the Demon Prince], :spoiler[Friede's last part] and :spoiler[the Soul of Cinder]. The prince takes no fire at all.
- **Boss, lightning:** :spoiler[Midir] loses 70% of fire and 80% of dark. A raised [Silver Knight Sword](db:weapons/weapon-silver-knight-sword) does full damage. Hit only the **head**.
- **Watch out for:** two swords and heavy armour together. Look at your load before each fight.
::::

::::play{#izalith-fire-dancer-play-late stage=late}
- **Hotbar:** as before, with [Chaos Storm](db:spells/spell-chaos-storm) for big bosses that stand still.
- **In a fight:** nothing changes. Enemies have much more health, so layers of Fire Surge are worth more. Renew them every 10 seconds.
- **Bosses, cutlass:** :spoiler[Vordt, the Crystal Sage, the Deacons, the Darkwraith, the Watchers, the Frigid Wyvern, Aldrich, the Beheaded Knight, the twins and Pontiff Sulyvahn]. At +10 it beats the other two swords even where a boss is weak to those.
- **Bosses, White Mist:** :spoiler[the Stray Demon, the Dancer, Yhorm and the Soul of Cinder]. On :spoiler[Wolnir] it is about even with a cutlass at +10.
- **Boss, Jade Sword:** the first fighter in :spoiler[the dark court].
- **Watch out for:** old habits. The bosses of the first hours hit much harder now, and the cutlass no longer ends them in a minute.
::::

::::bracket{#izalith-fire-dancer-b-16-24 stage=early levels="16–24" after=09-shrine-1}
- **Attributes:** Vigor **14** first, then Strength **10** for the Jade Sword that comes next. Then Intelligence **16** and Faith **16**.
- **Spells:** Fire Surge and Flame Dash. Fireball for range.
- **Gear check:** Cutlass at **+2**, Pyromancy Flame at **+1**, Charred Band, Ring of Favor.
- **At 24:** 14 Vigor, 14 Attunement, 10 Endurance, 10 Vitality, 10 Strength, 15 Dexterity, 16 Intelligence, 16 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-25-35 stage=early levels="25–35" after=16-caimar}
- **Attributes:** Vigor **18**, Endurance **12**, then Intelligence **18** and Faith **18**.
- **Spells:** No change.
- **Gear check:** Jade Sword at **+3**, cutlass at **+2**, Chloranthy Ring.
- **At 35:** 18 Vigor, 14 Attunement, 12 Endurance, 10 Vitality, 10 Strength, 16 Dexterity, 18 Intelligence, 18 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-36-43 stage=early levels="36–43" after=24-shrine-2}
- **Attributes:** Attunement **18** for the third slot, Vigor **20**, then Intelligence **19** and Faith **19**.
- **Spells:** Great Combustion, Fire Surge, Flame Dash.
- **Gear check:** Cutlass at **+3**, Jade Sword at **+4**, Great Swamp tome handed in. Keep your Smoldering Stones.
- **At 43:** 20 Vigor, 18 Attunement, 12 Endurance, 10 Vitality, 10 Strength, 16 Dexterity, 19 Intelligence, 19 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-44-56 stage=chaos levels="44–56" after=40-shrine-3}
- **Attributes:** Faith **24** and Intelligence **23**. Erupting Flames needs 22 of both. Then Vigor **22** and Endurance **14**.
- **Spells:** Great Combustion, Fire Surge, Erupting Flames or Black Flame.
- **Gear check:** Chaos Flame at **+4**, Witch's Ring, Shell of Orcus, Void Flame.
- **At 56:** 22 Vigor, 18 Attunement, 14 Endurance, 10 Vitality, 10 Strength, 16 Dexterity, 23 Intelligence, 24 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-57-65 stage=chaos levels="57–65" after=45-untended}
- **Attributes:** Vigor **26**, then Intelligence **26** and Faith **26**.
- **Spells:** No change.
- **Gear check:** Cutlass at **+5**, Chaos Flame at **+6** if you have the Remains, Jade Sword at **+4**.
- **At 65:** 26 Vigor, 18 Attunement, 14 Endurance, 10 Vitality, 10 Strength, 16 Dexterity, 26 Intelligence, 26 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-66-78 stage=chaos levels="66–78" after=51-shrine-4}
- **Attributes:** Attunement **20** for 1,000 focus, Endurance **16**, then Intelligence **30** and Faith **30**.
- **Spells:** Great Combustion, Fire Surge, Seething Chaos.
- **Gear check:** 10 **Frozen Tears**, 14 **Twinkling Titanite** and 5,000 souls set aside for White Mist.
- **At 78:** 27 Vigor, 20 Attunement, 16 Endurance, 10 Vitality, 10 Strength, 16 Dexterity, 30 Intelligence, 30 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-79-92 stage=mist levels="79–92" after=65-shrine-5}
- **Attributes:** Vigor **30**, Endurance **18**, Dexterity **18**, Intelligence **34**, Faith **33**.
- **Spells:** Great Combustion, Seething Chaos, Black Flame.
- **Gear check:** White Mist at **+4**, Chaos Flame at **+8**, Chloranthy Ring+3.
- **At 92:** 30 Vigor, 20 Attunement, 18 Endurance, 10 Vitality, 10 Strength, 18 Dexterity, 34 Intelligence, 33 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-93-105 stage=mist levels="93–105" after=71-ending-1}
- **Attributes:** Attunement **24** for the fourth slot, then Intelligence **37** and Faith **36**.
- **Spells:** Great Combustion, Fire Surge, Seething Chaos, Black Flame.
- **Gear check:** Cutlass and Chaos Flame at **+10**, paid with the Remains of the rematches.
- **At 105:** 32 Vigor, 24 Attunement, 19 Endurance, 10 Vitality, 10 Strength, 18 Dexterity, 37 Intelligence, 36 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-106-115 stage=late levels="106–115" after=86-r2-kiln}
- **Attributes:** Vigor **36**, Endurance **20**, Intelligence **39** and Faith **39**.
- **Spells:** No change. Chaos Storm as a guest.
- **Gear check:** Life Ring+1 if you die with focus left over.
- **At 115:** 36 Vigor, 24 Attunement, 20 Endurance, 10 Vitality, 10 Strength, 18 Dexterity, 39 Intelligence, 39 Faith, 8 Luck.
::::

::::bracket{#izalith-fire-dancer-b-116-121 stage=late levels="116–121" after=92-r3-kiln}
- **Attributes:** Vigor **40**, which makes about 1,400 health. Then Intelligence **40** and Faith **40**.
- **Spells:** No change.
- **Gear check:** Nothing new. Spare stones go into White Mist.
- **At 121:** 40 Vigor, 24 Attunement, 20 Endurance, 10 Vitality, 10 Strength, 18 Dexterity, 40 Intelligence, 40 Faith, 8 Luck.
::::

::::loot{#izalith-fire-dancer-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Scales. Your cutlass takes nothing else.
- **Equip if found:** nothing. You start with the best you can use here.
- **Swap when:** never here.
- **Keep:** Your first **Twinkling Titanite**. It is for a sword you find soon.
- **Leave:** Shields. Both your hands are busy.
::::

::::loot{#izalith-fire-dancer-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** The ring on the roof: 10% more fire.
- **Equip if found:** [Charred Band](step:06-settlement-1-roof), [Ring of Favor](step:06-settlement-1-blind-room), [Flame Stoneplate Ring](step:07-settlement-2-stoneplate) for your own fire-breathing enemies.
- **Swap when:** you own both rings. Wear them beside the Great Swamp Ring.
- **Keep:** All Twinkling Titanite. Don't put it into the rapier.
- **Leave:** The [Bloodoath Rapier](db:weapons/weapon-bloodoath-rapier), unless something before the woods shrugs off your fire.
::::

::::loot{#izalith-fire-dancer-loot-3 from=10-road to=13-yoel}
- **Look for:** The broken arch in the wood. Your second sword lies on it.
- **Equip if found:** [Jade Sword](step:11-woods-arch), [Chloranthy Ring](step:11-woods-flooded).
- **Swap when:** a boss resists fire. Then the Jade Sword leads.
- **Keep:** Smoldering Stones. Stop raising the Pyromancy Flame at +1.
- **Leave:** The [Azure Spear](db:weapons/weapon-azure-spear). It is fire as well, heavier, and would need the other kind of stone.
::::

::::loot{#izalith-fire-dancer-loot-4 from=14-catacombs to=19-deacons}
- **Look for:** Two Smoldering Stones in the Catacombs, more Twinkling Titanite.
- **Equip if found:** nothing new to wear.
- **Swap when:** the Jade Sword is at +4. Its next level takes a Slab: stop there.
- **Keep:** Every **Smoldering Stone**.
- **Leave:** The Pyromancer's Parting Flame in the cathedral. A better flame comes soon, and both eat the same stones.
::::

::::loot{#izalith-fire-dancer-loot-5 from=20-farron-1 to=25-patches}
- **Look for:** The pyromancy tome in the deep water.
- **Equip if found:** [Great Combustion](step:24-shrine-2-cornyx), [Black Flame](step:24-shrine-2-einar).
- **Swap when:** you own Great Combustion. It takes the third slot and stays there.
- **Keep:** Every **Hollow's Remains** and **Soldier's Remains**.
- **Leave:** The second Great Swamp Ring. You wear it already.
::::

::::loot{#izalith-fire-dancer-loot-6 from=26-lake-1 to=28-lake-3}
- **Look for:** This lake is your home: the best flame, the best ring and five stones.
- **Equip if found:** [Witch's Ring](step:26-lake-1-witch), [Chaos Flame](step:27-lake-2-chaos-flame), [Izalith Disciples](step:28-lake-3-disciples) badge.
- **Swap when:** you own the Chaos Flame. All your saved stones go into it.
- **Keep:** The **Molten Titanite** from here. The flame needs it from +5 on.
- **Leave:** The [Blade of the Fallen Prince](db:weapons/weapon-blade-of-the-fallen-prince). It is fire too, heavier, and starts at +0. The [Fire Clutch Ring](db:rings/ring-fire-clutch-ring) can wait in the bag.
::::

::::loot{#izalith-fire-dancer-loot-7 from=29-irithyll-1 to=32-irithyll-4}
- **Look for:** **Frozen Tears**. Eight lie here, and ten buy your dark sword.
- **Equip if found:** [Silver Knight Sword](step:31-irithyll-3-sword), which you keep for one dragon.
- **Swap when:** nothing here beats what you hold.
- **Keep:** The [Ring of Manus](db:rings/ring-ring-of-manus). You wear it later with White Mist.
- **Leave:** The Ring of the Lost. 75,000 souls are eight levels.
::::

::::loot{#izalith-fire-dancer-loot-8 from=33-dungeon-1 to=40-shrine-3}
- **Look for:** The dark flame behind the sewer, and a fire spell in the rats' room.
- **Equip if found:** [Void Flame](step:34-dungeon-2-void-flame), [Profaned Flame](step:34-dungeon-2-profaned-flame), [Erupting Flames](step:35-capital-floor), [Shell of Orcus](step:40-shrine-3-shells).
- **Swap when:** you own the Void Flame. It replaces the Dark Flame.
- **Keep:** The **Titanite Slab** from the maze. It waits for the cutlass.
- **Leave:** The [Dark Clutch Ring](db:rings/ring-dark-clutch-ring).
::::

::::loot{#izalith-fire-dancer-loot-9 from=41-dancer to=47-archdragon-2}
- **Look for:** One Titanite Scale in the castle's yard. It makes the cutlass +4.
- **Equip if found:** nothing new to wear. Look for stones.
- **Swap when:** the cutlass is at +5. From there on it beats the Jade Sword wherever fire works.
- **Keep:** 14 **Twinkling Titanite** for White Mist.
- **Leave:** The [Lothric Priest Sword](db:weapons/weapon-lothric-priest-sword). Your sword from Irithyll does the same work.
::::

::::loot{#izalith-fire-dancer-loot-10 from=48-archives-1 to=53-pontiff}
- **Look for:** The late pyromancies at Cornyx's.
- **Equip if found:** [Seething Chaos](step:51-shrine-4-cornyx).
- **Swap when:** you own it. It takes Flame Dash's place for bosses.
- **Keep:** The Elementalist Flame is for the list. It is weak in everything.
- **Leave:** Scholar Ring. It raises Intelligence alone.
::::

::::loot{#izalith-fire-dancer-loot-11 from=54-ariandel-1 to=57-friede}
- **Look for:** The altar in the cave. Trade there before you go on.
- **Equip if found:** [White Mist](step:54-ariandel-1-white-mist).
- **Swap when:** the blade is at +2 or more. It then replaces the Jade Sword in the second place.
- **Keep:** The Jade Sword, in the box. A few bosses are still weak to magic.
- **Leave:** The [Frozen Flame](db:weapons/weapon-frozen-flame). It is as good as your Void Flame, no better.
::::

::::loot{#izalith-fire-dancer-loot-12 from=58-dreg-1 to=64-gael}
- **Look for:** Molten Titanite below the heap, and Twinkling Titanite for the lightning sword.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy).
- **Swap when:** you own it. It replaces the plain one.
- **Keep:** The **Molten Titanite Slab**. Only the last level of your flame needs it.
- **Leave:** The boss weapons. They belong to the collection.
::::

::::loot{#izalith-fire-dancer-loot-13 from=65-shrine-5 to=71-ending-1}
- **Look for:** Remains. Each rematch leaves one.
- **Equip if found:** [Great Chaos Fire Orb](step:65-shrine-5-cornyx), [Chaos Storm](step:65-shrine-5-cornyx).
- **Swap when:** cutlass and flame are both at +10. Then the build is complete.
- **Keep:** Spare Twinkling Titanite for White Mist.
- **Leave:** Power Within. It drains health you don't have.
::::

::::loot{#izalith-fire-dancer-loot-14 from=72-r2-start to=79-r2-aldrich}
- **Look for:** Rings only.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring).
- **Swap when:** you die with focus left over. It then takes the place of the Ring of Favor.
- **Keep:** All three swords.
- **Leave:** All boss weapons, unless a list still misses them.
::::

::::loot{#izalith-fire-dancer-loot-15 from=80-r2-dungeon to=86-r2-kiln}
- **Look for:** Stones for White Mist, nothing else.
- **Equip if found:** nothing new.
- **Swap when:** a boss note says so.
- **Keep:** Cutlass and flame as they are.
- **Leave:** The token farms, unless you play for the lists.
::::

::::loot{#izalith-fire-dancer-loot-16 from=87-r3-start to=92-r3-kiln}
- **Look for:** Nothing. You only pass through.
- **Equip if found:** nothing. The build is finished.
- **Swap when:** a boss note says so. Swap the weapon, never the plan.
- **Keep:** One flask more than you think you need before the last fight.
- **Leave:** Everything beside the road.
::::

::::note{#izalith-fire-dancer-note-01-cemetery-character for=01-cemetery-character}
Choose **Izalith Legionnaire** and the **Alchemy Reagents**. The cutlass hits harder than nearly every other starting weapon.
::::

::::note{#izalith-fire-dancer-note-01-cemetery-estus for=01-cemetery-estus}
The crystal lizard here drops a **Titanite Scale**. Come back for it when you dare. It is for you, and your cutlass takes no other stone.
::::

::::note{#izalith-fire-dancer-note-01-cemetery-boss for=01-cemetery-boss}
He takes 15% off your fire, but the cutlass is still strong enough. Most of his own hits are fire too.

:::plan
Stay close at his side. Cut twice after the slam with both paws, then roll. Use Fire Surge while he breathes fire the other way.
:::
::::

::::note{#izalith-fire-dancer-note-02-firelink-level for=02-firelink-level}
Your first four points go into **Vigor**.
::::

::::note{#izalith-fire-dancer-note-02-firelink-smith for=02-firelink-smith}
Your cutlass takes **Titanite Scales**, not normal shards. Don't spend shards on another weapon.
::::

::::note{#izalith-fire-dancer-note-02-firelink-badges for=02-firelink-badges}
Wear **Followers of Flame**. Enemies then sometimes drop **Smoldering Stones**, the stone for your flame.
::::

::::note{#izalith-fire-dancer-note-02-firelink-spells for=02-firelink-spells}
None of these five is for you. Save 2,000 souls for **Fireball** at Cornyx's.
::::

::::note{#izalith-fire-dancer-note-03-high-wall-1-mail-breaker for=03-high-wall-1-mail-breaker}
The **Smoldering Stones** here are for you. Three of them make your Pyromancy Flame **+1**. Keep all others: a better flame comes later.
::::

::::note{#izalith-fire-dancer-note-04-high-wall-2-room for=04-high-wall-2-room}
Keep the Twinkling Titanite. Your **second** sword takes it.
::::

::::note{#izalith-fire-dancer-note-04-high-wall-2-lift for=04-high-wall-2-lift}
The two **Titanite Scales** on this part of the wall are for you. The cutlass goes to **+1**.
::::

::::note{#izalith-fire-dancer-note-05-vordt-boss for=05-vordt-boss}
He takes fire in full.

:::plan
Hold Fire Surge on his back leg for a second, then cut. When he charges, roll sideways. Don't dash into the ice he leaves on the ground.
:::
::::

::::note{#izalith-fire-dancer-note-06-settlement-1-big-house for=06-settlement-1-big-house}
Two more **Titanite Scales** in this part, and two behind the gate by the tree. With three of them the cutlass is **+2**.
::::

::::note{#izalith-fire-dancer-note-06-settlement-1-rapier for=06-settlement-1-rapier}
A light dark blade you can use at once. It is a spare until the woods. Don't feed it stones.
::::

::::note{#izalith-fire-dancer-note-06-settlement-1-roof for=06-settlement-1-roof}
**Charred Band**: 10% more fire. Put it on and leave it on.
::::

::::note{#izalith-fire-dancer-note-07-settlement-2-stoneplate for=07-settlement-2-stoneplate}
Good against enemies that burn you. You will want it at the lake.
::::

::::note{#izalith-fire-dancer-note-08-settlement-3-tomes for=08-settlement-3-tomes}
None of these books is for Cornyx. His first one lies in the swamp.
::::

::::note{#izalith-fire-dancer-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
Nothing here fits you. Leave all seven for later.
::::

::::note{#izalith-fire-dancer-note-09-shrine-1-fire-earth for=09-shrine-1-fire-earth}
Buy **Fireball** today. Flame Dart is only for the list. The other five can wait for weeks.
::::

::::note{#izalith-fire-dancer-note-09-shrine-1-faith for=09-shrine-1-faith}
**Heal** works for you from 15 Faith on, but it needs a talisman or chime in your hand. Leave the rest.
::::

::::note{#izalith-fire-dancer-note-09-shrine-1-ring for=09-shrine-1-ring}
Wait. You own two good spells and two slots.
::::

::::note{#izalith-fire-dancer-note-09-shrine-1-tool for=09-shrine-1-tool}
Pyromancy Flame to **+1** with 3 **Smoldering Stones**, no further. The route has given you two, so you may have to wait for a drop. Save every other one.
::::

::::note{#izalith-fire-dancer-note-09-shrine-1-weapon for=09-shrine-1-weapon}
**Cutlass** to **+2** with Titanite Scales: 2 stones, then 3.
::::

::::note{#izalith-fire-dancer-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Skip this. The cutlass can't be infused.
::::

::::note{#izalith-fire-dancer-note-09-shrine-1-level for=09-shrine-1-level}
Strength **10** now. The next area has the sword that needs it.
::::

::::note{#izalith-fire-dancer-note-11-woods-arch for=11-woods-arch}
**Your second sword.** The Jade Sword is pure magic and can poison. It needs 10 Strength and 10 Dexterity, 12 Intelligence and 12 Faith. All your **Twinkling Titanite** goes into it: +2 at once, +3 with the stones from the road.
::::

::::note{#izalith-fire-dancer-note-11-woods-flooded for=11-woods-flooded}
Put the ring on. The spear is fire like your cutlass, so leave it in the box.
::::

::::note{#izalith-fire-dancer-note-12-sage-boss for=12-sage-boss}
Fire does a tenth more here.

:::plan
Flame Dash to it as soon as it shows itself. Two cuts, a breath of Fire Surge, and it is gone again.
:::
::::

::::note{#izalith-fire-dancer-note-13-yoel-kit for=13-yoel-kit}
Your kit: cutlass at **+2**, Jade Sword at **+3**, Pyromancy Flame at +1, Chloranthy Ring.
::::

::::note{#izalith-fire-dancer-note-14-catacombs-swordsman for=14-catacombs-swordsman}
He is quick and makes you bleed. Fire Surge through his chain, cuts after it.
::::

::::note{#izalith-fire-dancer-note-15-wolnir-boss for=15-wolnir-boss}
He loses a quarter of your fire and takes a fifth **more** magic. **Jade Sword**.

:::plan
He fights on foot with a great axe. Roll into his swings and hit once or twice after the last. Long wind-up? Leave: a dark burst follows. He can't be poisoned.
:::
::::

::::note{#izalith-fire-dancer-note-15-wolnir-spend for=15-wolnir-spend}
Vigor **18** first. Then the two casting stats, always level with each other.
::::

::::note{#izalith-fire-dancer-note-16-caimar-damage for=16-caimar-damage}
**Cutlass.** Fire goes through in full, and magic loses a quarter, so the Jade Sword stays in the bag.
::::

::::note{#izalith-fire-dancer-note-16-caimar-boss for=16-caimar-boss}
He hits half with magic. Cutlass.

:::plan
Hit and heal while he **circles**, not when he jumps back. He often sidesteps a spell, so cast only right beside him. At 60% he stomps and shrugs off most damage: wait.
:::
::::

::::note{#izalith-fire-dancer-note-17-cathedral-1-spend for=17-cathedral-1-spend}
Jade Sword to **+4**. That takes five Twinkling Titanite.
::::

::::note{#izalith-fire-dancer-note-18-cathedral-2-flame for=18-cathedral-2-flame}
The stronger flame here needs the same stones as the one you meet at the lake. Keep your stones.
::::

::::note{#izalith-fire-dancer-note-18-cathedral-2-evangelist for=18-cathedral-2-evangelist}
She sets the ground on fire, and you do the same to her. Stay behind her back.
::::

::::note{#izalith-fire-dancer-note-19-deacons-boss for=19-deacons-boss}
Your fire does 20% more. One of your best fights.

:::plan
Fire Surge over the whole crowd first, then cut at the red one. Don't chase wounded ones, they heal. In the second part go round the mist.
:::
::::

::::note{#izalith-fire-dancer-note-20-farron-1-pyromancy-tome for=20-farron-1-pyromancy-tome}
**The tome this build waits for.** It opens Great Combustion and Fire Orb.
::::

::::note{#izalith-fire-dancer-note-20-farron-1-alacrity for=20-farron-1-alacrity}
The two **Titanite Scales** here, and the one in the mud by the hammer, take the cutlass to **+3**.
::::

::::note{#izalith-fire-dancer-note-21-farron-2-dark-sword for=21-farron-2-dark-sword}
Needs 16 Strength. Only for the list.
::::

::::note{#izalith-fire-dancer-note-21-farron-2-knight for=21-farron-2-knight}
Fire goes through in full. **Cutlass.** Half of each of his hits is dark.

:::plan
Nothing staggers him. Two cuts after a chain, then out. Keep stamina for two rolls: his free hand takes half your health.
:::
::::

::::note{#izalith-fire-dancer-note-22-farron-3-crab for=22-farron-3-crab}
You have worn this ring since the start. Take it for the list.
::::

::::note{#izalith-fire-dancer-note-22-farron-3-demon for=22-farron-3-demon}
**The first boss that laughs at fire:** it loses 70%. **Jade Sword**, which loses only a quarter. His own hits are plain blows, not fire.

:::plan
Stay behind the legs. Poison from the blade is a bonus. Cast nothing but Flame Dash to get out.
:::
::::

::::note{#izalith-fire-dancer-note-23-watchers-boss for=23-watchers-boss}
Magic does 20% more: **Jade Sword** at +4. Fire goes through in full too, so Great Combustion fits if you own it.

:::plan
Cut the main one while the red-eyed one keeps him busy. In the second part he burns. Wear the Flame Stoneplate Ring.
:::
::::

::::note{#izalith-fire-dancer-note-24-shrine-2-tomes for=24-shrine-2-tomes}
**Cornyx first**, then Einar. Both books bring you spells for today.
::::

::::note{#izalith-fire-dancer-note-24-shrine-2-level for=24-shrine-2-level}
Attunement **18**. Great Combustion needs the third slot.
::::

::::note{#izalith-fire-dancer-note-24-shrine-2-weapon for=24-shrine-2-weapon}
Cutlass to **+3** with four Titanite Scales. Your next ones come slowly, so don't spend them elsewhere.
::::

::::note{#izalith-fire-dancer-note-24-shrine-2-tool for=24-shrine-2-tool}
Don't raise the Pyromancy Flame now. The better flame lies two areas ahead.
::::

::::note{#izalith-fire-dancer-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Tick it. None of your weapons can be infused.
::::

::::note{#izalith-fire-dancer-note-24-shrine-2-cornyx for=24-shrine-2-cornyx}
**Great Combustion** (4,000) first, then **Flash Sweat** for the lake. You own Fire Surge already. Fire Orb is a good third.
::::

::::note{#izalith-fire-dancer-note-24-shrine-2-einar for=24-shrine-2-einar}
**Black Flame** (4,000) is your dark blow. Buy a **Dark Flame** from the Handmaid for 1,000 to cast it. Leave the other four.
::::

::::note{#izalith-fire-dancer-note-24-shrine-2-olek-weapons for=24-shrine-2-olek-weapons}
Not for you. Your Jade Sword is better than both.
::::

::::note{#izalith-fire-dancer-note-26-lake-1-demon for=26-lake-1-demon}
Fire loses 85%. **Jade Sword** and Black Flame. His own swings are pure fire.

:::plan
Flame Stoneplate Ring on, Flash Sweat before you go in. Behind the legs. Run from the slow high wind-up and hit after the blast.
:::
::::

::::note{#izalith-fire-dancer-note-26-lake-1-witch for=26-lake-1-witch}
**15% more fire.** It replaces the Great Swamp Ring.
::::

::::note{#izalith-fire-dancer-note-27-lake-2-molten for=27-lake-2-molten}
Molten Titanite is for your flame, from +5 on. Keep it.
::::

::::note{#izalith-fire-dancer-note-27-lake-2-chaos-flame for=27-lake-2-chaos-flame}
**Your flame for the rest of the game.** Put all saved Smoldering Stones in: 3 for +1, 5 for +2.
::::

::::note{#izalith-fire-dancer-note-28-lake-3-disciples for=28-lake-3-disciples}
Your badge for bosses: 5% more fire.
::::

::::note{#izalith-fire-dancer-note-28-lake-3-clutch for=28-lake-3-clutch}
15% more fire, but you take 10% more damage. In the bag for now.
::::

::::note{#izalith-fire-dancer-note-28-lake-3-blade for=28-lake-3-blade}
The five **Smoldering Stones** beside it are the real prize. The sword itself is for the list.
::::

::::note{#izalith-fire-dancer-note-28-lake-3-boss for=28-lake-3-boss}
Fire loses 70%, dark 20%. Magic does 20% **more**: **Jade Sword**.

:::plan
Flash Sweat and Flame Stoneplate Ring. When he slams three times in a row, leave and wait for the fourth burst. Nearly dead, he makes one last explosion. Run, then finish him.
:::
::::

::::note{#izalith-fire-dancer-note-28-lake-3-tomes for=28-lake-3-tomes}
The Izalith tome goes to **Cornyx**. His strongest spells stand behind it.
::::

::::note{#izalith-fire-dancer-note-30-irithyll-2-manus-ring for=30-irithyll-2-manus-ring}
Keep it for White Mist and Black Flame: 15% more dark damage.
::::

::::note{#izalith-fire-dancer-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
Good for a caster with many spells, but 25,000 souls is too much now. Come back after the castle.
::::

::::note{#izalith-fire-dancer-note-31-irithyll-3-sword for=31-irithyll-3-sword}
**Take this seriously.** It is lightning, you can hold it already, and one dragon near the end takes nothing else in full.
::::

::::note{#izalith-fire-dancer-note-31-irithyll-3-pontiff-knight for=31-irithyll-3-pontiff-knight}
Weak to fire. Cutlass and Great Combustion.
::::

::::note{#izalith-fire-dancer-note-32-irithyll-4-handin for=32-irithyll-4-handin}
Nothing here is urgent for you. Save the souls for levels.
::::

::::note{#izalith-fire-dancer-note-33-dungeon-1-two-chests for=33-dungeon-1-two-chests}
The ring costs you 10% more damage taken. Leave it in the bag.
::::

::::note{#izalith-fire-dancer-note-34-dungeon-2-profaned-flame for=34-dungeon-2-profaned-flame}
Yours: 15 Intelligence and Faith, 375 focus. It sets a far enemy on fire.
::::

::::note{#izalith-fire-dancer-note-34-dungeon-2-void-flame for=34-dungeon-2-void-flame}
It replaces the **Dark Flame**. Give it all your **Murky Sediment**: you have no other use for it, except for missing Frozen Tears.
::::

::::note{#izalith-fire-dancer-note-35-capital-floor for=35-capital-floor}
**Erupting Flames** needs 22 Intelligence and 22 Faith. Strong, and it finds its target by itself.
::::

::::note{#izalith-fire-dancer-note-36-labyrinth-maze for=36-labyrinth-maze}
Keep the **Titanite Slab** for the cutlass. It needs to be +4 first.
::::

::::note{#izalith-fire-dancer-note-36-labyrinth-champion for=36-labyrinth-champion}
The step warns of strong spells in here. Swords only. It fights with fire, so start with the Jade Sword. What it resists isn't measured.
::::

::::note{#izalith-fire-dancer-note-37-yhorm-boss for=37-yhorm-boss}
Fire loses 60%. **Jade Sword**, and Black Flame, which does 20% more. The sword from his hall brings him down once, when he has lost about a quarter of his health.

:::plan
Hit the resting hand. When he kneels, Black Flame at the head, then leave at once: fire bursts where he fell.
:::
::::

::::note{#izalith-fire-dancer-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
Fire does 20% more. Cutlass at the head.

:::plan
Run beside the breath to the head. Great Combustion while it is still breathing.
:::
::::

::::note{#izalith-fire-dancer-note-39-aldrich-ready for=39-aldrich-ready}
Cutlass and Great Combustion. Leave the Jade Sword and Black Flame: he shrugs off 40% of both.
::::

::::note{#izalith-fire-dancer-note-39-aldrich-boss for=39-aldrich-boss}
Fire does a tenth more.

:::plan
Stay in front of his upper body, within a few steps: from far away he starts to cast. When he sinks, keep running. The burst comes where you stand.
:::
::::

::::note{#izalith-fire-dancer-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: Chaos Flame **+4**, Shell of Orcus, Carthus Flame Arc, then the rest of the list. The cutlass waits for a Titanite Scale.
::::

::::note{#izalith-fire-dancer-note-40-shrine-3-fire for=40-shrine-3-fire}
You started with Flame Dash. **Carthus Flame Arc** first: 80 more fire on the cutlass. **Black Fire Orb** second. Leave the rest for later.
::::

::::note{#izalith-fire-dancer-note-40-shrine-3-shells for=40-shrine-3-shells}
**Shell of Orcus** first: 10% more fire, and your spells get cheaper.
::::

::::note{#izalith-fire-dancer-note-40-shrine-3-weapon for=40-shrine-3-weapon}
Still at +3? The next **Titanite Scale** lies in the castle's yard. Keep the Slab.
::::

::::note{#izalith-fire-dancer-note-40-shrine-3-tool for=40-shrine-3-tool}
Smoldering Stones first, to **+4**. Then **Cornyx** trades the **Molten Titanite**.
::::

::::note{#izalith-fire-dancer-note-40-shrine-3-altar-chaos for=40-shrine-3-altar-chaos}
**Detonation** is a big blast around you, 25 Intelligence and 25 Faith. Buy it when souls are left, not before.
::::

::::note{#izalith-fire-dancer-note-41-dancer-boss for=41-dancer-boss}
She loses 30% of your fire and magic and takes 20% **more** dark. Cutlass for quick cuts, **Black Flame** for the big openings.

:::plan
One or two cuts after each string, then wait: most strings have one more blow at the end. Black Flame after the long spin.
:::
::::

::::note{#izalith-fire-dancer-note-42-garden-boss for=42-garden-boss}
Fire in full, dark 40% less. Cutlass.

:::plan
He fights with a halberd, like a man, not a beast. Roll into the swings and stay at his side. At about half health, run out before the dark blast.
:::
::::

::::note{#izalith-fire-dancer-note-43-castle-1-straight for=43-castle-1-straight}
The **Titanite Scale** in this yard makes the cutlass **+4**. Travel back once: with your Slab it goes straight to **+5**.
::::

::::note{#izalith-fire-dancer-note-44-castle-2-priest for=44-castle-2-priest}
Your Silver Knight Sword does the same work. For the list.
::::

::::note{#izalith-fire-dancer-note-44-castle-2-boss for=44-castle-2-boss}
Fire does a tenth more. Cutlass.
::::

::::note{#izalith-fire-dancer-note-45-untended-boss for=45-untended-boss}
The first one loses half your fire and nearly all dark: **Jade Sword**, 10% more. The second one takes a tenth more **fire**: cutlass. No Black Flame at all.

:::plan
The first is a slow giant: stay behind the legs and leave at a long wind-up. Against the second stay close and hit after two swings. Don't throw fire from far away in front of her: she dashes at you.
:::
::::

::::note{#izalith-fire-dancer-note-46-archdragon-1-boss for=46-archdragon-1-boss}
Magic does 15% more, fire goes through in full. **Cutlass**: with your fire rings it beats the Jade Sword even here.
::::

::::note{#izalith-fire-dancer-note-47-archdragon-2-boss for=47-archdragon-2-boss}
The winged one loses half your fire: **Jade Sword** on its head.

:::plan
The king himself takes a tenth more fire, so swap to the cutlass. At about 60% step well away from him and keep moving through the storm.
:::
::::

::::note{#izalith-fire-dancer-note-48-archives-1-bone for=48-archives-1-bone}
This flame casts everything, but all of it weakly. Only for the list.
::::

::::note{#izalith-fire-dancer-note-50-princes-boss for=50-princes-boss}
Cutlass. Neither of them resists fire, and the younger shrugs off magic.

:::plan
Cut the elder's side after his swing. When the younger rides on his back, turn and burn him.
:::
::::

::::note{#izalith-fire-dancer-note-51-shrine-4-ten for=51-shrine-4-ten}
Your **cutlass** can go there on its own path. From +5 it takes Metallic Titanite, which **Greirat** trades for Remains. For the achievement now, a cheap normal weapon is quicker.
::::

::::note{#izalith-fire-dancer-note-51-shrine-4-infuse for=51-shrine-4-infuse}
Use the bought Dagger, as the step says. Your weapons can't be infused.
::::

::::note{#izalith-fire-dancer-note-51-shrine-4-shells for=51-shrine-4-shells}
Your Shell stays on for the cutlass and for spells. **Shell of Asmodeus** adds 12% to every weapon. Wear it later with the dark or the lightning sword, where yours does nothing.
::::

::::note{#izalith-fire-dancer-note-51-shrine-4-cornyx for=51-shrine-4-cornyx}
**Seething Chaos** (6,000) first. It needs 17 of both stats and bursts hard. The rest is for the list.
::::

::::note{#izalith-fire-dancer-note-53-pontiff-ready for=53-pontiff-ready}
Cutlass: fire does a tenth more. No Jade Sword, he shrugs off almost a third of magic.
::::

::::note{#izalith-fire-dancer-note-53-pontiff-boss for=53-pontiff-boss}
Your fire is right here.

:::plan
Two cuts, Great Combustion, out. When he heals to full, keep away from the blast. Only then does he take a spear. Watch it from a distance first, then hit after his last thrust.
:::
::::

::::note{#izalith-fire-dancer-note-54-ariandel-1-ready for=54-ariandel-1-ready}
Bring **10 Frozen Tears**, **14 Twinkling Titanite** and **5,000 souls**. Your dark sword waits at the first altar.
::::

::::note{#izalith-fire-dancer-note-54-ariandel-1-frozen-flame for=54-ariandel-1-frozen-flame}
No better than your Void Flame. For the list. The tears here are for you.
::::

::::note{#izalith-fire-dancer-note-54-ariandel-1-white-mist for=54-ariandel-1-white-mist}
**Your dark sword.** It needs 15 Dexterity, 15 Intelligence and 15 Faith, and weighs 8. Take it home once and put in 14 Twinkling Titanite: **+4**.
::::

::::note{#izalith-fire-dancer-note-56-ariandel-3-boss for=56-ariandel-3-boss}
Cutlass. The human one takes a tenth more fire. The wolf loses a fifth of it, but even more of everything else.

:::plan
The wolf only comes when the first bar is almost empty. Go slowly to a quarter, then burn with everything you have. Then the wolf is alone.
:::
::::

::::note{#izalith-fire-dancer-note-57-friede-ready for=57-friede-ready}
Both swords and both flames. Set Great Combustion, Black Flame and Fire Surge.
::::

::::note{#izalith-fire-dancer-note-57-friede-boss for=57-friede-boss}
Fire for the first two parts, **White Mist** for the last: dark does 15% more there.

:::plan
Wait for the puff of snow where she lands, then cut. Don't throw spells from afar in front of her: she dashes at you. In part two burn the big one from behind.
:::
::::

::::note{#izalith-fire-dancer-note-59-dreg-2-demon-breath for=59-dreg-2-demon-breath}
The **Molten Titanite Slab** in the hut is the last stone of your flame. Keep it.
::::

::::note{#izalith-fire-dancer-note-59-dreg-2-ready for=59-dreg-2-ready}
No fire at all in this fight. White Mist, Ring of Manus, Black Flame and Black Fire Orb. The Flame Stoneplate Ring protects you.
::::

::::note{#izalith-fire-dancer-note-59-dreg-2-boss for=59-dreg-2-boss}
**White Mist.** The two lose half your fire, the last one all of it.

:::plan
Black Fire Orb while it flies in, White Mist when it lands. Watch out in the second part: habit makes you cast fire.
:::
::::

::::note{#izalith-fire-dancer-note-61-ringed-2-dragon for=61-ringed-2-dragon}
Silver Knight Sword. He takes lightning in full and little of the rest.
::::

::::note{#izalith-fire-dancer-note-62-midir-ready for=62-midir-ready}
**Fire loses 70%, dark 80%.** Raise the **Silver Knight Sword** with all the Twinkling Titanite you have left. 9 stones make +3. Even +2 beats your other swords here. Leave White Mist at home.
::::

::::note{#izalith-fire-dancer-note-62-midir-boss for=62-midir-boss}
Lightning sword, head only. Expect the longest fight of this build.

:::plan
Both hands on the sword. Two hits on the head after the claws, then wait. No spells: they do a third.
:::
::::

::::note{#izalith-fire-dancer-note-63-euclus-boss for=63-euclus-boss}
Everything loses about a third here, lightning more. Cutlass.

:::plan
Stay in **front** of him, a little to one side. At his side or back he grabs. Keep spells short. While he changes at about 60%, heal instead of hitting.
:::
::::

::::note{#izalith-fire-dancer-note-64-gael-boss for=64-gael-boss}
All your elements lose 35%. Use the sword with the highest level, most likely the cutlass.

:::plan
Seething Chaos while he comes at you in a long leap. Cuts only after a full string.
:::
::::

::::note{#izalith-fire-dancer-note-65-shrine-5-plan for=65-shrine-5-plan}
First the stones for flame and cutlass, then **Great Chaos Fire Orb**. The other schools come last.
::::

::::note{#izalith-fire-dancer-note-65-shrine-5-cornyx for=65-shrine-5-cornyx}
**Great Chaos Fire Orb** first, **Chaos Storm** second. Leave Power Within in the bag: it eats health.
::::

::::note{#izalith-fire-dancer-note-65-shrine-5-tool for=65-shrine-5-tool}
**Cornyx** trades the **Molten Titanite**. The Slab you have from the heap, so you need no Champion's Remains here.
::::

::::note{#izalith-fire-dancer-note-65-shrine-5-weapon for=65-shrine-5-weapon}
**Cutlass** first. From +5 to **+10** it eats 3 small Metallic stones, 3 large ones, 2 chunks and a slab. Your flame wants Remains too, so count them before you trade. White Mist can stay at +4.
::::

::::note{#izalith-fire-dancer-note-66-statues-1-watchdog-1 for=66-statues-1-watchdog-1}
Cutlass. He takes 15% off your fire, and it doesn't matter any more.
::::

::::note{#izalith-fire-dancer-note-66-statues-1-watchdog-2 for=66-statues-1-watchdog-2}
You own the cutlass already. Tick this and go on.
::::

::::note{#izalith-fire-dancer-note-66-statues-1-vordt for=66-statues-1-vordt}
Cutlass. He takes a tenth more dark, which makes White Mist nearly as good.
::::

::::note{#izalith-fire-dancer-note-66-statues-1-darkwraith for=66-statues-1-darkwraith}
Cutlass. No dark.
::::

::::note{#izalith-fire-dancer-note-66-statues-1-caimar-1 for=66-statues-1-caimar-1}
White Mist or cutlass, about even. Dark does 15% more.
::::

::::note{#izalith-fire-dancer-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
Cutlass. Magic does 20% more, but the Jade Sword is still behind. No dark.
::::

::::note{#izalith-fire-dancer-note-66-statues-1-wolnir for=66-statues-1-wolnir}
White Mist. He loses a quarter of your fire.
::::

::::note{#izalith-fire-dancer-note-66-statues-1-demon-king for=66-statues-1-demon-king}
Jade Sword. Fire fails, dark loses a fifth.
::::

::::note{#izalith-fire-dancer-note-67-statues-2-armour for=67-statues-2-armour}
Cutlass. No dark.
::::

::::note{#izalith-fire-dancer-note-67-statues-2-king for=67-statues-2-king}
Cutlass.
::::

::::note{#izalith-fire-dancer-note-67-statues-2-yhorm-1 for=67-statues-2-yhorm-1}
White Mist. Dark does a fifth more.
::::

::::note{#izalith-fire-dancer-note-67-statues-2-princes for=67-statues-2-princes}
Cutlass.
::::

::::note{#izalith-fire-dancer-note-67-statues-2-pontiff for=67-statues-2-pontiff}
Cutlass. Keep half your flasks for the part with the spear.
::::

::::note{#izalith-fire-dancer-note-67-statues-2-euclus for=67-statues-2-euclus}
Cutlass. Stay in front of him, never at his side.
::::

::::note{#izalith-fire-dancer-note-67-statues-2-midir for=67-statues-2-midir}
Silver Knight Sword on the head.
::::

::::note{#izalith-fire-dancer-note-67-statues-2-spend for=67-statues-2-spend}
**Cutlass to +10 first, then the flame.** If Remains run short, leave the flame at +8.
::::

::::note{#izalith-fire-dancer-note-68-farm-1-chaos for=68-farm-1-chaos}
Both spells are fire. Apocalyptic Flames and Chaos Beam are nice to have, never needed.
::::

::::note{#izalith-fire-dancer-note-69-kiln-supplies for=69-kiln-supplies}
White Mist, the Void Flame and the Ring of Manus. Protection against fire for yourself.
::::

::::note{#izalith-fire-dancer-note-69-kiln-boss for=69-kiln-boss}
Fire loses 40%, dark does 15% more: **White Mist** and Black Flame.

:::plan
Step in when it changes its stance, one long swing, and out. Press it when it starts to heal. Keep half your flasks for the second bar.
:::
::::

::::note{#izalith-fire-dancer-note-70-rekindled-watcher for=70-rekindled-watcher}
Cutlass and Great Combustion. He should take fire in full, as at the first time. His blade burns: Flame Stoneplate Ring.
::::

::::note{#izalith-fire-dancer-note-70-rekindled-yhorm for=70-rekindled-yhorm}
He should shrug off fire as before. **White Mist.**

:::plan
Stay at his feet. Far away he never rests. At 40% run far out from the fire storm.
:::
::::

::::note{#izalith-fire-dancer-note-71-ending-1-greirat-shop for=71-ending-1-greirat-shop}
The last chance to trade Remains for **Metallic Titanite**. Is the cutlass at +10? If not, spend them here.
::::

::::note{#izalith-fire-dancer-note-71-ending-1-souls for=71-ending-1-souls}
Attunement **24** comes before more Faith: the fourth slot is for Black Flame.
::::

::::note{#izalith-fire-dancer-note-72-r2-start-guardian for=72-r2-start-guardian}
Cutlass. He dies much faster than at the start of your first run.
::::

::::note{#izalith-fire-dancer-note-72-r2-start-ring for=72-r2-start-ring}
**Life Ring+1** is good for you. It replaces the Ring of Favor if you die often.
::::

::::note{#izalith-fire-dancer-note-72-r2-start-boss for=72-r2-start-boss}
Cutlass at the back legs. At +10 it beats White Mist even here.
::::

::::note{#izalith-fire-dancer-note-73-r2-settlement-sage for=73-r2-settlement-sage}
Cutlass: a tenth more fire.
::::

::::note{#izalith-fire-dancer-note-73-r2-settlement-demon for=73-r2-settlement-demon}
No fire. White Mist.
::::

::::note{#izalith-fire-dancer-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
White Mist, or a cutlass at +10: about even. Hit after his last swing, leave at a long wind-up.
::::

::::note{#izalith-fire-dancer-note-74-r2-catacombs-demon for=74-r2-catacombs-demon}
No fire here either. White Mist goes through in full.
::::

::::note{#izalith-fire-dancer-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
Cutlass and Great Combustion: 20% more.
::::

::::note{#izalith-fire-dancer-note-76-r2-graves-boss for=76-r2-graves-boss}
Jade Sword first, cutlass second. White Mist stays in the box.

:::plan
Behind the legs of the first. Close to the second, and never drink in front of her.
:::
::::

::::note{#izalith-fire-dancer-note-77-r2-farron-darkwraith for=77-r2-farron-darkwraith}
Cutlass. No dark.
::::

::::note{#izalith-fire-dancer-note-77-r2-farron-boss for=77-r2-farron-boss}
Cutlass. No dark.
::::

::::note{#izalith-fire-dancer-note-78-r2-irithyll-pontiff-knight for=78-r2-irithyll-pontiff-knight}
Fire again.
::::

::::note{#izalith-fire-dancer-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
Cutlass: 20% more fire.
::::

::::note{#izalith-fire-dancer-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
Cutlass. Stay close in front of him.
::::

::::note{#izalith-fire-dancer-note-80-r2-dungeon-pack for=80-r2-dungeon-pack}
Pack **White Mist** as your main weapon. The giant-killing sword is for the one fall.
::::

::::note{#izalith-fire-dancer-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
White Mist on the resting hand, then on the head.
::::

::::note{#izalith-fire-dancer-note-81-r2-castle-ready for=81-r2-castle-ready}
**White Mist** and the Ring of Manus.
::::

::::note{#izalith-fire-dancer-note-81-r2-castle-dancer for=81-r2-castle-dancer}
White Mist: 20% more dark. One long swing after each string.
::::

::::note{#izalith-fire-dancer-note-82-r2-archives-knight for=82-r2-archives-knight}
Cutlass: a tenth more fire.
::::

::::note{#izalith-fire-dancer-note-82-r2-archives-princes for=82-r2-archives-princes}
Cutlass.
::::

::::note{#izalith-fire-dancer-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
Cutlass. Half your flasks for the part with the spear.
::::

::::note{#izalith-fire-dancer-note-84-r2-farm-2-count for=84-r2-farm-2-count}
Of everything on this list you use nothing. Farm only for the collection.
::::

::::note{#izalith-fire-dancer-note-85-r2-farm-3-chaos for=85-r2-farm-3-chaos}
These are fire weapons, but your cutlass is raised and they are not. For the list.
::::

::::note{#izalith-fire-dancer-note-86-r2-kiln-boss for=86-r2-kiln-boss}
White Mist and Black Flame.
::::

::::note{#izalith-fire-dancer-note-86-r2-kiln-next for=86-r2-kiln-next}
Spend your souls on **Vigor**. Your gear comes with you.
::::

::::note{#izalith-fire-dancer-note-87-r3-start-guardian for=87-r3-start-guardian}
Cutlass. Same plan.
::::

::::note{#izalith-fire-dancer-note-87-r3-start-vordt for=87-r3-start-vordt}
Cutlass at the back legs.
::::

::::note{#izalith-fire-dancer-note-87-r3-start-wolnir for=87-r3-start-wolnir}
White Mist, or a cutlass at +10: about even.
::::

::::note{#izalith-fire-dancer-note-88-r3-lords-1-knight for=88-r3-lords-1-knight}
Cutlass.
::::

::::note{#izalith-fire-dancer-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
Cutlass.
::::

::::note{#izalith-fire-dancer-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
Cutlass.
::::

::::note{#izalith-fire-dancer-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
White Mist on the resting hand, then on the head.
::::

::::note{#izalith-fire-dancer-note-90-r3-castle-dancer for=90-r3-castle-dancer}
White Mist.
::::

::::note{#izalith-fire-dancer-note-90-r3-castle-knight for=90-r3-castle-knight}
Cutlass.
::::

::::note{#izalith-fire-dancer-note-90-r3-castle-princes for=90-r3-castle-princes}
Cutlass.
::::

::::note{#izalith-fire-dancer-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
Cutlass, as before.
::::

::::note{#izalith-fire-dancer-note-92-r3-kiln-trades for=92-r3-kiln-trades}
Put the last souls into **Vigor** until it is 40.
::::

::::note{#izalith-fire-dancer-note-92-r3-kiln-boss for=92-r3-kiln-boss}
White Mist one last time. Fire loses 40%.
::::
