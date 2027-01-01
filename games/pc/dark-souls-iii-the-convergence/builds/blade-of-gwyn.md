---
id: blade-of-gwyn
title: "Blade of Gwyn"
summary: "A knight of the sun: a lightning sword, bolts for range and your own heals. Very few bosses shrug off lightning, so this is a safe plan for a first run. Your first sword is quick but light, and the middle of the game leans on a slower greatsword. Two bosses do resist lightning, and a second gem answers them. Planned from the game's numbers, not yet played."
sources:
  - { title: "The Convergence wiki: Blade of Gwyn. Stages, levels and weapon changes are ours", url: "https://the-convergence-mod.wikidot.com/blade-of-gwyn" }
  - { title: "YouTube: The Convergence 1.6.3, Priest of Gwyn. The lightning school in play", url: "https://www.youtube.com/watch?v=jl-7bs5afpk" }
online: "Level 43 with the lightning greatsword. Full plan at level 90 with the greataxe"
stages:
  - { id: early, title: "Quick sword", from: "level 16" }
  - { id: sword, title: "Lightning greatsword", from: "goal:blade-of-gwyn-goal-sword" }
  - { id: axe, title: "Axe of the dragonslayer", from: "goal:blade-of-gwyn-goal-axe" }
  - { id: late, title: "Later playthroughs", from: "level 106" }
goals:
  - id: blade-of-gwyn-goal-heal
    kind: item
    target: "[Heal](db:spells/spell-heal) and Faith 20"
    by: "09-shrine-1"
    unlocks: "You top yourself up between fights without a flask"
    steps: []
  - id: blade-of-gwyn-goal-sword
    kind: item
    target: "The **Astora Greatsword** as a **Lightning** weapon, with 16 Strength and 18 Dexterity"
    by: "24-shrine-2"
    unlocks: "About half as much attack again as your first sword"
    steps: []
  - id: blade-of-gwyn-goal-ten
    kind: other
    target: "The Astora Greatsword at **+10**"
    by: "51-shrine-4"
    unlocks: "The achievement for a finished weapon, and the strongest sword of your first trip through the castle"
    steps: []
  - id: blade-of-gwyn-goal-axe
    kind: item
    target: "The **Dragonslayer Greataxe** at **+5** and 27 Strength"
    by: "61-ringed-2"
    unlocks: "Held in both hands, it hits harder than anything else in this plan"
    steps: [blade-of-gwyn-two-edges]
  - id: blade-of-gwyn-goal-finish
    kind: other
    target: "The Dragonslayer Greataxe at **+10**"
    by: "67-statues-2"
    unlocks: "About a quarter more attack than at +5"
    steps: []
gear:
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "**Astora Straight Sword** (10 Strength, 10 Dexterity, 12 Faith), +3 or +4", via: "You start with it", fallback: "None needed" }
      - { stage: sword, item: "**Astora Greatsword** with a **Lightning Gem** (16 Strength, 18 Dexterity), +8 at the third shopping visit and +10 at the fourth", via: "step:18-cathedral-2-astora", fallback: "Astora Straight Sword +4 with Lightning Blade on it" }
      - { stage: axe, item: "**Dragonslayer Greataxe**, always in **both hands**. 27 Strength is enough that way", via: "step:46-archdragon-1-trade", fallback: "Astora Greatsword +10 with a Lightning Gem" }
      - { stage: late, item: "Dragonslayer Greataxe +10", via: "step:67-statues-2-spend", fallback: "Astora Greatsword +10" }
  - slot: "Second right-hand place"
    tiers:
      - { stage: early, item: "Empty", via: "Nothing to do", fallback: "None needed" }
      - { stage: sword, item: "Astora Straight Sword +4, later the **Sunlight Straight Sword**", via: "step:40-shrine-3-altar-sunlight", fallback: "Astora Straight Sword" }
      - { stage: axe, item: "**Astora Greatsword** +10 with a **Divine Gem**: plain damage for what resists lightning", via: "step:blade-of-gwyn-two-edges", fallback: "The same sword with its Lightning Gem" }
      - { stage: late, item: "Astora Greatsword +10 with a Divine Gem", via: "step:blade-of-gwyn-two-edges", fallback: "The same sword with its Lightning Gem" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "**Canvas Talisman**, +1", via: "You start with it", fallback: "None needed" }
      - { stage: sword, item: "**Sunlight Talisman** (25 Faith), +2 or better", via: "step:22-farron-3-sun-talisman", fallback: "Canvas Talisman. It is about a tenth weaker" }
      - { stage: axe, item: "Sunlight Talisman, as high as your Idols and Remains allow", via: "step:65-shrine-5-tool", fallback: "The same at +2" }
      - { stage: late, item: "Sunlight Talisman, or the **Chime of Gwyn's Conquest** for its faster casting skill", via: "step:43-castle-1-cellar", fallback: "Sunlight Talisman" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The Pious set", via: "You wear it", fallback: "None needed" }
      - { stage: axe, item: "Light pieces. The axe weighs 20, so let the equipment menu decide: under 70%", via: "What you own by then", fallback: "Havel's Ring, or no gauntlets" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Morne's Ring](db:rings/ring-mornes-ring) (you start with it), [Ring of Favor](db:rings/ring-ring-of-favor), [Flynn's Ring](db:rings/ring-flynns-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:11-woods-flooded", fallback: "Any ring you own" }
      - { stage: sword, item: "[Static Ring](db:rings/ring-static-ring), Ring of Favor, Chloranthy Ring, and from the capital on [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring). [Shell of Gamosh-Ra](db:rings/ring-shell-of-gamosh-ra) can replace the Ring of Favor", via: "step:22-farron-3-static", fallback: "Morne's Ring" }
      - { stage: axe, item: "[Ring of the Sun's First Born](db:rings/ring-ring-of-the-suns-first-born), Static Ring, Shell of Gamosh-Ra, [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3). [Havel's Ring](db:rings/ring-havels-ring) for the Static Ring if you're too heavy", via: "step:52-moonlight-sun-ring", fallback: "Lightning Clutch Ring" }
      - { stage: late, item: "The same", via: "step:62-midir-chloranthy", fallback: "Chloranthy Ring" }
  - slot: "Covenant badge"
    tiers:
      - { stage: early, item: "Seekers of Sunlight: faster casting, and enemies can drop Sacred Idols", via: "You start with it", fallback: "None needed" }
      - { stage: sword, item: "[Warrior of Sunlight](db:rings/ring-warrior-of-sunlight): 5% more lightning damage, and enemies can drop Sunlight Medals", via: "step:22-farron-3-sunlight", fallback: "Seekers of Sunlight" }
---

::::play{#blade-of-gwyn-play}
- **The idea:** you hit with lightning, you throw lightning, and you heal yourself. Few enemies resist it, so the same plan works nearly everywhere.
- **Start:** choose the class **Blade of Gwyn**, level 16. You begin with the Astora Straight Sword, the Canvas Talisman, [Lightning Arrow](db:spells/spell-lightning-arrow) and [Lightning Touch](db:spells/spell-lightning-touch).
- **Hotbar:** sword in the right hand, talisman in the left. **LB** casts. The up button on the D-pad changes the miracle.
- **In a fight:** open with a bolt, walk in, two hits, step out. Heal by miracle only when nothing can reach you.
- **Both hands:** **Y** holds the weapon in both hands and counts your Strength half as much again. Press **Y** again to cast.
- **Positioning and defence:** no shield. Roll towards the enemy and past its weapon.
- **Flasks:** two blue ones, the rest red. Your blue bar fills by itself, about 5% a second.
- **Two rings for the same element:** whether they add up isn't known. Put the second one on and watch your attack number.
- **What is calculated:** attack values come from the game's files. How the miracles feel on a moving boss is untested.
::::

::::play{#blade-of-gwyn-play-early stage=early}
- **Hotbar:** Lightning Arrow and [Heal](db:spells/spell-heal). Lightning Touch is cheap, but needs you at arm's length.
- **In a fight:** your sword is quick and short. Hit twice, never three times, and stay close.
- **Bosses:** lightning works on all of them here. :spoiler[The Crystal Sage] and :spoiler[the Deacons] are even weak to it.
- **Resin:** you don't need any. Your sword has its element already.
- **Watch out for:** weight. 5 Vitality carries little, so leave heavy armour and shields alone.
::::

::::play{#blade-of-gwyn-play-sword stage=sword}
- **Hotbar:** [Great Lightning Spear](db:spells/spell-great-lightning-spear), Heal, and from 18 Attunement [Lightning Blade](db:spells/spell-lightning-blade). [Lightning Stake](db:spells/spell-lightning-stake) replaces the spear against big bosses.
- **In a fight:** the greatsword is slower but hits far harder. One swing into each opening, two if the enemy reels. Swap to the straight sword for quick enemies with the D-pad's right button.
- **Lightning Blade** adds 80 damage for 60 seconds. Cast it before the fog door.
- **Bosses, lightning:** nearly all. Weak to it are :spoiler[Yhorm], :spoiler[Aldrich], the :spoiler[Dancer], :spoiler[Pontiff Sulyvahn] and the :spoiler[storm drake] on the mountain.
- **Bosses, Divine Gem:** :spoiler[Faraam] in his second part (40% off lightning) and :spoiler[Euclus] (60% off).
- **Changing the gem:** a new gem replaces the old one and the sword keeps its level. A gem costs 2,500 souls, so do it for a boss, not for a room.
- **Watch out for:** Great Lightning Spear costs 350 focus. Two casts, and you wait.
::::

::::play{#blade-of-gwyn-play-axe stage=axe}
- **Hotbar:** [Sunlight Spear](db:spells/spell-sunlight-spear), Heal or [Great Heal](db:spells/spell-great-heal), Lightning Blade.
- **In a fight:** axe in **both hands**, always. With 27 Strength you can't use it properly in one. One swing per opening, and start it early.
- **To cast** you must let go with one hand (**Y**), so throw your spear before the fight and during the boss's long walks.
- **Its skill** (**Y**, then **LT**) gathers lightning and smashes it down. Use it on something that lies on the ground.
- **Bosses, axe:** everything that doesn't resist lightning, above all :spoiler[Darkeater Midir], who takes off nothing of it.
- **Bosses, greatsword with the Divine Gem:** :spoiler[Euclus] and :spoiler[Faraam].
- **Watch out for:** your stamina. Two swings are all you should plan with.
::::

::::play{#blade-of-gwyn-play-late stage=late}
- **Hotbar:** Sunlight Spear, Great Heal, Lightning Blade, and [Sunlight Clash](db:spells/spell-sunlight-clash) in the fourth slot from 47 Faith.
- **In a fight:** the same rhythm. Enemies have more health, so heal by miracle in quiet moments and keep the flasks for emergencies.
- **What grows:** axe and sword gain with every point of Faith. Health comes next.
- **Bosses:** axe for nearly all of them. The notes on each boss step say when something changes.
- **Watch out for:** don't sell the greatsword. The Divine Gem in it is your answer to enemies that resist lightning.
::::

::::bracket{#blade-of-gwyn-b-16-27 stage=early levels="16–27" after=13-yoel-kit}
- **Attributes:** Faith **22**, Vigor **18**, then Endurance **11**.
- **Spells:** Lightning Arrow and Heal.
- **Gear check:** Astora Straight Sword at **+3**, talisman at **+1**, Morne's Ring, Ring of Favor.
- **At 27:** 18 Vigor, 14 Attunement, 11 Endurance, 5 Vitality, 10 Strength, 18 Dexterity, 8 Intelligence, 22 Faith, 10 Luck.
::::

::::bracket{#blade-of-gwyn-b-28-43 stage=early levels="28–43" after=24-shrine-2-level}
- **Attributes:** Strength **16**, Faith **30**, then Vigor **20**.
- **Spells:** Great Lightning Spear and Heal.
- **Gear check:** Astora Greatsword ready for its gem, **Sunlight Talisman**, Static Ring. Load under 70%.
- **At 43:** 20 Vigor, 14 Attunement, 11 Endurance, 5 Vitality, 16 Strength, 18 Dexterity, 8 Intelligence, 30 Faith, 10 Luck.
::::

::::bracket{#blade-of-gwyn-b-44-56 stage=sword levels="44–56" after=40-shrine-3-weapon}
- **Attributes:** Attunement **18**, Vigor **24**, Vitality **8**, then Endurance **13**.
- **Spells:** Great Lightning Spear, Heal, Lightning Blade.
- **Gear check:** Astora Greatsword at **+8**, talisman at **+2** or better, Shell of Gamosh-Ra, Lightning Clutch Ring.
- **At 56:** 24 Vigor, 18 Attunement, 13 Endurance, 8 Vitality, 16 Strength, 18 Dexterity, 8 Intelligence, 30 Faith, 10 Luck.
::::

::::bracket{#blade-of-gwyn-b-57-69 stage=sword levels="57–69" after=46-archdragon-1-trade}
- **Attributes:** Faith **40**, Vigor **26**, then Endurance **14**.
- **Spells:** The same three.
- **Gear check:** All **Titanite Scales** kept for the Dragonslayer Greataxe. Divine Gem in the greatsword for the next boss.
- **At 69:** 26 Vigor, 18 Attunement, 14 Endurance, 8 Vitality, 16 Strength, 18 Dexterity, 8 Intelligence, 40 Faith, 10 Luck.
::::

::::bracket{#blade-of-gwyn-b-70-78 stage=sword levels="70–78" after=51-shrine-4-ten}
- **Attributes:** Vigor **30**, Endurance **17**, then Strength **18**.
- **Spells:** Lightning Stake, Heal, Lightning Blade.
- **Gear check:** Astora Greatsword at **+10**, back on its **Lightning Gem**. **14 Titanite Scales** and one Titanite Slab put aside.
- **At 78:** 30 Vigor, 18 Attunement, 17 Endurance, 8 Vitality, 18 Strength, 18 Dexterity, 8 Intelligence, 40 Faith, 10 Luck.
::::

::::bracket{#blade-of-gwyn-b-79-92 stage=sword levels="79–92" after=65-shrine-5-weapon}
- **Attributes:** Strength **27**, Vitality **12**, then Vigor **31**.
- **Spells:** Sunlight Spear, Heal, Lightning Blade.
- **Gear check:** Dragonslayer Greataxe at **+5** or higher, Astora Greatsword on a **Divine Gem**, Ring of the Sun's First Born. Load under 70%.
- **At 92:** 31 Vigor, 18 Attunement, 17 Endurance, 12 Vitality, 27 Strength, 18 Dexterity, 8 Intelligence, 40 Faith, 10 Luck.
::::

::::bracket{#blade-of-gwyn-b-93-105 stage=axe levels="93–105" after=71-ending-1-souls}
- **Attributes:** Faith **45**, Vigor **36**, then Endurance **20**.
- **Spells:** Sunlight Spear, Great Heal, Lightning Blade.
- **Gear check:** Dragonslayer Greataxe at **+10**, Chloranthy Ring+3.
- **At 105:** 36 Vigor, 18 Attunement, 20 Endurance, 12 Vitality, 27 Strength, 18 Dexterity, 8 Intelligence, 45 Faith, 10 Luck.
::::

::::bracket{#blade-of-gwyn-b-106-115 stage=late levels="106–115" after=86-r2-kiln-boss}
- **Attributes:** Attunement **24**, Faith **47**, then Vigor **38**.
- **Spells:** Sunlight Clash joins in the fourth slot.
- **Gear check:** Life Ring+1 if you die in two hits.
- **At 115:** 38 Vigor, 24 Attunement, 20 Endurance, 12 Vitality, 27 Strength, 18 Dexterity, 8 Intelligence, 47 Faith, 10 Luck.
::::

::::bracket{#blade-of-gwyn-b-116-121 stage=late levels="116–121" after=92-r3-kiln-ready}
- **Attributes:** Faith **50**, Vigor **40**, then Endurance **21**.
- **Spells:** Gwyn's Vengeance can replace Sunlight Clash at 50 Faith.
- **Gear check:** Nothing new. Load under 70%.
- **At 121:** 40 Vigor, 24 Attunement, 21 Endurance, 12 Vitality, 27 Strength, 18 Dexterity, 8 Intelligence, 50 Faith, 10 Luck.
::::

::::loot{#blade-of-gwyn-loot-1 from=00-setup to=05-vordt}
- **Look for:** Twinkling Titanite and Sacred Idols.
- **Equip if found:** nothing beats your sword yet. The quick lightning blade from the [plaza roofs](step:04-high-wall-2-quickblade) is for the collection.
- **Swap when:** never, in this part.
- **Keep:** every **Titanite Scale**. They wait for an axe you get much later.
::::

::::loot{#blade-of-gwyn-loot-2 from=06-settlement-1 to=13-yoel}
- **Look for:** the Holy Tome of Carim. It unlocks your heal.
- **Equip if found:** [Ring of Favor](step:06-settlement-1-blind-room), [Flynn's Ring](step:08-settlement-3-flynn), [Heal](step:09-shrine-1-faith), [Chloranthy Ring](step:11-woods-flooded).
- **Swap when:** you own Heal. It takes Lightning Touch's slot.
- **Keep:** the [Blessed Lightning Tome](step:10-road-tome) for Edyrem.
- **Leave:** the Demon's Spear, unless you like thrusting. It is no stronger than your sword.
::::

::::loot{#blade-of-gwyn-loot-3 from=14-catacombs to=19-deacons}
- **Look for:** the Astora Greatsword in the cathedral.
- **Equip if found:** [Lloyd's Devout](step:17-cathedral-1-devout) badge for faster casting, [Astora Greatsword](step:18-cathedral-2-astora) once you have 16 Strength.
- **Swap when:** the greatsword has its gem. Until then your straight sword is the better lightning weapon.
- **Keep:** ordinary titanite. It all belongs to the greatsword.
- **Leave:** Lloyd's Sword Ring, unless you never get hit. It works only at full health.
::::

::::loot{#blade-of-gwyn-loot-4 from=20-farron-1 to=25-patches}
- **Look for:** the sun items around the Great Bridge.
- **Equip if found:** [Warrior of Sunlight](step:22-farron-3-sunlight) badge, [Sunlight Talisman](step:22-farron-3-sun-talisman), [Great Lightning Spear](step:22-farron-3-sun-spear), [Static Ring](step:22-farron-3-static).
- **Swap when:** you own the Static Ring. It replaces Morne's Ring.
- **Keep:** all **Sunlight Medals**. You need 15 in Part 40.
- **Leave:** light spells. They need Intelligence.
::::

::::loot{#blade-of-gwyn-loot-5 from=26-lake-1 to=32-irithyll-4}
- **Look for:** Large Titanite Shards and Chunks for the greatsword.
- **Equip if found:** [Great Heal](step:32-irithyll-4-heals), if you have 8,000 souls left over.
- **Swap when:** nothing needs to change here.
- **Keep:** Twinkling Titanite for the next straight sword.
- **Leave:** the Silver Knight weapons. They are lightning too, but weaker than your greatsword.
::::

::::loot{#blade-of-gwyn-loot-6 from=33-dungeon-1 to=41-dancer}
- **Look for:** three Sunlight Medals in the prison and the ring on the capital's roof.
- **Equip if found:** [Lightning Clutch Ring](step:35-capital-roof), [Shell of Gamosh-Ra](step:40-shrine-3-shells), [Sunlight Straight Sword](step:40-shrine-3-altar-sunlight).
- **Swap when:** the Sunlight Straight Sword is at +2 or more. Your first sword then goes into the box.
- **Keep:** the one **Titanite Slab** from the maze. It is for the axe.
- **Leave:** the Lightning Clutch Ring in your bag if you die in two hits. You take 10% more damage with it.
::::

::::loot{#blade-of-gwyn-loot-7 from=42-garden to=53-pontiff}
- **Look for:** the soul on the mountain that Ludleth turns into your axe.
- **Equip if found:** [Chime of Gwyn's Conquest](step:43-castle-1-cellar), [Lightning Stake](step:51-shrine-4-single), [Ring of the Sun's First Born](step:52-moonlight-sun-ring).
- **Swap when:** you own the First Born's ring. It replaces the Lightning Clutch Ring: the same bonus without the price.
- **Keep:** the Dragonslayer Greataxe and [Havel's Ring](step:44-castle-2-trade). Both wait in your box until you have 27 Strength.
- **Leave:** the Dragonslayer Swordspear. Getting it depends on a gesture that may not work, and the axe is better.
::::

::::loot{#blade-of-gwyn-loot-8 from=54-ariandel-1 to=65-shrine-5}
- **Look for:** the last Titanite Scales and Slabs.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy), [Sunlight Spear](step:65-shrine-5-edyrem).
- **Swap when:** the axe is at +4 or +5. It goes in the first place and the Astora Greatsword in the second.
- **Keep:** Metallic Titanite for the axe, not for a straight sword.
- **Leave:** the greatsword made from the last soul of this part. Your greatsword with the Divine Gem does its job.
::::

::::loot{#blade-of-gwyn-loot-9 from=66-statues-1 to=71-ending-1}
- **Look for:** Remains for Metallic Titanite.
- **Equip if found:** [Sunlight Arrow](step:68-farm-1-sunlight), from 45 Faith, if you want more range.
- **Swap when:** nothing needs to change here.
- **Keep:** axe and greatsword. Both travel with you.
::::

::::loot{#blade-of-gwyn-loot-10 from=72-r2-start to=86-r2-kiln}
- **Look for:** rings and Sunlight Medals.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring), [Gwyn's Vengeance](step:84-r2-farm-2-sun).
- **Swap when:** you have 24 Attunement. Sunlight Clash takes the new slot.
- **Leave:** the Dragonslayer Paired Greatswords, except for the collection. They are weaker than your axe.
::::

::::loot{#blade-of-gwyn-loot-11 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing. The build is complete.
- **Equip if found:** nothing new.
- **Swap when:** you reach 50 Faith and want to try Gwyn's Vengeance.
- **Keep:** your flasks for the last four bosses.
::::

::::note{#blade-of-gwyn-note-01-cemetery-character for=01-cemetery-character}
- Choose **Blade of Gwyn**. You start with a lightning sword and two lightning miracles.
- Any burial gift works. **Alchemy Reagents** are a good pick.
::::

::::note{#blade-of-gwyn-note-01-cemetery-boss for=01-cemetery-boss}
- Lightning does full damage.

:::plan
- One **Lightning Arrow** from afar, then run to its side and stay there. At middle range it lunges at you, so don't stand back to throw more.
:::
::::

::::note{#blade-of-gwyn-note-02-firelink-schools for=02-firelink-schools}
- Your teachers are **Edyrem** for lightning and **Irina** for healing.
::::

::::note{#blade-of-gwyn-note-02-firelink-spells for=02-firelink-spells}
- **Heal Aid** (500) is worth it today. Real **Heal** comes once Irina has her tome.
::::

::::note{#blade-of-gwyn-note-02-firelink-level for=02-firelink-level}
- **Faith** first, then **Vigor 18**. Leave Strength alone for now.
::::

::::note{#blade-of-gwyn-note-02-firelink-sword-master for=02-firelink-sword-master}
- Possible, but hard at this level. His sword doesn't beat yours.
::::

::::note{#blade-of-gwyn-note-05-vordt-boss for=05-vordt-boss}
- Your sword in both hands. Lightning does full damage.
::::

::::note{#blade-of-gwyn-note-05-vordt-spend for=05-vordt-spend}
- **2 Twinkling Titanite** for +1, 3 for +2. Then levels.
::::

::::note{#blade-of-gwyn-note-07-settlement-2-spend for=07-settlement-2-spend}
- Save **1,000 souls** for Heal.
::::

::::note{#blade-of-gwyn-note-09-shrine-1-tomes for=09-shrine-1-tomes}
- Give Irina the **Holy Tome of Carim** before you spend anything. It unlocks Heal.
::::

::::note{#blade-of-gwyn-note-09-shrine-1-faith for=09-shrine-1-faith}
- **Your step.** Heal (1,000) first. Lightning Touch you own already, and the other three can wait.
::::

::::note{#blade-of-gwyn-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
- Nothing here is for you. Leave it open.
::::

::::note{#blade-of-gwyn-note-09-shrine-1-fire-earth for=09-shrine-1-fire-earth}
- Nothing here is for you. Leave it open.
::::

::::note{#blade-of-gwyn-note-09-shrine-1-tool for=09-shrine-1-tool}
- **3 Sacred Idols** for +1 and stop. A better talisman comes in Part 22.
::::

::::note{#blade-of-gwyn-note-09-shrine-1-weapon for=09-shrine-1-weapon}
- **Twinkling Titanite** goes into the straight sword, up to +3 or +4. Keep **Titanite Scales** and all plain titanite.
::::

::::note{#blade-of-gwyn-note-09-shrine-1-infuse for=09-shrine-1-infuse}
- Your sword has its own element and can't be infused. Skip this.
::::

::::note{#blade-of-gwyn-note-10-road-tome for=10-road-tome}
- **Yours.** Edyrem needs it for **Lightning Stake**, the best attack of your middle game.
::::

::::note{#blade-of-gwyn-note-12-sage-boss for=12-sage-boss}
- **The right boss for you.** Lightning does a fifth more. Throw your bolts when he appears far away.
::::

::::note{#blade-of-gwyn-note-14-catacombs-swordsman for=14-catacombs-swordsman}
- Stay close and use the quick sword. A bolt when he backs away.
::::

::::note{#blade-of-gwyn-note-15-wolnir-boss for=15-wolnir-boss}
- Your sword in both hands. Lightning loses nothing here, plain hits a fifth.
- Throw a bolt only after one of his bursts, while he recovers.
::::

::::note{#blade-of-gwyn-note-16-caimar-boss for=16-caimar-boss}
- Your usual sword. Nothing resists lightning here. Save the bolts: he sidesteps many of them.
::::

::::note{#blade-of-gwyn-note-17-cathedral-1-spend for=17-cathedral-1-spend}
- **Strength 16** is your next goal. You need it for the sword in Part 18.
::::

::::note{#blade-of-gwyn-note-18-cathedral-2-astora for=18-cathedral-2-astora}
- **Your main weapon for half the game.** It wants 16 Strength and 18 Dexterity. It gets its element in Part 24.
::::

::::note{#blade-of-gwyn-note-19-deacons-boss for=19-deacons-boss}
- Lightning does a fifth **more**. Keep your focus for the second part, when the archdeacon himself is the target.
::::

::::note{#blade-of-gwyn-note-21-farron-2-knight for=21-farron-2-knight}
- He takes off 15% of lightning. Nothing to change, just one or two more hits.
::::

::::note{#blade-of-gwyn-note-22-farron-3-sun-talisman for=22-farron-3-sun-talisman}
- **Your new talisman** from 25 Faith. All further Sacred Idols go here.
::::

::::note{#blade-of-gwyn-note-22-farron-3-sun-spear for=22-farron-3-sun-spear}
- **Great Lightning Spear** needs 30 Faith. Put it in Lightning Arrow's place then.
::::

::::note{#blade-of-gwyn-note-22-farron-3-sunlight for=22-farron-3-sunlight}
- **Wear this badge from now on.** 5% more lightning damage, and enemies can drop the Medals you need.
::::

::::note{#blade-of-gwyn-note-22-farron-3-demon for=22-farron-3-demon}
- Keep your lightning sword. He takes off 40% of plain hits, but only 25% of lightning.
::::

::::note{#blade-of-gwyn-note-23-watchers-boss for=23-watchers-boss}
- Lightning works. Stay at the edge while they fight each other, and throw bolts.
::::

::::note{#blade-of-gwyn-note-24-shrine-2-level for=24-shrine-2-level}
- **16 Strength** today, then **30 Faith**.
::::

::::note{#blade-of-gwyn-note-24-shrine-2-weapon for=24-shrine-2-weapon}
- Plain titanite goes into the **Astora Greatsword**, all of it. The straight sword stays where it is.
::::

::::note{#blade-of-gwyn-note-24-shrine-2-infuse for=24-shrine-2-infuse}
- **Your most important purchase here.** Buy **Giant's Coal** (1,000) and a **Lightning Gem** (2,500), and infuse the **Astora Greatsword**.
- It hits about half as hard again as your first sword.
::::

::::note{#blade-of-gwyn-note-24-shrine-2-tool for=24-shrine-2-tool}
- Raise the **Sunlight Talisman** with your Sacred Idols. Short of Idols? Wear the Seekers badge for a while. Enemies can then drop them.
::::

::::note{#blade-of-gwyn-note-24-shrine-2-tomes for=24-shrine-2-tomes}
- The **Blessed Lightning Tome** opens **Lightning Stake** at Edyrem: 7,500 souls and 30 Faith. The gem and the greatsword come first, so you can leave it until Part 51.
::::

::::note{#blade-of-gwyn-note-24-shrine-2-irina for=24-shrine-2-irina}
- Nothing here comes before the gem. Look again in Part 32.
::::

::::note{#blade-of-gwyn-note-26-lake-1-demon for=26-lake-1-demon}
- Lightning greatsword. He takes off a fifth of plain hits and nothing of lightning.
::::

::::note{#blade-of-gwyn-note-28-lake-3-boss for=28-lake-3-boss}
- Lightning greatsword. Lightning does full damage.
::::

::::note{#blade-of-gwyn-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
- **Leave it.** 25,000 souls for slots you can't fill yet.
::::

::::note{#blade-of-gwyn-note-31-irithyll-3-sword for=31-irithyll-3-sword}
- Lightning too, but weaker than what you have. For the collection.
::::

::::note{#blade-of-gwyn-note-32-irithyll-4-heals for=32-irithyll-4-heals}
- **Great Heal** (30 Faith) is the only one you want. Buy it after your weapon, not before.
::::

::::note{#blade-of-gwyn-note-34-dungeon-2-medals for=34-dungeon-2-medals}
- **Three Sunlight Medals** you need for the altar.
::::

::::note{#blade-of-gwyn-note-36-labyrinth-champion for=36-labyrinth-champion}
- Sword only. Strong spells may crash the game in the maze.
::::

::::note{#blade-of-gwyn-note-37-yhorm-boss for=37-yhorm-boss}
- Use the sword from his hall once, as the step says, to bring him down. Then your **lightning greatsword**: he takes a fifth more from lightning.
::::

::::note{#blade-of-gwyn-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
- Lightning and plain hits both lose a fifth. Nothing to change.
::::

::::note{#blade-of-gwyn-note-39-aldrich-boss for=39-aldrich-boss}
- **Lightning does 15% more.** Lightning Blade before the fog, then stay close in front of him. Far away he casts, and behind him his tail hits.
::::

::::note{#blade-of-gwyn-note-40-shrine-3-plan for=40-shrine-3-plan}
- Your order: **greatsword to +8**, Shell of Gamosh-Ra, **Lightning Blade** (8,000 from Edyrem, no tome needed), the sun altar, the talisman.
::::

::::note{#blade-of-gwyn-note-40-shrine-3-weapon for=40-shrine-3-weapon}
- **6 Chunks** for the greatsword. **Keep the Titanite Slab** from the maze for the axe.
::::

::::note{#blade-of-gwyn-note-40-shrine-3-tool for=40-shrine-3-tool}
- The Idols you find reach about **+2**, and that is enough for now. For more, swap the sun badge for the **Seekers of Sunlight** badge for a while.
- Stop at **+4** in any case. The Remains are for the axe later.
::::

::::note{#blade-of-gwyn-note-40-shrine-3-miracles for=40-shrine-3-miracles}
- **Lightning Blade** isn't on this list, but Edyrem sells it. Buy it first. Great Lightning Spear is better than the small one here.
::::

::::note{#blade-of-gwyn-note-40-shrine-3-shells for=40-shrine-3-shells}
- **Shell of Gamosh-Ra** first: 10% more lightning damage and faster stamina.
::::

::::note{#blade-of-gwyn-note-40-shrine-3-altar-sunlight for=40-shrine-3-altar-sunlight}
- **Your altar.** Take the **Sunlight Straight Sword** first. It is your quick second weapon. Sunlight Clash needs 47 Faith, so it can wait.
::::

::::note{#blade-of-gwyn-note-41-dancer-boss for=41-dancer-boss}
- Lightning does a tenth more. One swing, then wait: her strings often go on when you think they are over.
::::

::::note{#blade-of-gwyn-note-42-garden-boss for=42-garden-boss}
- **Lightning loses nothing here.** Plain hits, magic and dark all lose a fifth or more.
::::

::::note{#blade-of-gwyn-note-43-castle-1-cellar for=43-castle-1-cellar}
- The **Chime of Gwyn's Conquest** is as strong as your talisman. Switch only if you like its faster casting skill.
::::

::::note{#blade-of-gwyn-note-44-castle-2-boss for=44-castle-2-boss}
- Lightning loses 15% at first, and more after his big slam. Plain hits suffer the same way, so keep the lightning greatsword.
::::

::::note{#blade-of-gwyn-note-44-castle-2-trade for=44-castle-2-trade}
- **Havel's Ring** carries the heavy axe later. Get it.
::::

::::note{#blade-of-gwyn-note-45-untended-boss for=45-untended-boss}
- Lightning loses about a fifth, plain hits as much or more. Keep the lightning sword.
- Don't throw spears from afar at the second enemy: she runs at you when you do.
::::

::::note{#blade-of-gwyn-note-46-archdragon-1-boss for=46-archdragon-1-boss}
- Lightning loses a fifth, plain hits 40%. Keep the lightning sword, and move on after every swing.
::::

::::note{#blade-of-gwyn-note-46-archdragon-1-trade for=46-archdragon-1-trade}
- **The Dragonslayer Greataxe is your last weapon.** Put it in the box until you have 27 Strength.
- Now prepare the next boss. Buy a **Divine Gem** (2,500) and **Sage's Coal** (1,000), and let Andre change the gem of the **Astora Greatsword**.
::::

::::note{#blade-of-gwyn-note-47-archdragon-2-boss for=47-archdragon-2-boss}
- **Two parts, two weapons.** The straight sword and your spears for the first, the greatsword with the **Divine Gem** for the second.

:::plan
- The beast of the first part takes 15% more from lightning. Aim at its head.
- The rider takes off **40%** of lightning. Swap weapons when the beast falls.
:::
::::

::::note{#blade-of-gwyn-note-47-archdragon-2-trade for=47-archdragon-2-trade}
- Buy a **Lightning Gem** (2,500) and change the greatsword back.
::::

::::note{#blade-of-gwyn-note-49-archives-2-sage for=49-archives-2-sage}
- Lightning, and stay on him. Don't let him cast from afar.
::::

::::note{#blade-of-gwyn-note-50-princes-boss for=50-princes-boss}
- Lightning for the first part. In the second he takes off a fifth of it. Lightning Blade still pays.
::::

::::note{#blade-of-gwyn-note-51-shrine-4-ten for=51-shrine-4-ten}
- The **Astora Greatsword** is the weapon for +10. It is an ordinary sword, so plain titanite does it. Keep **one Titanite Slab** for the axe.
::::

::::note{#blade-of-gwyn-note-51-shrine-4-gems for=51-shrine-4-gems}
- The gem in your own sword doesn't count here. Buy the full set for the Dagger.
::::

::::note{#blade-of-gwyn-note-51-shrine-4-infuse for=51-shrine-4-infuse}
- Use the **Dagger**, never your greatsword.
::::

::::note{#blade-of-gwyn-note-51-shrine-4-single for=51-shrine-4-single}
- **Lightning Stake** first. It hits at arm's length and, by the game's numbers, much harder than the spear.
::::

::::note{#blade-of-gwyn-note-51-shrine-4-shells for=51-shrine-4-shells}
- **Focalor** also adds lightning damage and better flasks. Only one Shell works at a time, so Gamosh-Ra stays your choice.
::::

::::note{#blade-of-gwyn-note-52-moonlight-sun-ring for=52-moonlight-sun-ring}
- **Yours.** 15% more lightning damage without the price of the Clutch Ring.
::::

::::note{#blade-of-gwyn-note-52-moonlight-tome for=52-moonlight-tome}
- The **Lordran Lightning Tome** opens **Sunlight Spear**. Give it to Edyrem at once.
::::

::::note{#blade-of-gwyn-note-52-moonlight-edyrem for=52-moonlight-edyrem}
- **Sunlight Spear** (10,000) needs 40 Faith, which you have. It can wait for your weapon.
::::

::::note{#blade-of-gwyn-note-53-pontiff-boss for=53-pontiff-boss}
- Lightning does a tenth more. Keep half your flasks and some focus: he fills his bar again for the last part.
::::

::::note{#blade-of-gwyn-note-54-ariandel-1-ready for=54-ariandel-1-ready}
- Your levels go into **Strength** from here on, up to **27** for the axe.
::::

::::note{#blade-of-gwyn-note-55-ariandel-2-duelist for=55-ariandel-2-duelist}
- Take the straight sword if the greatsword is too slow for him.
::::

::::note{#blade-of-gwyn-note-56-ariandel-3-boss for=56-ariandel-3-boss}
- Lightning works on the man. The wolf takes off 30% of it, and 20% of plain hits.
- The wolf comes only when the man is almost dead. Cast Lightning Blade when about a quarter of his bar is left.
::::

::::note{#blade-of-gwyn-note-57-friede-boss for=57-friede-boss}
- Lightning does a tenth more in the first part. Don't throw spears from in front later on: she runs at you when you do.

:::plan
- Cast Lightning Blade again in both pauses between the parts.
:::
::::

::::note{#blade-of-gwyn-note-58-dreg-1-lily for=58-dreg-1-lily}
- Lightning loses 15%. Stay close.
::::

::::note{#blade-of-gwyn-note-59-dreg-2-boss for=59-dreg-2-boss}
- **Lightning is the best element here.** It loses nothing, while plain hits lose almost a third.
::::

::::note{#blade-of-gwyn-note-60-ringed-1-champion for=60-ringed-1-champion}
- **27 Strength** is close. Have it before Part 62.
::::

::::note{#blade-of-gwyn-note-62-midir-ready for=62-midir-ready}
- **Your best moment.** This boss resists nearly everything except lightning. Axe in both hands, Lightning Blade, red flasks.
::::

::::note{#blade-of-gwyn-note-62-midir-boss for=62-midir-boss}
- **Dragonslayer Greataxe**, on the head. Lightning loses nothing.

:::plan
- One swing at the head after each breath. Hits there count double.
- Cast Lightning Blade again when he flies up or walks away.
:::
::::

::::note{#blade-of-gwyn-note-63-euclus-boss for=63-euclus-boss}
- **Astora Greatsword with the Divine Gem.** He takes off 60% of lightning and about a third of plain hits. No spears.
- Stay in front of him. He grabs whoever stays at his side or back.
::::

::::note{#blade-of-gwyn-note-64-gael-boss for=64-gael-boss}
- Axe or greatsword: he takes off 35% or more of both. The greatsword is quicker and safer.
::::

::::note{#blade-of-gwyn-note-64-gael-divine-blade for=64-gael-divine-blade}
- Not for you: it needs 35 Intelligence. Forge it for the collection when you can spare 20,000 souls.
::::

::::note{#blade-of-gwyn-note-65-shrine-5-plan for=65-shrine-5-plan}
- Your order: the **axe to +5 and beyond**, **Sunlight Spear**, Ludleth's rings, the talisman. Other schools come last.
::::

::::note{#blade-of-gwyn-note-65-shrine-5-edyrem for=65-shrine-5-edyrem}
- **Sunlight Spear** (10,000) and, if you skipped it, **Lightning Blade** (8,000). The rest is for the collection.
::::

::::note{#blade-of-gwyn-note-65-shrine-5-weapon for=65-shrine-5-weapon}
- The **Dragonslayer Greataxe** doesn't stop at +5. 3 **Metallic Shards**, 3 **Large** ones, 2 **Chunks** and 1 **Metallic Slab** take it to **+10**. Greirat trades them for Remains.
::::

::::note{#blade-of-gwyn-note-65-shrine-5-tool for=65-shrine-5-tool}
- After the axe. Your souls don't reach for both at once.
::::

::::note{#blade-of-gwyn-note-66-statues-1-check for=66-statues-1-check}
- Axe for all of these. Keep the greatsword in the second place.
::::

::::note{#blade-of-gwyn-note-66-statues-1-watchdog-1 for=66-statues-1-watchdog-1}
- The axe is slow. Stay at its side and swing once after the big slam with both paws.
::::

::::note{#blade-of-gwyn-note-67-statues-2-armour for=67-statues-2-armour}
- Axe with Lightning Blade. Lightning loses a fifth, plain hits 40%.
::::

::::note{#blade-of-gwyn-note-67-statues-2-king for=67-statues-2-king}
- **Axe** for the first part, **greatsword with the Divine Gem** for the second.
::::

::::note{#blade-of-gwyn-note-67-statues-2-euclus for=67-statues-2-euclus}
- **Greatsword with the Divine Gem** again.
::::

::::note{#blade-of-gwyn-note-67-statues-2-midir for=67-statues-2-midir}
- Axe on the head.
::::

::::note{#blade-of-gwyn-note-67-statues-2-spend for=67-statues-2-spend}
- **Remains** go to Greirat for Metallic Titanite until the axe is at **+10**. Then the talisman.
::::

::::note{#blade-of-gwyn-note-68-farm-1-sunlight for=68-farm-1-sunlight}
- **Sunlight Arrow** and **Lightning Strike** need 45 Faith. Both are yours to use, so start with this altar.
::::

::::note{#blade-of-gwyn-note-69-kiln-boss for=69-kiln-boss}
- **Axe** with Lightning Blade. Lightning does a tenth more. Press him when he starts to heal himself.
::::

::::note{#blade-of-gwyn-note-70-rekindled-watcher for=70-rekindled-watcher}
- Axe or quick sword. Lightning does slightly more than plain hits.
::::

::::note{#blade-of-gwyn-note-70-rekindled-yhorm for=70-rekindled-yhorm}
- **Axe**, at his feet. He takes a fifth more from lightning.
::::

::::note{#blade-of-gwyn-note-71-ending-1-souls for=71-ending-1-souls}
- Spend the rest on **Faith**.
::::

::::note{#blade-of-gwyn-note-72-r2-start-plan for=72-r2-start-plan}
- Carry on with the axe and the Divine greatsword. You need no new weapon.
::::

::::note{#blade-of-gwyn-note-72-r2-start-guardian for=72-r2-start-guardian}
- Axe. Lightning does full damage.
::::

::::note{#blade-of-gwyn-note-72-r2-start-boss for=72-r2-start-boss}
- Axe. Nothing is resisted.
::::

::::note{#blade-of-gwyn-note-73-r2-settlement-sage for=73-r2-settlement-sage}
- Axe or spears. Lightning does a fifth more.
::::

::::note{#blade-of-gwyn-note-73-r2-settlement-demon for=73-r2-settlement-demon}
- Axe. Lightning loses 25%, plain hits 40%.
::::

::::note{#blade-of-gwyn-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
- Axe. One swing after the end of each string, and away when he winds up slowly.
::::

::::note{#blade-of-gwyn-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
- Axe. It sweeps through the crowd, and lightning does a fifth more.
::::

::::note{#blade-of-gwyn-note-76-r2-graves-boss for=76-r2-graves-boss}
- Axe. Lightning loses a fifth, plain hits about as much.
::::

::::note{#blade-of-gwyn-note-77-r2-farron-boss for=77-r2-farron-boss}
- Axe with Lightning Blade. Throw a Sunlight Spear while they fight each other.
::::

::::note{#blade-of-gwyn-note-77-r2-farron-malphas for=77-r2-farron-malphas}
- Not for you: physical damage only. Trade for the collection.
::::

::::note{#blade-of-gwyn-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
- Axe or greatsword, both lose a fifth.
::::

::::note{#blade-of-gwyn-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
- Axe with Lightning Blade. Lightning does 15% more.
::::

::::note{#blade-of-gwyn-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
- The hall's own sword once, to bring him down. Then the axe: he is weak to lightning.
::::

::::note{#blade-of-gwyn-note-81-r2-castle-dancer for=81-r2-castle-dancer}
- Axe. Lightning does a tenth more.
::::

::::note{#blade-of-gwyn-note-82-r2-archives-princes for=82-r2-archives-princes}
- **Axe** first, **Divine greatsword** for the second part.
::::

::::note{#blade-of-gwyn-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
- Axe. Lightning does a tenth more.
::::

::::note{#blade-of-gwyn-note-84-r2-farm-2-sun for=84-r2-farm-2-sun}
- **Gwyn's Vengeance** needs 50 Faith. You reach that in the third playthrough.
::::

::::note{#blade-of-gwyn-note-85-r2-farm-3-sun for=85-r2-farm-3-sun}
- For the collection. The **Paired Greatswords** are weaker than your axe.
::::

::::note{#blade-of-gwyn-note-86-r2-kiln-boss for=86-r2-kiln-boss}
- Axe with Lightning Blade. Cast again between the two parts.
::::

::::note{#blade-of-gwyn-note-87-r3-start-vordt for=87-r3-start-vordt}
- Axe. Nothing is resisted.
::::

::::note{#blade-of-gwyn-note-87-r3-start-wolnir for=87-r3-start-wolnir}
- Axe, as in the second playthrough. Lightning does full damage.
::::

::::note{#blade-of-gwyn-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
- Axe with Lightning Blade.
::::

::::note{#blade-of-gwyn-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
- Axe. Lightning does 15% more.
::::

::::note{#blade-of-gwyn-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
- The hall's own sword once, then the axe.
::::

::::note{#blade-of-gwyn-note-90-r3-castle-dancer for=90-r3-castle-dancer}
- Axe. Lightning does a tenth more.
::::

::::note{#blade-of-gwyn-note-90-r3-castle-princes for=90-r3-castle-princes}
- Axe first, Divine greatsword for the second part.
::::

::::note{#blade-of-gwyn-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
- Axe. Lightning does a tenth more.
::::

::::note{#blade-of-gwyn-note-92-r3-kiln-boss for=92-r3-kiln-boss}
- The last one. Axe with Lightning Blade, and a heal between the two parts.
::::

:::step{#blade-of-gwyn-two-edges kind=prep priority=required est=5m after=61-ringed-2-dragon before=62-midir-boss grants="Your two weapons for the rest of the game" ifSkipped="You fight the next two bosses with the greatsword alone, and lightning does little to the second of them."}
### Ready the axe and change the sword's gem
1. Travel to **Firelink Shrine**. Level **Strength** to **27**.
2. Buy a **Divine Gem** (2,500) from the **Shrine Handmaid**, and **Sage's Coal** (1,000) if Andre doesn't have it yet.
3. Ask **Andre** to infuse the **Astora Greatsword** with the Divine Gem. It now deals plain damage and still grows with Faith.
4. Let him raise the **Dragonslayer Greataxe** to **+4** with **14 Titanite Scales**, and to **+5** with a **Titanite Slab**.
5. Put the axe in the first right-hand place and the greatsword in the second. Hold the axe in both hands (**Y**).
6. Look at your load. Over 70%? Wear **Havel's Ring** or take off armour.

Does a red cross stay on the axe in both hands? Then keep the greatsword and go on raising Strength.

Short of Scales? Stop at the level you can reach. Even at +0 in both hands the axe hits about as hard as your greatsword at +8 did.

Done when: you can swing the axe in both hands, your load is under 70%, and the greatsword shows the **Divine** infusion.
:::
