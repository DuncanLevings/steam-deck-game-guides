---
id: blue-flame-spellblade
title: "Blue Flame spellblade"
summary: "One very light sword that cuts and casts from the same hand. You shoot first, step in for two cuts, and finish with a burst of souls, without ever switching. It starts weak with the blade and eight bosses shrug off magic, so a cheap sword of light fills the second place. Planned from the game's numbers, not yet played."
sources:
  - { title: "The Convergence wiki: weapons, sorceries, classes. The plan itself is ours, calculated and not played", url: "https://the-convergence-mod.wikidot.com/" }
  - { title: "Crystal Sorcerer video for version 1.6.3. An older version, used only for the order of the sorceries", url: "https://www.youtube.com/watch?v=GSuPYpwNcL0" }
online: "Level 25 to 33 with Farron Hail. The sword and its spells are at their best from level 90"
stages:
  - { id: early, title: "One hand for both", from: "level 15" }
  - { id: mid, title: "Spears and a sword of light", from: "level 44" }
  - { id: late, title: "Crystal sorceries", from: "level 66" }
  - { id: again, title: "Later playthroughs", from: "level 106" }
goals:
  - id: blue-flame-spellblade-hail
    kind: item
    target: "[Farron Hail](db:spells/spell-farron-hail) set (15 Intelligence)"
    by: "14-catacombs"
    unlocks: "Your burst at arm's length, all game"
  - id: blue-flame-spellblade-plus-four
    kind: item
    target: "[Blue Flame](db:weapons/weapon-blue-flame) at +4 (14 Twinkling Titanite)"
    by: "20-farron-1"
    unlocks: "Stronger cuts and stronger spells with the same stones"
  - id: blue-flame-spellblade-light
    kind: item
    target: "A Broadsword of light in the second place"
    by: "26-lake-1"
    unlocks: "An answer to every boss that shrugs off magic"
    steps: [blue-flame-spellblade-light-sword]
  - id: blue-flame-spellblade-spear
    kind: item
    target: "[Soul Spear](db:spells/spell-soul-spear) set (30 Intelligence)"
    by: "37-yhorm"
    unlocks: "Real damage from range"
  - id: blue-flame-spellblade-ten
    kind: item
    target: "[Blue Flame](db:weapons/weapon-blue-flame) at +10"
    by: "69-kiln"
    unlocks: "Spells from the sword reach their full strength"
gear:
  - slot: Right hand
    tiers:
      - { stage: early, item: "[Blue Flame](db:weapons/weapon-blue-flame), to +4 (8 Strength, 10 Dexterity, 12 Intelligence)", via: "You start with it", fallback: "The same sword at the level your stones allow" }
      - { stage: mid, item: "[Blue Flame](db:weapons/weapon-blue-flame) at +5", via: "step:36-labyrinth-maze", fallback: "The same sword at +4" }
      - { stage: late, item: "[Blue Flame](db:weapons/weapon-blue-flame) at +10", via: "step:65-shrine-5-weapon", fallback: "The same sword at +5, and the staff for spells if it is higher" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Broadsword at +3 (10 Strength, 10 Dexterity)", via: "step:03-high-wall-1-house", fallback: "None. Use the light sorcery Flash" }
      - { stage: mid, item: "Broadsword with the Light Gem, at +6", via: "step:blue-flame-spellblade-light-sword", fallback: "The same sword at +3" }
      - { stage: late, item: "Light Broadsword at +10. [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) at +4 as a finisher (16 Strength, 11 Dexterity, 26 Intelligence)", via: "step:32-irithyll-4-moonlight", fallback: "The Light Broadsword alone" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Sorcerer's Staff, unraised, for its skill", via: "You start with it", fallback: "Nothing. The sword casts alone" }
      - { stage: mid, item: "[Vinheim Battlestaff](db:weapons/weapon-vinheim-battlestaff), unraised, for its skill (30 Intelligence)", via: "step:20-farron-1-hut", fallback: "Sorcerer's Staff" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The Sorcerer robes you start in (weight 6)", via: "You wear them", fallback: "Anything that keeps you far under 70% load" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Young Dragon Ring](db:rings/ring-young-dragon-ring), [Sage Ring](db:rings/ring-sage-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Saint's Ring](db:rings/ring-saints-ring)", via: "step:11-woods-flooded", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor) in any empty place" }
      - { stage: mid, item: "[Young Dragon Ring](db:rings/ring-young-dragon-ring), [Crystalline Loop](db:rings/ring-crystalline-loop), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring)", via: "step:33-dungeon-1-window", fallback: "[Sage Ring](db:rings/ring-sage-ring) for the Clutch ring when hits hurt too much" }
      - { stage: late, item: "[Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Shell of Anse Syen](db:rings/ring-shell-of-anse-syen), [Darkmoon Ring](db:rings/ring-darkmoon-ring)", via: "step:40-shrine-3-shells", fallback: "[Crystalline Loop](db:rings/ring-crystalline-loop) in any empty place" }
---

::::play{#blue-flame-spellblade-play}
- **The idea:** [Blue Flame](db:weapons/weapon-blue-flame) is a sword **and** a magic tool. You cut and cast without changing weapons, and one set of stones raises both.
- **Start:** class **Sorcerer**, gift **Firebombs**. You begin with the sword, a staff, [Farron Dart](db:spells/spell-farron-dart), [Farron Flashsword](db:spells/spell-farron-flashsword) and the [Young Dragon Ring](db:rings/ring-young-dragon-ring).
- **Not the Moonlight knight:** he wraps a heavy sword in spells and lives in close fights. You do most of your damage **with** spells, wear robes and dodge. Blue Flame takes no resin and no weapon spell at all.
- **Hotbar:** Blue Flame first on the right, the backup sword behind it. Staff on the left. D-pad up changes the spell.
- **Not checked:** which button throws a spell from the sword. Try it at the first bonfire: in the right hand, in the left hand, and in both hands (**Y**). Does it only cast from the left? Then hold Blue Flame there and the Broadsword on the right. Until you know, the staff casts with **LB**.
- **Skill, Piercing Moonlight:** a thrust that lets go of its energy. The blade stays charged for a moment after it. Try it on a wall before you need it.
- **Stones:** one set raises both halves of the sword. At +10 its spells count double. So every **Twinkling Titanite** goes here first.
- **Positioning and defence:** roll, don't block. Your load is tiny: sword 2, staff 2, robes 6. Keep it light.
- **Watch out for:** two cuts, then away. Thin robes forgive nothing.
::::

::::play{#blue-flame-spellblade-play-early stage=early}
- **Hotbar:** [Farron Hail](db:spells/spell-farron-hail) up close, [Soul Arrow](db:spells/spell-soul-arrow) or [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) from range, [Farron Flashsword](db:spells/spell-farron-flashsword) when your blue bar is low.
- **In a fight:** arrow while it walks, one or two cuts when it misses, then Hail into its chest. Hail is five bolts and costs 100 focus. All five only hit when you stand close.
- **The cuts are weak at first.** Attack is about 150 at the start and about 226 at +4. Spells carry you.
- **Left hand:** the Sorcerer's Staff skill strengthens magic spells by 15% for a minute. Use it before a boss.
- **Bosses, with magic:** :spoiler[the Watchdog, Wolnir and the Abyss Watchers] take extra damage from it. :spoiler[Vordt] takes it in full.
- **Bosses, with [Flash](db:spells/spell-flash):** :spoiler[the Crystal Sage] takes 40% off magic and is weak to lightning. :spoiler[Caimar and the Deacons] are better fought with light too.
- **Watch out for:** the third and fourth spell slot come late. Two attack spells are enough.
::::

::::play{#blue-flame-spellblade-play-mid stage=mid}
- **Hotbar:** [Soul Spear](db:spells/spell-soul-spear), [Farron Hail](db:spells/spell-farron-hail), [Homing Soulmass](db:spells/spell-homing-soulmass), and [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) if a slot is free.
- **In a fight:** soulmass before the door, a spear while it comes, Hail and two cuts when it has missed.
- **Left hand:** the [Vinheim Battlestaff](db:weapons/weapon-vinheim-battlestaff) skill makes you cast faster for a minute.
- **Second weapon:** the Light Broadsword. At +6 and 30 Intelligence it has about 267 attack, as much as Blue Flame at +5. Use it where magic is cut, never elsewhere.
- **Bosses, with magic:** :spoiler[the Old Demon King] takes 20% more.
- **Bosses, with the sword of light:** :spoiler[Aldrich, the Dancer, Orcus and the Consumed King].
- **Yhorm:** :spoiler[the Storm Ruler] asks for no stats. One full charge brings him to his knees once. Spears do the rest.
- **Watch out for:** the [Magic Clutch Ring](db:rings/ring-magic-clutch-ring) makes you take 10% more damage. Take it off where you get hit a lot.
::::

::::play{#blue-flame-spellblade-play-late stage=late}
- **Hotbar:** [Crystal Soul Spear](db:spells/spell-crystal-soul-spear), [Soul Spear](db:spells/spell-soul-spear), [Farron Hail](db:spells/spell-farron-hail), [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass), [Farron Flashsword](db:spells/spell-farron-flashsword). Five spells need the [Darkmoon Ring](db:rings/ring-darkmoon-ring) until 30 Attunement. Without it, leave the last ones out.
- **In a fight:** soulmass, spear, then close in. Save the big spear for a boss that stands still.
- **The heavy finisher:** the [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) sits in the third place. Draw it only when something lies on the ground or stands stunned, take one charged **RT**, and put it away.
- **Bosses, with magic:** :spoiler[the Dragonslayer Armour] takes 15% more, :spoiler[the Beheaded Knight and the Vessel] 10% more. :spoiler[Faraam] and :spoiler[Friede] take it in full. :spoiler[Euclus] cuts it by a third, but he cuts lightning far more.
- **Don't shoot from far in front of:** :spoiler[Lilianne and Friede]. Both answer a spell with a dash. Stay near and cast after their strings.
- **Bosses, with the sword of light:** :spoiler[the King of the Storm, both princes, Pontiff Sulyvahn, Midir and the Soul of Cinder].
- **Equal:** :spoiler[Gael] takes a third off both. Spells from range are safer.
- **Watch out for:** big spears empty your bar. Keep blue flasks for the second half of a fight.
::::

::::play{#blue-flame-spellblade-play-again stage=again}
- **Hotbar:** as before. [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) now pays, as bosses have half again as much health.
- **In a fight:** nothing new. Spears from range, Hail and two cuts up close.
- **Bosses:** the same answers. Early bosses have up to three and a half times their old health. You now have far stronger spells for them.
- **Third playthrough:** you run past nearly everything. Keep the light load.
- **Watch out for:** your [Blue Flame](db:weapons/weapon-blue-flame) can't be improved any more. Spend on levels.
::::

::::bracket{#blue-flame-spellblade-b-15-24 stage=early levels="15–24" after=09-shrine-1}
- **Attributes:** at level 24: Vigor **15**, Attunement **18**, Endurance **12**, Vitality **10**, Strength **10**, Dexterity **10**, Intelligence **20**, Faith **8**. Strength 10 is for the Broadsword. Attunement 18 is your third spell slot.
- **Spells:** [Farron Flashsword](db:spells/spell-farron-flashsword) and [Soul Arrow](db:spells/spell-soul-arrow) (15 Intelligence, 2,000 souls) in your first two slots, [Flash](db:spells/spell-flash) (10) in the third. Farron Dart makes room.
- **Gear check:** [Blue Flame](db:weapons/weapon-blue-flame) at **+2**, Broadsword from the High Wall, [Sage Ring](db:rings/ring-sage-ring), [Young Dragon Ring](db:rings/ring-young-dragon-ring).
::::

::::bracket{#blue-flame-spellblade-b-25-33 stage=early levels="25–33" after=15-wolnir}
- **Attributes:** at level 33: Vigor **18**, Attunement **18**, Endurance **14**, Vitality **10**, Strength **10**, Dexterity **10**, Intelligence **24**, Faith **8**. Intelligence first, then Vigor.
- **Spells:** [Farron Hail](db:spells/spell-farron-hail) (15) and [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) (20), 3,000 souls each, as soon as Orbeck has the Sage's Scroll. They replace the Flashsword and Soul Arrow. [Flash](db:spells/spell-flash) keeps the third slot.
- **Gear check:** [Blue Flame](db:weapons/weapon-blue-flame) at **+3**, [Chloranthy Ring](db:rings/ring-chloranthy-ring).
::::

::::bracket{#blue-flame-spellblade-b-34-43 stage=early levels="34–43" after=24-shrine-2}
- **Attributes:** at level 43: Vigor **20**, Attunement **18**, Endurance **16**, Vitality **10**, Strength **10**, Dexterity **10**, Intelligence **30**, Faith **8**. At 30 Intelligence the Battlestaff and the first spear open.
- **Spells:** the same. [Soul Greatsword](db:spells/spell-soul-greatsword) (25) is a wide swing for crowds.
- **Gear check:** [Blue Flame](db:weapons/weapon-blue-flame) at **+4**, [Crystalline Loop](db:rings/ring-crystalline-loop), Broadsword with the **Light Gem**.
::::

::::bracket{#blue-flame-spellblade-b-44-50 stage=mid levels="44–50" after=32-irithyll-4}
- **Attributes:** at level 50: Vigor **24**, Attunement **20**, Endurance **16**, Vitality **10**, Strength **10**, Dexterity **11**, Intelligence **30**, Faith **8**. Dexterity 11 is for the big sword.
- **Spells:** [Soul Spear](db:spells/spell-soul-spear) (30), [Homing Soulmass](db:spells/spell-homing-soulmass) (20). With [Farron Hail](db:spells/spell-farron-hail) that fills your own three slots.
- **Gear check:** [Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Darkmoon Ring](db:rings/ring-darkmoon-ring) for three more slots, [Vinheim Battlestaff](db:weapons/weapon-vinheim-battlestaff) in the left hand.
::::

::::bracket{#blue-flame-spellblade-b-51-56 stage=mid levels="51–56" after=40-shrine-3}
- **Attributes:** at level 56: Vigor **24**, Attunement **20**, Endurance **16**, Vitality **10**, Strength **16**, Dexterity **11**, Intelligence **30**, Faith **8**. Six points of Strength open the [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword). They aren't lost: [Blue Flame](db:weapons/weapon-blue-flame) grows with Strength too.
- **Spells:** the same.
- **Gear check:** [Blue Flame](db:weapons/weapon-blue-flame) at **+5**, [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Shell of Anse Syen](db:rings/ring-shell-of-anse-syen), Light Broadsword at **+6**.
::::

::::bracket{#blue-flame-spellblade-b-57-65 stage=mid levels="57–65" after=45-untended}
- **Attributes:** at level 65: Vigor **24**, Attunement **20**, Endurance **16**, Vitality **10**, Strength **16**, Dexterity **11**, Intelligence **39**, Faith **8**. Everything into Intelligence.
- **Spells:** the same.
- **Gear check:** two spears fit in your focus bar. Stones from the castle go into the [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword), as far as +4.
::::

::::bracket{#blue-flame-spellblade-b-66-78 stage=late levels="66–78" after=51-shrine-4}
- **Attributes:** at level 78: Vigor **28**, Attunement **20**, Endurance **18**, Vitality **10**, Strength **16**, Dexterity **11**, Intelligence **46**, Faith **8**. At 40 Intelligence the crystal spells open.
- **Spells:** [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) (40), [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass) (40).
- **Gear check:** [Blue Flame](db:weapons/weapon-blue-flame) on its way past +5, Light Broadsword at **+8**.
::::

::::bracket{#blue-flame-spellblade-b-79-92 stage=late levels="79–92" after=65-shrine-5}
- **Attributes:** at level 92: Vigor **34**, Attunement **24**, Endurance **20**, Vitality **10**, Strength **16**, Dexterity **11**, Intelligence **48**, Faith **8**. Attunement 24 is your fourth own slot.
- **Spells:** none needed.
- **Gear check:** [Blue Flame](db:weapons/weapon-blue-flame) at **+8** or better.
::::

::::bracket{#blue-flame-spellblade-b-93-105 stage=late levels="93–105" after=71-ending-1}
- **Attributes:** at level 105: Vigor **38**, Attunement **26**, Endurance **22**, Vitality **12**, Strength **16**, Dexterity **12**, Intelligence **50**, Faith **8**. Vigor first. The last bosses hit hard.
- **Spells:** none needed.
- **Gear check:** [Blue Flame](db:weapons/weapon-blue-flame) and Light Broadsword at **+10**.
::::

::::bracket{#blue-flame-spellblade-b-106-115 stage=again levels="106–115" after=86-r2-kiln}
- **Attributes:** at level 115: Vigor **40**, Attunement **28**, Endurance **24**, Vitality **12**, Strength **16**, Dexterity **12**, Intelligence **54**, Faith **8**. Vigor 40 is enough for good.
- **Spells:** the moon spells from the captive's tower are for the collection.
- **Gear check:** [Life Ring+1](db:rings/ring-life-ring-plus-1) in a spare place.
::::

::::bracket{#blue-flame-spellblade-b-116-121 stage=again levels="116–121" after=92-r3-kiln}
- **Attributes:** at level 121: Vigor **40**, Attunement **30**, Endurance **24**, Vitality **12**, Strength **16**, Dexterity **12**, Intelligence **58**, Faith **8**. Attunement 30 is the fifth own slot.
- **Spells:** the same.
- **Gear check:** nothing missing. Spend spare souls on Embers.
::::

::::loot{#blue-flame-spellblade-loot-1 from=00-setup to=05-vordt}
- **Look for:** Twinkling Titanite. Every piece goes into [Blue Flame](db:weapons/weapon-blue-flame).
- **Equip if found:** the [Broadsword](step:03-high-wall-1-house), in the second place, once you have 10 Strength.
- **Swap when:** never the first place. Your sword stays there to the end.
- **Keep:** all Titanite Shards. They are free for the Broadsword, as Blue Flame doesn't use them.
::::

::::loot{#blue-flame-spellblade-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** more Twinkling Titanite, and souls for Orbeck.
- **Equip if found:** [Sage Ring](step:06-settlement-1-blood-orb) and [Ring of Favor](step:06-settlement-1-blind-room).
- **Swap when:** you own the [Saint's Ring](db:rings/ring-saints-ring). It takes any free place.
- **Leave:** heavy armour and shields. You want to roll.
::::

::::loot{#blue-flame-spellblade-loot-3 from=10-road to=16-caimar}
- **Look for:** the **Sage's Scroll**. It brings your two best early spells.
- **Equip if found:** [Chloranthy Ring](step:11-woods-flooded). [Sage's Crystal Staff](step:12-sage-weapons) is for the left hand from 30 Intelligence, when you want cheaper spells.
- **Swap when:** the Chloranthy Ring comes. It replaces the Ring of Favor.
- **Keep:** your second [Young Dragon Ring](db:rings/ring-young-dragon-ring). Wearing two doesn't work.
::::

::::loot{#blue-flame-spellblade-loot-4 from=17-cathedral-1 to=24-shrine-2}
- **Look for:** the last Twinkling Titanite before the castle, and the **Dreamchaser's Ashes** for your gem.
- **Equip if found:** [Vinheim Battlestaff](step:20-farron-1-hut) from 30 Intelligence, [Crystalline Loop](step:21-farron-2-loop), [Soul Greatsword](step:20-farron-1-hut).
- **Swap when:** the Crystalline Loop comes. It goes on in place of the Saint's Ring.
- **Keep:** [Aldrich's Sapphire](db:rings/ring-aldrichs-sapphire) for long areas: hits give focus back.
::::

::::loot{#blue-flame-spellblade-loot-5 from=25-patches to=32-irithyll-4}
- **Look for:** **Logan's Scroll** and **Proofs of a Concord Kept**.
- **Equip if found:** [Magic Clutch Ring](step:30-irithyll-2-clutch-ring), [Darkmoon Ring](step:30-irithyll-2-darkmoon-ring).
- **Swap when:** you have 30 Intelligence. The Battlestaff replaces the Sorcerer's Staff.
- **Leave:** a second [Blue Flame](db:weapons/weapon-blue-flame) for your left hand. It is in the collection, but no second set of stones is left for it.
::::

::::loot{#blue-flame-spellblade-loot-6 from=33-dungeon-1 to=40-shrine-3}
- **Look for:** the slab in the maze. It takes [Blue Flame](db:weapons/weapon-blue-flame) to +5.
- **Equip if found:** [Bellowing Dragoncrest Ring](step:33-dungeon-1-window), [Shell of Anse Syen](step:40-shrine-3-shells).
- **Swap when:** you own both. They replace the Sage Ring and the Young Dragon Ring.
- **Keep:** every kind of **Remains**. Greirat turns them into the stones your sword needs after +5.
::::

::::loot{#blue-flame-spellblade-loot-7 from=41-dancer to=51-shrine-4}
- **Look for:** Titanite Chunks for the Broadsword, Twinkling Titanite for the big sword.
- **Equip if found:** [Moonlight Greatsword](step:32-irithyll-4-moonlight), third place on the right, from 16 Strength.
- **Swap when:** nothing. The finisher comes out for one blow at a time.
- **Leave:** the **Court Sorcerer's Staff**. Its skill equals the one you started with.
::::

::::loot{#blue-flame-spellblade-loot-8 from=52-moonlight to=65-shrine-5}
- **Look for:** Remains and Metallic Titanite.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy).
- **Swap when:** you don't need the Darkmoon Ring's slots. The Chloranthy Ring goes there.
- **Leave:** armour of the knights. It is too heavy for you.
::::

::::loot{#blue-flame-spellblade-loot-9 from=66-statues-1 to=71-ending-1}
- **Look for:** the last Remains for +10.
- **Equip if found:** [Life Ring](step:65-shrine-5-handmaid) if you die to single hits.
- **Swap when:** a boss takes a third off your magic. Then the Light Broadsword comes out.
::::

::::loot{#blue-flame-spellblade-loot-10 from=72-r2-start to=86-r2-kiln}
- **Look for:** nothing for your fights. Your set is complete.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring).
- **Swap when:** you farm tokens: then put on the badge the farm asks for.
::::

::::loot{#blue-flame-spellblade-loot-11 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing.
- **Equip if found:** nothing new.
- **Swap when:** you cross long areas: [Farron Ring](db:rings/ring-farron-ring) and [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3) instead of the Clutch ring.
::::

::::note{#blue-flame-spellblade-note-01-cemetery-character for=01-cemetery-character}
Choose **Sorcerer** and **Firebombs**. The class starts with [Blue Flame](db:weapons/weapon-blue-flame), so you hold your last weapon from the first minute. Find out at the bonfire which button makes it cast.
::::

::::note{#blue-flame-spellblade-note-01-cemetery-boss for=01-cemetery-boss}
Magic does **10% more** here. [Farron Flashsword](db:spells/spell-farron-flashsword) hits hardest, [Blue Flame](db:weapons/weapon-blue-flame) saves focus. Leave the Firebombs: he takes 15% less from fire.

:::plan
Stay close at his side. Cast once after his two-paw slam, then roll. From a distance he only lunges at you.
:::
::::

::::note{#blue-flame-spellblade-note-02-firelink-smith for=02-firelink-smith}
Give Andre **Twinkling Titanite** only for [Blue Flame](db:weapons/weapon-blue-flame). Take **one blue flask** now: you cast from the start.
::::

::::note{#blue-flame-spellblade-note-02-firelink-badges for=02-firelink-badges}
Wear **Students of the Dragon**. It gives a little focus and brings Arcane Crystals, which pay for Proofs later.
::::

::::note{#blue-flame-spellblade-note-02-firelink-spells for=02-firelink-spells}
You own [Farron Dart](db:spells/spell-farron-dart) already. Save your souls for **Soul Arrow** instead.
::::

::::note{#blue-flame-spellblade-note-03-high-wall-1-claymore for=03-high-wall-1-claymore}
Too heavy for you, and nothing in this plan needs it. Your second sword lies in the next building.
::::

::::note{#blue-flame-spellblade-note-05-vordt-boss for=05-vordt-boss}
Magic is neither cut nor stronger. Use [Farron Flashsword](db:spells/spell-farron-flashsword) and cuts.

:::plan
Stand under his back legs. Cast once after each swing, cut twice while he breathes.
:::
::::

::::note{#blue-flame-spellblade-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
Buy [Soul Arrow](db:spells/spell-soul-arrow) first, then [Flash](db:spells/spell-flash). For Flash also buy Halflight's **Pilgrim Staff** (1,000 souls): your sword doesn't cast light. Leave [Magic Weapon](db:spells/spell-magic-weapon): it won't hold on Blue Flame.
::::

::::note{#blue-flame-spellblade-note-09-shrine-1-ring for=09-shrine-1-ring}
Worth it for you. Put the slot to use at once.
::::

::::note{#blue-flame-spellblade-note-09-shrine-1-tool for=09-shrine-1-tool}
Leave the staffs at **+0**. [Blue Flame](db:weapons/weapon-blue-flame) is your tool. Keep the **Arcane Crystals** for Proofs.
::::

::::note{#blue-flame-spellblade-note-09-shrine-1-weapon for=09-shrine-1-weapon}
Twinkling Titanite into [Blue Flame](db:weapons/weapon-blue-flame), ordinary shards into the **Broadsword** up to **+3**.
::::

::::note{#blue-flame-spellblade-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Skip it. Your gem needs ashes from Farron Keep.
::::

::::note{#blue-flame-spellblade-note-12-sage-boss for=12-sage-boss}
He takes **40% off magic**. Use the **Pilgrim Staff** with [Flash](db:spells/spell-flash): lightning does 20% more.

:::plan
Stand close when he appears and cast Flash into him. Cut with the plain **Broadsword** when your bar is empty.
:::
::::

::::note{#blue-flame-spellblade-note-12-sage-orbeck for=12-sage-orbeck}
Give him the **Sage's Scroll now**. Buy [Farron Hail](db:spells/spell-farron-hail) first (3,000), then [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) (3,000). Leave the other scroll spells for the big shopping visit.
::::

::::note{#blue-flame-spellblade-note-13-yoel-kit for=13-yoel-kit}
Bring the plain **Broadsword** for skeletons, and [Blue Flame](db:weapons/weapon-blue-flame) at the best your stones allow.
::::

::::note{#blue-flame-spellblade-note-14-catacombs-swordsman for=14-catacombs-swordsman}
He rushes you, so drop the arrows. [Farron Hail](db:spells/spell-farron-hail) at arm's length after his combo, then back away.
::::

::::note{#blue-flame-spellblade-note-15-wolnir-boss for=15-wolnir-boss}
Magic does **20% more**, and blades lose a fifth. Spells only.

:::plan
Stay close and circle. [Farron Hail](db:spells/spell-farron-hail) after the last swing of a string. Is his wind-up longer than a second? Back off, a dark burst follows. [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) while he walks back to you.
:::
::::

::::note{#blue-flame-spellblade-note-16-caimar-boss for=16-caimar-boss}
He takes a quarter off magic. [Flash](db:spells/spell-flash) from the **Pilgrim Staff** loses nothing, and the **Broadsword** covers an empty bar.

:::plan
He sidesteps many shots, so cast up close, while he circles after a string. Save half your blue flasks for his second part.
:::
::::

::::note{#blue-flame-spellblade-note-17-cathedral-1-ring for=17-cathedral-1-ring}
Not for you: it helps only at full health, and your magic rings do more.
::::

::::note{#blue-flame-spellblade-note-19-deacons-boss for=19-deacons-boss}
Lightning does **20% more** to them. Take the **Pilgrim Staff** and [Flash](db:spells/spell-flash).

:::plan
Cut a path with [Farron Hail](db:spells/spell-farron-hail) first. Then cast only at the one who glows red.
:::
::::

::::note{#blue-flame-spellblade-note-20-farron-1-hut for=20-farron-1-hut}
Yours: the [Vinheim Battlestaff](db:weapons/weapon-vinheim-battlestaff) goes into the left hand at **30 Intelligence**. Don't raise it. You only want its skill.
::::

::::note{#blue-flame-spellblade-note-21-farron-2-knight for=21-farron-2-knight}
He takes 15% off magic and off lightning. [Farron Hail](db:spells/spell-farron-hail) still beats any sword you own.

:::plan
Hail after a long string, then back out. Keep two rolls for the grab of his dark hand. Below half health he hits harder: go over to arrows when he is far away.
:::
::::

::::note{#blue-flame-spellblade-note-22-farron-3-demon for=22-farron-3-demon}
A quarter off magic, but 40% off a plain blade. [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) from a distance, as his swings are slow. His boulders are plain physical hits, and you can see them coming.
::::

::::note{#blue-flame-spellblade-note-23-watchers-boss for=23-watchers-boss}
Magic does **20% more**. This is your fight.

:::plan
Let the red-eyed one hold him, then spend Hail into his back. Keep blue flasks for the second half.
:::
::::

::::note{#blue-flame-spellblade-note-24-shrine-2-weapon for=24-shrine-2-weapon}
[Blue Flame](db:weapons/weapon-blue-flame) at **+4** now. Stop there: the next level needs a slab, and you find one in the maze.
::::

::::note{#blue-flame-spellblade-note-24-shrine-2-tool for=24-shrine-2-tool}
Skip it. No staff gets stones in this build.
::::

::::note{#blue-flame-spellblade-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Buy a **Light Gem** here. The next step tells you what for.
::::

::::note{#blue-flame-spellblade-note-24-shrine-2-orbeck for=24-shrine-2-orbeck}
You own three of these six if you bought early. [Great Magic Weapon](db:spells/spell-great-magic-weapon) won't hold on Blue Flame. Buy it when souls are spare.
::::

::::note{#blue-flame-spellblade-note-26-lake-1-demon for=26-lake-1-demon}
He takes a fifth off magic, nothing off lightning. Take the **Light Broadsword**.

:::plan
Cut his legs twice after each swing. When he lifts his weapon slowly and high, run out: that slam ends in a big fire blast.
:::
::::

::::note{#blue-flame-spellblade-note-28-lake-3-boss for=28-lake-3-boss}
Magic does **20% more**. [Heavy Soul Arrow](db:spells/spell-heavy-soul-arrow) from behind him, [Farron Hail](db:spells/spell-farron-hail) while he leans on his weapon.
::::

::::note{#blue-flame-spellblade-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
Take the **ring**, as the step says: more slots help you more than the big sword. That one comes second.
::::

::::note{#blue-flame-spellblade-note-31-irithyll-3-blue-flame for=31-irithyll-3-blue-flame}
The same sword you started with. Take it for the list, don't raise it.
::::

::::note{#blue-flame-spellblade-note-32-irithyll-4-handin for=32-irithyll-4-handin}
Buy [Soul Spear](db:spells/spell-soul-spear) from **Orbeck** right now (6,500, needs 30), before anything else. [Homing Soulmass](db:spells/spell-homing-soulmass) (4,000) next.
::::

::::note{#blue-flame-spellblade-note-32-irithyll-4-moonlight for=32-irithyll-4-moonlight}
You need **16 Strength** first, about level 56. Until then it waits in your bag. It gets no stones before the castle.
::::

::::note{#blue-flame-spellblade-note-32-irithyll-4-darkmoon-blade for=32-irithyll-4-darkmoon-blade}
Only for the collection. Blue Flame can't hold it.
::::

::::note{#blue-flame-spellblade-note-36-labyrinth-maze for=36-labyrinth-maze}
Leave the spears unused here. [Farron Dart](db:spells/spell-farron-dart), arrows and cuts are fine. The **Titanite Slab** is for [Blue Flame](db:weapons/weapon-blue-flame): **+5**.
::::

::::note{#blue-flame-spellblade-note-36-labyrinth-champion for=36-labyrinth-champion}
Fight with cuts and arrows only. Big spells may crash the game in here.
::::

::::note{#blue-flame-spellblade-note-37-yhorm-boss for=37-yhorm-boss}
Magic loses nothing on him, a blade loses 40%. [Soul Spear](db:spells/spell-soul-spear) at his **right hand** when it rests, then at his **head** when he falls.

:::plan
Charge the **Storm Ruler** once, when about a quarter of his bar is gone. Its hit brings him down. Then go back to spears, and leave his head quickly: fire bursts there.
:::
::::

::::note{#blue-flame-spellblade-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
Magic does full damage, lightning and blades don't. [Soul Spear](db:spells/spell-soul-spear) from far off.
::::

::::note{#blue-flame-spellblade-note-39-aldrich-boss for=39-aldrich-boss}
He takes **40% off magic**. Use the **Light Broadsword**: lightning does 15% more.

:::plan
Stay within a few steps **in front** of his upper body. Further off he starts to cast, and behind him the tail sweeps. Wear the [Magic Stoneplate Ring](db:rings/ring-magic-stoneplate-ring) in place of one magic ring.
:::
::::

::::note{#blue-flame-spellblade-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: [Shell of Anse Syen](db:rings/ring-shell-of-anse-syen), [Soul Spear](db:spells/spell-soul-spear) if it is still missing, [Homing Soulmass](db:spells/spell-homing-soulmass). Then levels to 16 Strength. All other spells wait.
::::

::::note{#blue-flame-spellblade-note-40-shrine-3-weapon for=40-shrine-3-weapon}
[Blue Flame](db:weapons/weapon-blue-flame) to **+5** with the maze slab, Broadsword to **+6**. Don't buy chunks at 20,000. The castle has some.
::::

::::note{#blue-flame-spellblade-note-40-shrine-3-tool for=40-shrine-3-tool}
Skip the trades. Keep all **Remains** for Greirat: his Metallic stones take your sword from +5 to +10.
::::

::::note{#blue-flame-spellblade-note-41-dancer-boss for=41-dancer-boss}
She takes **30% off magic**, and 10% more from lightning. **Light Broadsword**.

:::plan
Her strings go on longer than they look. Wait for the real end, cut twice, leave. Cast only when she is across the room.
:::
::::

::::note{#blue-flame-spellblade-note-42-garden-boss for=42-garden-boss}
He cuts magic and blades by a fifth, but not lightning. **Light Broadsword**.

:::plan
Stay close to his side and hit after a string. Near half health he changes: run out. From then on his arm throws dark bolts, and far away is the worse place.
:::
::::

::::note{#blue-flame-spellblade-note-43-castle-1-straight for=43-castle-1-straight}
Not your sword: it asks for 16 Dexterity. Take it for the list.
::::

::::note{#blue-flame-spellblade-note-44-castle-2-boss for=44-castle-2-boss}
Magic does **10% more**, lightning less, and he cuts lightning and steel further in his second part. [Blue Flame](db:weapons/weapon-blue-flame), Hail and spears.
:::plan
The longest bar so far: change a red flask for a blue one.
:::
::::

::::note{#blue-flame-spellblade-note-45-untended-boss for=45-untended-boss}
Two fights. The first is a slow demon that takes 10% **more** from magic. She takes a little off magic, more off lightning. Save half your blue flasks for her.

:::plan
Demon: [Farron Hail](db:spells/spell-farron-hail) from behind his legs, away at the long wind-up. Her: never shoot from far in front, she dashes at you. Stay near and cast after her two-hit strings.
:::
::::

::::note{#blue-flame-spellblade-note-46-archdragon-1-boss for=46-archdragon-1-boss}
Magic does **15% more**, and he blocks blades. Cast, don't cut.

:::plan
[Soul Spear](db:spells/spell-soul-spear) after each leap. Keep moving after you cast: lightning strikes beside him.
:::
::::

::::note{#blue-flame-spellblade-note-47-archdragon-2-boss for=47-archdragon-2-boss}
First half: **Light Broadsword**, lightning does 15% more. Second half: back to [Blue Flame](db:weapons/weapon-blue-flame) and spears, as he takes 40% off lightning.
::::

::::note{#blue-flame-spellblade-note-50-princes-boss for=50-princes-boss}
**Light Broadsword** for both. The older one is weak to it. The younger cuts magic by 40% and lightning by 20%.

:::plan
Cast spears at the older one only while he kneels far away.
:::
::::

::::note{#blue-flame-spellblade-note-51-shrine-4-ten for=51-shrine-4-ten}
Use [Blue Flame](db:weapons/weapon-blue-flame) or the **Broadsword**, whichever is further. The Broadsword needs only ordinary stones, so it will likely get there first.
::::

::::note{#blue-flame-spellblade-note-51-shrine-4-infuse for=51-shrine-4-infuse}
Use the Dagger. Your Broadsword keeps its light.
::::

::::note{#blue-flame-spellblade-note-51-shrine-4-orbeck for=51-shrine-4-orbeck}
[Crystal Soul Spear](db:spells/spell-crystal-soul-spear) first (40 Intelligence), then [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass). The other six are for the list.
::::

::::note{#blue-flame-spellblade-note-53-pontiff-boss for=53-pontiff-boss}
**30% off magic**, 10% more from lightning. **Light Broadsword**.

:::plan
Hail when his double stands beside him: two targets. At the end of that part he heals to full. Don't waste a spell on it. Keep half your flasks for the third part, when he holds a spear.
:::
::::

::::note{#blue-flame-spellblade-note-56-ariandel-3-boss for=56-ariandel-3-boss}
Both elements lose 30% on the wolf. On the man magic loses 10% and lightning nothing. Cast at the **man**, or cut him with the **Light Broadsword**.

:::plan
Cut him down slowly to a quarter of his bar, then spend your biggest spears at once. The wolf comes near the end of his bar, and he can die seconds later. Save half your blue flasks for it.
:::
::::

::::note{#blue-flame-spellblade-note-57-friede-boss for=57-friede-boss}
Spells work all the way, lightning a little better in her first and last part.

:::plan
Don't shoot from far in front of her: she answers with a dash. Cast after her strings. In the middle part, send spears at the big man. Keep a third of your blue flasks for the last.
:::
::::

::::note{#blue-flame-spellblade-note-58-dreg-1-halflight for=58-dreg-1-halflight}
[Ritual Spears](db:spells/spell-ritual-spears) and [Light Shell](db:spells/spell-light-shell) need more than you have to spare. For the list only.
::::

::::note{#blue-flame-spellblade-note-59-dreg-2-boss for=59-dreg-2-boss}
The pair and the prince take a fifth off magic, nothing off lightning. Start with the **Light Broadsword** on the pair, then shoot the prince when he flies.
::::

::::note{#blue-flame-spellblade-note-61-ringed-2-dragon for=61-ringed-2-dragon}
Spears reach him well. Count your blue flasks before you wake him. But he takes **40% off magic**. Lightning works in full, so cut his front claws with the **Light Broadsword** when you can reach them.
::::

::::note{#blue-flame-spellblade-note-62-midir-boss for=62-midir-boss}
He takes **40% off magic**. Lightning is the only thing he takes in full, so bring the **Light Broadsword**.

:::plan
Stand before his head, hold the sword in both hands and cut twice per opening. Leave Hail for his stunned moment.
:::
::::

::::note{#blue-flame-spellblade-note-63-euclus-boss for=63-euclus-boss}
Never light here: he takes 60% off it. Spears, Hail and [Blue Flame](db:weapons/weapon-blue-flame) lose about a third.

:::plan
Stay in front and a little to one side. At his flank or back he grabs you. He changes at a bit over half health and takes almost nothing then, so drink instead of casting.
:::
::::

::::note{#blue-flame-spellblade-note-64-gael-boss for=64-gael-boss}
He cuts both of your elements by a third and blades by almost half. Spears from range, one per opening.

:::plan
Cast after his leap lands. Don't cast during the cloak swings.
:::
::::

::::note{#blue-flame-spellblade-note-65-shrine-5-plan for=65-shrine-5-plan}
After the Shells, pay for [Blue Flame](db:weapons/weapon-blue-flame) first. Metallic stones from **Greirat** cost 69,000 souls in all. Spells for the list come last.
::::

::::note{#blue-flame-spellblade-note-65-shrine-5-tool for=65-shrine-5-tool}
Skip it. Your tool is the sword, and it is paid for in the next step.
::::

::::note{#blue-flame-spellblade-note-65-shrine-5-weapon for=65-shrine-5-weapon}
[Blue Flame](db:weapons/weapon-blue-flame) doesn't stop at +5: go on with Metallic stones to **+10**. The level at +10 gives the biggest jump to its spells.
::::

::::note{#blue-flame-spellblade-note-66-statues-1-caimar-1 for=66-statues-1-caimar-1}
Lightning again. The **Light Broadsword** is far stronger than your first Flash.
::::

::::note{#blue-flame-spellblade-note-66-statues-1-wolnir for=66-statues-1-wolnir}
Spears and Hail after his strings. Magic does 20% more.
::::

::::note{#blue-flame-spellblade-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
Hail and spears. Magic does 20% more, and with 48 Intelligence this is short.
::::

::::note{#blue-flame-spellblade-note-66-statues-1-demon-king for=66-statues-1-demon-king}
Spears from behind him. Magic does 20% more.
::::

::::note{#blue-flame-spellblade-note-67-statues-2-ready for=67-statues-2-ready}
You carry both elements. Ten blue and red flasks split in halves work for every fight here.
::::

::::note{#blue-flame-spellblade-note-67-statues-2-king for=67-statues-2-king}
**Light Broadsword** for the first half, spears for the second.
::::

::::note{#blue-flame-spellblade-note-67-statues-2-pontiff for=67-statues-2-pontiff}
**Light Broadsword**. The [Moon Lance](db:spells/spell-moon-lance) you get for his soul needs 40 Intelligence. It is a strong sorcery for this build.
::::

::::note{#blue-flame-spellblade-note-67-statues-2-midir for=67-statues-2-midir}
Lightning on the head again. His soul also gives [Old Moonlight](db:spells/spell-old-moonlight) (40 Intelligence), which you can cast.
::::

::::note{#blue-flame-spellblade-note-68-farm-1-darkmoon for=68-farm-1-darkmoon}
Both spells work for you, but your spears are cheaper in focus. Buy them for the list.
::::

::::note{#blue-flame-spellblade-note-69-kiln-boss for=69-kiln-boss}
**Light Broadsword**: lightning does 10% more. Spells are normal, so shoot while he walks.

:::plan
Spend red flasks in the first bar, blue ones in the second.
:::
::::

::::note{#blue-flame-spellblade-note-70-rekindled-watcher for=70-rekindled-watcher}
Magic does **20% more**. [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) after a slide.
:::plan
His strings have new ends: wait a moment before you step in with Hail.
:::
::::

::::note{#blue-flame-spellblade-note-70-rekindled-yhorm for=70-rekindled-yhorm}
Spears at his resting hand, standing at his feet. He leaves no quiet moment to charge the Storm Ruler. Run far out for his fire storm when less than half his bar is left.
::::

::::note{#blue-flame-spellblade-note-71-ending-1-next for=71-ending-1-next}
[Blue Flame](db:weapons/weapon-blue-flame) at **+10** goes with you, and so do all your spells.
::::

::::note{#blue-flame-spellblade-note-72-r2-start-guardian for=72-r2-start-guardian}
One [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) now does what a whole bar did the first time.
::::

::::note{#blue-flame-spellblade-note-72-r2-start-plan for=72-r2-start-plan}
Your gear is done. Nothing in this run changes it, so run past every chest.
::::

::::note{#blue-flame-spellblade-note-73-r2-settlement-sage for=73-r2-settlement-sage}
**Light Broadsword** or lightning as before. He has over twice his old health.
::::

::::note{#blue-flame-spellblade-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
Spears and Hail after his strings: magic does 20% more.
::::

::::note{#blue-flame-spellblade-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
**Light Broadsword**. Hail to clear the small ones.
::::

::::note{#blue-flame-spellblade-note-76-r2-graves-boss for=76-r2-graves-boss}
Hail for the demon, then cast at her only from nearby. Keep half your blue flasks.
::::

::::note{#blue-flame-spellblade-note-77-r2-farron-boss for=77-r2-farron-boss}
Magic does 20% more. Spears and Hail.
::::

::::note{#blue-flame-spellblade-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
Spears from far off, never lightning.
::::

::::note{#blue-flame-spellblade-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
**Light Broadsword**, now at +10. Keep the magic rings off.
::::

::::note{#blue-flame-spellblade-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
Spears at his hand and head. One charge of the **Storm Ruler** once a quarter of his bar is gone.
::::

::::note{#blue-flame-spellblade-note-81-r2-castle-dancer for=81-r2-castle-dancer}
**Light Broadsword**. Two cuts after the spin.
::::

::::note{#blue-flame-spellblade-note-82-r2-archives-knight for=82-r2-archives-knight}
Spears and Hail: magic does 10% more.
::::

::::note{#blue-flame-spellblade-note-82-r2-archives-princes for=82-r2-archives-princes}
**Light Broadsword** for both brothers.
::::

::::note{#blue-flame-spellblade-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
**Light Broadsword** again.
::::

::::note{#blue-flame-spellblade-note-84-r2-farm-2-darkmoon for=84-r2-farm-2-darkmoon}
[Moon Blast](db:spells/spell-moon-blast) (60 Intelligence) stays out of reach. The rest you can cast. Buy them for the list, not for the fights.
::::

::::note{#blue-flame-spellblade-note-86-r2-kiln-boss for=86-r2-kiln-boss}
**Light Broadsword** up close, spears while he walks.
::::

::::note{#blue-flame-spellblade-note-87-r3-start-wolnir for=87-r3-start-wolnir}
Spears and Hail after his strings.
::::

::::note{#blue-flame-spellblade-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
Spears and Hail. Magic does 20% more.
::::

::::note{#blue-flame-spellblade-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
**Light Broadsword**, magic rings off.
::::

::::note{#blue-flame-spellblade-note-90-r3-castle-dancer for=90-r3-castle-dancer}
**Light Broadsword**.
::::

::::note{#blue-flame-spellblade-note-90-r3-castle-knight for=90-r3-castle-knight}
Spears and Hail.
::::

::::note{#blue-flame-spellblade-note-90-r3-castle-princes for=90-r3-castle-princes}
**Light Broadsword** for both.
::::

::::note{#blue-flame-spellblade-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
**Light Broadsword**.
::::

::::note{#blue-flame-spellblade-note-92-r3-kiln-boss for=92-r3-kiln-boss}
**Light Broadsword** up close, spears while he walks. Spend every blue flask.
::::

:::step{#blue-flame-spellblade-light-sword kind=prep priority=recommended est=5m after=24-shrine-2-infuse before=24-shrine-2-altars grants="A strong second sword for every boss that shrugs off magic" ifSkipped="You cast Flash or fight on with weaker magic against eight bosses"}
### Put light on your Broadsword
1. You need **10 Strength** and **10 Dexterity**.
2. Buy a **Light Gem** from the **Shrine Handmaid** for **2,500 souls**. She sells it since the Dreamchaser's Ashes.
3. Ask **Andre** to infuse the **Broadsword**. Light should need no coal.
4. Reinforce it with ordinary stones, as far as you can. It takes none that [Blue Flame](db:weapons/weapon-blue-flame) needs.
5. Put it in the second place on the right.

It grows with Intelligence, so your levels make it stronger too. The Pilgrim Staff can go now.

Done when: the Broadsword deals lightning.
:::
