---
id: black-flame-swordsman
title: "Black-flame swordsman"
summary: "A burning sword in one hand, a flame in the other. Fire and dark cover each other's bad fights, so almost no boss shuts you out. Strong from Cornyx on, thin on health and focus until about level 55, only average against the two hardest bosses of the second expansion. Planned from the game's numbers, not yet played."
sources:
  - { title: "Fextralife: Pyromancer-Swordman hybrid (SL125). Base of the plan; stages, brackets and weapon changes are ours", url: "https://darksouls3.wiki.fextralife.com/Pyromancer-Swordman+Hybrid+Build+(SL125)" }
  - { title: "Fextralife: Vessel of Blackflame, by Alva_The_Wayfarer. The black flame and dark blade idea", url: "https://darksouls3.wiki.fextralife.com/Vessel_of_Blackflame" }
  - { title: "Steam: best PvE builds, 2025 thread. Great Combustion beside Black Flame", url: "https://steamcommunity.com/app/374320/discussions/0/597391905481821844" }
  - { title: "Fextralife: Elfriede's Blackflame (fire damage, 45 seconds, 19 focus)", url: "https://darksouls3.wiki.fextralife.com/Elfriede's+Blackflame" }
  - { title: "Fextralife: Darkeater Midir (Pestilent Mist works on him)", url: "https://darksouls3.wiki.fextralife.com/Darkeater+Midir" }
online: "Level 24 with the fire sword and Great Combustion. Full plan at level 88 with the black blade"
stages:
  - { id: early, title: "Burning sword", from: "level 8" }
  - { id: flame, title: "Black flame", from: "goal:black-flame-swordsman-goal-flame" }
  - { id: blade, title: "Black blade", from: "goal:black-flame-swordsman-goal-blade" }
  - { id: late, title: "Later playthroughs", from: "level 107" }
goals:
  - id: black-flame-swordsman-goal-sword
    kind: item
    target: "The **Broadsword** with your Fire Gem in it"
    by: "03-high-wall-1"
    unlocks: "Half as much damage again as a plain sword, with no levels spent"
    steps: [black-flame-swordsman-fire-sword]
  - id: black-flame-swordsman-goal-combustion
    kind: item
    target: "[Great Combustion](db:spells/spell-great-combustion) and Attunement 14"
    by: "07-settlement-2"
    unlocks: "The move you will use all game: cut twice, then burn"
    steps: []
  - id: black-flame-swordsman-goal-tool
    kind: other
    target: "Pyromancy Flame at +3"
    by: "18-farron-1"
    unlocks: "Every spell you own gets stronger at once"
    steps: [black-flame-swordsman-feed-flame]
  - id: black-flame-swordsman-goal-flame
    kind: item
    target: "[Black Flame](db:spells/spell-black-flame) from Karla"
    by: "31-dungeon-2"
    unlocks: "An answer to everything that shrugs off fire"
    steps: [black-flame-swordsman-learn]
  - id: black-flame-swordsman-goal-chaos
    kind: item
    target: "The Broadsword as a **Chaos** weapon"
    by: "35-wedding"
    unlocks: "A sword that grows with Intelligence and Faith"
    steps: [black-flame-swordsman-chaos-sword]
  - id: black-flame-swordsman-goal-blade
    kind: item
    target: "**Onyx Blade** at +5"
    by: "52-ariandel-2"
    unlocks: "A dark greatsword beside the chaos sword"
    steps: [black-flame-swordsman-black-blade]
  - id: black-flame-swordsman-goal-forty
    kind: other
    target: "Intelligence 40 and Faith 40"
    by: "68-kiln"
    unlocks: "Nearly all the damage these weapons and spells can give"
    steps: []
gear:
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "**Fire Broadsword** (10 Strength, 10 Dexterity), +4 in the swamp, +7 in the dungeon", via: "step:black-flame-swordsman-fire-sword", fallback: "Your Hand Axe with the Fire Gem. It hits almost as hard, but shorter" }
      - { stage: flame, item: "**Chaos Broadsword**, +10 at the castle", via: "step:black-flame-swordsman-chaos-sword", fallback: "The Fire Broadsword. At +10 it is about a seventh weaker" }
      - { stage: blade, item: "**Onyx Blade** +5 (14 Strength, 12 Dexterity, 15 Intelligence, 15 Faith)", via: "step:black-flame-swordsman-black-blade", fallback: "The Chaos Broadsword for everything, with Black Flame where fire fails" }
      - { stage: late, item: "Onyx Blade +5", via: "step:black-flame-swordsman-black-blade", fallback: "Chaos Broadsword +10" }
  - slot: "Second right-hand place"
    tiers:
      - { stage: early, item: "Empty. A light load helps you more", via: "Nothing to do", fallback: "Your Hand Axe" }
      - { stage: blade, item: "**Chaos Broadsword** +10", via: "step:black-flame-swordsman-chaos-sword", fallback: "Fire Broadsword" }
      - { stage: late, item: "**Chaos Broadsword** +10", via: "step:black-flame-swordsman-chaos-sword", fallback: "Fire Broadsword" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "**Pyromancy Flame**, +3 in the swamp, +6 in Irithyll", via: "You start with it", fallback: "None needed" }
      - { stage: flame, item: "Pyromancy Flame, +10 in the Archives", via: "step:43-archives-1-lever2", fallback: "The same at +8" }
      - { stage: late, item: "Pyromancy Flame +10, and the **Izalith Staff** in the second place if you like sorceries", via: "step:26-lake-2-staff", fallback: "The flame alone" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The clothes you start in, or any light pieces that keep you under 70% load", via: "You wear them", fallback: "Cornyx sells the same garb for 800 souls" }
      - { stage: blade, item: "The heaviest pieces that still keep you under 70% with both swords", via: "What you own by then. The [Prisoner's Chain](db:rings/ring-prisoners-chain) lets you carry more", fallback: "What you wear now" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Great Swamp Ring](db:rings/ring-great-swamp-ring) (you start with it), [Fire Clutch Ring](db:rings/ring-fire-clutch-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Deep Ring](db:rings/ring-deep-ring)", via: "step:07-settlement-2-gallows", fallback: "[Life Ring](db:rings/ring-life-ring) for any missing one" }
      - { stage: flame, item: "[Witch's Ring](db:rings/ring-witchs-ring), [Great Swamp Ring](db:rings/ring-great-swamp-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Deep Ring](db:rings/ring-deep-ring). Once you own it, [Prisoner's Chain](db:rings/ring-prisoners-chain) takes the Great Swamp Ring's place", via: "step:25-lake-1-tomb", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor)" }
      - { stage: blade, item: "[Prisoner's Chain](db:rings/ring-prisoners-chain), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Witch's Ring](db:rings/ring-witchs-ring), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3)", via: "step:56-dreg-2-favor", fallback: "[Deep Ring](db:rings/ring-deep-ring) for a fifth spell slot" }
      - { stage: late, item: "The same, with the [Darkmoon Ring](db:rings/ring-darkmoon-ring) for two more slots, or [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) where dark is right", via: "step:64-farm-silver-offer", fallback: "[Deep Ring](db:rings/ring-deep-ring)" }
---

::::play{#black-flame-swordsman-play}
- **The idea:** cut once or twice, then burn at arm's length before the enemy recovers. Fire handles most of the game. Dark handles what fire can't.
- **Start:** choose the class **Pyromancer** and the burial gift **Fire Gem**. You begin with a Hand Axe, a Pyromancy Flame, [Fireball](db:spells/spell-fireball) and the [Great Swamp Ring](db:rings/ring-great-swamp-ring).
- **Hotbar:** sword in the right hand, Pyromancy Flame in the left. **LB** casts. The up button on the D-pad changes the spell.
- **In a fight:** sword first, spell as the finisher. Never cast into a swing.
- **Both hands:** **Y** holds the sword in both hands for harder hits and its **LT** skill. Press it again to cast.
- **Positioning and defence:** you carry no shield. Roll **towards** the enemy and past its weapon: your best spells only reach an arm's length.
- **Flasks:** from the second area on, about one third Ashen Estus. Change the split at Andre whenever one kind is always left over.
- **Load:** 8 Vitality carries 48, so keep everything you wear and hold, rings included, under **33**. The [Prisoner's Chain](db:rings/ring-prisoners-chain) makes that **37**.
- **New stats:** you never have to pay for a change. The plan takes no point back.
::::

::::play{#black-flame-swordsman-play-early stage=early}
- **Hotbar:** Fireball alone at first. From [Cornyx](step:07-settlement-2-pyromancies) on, Great Combustion and Fireball. [Fire Orb](db:spells/spell-fire-orb) replaces Fireball, and [Black Serpent](db:spells/spell-black-serpent) comes in as your first dark spell.
- **In a fight:** throw a Fireball to call one enemy over. Two cuts, step in, [Great Combustion](db:spells/spell-great-combustion). It hits everything in front of your hand, so let groups close in first.
- **Focus:** Great Combustion costs 17. At 14 Attunement that is about six casts from a full bar. Save it for strong enemies.
- **Fire does well:** :spoiler[the Curse-rotted Greatwood] burns best of all bosses. Throw Fireballs at the high sores, and use Great Combustion on the big one. :spoiler[The Crystal Sage and the Deacons] fall fast to sword and flame.
- **Bosses:** :spoiler[Iudex Gundyr] takes nearly full fire: Fireball, and Firebombs after he changes. :spoiler[Vordt] takes off about a fifth of your fire and more of your cuts, so stay on his back legs with both hands on the sword. :spoiler[The Abyss Watchers] take almost full fire damage. Stand clear of the crowd and throw flames at the main one while the red-eyed one busies him.
- **Hard ones:** at :spoiler[High Lord Wolnir], only the bracelets count. Both hands, no dark spells. The :spoiler[Old Demon King] ignores fire: use Black Serpent and let the helper cast.
- **The first real test:** :spoiler[Pontiff Sulyvahn] takes normal fire. Burn the **copy** with Great Combustion while it forms.
- **Watch out for:** the Fire Clutch Ring makes you take 10% more physical damage. Take it off if you die in two hits.
- **Weak stretch:** levels 40 to 54. You raise two casting stats while enemies in the cold city hit hard. Go slowly, use Embers, and don't skip Vigor.
::::

::::play{#black-flame-swordsman-play-flame stage=flame}
- **Hotbar:** Black Flame, Great Combustion, and Fire Orb or Black Serpent for range. The fourth slot comes from the Deep Ring. [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) takes two slots: set it only for a boss that stands still.
- **In a fight:** [Black Flame](db:spells/spell-black-flame) staggers far more than Great Combustion. Cut, Black Flame, and most human enemies stumble. Then cut again.
- **Which one:** Great Combustion is cheaper (17 against 25) and right for anything that burns. Keep Black Flame for enemies made of fire, big armoured ones, and bosses in the list below.
- **Bosses, use fire:** :spoiler[Aldrich] is weak to it and hardly feels dark. The :spoiler[Dragonslayer Armour] and :spoiler[Lorian and Lothric] take off about two thirds of your dark, so put Black Flame away and cast Great Combustion.
- **Bosses, use dark:** the :spoiler[Dancer] is weak to it. Wear the [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) and cast after each spin.
- **Bosses, use both:** :spoiler[Oceiros] takes off a fifth of either. :spoiler[Champion Gundyr] resists nothing: hit after the long overhead swing, then Black Flame.
- **At the peak:** the :spoiler[Ancient Wyvern] dies to one falling attack, so your damage doesn't matter. For the :spoiler[Nameless King], cast Black Flame at the mount's head and again at the king. Your sword loses a third on the mount, and a quarter on the king.
- **The giant with the sword by his throne:** :spoiler[Yhorm] is immune to fire. Black Flame works, but the :spoiler[Storm Ruler] does the real work.
- **Watch out for:** you're still a caster in light clothes. Black Flame needs you closer than feels safe, so only cast into an enemy's recovery.
::::

::::play{#black-flame-swordsman-play-blade stage=blade}
- **Hotbar:** Black Flame, Great Combustion, [Black Fire Orb](db:spells/spell-black-fire-orb), and one free slot. Good guests: [Pestilent Mist](db:spells/spell-pestilent-mist) with the Izalith Staff, [Seething Chaos](db:spells/spell-seething-chaos), or [Floating Chaos](db:spells/spell-floating-chaos).
- **Two swords:** Onyx Blade is dark, the Broadsword is chaos. The D-pad's right button swaps them. Match the sword to the enemy, and carry **both** kinds of flame.
- **In a fight:** the black blade is slower and reaches further. Open with one long swing, then Black Flame while the enemy reels. Its skill (**Y**, then **LT**) sets the blade alight for 45 seconds and costs about 19 focus. The flame is black, but its 145 extra damage counts as **fire**. Do it before a fog door or behind a pillar.
- **Bosses, chaos sword:** the :spoiler[great wolf] beside the Gravetender burns. In the second part of :spoiler[Friede]'s fight, set the giant on fire from behind.
- **Bosses, black blade:** the :spoiler[Demon Prince and his two demons] barely notice fire, so everything you cast must be black. Leave the blade's skill alone there too: it is fire. The :spoiler[Soul of Cinder] takes off a third of fire and little dark. :spoiler[Friede] herself resists neither.
- **A boss like a player:** :spoiler[Halflight] rolls and heals as you do. Black Flame through his recovery, and kill the guardians with Black Fire Orb.
- **Worst fight:** :spoiler[Darkeater Midir] takes off nine tenths of dark and three quarters of fire. Use the **Chaos Broadsword** in both hands, on his **head** only. It does as much as a plain sword would. Put your focus into **Pestilent Mist**, with the Izalith Staff in your left hand. No resistance helps him against it: by the game's numbers he loses nearly a hundredth of his health for every second in the cloud, and it costs only 13 focus. Cast it under his body while he breathes fire, and stay out of it yourself. Expect a long fight.
- **Second worst:** :spoiler[Slave Knight Gael]. The **Chaos Broadsword** beats the black blade here. Open with [Poison Mist](db:spells/spell-poison-mist) or [Toxic Mist](db:spells/spell-toxic-mist), let the poison work while you roll, and burn him while his sword is stuck in the ground.
- **Watch out for:** the black blade empties your stamina. Two swings, never three.
::::

::::play{#black-flame-swordsman-play-late stage=late}
- **Hotbar:** Black Flame, Great Combustion, Black Fire Orb and Pestilent Mist. The Darkmoon Ring gives two more slots: [Great Chaos Fire Orb](db:spells/spell-great-chaos-fire-orb) or Chaos Bed Vestiges for big, slow targets.
- **In a fight:** nothing changes. You have more health for mistakes, and so do the enemies.
- **What grows:** both swords and the flame are at their limit. From here only levels and rings help. Past 40 Intelligence and Faith you gain little, so health and stamina come first.
- **Bosses, chaos sword:** :spoiler[Iudex Gundyr, the Curse-rotted Greatwood, the Crystal Sage, the Deacons, the Abyss Watchers, Pontiff Sulyvahn, Aldrich, the Dragonslayer Armour, Lorian and Lothric, the Gravetender's wolf, Midir and Gael].
- **Bosses, black blade:** :spoiler[Vordt, the Old Demon King, the Dancer, Champion Gundyr, the king without a name and his mount, Friede, the Demon Prince, Halflight and the Soul of Cinder].
- **Bosses, either one:** :spoiler[Oceiros]. For :spoiler[Wolnir's] bracelets take the chaos sword. :spoiler[Yhorm] still wants the :spoiler[Storm Ruler], and the :spoiler[Ancient Wyvern] a falling attack.
- **Later playthroughs:** the early bosses have about three times their first health, the late ones hardly more than before. So the start of the second journey feels slow and the end feels easy. In the third journey, stamina and flasks win, not bigger hits.
- **Watch out for:** coals don't come with you. Both infusions must be done before you begin the next journey.
::::

::::bracket{#black-flame-swordsman-b-8-20 stage=early levels="8–20" after=04-high-wall-2}
- **Attributes:** Dexterity **10** first, for the Broadsword. Then Vigor **16**, Attunement **14**, Endurance **14**.
- **Spells:** Fireball. The second slot at 14 Attunement waits for Cornyx.
- **Gear check:** Broadsword with the Fire Gem at **+1**, Great Swamp Ring.
- **At 20:** 16 Vigor, 14 Attunement, 14 Endurance, 8 Vitality, 12 Strength, 10 Dexterity, 14 Intelligence, 14 Faith, 7 Luck.
::::

::::bracket{#black-flame-swordsman-b-21-32 stage=early levels="21–32" after=13-sage}
- **Attributes:** Vigor **20**, Endurance **16**, then Intelligence **17** and Faith **17**.
- **Spells:** Great Combustion and Fireball.
- **Gear check:** Fire Broadsword at **+3**, [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Fire Clutch Ring](db:rings/ring-fire-clutch-ring).
::::

::::bracket{#black-flame-swordsman-b-33-43 stage=early levels="33–43" after=24-irithyll-gate}
- **Attributes:** Attunement **18** for the third slot, Vigor **21**, Intelligence **20**, Faith **20**.
- **Spells:** Great Combustion, Fire Orb (from Cornyx after the first Lord), Fireball. The [Deep Ring](db:rings/ring-deep-ring) gives a fourth slot, and Black Serpent takes it after the Catacombs.
- **Gear check:** Fire Broadsword at **+5**, Pyromancy Flame at **+3**.
::::

::::bracket{#black-flame-swordsman-b-44-54 stage=early levels="44–54" after=31-dungeon-2}
- **Attributes:** Intelligence **25**, Faith **25**, Vigor **22**.
- **Spells:** as before. [Sacred Flame](db:spells/spell-sacred-flame) is fun on a single big enemy, but it needs you closer than Great Combustion does.
- **Gear check:** Fire Broadsword at **+7**, Pyromancy Flame at **+6**, [Witch's Ring](db:rings/ring-witchs-ring). Set 10,000 souls aside for Karla.
::::

::::bracket{#black-flame-swordsman-b-55-70 stage=flame levels="55–70" after=40-untended}
- **Attributes:** Vigor **26**, Endurance **18**, then Intelligence **30** and Faith **30**. At 30 and 30 the chaos sword already has most of its bonus.
- **Spells:** Black Flame, Great Combustion, Fire Orb, Black Serpent.
- **Gear check:** Chaos Broadsword at **+7** or **+8**, Dark Clutch Ring in your bag, [Prisoner's Chain](db:rings/ring-prisoners-chain) at the end.
::::

::::bracket{#black-flame-swordsman-b-71-87 stage=flame levels="71–87" after=47-peak-2}
- **Attributes:** Vigor **30**, Strength **14** and Dexterity **12** for the black blade, then Intelligence **35** and Faith **34**.
- **Spells:** Black Flame, Great Combustion, Fire Orb and one guest. [Black Fire Orb](db:spells/spell-black-fire-orb) joins when you [empty Karla's shelf](step:50-spells-1-karla).
- **Gear check:** Chaos Broadsword and Pyromancy Flame both at **+10**. Keep **15 Twinkling Titanite** and one more Titanite Slab.
- **At 87:** 30 Vigor, 18 Attunement, 18 Endurance, 8 Vitality, 14 Strength, 12 Dexterity, 35 Intelligence, 34 Faith, 7 Luck.
::::

::::bracket{#black-flame-swordsman-b-88-106 stage=blade levels="88–106" after=64-farm-silver}
- **Attributes:** Intelligence **40**, Faith **40**, Attunement **24**, Endurance **20**.
- **Spells:** Black Flame, Great Combustion, Black Fire Orb, Pestilent Mist.
- **Gear check:** Onyx Blade at **+5**, both swords carried under 70% load, [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3).
::::

::::bracket{#black-flame-swordsman-b-107-122 stage=late levels="107–122" after=80-r2-anor-londo}
- **Attributes:** Vigor **40**, then Endurance **26**.
- **Spells:** no change.
- **Gear check:** both infusions done before the second journey begins. [Darkmoon Ring](db:rings/ring-darkmoon-ring) if you want more slots than stamina.
- **At 122:** 40 Vigor, 24 Attunement, 26 Endurance, 8 Vitality, 14 Strength, 12 Dexterity, 40 Intelligence, 40 Faith, 7 Luck.
::::

::::bracket{#black-flame-swordsman-b-123-138 stage=late levels="123–138" after=91-r3-start}
- **Attributes:** Attunement **30** for the fifth slot, Endurance **30**, Vitality **14** for heavier armour.
- **Spells:** add Seething Chaos, or Chaos Bed Vestiges with the Deep Ring.
- **Gear check:** [Life Ring+2](db:rings/ring-life-ring-plus-2) in place of any ring you don't feel. A heavier chest piece, still under 70%.
::::

::::bracket{#black-flame-swordsman-b-139-152 stage=late levels="139–152" after=100-r3-kiln}
- **Attributes:** Vigor **44**, then Intelligence **45** and Faith **45**.
- **Spells:** no change.
- **Gear check:** [Life Ring+3](db:rings/ring-life-ring-plus-3) and [Ring of Favor+2](db:rings/ring-ring-of-favor-plus-2) come late. Your Ring of Favor+3 is better than the second.
- **At 152:** 44 Vigor, 30 Attunement, 30 Endurance, 14 Vitality, 14 Strength, 12 Dexterity, 45 Intelligence, 45 Faith, 7 Luck.
::::

::::loot{#black-flame-swordsman-loot-1 from=00-setup to=05-vordt}
- **Look for:** the Broadsword and two Titanite Shards.
- **Equip if found:** the [Broadsword](step:03-high-wall-1-house), once you have 10 Dexterity.
- **Swap when:** the Fire Gem sits in the Broadsword. The Hand Axe goes away for good.
- **Keep:** the Fire Gem. Don't let [Andre](step:02-firelink-smith) put it in the axe.
::::

::::loot{#black-flame-swordsman-loot-2 from=06-settlement-1 to=10-shrine-1}
- **Look for:** 5,500 souls for [Cornyx](step:07-settlement-2-pyromancies). If you're short, buy **Great Combustion** first.
- **Equip if found:** [Fire Clutch Ring](step:07-settlement-2-gallows), [Chloranthy Ring](step:08-settlement-3-chloranthy).
- **Swap when:** you own Great Combustion. It takes the second slot and stays there all game.
- **Keep:** the demon's **Fire Gem**. Your sword has its fire already.
- **Leave:** Hollowslayer Greatsword. Trade for it as the route says, but it has nothing for this plan.
::::

::::loot{#black-flame-swordsman-loot-3 from=11-road to=16-deacons}
- **Look for:** Titanite Shards. The sword gets them first, the Pyromancy Flame second.
- **Equip if found:** [Deep Ring](step:15-cathedral-2-deepring). The [Sage Ring](db:rings/ring-sage-ring) makes you cast faster and is worth a try.
- **Swap when:** you own the Deep Ring. It fills your fourth ring place, and a third spell goes with it.
- **Extra copy:** the far crab's [Great Swamp Ring](step:12-woods-crab) is the one you wear already. Take it anyway: two don't add up, but the step counts it.
- **Keep:** every **Twinkling Titanite** from now on. The black blade eats 15.
- **Leave:** the Astora Greatsword. It needs 18 Dexterity, which costs you eight levels.
::::

::::loot{#black-flame-swordsman-loot-4 from=17-shrine-tower to=23-wolnir}
- **Look for:** shards for your flame, sold without limit [from the swamp on](step:18-farron-1-shop).
- **Equip if found:** [Fire Orb](step:21-before-catacombs-spells) (3,000 souls): buy it before the rest of that list. Then [Black Serpent](step:23-wolnir-trade).
- **Swap when:** Fire Orb is yours. It replaces Fireball and does a third more.
- **Keep:** the **Dark Gem** from the [bone ball](step:22-catacombs-ashes). It is for the gem collection.
::::

::::loot{#black-flame-swordsman-loot-5 from=24-irithyll-gate to=33-yhorm}
- **Look for:** both **Chaos Gems** at the lake, [one by the crabs](step:25-lake-1-shards) and [one on a lizard](step:26-lake-2-izalith). You need one for the sword and one for the collection.
- **Equip if found:** [Witch's Ring](step:25-lake-1-tomb), at once. [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) stays in your bag. The [Izalith Staff](step:26-lake-2-staff) is for the second place, if you like sorceries.
- **Swap when:** you own the Witch's Ring. It replaces the Fire Clutch Ring: more spell power, no price.
- **Keep:** a Large Titanite Shard or two for the flame.
- **Leave:** a Dark infusion on the Broadsword. Fire serves you better in the fights ahead.
::::

::::loot{#black-flame-swordsman-loot-6 from=34-anor-londo-1 to=40-untended}
- **Look for:** the [Giant's Coal](step:34-anor-londo-1-coal).
- **Equip if found:** [Prisoner's Chain](step:40-untended-trade). Five points each of Vigor, Endurance and Vitality.
- **Swap when:** you own the Chain. It replaces the Great Swamp Ring on the road. Put the ring back for a boss that you mostly burn.
- **Keep:** the [Dark Gem](step:39-garden-pool) from the garden.
::::

::::loot{#black-flame-swordsman-loot-7 from=41-castle-1 to=50-spells-1}
- **Look for:** Titanite Chunks for sword and flame, and the first Slabs.
- **Equip if found:** [Black Fire Orb](step:50-spells-1-karla) and [Pestilent Mist](step:50-spells-1-orbeck). Buy those two before anything else on the shelves.
- **Swap when:** you own Black Fire Orb. It replaces Black Serpent, and Fire Orb where fire is wrong.
- **Keep:** three **Titanite Slabs**: one each for the sword, the flame and the black blade.
- **Leave:** [Power Within](db:spells/spell-power-within). It drains health you don't have.
::::

::::loot{#black-flame-swordsman-loot-8 from=51-ariandel-1 to=57-demon-prince}
- **Look for:** the Onyx Blade.
- **Equip if found:** [Onyx Blade](step:52-ariandel-2-library), [Ring of Favor+3](step:56-dreg-2-favor), [Floating Chaos](step:52-ariandel-2-roots).
- **Swap when:** the blade is at **+5**. Then it goes in the first place and the Chaos Broadsword in the second.
- **Leave:** the Pyromancer's Parting Flame, unless you like its look. It needs 15 Strength and all the titanite again. [Flame Fan](db:spells/spell-flame-fan) is for fun, not for bosses.
::::

::::loot{#black-flame-swordsman-loot-9 from=58-ringed-1 to=69-before-ng}
- **Look for:** nothing you must have. The build is complete.
- **Equip if found:** [Chloranthy Ring+3](step:60-midir-chloranthy), [Darkmoon Ring](step:64-farm-silver-offer).
- **Swap when:** a fight asks for it. Flame or Dark Stoneplate goes in place of the Witch's Ring at :spoiler[Midir].
- **Keep:** both swords as they are. Check before [the next journey](step:69-before-ng-check) that one is chaos.
::::

::::loot{#black-flame-swordsman-loot-10 from=70-r2-start to=82-r2-archives}
- **Look for:** rings only.
- **Equip if found:** [Life Ring+1](step:72-r2-settlement-life), then [Life Ring+2](step:81-r2-castle-life). [Sage Ring+1](step:82-r2-archives-sage) if you like fast casting.
- **Swap when:** you die with focus left over. Take off a spell ring and wear the Life Ring.
- **Leave:** all boss weapons. They belong to the collection. The Moonlight Greatsword wants Intelligence alone.
::::

::::loot{#black-flame-swordsman-loot-11 from=83-r2-ariandel to=90-r2-kiln}
- **Look for:** [Demon's Scar](step:84-r2-dreg-trade), if you play the expansions again. It is a curved sword of pure fire that also casts pyromancies. It needs **16 Dexterity**, 17 Intelligence and 17 Faith, and you have only 12 Dexterity.
- **Equip if found:** nothing. Demon's Scar would cost you four levels, and the Chaos Broadsword still hits harder.
- **Swap when:** only if you pay for the Dexterity and want one hand free. Then it takes the flame's place.
::::

::::loot{#black-flame-swordsman-loot-12 from=91-r3-start to=100-r3-kiln}
- **Look for:** the last rings of the collection.
- **Equip if found:** [Sage Ring+2](step:96-r3-castle-sage), [Life Ring+3](step:96-r3-castle-life).
- **Swap when:** you own Life Ring+3. It replaces the +2 and nothing else.
::::

::::note{#black-flame-swordsman-note-02-firelink-smith for=02-firelink-smith}
Save the **Fire Gem**. The next part has a **Broadsword**, and the gem belongs in it, not in the axe.
::::

::::note{#black-flame-swordsman-note-04-high-wall-2-andre for=04-high-wall-2-andre}
All shards go into the **Broadsword**. Ask for one or two flasks of **Ashen Estus**: your spells need them.
::::

::::note{#black-flame-swordsman-note-05-vordt-boss for=05-vordt-boss}
Leave most of the work to the sword. He takes off about a fifth of your fire. The step's resin won't hold on a burning blade.

:::plan
Hold the sword in both hands and stay at his back legs. Cast only while he breathes ice.
:::
::::

::::note{#black-flame-swordsman-note-07-settlement-2-gallows for=07-settlement-2-gallows}
The step warns against wearing this by habit, but nearly all your damage is fire, so wear it. Take it off if two hits kill you.
::::

::::note{#black-flame-swordsman-note-07-settlement-2-pyromancies for=07-settlement-2-pyromancies}
Buy [Great Combustion](db:spells/spell-great-combustion) **first**, not last. You start with Fireball, so the rest is only for the list.
::::

::::note{#black-flame-swordsman-note-08-settlement-3-demon for=08-settlement-3-demon}
No spells here: he takes off almost three quarters of your fire. The plain half of the **Broadsword** still hurts him. His **Fire Gem** goes to the infusion list.
::::

::::note{#black-flame-swordsman-note-09-greatwood-boss for=09-greatwood-boss}
Your best fight so far. The burning Broadsword and both spells do double damage here. Bring more **Ashen Estus** than usual.

:::plan
Fireball for the high sores, Great Combustion for the big one.
:::
::::

::::note{#black-flame-swordsman-note-10-shrine-1-andre for=10-shrine-1-andre}
Your **Broadsword** already has its fire, and that counts for the list. Keep the spare gems and spend only shards here.
::::

::::note{#black-flame-swordsman-note-12-woods-crab for=12-woods-crab}
You wear this ring already, and two don't add up. Take it for the list. The **Great Swamp Pyromancy Tome** at the tree matters more: it brings you Fire Orb.
::::

::::note{#black-flame-swordsman-note-13-sage-boss for=13-sage-boss}
Sword and flames both work at full strength.

:::plan
Cut as you arrive, then Great Combustion before it vanishes.
:::
::::

::::note{#black-flame-swordsman-note-16-deacons-boss for=16-deacons-boss}
Burning sword and **Great Combustion**: nothing here resists fire.

:::plan
One cast hits everyone in front of your hand. Use it to open the way to the red glow.
:::
::::

::::note{#black-flame-swordsman-note-17-shrine-tower-spells for=17-shrine-tower-spells}
None of these spells helps you, and Magic Weapon won't hold on a burning blade. Pay for levels and titanite first.
::::

::::note{#black-flame-swordsman-note-19-farron-2-demon for=19-farron-2-demon}
He barely feels fire, and you have no dark spell yet. Use the **Broadsword** for its plain half and turn most flasks into Estus. It can wait until you own **Black Serpent**, after the Catacombs.
::::

::::note{#black-flame-swordsman-note-20-watchers-boss for=20-watchers-boss}
You have no lightning and no frost, and need neither. Fire does almost full damage. Leave dark at home.

:::plan
Throw flames at the main one while the red-eyed one keeps him busy.
:::
::::

::::note{#black-flame-swordsman-note-21-before-catacombs-spells for=21-before-catacombs-spells}
Buy [Fire Orb](db:spells/spell-fire-orb) before anything else on this list. It takes Fireball's slot.
::::

::::note{#black-flame-swordsman-note-23-wolnir-boss for=23-wolnir-boss}
No dark here, and flames lose over a quarter. This is a fight for the **Broadsword**.

:::plan
Both hands on the sword, bracelets only.
:::
::::

::::note{#black-flame-swordsman-note-25-lake-1-demon for=25-lake-1-demon}
Another demon made of fire. Use **Black Serpent** and the sword, no flames.
::::

::::note{#black-flame-swordsman-note-25-lake-1-shards for=25-lake-1-shards}
Go for the **Chaos Gem** in the far corner if you can. This lake has two: one for your Broadsword later, one for the infusion list.
::::

::::note{#black-flame-swordsman-note-26-lake-2-staff for=26-lake-2-staff}
The **Izalith Staff** is for sorceries, much later. The flame stays in your left hand.
::::

::::note{#black-flame-swordsman-note-26-lake-2-boss for=26-lake-2-boss}
Set **Black Serpent** and bring extra **Ashen Estus** for it. Your flames do almost nothing here, and only the plain half of the sword counts.

:::plan
Cast from middle distance and let your helper do the rest.
:::
::::

::::note{#black-flame-swordsman-note-29-pontiff-boss for=29-pontiff-boss}
You have no thrusting weapon, but fire does nearly full damage. **Great Combustion** up close, **Fire Orb** from afar.

:::plan
Burn the copy with Great Combustion while it forms.
:::
::::

::::note{#black-flame-swordsman-note-30-dungeon-1-chests for=30-dungeon-1-chests}
Keep the **Dark Clutch Ring** in your bag. You wear it for bosses that dark hurts.
::::

::::note{#black-flame-swordsman-note-31-dungeon-2-siegward for=31-dungeon-2-siegward}
You need three **Titanite Slabs**: for the Broadsword, the flame and a black blade later. This is the first.
::::

::::note{#black-flame-swordsman-note-31-dungeon-2-tomes for=31-dungeon-2-tomes}
Andre can make dark weapons now. Leave the **Broadsword** burning: a better coal for it comes in Anor Londo.
::::

::::note{#black-flame-swordsman-note-33-yhorm-boss for=33-yhorm-boss}
He is immune to fire. Put your flask into Estus and use the sword by his throne.
::::

::::note{#black-flame-swordsman-note-34-anor-londo-1-coal for=34-anor-londo-1-coal}
This is the coal for your **Broadsword**. Give it to Andre together with a **Chaos Gem** before you enter the big hall's fog.
::::

::::note{#black-flame-swordsman-note-36-aldrich-boss for=36-aldrich-boss}
Fire is right: the **Chaos Broadsword** and **Great Combustion**. Put Black Flame away, he takes off three quarters of dark.
::::

::::note{#black-flame-swordsman-note-37-dancer-boss for=37-dancer-boss}
Set **Black Flame** first and wear the **Dark Clutch Ring**.

:::plan
Cast after each spin, when she has stopped.
:::
::::

::::note{#black-flame-swordsman-note-39-garden-boss for=39-garden-boss}
Fire and dark each lose about a fifth, so take the cheaper one: **Great Combustion**.
::::

::::note{#black-flame-swordsman-note-40-untended-boss for=40-untended-boss}
Everything you have works. Fire and dark both do nearly full damage.

:::plan
After the long overhead swing: one cut, then Black Flame.
:::
::::

::::note{#black-flame-swordsman-note-41-castle-1-under for=41-castle-1-under}
Keep every **Twinkling Titanite** from here on. The black blade you find later eats 15.
::::

::::note{#black-flame-swordsman-note-42-castle-2-boss for=42-castle-2-boss}
Fire only: he takes off two thirds of dark. Put Black Flame away and cast **Great Combustion**.
::::

::::note{#black-flame-swordsman-note-45-princes-boss for=45-princes-boss}
Fire only. Both brothers take off about 70% of dark and almost no fire.

:::plan
In the second half, burn the younger one from behind.
:::
::::

::::note{#black-flame-swordsman-note-47-peak-2-boss for=47-peak-2-boss}
Black Flame in the first slot, **Dark Clutch Ring** on. Your burning sword loses a third in the first half and a quarter in the second.

:::plan
Black Flame at the mount's head, then the same at the king after his leap.
:::
::::

::::note{#black-flame-swordsman-note-49-infusions-all for=49-infusions-all}
**Fire** and **Chaos** are done: your Broadsword had both. That leaves 13 kinds for the dagger.
::::

::::note{#black-flame-swordsman-note-50-spells-1-orbeck for=50-spells-1-orbeck}
**Pestilent Mist** is the one you'll use yourself. Cast it with the Izalith Staff.
::::

::::note{#black-flame-swordsman-note-50-spells-1-karla for=50-spells-1-karla}
Buy [Black Fire Orb](db:spells/spell-black-fire-orb) first. Black Flame is yours already, so her shelf costs you **101,000**.
::::

::::note{#black-flame-swordsman-note-51-ariandel-1-ready for=51-ariandel-1-ready}
No bundles needed. Your sword and flames burn the wolves and tree women here.
::::

::::note{#black-flame-swordsman-note-52-ariandel-2-library for=52-ariandel-2-library}
The **Onyx Blade** he drops is your second sword. Fight him with the Broadsword: he may silence you when you raise the flame.
::::

::::note{#black-flame-swordsman-note-53-gravetender-boss for=53-gravetender-boss}
Leave the new blade out. The **Chaos Broadsword** and **Great Combustion** are right, and no resin is needed. Keep part of the flask as Ashen Estus.
::::

::::note{#black-flame-swordsman-note-54-friede-boss for=54-friede-boss}
**Onyx Blade** and **Black Flame** for her: she takes off a little fire and almost no dark. Keep about a third of the flask as **Ashen Estus**.

:::plan
In part 2, both flames hurt the giant from behind, dark a little more.
:::
::::

::::note{#black-flame-swordsman-note-57-demon-prince-boss for=57-demon-prince-boss}
Only dark works: **Onyx Blade**, **Black Flame**, **Black Fire Orb**. Take the fire spells out. Don't use the blade's skill, as its flame counts as fire.
::::

::::note{#black-flame-swordsman-note-60-midir-bridge for=60-midir-bridge}
Take the **Chaos Broadsword** in both hands. Dark does almost nothing to this dragon.
::::

::::note{#black-flame-swordsman-note-60-midir-boss for=60-midir-boss}
Your worst fight. **Chaos Broadsword** in both hands, no dark at all. Set **Pestilent Mist**, take the **Izalith Staff** in your left hand and keep some Ashen Estus for it.

:::plan
Cast the mist under his body while he breathes fire, and stay out of it yourself. Cut only at his head.
:::
::::

::::note{#black-flame-swordsman-note-61-halflight-boss for=61-halflight-boss}
**Onyx Blade**, **Black Flame** and **Black Fire Orb**.

:::plan
Black Fire Orb for each guardian, Black Flame while he recovers.
:::
::::

::::note{#black-flame-swordsman-note-62-gael-boss for=62-gael-boss}
Take the **Chaos Broadsword**, not the black blade: dark is what he resists most. Set **Poison Mist** or **Toxic Mist**.

:::plan
Open with the mist and roll while the poison works. Burn him while his sword is stuck.
:::
::::

::::note{#black-flame-swordsman-note-68-kiln-boss for=68-kiln-boss}
**Onyx Blade** and **Black Flame**. Fire loses a third here, so leave the blade's skill alone.
::::

::::note{#black-flame-swordsman-note-69-before-ng-check for=69-before-ng-check}
Check that the **Broadsword** is chaos now. The coal for it stays behind.
::::

::::note{#black-flame-swordsman-note-70-r2-start-boss for=70-r2-start-boss}
**Chaos Broadsword** and fire. Leave the black blade: he takes off over a third of dark.
::::

::::note{#black-flame-swordsman-note-71-r2-high-wall-boss for=71-r2-high-wall-boss}
**Onyx Blade** and **Black Flame** this time, with the **Dark Clutch Ring**. Last time you had no dark.
::::

::::note{#black-flame-swordsman-note-72-r2-settlement-boss for=72-r2-settlement-boss}
**Chaos Broadsword** and every fire spell. It still takes double damage from fire.
::::

::::note{#black-flame-swordsman-note-73-r2-road-boss for=73-r2-road-boss}
**Chaos Broadsword** and Great Combustion. Fire loses nothing here.
::::

::::note{#black-flame-swordsman-note-74-r2-cathedral-boss for=74-r2-cathedral-boss}
**Chaos Broadsword** and Great Combustion. Dark loses almost half.
::::

::::note{#black-flame-swordsman-note-75-r2-farron-demon for=75-r2-farron-demon}
Now you have the answer: **Onyx Blade** and **Black Flame**. No fire.
::::

::::note{#black-flame-swordsman-note-75-r2-farron-boss for=75-r2-farron-boss}
**Chaos Broadsword** and fire. Dark loses a third.
::::

::::note{#black-flame-swordsman-note-77-r2-catacombs-demon for=77-r2-catacombs-demon}
**Onyx Blade** and **Black Flame**. Fire does little.
::::

::::note{#black-flame-swordsman-note-77-r2-catacombs-king for=77-r2-catacombs-king}
**Onyx Blade** and **Black Flame**, no fire. He has no defence against dark.
::::

::::note{#black-flame-swordsman-note-77-r2-catacombs-boss for=77-r2-catacombs-boss}
**Chaos Broadsword**. He takes off 70% of dark.
::::

::::note{#black-flame-swordsman-note-78-r2-irithyll-boss for=78-r2-irithyll-boss}
**Chaos Broadsword** and Great Combustion, as last time.
::::

::::note{#black-flame-swordsman-note-79-r2-dungeon-boss for=79-r2-dungeon-boss}
No fire here, he is immune. The storm sword does it.
::::

::::note{#black-flame-swordsman-note-80-r2-anor-londo-anri for=80-r2-anor-londo-anri}
**Chaos Broadsword** and fire. This boss hardly feels dark.
::::

::::note{#black-flame-swordsman-note-80-r2-anor-londo-boss for=80-r2-anor-londo-boss}
**Chaos Broadsword** and Great Combustion. No dark.
::::

::::note{#black-flame-swordsman-note-81-r2-castle-dancer for=81-r2-castle-dancer}
**Onyx Blade**, **Black Flame** and the **Dark Clutch Ring**.
::::

::::note{#black-flame-swordsman-note-81-r2-castle-king for=81-r2-castle-king}
Either sword, either flame. Each loses about a fifth.
::::

::::note{#black-flame-swordsman-note-81-r2-castle-champion for=81-r2-castle-champion}
**Onyx Blade** and **Black Flame**.
::::

::::note{#black-flame-swordsman-note-81-r2-castle-armour for=81-r2-castle-armour}
Back to the **Chaos Broadsword** and fire. Dark loses two thirds.
::::

::::note{#black-flame-swordsman-note-82-r2-archives-boss for=82-r2-archives-boss}
**Chaos Broadsword** and fire for both brothers. No dark.
::::

::::note{#black-flame-swordsman-note-82-r2-archives-storm for=82-r2-archives-storm}
**Onyx Blade** and **Black Flame** for both halves. Wear the **Dark Clutch Ring**.
::::

::::note{#black-flame-swordsman-note-83-r2-ariandel-boss for=83-r2-ariandel-boss}
**Onyx Blade** and **Black Flame**, as last time.
::::

::::note{#black-flame-swordsman-note-84-r2-dreg-boss for=84-r2-dreg-boss}
Dark only: **Onyx Blade**, Black Flame, Black Fire Orb. Leave the blade's skill alone.
::::

::::note{#black-flame-swordsman-note-84-r2-dreg-trade for=84-r2-dreg-trade}
A burning blade that also casts, but it needs **16 Dexterity** and you have 12. Take it for the collection only.
::::

::::note{#black-flame-swordsman-note-85-r2-ringed-dragon for=85-r2-ringed-dragon}
**Chaos Broadsword** in both hands and **Pestilent Mist** from the Izalith Staff. No dark.
::::

::::note{#black-flame-swordsman-note-85-r2-ringed-spear for=85-r2-ringed-spear}
**Onyx Blade** and **Black Flame**.

:::plan
Black Fire Orb for each guardian.
:::
::::

::::note{#black-flame-swordsman-note-85-r2-ringed-knight for=85-r2-ringed-knight}
**Chaos Broadsword**. Open with **Poison Mist** or **Toxic Mist**.
::::

::::note{#black-flame-swordsman-note-90-r2-kiln-boss for=90-r2-kiln-boss}
**Onyx Blade** and **Black Flame**. Leave fire out.
::::

::::note{#black-flame-swordsman-note-91-r3-start-gundyr for=91-r3-start-gundyr}
**Chaos Broadsword** and fire. Your flames do the Firebombs' work.
::::

::::note{#black-flame-swordsman-note-91-r3-start-vordt for=91-r3-start-vordt}
**Onyx Blade** and **Black Flame**.
::::

::::note{#black-flame-swordsman-note-92-r3-settlement-tree for=92-r3-settlement-tree}
**Chaos Broadsword** and every fire spell.
::::

::::note{#black-flame-swordsman-note-92-r3-settlement-sage for=92-r3-settlement-sage}
**Chaos Broadsword** and Great Combustion.
::::

::::note{#black-flame-swordsman-note-93-r3-cathedral-deacons for=93-r3-cathedral-deacons}
**Chaos Broadsword** and Great Combustion. No dark.
::::

::::note{#black-flame-swordsman-note-93-r3-cathedral-watchers for=93-r3-cathedral-watchers}
**Chaos Broadsword** and fire. No dark.
::::

::::note{#black-flame-swordsman-note-94-r3-lake-wolnir for=94-r3-lake-wolnir}
**Chaos Broadsword**, no dark.

:::plan
Only the bracelets count.
:::
::::

::::note{#black-flame-swordsman-note-94-r3-lake-king for=94-r3-lake-king}
**Onyx Blade** and **Black Flame**. No fire.
::::

::::note{#black-flame-swordsman-note-95-r3-irithyll-pontiff for=95-r3-irithyll-pontiff}
**Chaos Broadsword** and Great Combustion.
::::

::::note{#black-flame-swordsman-note-95-r3-irithyll-aldrich for=95-r3-irithyll-aldrich}
**Chaos Broadsword** and Great Combustion. No dark.
::::

::::note{#black-flame-swordsman-note-96-r3-castle-dancer for=96-r3-castle-dancer}
**Onyx Blade**, **Black Flame** and the **Dark Clutch Ring**.
::::

::::note{#black-flame-swordsman-note-96-r3-castle-oceiros for=96-r3-castle-oceiros}
You have no lightning. Either sword and either flame will do.
::::

::::note{#black-flame-swordsman-note-96-r3-castle-champion for=96-r3-castle-champion}
**Onyx Blade** and **Black Flame**.
::::

::::note{#black-flame-swordsman-note-96-r3-castle-armour for=96-r3-castle-armour}
**Chaos Broadsword** and fire. No dark.
::::

::::note{#black-flame-swordsman-note-97-r3-peak-princes for=97-r3-peak-princes}
**Chaos Broadsword** and fire for both. No dark.
::::

::::note{#black-flame-swordsman-note-97-r3-peak-king for=97-r3-peak-king}
**Onyx Blade** and **Black Flame** from start to end, with the **Dark Clutch Ring**.
::::

::::note{#black-flame-swordsman-note-100-r3-kiln-boss for=100-r3-kiln-boss}
**Onyx Blade** and **Black Flame**. Leave fire out.
::::

:::step{#black-flame-swordsman-fire-sword kind=prep priority=recommended est=6m after=03-high-wall-1-house before=04-high-wall-2 grants="A sword that hits half as hard again" ifSkipped="You fight the first boss with the axe and Fireball. Do it on your next visit to Andre"}
### Put your Fire Gem into the Broadsword
You have the **Broadsword** now. The gem from your burial gift belongs in it.

1. Go to the **Tower on the Wall** bonfire and travel to **Firelink Shrine**.
2. Raise **Dexterity** to **10**. The sword needs 10 Strength and 10 Dexterity.
3. Ask **Andre** to infuse the Broadsword with the **Fire Gem**. It needs no coal.
4. Take the sword to **+1** with two Titanite Shards.
5. Equip it in the right hand. The Pyromancy Flame stays in the left.

You chose another gift? Use the axe and Fireball for now. The [fire demon in the settlement](step:08-settlement-3-demon) gives a **Fire Gem** in Part 8.

Done when: you hold the **Fire Broadsword +1**.
:::

:::step{#black-flame-swordsman-feed-flame kind=prep priority=recommended est=4m after=18-farron-1-shop before=19-farron-2 grants="Every spell you cast gets stronger" ifSkipped="Your spells fall behind the sword until you catch up"}
### Reinforce your Pyromancy Flame
Spells take their power from the flame. It uses the same titanite as a sword, and it carries over to every new spell.

1. Take the **Broadsword** to **+4** first.
2. Give the flame your left-over shards until it is at **+3**. That is 12 shards in all.
3. Short of some? The **Shrine Handmaid** sells them for **800** each. Buy a few, not all twelve.
4. From here on, reinforce the flame whenever the sword can't go further.

Done when: the **Pyromancy Flame** is at **+3**, or your shards are gone.
:::

:::step{#black-flame-swordsman-learn kind=prep priority=recommended est=4m after=31-dungeon-2-tomes before=32-capital grants="Your first strong dark spell" ifSkipped="You buy it with Karla's other spells in Part 50 and fight the bosses until then with fire alone"}
### Learn Black Flame
Karla has your **Grave Warden Pyromancy Tome** now. This is the spell that names the build.

1. Buy [Black Flame](db:spells/spell-black-flame) for **10,000 souls**. It needs 15 Intelligence and 15 Faith, which you have.
2. Rest at the bonfire and choose **Attune Spell**. Set Black Flame, Great Combustion and Fire Orb. With the [Deep Ring](db:rings/ring-deep-ring), Black Serpent fits too.
3. Try it on the first gargoyle: cut twice, then cast from close by.
4. The rest of her shelf can wait. This purchase costs you about one level now, and nothing later.

Done when: **Black Flame** is set.
:::

:::step{#black-flame-swordsman-chaos-sword kind=prep priority=recommended est=5m after=35-wedding-after before=36-aldrich grants="About a tenth more damage now, and more with every level" ifSkipped="The fire sword still works. Do it before you begin the second journey"}
### Turn the fire sword into a chaos sword
Fire damage never grows with your stats. Chaos is fire that grows with Intelligence and Faith.

1. At **Firelink Shrine**, give **Andre** the **Giant's Coal**.
2. Infuse the **Broadsword** with a **Chaos Gem** from the lake. The reinforcement stays as it is.
3. Keep the second gem for the [gem collection](step:49-infusions-gems). You have only one? Use it now. The Archives hold [another](step:43-archives-1-lever1), and this infusion already counts.
4. No Chaos Gem at all? Keep the fire sword and change it after the Archives.

Done when: you hold a **Chaos Broadsword**.
:::

:::step{#black-flame-swordsman-black-blade kind=prep priority=recommended est=6m after=52-ariandel-2-roots before=53-gravetender grants="A dark greatsword for everything that fire can't hurt" ifSkipped="Keep the chaos sword and cast Black Flame. It is enough for the bosses ahead"}
### Reinforce the black blade
You took the **Onyx Blade** from :spoiler[Sir Vilhelm]. It has the dark that your chaos sword lacks.

1. Check your stats: **14 Strength, 12 Dexterity, 15 Intelligence, 15 Faith**.
2. Travel to **Firelink Shrine** and take the blade to **+5** at **Andre**: 15 **Twinkling Titanite** and one **Titanite Slab**.
3. Short of some? The **Shrine Handmaid** sells Twinkling Titanite for **15,000** each. Seven are enough for **+3**. In that case, leave the chaos sword in the first place until you find the rest.
4. Put the Onyx Blade in the first right-hand place and the Chaos Broadsword in the second.
5. Look at your load. It must stay under **70%**. If it doesn't, change to lighter gloves and boots first.

Done when: both swords are in your right-hand places and you still roll fast.
:::
