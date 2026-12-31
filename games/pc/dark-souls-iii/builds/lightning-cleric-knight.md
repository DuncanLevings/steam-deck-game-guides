---
id: lightning-cleric-knight
title: "Lightning cleric-knight"
summary: "A shield, a mace and heals of your own. The kindest of the faith plans, and lightning is the element fewest bosses resist. It is an ordinary mace fighter until about level 60. Planned from the numbers, not yet played."
sources:
  - { title: "Fextralife: Pure Faith Build SL 120, by MercwithMouth82 (no game version named). Base of the plan; the brackets and stages are ours and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Pure_Faith_Build_SL_120" }
online: "Level 60, when the lightning mace is made in Part 35"
stages:
  - { id: early, title: "Fire mace",       from: "level 7" }
  - { id: mid,   title: "Thrown lightning", from: "level 39" }
  - { id: late,  title: "Lightning mace",  from: "level 61" }
goals:
  - id: lightning-cleric-knight-two-maces
    kind: item
    target: "A **fire** Mace and a **raw** Mace"
    by: "11-road"
    unlocks: "Two answers for bosses, and the weapon that turns to lightning later"
    steps: [lightning-cleric-knight-second-mace]
  - id: lightning-cleric-knight-faith-20
    kind: other
    target: "Faith 20"
    by: "19-farron-2-dragon"
    unlocks: "[Lightning Spear](db:spells/spell-lightning-spear), the first miracle that hurts anything"
    steps: [lightning-cleric-knight-spear]
  - id: lightning-cleric-knight-lightning
    kind: item
    target: "A **lightning** Mace at +6"
    by: "36-aldrich"
    unlocks: "The main weapon for the rest of the game"
    steps: [lightning-cleric-knight-lightning-mace]
  - id: lightning-cleric-knight-faith-45
    kind: other
    target: "Faith 45"
    by: "58-ringed-1"
    unlocks: "[Lightning Storm](db:spells/spell-lightning-storm) and [Soothing Sunlight](db:spells/spell-soothing-sunlight), both already in your bag by then"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Mace** with the burial gift's Fire Gem (12 Strength, 7 Dexterity)", via: "step:02-firelink-smith", fallback: "Chose another gift? The Settlement's demon leaves a Fire Gem in [Part 8](step:08-settlement-3-demon)" }
      - { stage: mid, item: "Fire Mace, +5 and then +6", via: "step:22-catacombs-ashes", fallback: "The same mace one level lower" }
      - { stage: late, item: "**Lightning Mace**, +6 and then +10", via: "step:lightning-cleric-knight-lightning-mace", fallback: "Fire Mace. It stays decent against most bosses" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "A second **Mace** with the Raw Gem, for resins", via: "step:lightning-cleric-knight-second-mace", fallback: "The Fire Mace alone" }
      - { stage: mid, item: "Raw Mace, +3 and then +6", via: "step:18-farron-1-shop", fallback: "The same mace with Gold Pine Resin" }
      - { stage: late, item: "**Fire Mace** +7, then +10, for the bosses that shrug off lightning", via: "You own it", fallback: "The same mace at +7" }
  - slot: Miracle tool
    tiers:
      - { stage: early, item: "**Cleric's Sacred Chime** (14 Faith)", via: "You start with it", fallback: "Talisman from the Shrine Handmaid, 500 souls" }
      - { stage: mid, item: "The same chime at +3", via: "step:18-farron-1-shop", fallback: "The same at +0. Heals still work" }
      - { stage: late, item: "The same chime at +6, later +10. By our numbers no other tool beats it by more than a few per cent here", via: "step:47-peak-2-shop", fallback: "The same at +3" }
  - slot: Shield
    tiers:
      - { stage: early, item: "**Silver Eagle Kite Shield** (11 Strength). It stops all weapon damage", via: "step:03-high-wall-1-house", fallback: "The wooden shield you start with" }
      - { stage: late, item: "Silver Eagle Kite Shield, or none: hold the mace in both hands when you know a boss", via: "step:03-high-wall-1-house", fallback: "The same shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your robes, then the **Brigand Set** (14.9)", via: "step:11-road-brigand", fallback: "Your robes" }
      - { stage: mid, item: "**Sellsword Set** (18.7) with one mace on you, Brigand Set with both", via: "step:12-woods-coal", fallback: "Brigand Set" }
      - { stage: late, item: "**Nameless Knight Set** (21.5), from 13 Vitality and with the Prisoner's Chain on", via: "step:18-farron-1-flame3", fallback: "Sellsword Set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Lloyd's Shield Ring](db:rings/ring-lloyds-shield-ring), then [Life Ring](db:rings/ring-life-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "Chloranthy Ring, Life Ring, [Morne's Ring](db:rings/ring-mornes-ring), then [Ring of the Sun's First Born](db:rings/ring-ring-of-the-suns-first-born)", via: "step:29-pontiff-altar", fallback: "Morne's Ring alone for miracles" }
      - { stage: late, item: "[Ring of Favor](db:rings/ring-ring-of-favor), Chloranthy Ring, [Prisoner's Chain](db:rings/ring-prisoners-chain), [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring). The +1 to +3 versions as you find them", via: "step:46-peak-1-clutch", fallback: "Life Ring in any empty place" }
---

::::play{#lightning-cleric-knight-play}
- **The idea:** block, wait, hit twice, and heal yourself between fights. Lightning comes on top later: thrown first, then in the mace itself.
- **Start:** choose the class **Cleric** and the gift **Fire Gem**. You begin with a mace, a chime, [Heal](db:spells/spell-heal) and [Force](db:spells/spell-force).
- **Skill bar:** mace in the right hand, shield in the left, chime in the second left-hand place.
- **Load:** you carry 40 plus your Vitality. At 7 Vitality keep everything you wear and hold, rings included, under **32.9**. Two maces, shield and chime weigh 15.5 together.
- **Honest warning:** nobody has played this plan. Until about level 38 no miracle of yours hurts an enemy, and until about level 60 you are a plain mace fighter. If you want lightning from the first hour, this isn't it.
- **Buy what you already know:** you start with Heal and Force, but still buy both from :spoiler[Irina], Heal in Part 10 and Force in Part 17. Her story only ends well when her own shelf is empty, and your starting copies don't count.
- **Watch out for:** never buy a dark miracle from :spoiler[Irina] and never give her a dark book. You need nothing from them.
::::

::::play{#lightning-cleric-knight-play-early stage=early}
- **Skill bar:** your 14 Attunement gives two slots. Heal and Force first, then Heal and [Replenishment](db:spells/spell-replenishment). Force only pushes enemies away.
- **In a fight:** shield up while you walk in, lower it to let stamina return. Let the enemy finish, then **RB, RB**, and step back. The mace is short, so stand close.
- **Healing:** a Heal costs 45 focus, and you have about 115. Cast it after a fight, never in one, and keep the orange flask for bosses. One blue drink is enough.
- **Positioning and defence:** one enemy at a time. Block single hits, roll out of strings.
- **Fire Mace first:** :spoiler[Iudex Gundyr, Vordt, the Curse-rotted Greatwood, the Crystal Sage and the Deacons]. The third takes about double from fire. The first is weak to lightning, but you have none yet.
- **Bosses:** two hits after each miss, then out. For the :spoiler[Crystal Sage], run at it at once. For the :spoiler[Deacons], follow the red glow.
- **Watch out for:** resins don't stick to the Fire Mace. Keep them for the raw one.
::::

::::play{#lightning-cleric-knight-play-mid stage=mid}
- **Skill bar:** [Lightning Spear](db:spells/spell-lightning-spear) and [Med Heal](db:spells/spell-med-heal). With the [Deep Ring](db:rings/ring-deep-ring) in place of a health ring, [Lightning Stake](db:spells/spell-lightning-stake) from 35 Faith.
- **In a fight:** open with one spear from far away, then finish with the mace. A spear costs 23 focus, so about five a rest. Two or three blue drinks pay off now.
- **Positioning and defence:** throw only after an attack has missed you. You stand still while you cast.
- **Raw Mace, no resin:** :spoiler[the Stray Demon] on the bridge in Part 19. Blunt hits work best, fire and lightning do little.
- **Raw Mace with Gold Pine Resin:** :spoiler[the Abyss Watchers and the Old Demon King]. The first are weak to lightning, the second barely feels fire.
- **Fire Mace:** :spoiler[Wolnir and Pontiff Sulyvahn]. For the first, hit the bracelets. Lightning loses four tenths on him, so save your focus.
- **Bosses:** :spoiler[Yhorm] falls to the Storm Ruler by his throne, not to your weapons.
- **Watch out for:** Faith eats all your levels from 38 to 49. Your health stands still, so use an Ember for bosses.
::::

::::play{#lightning-cleric-knight-play-late stage=late}
- **Skill bar:** Lightning Mace, Fire Mace in the second place. Lightning Spear, Lightning Stake and Med Heal, from Part 60 [Lightning Arrow](db:spells/spell-lightning-arrow) in place of the spear, and later [Sunlight Spear](db:spells/spell-sunlight-spear).
- **In a fight:** spear on the way in, mace up close, **Lightning Stake** when a big enemy lies open. Heal behind a pillar.
- **Positioning and defence:** shield for the road. For bosses you know, tap **Y** and use both hands. The [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) makes weapon hits hurt you 10% more, so take it off while you learn a boss.
- **Lightning Mace, weak to it:** :spoiler[Oceiros, Champion Gundyr, Lorian, the Nameless King's dragon and Halflight]. Throw spears whenever you can't reach.
- **Lightning Mace, normal damage:** :spoiler[Aldrich, Lothric, Sister Friede, the Demon Prince and the Soul of Cinder]. :spoiler[The Dancer and the first two demons of the Dreg Heap] take about a fifth less.
- **Fire Mace:** :spoiler[the Dragonslayer Armour and the Nameless King on foot]. By our numbers it does half as much again as the lightning one there. No spears. :spoiler[The Gravetender's great wolf] takes the same from both.
- **Bosses that resist everything:** :spoiler[Midir and Gael]. The Lightning Mace is still your best. On the first, hit only the head, and leave spears for the moments he flies off. Expect both to take long.
- :spoiler[The Ancient Wyvern] dies to the falling attack in its step, not to damage.
- **Later playthroughs:** both maces and all spells stay with you, but the coals don't. Never replace an infusion there. The same list holds. The first bosses have about three times the health, so use the Lightning Mace on :spoiler[Iudex Gundyr, Vordt, the Crystal Sage, the Deacons and the Watchers], and the Fire Mace on :spoiler[the Greatwood]. On :spoiler[Wolnir] they are level.
- **Watch out for:** Lightning Blade, Darkmoon Blade and Blessed Weapon don't work on either mace. Own them for the collection and leave them there.
::::

::::bracket{#lightning-cleric-knight-b-07-21 stage=early levels="7–21"}
- **Attributes:** Vigor **18**, Endurance **12**, Intelligence **10**. The sorcerer in Part 12 joins nobody with less.
- **Spells:** Heal.
- **Gear check:** Fire Mace at +1, Silver Eagle Kite Shield, your robes.
::::

::::bracket{#lightning-cleric-knight-b-22-38 stage=early levels="22–38"}
- **Attributes:** Vigor **25**, Endurance **16**, Vitality **9**. Then Faith **20**, before the end of Farron Keep.
- **Spells:** Med Heal once you have paid for it in Part 17.
- **Gear check:** Fire Mace at +4, Raw Mace at +3, [Life Ring](db:rings/ring-life-ring). Sellsword Set with one mace on you, Brigand Set with both.
::::

::::bracket{#lightning-cleric-knight-b-39-49 stage=mid levels="39–49"}
- **Attributes:** Faith **30**, Endurance **17**.
- **Spells:** Lightning Spear and Med Heal. [Great Heal](db:spells/spell-great-heal) works from 25 Faith, but costs 65 focus.
- **Gear check:** both maces at +6, chime at +3, [Ring of the Sun's First Born](db:rings/ring-ring-of-the-suns-first-born), and the **Lightning Gem** from the same altar.
::::

::::bracket{#lightning-cleric-knight-b-50-60 stage=mid levels="50–60"}
- **Attributes:** Faith **35**, Vigor **29**, Endurance **18**, Vitality **10**.
- **Spells:** Lightning Stake at 35 Faith.
- **Gear check:** Fire Mace at +7, Raw Mace at +6 and ready to change, [Ring of Favor](db:rings/ring-ring-of-favor).
::::

::::bracket{#lightning-cleric-knight-b-61-72 stage=late levels="61–72"}
- **Attributes:** Vigor **34**, Faith **40**, Endurance **20**.
- **Gear check:** Lightning Mace first at the smith now: +8, then +10 with Siegward's slab in the castle. Prisoner's Chain.
::::

::::bracket{#lightning-cleric-knight-b-73-87 stage=late levels="73–87"}
- **Attributes:** Vigor **40**, Attunement **18** for a third slot, Endurance **22**, Vitality **13**.
- **Spells:** spear, stake and Med Heal together, without a slot ring.
- **Gear check:** both maces at +10, Nameless Knight Set, [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring).
::::

::::bracket{#lightning-cleric-knight-b-88-107 stage=late levels="88–107"}
- **Attributes:** Faith **45**, then Endurance **28**, Vitality **15**, Vigor **42**, and Faith **50**.
- **Spells:** the teachers take most of your souls around level 88, so levels come slowly for a while.
- **Gear check:** chime at +6. Its twelve large shards cost 48,000 souls if you buy them all, about a level. +10 can wait: twelve chunks cost 156,000. 15 flasks, three of them blue.
::::

::::bracket{#lightning-cleric-knight-b-108-118 stage=late levels="108–118"}
- **Attributes:** Faith **60**, then Vigor **43**.
- **Spells:** [Sunlight Spear](db:spells/spell-sunlight-spear) from Ludleth early in the second playthrough. It costs 48 focus.
- **Gear check:** chime at +10. By our numbers your miracles still gain clearly up to 60 Faith.
::::

::::bracket{#lightning-cleric-knight-b-119-137 stage=late levels="119–137"}
- **Attributes:** Attunement **24** for a fourth slot, Vigor **50**, Endurance **32**, Vitality **17**.
- **Spells:** Lightning Arrow, Lightning Stake, Sunlight Spear and Med Heal.
- **Gear check:** [Life Ring+2](db:rings/ring-life-ring-plus-2) and [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3).
::::

::::bracket{#lightning-cleric-knight-b-138-152 stage=late levels="138–152"}
- **Attributes:** Endurance **40**, then Vitality **24**. After that, nothing is missing.
- **Gear check:** heavier armour, as long as you stay under 70%.
::::

::::loot{#lightning-cleric-knight-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards, all for the Fire Mace.
- **Equip if found:** **Silver Eagle Kite Shield** from the [house on the High Wall](step:03-high-wall-1-house).
- **Swap when:** you have the kite shield. The wooden one goes into the box.
- **Keep:** the **Raw Gem** from the [rooftops](step:03-high-wall-1-roofs) and both Gold Pine Resins.
::::

::::loot{#lightning-cleric-knight-loot-2 from=06-settlement-1 to=10-shrine-1}
- **Look for:** Heal from :spoiler[Irina], though you know it already, 600 souls for a [second Mace](step:lightning-cleric-knight-second-mace), and the shrine's cheap miracles.
- **Equip if found:** [Chloranthy Ring](step:08-settlement-3-chloranthy).
- **Swap when:** nothing yet. The [Saint's Talisman](step:07-settlement-2-tunnel) is for the collection. For lightning your chime is as good or better until about 50 Faith.
- **Keep:** resins and the second Fire Gem.
::::

::::loot{#lightning-cleric-knight-loot-3 from=11-road to=16-deacons}
- **Look for:** armour you can carry.
- **Equip if found:** the [Brigand Set](step:11-road-brigand), then the [Sellsword Set](step:12-woods-coal) at 9 Vitality with only one mace on you. [Lloyd's Shield Ring](db:rings/ring-lloyds-shield-ring) while your health is full, [Deep Ring](db:rings/ring-deep-ring).
- **Swap when:** the new set keeps you under 70%. With both maces on you, that means Brigand until the Prisoner's Chain in Part 40.
- **Keep:** Morne's Ring for the spears later.
::::

::::loot{#lightning-cleric-knight-loot-4 from=17-shrine-tower to=21-before-catacombs}
- **Look for:** shards without limit from Part 18 on: 800 souls each. Twelve take the chime to +3.
- **Equip if found:** [Lightning Spear](step:19-farron-2-dragon), [Life Ring](step:18-farron-1-shop).
- **Swap when:** you have 20 Faith. Lightning Spear takes the slot next to your heal.
- **Keep:** the **Nameless Knight Set** from the [swamp](step:18-farron-1-flame3) for 13 Vitality.
::::

::::loot{#lightning-cleric-knight-loot-5 from=22-catacombs to=29-pontiff}
- **Look for:** Large Titanite Shards. The Fire Mace first, then the raw one, both to +6.
- **Equip if found:** [Ring of the Sun's First Born](step:29-pontiff-altar) in place of Morne's Ring, or beside it.
- **Swap when:** a boss resists fire. The Raw Mace with resin is only for that.
- **Keep:** the **Lightning Gem** at the foot of the same altar. It is the only one until Part 46.
::::

::::loot{#lightning-cleric-knight-loot-6 from=30-dungeon-1 to=36-aldrich}
- **Look for:** the **Giant's Coal** in [Anor Londo](step:34-anor-londo-1-coal).
- **Equip if found:** [Ring of Favor](db:rings/ring-ring-of-favor).
- **Swap when:** Andre has the coal. The raw mace becomes your lightning mace and moves to the first place.
- **Keep:** Siegward's **Titanite Slab** for that mace.
::::

::::loot{#lightning-cleric-knight-loot-7 from=37-dancer to=44-archives-2}
- **Look for:** Titanite Chunks. Lightning Mace first, then the Fire Mace. You need the second one at the [bridge](step:42-castle-2-boss).
- **Equip if found:** [Prisoner's Chain](step:40-untended-trade), Nameless Knight Set.
- **Swap when:** you have 13 Vitality and wear the Prisoner's Chain. Only then is the heavier set under 70% with both maces.
- **Keep:** the **Sunlight Straight Sword** for the collection. By our numbers your mace hits far harder.
::::

::::loot{#lightning-cleric-knight-loot-8 from=45-princes to=50-spells-1}
- **Look for:** nothing in particular. Your weapons are finished.
- **Equip if found:** [Lightning Clutch Ring](step:46-peak-1-clutch) on the peak.
- **Swap when:** you fight :spoiler[the Nameless King] on foot. Fire Mace in hand, clutch ring off.
- **Keep:** the Lightning Gem from the peak as a spare. Your mace already counts for the infusion list.
::::

::::loot{#lightning-cleric-knight-loot-9 from=51-ariandel-1 to=62-gael}
- **Look for:** rings that end in **+3**, and large shards for the chime (4,000 souls each).
- **Equip if found:** [Ring of Favor+3](step:56-dreg-2-favor), [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** you own the +3 version of a ring you wear.
- **Keep:** [Lightning Arrow](step:60-midir-arrow). By our numbers it hits a tenth harder than the plain spear for 19 focus instead of 23, so it takes that slot.
::::

::::loot{#lightning-cleric-knight-loot-10 from=63-farm-knights to=69-before-ng}
- **Look for:** Sunlight Medals beyond the ten you need now. They count for Great Lightning Spear later.
- **Equip if found:** [Sacred Oath](step:63-farm-knights-offer), two slots. Cast it at the fog door of the last fight.
- **Swap when:** you farm: discovery gear on, clutch ring off.
- **Keep:** every infused weapon as it is. The coals are gone after this.
::::

::::loot{#lightning-cleric-knight-loot-11 from=70-r2-start to=82-r2-archives}
- **Look for:** the +1 and +2 rings on the way.
- **Equip if found:** [Sunlight Spear](step:72-r2-settlement-trade), [Life Ring+2](step:81-r2-castle-life).
- **Swap when:** you have a fourth slot. Sunlight Spear goes in it, for the big openings of a boss.
- **Keep:** Lightning Arrow for everything else.
::::

::::loot{#lightning-cleric-knight-loot-12 from=83-r2-ariandel to=100-r3-kiln}
- **Look for:** [Great Lightning Spear](step:86-r2-farm-knights-offer). After it, only collection items.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life).
- **Swap when:** you find the better version of a ring you wear. Great Lightning Spear costs 32 focus for little more than the arrow, so it needn't be set.
- **Keep:** both maces to the end.
::::

:::step{#lightning-cleric-knight-second-mace kind=prep priority=recommended est=4m at="Greirat and Andre" after=10-shrine-1-andre before=10-shrine-1-greirat grants="A weapon that takes resins, and later your lightning mace" ifSkipped="You fight with the Fire Mace alone and need this mace before Part 35"}
### Buy a second Mace and make it raw
1. Buy a **Mace** from **Greirat** for **600 souls**, before he leaves on his errand.
2. Ask **Andre** to infuse it with the **Raw Gem** from the High Wall's rooftops. Raw needs no coal, and it counts for the fifteen infusions.
3. Leave it at +0 for now. All shards go into the Fire Mace first.

Done when: you own a fire Mace and a raw Mace.
:::

:::step{#lightning-cleric-knight-spear kind=prep priority=recommended est=4m at="Any bonfire, then Firelink" after=19-farron-2-dragon before=19-farron-2-gate grants="Your first attack from a distance" ifSkipped="You go on with maces only"}
### Set your first lightning miracle
1. Raise Faith to **20** if it isn't yet.
2. Set [Lightning Spear](db:spells/spell-lightning-spear) beside your heal.
3. Let **Andre** change your flasks: two blue ones.
4. Take your chime to **+3** when you can spare the shards.

Done when: a spear flies when you use the chime.
:::

:::step{#lightning-cleric-knight-lightning-mace kind=prep priority=required est=4m at="Andre" after=35-wedding-check before=35-wedding-news grants="The weapon this plan is named after"}
### Turn the raw Mace to lightning
**Andre** has just received the **Giant's Coal**.

1. Take the raw Mace to **+6** if it isn't yet. Large shards cost 4,000 each at the Handmaid now.
2. Infuse it with the **Lightning Gem** from the altar below the Pontiff's door. This counts for the fifteen infusions, so nothing is wasted.
3. Put it in your first right-hand place, the Fire Mace in the second.

No gem? Pick it up at the [altar](step:29-pontiff-altar). The next certain one is on the peak in Part 46.

Done when: the Mace reads **lightning** and you have it in hand.
:::
