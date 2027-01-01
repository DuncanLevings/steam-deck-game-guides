---
id: dark-swordsman
title: "Dark swordsman"
summary: "Dark bolts from a staff, and a blade or mace for what gets close. Many bosses resist dark, so a lightning Mace and thrown lightning do a real share of the work. Planned from the numbers, not yet played."
online: "About level 60, with the Sunset Staff and a lightning Mace"
sources:
  - { title: "Shanky-Smurf: Battle Hex Drag Queen (unmodded game, April 2014). Idea of mixing hexes and a blade", url: "https://darksouls2.wiki.fextralife.com/Battle+Hex+Drag+Queen" }
  - { title: "Blaine Smith: Melee Hexing (unmodded game, March 2014). Shape of the stats; numbers rebuilt for this overhaul and not play-tested", url: "https://www.gamersheroes.com/game-guides/dark-souls-2-melee-hexing-guide-join-dark-side/" }
  - { title: "Seeker of Fire 2, the overhaul this plan is calculated for", url: "https://www.nexusmods.com/darksouls2/mods/978" }
skip:
  - { step: 59-borrowed-stats-first, why: "Your own 30 Intelligence and 35 Faith already earn every gift. Keep both Soul Vessels" }
  - { step: 59-borrowed-stats-second, why: "You never changed your stats, so there is nothing to change back" }
stages:
  - { id: early, title: "Mace and patience", from: "level 5" }
  - { id: mid,   title: "Sunset Staff",      from: "about level 60" }
  - { id: late,  title: "Dark Sword",        from: "about level 120" }
goals:
  - id: dark-swordsman-goal-dart
    kind: item
    target: "[Dark Dart](db:spells/spell-dark-dart) set (10 Intelligence, 8 Faith)"
    by: "16-copse-1"
    unlocks: "30 dark bolts for each rest"
  - id: dark-swordsman-goal-mace
    kind: item
    target: "A lightning Mace at +6"
    by: "27-tseldora-1"
    unlocks: "Your close-range answer to bosses that resist dark"
    steps: [dark-swordsman-mace, dark-swordsman-boltstone, dark-swordsman-lightning]
  - id: dark-swordsman-goal-staff
    kind: item
    target: "Sunset Staff at +3 (22 Intelligence, 18 Faith)"
    by: "29-freja"
    unlocks: "Bolts about a third stronger than your old staff's"
    steps: [dark-swordsman-sunset]
  - id: dark-swordsman-goal-spear
    kind: item
    target: "[Great Lightning Spear](db:spells/spell-great-lightning-spear) set, with a lightning chime at +6 (28 Faith)"
    by: "51-shulva-3"
    unlocks: "Your best ranged attack on the bosses that shrug off dark"
    steps: [dark-swordsman-tools]
  - id: dark-swordsman-goal-sword
    kind: item
    target: "Dark Sword, infused with dark, at +5"
    by: "64-dragon-and-king"
    unlocks: "The blade that gives this build its name"
    steps: [dark-swordsman-dark-sword]
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "Mace (12 Strength, 5 Dexterity), +3 and then +6", via: "step:dark-swordsman-mace", fallback: "Your Morning Star in both hands" }
      - { stage: mid, item: "Longsword at +6 (10 Strength, 9 Dexterity) with Dark Weapon, then infused with dark", via: "A body in the [knights' room](step:08-passage-knights) under the town. The dark stone comes [after the castle's first boss](step:dark-swordsman-longsword)", fallback: "The lightning Mace for everything" }
      - { stage: late, item: "Dark Sword at +5, infused with dark (16 Strength, 16 Dexterity)", via: "step:dark-swordsman-dark-sword", fallback: "The dark Longsword at +9 or +10" }
  - slot: Backup weapon
    tiers:
      - { stage: early, item: "Heide Knight Sword, not upgraded (11 Strength, 10 Dexterity). It cuts, and has some lightning of its own", via: "step:04-forest-2-knight", fallback: "The Longsword from the road under the town" }
      - { stage: mid, item: "Lightning Mace, +6 and up to +10", via: "step:dark-swordsman-lightning", fallback: "The plain Mace with Gold Pine Resin" }
      - { stage: late, item: "Lightning Mace at +10", via: "Six Titanite Chunks for +9, then the Titanite Slab from the duel in Tseldora", fallback: "Lightning Mace at +9" }
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff (10 Intelligence), +3 when shards are left over", via: "step:04-forest-2-roof", fallback: "Carhillion sells it for 1,000" }
      - { stage: mid, item: "Sunset Staff, +3, then infused with dark", via: "step:dark-swordsman-sunset", fallback: "Sorcerer's Staff at +6" }
      - { stage: late, item: "Dark Sunset Staff at +5", via: "Twinkling Titanite from the route, done by the end of the first visit to Brume Tower", fallback: "The same staff at +4" }
  - slot: Chime
    tiers:
      - { stage: early, item: "Cleric's Sacred Chime, for Heal", via: "You start with it", fallback: "The body from the [well](step:02-majula-loot) has another" }
      - { stage: mid, item: "The same chime at +6, infused with lightning", via: "step:dark-swordsman-tools", fallback: "The chime at +6 without a stone" }
      - { stage: late, item: "Lightning chime at +10", via: "Titanite Chunks and a Slab once the weapons are done", fallback: "The chime at +6 to +9" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Cleric's Parma, for small enemies", via: "You start with it", fallback: "Silver Eagle Kite Shield from Maughlin, 1,500. Heavier, but it blocks better" }
  - slot: Rings
    tiers:
      - { stage: early, item: "Southern Ritual Band (your gift, one more slot) and the [Ring of Prayer](db:rings/ring-ring-of-prayer) you start with, until you have 12 Faith of your own. Then [Covetous Silver Serpent Ring](db:rings/ring-covetous-silver-serpent-ring), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), [Ring of Blades](db:rings/ring-ring-of-blades)", via: "step:11-town-2-carhillion", fallback: "[Ring of Binding](db:rings/ring-ring-of-binding)" }
      - { stage: mid, item: "Southern Ritual Band, [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Life Ring](db:rings/ring-life-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:29-freja-duke", fallback: "The plain versions" }
      - { stage: late, item: "[Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Ring of Favor](db:rings/ring-ring-of-favor), Clear Bluestone Ring+1, and [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) for bosses that don't resist dark", via: "step:42-castle-2-passage", fallback: "[Life Ring+1](db:rings/ring-life-ring-plus-1) in a free place" }
---

::::play{#dark-swordsman-play}
- **The idea:** weaken things with dark bolts, then finish them by hand. Per hit, the bolts are the stronger half of this build for the whole game.
- **Start:** choose the class **Cleric** and the gift **Southern Ritual Band**. The band gives one more spell slot and can't be found anywhere else. Your class brings the Morning Star, a chime, [Heal](db:spells/spell-heal) and the [Ring of Prayer](db:rings/ring-ring-of-prayer). Keep that ring on: Heal asks for 12 Faith and you start with 10.
- **Two stats at once:** hexes use the **lower** of Intelligence and Faith. Once you meet a spell's needs, raise them together.
- **Hotbar:** weapon in the right hand, your second weapon in the next right-hand place. Staff in the left hand, chime or shield in the next left-hand place. **Y** holds the weapon in both hands.
- **Staff or chime:** the Dark spells use the staff, the Resonant ones the chime. Players report that the Sunset Staff casts both.
- **Positioning and defence:** keep your distance while they walk up. Cast after an attack, never during one. You wear little at first, so one good roll beats a block.
- **Honest warning:** 13 of the 40 bosses resist dark, and until the Dark Sword arrives your lightning Mace hits as hard as your dark blade, or harder, on most bosses. Nothing here has been tried in play. All damage figures are our own sums.
::::

::::play{#dark-swordsman-play-early stage=early}
- **Hotbar:** [Heal](db:spells/spell-heal) and [Soul Dart](db:spells/spell-soul-dart), about 36 shots, from the [Forest roof](step:04-forest-2-roof). The spell needs 8 Intelligence, the free staff beside it **10**. [Dark Dart](db:spells/spell-dark-dart) replaces it in Sinners' Rise. [Dark Weapon](db:spells/spell-dark-weapon) comes from Felkin.
- **In a fight:** two or three darts as they walk up, then the Mace in both hands. One or two hits, step away.
- **Bosses:** the plain Mace is right for :spoiler[the Pursuer, the Belfry Gargoyles and the Skeleton Lords]. All three hate blunt hits. Gold Pine Resin helps on the :spoiler[Moonlight Princess] and the :spoiler[Flexile Sentry].
- **:spoiler[Covetous Demon]:** it shrugs off the Mace. Shoot all your Soul Darts, then use the Heide Knight Sword or the Longsword.
- **:spoiler[Executioner's Chariot]:** it resists dark and, a little, blunt hits. The Mace and the Heide Knight Sword come out about even on the horse.
- **:spoiler[Mytha]:** plain Mace, with Dark Orbs in her pauses. **:spoiler[Ornstein]** resists dark **and** lightning: keep the Mace plain until he is dead.
- **Watch out for:** you start with little health and stamina. Vigor comes before magic.
::::

::::play{#dark-swordsman-play-mid stage=mid}
- **Hotbar:** [Dark Orb](db:spells/spell-dark-orb) (20 casts), a second Dark Orb from Felkin, [Dark Weapon](db:spells/spell-dark-weapon) (4). [Lightning Spear](db:spells/spell-lightning-spear) needs 20 Faith and lies in the Grave of Saints, [Great Lightning Spear](db:spells/spell-great-lightning-spear) needs 28. From 16 Attunement you have four places with the band on.
- **In a fight:** Dark Orb is slower than Dark Dart, so cast it when the enemy is busy. Cast Dark Weapon before a hard group, then close in.
- **Dark first:** :spoiler[the Crystal Stallion, the Song Demon, the Aged Smelter Demon, Sir Alonne, the Old Prince, the Old Iron King, the Guardian Drake and the Giant Lord].
- **Bosses for the lightning Mace:** :spoiler[the Old Ruin Keepers, the Crypt Apostle and the Ruin Sentinels]. Also :spoiler[the Dragonriders], but throw your Dark Orbs at the tougher one.
- **:spoiler[Freja]:** resists dark and lightning alike. Orbs at a head still do more than either of your weapons. One set of 20 is just about enough on paper, so bring two.
- **:spoiler[The Rotten]:** resists dark and blunt hits, weak to lightning. Lightning Spear first, then the Mace.
- **:spoiler[Mirror Knight]:** lightning spells do nearly nothing, so use orbs. Up close, Mace and dark Longsword are about even. **:spoiler[Velstadt]** resists lightning too: orbs again, but the Mace stays ahead of the Longsword.
- **Watch out for:** you can't cast and block with one hand. Put the shield away before a boss.
::::

::::play{#dark-swordsman-play-late stage=late}
- **Hotbar:** Dark Orb twice, Great Lightning Spear, and [Great Resonant Soul](db:spells/spell-great-resonant-soul) (26 Faith, 2 slots, 4 casts, **250 souls** each). Drop one Dark Orb for Dark Weapon on long walks.
- **Up close:** [Lightning Sword](db:spells/spell-lightning-sword) (20 Faith, yours since the belfry) does about a quarter more than Great Lightning Spear on paper. Swap it in if you like to stand near.
- **In a fight:** Great Resonant Soul in the longest pause, orbs in the shorter ones, the Dark Sword when they are close. Its heavy attack in both hands is its best.
- **Bosses for dark:** :spoiler[Sinh, Aava, the Ancient Dragon, the red Smelter Demon] and everything without dark on its card.
- **Bosses for lightning:** :spoiler[the Darklurker and Nashandra] take less than a third of your dark. Great Lightning Spear first, the lightning Mace up close. Leave the Dark Sword in your bag.
- **In between:** :spoiler[Elana, Vendrick, the Burnt Ivory King]. Lightning spears beat orbs a little. Great Resonant Soul still beats both, resistance and all.
- **:spoiler[Aldia]:** he resists dark and shrugs off blunt hits, so leave the Mace. The Dark Sword up close, Great Resonant Soul from far, then lightning spears.
- **:spoiler[Fume Knight]:** resists every element by about half. Great Resonant Soul, then your blade. Expect a long fight.
- **Never:** [Climax](db:spells/spell-climax). It eats every soul you carry. The [Abyss Seal](db:rings/ring-abyss-seal) costs health with each hex. Leave it off.
- **Later playthrough:** the same bosses resist the same things and have more health. Keep both weapons and both casting tools ready.
- **Watch out for:** the [Ring of Humanity](db:rings/ring-ring-of-humanity) gives power but makes each death worse. Wear it only when you rarely die.
::::

::::bracket{#dark-swordsman-b-05-28 stage=early levels="5–28" after=04-forest-2}
- **Attributes:** Intelligence **8** and Strength **12** first. Then Vigor **16**, Endurance **10**, Intelligence **10**.
- **All together at 28:** Vigor 16, Endurance 10, Vitality 5, Attunement 10, Strength 12, Dexterity 7, Intelligence 10, Faith 10, Adaptability 2.
- **Spells:** [Heal](db:spells/spell-heal) (with the Ring of Prayer on), [Soul Dart](db:spells/spell-soul-dart).
- **Gear check:** Morning Star, then the Mace. Sorcerer's Staff. Ring of Binding if you often die.
::::

::::bracket{#dark-swordsman-b-29-44 stage=early levels="29–44" after=11-town-2}
- **Attributes:** Dexterity **10** for the two swords, Vigor **20**, Intelligence **16**, Attunement **13** for a third place.
- **Spells:** Heal, Soul Dart. [Homeward](db:spells/spell-homeward) needs 14 Faith, which you reach only with the Ring of Prayer on.
- **Gear check:** Mace at **+3**, Heide Knight Sword in the bag, [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring).
::::

::::bracket{#dark-swordsman-b-45-60 stage=early levels="45–60" after=22-cathedral}
- **Attributes:** Intelligence and Faith to **20** each for Felkin's gift, then Intelligence **22** for the staff itself.
- **Spells:** [Dark Dart](db:spells/spell-dark-dart), [Dark Weapon](db:spells/spell-dark-weapon), then [Dark Orb](db:spells/spell-dark-orb).
- **Gear check:** Mace at **+6** by the end of Earthen Peak, Sorcerer's Staff at +3, [Ring of Blades](db:rings/ring-ring-of-blades).
::::

::::bracket{#dark-swordsman-b-61-70 stage=mid levels="61–70" after=27-tseldora-1}
- **Attributes:** Vigor **25**, Endurance **15**.
- **Spells:** Dark Orb twice, Dark Weapon.
- **Gear check:** Sunset Staff at **+3**, **lightning** Mace at +6, [Life Ring](db:rings/ring-life-ring), Longsword on the way to +6.
::::

::::bracket{#dark-swordsman-b-71-87 stage=mid levels="71–87" after=35-amana-2}
- **Attributes:** Attunement **16**, Intelligence **26** and Faith **26** side by side, Vitality **9**.
- **Spells:** the same, and [Lightning Spear](db:spells/spell-lightning-spear) in the fourth place.
- **Gear check:** Sunset Staff infused with dark, lightning chime at +6, [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1).
::::

::::bracket{#dark-swordsman-b-88-103 stage=mid levels="88–103" after=40-iron-keep-2}
- **Attributes:** Intelligence **30**, Faith **30**, Vigor **30**, Endurance **18**.
- **Spells:** [Great Lightning Spear](db:spells/spell-great-lightning-spear) replaces the small one at 28 Faith. [Great Resonant Soul](db:spells/spell-great-resonant-soul) from the Brume Tower takes two of your four places: take out Dark Weapon and one Dark Orb for it.
- **Gear check:** Sunset Staff at **+5**, lightning Mace at +9 or +10, [Chloranthy Ring](db:rings/ring-chloranthy-ring).
::::

::::bracket{#dark-swordsman-b-104-119 stage=mid levels="104–119" after=48-memories}
- **Attributes:** Attunement **20**, Vigor **36**, Vitality **13**, Endurance **20**.
- **Spells:** Dark Orb twice, Great Resonant Soul, Great Lightning Spear.
- **Gear check:** a dark Longsword, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1).
::::

::::bracket{#dark-swordsman-b-120-142 stage=late levels="120–142" after=59-borrowed-stats}
- **Attributes:** Faith **35** first: with 30 Intelligence it settles every gift of the borrowed stats. Then Strength **16** and Dexterity **16** for the Dark Sword, Intelligence **33**, Vigor **40**, Vitality **14**.
- **All together at 142:** Vigor 40, Endurance 20, Vitality 14, Attunement 20, Strength 16, Dexterity 16, Intelligence 33, Faith 35, Adaptability 2.
- **Spells:** as before.
- **Gear check:** Dark Sword at **+5** with dark on it, lightning Mace at **+10**, [Ring of Favor](db:rings/ring-ring-of-favor).
::::

::::bracket{#dark-swordsman-b-143-167 stage=late levels="143–167" after=67-before-ng}
- **Attributes:** Intelligence **40** and Faith **40**, Vigor **45**, Attunement **25** for one more slot, Vitality **17**.
- **Spells:** at 40 Intelligence you may try [Great Dark Orb](db:spells/spell-great-dark-orb). It hits harder, but you get only 3 to 6 casts.
- **Gear check:** lightning chime at +9 or +10, [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) in the bag.
::::

::::bracket{#dark-swordsman-b-168-187 stage=late levels="168–187" after=77-r2-keep}
- **Attributes:** Vigor **50**, Vitality **22**, Adaptability **12** for quicker drinking.
- **Gear check:** nothing new. Heavier armour, as far as you stay under 70% load.
::::

::::bracket{#dark-swordsman-b-188-208 stage=late levels="188–208" after=84-r2-throne}
- **Attributes:** Intelligence **45** and Faith **45**, Attunement **30**, Vitality **28**. Damage hardly grows any more, so put these into Vitality first if you die often.
- **Gear check:** both weapons, the staff and the chime at their limit.
::::

::::loot{#dark-swordsman-loot-1 from=00-setup to=07-pursuer}
- **Look for:** Titanite Shards for the Mace. Keep every Twinkling Titanite: all of it goes into the staff.
- **Equip if found:** [Covetous Silver Serpent Ring](step:01-betwixt-coffin). [Sorcerer's Staff](step:04-forest-2-roof) and [Soul Dart](step:04-forest-2-roof) on the Forest roof. [Heide Knight Sword](step:04-forest-2-knight), carried by a lone knight.
- **Swap when:** you have 12 Strength and 1,200 souls. The Mace replaces the Morning Star.
::::

::::loot{#dark-swordsman-loot-2 from=08-passage to=14-belfry-luna}
- **Look for:** **Gold Pine Resin** in Heide, and Large Titanite Shards in the Bastille.
- **Equip if found:** the [Longsword](step:08-passage-knights) on the road under the town, [Clear Bluestone Ring](step:11-town-2-carhillion), [Ring of Blades](step:12-bastille-1-yard).
- **Swap when:** a boss card lists heavy strikes under what it resists. Take a blade.
::::

::::loot{#dark-swordsman-loot-3 from=15-sinners-rise to=21-mytha}
- **Look for:** three hexes: Dark Dart in the flooded cells, Dark Weapon from Felkin, Dark Orb on the chariot's track. A second **Mace** lies in the Copse, if you want a plain one later.
- **Equip if found:** [Dark Dart](step:15-sinners-rise-water) and [Dark Orb](step:17-purgatory-track). Nothing new for your fingers: the spells are the prize here.
- **Swap when:** you own Dark Dart. Soul Dart leaves its slot.
::::

::::loot{#dark-swordsman-loot-4 from=22-cathedral to=29-freja}
- **Look for:** two **Boltstones**: one from Targray for the Mace, one from the lizard in the [Shaded Ruins](step:24-shaded-ruins-pots) for the chime. Large Shards for the Longsword.
- **Equip if found:** Sunset Staff, [Life Ring](step:23-shaded-woods-life-ring), [Clear Bluestone Ring+1](step:29-freja-duke).
- **Swap when:** the Sunset Staff is at **+2** or better. Below that your old staff at +6 is about as good.
::::

::::loot{#dark-swordsman-loot-5 from=30-grave-of-saints to=40-iron-keep-2}
- **Look for:** the **Darknight Stone** from the lizard in the Grave of Saints. Titanite Chunks for the Mace. The Slab from Tseldora takes it to +10.
- **Equip if found:** [Lightning Spear](step:30-grave-of-saints-spear), [Chloranthy Ring](step:34-amana-1-first-hut), [Great Resonant Soul](step:37-brume-1-upper).
- **Swap when:** you have 28 Faith. Great Lightning Spear replaces the small one. You own it since Earthen Peak.
::::

::::loot{#dark-swordsman-loot-6 from=41-castle-1 to=48-memories}
- **Look for:** two more Darknight Stones: one for the Longsword (Chloanne, 7,000), one for the Dark Sword. In the [Undead Crypt](step:43-crypt-corridor) the big hunter always drops one and a chest near him holds another. One of the eleven lizards in the [Dragon Aerie](step:46-aerie-loot) has one too.
- **Equip if found:** [Southern Ritual Band+1](step:42-castle-2-passage) in place of the plain one, [Life Ring+1](step:42-castle-2-giant), [Ring of Favor](step:48-memories-favor).
- **Swap when:** the next boss resists lightning. Take the dark blade.
::::

::::loot{#dark-swordsman-loot-7 from=49-shulva-1 to=60-bell-watch}
- **Look for:** **15 Twinkling Titanite** for the Dark Sword. The DLC areas have more than enough together, but don't spend any elsewhere.
- **Equip if found:** the [Dark Sword](step:58-dark-chasm-castle) from the first portal, the [Dark Clutch Ring](step:59-borrowed-stats-clutch) from the borrowed stats. With that ring on you take more physical damage.
- **Swap when:** the Dark Sword is infused and at +3. By our sums it passes the dark Longsword there.
::::

::::loot{#dark-swordsman-loot-8 from=61-old-souls-1 to=67-before-ng}
- **Look for:** nothing new for your hands. Spare Chunks and a Slab finish the chime.
- **Equip if found:** nothing here beats what you wear.
- **Swap when:** the last bosses come. :spoiler[Nashandra] is lightning work. :spoiler[Vendrick and Aldia] take a mix. Dark Clutch Ring off for all three.
::::

::::loot{#dark-swordsman-loot-9 from=68-r2-start to=85-champion-seal}
- **Look for:** nothing. Your gear is finished, so put your souls into levels.
- **Equip if found:** no boss weapon of this run beats the Dark Sword for your stats.
- **Swap when:** you change weapons for a boss, as before. McDuff can't infuse until you bring him the Dull Ember again. You don't need him to.
::::

::::note{#dark-swordsman-note-betwixt-character for=01-betwixt-character}
Take the class **Cleric** and the gift **Southern Ritual Band**. The plain band can't be found later.
::::

::::note{#dark-swordsman-note-forest-2-boss for=04-forest-2-boss}
**Soul Darts** first, then the **Mace** in both hands. Per hit the Mace does nearly double, so keep the darts for when he is out of reach.
::::

::::note{#dark-swordsman-note-pursuer-boss for=07-pursuer-boss}
**Plain Mace** in both hands. It hurts him more than anything else you own, and he takes a third off your darts.
::::

::::note{#dark-swordsman-note-heide-first-steps for=09-heide-first-steps}
Keep the **Gold Pine Resin** for this part's boss. You find no more until Tseldora, so don't test it on a knight.
::::

::::note{#dark-swordsman-note-heide-boss for=09-heide-boss}
Resin on the **Mace**, not on the Heide Knight Sword. The boss doesn't resist blunt hits, and the Mace has the higher number.

:::plan
Two or three **Soul Darts** as she walks up, then put the resin on. It runs out, so don't start with it.
:::
::::

::::note{#dark-swordsman-note-wharf-boss for=10-wharf-boss}
Your resin went in Heide. Use the **plain Mace** in both hands and **Soul Darts** when it backs off.
::::

::::note{#dark-swordsman-note-bastille-1-mcduff for=12-bastille-1-mcduff}
The Large Shard goes into the **Mace**. The **Twinkling Titanite** stays in your bag: the first 15 go into your later staff.
::::

::::note{#dark-swordsman-note-bastille-2-demon for=13-bastille-2-demon}
Leave the Mace. Shoot every **Soul Dart**, then take the **Heide Knight Sword** or the **Longsword**.
::::

::::note{#dark-swordsman-note-belfry-luna-sword for=14-belfry-luna-sword}
Keep this miracle. It needs **20 Faith**, which you reach around level 60. Then it is a strong answer to bosses that resist dark.
::::

::::note{#dark-swordsman-note-belfry-luna-gargoyles for=14-belfry-luna-gargoyles}
**Plain Mace** in both hands. It does about twice what a dart does here, so save the darts for the one that keeps away.
::::

::::note{#dark-swordsman-note-sinners-rise-boss for=15-sinners-rise-boss}
**Mace** for the openings. [Dark Dart](db:spells/spell-dark-dart) and Soul Dart hit about equally hard on her, so set whichever has casts left.
::::

::::note{#dark-swordsman-note-copse-1-felkin for=16-copse-1-felkin}
You're the customer he waits for. Buy **Dark Weapon** first (2,700). It needs 16 Intelligence and 10 Faith. **Wrath of Darkness** asks for 30 Faith, so leave its 10,000 for later.
::::

::::note{#dark-swordsman-note-purgatory-chariot for=17-purgatory-chariot}
Leave the dark spells out: the horse resists them.

:::plan
It shrugs off some of the Mace too, but in both hands the **plain Mace** still does a little more per hit than the Heide Knight Sword.
:::
::::

::::note{#dark-swordsman-note-skeleton-lords-boss for=18-skeleton-lords-boss}
**Plain Mace** in both hands, your best weapon here by far. Keep the **Dark Orbs** for the crowds. Soul Dart does little.
::::

::::note{#dark-swordsman-note-earthen-peak-spells for=20-earthen-peak-spells}
You can't cast these yet: **Great Lightning Spear** asks for 28 Faith, about level 90. Keep it. It becomes your best shot at bosses that resist dark.
::::

::::note{#dark-swordsman-note-mytha-boss for=21-mytha-boss}
**Plain Mace** up close, **Dark Orb** in her pauses. She takes less than a third off dark but half off magic, so no Soul Darts.
::::

::::note{#dark-swordsman-note-mytha-spend for=21-mytha-spend}
**Mace to +6** first. Then levels: you need Intelligence and Faith at **20** each for Felkin's staff, soon after the Cathedral.
::::

::::note{#dark-swordsman-note-cathedral-knight for=22-cathedral-knight}
Keep the **Mace plain** until he is dead. He resists lightning and dark, and the plain Mace beats a lightning one here.

:::plan
**Dark Orb** still matches a Mace hit. Cast one after a dash that missed, when he is too far away to hit.
:::
::::

::::note{#dark-swordsman-note-shaded-ruins-ornifex for=24-shaded-ruins-ornifex}
Put this **Twinkling Titanite** into the **Sunset Staff**. 6 in all make +3, 10 make +4 and 15 make +5.
::::

::::note{#dark-swordsman-note-shaded-ruins-pots for=24-shaded-ruins-pots}
This **Boltstone** is for your **chime**, unless the Mace still waits for one. The Mace comes first.
::::

::::note{#dark-swordsman-note-shaded-ruins-najka for=24-shaded-ruins-najka}
**Dark Orbs** first, then the **lightning Mace**. No need for the Lizard Staff in the step's tree: the Sunset Staff is the better one for you.
::::

::::note{#dark-swordsman-note-pharros-stallion for=26-pharros-stallion}
One of your best fights: it barely resists dark. Two **Dark Orbs** in your slots, lightning Mace when it stands beside you.
::::

::::note{#dark-swordsman-note-tseldora-1-duel for=27-tseldora-1-duel}
The **Titanite Slab** is for the **lightning Mace**. It takes it from +9 to +10, so keep it until the Chunks have done their part.
::::

::::note{#dark-swordsman-note-tseldora-1-crystals for=27-tseldora-1-crystals}
**Twinkling** into the staff. The **Chunk** starts the Mace's way from +6 to +9.
::::

::::note{#dark-swordsman-note-tseldora-1-keepers for=27-tseldora-1-keepers}
**Dark Orbs** at the knight, **lightning Mace** for the two casters. They take half off dark and almost nothing off lightning.
::::

::::note{#dark-swordsman-note-freja-boss for=29-freja-boss}
This boss resists dark and lightning alike. Set **Dark Orb twice**: one set of 20 is only just enough.

:::plan
Orbs at a head still beat both your weapons. Use the Mace only when a head lies beside you.
:::
::::

::::note{#dark-swordsman-note-grave-of-saints-apostle for=30-grave-of-saints-apostle}
Weak to lightning. With 20 Faith set [Lightning Sword](db:spells/spell-lightning-sword) from the belfry: it does the most here. After that Dark Orb and the **lightning Mace** are about even.
::::

::::note{#dark-swordsman-note-gutter-prep for=31-gutter-prep}
The boss down here is weak to lightning and resists dark. Set your best **lightning** spell before you go, beside one Dark Orb for the road.
::::

::::note{#dark-swordsman-note-black-gulch-rotten for=32-black-gulch-rotten}
Lightning, not dark. **Lightning Spear** first, then the lightning Mace. [Lightning Sword](db:spells/spell-lightning-sword) from the belfry does twice as much as either weapon, if you dare to stand that close.
::::

::::note{#dark-swordsman-note-amana-2-demon for=35-amana-2-demon}
**Dark Orbs**: it resists dark very little. Set both copies and leave the Lightning Spear out.
::::

::::note{#dark-swordsman-note-iron-passage-demon for=36-iron-passage-demon}
**Dark Orbs** from outside its glow. It resists them as little as the last great boss did.
::::

::::note{#dark-swordsman-note-brume-1-dance for=37-brume-1-dance}
These three stones and the ones in the next rooms take the **Sunset Staff to +5**. Fifteen in all, counted from nothing. Everything after that is for a later sword.
::::

::::note{#dark-swordsman-note-brume-1-upper for=37-brume-1-upper}
**Great Resonant Soul** is for you: 26 Faith, two slots, 4 casts. Each cast costs **250 souls**, so keep a thousand for a boss.
::::

::::note{#dark-swordsman-note-alonne-knight for=38-alonne-knight}
**Great Resonant Soul** and **Dark Orbs**. Use the lightning Mace for quick single hits between his strings.
::::

::::note{#dark-swordsman-note-iron-keep-1-prince for=39-iron-keep-1-prince}
Dark spells carry this one. He takes almost half off lightning, so Mace and spears are only for when you run dry.
::::

::::note{#dark-swordsman-note-iron-keep-2-king for=40-iron-keep-2-king}
**Great Resonant Soul**, then **Dark Orbs**. Great Lightning Spear is a fair third. The Mace can reach his fists.
::::

::::note{#dark-swordsman-note-castle-1-riders for=41-castle-1-riders}
**Great Lightning Spear** at the archer. Keep every dark spell for the tougher rider with the long weapon: he takes 15% off dark, the archer twice that.
::::

::::note{#dark-swordsman-note-castle-1-trade for=41-castle-1-trade}
**Chunks** for the lightning Mace come first, up to +9. The **Darknight Stone** (7,000) for your Longsword is an extra: at +6 that blade only about matches the Mace on the next two bosses.
::::

::::note{#dark-swordsman-note-castle-2-moonlight for=42-castle-2-moonlight}
This **Slab** is for the **chime** at +9. Until then it can wait.
::::

::::note{#dark-swordsman-note-castle-2-mirror for=42-castle-2-mirror}
No lightning **spells**: 70% is lost. **Dark spells** do the work. Up close the lightning Mace and a dark Longsword at +6 are about even, at +9 the Longsword is ahead.

:::plan
Cast from his side. The shield in front stops spells.
:::
::::

::::note{#dark-swordsman-note-crypt-corridor for=43-crypt-corridor}
Keep both **Darknight Stones** from here. One goes into the Dark Sword you get from the chasm.
::::

::::note{#dark-swordsman-note-crypt-knight for=43-crypt-knight}
He takes half off lightning. **Great Resonant Soul** and **Dark Orbs** first. Up close the **lightning Mace** still beats the dark Longsword, because blunt hits hurt him more than usual.
::::

::::note{#dark-swordsman-note-captive-levels for=44-captive-levels}
Attunement to **20**, then Vigor. With the better ritual band on you can set two Dark Orbs, Great Resonant Soul and Great Lightning Spear.
::::

::::note{#dark-swordsman-note-aldias-keep-boss for=45-aldias-keep-boss}
**Great Resonant Soul** while it hovers low, orbs for the rest. The Mace is only for its feet.
::::

::::note{#dark-swordsman-note-memories-boss for=48-memories-boss}
He hardly resists dark. **Great Resonant Soul** and **Dark Orbs** hit harder here than on almost any other boss.
::::

::::note{#dark-swordsman-note-shulva-2-sentinels for=50-shulva-2-sentinels}
**Lightning Mace** up close: strikes and lightning both hurt them. Great Resonant Soul for the first one, while it stands alone.
::::

::::note{#dark-swordsman-note-shulva-3-elana for=51-shulva-3-elana}
She takes half off dark. **Great Lightning Spear** and Dark Orb come out even, and **Great Resonant Soul** still beats both.
::::

::::note{#dark-swordsman-note-shulva-3-sinh for=51-shulva-3-sinh}
**Great Resonant Soul** and **Dark Orbs** at the head or tail. That saves your weapon, which wears down quickly on him.
::::

::::note{#dark-swordsman-note-fume-2-boss for=53-fume-2-boss}
He takes about half off every element, and your Mace is lightning now. **Great Resonant Soul** still does most. Go in with all four casts and 1,000 souls.
::::

::::note{#dark-swordsman-note-eleum-1-aava for=54-eleum-1-aava}
**Dark spells** first. They work at full strength, and they let you stay off her side when she bursts.
::::

::::note{#dark-swordsman-note-eleum-3-king for=56-eleum-3-king}
**Great Resonant Soul** for the king, not for the knights at the gates. Orbs and the Mace are for them.
::::

::::note{#dark-swordsman-note-frigid-boss for=57-frigid-boss}
No fire for you. **Dark** and lightning do about the same here, so **Great Resonant Soul** on the knight first, then whatever still has casts.
::::

::::note{#dark-swordsman-note-dark-chasm-prep for=58-dark-chasm-prep}
Your dark spells do almost nothing to the lord of this chasm. Set **Great Lightning Spear** and [Lightning Sword](db:spells/spell-lightning-sword) in place of the orbs, and take the **lightning Mace**.
::::

::::note{#dark-swordsman-note-dark-chasm-castle for=58-dark-chasm-castle}
The **Dark Sword** is the blade this build has saved for. Don't use it yet: it needs its stones and 16 Strength and 16 Dexterity first.
::::

::::note{#dark-swordsman-note-dark-chasm-boss for=58-dark-chasm-boss}
Lightning only. **Lightning Sword** does the most if you can stand close, then Great Lightning Spear, then the Mace. It takes 70% off dark.
::::

::::note{#dark-swordsman-note-old-souls-1-first for=61-old-souls-1-first}
**Great Resonant Soul** for her, the **Mace** for the two casters. She resists fire, not dark.
::::

::::note{#dark-swordsman-note-old-souls-2-first for=62-old-souls-2-first}
Dark spells as before. The **Dark Sword** does about as much as the lightning Mace on him.
::::

::::note{#dark-swordsman-note-old-souls-3-darklurker for=63-old-souls-3-darklurker}
Change your slots again: **Great Lightning Spear**, **Lightning Sword**, no hexes. Lightning Mace in hand.
::::

::::note{#dark-swordsman-note-old-souls-3-freja for=63-old-souls-3-freja}
**Dark Orb twice** and **Great Resonant Soul**. She resists dark, yet every weapon of yours does less.
::::

::::note{#dark-swordsman-note-dragon-and-king-vendrick for=64-dragon-and-king-vendrick}
He takes half off dark. **Great Resonant Soul** still leads, **Great Lightning Spear** comes next. Dark Sword and Mace are even. Leave the Dark Clutch Ring off.
::::

::::note{#dark-swordsman-note-dragon-and-king-dragon for=64-dragon-and-king-dragon}
All your dark spells, and the **Dark Sword** when his feet are the only target.
::::

::::note{#dark-swordsman-note-smithing-limit for=65-smithing-limit}
Your **lightning Mace** at +10 or the **Dark Sword** at +5 counts. Finish the nearer one.
::::

::::note{#dark-swordsman-note-smithing-mcduff for=65-smithing-mcduff}
Your staff, chime, Mace and blades count already. Any of them still plain? Do that first, then pay for spares.
::::

::::note{#dark-swordsman-note-throne-ready for=66-throne-ready}
Three fights, two answers: dark for the first, lightning for the second. Set **Dark Orb**, **Great Resonant Soul** and **Great Lightning Spear** together.
::::

::::note{#dark-swordsman-note-throne-smelter for=66-throne-smelter}
**Great Resonant Soul** and **orbs**. Keep your lightning casts for the queen.
::::

::::note{#dark-swordsman-note-throne-nashandra for=66-throne-nashandra}
Dark is nearly useless on her. **Great Lightning Spear**, then the **lightning Mace**. Dark Sword away.
::::

::::note{#dark-swordsman-note-throne-aldia for=66-throne-aldia}
Leave the Mace: strikes do a third less. **Dark Sword** up close, **Great Resonant Soul** from far.
::::

::::note{#dark-swordsman-note-before-ng-branches for=67-before-ng-branches}
Staff, chime, Mace and Dark Sword should all carry their stone now. McDuff can't infuse for you next time until he has a Dull Ember again.
::::

::::note{#dark-swordsman-note-r2-start-giant for=68-r2-start-giant}
**Great Resonant Soul** and **Dark Orbs**. Dark is his weak point, and now you have plenty.
::::

::::note{#dark-swordsman-note-r2-start-pursuer for=68-r2-start-pursuer}
Put the hexes aside: he takes half off dark. **Lightning Mace** and **Great Lightning Spear**.
::::

::::note{#dark-swordsman-note-r2-wharf-sentry for=69-r2-wharf-sentry}
**Great Lightning Spear** and the **lightning Mace**.
::::

::::note{#dark-swordsman-note-r2-bastille-demon for=70-r2-bastille-demon}
**Dark spells** and the **Dark Sword**. Strikes still do a third less.
::::

::::note{#dark-swordsman-note-r2-bastille-sinner for=70-r2-bastille-sinner}
**Great Resonant Soul** at her, before the casters reach you. The Dark Sword finishes.
::::

::::note{#dark-swordsman-note-r2-copse-chariot for=71-r2-copse-chariot}
Lightning for the horse: **Great Lightning Spear**, then the Mace. It takes half off dark.
::::

::::note{#dark-swordsman-note-r2-copse-lords for=71-r2-copse-lords}
**Lightning Mace** in both hands, or the Dark Sword. Great Resonant Soul for the one who stands alone.
::::

::::note{#dark-swordsman-note-r2-peak-mytha for=72-r2-peak-mytha}
**Dark** is your best element here, half her lightning is lost. **Dark Orbs** and the **Dark Sword**.
::::

::::note{#dark-swordsman-note-r2-tseldora-stallion for=73-r2-tseldora-stallion}
All **dark**, as before.
::::

::::note{#dark-swordsman-note-r2-tseldora-keepers for=73-r2-tseldora-keepers}
**Dark Sword** for the knight, **lightning Mace** for the casters.
::::

::::note{#dark-swordsman-note-r2-tseldora-freja for=73-r2-tseldora-freja}
Both **Dark Orbs** and **Great Resonant Soul** at a head. Dark Sword and Mace come out about even after that.
::::

::::note{#dark-swordsman-note-r2-gutter-rotten for=74-r2-gutter-rotten}
**Great Lightning Spear** first. The Dark Sword cuts, which it dislikes, so sword and Mace are about even.
::::

::::note{#dark-swordsman-note-r2-passage-demon for=75-r2-passage-demon}
**Dark** again, from outside its glow.
::::

::::note{#dark-swordsman-note-r2-fume-knight for=76-r2-fume-knight}
**Great Resonant Soul**, then the **Dark Sword**. It passes your Mace on him.
::::

::::note{#dark-swordsman-note-r2-keep-prince for=77-r2-keep-prince}
**Dark spells** and the **Dark Sword**.
::::

::::note{#dark-swordsman-note-r2-keep-king for=77-r2-keep-king}
**Dark spells** first, then the Dark Sword at his fists.
::::

::::note{#dark-swordsman-note-r2-castle-riders for=78-r2-castle-riders}
**Great Lightning Spear** at the archer, all dark for the tougher one.
::::

::::note{#dark-swordsman-note-r2-castle-mirror for=78-r2-castle-mirror}
No lightning. **Dark Sword** and dark spells, cast from his side.
::::

::::note{#dark-swordsman-note-r2-crypt-velstadt for=79-r2-crypt-velstadt}
**Great Resonant Soul** and orbs, then the **Dark Sword**. It beats the Mace on him now.
::::

::::note{#dark-swordsman-note-r2-crypt-vendrick for=79-r2-crypt-vendrick}
**Great Resonant Soul**, then lightning spears. Dark Clutch Ring off.
::::

::::note{#dark-swordsman-note-r2-aldia-drake for=80-r2-aldia-drake}
**Dark spells** and the **Dark Sword**.
::::

::::note{#dark-swordsman-note-r2-shulva-first for=81-r2-shulva-first}
**Lightning Mace** up close, Great Resonant Soul for the first one.
::::

::::note{#dark-swordsman-note-r2-eleum-1-aava for=82-r2-eleum-1-aava}
**Dark spells**, then the Dark Sword.
::::

::::note{#dark-swordsman-note-r2-eleum-2-king for=83-r2-eleum-2-king}
**Great Resonant Soul** for the king. Lightning spears beat your orbs on him.
::::

::::note{#dark-swordsman-note-r2-throne-check for=84-r2-throne-check}
Set both answers again: **dark** for the first fight, **Great Lightning Spear** for the queen. Dark Clutch Ring off.
::::

::::note{#dark-swordsman-note-r2-throne-smelter for=84-r2-throne-smelter}
**Dark spells** and the **Dark Sword**.
::::

::::note{#dark-swordsman-note-r2-throne-nashandra for=84-r2-throne-nashandra}
**Lightning** only: spears, then the Mace.
::::

::::note{#dark-swordsman-note-r2-throne-aldia for=84-r2-throne-aldia}
**Dark Sword** and Great Resonant Soul. No Mace.
::::

:::step{#dark-swordsman-mace kind=prep priority=required est=4m before=06-town-1-smith at="Lenigrast's shop, Majula" grants="A weapon you keep to the end. It turns to lightning later"}
### Buy a Mace before you upgrade anything
Give no Titanite Shard to the Morning Star.

1. Raise **Strength to 12**.
2. Buy the **Mace** from **Lenigrast** for **1,200 souls**.
3. Put every Titanite Shard into it, up to **+3**.
4. Hold it in both hands with **Y**.

Done when: the **Mace** is in your hand at **+1** or better.
:::

:::step{#dark-swordsman-boltstone kind=prep priority=recommended est=2m after=22-cathedral-targray before=22-cathedral-leave at="Targray, Cathedral of Blue" grants="The Boltstone for your Mace" ifSkipped="Use the free one from the lizard in the Shaded Ruins, and leave the chime plain"}
### Buy Targray's Boltstone
Do this while you are still a Blue Sentinel. He sells only to members.

1. Once you've joined, talk to **Targray** again and open his shop.
2. Buy the **Boltstone** for **4,000 souls**. He has only one.
3. Short of souls? Go on. A lizard in the Shaded Ruins, two parts ahead, always drops one.

Done when: you have the **Boltstone**, or chose to wait for the lizard's.
:::

:::step{#dark-swordsman-lightning kind=prep priority=required est=5m after=22-cathedral-leave before=22-cathedral-spear at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="Your answer to bosses that resist dark"}
### Turn the Mace to lightning
Don't put this off. About a third of all bosses resist dark.

1. Warp to **McDuff's Workshop** and talk to **McDuff**.
2. Infuse the **Mace** with the **Boltstone** for **2,000 souls**. It keeps its level.
3. Is it below **+6**? Upgrade it now. **Chloanne** sells both kinds of shard without limit.
4. No stone yet? Come back with the one from the [Shaded Ruins](step:24-shaded-ruins-pots).

With 20 Faith the Mace goes from about 245 to 310 on your status page.

Done when: the Mace's name says **Lightning**, or you're waiting for the lizard's stone.
:::

:::step{#dark-swordsman-sunset kind=collect priority=required est=8m after=22-cathedral-spear before=23-shaded-woods at="Undead Refuge bonfire, Huntsman's Copse" grants="The strongest staff for hexes, for free" missable="Never attack him. The staff is also needed for a later quest."}
### Fetch the Sunset Staff from Felkin
1. Raise your own Intelligence and Faith to **20** each. That is about **level 58**.
2. Warp to **Undead Refuge** and talk to **Felkin** until he repeats himself. He gives you the **Sunset Staff** and his clothes.
3. Buy his second [Dark Orb](db:spells/spell-dark-orb) for **600 souls**. Two copies in two slots give twice the casts.
4. To use the staff you need **22 Intelligence** and 18 Faith.
5. Let **Lenigrast** upgrade it: 6 **Twinkling Titanite** for +3, 10 for +4, 15 for +5.

Keep the staff. You can tick [his visit in the borrowed stats](step:59-borrowed-stats-felkin) when you get there.

Done when: you own the **Sunset Staff**. Still short of 20 and 20? Come back as soon as you have them.
:::

:::step{#dark-swordsman-lizard kind=collect priority=recommended est=5m after=30-grave-of-saints-coffins before=30-grave-of-saints-spear at="Same level as the Grave Entrance bonfire" grants="A Darknight Stone, worth 7,000 souls" ifSkipped="Chloanne sells the stone for 7,000 after the first boss of the castle"}
### Catch the lizard for a dark stone
1. Rest at **Grave Entrance** so the lizard is there.
2. Turn your back to the broken wooden bridge and take the tunnel that leads **away** from it. Walk about 20 metres straight on, then follow it uphill as it bends **left**. The lizard sits about 35 metres from the bonfire.
3. Walk the last stretch, and hit it at once. It always drops a **Darknight Stone**.
4. It got away? Rest and try again. After ten minutes, go on without it.

Done when: you have the **Darknight Stone**, or you decide to buy one later.
:::

:::step{#dark-swordsman-tools kind=prep priority=recommended est=8m after=30-grave-of-saints-trade before=31-gutter at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:06-magic#staffs-chimes-and-flames" grants="About a fifth more from every dark bolt and every lightning spear" ifSkipped="Your spells stay a little weaker"}
### Infuse the staff and the chime
1. Warp to **McDuff's Workshop**.
2. Infuse the **Sunset Staff** with the **Darknight Stone**: 2,000 souls. It goes to the staff, not to a sword, because your bolts do most of your dark damage.
3. Raise the **Cleric's Sacred Chime** to **+6** with shards from Chloanne. Do it over the next few parts if souls are short.
4. Infuse the chime with the **Boltstone** from the Shaded Ruins: 2,000 souls.
5. Set [Lightning Spear](db:spells/spell-lightning-spear) at a bonfire. The next great boss is weak to it.

Every infusion counts towards McDuff's achievement.

Done when: the staff is dark and the chime is lightning, as far as your stones allow.
:::

:::step{#dark-swordsman-longsword kind=prep priority=optional est=6m after=41-castle-1-trade before=42-castle-2 at="Majula, then McDuff's Workshop" grants="A dark blade for two bosses that shrug off lightning" ifSkipped="You use dark bolts against those two and wait for the Dark Sword"}
### Infuse the Longsword with dark
The next two big bosses resist lightning, which costs your Mace part of its strength. At +6 this blade about matches it on the first of them, and at +9 it is ahead. It is a stopgap until the Dark Sword.

1. Bring the **Longsword** to **+6** with the Large Shards you found. Go higher only with spare Chunks.
2. Buy a **Darknight Stone** from **Chloanne** for **7,000 souls**, new in her stock.
3. Infuse the sword at **McDuff's Workshop**: 2,000 souls.

Together that costs less than one level. If you mostly cast at bosses, skip it.

Done when: the Longsword does dark damage, or you've chosen to rely on bolts.
:::

:::step{#dark-swordsman-dark-sword kind=prep priority=recommended est=8m after=58-dark-chasm-trade before=59-borrowed-stats at="McDuff's Workshop bonfire, Lost Bastille" grants="Your strongest blade: about 460 on paper, against 380 for the dark Longsword" ifSkipped="You go on with the Longsword or the Mace"}
### Finish the Dark Sword
1. Check that you have **16 Strength** and **16 Dexterity**. Holding it in both hands helps only with Strength.
2. Upgrade the **Dark Sword** to **+5**: **15 Twinkling Titanite** and 9,600 souls.
3. Infuse it with a **Darknight Stone**: 2,000 souls. The big hunter in the [Undead Crypt](step:43-crypt-corridor) always drops one, and a chest near him holds another. Skipped both? **Chloanne** still sells some for 7,000.
4. A few Twinkling Titanite short? Take it as far as you can. At +3 it already beats the Longsword.

Done when: the Dark Sword is infused and at **+3** or better.
:::

:::step{#dark-swordsman-keep-stats kind=prep priority=required est=3m after=59-borrowed-stats-check before=59-borrowed-stats-first at="Majula" grants="Every gift of this part without a Soul Vessel"}
### Keep your stats and skip the reset
Everyone else rebuilds their character here. You don't have to.

1. Look at your own points: you need **30 Intelligence** and **35 Faith**. Points from rings may not count.
2. Short of Faith? Buy the missing levels now. From 30 and 30 that is five levels.
3. Skip both rebuild steps and make the round of gifts as you are.
4. **You followed other numbers and are far off?** Then do the reset. When you change back at level 142, set: Vigor **40**, Endurance **20**, Vitality **14**, Attunement **20**, Strength **16**, Dexterity **16**, Intelligence **33**, Faith **35**, Adaptability **2**. Below 142, take the missing points off Vigor.

Done when: your status page shows **30** and **35**, or more.
:::
