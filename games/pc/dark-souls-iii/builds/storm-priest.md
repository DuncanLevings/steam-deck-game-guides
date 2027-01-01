---
id: storm-priest
title: "Storm priest"
summary: "Throws lightning, strikes with it and calls it from the sky. The first bolt comes only at about level 38, so the opening third is a fire mace and one close-range fire spell. Strong from level 43. Planned from the numbers, not yet played."
sources:
  - { title: "Fextralife: Pure Faith Build SL 120, by MercwithMouth82 (no game version named). Source of the 60 Faith target only; the plan and brackets are ours and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Pure_Faith_Build_SL_120" }
  - { title: "Fextralife: Paladin of the Light, a PvE build with Lightning Stake as its main attack (no game version named)", url: "https://darksouls3.wiki.fextralife.com/Paladin+of+the+Light" }
online: "Level 43 with Lightning Stake from Smouldering Lake, full strength at level 97 with 60 Faith"
stages:
  - { id: early, title: "Mace and fire",   from: "level 7" }
  - { id: mid,   title: "First lightning", from: "level 39" }
  - { id: late,  title: "The storm",       from: "level 73" }
goals:
  - id: storm-priest-combustion
    kind: item
    target: "[Great Combustion](db:spells/spell-great-combustion) set (10 Intelligence, 10 Faith)"
    by: "09-greatwood"
    unlocks: "The only attack spell you have for the next ten parts"
    steps: [storm-priest-flame]
  - id: storm-priest-spear
    kind: item
    target: "[Lightning Spear](db:spells/spell-lightning-spear) set (20 Faith)"
    by: "20-watchers-boss"
    unlocks: "Your first lightning, just before a boss that is weak to it"
    steps: [storm-priest-first-bolt]
  - id: storm-priest-stake
    kind: item
    target: "[Lightning Stake](db:spells/spell-lightning-stake) set (35 Faith)"
    by: "26-lake-2-boss"
    unlocks: "Your hardest hit for most of the first playthrough"
    steps: [storm-priest-stake-set]
  - id: storm-priest-faith-60
    kind: other
    target: "Faith 60"
    by: "59-ringed-2"
    unlocks: "Nearly all the power your chime can give"
gear:
  - slot: Miracle tool
    tiers:
      - { stage: early, item: "**Cleric's Sacred Chime**. It waits, at +0", via: "You start with it", fallback: "Talisman from the Shrine Handmaid, 500 souls" }
      - { stage: mid, item: "**Cleric's Sacred Chime**, +3 in Farron Keep and +6 by Irithyll", via: "step:18-farron-1-shop", fallback: "The same at +3" }
      - { stage: late, item: "**Cleric's Sacred Chime** at +10", via: "step:47-peak-2-shop", fallback: "The same at +6. Another tool adds a few per cent at most" }
  - slot: Weapon
    tiers:
      - { stage: early, item: "**Mace** with the burial gift's Fire Gem, +4", via: "step:02-firelink-smith", fallback: "Chose another gift? The Settlement's demon leaves a Fire Gem in [Part 8](step:08-settlement-3-demon)" }
      - { stage: mid, item: "Fire Mace, +6", via: "step:22-catacombs-ashes", fallback: "The same at +5" }
      - { stage: late, item: "Fire Mace, +10. It answers the bosses that shrug off lightning", via: "step:41-castle-1-feeder", fallback: "The same at +7" }
  - slot: Second tool
    tiers:
      - { stage: early, item: "**Pyromancy Flame** with Great Combustion", via: "step:07-settlement-2-pyromancies", fallback: "The mace alone" }
      - { stage: mid, item: "The flame stays at +0 and goes into the box after Farron Keep", via: "You own it", fallback: "Nothing" }
  - slot: Shield
    tiers:
      - { stage: early, item: "**Silver Eagle Kite Shield** (11 Strength). It stops all weapon damage", via: "step:03-high-wall-1-house", fallback: "The wooden shield you start with" }
      - { stage: late, item: "The same shield, for the road only", via: "You own it", fallback: "None" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your robes, then the **Brigand Set** (14.9)", via: "step:11-road-brigand", fallback: "Your robes" }
      - { stage: mid, item: "**Sellsword Set** (18.7). With mace, chime, shield and four rings it comes to about 32, just under your limit", via: "step:12-woods-coal", fallback: "Brigand Set" }
      - { stage: late, item: "**Nameless Knight Set** (21.5), only while the shield stays in the box. Sellsword Set with it", via: "step:18-farron-1-flame3", fallback: "Sellsword Set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Lloyd's Shield Ring](db:rings/ring-lloyds-shield-ring), [Life Ring](db:rings/ring-life-ring)", via: "step:14-cathedral-1-shop", fallback: "Any ring you find" }
      - { stage: mid, item: "[Morne's Ring](db:rings/ring-mornes-ring), [Sage Ring](db:rings/ring-sage-ring), [Deep Ring](db:rings/ring-deep-ring), Life Ring. Then [Ring of the Sun's First Born](db:rings/ring-ring-of-the-suns-first-born) for the Deep Ring", via: "step:11-road-tome", fallback: "[Saint's Ring](db:rings/ring-saints-ring) for one more slot" }
      - { stage: late, item: "Ring of the Sun's First Born, Morne's Ring, Sage Ring, [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring)", via: "step:46-peak-1-clutch", fallback: "Life Ring in place of the clutch ring while you learn a boss" }
---

::::play{#storm-priest-play}
- **The idea:** stay out of reach, let the attack miss, throw a bolt. When something reaches you, one heavy stake of lightning at arm's length.
- **Start:** choose the class **Cleric** and the gift **Fire Gem**. You begin with a mace, a chime, [Heal](db:spells/spell-heal) and [Force](db:spells/spell-force). None of them is lightning.
- **Honest warning:** there is **no lightning before Part 19**, about level 38. That is eighteen parts and six bosses with a mace. Nobody has played this plan. What a cast does is worked out from the game's numbers, not measured.
- **Is it for you?** If you want a priest who also fights well by hand, the **Lightning cleric-knight** in the Build tab wastes less time. Take this one for the thrown lightning.
- **Skill bar:** mace in the right hand. In the left: shield, chime and, early on, the Pyromancy Flame.
- **Load:** 7 Vitality for nearly the whole game. Keep everything you wear and hold, rings included, under **32.9**.
- **Focus is your ammunition:** 14 Attunement gives about 115, 26 about 210, 35 about 280. Past 35 you mostly buy slots.
- **Buy what you already know:** you start with Heal and Force, but still buy both from :spoiler[Irina], Heal in Part 10 and Force in Part 17. Her story only ends well when her own shelf is empty, and your starting copies don't count.
- **Watch out for:** never buy a dark miracle from :spoiler[Irina] and never give her a dark book.
::::

::::play{#storm-priest-play-early stage=early}
- **Skill bar:** Heal and, from Part 7, [Great Combustion](db:spells/spell-great-combustion). It is a burst of fire right in front of your hand for 17 focus, six casts from a full bar.
- **In a fight:** shield up, wait for the miss, then one Great Combustion or **RB, RB** with the mace. Then step back. Never both.
- **Positioning and defence:** one enemy at a time. You have little stamina, so roll once and block once, then rest.
- **Flasks:** one blue drink until Part 7, then two of six.
- **Fire Mace and Great Combustion:** :spoiler[the Curse-rotted Greatwood] takes about double. :spoiler[Vordt, the Crystal Sage and the Deacons] take fire normally or nearly so.
- **Little from fire:** :spoiler[the Stray Demon] on the bridge in Part 19 barely feels fire or lightning. Its answer is the mace's blunt hit, two at a time on one leg, and patience.
- **Bosses:** use an Ember and the helper the step names. :spoiler[Iudex Gundyr] has to fall to the mace alone, so learn his swings and keep your three drinks.
- **Watch out for:** putting levels into Faith too soon. It does nothing for the mace. The plan waits until level 28 for that reason.
::::

::::play{#storm-priest-play-mid stage=mid}
- **Skill bar:** [Lightning Spear](db:spells/spell-lightning-spear), then [Lightning Stake](db:spells/spell-lightning-stake), then a heal. From Part 32 [Wrath of the Gods](db:spells/spell-wrath-of-the-gods), two slots, against crowds.
- **In a fight:** spear from far away as it walks up. When its swing misses, step in and use the **stake**. For weak enemies the mace is enough and saves focus.
- **Casts:** a spear costs 23, a stake 34. At level 43 that is five spears or three stakes, at level 60 nine or six. By our numbers a stake that lands well does over half as much again as a thrown spear. Take half your flasks blue.
- **Positioning and defence:** cast only after an attack. The Sage Ring makes it quicker. A pillar gives you time to drink.
- **Spears and stakes, weak to them:** :spoiler[the Abyss Watchers, Oceiros and Champion Gundyr].
- **Normal damage:** :spoiler[the Old Demon King, Pontiff Sulyvahn and Aldrich]. A little less on :spoiler[the Dancer].
- **Fire Mace:** :spoiler[Wolnir]. Lightning loses four tenths on him. Hit the bracelets by hand.
- **Bosses:** one helper is worth more to you than to others, because he holds the boss while you cast. :spoiler[Yhorm] falls to the Storm Ruler by his throne: hold it, don't cast.
- **Watch out for:** your health stands still from level 28 to 49. One mistake costs half the bar.
::::

::::play{#storm-priest-play-late stage=late}
- **Skill bar:** Lightning Stake, Lightning Spear, [Lightning Storm](db:spells/spell-lightning-storm) (two slots, 45 Faith) and a heal. From Part 60 [Lightning Arrow](db:spells/spell-lightning-arrow) instead of the spear: by our numbers it hits about a tenth harder, and it costs 19 focus instead of 23. In the second playthrough [Sunlight Spear](db:spells/spell-sunlight-spear) for the big openings.
- **In a fight:** arrow or spear from far, stake up close, **storm** when a big enemy lies open or several stand round you. The storm holds you in place, so never start it early.
- **Your second kind of damage:** [Wrath of the Gods](db:spells/spell-wrath-of-the-gods) and [Divine Pillars of Light](db:spells/spell-divine-pillars-of-light) are **not** lightning. Their damage is physical, so bosses that shrug off lightning still feel them. Wrath bursts all round you for 40 focus. The pillars cost next to nothing, but fall where they like.
- **Positioning and defence:** the Lightning Clutch Ring makes weapon hits hurt you 10% more. Off while you learn a boss, on when you know it.
- **Lightning, weak to it:** :spoiler[Lorian, the Nameless King's dragon and Halflight]. Throw at the dragon's head as it comes down.
- **Lightning, normal damage:** :spoiler[Lothric, Sister Friede, the Gravetender and his wolf, the Demon Prince and the Soul of Cinder]. :spoiler[The first two demons of the Dreg Heap] take a fifth less.
- **Fire Mace and Wrath of the Gods:** :spoiler[the Dragonslayer Armour and the Nameless King on foot]. They shrug off seven to eight tenths of your lightning. Hit once or twice by hand after each miss, and use Wrath when they stand over you with time to spare. Call a helper for the first. The second allows none, so these are your two hardest fights.
- **Bosses that resist everything:** :spoiler[Midir and Gael]. For both, one Wrath of the Gods does more than a stake by our numbers, if you can stand close long enough. On the first, throw only at the head otherwise. On the second, throw after his leaps. Split the flasks evenly and expect many tries.
- :spoiler[The Ancient Wyvern] dies to the falling attack in its step, not to damage.
- **Later playthroughs:** you start with everything, so the slow first third is gone. The first bosses have about three times the health: throw at :spoiler[Iudex Gundyr, the Crystal Sage, the Deacons and the Watchers], and use the mace and lightning in turns on :spoiler[Vordt]. The mace alone for :spoiler[the Greatwood and Wolnir]. The rest stays as above. The coals are gone, so never replace the mace's infusion.
- **Watch out for:** Lightning Blade, Darkmoon Blade and Blessed Weapon don't work on a fire weapon. Own them and leave them.
::::

::::bracket{#storm-priest-b-07-21 stage=early levels="7–21" after=05-vordt}
- **Attributes:** Intelligence **10** for Great Combustion and for the sorcerer in Part 12. Vigor **17**, Endurance **11**, Faith **18**.
- **Spells:** Heal.
- **Gear check:** Fire Mace at +1, Silver Eagle Kite Shield.
::::

::::bracket{#storm-priest-b-22-38 stage=early levels="22–38" after=19-farron-2}
- **Attributes:** Vigor **21** and Faith **20** by level 27. Then only Faith, to **30**, and Vigor **22**.
- **Spells:** Great Combustion and Heal. Lightning Spear at the very end.
- **Gear check:** Fire Mace at +4, chime at +3, [Sage Ring](db:rings/ring-sage-ring), [Morne's Ring](db:rings/ring-mornes-ring), Sellsword Set.
::::

::::bracket{#storm-priest-b-39-49 stage=mid levels="39–49" after=29-pontiff}
- **Attributes:** Faith **35** at level 43, just in time for the stake. Then Attunement **20**.
- **Spells:** Lightning Spear, Lightning Stake and a heal. The [Deep Ring](db:rings/ring-deep-ring) gives one more slot.
- **Gear check:** chime and mace both at +6.
::::

::::bracket{#storm-priest-b-50-60 stage=mid levels="50–60" after=34-anor-londo-1}
- **Attributes:** Attunement **26**, Vigor **27**.
- **Spells:** four slots without a ring. The Deep Ring makes room for a damage ring.
- **Gear check:** [Ring of the Sun's First Born](db:rings/ring-ring-of-the-suns-first-born) and Morne's Ring together, mace at +7.
::::

::::bracket{#storm-priest-b-61-72 stage=mid levels="61–72" after=41-castle-1}
- **Attributes:** Faith **45**, Vigor **29**.
- **Spells:** Med Heal, if you want one bigger heal between fights. [Soothing Sunlight](db:spells/spell-soothing-sunlight) costs 80 focus and isn't worth it alone.
- **Gear check:** mace at +10 with Siegward's slab before the :spoiler[Dragonslayer Armour].
::::

::::bracket{#storm-priest-b-73-87 stage=late levels="73–87" after=47-peak-2}
- **Attributes:** Attunement **30** for a fifth slot, Faith **55**, Vigor **30**.
- **Spells:** Wrath of the Gods for the two bosses that shrug off lightning, else Lightning Storm. Both fill two slots.
- **Gear check:** chime at +10, [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring).
::::

::::bracket{#storm-priest-b-88-107 stage=late levels="88–107" after=68-kiln}
- **Attributes:** Faith **60** and Vigor **35** by level 97. Then Vigor **40**, Attunement **35**.
- **Spells:** Lightning Arrow.
- **Gear check:** [Ashen Estus Ring](db:rings/ring-ashen-estus-ring) in long fights. 15 flasks, six or seven of them blue.
::::

::::bracket{#storm-priest-b-108-128 stage=late levels="108–128" after=81-r2-castle}
- **Attributes:** Attunement **40** for a sixth slot, Vigor **48**, Endurance **19**.
- **Spells:** Sunlight Spear, 48 focus. It hits more than half as hard again as the arrow, but costs over twice as much. Save it for safe moments.
- **Gear check:** [Sage Ring+1](db:rings/ring-sage-ring-plus-1) later in this playthrough.
::::

::::bracket{#storm-priest-b-129-152 stage=late levels="129–152" after=100-r3-kiln}
- **Attributes:** Vigor **50**, Endurance **30**, Vitality **8**, and Attunement **50** for a seventh slot.
- **Spells:** Great Lightning Spear sits between arrow and Sunlight Spear: a little stronger than the arrow, for 32 focus. Take it if a slot is free.
- **Gear check:** [Sage Ring+2](db:rings/ring-sage-ring-plus-2), [Life Ring+3](db:rings/ring-life-ring-plus-3).
::::

::::loot{#storm-priest-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards, all for the mace.
- **Equip if found:** **Silver Eagle Kite Shield** from the [house on the High Wall](step:03-high-wall-1-house).
- **Swap when:** you have it. The wooden shield goes into the box.
- **Keep:** the Raw Gem and all resins. They don't stick to a fire weapon.
::::

::::loot{#storm-priest-loot-2 from=06-settlement-1 to=10-shrine-1}
- **Look for:** Heal from :spoiler[Irina], though you know it already, and 3,000 souls for [Great Combustion](step:07-settlement-2-pyromancies).
- **Equip if found:** the [Pyromancy Flame](step:07-settlement-2-pyromancies) from Cornyx, [Chloranthy Ring](step:08-settlement-3-chloranthy).
- **Swap when:** you hold the flame. Great Combustion takes the slot of Force.
- **Keep:** [Saint's Ring](db:rings/ring-saints-ring) for later slots.
::::

::::loot{#storm-priest-loot-3 from=11-road to=16-deacons}
- **Look for:** rings. Three of yours lie on this stretch.
- **Equip if found:** [Brigand Set](step:11-road-brigand), then [Sellsword Set](step:12-woods-coal), [Sage Ring](step:13-sage-ring), [Lloyd's Shield Ring](step:14-cathedral-1-shop), [Deep Ring](step:15-cathedral-2-deepring).
- **Swap when:** the set keeps you under 70%.
- **Keep:** [Morne's Ring](step:11-road-tome). It adds about 12% to miracles, and you have none that attack yet.
::::

::::loot{#storm-priest-loot-4 from=17-shrine-tower to=21-before-catacombs}
- **Look for:** shards without limit from Part 18 on, 800 souls each. Twelve take the chime to +3.
- **Equip if found:** [Lightning Spear](step:19-farron-2-dragon). Then [Morne's Ring](step:11-road-tome). The [Nameless Knight Set](step:18-farron-1-flame3) is too heavy together with the shield, so keep it for later.
- **Swap when:** the spear is yours. Lloyd's Shield Ring makes room for Morne's Ring.
- **Keep:** the Pyromancy Flame until this stretch ends, then box it.
::::

::::loot{#storm-priest-loot-5 from=22-catacombs to=26-lake-2}
- **Look for:** Large Titanite Shards. Chime first, mace second.
- **Equip if found:** [Lightning Stake](step:25-lake-1-worm).
- **Swap when:** you have 35 Faith. The stake takes the third slot.
- **Keep:** every gem you find. This plan uses only the Fire Gem.
::::

::::loot{#storm-priest-loot-6 from=27-irithyll-1 to=36-aldrich}
- **Look for:** chunks for the mace. The chime gains little past +6, so it waits.
- **Equip if found:** [Ring of the Sun's First Born](step:29-pontiff-altar), about 20% stronger miracles. [Wrath of the Gods](step:32-capital-wrath).
- **Swap when:** you have 24 Attunement. The First Born replaces the Deep Ring.
- **Keep:** [Dusk Crown Ring](db:rings/ring-dusk-crown-ring). It makes spells cheaper but takes 15% of your health, which you can't spare yet.
::::

::::loot{#storm-priest-loot-7 from=37-dancer to=45-princes}
- **Look for:** chunks and slabs. Mace to +10 first, before the [bridge](step:42-castle-2-boss), then the chime.
- **Equip if found:** [Ashen Estus Ring](step:40-untended-ring), [Divine Pillars of Light](step:44-archives-2-rafters).
- **Swap when:** a long boss fight eats all your focus. The Ashen Estus Ring replaces the Sage Ring there.
- **Keep:** [Priestess Ring](db:rings/ring-priestess-ring), 5 more Faith, for a spell you are just short of.
::::

::::loot{#storm-priest-loot-8 from=46-peak-1 to=50-spells-1}
- **Look for:** the soul of :spoiler[the Nameless King]. It buys [Lightning Storm](step:47-peak-2-hoard).
- **Equip if found:** [Lightning Clutch Ring](step:46-peak-1-clutch).
- **Swap when:** you fight :spoiler[the Nameless King] on foot: mace out, clutch ring off, Wrath of the Gods in the slots of the storm.
- **Keep:** one Lightning Gem for the infusion list. You need no other.
::::

::::loot{#storm-priest-loot-9 from=51-ariandel-1 to=62-gael}
- **Look for:** rings that end in **+3**.
- **Equip if found:** [Lightning Arrow](step:60-midir-arrow), [Chloranthy Ring+3](step:60-midir-chloranthy), [Way of White Corona](step:52-ariandel-2-corona) for 15 focus.
- **Swap when:** you own the arrow. It replaces the plain spear everywhere: harder and cheaper.
- **Keep:** Wrath of the Gods within reach for the last two bosses here.
::::

::::loot{#storm-priest-loot-10 from=63-farm-knights to=69-before-ng}
- **Look for:** Sunlight Medals beyond the ten you need now. Thirty in all give one more spear.
- **Equip if found:** [Darkmoon Ring](step:64-farm-silver-offer), two more slots.
- **Swap when:** you farm: discovery gear on.
- **Keep:** the last boss's soul. In the next playthrough it becomes Sunlight Spear.
::::

::::loot{#storm-priest-loot-11 from=70-r2-start to=82-r2-archives}
- **Look for:** the +1 and +2 rings on the way.
- **Equip if found:** [Sunlight Spear](step:72-r2-settlement-trade), [Sage Ring+1](step:82-r2-archives-sage), [Life Ring+2](step:81-r2-castle-life).
- **Swap when:** you have Sunlight Spear. It opens every boss fight.
- **Keep:** the stake. For its cost it stays your close attack.
::::

::::loot{#storm-priest-loot-12 from=83-r2-ariandel to=100-r3-kiln}
- **Look for:** [Great Lightning Spear](step:86-r2-farm-knights-offer) for the collection and a spare slot. After it, nothing more for this plan.
- **Equip if found:** [Sage Ring+2](step:96-r3-castle-sage), [Life Ring+3](step:96-r3-castle-life).
- **Swap when:** you find the better version of a ring you wear.
- **Keep:** the Fire Mace to the end.
::::

::::note{#storm-priest-note-class for=01-cemetery-character}
Take the **Cleric** and the **Fire Gem**.
::::

::::note{#storm-priest-note-gundyr for=01-cemetery-boss}
Lightning is his weak point, but you have none yet. Only the **Mace** hurts him: Force does no damage.
::::

::::note{#storm-priest-note-vordt for=05-vordt-boss}
**Fire Mace** and the kite shield. Resin doesn't stick to this mace.
::::

::::note{#storm-priest-note-combustion for=07-settlement-2-pyromancies}
Buy [Great Combustion](db:spells/spell-great-combustion) first, 3,000 souls. The other three can wait: they are weak in your hands.
::::

::::note{#storm-priest-note-settlement-demon for=08-settlement-3-demon}
Your mace and your spell are both fire, and fire does next to nothing here. Let Siegward do the damage and look after your own health.
::::

::::note{#storm-priest-note-greatwood for=09-greatwood-boss}
Fire does about double: [Great Combustion](db:spells/spell-great-combustion) up close, **Fire Mace** when your focus is gone.
::::

::::note{#storm-priest-note-mornes-ring for=11-road-tome}
Keep [Morne's Ring](db:rings/ring-mornes-ring) in your bag until your first lightning miracle in Part 19. Heals don't need it.
::::

::::note{#storm-priest-note-sage for=13-sage-boss}
[Great Combustion](db:spells/spell-great-combustion) or the **Fire Mace**. Both land in full.

:::plan
Burst as soon as you reach it. It vanishes after a few hits, so make the first one count.
:::
::::

::::note{#storm-priest-note-deacons for=16-deacons-boss}
**Fire Mace** and Great Combustion, a big burst right in front of your hand.

:::plan
Save the focus for the carriers of the red glow and for the leader.
:::
::::

::::note{#storm-priest-note-force for=17-shrine-tower-spells}
None of these helps you fight now. Levels in Faith come first, but do buy Force one day.
::::

::::note{#storm-priest-note-stray-demon for=19-farron-2-demon}
Put the flame away: fire does little here. Use the **Fire Mace** for its blunt hit, and be patient.

:::plan
Two hits on one leg, then step away.
:::
::::

::::note{#storm-priest-note-watchers for=20-watchers-boss}
The first fight your lightning is made for. [Lightning Spear](db:spells/spell-lightning-spear), Morne's Ring and the Sage Ring, half your flasks blue.

:::plan
Throw from the far side while they fight each other, and after a long slide. Use the mace when one is on top of you.
:::
::::

::::note{#storm-priest-note-wolnir for=23-wolnir-boss}
**Fire Mace**. Lightning loses four tenths on him, so throw nothing.
::::

::::note{#storm-priest-note-bridge-beast for=24-irithyll-gate-beast}
**Fire Mace**. Fire is one of the two things that work well on it.
::::

::::note{#storm-priest-note-hall-demon for=25-lake-1-demon}
Fire does next to nothing to this kind of demon. Throw [Lightning Spear](db:spells/spell-lightning-spear) and leave the mace.

:::plan
Throw from the doorway and step out of sight when it answers.
:::
::::

::::note{#storm-priest-note-large-shards for=25-lake-1-shards}
**Large Titanite Shards:** the chime first, the mace second. Both should be +6 by the end of Irithyll.
::::

::::note{#storm-priest-note-demon-king for=26-lake-2-boss}
Leave the Fire Mace. [Lightning Spear](db:spells/spell-lightning-spear) and [Lightning Stake](db:spells/spell-lightning-stake) land in full.

:::plan
Cast from middle distance while he spits lava. Step in with the stake only after a slow swing.
:::
::::

::::note{#storm-priest-note-pontiff for=29-pontiff-boss}
Spears and stakes land nearly in full. Call the helper: he gives you the time to cast.

:::plan
Throw while he fights your helper. Put a stake into the copy while it forms.
:::
::::

::::note{#storm-priest-note-giant for=30-dungeon-1-giant}
You need no bow: [Lightning Spear](db:spells/spell-lightning-spear) does the job.
Put both **Titanite Chunks** into the Fire Mace. The chime gains little past +6.

:::plan
Throw from the doorway, then step back inside.
:::
::::

::::note{#storm-priest-note-slab for=31-dungeon-2-siegward}
Save the **Titanite Slab** for the Fire Mace. It has to be +10 for the boss on the castle bridge.
::::

::::note{#storm-priest-note-wrath for=32-capital-wrath}
[Wrath of the Gods](db:spells/spell-wrath-of-the-gods) fills two slots. Its damage is physical, so it is your answer to bosses that shrug off lightning.
::::

::::note{#storm-priest-note-yhorm for=33-yhorm-boss}
Don't cast here. The sword by his throne does the work, and fire doesn't hurt him at all.
::::

::::note{#storm-priest-note-beasts for=34-anor-londo-1-beasts}
**Fire Mace**, as on the bridge.
::::

::::note{#storm-priest-note-aldrich for=36-aldrich-boss}
Lightning lands in full. He is weak to fire, so finish with the **Fire Mace** when your focus runs low.

:::plan
Close beats far here: use the stake on the upper body as soon as he rises.
:::
::::

::::note{#storm-priest-note-dancer for=37-dancer-boss}
Spears and stakes. She takes a little less from lightning, and as much less from fire.

:::plan
Cast when a combo has ended and she stands with her back to you.
:::
::::

::::note{#storm-priest-note-garden for=39-garden-boss}
The best target in the game for you: lightning does four tenths more. Bring at least half your flasks blue.

:::plan
Spear when he charges off, stake while he turns round.
:::
::::

::::note{#storm-priest-note-champion for=40-untended-boss}
He is weak to lightning, but he leaves little time to cast. A helper is worth more to you than to others.

:::plan
Run out, wait for his leap, then cast as he lands.
:::
::::

::::note{#storm-priest-note-armour for=42-castle-2-boss}
One of your two hardest fights: lightning loses seven tenths. **Fire Mace** and [Wrath of the Gods](db:spells/spell-wrath-of-the-gods), no spears.
Call a helper.

:::plan
One or two hits by hand after each miss. Use Wrath only when your helper has its attention.
:::
::::

::::note{#storm-priest-note-second-slab for=43-archives-1-lever2}
This **Titanite Slab** is for the chime.
::::

::::note{#storm-priest-note-winged for=44-archives-2-winged}
Lightning is worth trying on these three. Throw spears first, then use the stake.
::::

::::note{#storm-priest-note-princes for=45-princes-boss}
Spears and stakes for both. The elder is weak to lightning, the younger takes it in full.

:::plan
Cast when he has vanished and his swing has missed. From behind, the stake reaches the younger.
:::
::::

::::note{#storm-priest-note-snake-men for=46-peak-1-climb}
Lightning hurts the snake men, so spears work well on the way up.
::::

::::note{#storm-priest-note-nameless for=47-peak-2-boss}
Your other hardest fight. Lightning for the first half, then **Fire Mace** and [Wrath of the Gods](db:spells/spell-wrath-of-the-gods): in the second half eight tenths of lightning are lost.
Set Wrath before you go in, and leave the [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) off.

:::plan
Throw at the dragon's head as it comes down. On foot, hit once or twice by hand, and use Wrath after his long jump attack.
:::
::::

::::note{#storm-priest-note-storm for=47-peak-2-hoard}
[Lightning Storm](db:spells/spell-lightning-storm) is for you: two slots, 45 Faith. It holds you in place, so use it only on a big enemy that lies open.
::::

::::note{#storm-priest-note-infusions for=49-infusions-all}
**Fire** is done already with your mace. Put the other fourteen on the dagger, never on the mace.
::::

::::note{#storm-priest-note-no-bundles for=51-ariandel-1-ready}
Skip the pine bundles. The **Fire Mace** can't take them and does the same job.
::::

::::note{#storm-priest-note-crow-knights for=52-ariandel-2-village}
You need no bundles: the crow knights are weak to lightning, so throw.
::::

::::note{#storm-priest-note-library for=52-ariandel-2-library}
Fight this one with the **Fire Mace**. He can silence your miracles when you raise the chime.
::::

::::note{#storm-priest-note-gravetender for=53-gravetender-boss}
Lightning works normally on both. The wolf is weak to fire, so the **Fire Mace** is worth using on it.

:::plan
Throw from behind the pillar after its last dash. Never start Lightning Storm while it dashes.
:::
::::

::::note{#storm-priest-note-friede for=54-friede-boss}
Lightning works in all three parts, best on the giant in the second. Keep more blue flasks than the step says, about a third.

:::plan
Use [Lightning Storm](db:spells/spell-lightning-storm) only behind the giant. It holds you in place, so leave it alone in the first and third part.
:::
::::

::::note{#storm-priest-note-demon-prince for=57-demon-prince-boss}
Leave the Fire Mace. The first two take about a fifth less from lightning, the last one takes it in full.

:::plan
Throw at the tired one. Keep half your focus for the second part.
:::
::::

::::note{#storm-priest-note-midir-bridge for=60-midir-bridge}
[Wrath of the Gods](db:spells/spell-wrath-of-the-gods) and Lightning Arrow. He resists fire even more than lightning, so leave the mace.

:::plan
Run under him to the back legs and use Wrath there.
:::
::::

::::note{#storm-priest-note-arrow for=60-midir-arrow}
Set [Lightning Arrow](db:spells/spell-lightning-arrow) in place of Lightning Spear, for good. By our numbers it hits a tenth harder and costs 19 focus, not 23.
::::

::::note{#storm-priest-note-midir for=60-midir-boss}
He shrugs off six tenths of lightning and three quarters of fire. By our numbers one [Wrath of the Gods](db:spells/spell-wrath-of-the-gods) does more than a stake.
Split your flasks evenly and expect many tries.

:::plan
Throw only at the head. Use Wrath when he breathes straight ahead and you stand beside him.
:::
::::

::::note{#storm-priest-note-halflight for=61-halflight-boss}
Lightning works on both opponents: [Lightning Arrow](db:spells/spell-lightning-arrow) from far, stake up close.

:::plan
Shoot the guardian as it forms. It has little health.
:::
::::

::::note{#storm-priest-note-gael for=62-gael-boss}
He resists all your elements. By our numbers one [Wrath of the Gods](db:spells/spell-wrath-of-the-gods) does more than a stake.
Keep half your flasks blue, whatever the step says.

:::plan
Throw after his leaps. Use Wrath only when he is stuck or staggered.
:::
::::

::::note{#storm-priest-note-cinder for=68-kiln-boss}
Lightning lands nearly in full. Leave the Fire Mace: fire is what he resists most.

:::plan
Cast while he turns to your ally. When he holds the staff, step in and use the stake.
:::
::::

::::note{#storm-priest-note-keep-mace for=69-before-ng-check}
Go on with a **fire** Mace. The coals are gone after this, so never replace its infusion.
::::

::::note{#storm-priest-note-r2-start for=70-r2-start-boss}
This time you have what he is weak to. Open with [Lightning Arrow](db:spells/spell-lightning-arrow), then the stake.
::::

::::note{#storm-priest-note-r2-gate for=71-r2-high-wall-boss}
Mace and lightning in turns. He resists both a little.

:::plan
Cast at the end of his third charge.
:::
::::

::::note{#storm-priest-note-r2-village for=72-r2-settlement-boss}
**Fire Mace** only. Fire does about double, lightning just a fifth more.
::::

::::note{#storm-priest-note-r2-hall for=73-r2-road-boss}
Throw. [Sunlight Spear](db:spells/spell-sunlight-spear) the moment it appears, arrows for the real one among the copies.
::::

::::note{#storm-priest-note-r2-crowd for=74-r2-cathedral-boss}
Lightning lands in full. Keep your focus for the red glow and the leader.
::::

::::note{#storm-priest-note-r2-tower for=75-r2-farron-demon}
Fire and lightning do little. Use the mace's blunt hit and [Wrath of the Gods](db:spells/spell-wrath-of-the-gods), which is physical.
::::

::::note{#storm-priest-note-r2-keep for=75-r2-farron-boss}
They are weak to lightning. [Sunlight Spear](db:spells/spell-sunlight-spear) first, then arrows.
::::

::::note{#storm-priest-note-r2-fire-demon for=77-r2-catacombs-demon}
Lightning, not the mace. Fire does next to nothing to this kind.
::::

::::note{#storm-priest-note-r2-old-king for=77-r2-catacombs-king}
Lightning only. He barely feels the Fire Mace.
::::

::::note{#storm-priest-note-r2-goblet for=77-r2-catacombs-boss}
**Fire Mace** by hand. Lightning loses four tenths here.
::::

::::note{#storm-priest-note-r2-bridge for=78-r2-irithyll-bridge}
**Fire Mace** for the beast.
::::

::::note{#storm-priest-note-r2-city for=78-r2-irithyll-boss}
Lightning lands nearly in full. [Sunlight Spear](db:spells/spell-sunlight-spear) while he kneels.
::::

::::note{#storm-priest-note-r2-lord for=80-r2-anor-londo-boss}
Stakes on the upper body. He is weak to fire, so the mace is a good second choice.
::::

::::note{#storm-priest-note-r2-dancer for=81-r2-castle-dancer}
Spears and stakes. She takes a little less from lightning.
::::

::::note{#storm-priest-note-r2-garden for=81-r2-castle-king}
Nothing takes more from lightning than he does. [Sunlight Spear](db:spells/spell-sunlight-spear) after each charge.
::::

::::note{#storm-priest-note-r2-champion for=81-r2-castle-champion}
He is weak to lightning.

:::plan
Cast only as he lands from his leap.
:::
::::

::::note{#storm-priest-note-r2-armour for=81-r2-castle-armour}
**Fire Mace** and [Wrath of the Gods](db:spells/spell-wrath-of-the-gods). No spears.
::::

::::note{#storm-priest-note-r2-princes for=82-r2-archives-boss}
Lightning for both brothers.
::::

::::note{#storm-priest-note-r2-storm for=82-r2-archives-storm}
Lightning for the mount. For the king, **Fire Mace** and [Wrath of the Gods](db:spells/spell-wrath-of-the-gods), clutch ring off.
::::

::::note{#storm-priest-note-r2-sister for=83-r2-ariandel-boss}
Lightning in all three parts, with [Sunlight Spear](db:spells/spell-sunlight-spear) on the father.
::::

::::note{#storm-priest-note-r2-demons for=84-r2-dreg-boss}
Lightning only. Fire does almost nothing.
::::

::::note{#storm-priest-note-r2-dragon for=85-r2-ringed-dragon}
As last time: lightning only at the head, [Wrath of the Gods](db:spells/spell-wrath-of-the-gods) up close.
::::

::::note{#storm-priest-note-r2-spear for=85-r2-ringed-spear}
Arrows and stake. Shoot both guardians first.
::::

::::note{#storm-priest-note-r2-knight for=85-r2-ringed-knight}
[Wrath of the Gods](db:spells/spell-wrath-of-the-gods) when he is stuck, arrows after his leaps.
::::

::::note{#storm-priest-note-r2-medals for=86-r2-farm-knights-offer}
[Great Lightning Spear](db:spells/spell-great-lightning-spear) sits between the arrow and Sunlight Spear, for 32 focus. Set it only if a slot is free.
::::

::::note{#storm-priest-note-r2-cinder for=90-r2-kiln-boss}
[Sunlight Spear](db:spells/spell-sunlight-spear) after each combo, the stake when he holds the staff. Leave the mace.
::::

::::note{#storm-priest-note-r3-tree for=92-r3-settlement-tree}
**Fire Mace** only.
::::

::::note{#storm-priest-note-r3-goblet for=94-r3-lake-wolnir}
**Fire Mace** by hand. Save your focus.
::::

::::note{#storm-priest-note-r3-armour for=96-r3-castle-armour}
**Fire Mace** and [Wrath of the Gods](db:spells/spell-wrath-of-the-gods). No spears.
::::

::::note{#storm-priest-note-r3-storm for=97-r3-peak-king}
Lightning for the dragon, then **Fire Mace** and [Wrath of the Gods](db:spells/spell-wrath-of-the-gods) for the king.
::::

::::note{#storm-priest-note-r3-cinder for=100-r3-kiln-boss}
Everything you have, except the mace.
::::

:::step{#storm-priest-flame kind=prep priority=recommended est=3m at="Any bonfire" after=07-settlement-2-pyromancies before=07-settlement-2-tunnel grants="An attack spell for the parts before your first lightning" ifSkipped="You fight with the mace alone until Part 19"}
### Set the fire burst until lightning comes
1. Check that you have **10 Intelligence**. You need it in Part 12 anyway.
2. Set [Great Combustion](db:spells/spell-great-combustion) beside Heal. The other three pyromancies are weak in your hands.
3. Put the **Pyromancy Flame** in a left-hand place. Don't upgrade it: the shards belong to the mace and later the chime.
4. Let **Andre** make two of your flasks blue.

Done when: the flame is in hand and the burst works.
:::

:::step{#storm-priest-first-bolt kind=prep priority=required est=5m at="Any bonfire, then Firelink" after=19-farron-2-dragon before=19-farron-2-gate grants="Your first lightning" ifSkipped="You fight the next Lord with the mace"}
### Set your first lightning miracle
1. Set [Lightning Spear](db:spells/spell-lightning-spear) in place of Great Combustion.
2. Wear [Morne's Ring](db:rings/ring-mornes-ring) and the [Sage Ring](db:rings/ring-sage-ring).
3. Take the chime to **+3**. Missing shards cost 800 each at the Handmaid.
4. Let **Andre** make half of your flasks blue.
5. Throw a few bolts at single enemies on the way. Learn how long you stand still.

Done when: the spear is set and the chime reads **+3**, or you know how many shards are missing.
:::

:::step{#storm-priest-stake-set kind=prep priority=required est=4m at="Demon Ruins, then Firelink" after=25-lake-1-want before=25-lake-1-bone grants="Your main attack for bosses" ifSkipped="You keep throwing spears, with less damage up close"}
### Set the lightning strike
1. Raise Faith to **35**. That is level **43** in this plan.
2. Set [Lightning Stake](db:spells/spell-lightning-stake) beside the spear and a heal. The [Deep Ring](db:rings/ring-deep-ring) or [Saint's Ring](db:rings/ring-saints-ring) gives the third slot.
3. Try it on one large enemy. It reaches only as far as your arm, so step in after a miss.

Done when: the stake is set, or you know how many levels are missing.
:::
