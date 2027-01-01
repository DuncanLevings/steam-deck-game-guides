---
id: druid-summoner
title: "Druid summoner"
summary: "A beast fights in front, you throw nature magic from behind it. The easiest start of all, and the safest way through the open areas. Two weak points: a beast that dies stays gone until you rest, and nobody has written down how well beasts hold out against bosses. So learn to roll early. Many bosses also shrug off magic, so you carry a dark flame as well. Planned from the game's numbers, not yet played."
sources:
  - { title: "YouTube: Druid, patch 1.6.3. The idea of beasts and nature magic; the stat plan and the route are ours", url: "https://www.youtube.com/watch?v=r1MI1pTp94E" }
online: "No plan for this version was found. Beasts are switched off in online play, so play offline. All numbers are calculated from the game's own files"
stages:
  - { id: early, title: "First beasts", from: "level 15" }
  - { id: pack, title: "The pack", from: "goal:druid-summoner-goal-bloom" }
  - { id: nature, title: "Full nature", from: "goal:druid-summoner-goal-signet" }
  - { id: late, title: "Later playthroughs", from: "level 106" }
goals:
  - id: druid-summoner-goal-hound
    kind: item
    target: "[Call Hound](db:spells/spell-call-hound) and the Targeting Crystal"
    by: "09-shrine-1"
    unlocks: "A beast that bites hard, and a way to point it at a target"
    steps: []
  - id: druid-summoner-goal-storm
    kind: item
    target: "[Essence Storm](db:spells/spell-essence-storm)"
    by: "16-caimar"
    unlocks: "The strongest answer to anything that gets past your beast"
    steps: []
  - id: druid-summoner-goal-bloom
    kind: item
    target: "[Essence Bloom](db:weapons/weapon-essence-bloom), your tool for most of the game"
    by: "17-cathedral-1"
    unlocks: "Every nature spell hits a little harder, about a twentieth. Your saved crystals go in at once"
    steps: []
  - id: druid-summoner-goal-wretch
    kind: item
    target: "[Call Wretch](db:spells/spell-call-wretch)"
    by: "24-shrine-2"
    unlocks: "A beast whose hit is nearly three times as hard as the hound's"
    steps: []
  - id: druid-summoner-goal-signet
    kind: item
    target: "[Shell of Anse Syen](db:rings/ring-shell-of-anse-syen) and [Infiltrator's Signet](db:rings/ring-infiltrators-signet)"
    by: "40-shrine-3"
    unlocks: "Focus that comes back faster, and one more spell slot"
    steps: []
  - id: druid-summoner-goal-ten
    kind: other
    target: "Essence Bloom at +10"
    by: "67-statues-2"
    unlocks: "Nearly all the damage this build can have"
    steps: []
gear:
  - slot: "Beast"
    tiers:
      - { stage: early, item: "[Call Hound-Rat](db:spells/spell-call-hound-rat), then [Call Hound](db:spells/spell-call-hound)", via: "You start with the rat. Olek [sells the hound](step:24-shrine-2-olek) from your first visit", fallback: "The rat. It poisons" }
      - { stage: pack, item: "[Call Wretch](db:spells/spell-call-wretch) (17 Intelligence, 17 Faith)", via: "step:40-shrine-3-nature", fallback: "[Call Giant Rat](db:spells/spell-call-giant-rat)" }
      - { stage: nature, item: "[Call Wretch](db:spells/spell-call-wretch), or [Call Ravenous Lizard](db:spells/spell-call-ravenous-lizard) (25 of both). Which one is stronger isn't known: compare them once", via: "step:40-shrine-3-altar-conclave", fallback: "[Call Giant Crab](db:spells/spell-call-giant-crab)" }
      - { stage: late, item: "[Call Outrider Knight](db:spells/spell-call-outrider-knight) (27 of both), if it beats the wretch in your own test", via: "step:68-farm-1-dissenters", fallback: "[Call Elder Ghru](db:spells/spell-call-elder-ghru)" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "[Verdant Bough](db:weapons/weapon-verdant-bough), left at +0", via: "You start with it", fallback: "[Olek](step:02-firelink-bough) sells one for 1,000 souls" }
      - { stage: pack, item: "[Essence Bloom](db:weapons/weapon-essence-bloom), +1 at the cathedral, +2 in the swamp, +4 as crystals come", via: "step:17-cathedral-1-bloom", fallback: "Verdant Bough at the same level" }
      - { stage: nature, item: "[Essence Bloom](db:weapons/weapon-essence-bloom), +6, then +10 after the rematches", via: "step:65-shrine-5-tool", fallback: "The same at +8" }
      - { stage: late, item: "[Essence Bloom](db:weapons/weapon-essence-bloom) +10", via: "step:65-shrine-5-tool", fallback: "The same at +8" }
  - slot: "Second left-hand place"
    tiers:
      - { stage: early, item: "Empty. The Verdant Bough also throws [Fireball](db:spells/spell-fireball), at about 80% of its strength", via: "step:09-shrine-1-fire-earth", fallback: "None needed" }
      - { stage: pack, item: "**Pyromancy Flame** for bosses weak to fire. For the others **Dark Flame**, then [Void Flame](db:weapons/weapon-void-flame), for [Black Flame](db:spells/spell-black-flame). All your Murky Sediment goes in", via: "step:34-dungeon-2-void-flame", fallback: "Dark Flame, 1,000 souls at the Handmaid" }
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "[Jade Dagger](db:weapons/weapon-jade-dagger), then the [Jagged Willow Staff](db:weapons/weapon-jagged-willow-staff) from 12 Dexterity on (12 Intelligence, 12 Faith). It hits like a halberd, with magic", via: "step:10-road-staff", fallback: "Jade Dagger" }
      - { stage: pack, item: "[Jagged Willow Staff](db:weapons/weapon-jagged-willow-staff) +4", via: "step:24-shrine-2-weapon", fallback: "The same at +2" }
      - { stage: nature, item: "[Jagged Willow Staff](db:weapons/weapon-jagged-willow-staff) +5", via: "step:65-shrine-5-weapon", fallback: "The same at +4" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The set you start in, or any pieces that keep you under 70% load", via: "You wear it", fallback: "None needed" }
      - { stage: nature, item: "The heaviest pieces that still keep you under 70%", via: "What you own by then", fallback: "What you wear now" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Young Dragon Ring](db:rings/ring-young-dragon-ring) (you start with it), [Sage Ring](db:rings/ring-sage-ring), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:06-settlement-1-blood-orb", fallback: "Leave the place empty" }
      - { stage: pack, item: "[Crystalline Loop](db:rings/ring-crystalline-loop), then [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring) in the place of the Young Dragon Ring, [Sage Ring](db:rings/ring-sage-ring), [Ring of Favor](db:rings/ring-ring-of-favor)", via: "step:33-dungeon-1-window", fallback: "[Young Dragon Ring](db:rings/ring-young-dragon-ring)" }
      - { stage: nature, item: "[Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Shell of Anse Syen](db:rings/ring-shell-of-anse-syen), [Infiltrator's Signet](db:rings/ring-infiltrators-signet), [Ring of Favor](db:rings/ring-ring-of-favor)", via: "step:40-shrine-3-altar-darkmoon", fallback: "[Crystalline Loop](db:rings/ring-crystalline-loop)" }
      - { stage: late, item: "The same, or [Life Ring+1](db:rings/ring-life-ring-plus-1) for more health", via: "step:72-r2-start-ring", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor)" }
  - slot: "Badge"
    tiers:
      - { stage: early, item: "**Students of the Dragon**. Enemies then sometimes drop Arcane Crystals, which your tool eats", via: "You start with it", fallback: "[Orbeck](step:02-firelink-badges) gives it for free" }
      - { stage: pack, item: "**The Conclave** for bosses, 5% more focus. **Students of the Dragon** while you still need crystals", via: "step:08-settlement-3-cage", fallback: "**Students of the Dragon**" }
---

::::play{#druid-summoner-play}
- **The idea:** call a beast before you meet anyone. Let it draw the enemy, stand off to one side, and cast at the enemy's back.
- **Start:** choose the class **Druid**. You begin at level 15 with the [Jade Dagger](db:weapons/weapon-jade-dagger), the [Verdant Bough](db:weapons/weapon-verdant-bough), the [Young Dragon Ring](db:rings/ring-young-dragon-ring), [Essence Strike](db:spells/spell-essence-strike), [Call Hound-Rat](db:spells/spell-call-hound-rat) and two crystals. As a gift, take the **Alchemy Reagents**.
- **Hotbar:** tool in the left hand, dagger or staff in the right. The up button on the D-pad changes the spell. Put both crystals on the lower D-pad button: you reach them in a fight.
- **Your beasts:** a call costs 200 focus. A beast that **dies** can't be called again until you rest, travel or die. So send it home with the **Green Separation Crystal** when its work is done and you want another kind.
- **Pointing:** the **Targeting Crystal** changes whom your beast attacks. Use it when it runs at the wrong one.
- **Not known:** how many beasts may stand beside you at once, whether your stats or rings make them stronger, and whether they follow you through a fog door. Try all three at a bonfire and at the first boss.
- **In a fight:** beast first, then draining spells, then hard ones. If the enemy turns to you, stop casting and roll.
- **Positioning and defence:** never stand in a line behind your beast. What hits it hits you. Roll **towards** an enemy that gets through, and run past it.
- **Load:** stay under 70%. The Jagged Willow Staff weighs 6, the tools almost nothing.
- **Flasks:** half and half at first. Focus refills by itself in about 20 seconds, so on the road you may not need blue flasks at all. Take three for a boss.
::::

::::play{#druid-summoner-play-early stage=early}
- **Hotbar:** your beast, and Essence Strike. [Water Dart](db:spells/spell-water-dart) fires as long as you hold the button. [Fireball](db:spells/spell-fireball) is for enemies that shrug off magic.
- **In a fight:** the rat poisons. Let it bite, then walk round and throw Essence Strike: it keeps draining the enemy for a short time.
- **Groups:** stop at the door. Send the beast in, and pick off whoever comes out.
- **Bosses, magic:** :spoiler[the Watchdog, Vordt] and :spoiler[the giant in the Catacombs]. The last one takes a fifth more.
- **Bosses, fire:** :spoiler[the Crystal Sage] shrugs off 40% of your magic and :spoiler[Caimar] a quarter. Fireball does more on both.
- **Watch out for:** comfort. The beast does the learning for you. Fight one plain enemy in each area alone, with rolls only, or the bosses will hurt.
::::

::::play{#druid-summoner-play-pack stage=pack}
- **Hotbar:** [Call Wretch](db:spells/spell-call-wretch), [Water Orb](db:spells/spell-water-orb) and [Essence Storm](db:spells/spell-essence-storm) from 18 Attunement on. At 24, [Virulent Strike](db:spells/spell-virulent-strike) or [Life Force](db:spells/spell-life-force) is the fourth.
- **In a fight:** Water Orb costs only 185 focus and hits hard, so it is your main throw. Essence Storm makes crystals burst out of the ground round you: use it when something has reached you, then walk away.
- **Healing:** [Regrowth](db:spells/spell-regrowth) brings back health and stamina for 120 seconds. Cast it before the fog. Life Force heals you **and** your beast, for 600 focus.
- **Bosses, magic:** :spoiler[the Watchers, the Old Demon King, the Dragonslayer Armour] and :spoiler[the Beheaded Knight] take 10 to 20% more.
- **Bosses, dark:** [Black Flame](db:spells/spell-black-flame) and the dark flame for :spoiler[the Dancer and Yhorm], who take 20% more of it.
- **Hard ones:** :spoiler[Aldrich] shrugs off 40% of magic **and** of dark. Use Fireball or [Fire Orb](db:spells/spell-fire-orb) from a Pyromancy Flame there.
- **Watch out for:** bosses that answer a shot. Some dash at whoever casts from afar. Their boss notes say so.
::::

::::play{#druid-summoner-play-nature stage=nature}
- **Hotbar:** beast, Water Orb, Essence Storm, Virulent Strike, and the fifth and sixth slot for Regrowth and Black Flame. [Verdant Rage](db:spells/spell-verdant-rage) makes you and your beast stronger for 60 seconds.
- **In a fight:** beast, Verdant Rage, then throw. Keep the beast between you and the enemy, a little to the side.
- **Second flame:** the D-pad's left button swaps Essence Bloom for the dark flame. Essence Bloom throws dark and fire spells at only about 60%.
- **Bosses, magic:** :spoiler[Friede and the Soul of Cinder] resist nothing of it.
- **Bosses, dark:** :spoiler[Pontiff Sulyvahn and the younger prince]. Magic loses 30 and 40% on them.
- **Hardest fight:** :spoiler[Midir] takes off 40% of magic and 80% of dark. Hit only his **head**, which takes double. Water Orb, and patience. His beams and fire will probably kill a beast quickly.
- **Watch out for:** late bosses with attacks that fill the whole floor. A beast can't roll. Expect to finish those fights alone.
::::

::::play{#druid-summoner-play-late stage=late}
- **Hotbar:** as before. [Essence Shatter](db:spells/spell-essence-shatter) hits harder than anything else you own, and [Life Weaving](db:spells/spell-life-weaving) protects you and your beast for 60 seconds.
- **In a fight:** your beast may fall behind now, since enemies have much more health. Use it to draw eyes, and do the damage yourself.
- **Bosses, magic:** :spoiler[the Watchdog, Vordt, Wolnir, the Watchers, the Beheaded Knight, the elder prince, the Soul of Cinder], and the first fighter in :spoiler[the dark court].
- **Bosses, dark:** :spoiler[the Crystal Sage, the Dancer, Yhorm, the younger prince and Pontiff Sulyvahn].
- **Bosses, fire:** :spoiler[the Deacons and Aldrich].
- **Watch out for:** running. You run past most enemies in these journeys, and a beast that stops to fight stays behind. Call it only for a boss or a champion.
::::

::::bracket{#druid-summoner-b-15-24 stage=early levels="15–24" after=09-shrine-1}
- **Attributes:** Vigor **15** and Attunement **18** for the third slot. Then Intelligence **15** and Faith **15**.
- **Spells:** Call Hound, Essence Strike, Fireball.
- **Gear check:** Young Dragon Ring, Sage Ring, Ring of Favor. Keep your Arcane Crystals: the bough stays at +0.
- **At 24:** 15 Vigor, 18 Attunement, 12 Endurance, 10 Vitality, 8 Strength, 10 Dexterity, 15 Intelligence, 15 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-25-35 stage=early levels="25–35" after=16-caimar}
- **Attributes:** Dexterity **12** for the Jagged Willow Staff. Intelligence **18** and Faith **18** for Essence Storm, then Vigor **18**.
- **Spells:** Call Hound, Water Dart or Fireball, Essence Storm.
- **Gear check:** Jagged Willow Staff at **+2**, Chloranthy Ring, at least 6 Arcane Crystals saved.
- **At 35:** 18 Vigor, 18 Attunement, 12 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 18 Intelligence, 18 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-36-43 stage=pack levels="36–43" after=24-shrine-2}
- **Attributes:** Intelligence **20** and Faith **20** for Virulent Strike, Vigor **20**, Attunement **20** for 1,000 focus.
- **Spells:** Call Wretch, Water Orb, Essence Storm.
- **Gear check:** Essence Bloom at **+2**, staff at **+4**, Crystalline Loop.
- **At 43:** 20 Vigor, 20 Attunement, 12 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 20 Intelligence, 20 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-44-56 stage=pack levels="44–56" after=40-shrine-3}
- **Attributes:** Attunement **24** for the fourth slot, then Faith **24**, Intelligence **23** and Vigor **22**.
- **Spells:** Call Wretch, Water Orb, Essence Storm, Life Force.
- **Gear check:** Essence Bloom at **+4**, Bellowing Dragoncrest Ring, Void Flame.
- **At 56:** 22 Vigor, 24 Attunement, 12 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 23 Intelligence, 24 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-57-65 stage=nature levels="57–65" after=45-untended}
- **Attributes:** Vigor **25**, then Intelligence **26** and Faith **26**. The strongest calls open at 25.
- **Spells:** The same four, and Virulent Strike in the Signet's extra slot.
- **Gear check:** Essence Bloom at **+6** if you have the Remains, Shell of Anse Syen, Infiltrator's Signet.
- **At 65:** 25 Vigor, 24 Attunement, 13 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 26 Intelligence, 26 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-66-78 stage=nature levels="66–78" after=51-shrine-4}
- **Attributes:** Vigor **28**, Intelligence **30**, Faith **30**.
- **Spells:** Life Force makes room for Black Flame or Regrowth, whichever the boss note asks for.
- **Gear check:** Essence Bloom at **+6** or better, Void Flame at **+2** or better.
- **At 78:** 28 Vigor, 26 Attunement, 13 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 30 Intelligence, 30 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-79-92 stage=nature levels="79–92" after=65-shrine-5}
- **Attributes:** Attunement **30** for the fifth slot, Vigor **32**, Intelligence **33** and Faith **33**.
- **Spells:** Beast, Water Orb, Essence Storm, Virulent Strike, Black Flame, Regrowth.
- **Gear check:** Essence Bloom at **+8**, staff at **+5**.
- **At 92:** 32 Vigor, 30 Attunement, 13 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 33 Intelligence, 33 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-93-105 stage=nature levels="93–105" after=71-ending-1}
- **Attributes:** Intelligence **37**, Faith **37**, Endurance **16**, Vigor **34**.
- **Spells:** No change.
- **Gear check:** Essence Bloom at **+10**, paid with the Remains of the rematches.
- **At 105:** 34 Vigor, 30 Attunement, 16 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 37 Intelligence, 37 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-106-115 stage=late levels="106–115" after=86-r2-kiln}
- **Attributes:** Vigor **38**, Endurance **18**, Intelligence **39** and Faith **39**.
- **Spells:** Essence Shatter in the place of Virulent Strike, once you own it.
- **Gear check:** Life Ring+1 if you die with focus left over.
- **At 115:** 38 Vigor, 30 Attunement, 18 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 39 Intelligence, 39 Faith, 10 Luck.
::::

::::bracket{#druid-summoner-b-116-121 stage=late levels="116–121" after=92-r3-kiln}
- **Attributes:** Vigor **42**, which makes about 1,400 health. Then Intelligence **40** and Faith **40**.
- **Spells:** No change.
- **Gear check:** Nothing new. Spare stones go into the dark flame.
- **At 121:** 42 Vigor, 30 Attunement, 18 Endurance, 10 Vitality, 8 Strength, 12 Dexterity, 40 Intelligence, 40 Faith, 10 Luck.
::::

::::loot{#druid-summoner-loot-1 from=00-setup to=05-vordt}
- **Look for:** Arcane Crystals. Save every one.
- **Equip if found:** nothing. You start with the best you can use here.
- **Swap when:** never here.
- **Keep:** Your **Targeting Crystal** and **Green Separation Crystal**.
- **Leave:** Shields. Your left hand holds the tool.
::::

::::loot{#druid-summoner-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** The first nature tome, and the badge of your own order in the pit.
- **Equip if found:** [Sage Ring](step:06-settlement-1-blood-orb), [Ring of Favor](step:06-settlement-1-blind-room), [The Conclave](step:08-settlement-3-cage) badge.
- **Swap when:** you own the hound. It takes the rat's slot.
- **Keep:** **Essence Shards**. They buy two beasts and two spells later.
- **Leave:** Every sword and axe here.
::::

::::loot{#druid-summoner-loot-3 from=10-road to=13-yoel}
- **Look for:** A staff by the crosses, and four Arcane Crystals in the wood.
- **Equip if found:** [Jagged Willow Staff](step:10-road-staff), [Chloranthy Ring](step:11-woods-flooded).
- **Swap when:** you have 12 Dexterity. The staff then replaces the dagger.
- **Keep:** **Twinkling Titanite** for the staff.
- **Leave:** The second Young Dragon Ring. You wear it already.
::::

::::loot{#druid-summoner-loot-4 from=14-catacombs to=16-caimar}
- **Look for:** The soul of the boss in the pit. It is your best trade.
- **Equip if found:** [Essence Storm](step:16-caimar-trade).
- **Swap when:** you own Essence Storm. It takes the third slot.
- **Keep:** Arcane Crystals, still.
- **Leave:** The Nether Ring, until you carry a dark flame.
::::

::::loot{#druid-summoner-loot-5 from=17-cathedral-1 to=19-deacons}
- **Look for:** Your tool and your second tome. Both lie in this cathedral.
- **Equip if found:** [Essence Bloom](step:17-cathedral-1-bloom).
- **Swap when:** you own it. It replaces the bough at once, and your saved crystals go in.
- **Keep:** **Smoldering Stones**. Buy a Pyromancy Flame [before the crowd](step:19-deacons-walk) and feed it.
- **Leave:** The talismans. They belong to miracles.
::::

::::loot{#druid-summoner-loot-6 from=20-farron-1 to=25-patches}
- **Look for:** Three more Arcane Crystals, and a ring for magic.
- **Equip if found:** [Crystalline Loop](step:21-farron-2-loop), [Call Wretch](step:24-shrine-2-tomes), [Water Orb](step:24-shrine-2-tomes).
- **Swap when:** you can call the wretch. The hound retires.
- **Keep:** **Hollow's Remains** and **Soldier's Remains**.
- **Leave:** The [Bramble Horn](db:weapons/weapon-bramble-horn). It is no better than the bloom.
::::

::::loot{#druid-summoner-loot-7 from=26-lake-1 to=32-irithyll-4}
- **Look for:** The last nature tome, among crystals in front of a church.
- **Equip if found:** [Life Force](step:30-irithyll-2-olek), [Verdant Rage](step:30-irithyll-2-olek), [Call Giant Crab](step:30-irithyll-2-olek).
- **Swap when:** you own Life Force. It fills the fourth slot.
- **Keep:** 5 **Proofs of a Concord Kept** for the Signet.
- **Leave:** The [Magic Clutch Ring](db:rings/ring-magic-clutch-ring). You take 10% more damage with it.
::::

::::loot{#druid-summoner-loot-8 from=33-dungeon-1 to=40-shrine-3}
- **Look for:** The dragon ring in the prison, and the dark flame behind its sewer.
- **Equip if found:** [Bellowing Dragoncrest Ring](step:33-dungeon-1-window), [Void Flame](step:34-dungeon-2-void-flame), [Shell of Anse Syen](step:40-shrine-3-shells), [Infiltrator's Signet](step:40-shrine-3-altar-darkmoon), [Call Ravenous Lizard](step:40-shrine-3-altar-conclave).
- **Swap when:** you own the Shell. It replaces the Crystalline Loop.
- **Keep:** The **Crystal Titanite Chunk** from Irithyll.
- **Leave:** The Izalith Staff. It is for two other schools.
::::

::::loot{#druid-summoner-loot-9 from=41-dancer to=47-archdragon-2}
- **Look for:** A third nature tool lies in the toxic pool.
- **Equip if found:** nothing. The [Living Flame](step:42-garden-pool) is about a tenth stronger, but only after as many stones as your bloom has eaten.
- **Swap when:** never here.
- **Keep:** The Living Flame at +0, in the box.
- **Leave:** Swords. Your staff is enough.
::::

::::loot{#druid-summoner-loot-10 from=48-archives-1 to=53-pontiff}
- **Look for:** The **Crystal Titanite Slab** in the library. It is the last stone of your tool.
- **Equip if found:** [Deluge](step:51-shrine-4-single), if you like to heal while you hit.
- **Swap when:** never here.
- **Keep:** The Slab and the Chunk.
- **Leave:** The Scholar Ring. It raises Intelligence alone.
::::

::::loot{#druid-summoner-loot-11 from=54-ariandel-1 to=57-friede}
- **Look for:** **Frozen Tears**. Fifteen buy a knight to call.
- **Equip if found:** nothing new to wear.
- **Swap when:** never here.
- **Keep:** 15 **Frozen Tears**, after the two trades of the route.
- **Leave:** The Frozen Flame. It is as good as your Void Flame, no better.
::::

::::loot{#druid-summoner-loot-12 from=58-dreg-1 to=64-gael}
- **Look for:** Nothing you must have.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy), if you run out of stamina.
- **Swap when:** never here.
- **Keep:** Every kind of **Remains**.
- **Leave:** The boss weapons. They belong to the collection.
::::

::::loot{#druid-summoner-loot-13 from=65-shrine-5 to=71-ending-1}
- **Look for:** Remains. Each rematch leaves one.
- **Equip if found:** [Essence Wisps](step:66-statues-1-caimar-1), [Call Elder Ghru](step:68-farm-1-conclave), [Water Surge](step:68-farm-1-conclave), [Call Outrider Knight](step:68-farm-1-dissenters).
- **Swap when:** the bloom is at +10. Then the build is complete.
- **Keep:** Spare Crystal Titanite for the Living Flame.
- **Leave:** Call Ghru until all else is bought.
::::

::::loot{#druid-summoner-loot-14 from=72-r2-start to=79-r2-aldrich}
- **Look for:** Essence Shards on your way.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring).
- **Swap when:** you die with focus left over. It then takes the place of the Ring of Favor.
- **Keep:** 30 **Essence Shards** for the last two spells.
- **Leave:** All boss weapons, unless a list still misses them.
::::

::::loot{#druid-summoner-loot-15 from=80-r2-dungeon to=86-r2-kiln}
- **Look for:** The crystal tree's last two trades.
- **Equip if found:** [Essence Shatter](step:84-r2-farm-2-tree), [Life Weaving](step:84-r2-farm-2-tree).
- **Swap when:** you own Essence Shatter. It replaces Virulent Strike.
- **Keep:** Your tools as they are.
- **Leave:** The other token farms, unless you play for the lists.
::::

::::loot{#druid-summoner-loot-16 from=87-r3-start to=92-r3-kiln}
- **Look for:** Nothing. You only pass through.
- **Equip if found:** nothing. The build is finished.
- **Swap when:** a boss note says so. Swap the spell, never the plan.
- **Keep:** One flask more than you think you need before the last fight.
- **Leave:** Everything beside the road.
::::

::::note{#druid-summoner-note-01-cemetery-character for=01-cemetery-character}
Choose **Druid** and the **Alchemy Reagents**. You call a beast from the first minute on.
::::

::::note{#druid-summoner-note-01-cemetery-controls for=01-cemetery-controls}
Cast **Call Hound-Rat** once in the quiet. Then use the **Targeting Crystal** and the **Green Separation Crystal**, so you know both before a fight.
::::

::::note{#druid-summoner-note-01-cemetery-boss for=01-cemetery-boss}
Magic does a tenth more here.

:::plan
Call the rat as soon as the fight starts. While he turns to it, throw Essence Strike at his back. Don't stand at middle distance: he lunges from there. When the rat is dead, stay close at his side.
:::
::::

::::note{#druid-summoner-note-02-firelink-level for=02-firelink-level}
Your first levels go into **Vigor** and **Attunement**, two and two. 18 Attunement is the third slot.
::::

::::note{#druid-summoner-note-02-firelink-badges for=02-firelink-badges}
Wear **Students of the Dragon**. Enemies then sometimes drop **Arcane Crystals**, the stone for your tool.
::::

::::note{#druid-summoner-note-02-firelink-spells for=02-firelink-spells}
None of these five is for you. Save 3,000 souls for **Call Hound**, which Olek sells from today on.
::::

::::note{#druid-summoner-note-02-firelink-bough for=02-firelink-bough}
You start with one. A second one is no use to you: tick the step.
::::

::::note{#druid-summoner-note-03-high-wall-1-claymore for=03-high-wall-1-claymore}
The two **Arcane Crystals** here are the most valuable thing on the wall for you. Keep them.
::::

::::note{#druid-summoner-note-04-high-wall-2-red-eyes for=04-high-wall-2-red-eyes}
Too strong for your beast. Leave this one, or throw Essence Strike from behind a corner.
::::

::::note{#druid-summoner-note-05-vordt-boss for=05-vordt-boss}
Nothing of yours is resisted.

:::plan
Beast first. He charges at whoever is in front, so stand at his side. Essence Strike at the back legs. Don't step into the ice he leaves.
:::
::::

::::note{#druid-summoner-note-06-settlement-1-blood-orb for=06-settlement-1-blood-orb}
The **Sage Ring** is for you: every cast gets faster. Wear it from now on.
::::

::::note{#druid-summoner-note-06-settlement-1-gifts for=06-settlement-1-gifts}
A **free level** each time. You begin one level lower than most, so take every gift. Put the first ones into Vigor.
::::

::::note{#druid-summoner-note-06-settlement-1-big-house for=06-settlement-1-big-house}
The tome here is **Olek's**. It opens Regrowth and two more beasts.
::::

::::note{#druid-summoner-note-06-settlement-1-estus-ring for=06-settlement-1-estus-ring}
Two **Essence Shards**. Keep every one from now on.
::::

::::note{#druid-summoner-note-07-settlement-2-giant for=07-settlement-2-giant}
Keep this ring: **Regrowth** should last twice as long with it. Verdant Rage doesn't.
::::

::::note{#druid-summoner-note-08-settlement-3-cage for=08-settlement-3-cage}
**Your own order's badge.** 5% more focus. Wear it for bosses, and Students of the Dragon on the road.
::::

::::note{#druid-summoner-note-09-shrine-1-tomes for=09-shrine-1-tomes}
**Olek first.** His shelf then shows Regrowth, Carapace, the centipede and the rock lizard.
::::

::::note{#druid-summoner-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
Nothing here fits you. Leave all seven for later.
::::

::::note{#druid-summoner-note-09-shrine-1-fire-earth for=09-shrine-1-fire-earth}
Buy **Fireball** first: your bough throws it at about 80%, and the next two bosses shrug off magic. Then **Water Dart**. Leave the rest.
::::

::::note{#druid-summoner-note-09-shrine-1-faith for=09-shrine-1-faith}
**Heal** works from 15 Faith on, but it needs a talisman or chime in your hand. **Regrowth** is better for you.
::::

::::note{#druid-summoner-note-09-shrine-1-ring for=09-shrine-1-ring}
Worth it for you soon: another slot means a beast, a throw and a heal. Buy Call Hound first, though.
::::

::::note{#druid-summoner-note-09-shrine-1-tool for=09-shrine-1-tool}
**Don't.** Your bough is replaced in the cathedral. Save every Arcane Crystal, and the new tool goes to +1 the moment you hold it.
::::

::::note{#druid-summoner-note-09-shrine-1-weapon for=09-shrine-1-weapon}
Leave the dagger at +0. The next area has your real weapon. All **Twinkling Titanite** waits for it.
::::

::::note{#druid-summoner-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Skip this. Neither dagger nor staff can be infused.
::::

::::note{#druid-summoner-note-09-shrine-1-level for=09-shrine-1-level}
Buy **Call Hound** (3,000) from Olek before you level. It bites for 200 before defence, and it needs no tome.
::::

::::note{#druid-summoner-note-10-road-staff for=10-road-staff}
**Your weapon.** The Jagged Willow Staff swings like a halberd and deals magic. It needs 12 Dexterity: raise it by two. Twinkling Titanite goes into it.
::::

::::note{#druid-summoner-note-11-woods-dragon for=11-woods-dragon}
You wear this ring already. The two **Arcane Crystals** a few steps away matter more.
::::

::::note{#druid-summoner-note-11-woods-tricky for=11-woods-tricky}
Two more **Arcane Crystals**. Don't spend them yet.
::::

::::note{#druid-summoner-note-12-sage-ready for=12-sage-ready}
He shrugs off 40% of your magic. Set **Fireball** in the place of Essence Strike.
::::

::::note{#druid-summoner-note-12-sage-boss for=12-sage-boss}
Fire does a tenth more here.

:::plan
Call the beast and let it run at him. Throw Fireball from beside a pillar. In the second half use the Targeting Crystal on the one that glows purple: the others are copies.
:::
::::

::::note{#druid-summoner-note-13-yoel-kit for=13-yoel-kit}
Your kit: hound, Fireball, Water Dart. Staff at **+2** or **+3**. Spend spare souls on **Regrowth** (5,000).
::::

::::note{#druid-summoner-note-14-catacombs-swordsman for=14-catacombs-swordsman}
The beast in front, you at the far end of the hallway. His cuts make you bleed, so don't let him through.
::::

::::note{#druid-summoner-note-15-wolnir-boss for=15-wolnir-boss}
**A good fight for you:** magic does 20% more.

:::plan
He fights on foot with a great axe. Keep the beast in front of him and throw from the side. A black serpent runs in a straight line: step out of it. He can't be poisoned, so the hound beats the rat.
:::
::::

::::note{#druid-summoner-note-15-wolnir-spend for=15-wolnir-spend}
Intelligence **18** and Faith **18**, for the spell you get next.
::::

::::note{#druid-summoner-note-16-caimar-damage for=16-caimar-damage}
He shrugs off a quarter of magic. **Fireball** from the bough does a little more than Water Dart. The staff loses a quarter too.
::::

::::note{#druid-summoner-note-16-caimar-boss for=16-caimar-boss}
The hardest fight so far for this build: magic doesn't suit, and he sidesteps many shots.

:::plan
Cast while the beast holds him or while he **circles**, never straight at him from afar. At 60% he stomps and shrugs off most damage: wait and heal. Regrowth before you go in.
:::
::::

::::note{#druid-summoner-note-16-caimar-trade for=16-caimar-trade}
**Trade differently here.** Take [Essence Storm](db:spells/spell-essence-storm) for the same soul and 5,000 souls. It needs 18 Intelligence and 18 Faith. Arstor's Spear moves to [the rematch in Part 66](step:66-statues-1-caimar-2), so leave this step open until then.
::::

::::note{#druid-summoner-note-17-cathedral-1-bloom for=17-cathedral-1-bloom}
**Your tool.** Ask Andre for **+1** with three saved crystals. Its skill gives back health slowly for 60 seconds.
::::

::::note{#druid-summoner-note-18-cathedral-2-tome for=18-cathedral-2-tome}
The tome for the **wretch**, the giant rat, Water Orb and Virulent Strike. The best one you find.
::::

::::note{#druid-summoner-note-18-cathedral-2-evangelist for=18-cathedral-2-evangelist}
Beast in front, you up on the stairs. She is big and slow.
::::

::::note{#druid-summoner-note-19-deacons-walk for=19-deacons-walk}
Magic is weak here, fire strong. Buy a **Pyromancy Flame** from the Handmaid (1,000) and give it your **Smoldering Stones**. You have no other use for them. It throws **Fireball** at full strength.
::::

::::note{#druid-summoner-note-19-deacons-boss for=19-deacons-boss}
Magic loses a tenth, fire does 20% more. **Fireball** from the Pyromancy Flame.

:::plan
Your beast will bite anyone. Point it with the crystal at the one with the red glow, and again when the glow jumps. Essence Storm in the middle of the crowd.
:::
::::

::::note{#druid-summoner-note-20-farron-1-elder for=20-farron-1-elder}
Let it swing at the beast. Stay out of the poison cloud and throw.
::::

::::note{#druid-summoner-note-20-farron-1-hut for=20-farron-1-hut}
An **Arcane Crystal** and five **Essence Shards** lie on this part. All yours.
::::

::::note{#druid-summoner-note-21-farron-2-loop for=21-farron-2-loop}
**10% more magic.** It takes the place of the Chloranthy Ring.
::::

::::note{#druid-summoner-note-21-farron-2-knight for=21-farron-2-knight}
He takes off 15% of your magic, and none of your fire. Nothing staggers him.

:::plan
Let the beast take the first chain. Throw after it. His free hand grabs and takes half your health, so never stand near him with empty stamina.
:::
::::

::::note{#druid-summoner-note-21-farron-2-crescent for=21-farron-2-crescent}
Two more **Arcane Crystals**. With them the bloom goes to **+2**.
::::

::::note{#druid-summoner-note-22-farron-3-demon for=22-farron-3-demon}
Magic loses a quarter, fire 70%. Water Dart and Essence Storm.

:::plan
Stand behind the legs or far along the bridge, never in the middle. Cast Regrowth before you walk out, not after.
:::
::::

::::note{#druid-summoner-note-23-watchers-boss for=23-watchers-boss}
**Magic does 20% more.**

:::plan
Leave the crowd to your beast and the red-eyed one. Throw at the main one. When he burns in the second part, keep a pillar between you, and Essence Storm when he lands beside you.
:::
::::

::::note{#druid-summoner-note-24-shrine-2-tomes for=24-shrine-2-tomes}
**Olek first** with the Verdant Tome. **Call Wretch** (4,000) and **Water Orb** (5,000) then stand on his shelf today, long before they turn up on a list.
::::

::::note{#druid-summoner-note-24-shrine-2-level for=24-shrine-2-level}
Intelligence **20** and Faith **20**, then Vigor **20**.
::::

::::note{#druid-summoner-note-24-shrine-2-weapon for=24-shrine-2-weapon}
The **Jagged Willow Staff** to **+4**. Its next level takes a Slab: stop there.
::::

::::note{#druid-summoner-note-24-shrine-2-tool for=24-shrine-2-tool}
Every Arcane Crystal into **Essence Bloom**. **+4** takes 24 in all.
::::

::::note{#druid-summoner-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Tick it. None of your weapons can be infused.
::::

::::note{#druid-summoner-note-24-shrine-2-einar for=24-shrine-2-einar}
**Black Flame** (4,000) is your dark blow. Buy a **Dark Flame** from the Handmaid for 1,000. From now on all Murky Sediment goes into it. Leave the other four.
::::

::::note{#druid-summoner-note-24-shrine-2-olek for=24-shrine-2-olek}
You own three of these four by now. The giant rat is for the list: the wretch hits harder, as far as the numbers show.
::::

::::note{#druid-summoner-note-24-shrine-2-olek-weapons for=24-shrine-2-olek-weapons}
You start with the Jade Dagger. The cudgel is for the list: your staff is stronger.
::::

::::note{#druid-summoner-note-26-lake-1-demon for=26-lake-1-demon}
Magic loses a fifth, dark nothing. **Black Flame**, and Water Orb from afar. Its swings are pure fire.

:::plan
The beast won't last long here. Cast from behind the legs and run from the slow high wind-up.
:::
::::

::::note{#druid-summoner-note-27-lake-2-tsorig for=27-lake-2-tsorig}
He is slow. Beast in front, Water Orb at his back.
::::

::::note{#druid-summoner-note-28-lake-3-boss for=28-lake-3-boss}
**Magic does 20% more.** Water Orb and Virulent Strike.

:::plan
The beast will hardly survive the first big blast, so expect to finish alone. When he slams three times in a row, leave and wait for the fourth burst. Nearly dead, he makes one last explosion. Run, then finish him.
:::
::::

::::note{#druid-summoner-note-30-irithyll-2-nature-tome for=30-irithyll-2-nature-tome}
**The last tome of your school.** Take the three Essence Shards too.
::::

::::note{#druid-summoner-note-30-irithyll-2-clutch-ring for=30-irithyll-2-clutch-ring}
15% more magic, but you take 10% more damage. Wear it only when your beast does its work well.
::::

::::note{#druid-summoner-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
Three more slots for 25,000 souls. Nobody uses them better than you, but Olek's spells come first. Come back after the third Lord.
::::

::::note{#druid-summoner-note-30-irithyll-2-olek for=30-irithyll-2-olek}
Your order is different: **Life Force** first, **Verdant Rage** at 25 Intelligence and Faith. The crab can wait until 22. Waterspout last.
::::

::::note{#druid-summoner-note-31-irithyll-3-pontiff-knight for=31-irithyll-3-pontiff-knight}
Fire is his weak side, so bring the Pyromancy Flame and Fireball. Let the beast take his long chains.
::::

::::note{#druid-summoner-note-31-irithyll-3-nave for=31-irithyll-3-nave}
The **Crystal Titanite Chunk** is for your tool. Keep it.
::::

::::note{#druid-summoner-note-32-irithyll-4-moonlight for=32-irithyll-4-moonlight}
The sword is for the list. Keep **5 Proofs** back for the Infiltrator's Signet, and don't pay with Arcane Crystals: your tool needs them.
::::

::::note{#druid-summoner-note-33-dungeon-1-window for=33-dungeon-1-window}
**15% more magic.** It replaces the Young Dragon Ring.
::::

::::note{#druid-summoner-note-34-dungeon-2-void-flame for=34-dungeon-2-void-flame}
It replaces the **Dark Flame**. All Murky Sediment goes in from here.
::::

::::note{#druid-summoner-note-36-labyrinth-maze for=36-labyrinth-maze}
The **Titanite Slab** can take your staff to +5. Only do it if you use the staff a lot. A beast and the bloom do more.
::::

::::note{#druid-summoner-note-36-labyrinth-champion for=36-labyrinth-champion}
The step warns of strong spells in here. Send the beast and use the staff. Keep Essence Storm out of your slots for this one.
::::

::::note{#druid-summoner-note-37-yhorm-boss for=37-yhorm-boss}
Magic goes through in full, dark does 20% more. Water Orb, and **Black Flame** when he kneels. The sword from his hall brings him down once, when he has lost about a quarter of his health.

:::plan
Your beast draws his swings away. Hit the hand that rests on the floor. When he falls, cast at the head and leave: fire bursts there.
:::
::::

::::note{#druid-summoner-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
Nothing of yours is resisted but dark. Water Orb at the head.

:::plan
Run beside the breath to the head. This beast can't be frozen, so spend nothing on frost.
:::
::::

::::note{#druid-summoner-note-39-aldrich-ready for=39-aldrich-ready}
**He shrugs off 40% of magic and of dark.** Put the Pyromancy Flame in your left hand, with Fireball and, if you own it, Cornyx's [Fire Orb](db:spells/spell-fire-orb) (3,000).
::::

::::note{#druid-summoner-note-39-aldrich-boss for=39-aldrich-boss}
Fire does a tenth more.

:::plan
From far away he casts at you, so stay within a few steps in front of his upper body while the beast bites his side. When he sinks, keep running. The burst comes where you stand.
:::
::::

::::note{#druid-summoner-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: Olek's spells, Shell of Anse Syen, Infiltrator's Signet, Essence Bloom **+4** and up, Call Ravenous Lizard. Then the rest of the list.
::::

::::note{#druid-summoner-note-40-shrine-3-nature for=40-shrine-3-nature}
Wretch, Water Orb and Regrowth you should own. Now **Virulent Strike** (5,000). The two Call spells and Carapace are for the list.
::::

::::note{#druid-summoner-note-40-shrine-3-shells for=40-shrine-3-shells}
**Shell of Anse Syen** first: 10% more magic, and your focus refills faster.
::::

::::note{#druid-summoner-note-40-shrine-3-weapon for=40-shrine-3-weapon}
The staff can stay at +4. Your souls belong in the bloom.
::::

::::note{#druid-summoner-note-40-shrine-3-tool for=40-shrine-3-tool}
**Olek** trades **Crystal Titanite**. Aim for **+6**.
::::

::::note{#druid-summoner-note-40-shrine-3-altar-conclave for=40-shrine-3-altar-conclave}
A crystal lizard to call, 25 Intelligence and Faith. Buy it, then test it against the wretch on the same enemy.
::::

::::note{#druid-summoner-note-40-shrine-3-altar-darkmoon for=40-shrine-3-altar-darkmoon}
**Buy the ring first.** A slot, faster focus and 5% more magic: made for you.
::::

::::note{#druid-summoner-note-41-dancer-boss for=41-dancer-boss}
She loses 30% of your magic and takes 20% **more** dark. **Black Flame** with the dark flame in your left hand.

:::plan
The beast turns her round. Cast only while she hits it, and step back: most of her strings have one more blow at the end.
:::
::::

::::note{#druid-summoner-note-42-garden-pool for=42-garden-pool}
The **Living Flame** is about a tenth stronger than your bloom, but it would eat all stones again. Put it in the box.
::::

::::note{#druid-summoner-note-42-garden-boss for=42-garden-boss}
Magic loses a fifth, dark 40%. Water Orb.

:::plan
He fights like a man with a halberd. Beast in front, you at his side. At about half health, run out before the dark blast.
:::
::::

::::note{#druid-summoner-note-43-castle-1-straight for=43-castle-1-straight}
The sword here is for the list. Your staff is stronger.
::::

::::note{#druid-summoner-note-44-castle-2-champion for=44-castle-2-champion}
Let your beast take the leaps and throw from the side. Stay out of its reach: it fills the frost bar in a few hits.
::::

::::note{#druid-summoner-note-44-castle-2-boss for=44-castle-2-boss}
**Magic does a tenth more**, and dark 15%.

:::plan
Beast in front. Once he has lost a third of his health he answers every drink, so heal with Regrowth instead.
:::
::::

::::note{#druid-summoner-note-45-untended-boss for=45-untended-boss}
Magic does a tenth more on the first and loses almost nothing on the second. **No dark at all.**

:::plan
The first is a slow giant: cast from behind its legs. The second wakes right after. She dashes at you when you shoot from the front, so throw only while she hits your beast. Keep a call ready: a beast that lived through the first bar is worth a lot.
:::
::::

::::note{#druid-summoner-note-46-archdragon-1-boss for=46-archdragon-1-boss}
Magic does 15% more. Water Orb and Virulent Strike.

:::plan
Keep moving after every cast. Lightning strikes beside him, and your beast stands right there.
:::
::::

::::note{#druid-summoner-note-47-archdragon-2-boss for=47-archdragon-2-boss}
Magic goes through in full on both.

:::plan
For the winged one, throw at the head only. At about 60% the king calls a storm: step well away and keep moving. Don't count on a beast here.
:::
::::

::::note{#druid-summoner-note-48-archives-1-rapier for=48-archives-1-rapier}
**Yours:** the chest here holds a **Crystal Titanite Slab**, the last stone of Essence Bloom. It spares you one Champion's Remains.
::::

::::note{#druid-summoner-note-50-princes-ready for=50-princes-ready}
Set Water Orb for the elder and **Black Flame** for the younger.
::::

::::note{#druid-summoner-note-50-princes-boss for=50-princes-boss}
Magic in full on the elder, 40% less on the younger.

:::plan
The beast gives you time against the jumps. When the younger rides on the elder's back, he holds still: Black Flame.
:::
::::

::::note{#druid-summoner-note-51-shrine-4-ten for=51-shrine-4-ten}
The bloom can go there on its own path, but that is far away. For the achievement now, a cheap normal weapon is quicker.
::::

::::note{#druid-summoner-note-51-shrine-4-infuse for=51-shrine-4-infuse}
Use the bought Dagger, as the step says. Your weapons can't be infused.
::::

::::note{#druid-summoner-note-51-shrine-4-shells for=51-shrine-4-shells}
None of these is better for you than the Shell you wear.
::::

::::note{#druid-summoner-note-51-shrine-4-single for=51-shrine-4-single}
Only **Deluge** is for you: a rain that drains enemies and heals you. 20 Intelligence and Faith.
::::

::::note{#druid-summoner-note-53-pontiff-ready for=53-pontiff-ready}
Magic loses almost a third, dark nothing, and fire does a tenth more. Put **Black Flame** and Black Fire Orb in your slots.
::::

::::note{#druid-summoner-note-53-pontiff-boss for=53-pontiff-boss}
He is quick, and a beast won't hold him for long.

:::plan
Use the first part to let the beast draw him. When he heals to full, keep away from the blast. Only then does he take a spear. Keep half your flasks for that.
:::
::::

::::note{#druid-summoner-note-54-ariandel-1-white-mist for=54-ariandel-1-white-mist}
Not for you. Buy it for the list later, and keep the **Frozen Tears** together.
::::

::::note{#druid-summoner-note-55-ariandel-2-duelist for=55-ariandel-2-duelist}
He drinks and heals when he has room. A beast leaves him none.
::::

::::note{#druid-summoner-note-56-ariandel-3-boss for=56-ariandel-3-boss}
The human one loses a tenth of your magic, the wolf 30%. Water Orb.

:::plan
The wolf only comes when the first bar is almost empty. Go slowly to a quarter, then throw everything. After that, let your beast and the wolf fight it out while you cast.
:::
::::

::::note{#druid-summoner-note-57-friede-ready for=57-friede-ready}
Regrowth, Water Orb, Essence Storm, beast. Magic is good in all three parts.
::::

::::note{#druid-summoner-note-57-friede-boss for=57-friede-boss}
Magic in full from start to end.

:::plan
Don't shoot from afar in front of her: she dashes at you. Throw while she hits the beast. In the second part, stand behind the big one. Save a third of your flasks for the last.
:::
::::

::::note{#druid-summoner-note-59-dreg-2-ready for=59-dreg-2-ready}
**No fire.** Black Flame, Black Fire Orb and Water Orb: dark and magic both lose about a fifth.
::::

::::note{#druid-summoner-note-59-dreg-2-boss for=59-dreg-2-boss}
Two enemies at once are made for a summoner.

:::plan
Point the beast at one demon and cast at the other. In the second part it flies, so throw Water Orb when it lands.
:::
::::

::::note{#druid-summoner-note-62-midir-ready for=62-midir-ready}
**Magic loses 40%, dark 80%.** Leave the dark flame at home. Bring blue flasks, Regrowth and your best tool.
::::

::::note{#druid-summoner-note-62-midir-boss for=62-midir-boss}
The worst fight of this build. A beast makes him turn and charge about, which is bad: **go in without one**.

:::plan
Stay in front of him and throw Water Orb at the **head**, which takes double. One cast after each bite. When he breathes straight ahead, two.
:::
::::

::::note{#druid-summoner-note-63-euclus-boss for=63-euclus-boss}
Everything loses about a third here.

:::plan
Stay in **front** of him, a little to one side. At his side or back he grabs. Let the beast be the one that stands behind him. While he changes at about 60%, heal.
:::
::::

::::note{#druid-summoner-note-64-gael-boss for=64-gael-boss}
Magic loses a third. Nobody can help you here, and whether a beast can come isn't known.

:::plan
Throw after his long leaps, when his sword is in the ground. Never cast into a string. Regrowth in every pause.
:::
::::

::::note{#druid-summoner-note-65-shrine-5-plan for=65-shrine-5-plan}
First the stones for the bloom, then **Call Ghru** if you like beasts. The other schools come last.
::::

::::note{#druid-summoner-note-65-shrine-5-einar for=65-shrine-5-einar}
**Call Ghru** (8,000) is the only one here for you. Test it against the wretch before you swap.
::::

::::note{#druid-summoner-note-65-shrine-5-tool for=65-shrine-5-tool}
**Olek** trades Crystal Titanite. You hold a **Chunk** and a **Slab** already, so you need fewer Remains than any other build.
::::

::::note{#druid-summoner-note-65-shrine-5-weapon for=65-shrine-5-weapon}
Your staff takes one Titanite Slab for +5 and can rest there. Your Remains belong in the bloom.
::::

::::note{#druid-summoner-note-65-shrine-5-tokens for=65-shrine-5-tokens}
Count **Essence Shards** and **Frozen Tears** first. They buy your last beasts and spells.
::::

::::note{#druid-summoner-note-66-statues-1-vordt for=66-statues-1-vordt}
Any spell of yours.
::::

::::note{#druid-summoner-note-66-statues-1-darkwraith for=66-statues-1-darkwraith}
Virulent Strike. He takes off 15%.
::::

::::note{#druid-summoner-note-66-statues-1-caimar-1 for=66-statues-1-caimar-1}
Dark does 15% more. Black Flame, now that you have it. Its reward, **Essence Wisps**, seeks enemies and drains them.
::::

::::note{#druid-summoner-note-66-statues-1-caimar-2 for=66-statues-1-caimar-2}
You own **Essence Storm** already, if you followed the note in Part 16. Trade this soul for [Arstor's Spear](db:weapons/weapon-arstors-spear) instead, and tick both steps.
::::

::::note{#druid-summoner-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
Magic, 20% more.
::::

::::note{#druid-summoner-note-66-statues-1-wolnir for=66-statues-1-wolnir}
Magic, 20% more.
::::

::::note{#druid-summoner-note-66-statues-1-demon-king for=66-statues-1-demon-king}
Magic, 20% more.
::::

::::note{#druid-summoner-note-67-statues-2-armour for=67-statues-2-armour}
Magic, 15% more.
::::

::::note{#druid-summoner-note-67-statues-2-king for=67-statues-2-king}
Water Orb.
::::

::::note{#druid-summoner-note-67-statues-2-headless for=67-statues-2-headless}
Magic or dark.
::::

::::note{#druid-summoner-note-67-statues-2-yhorm-1 for=67-statues-2-yhorm-1}
Black Flame.
::::

::::note{#druid-summoner-note-67-statues-2-princes for=67-statues-2-princes}
Water Orb for the elder, Black Flame for the younger.
::::

::::note{#druid-summoner-note-67-statues-2-pontiff for=67-statues-2-pontiff}
Black Flame. No magic.
::::

::::note{#druid-summoner-note-67-statues-2-euclus for=67-statues-2-euclus}
Any spell. Stay in front of him.
::::

::::note{#druid-summoner-note-67-statues-2-midir for=67-statues-2-midir}
Water Orb at the head, no beast.
::::

::::note{#druid-summoner-note-67-statues-2-spend for=67-statues-2-spend}
**Essence Bloom to +10.** Nothing else needs your Remains.
::::

::::note{#druid-summoner-note-68-farm-1-conclave for=68-farm-1-conclave}
Both are yours: 25 Intelligence and Faith. Test the **Elder Ghru** against your beast.
::::

::::note{#druid-summoner-note-68-farm-1-dissenters for=68-farm-1-dissenters}
**Call Outrider Knight** needs 27 Intelligence and Faith. Buy it before Avalanche.
::::

::::note{#druid-summoner-note-69-kiln-supplies for=69-kiln-supplies}
Three or four blue flasks. Regrowth in a slot, and the Lingering Dragoncrest Ring to make it last.
::::

::::note{#druid-summoner-note-69-kiln-boss for=69-kiln-boss}
Magic goes through in full, dark does 15% more.

:::plan
The beast takes its eyes off you at the start, so open with Essence Storm close up. When it uses the staff, run to it: it out-throws you. Keep half your flasks for the second bar.
:::
::::

::::note{#druid-summoner-note-70-rekindled-watcher for=70-rekindled-watcher}
Magic should do a little more, as at the first time.
::::

::::note{#druid-summoner-note-70-rekindled-yhorm for=70-rekindled-yhorm}
He should be weak to dark. **Black Flame**.

:::plan
Far away he never rests, so stay at his feet, caster or not. At 40% run far out from the fire storm.
:::
::::

::::note{#druid-summoner-note-71-ending-1-souls for=71-ending-1-souls}
Endurance **16** is enough. Then Intelligence and Faith to 37.
::::

::::note{#druid-summoner-note-72-r2-start-guardian for=72-r2-start-guardian}
Magic, a tenth more. Your beast may hold him for a while.
::::

::::note{#druid-summoner-note-72-r2-start-ring for=72-r2-start-ring}
**Life Ring+1** is good for you. It replaces the Ring of Favor if you die often.
::::

::::note{#druid-summoner-note-72-r2-start-boss for=72-r2-start-boss}
Any spell of yours, from the side.
::::

::::note{#druid-summoner-note-73-r2-settlement-sage for=73-r2-settlement-sage}
Black Flame as he appears. Magic loses 40%.
::::

::::note{#druid-summoner-note-73-r2-settlement-demon for=73-r2-settlement-demon}
Magic or dark. Keep the fire spells for later.
::::

::::note{#druid-summoner-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
Magic, 20% more. Step out of the serpent's line.
::::

::::note{#druid-summoner-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
Essence Storm in the crowd, then Fireball at the red one.
::::

::::note{#druid-summoner-note-76-r2-graves-boss for=76-r2-graves-boss}
Magic on both. No dark.

:::plan
Cast from behind the legs of the first. Against the second throw only while she hits your beast.
:::
::::

::::note{#druid-summoner-note-77-r2-farron-darkwraith for=77-r2-farron-darkwraith}
Virulent Strike and Essence Storm.
::::

::::note{#druid-summoner-note-77-r2-farron-boss for=77-r2-farron-boss}
Magic, 20% more.
::::

::::note{#druid-summoner-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
Water Orb at the head.
::::

::::note{#druid-summoner-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
Fire, from close up. Magic and dark lose 40%.
::::

::::note{#druid-summoner-note-80-r2-dungeon-pack for=80-r2-dungeon-pack}
Put **Black Flame** in a slot. The giant-killing sword is for the one fall.
::::

::::note{#druid-summoner-note-80-r2-dungeon-champion for=80-r2-dungeon-champion}
No strong spells here. Beast and staff.
::::

::::note{#druid-summoner-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
Black Flame at the resting hand, then at the head.
::::

::::note{#druid-summoner-note-81-r2-castle-dancer for=81-r2-castle-dancer}
Black Flame: 20% more dark.
::::

::::note{#druid-summoner-note-82-r2-archives-knight for=82-r2-archives-knight}
Magic or dark. Both do more.
::::

::::note{#druid-summoner-note-82-r2-archives-princes for=82-r2-archives-princes}
Water Orb for the elder, Black Flame for the younger.
::::

::::note{#druid-summoner-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
Black Flame. Keep half your flasks for the part with the spear.
::::

::::note{#druid-summoner-note-84-r2-farm-2-tree for=84-r2-farm-2-tree}
**Both are for you**, and they are the last two spells of your school. 27 Intelligence and Faith. Essence Shatter first.
::::

::::note{#druid-summoner-note-86-r2-kiln-boss for=86-r2-kiln-boss}
Magic or Black Flame. Life Weaving before you go in.
::::

::::note{#druid-summoner-note-86-r2-kiln-next for=86-r2-kiln-next}
Spend your souls on **Vigor**. Your spells come with you.
::::

::::note{#druid-summoner-note-87-r3-start-guardian for=87-r3-start-guardian}
Magic. Same plan.
::::

::::note{#druid-summoner-note-87-r3-start-vordt for=87-r3-start-vordt}
Any spell of yours.
::::

::::note{#druid-summoner-note-87-r3-start-wolnir for=87-r3-start-wolnir}
Magic, 20% more.
::::

::::note{#druid-summoner-note-88-r3-lords-1-knight for=88-r3-lords-1-knight}
Virulent Strike.
::::

::::note{#druid-summoner-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
Magic, 20% more.
::::

::::note{#druid-summoner-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
Fire, from close up.
::::

::::note{#druid-summoner-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
Black Flame at the hand and the head.
::::

::::note{#druid-summoner-note-90-r3-castle-dancer for=90-r3-castle-dancer}
Black Flame.
::::

::::note{#druid-summoner-note-90-r3-castle-knight for=90-r3-castle-knight}
Magic or dark.
::::

::::note{#druid-summoner-note-90-r3-castle-princes for=90-r3-castle-princes}
Water Orb for the elder, Black Flame for the younger.
::::

::::note{#druid-summoner-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
Black Flame, as before.
::::

::::note{#druid-summoner-note-92-r3-kiln-trades for=92-r3-kiln-trades}
Put the last souls into **Vigor** until it is 42.
::::

::::note{#druid-summoner-note-92-r3-kiln-boss for=92-r3-kiln-boss}
Everything you have. Life Weaving, beast, Essence Shatter.
::::
