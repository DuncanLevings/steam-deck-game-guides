---
id: oolacile-lightblade
title: "Oolacile lightblade"
summary: "Sword and shield in one hand, sorceries of light in the other. You block, strike back, blind them with a flash and heal yourself with light. Lightning is good against most bosses here. The few that shrug it off get a cheap sword of crystal. The second half of the game brings a better blade and storms of light. Planned from the game's numbers, not yet played."
sources:
  - { title: "The Convergence wiki: weapons, sorceries, classes. The plan itself is ours, calculated and not played", url: "https://the-convergence-mod.wikidot.com/" }
  - { title: "Light Sorcerer video for version 1.6.3. An older version, used only for the order of the spells", url: "https://www.youtube.com/watch?v=ON9PU34Si-g" }
online: "From the start: the first sword is strong at once. The full set of light spells stands at level 51"
stages:
  - { id: early, title: "Eagle and flash", from: "level 12" }
  - { id: mid, title: "Guiding light", from: "level 44" }
  - { id: late, title: "Spears of light", from: "level 66" }
  - { id: again, title: "Later playthroughs", from: "level 106" }
goals:
  - id: oolacile-lightblade-flash
    kind: item
    target: "[Flash](db:spells/spell-flash) set (10 Intelligence)"
    by: "05-vordt"
    unlocks: "Lightning from range for the whole early game"
  - id: oolacile-lightblade-eagle
    kind: item
    target: "**Eagle of Light** at +4 (14 Twinkling Titanite)"
    by: "20-farron-1"
    unlocks: "Enough blade until the Sword of Guiding Light"
  - id: oolacile-lightblade-crystal
    kind: item
    target: "A Broadsword with the Crystal Gem"
    by: "28-lake-3"
    unlocks: "An answer to every boss that shrugs off lightning"
    steps: [oolacile-lightblade-crystal-sword]
  - id: oolacile-lightblade-ornaments
    kind: currency
    target: "10 of **Filianore's Spear Ornament**"
    by: "40-shrine-3"
    unlocks: "[Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) (12 Strength, 12 Dexterity, 30 Intelligence)"
    steps: [oolacile-lightblade-badge]
  - id: oolacile-lightblade-ten
    kind: item
    target: "[Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) at +10"
    by: "69-kiln"
    unlocks: "The full strength of your main weapon"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Eagle of Light**, to +4 (10 Strength, 10 Dexterity, 10 Intelligence)", via: "You start with it", fallback: "The same at the level your stones allow. Halflight sells another for 5,000" }
      - { stage: mid, item: "[Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light), +4 by the mountain", via: "step:40-shrine-3-altar-spears", fallback: "Eagle of Light at +4" }
      - { stage: late, item: "[Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) at +10", via: "step:65-shrine-5-weapon", fallback: "The same sword at +5" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Broadsword at +3, then with the Crystal Gem (10 Strength, 10 Dexterity)", via: "step:03-high-wall-1-house", fallback: "Eagle of Light alone. It is only weak against a few bosses" }
      - { stage: mid, item: "Crystal Broadsword at +6, then +8", via: "step:oolacile-lightblade-crystal-sword", fallback: "The same sword at +3" }
      - { stage: late, item: "Crystal Broadsword at +10", via: "step:51-shrine-4-ten", fallback: "The same sword at +8" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Pilgrim Staff, +1 if your Sacred Idols allow", via: "You start with it", fallback: "The same staff at +0" }
      - { stage: mid, item: "[Gold Leaf Wand](db:weapons/weapon-gold-leaf-wand) (30 Intelligence)", via: "step:18-cathedral-2-yard", fallback: "Pilgrim Staff" }
      - { stage: late, item: "[Gold Leaf Wand](db:weapons/weapon-gold-leaf-wand), +4 and further with spare Remains", via: "step:65-shrine-5-tool", fallback: "The same wand at +0. Your sword matters more" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The Oolacile Vanguard set you start in (weight 27)", via: "You wear it", fallback: "Take the gloves off if you pass 70% load" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Morne's Ring](db:rings/ring-mornes-ring), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Static Ring](db:rings/ring-static-ring)", via: "step:22-farron-3-static", fallback: "[Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring) in any empty place" }
      - { stage: mid, item: "[Static Ring](db:rings/ring-static-ring), [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring), [Shell of Gamosh-Ra](db:rings/ring-shell-of-gamosh-ra), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:40-shrine-3-shells", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor) for the Clutch ring when hits hurt too much" }
      - { stage: late, item: "[Ring of the Sun's First Born](db:rings/ring-ring-of-the-suns-first-born), [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring), [Shell of Gamosh-Ra](db:rings/ring-shell-of-gamosh-ra), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3)", via: "step:52-moonlight-sun-ring", fallback: "[Static Ring](db:rings/ring-static-ring) for the first. [Shell of Focalor](db:rings/ring-shell-of-focalor) instead of Gamosh-Ra if you cast more than you cut" }
---

::::play{#oolacile-lightblade-play}
- **The idea:** guard, strike back, and throw light when something stays away. Everything you own grows with **Intelligence**, sword and spells alike.
- **Start:** class **Oolacile Vanguard**, gift **Firebombs**. You begin at level 12 with the **Eagle of Light**, a Pilgrim Staff, [Light Channel](db:spells/spell-light-channel), [Cast Light](db:spells/spell-cast-light) and [Morne's Ring](db:rings/ring-mornes-ring). Three levels behind the others, but with a strong weapon and a heal.
- **Hotbar:** Eagle first on the right, second sword behind it. Staff on the left: **LB** casts.
- **Skill, Lion Stance:** hold **LT** to raise the shield, then **RB** thrusts from behind it and **RT** bashes with it.
- **[Cast Light](db:spells/spell-cast-light):** gives 10% more lightning damage while it burns. Cast it at the fog door, rest of the bar for [Flash](db:spells/spell-flash).
- **[Light Channel](db:spells/spell-light-channel):** draws in light to heal you, for very little focus. Try it once in a quiet place to learn how long it takes. Use it between fights and save your flasks.
- **Positioning and defence:** block small hits, roll the big ones. Fire, magic and dark go through most shields.
- **Watch out for:** lightning is your only element at first. Get the second sword ready before you need it.
::::

::::play{#oolacile-lightblade-play-early stage=early}
- **Hotbar:** [Flash](db:spells/spell-flash), [Light Channel](db:spells/spell-light-channel). [Cast Light](db:spells/spell-cast-light) before a boss. You have two slots, so it takes the place of the heal. Swap them at the bonfire.
- **In a fight:** Flash while it walks, shield up, thrust after the block, step back. Flash costs 120 focus.
- **The Eagle is strong at once:** about 190 attack at the start and 263 at +4 with 24 Intelligence. Only its stones are rare.
- **Bosses weak to light:** :spoiler[the Crystal Sage and the Deacons] take 20% more.
- **Bosses that take it in full:** :spoiler[the Watchdog, Vordt, Wolnir, Caimar, Orcus], and the Abyss Watchers a little more.
- **Bosses that cut it a little:** :spoiler[the Royal Darkwraith and the Stray Demon]. They cut everything else too.
- **Watch out for:** a hold of the shield stops your stamina from coming back quickly. Lower it between attacks.
::::

::::play{#oolacile-lightblade-play-mid stage=mid}
- **Hotbar:** [Lightfall](db:spells/spell-lightfall) (30 Intelligence), [Flash](db:spells/spell-flash), [Light Channel](db:spells/spell-light-channel). [Parallax Weapon](db:spells/spell-parallax-weapon) before long fights. It takes one of your three slots. The [Darkmoon Ring](db:rings/ring-darkmoon-ring) gives three more.
- **Main weapon:** the [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light). It has no shield. At +0 it is as strong as the Eagle at +4, so change as soon as you have it.
- **Skill, Sacred Lothric Light:** charges the blade. A heavy attack then thrusts and lets the light go.
- **[Parallax Weapon](db:spells/spell-parallax-weapon):** each hit adds 100 damage over five seconds, and it stacks. Quick cuts use it best. It asks for no better staff.
- **In a fight:** light from range, two or three cuts after a miss, then out.
- **Bosses, with light:** :spoiler[Yhorm, Aldrich, the Dancer, the Consumed King].
- **Bosses, with the Crystal Broadsword:** :spoiler[the Old Demon King, the Frigid Wyvern, the Beheaded Knight, the Vessel and Lilianne].
- **Watch out for:** the [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) makes you take 10% more damage. Leave it off while you learn a boss.
::::

::::play{#oolacile-lightblade-play-late stage=late}
- **Hotbar:** [Ritual Spears](db:spells/spell-ritual-spears) (45), [Lightfall](db:spells/spell-lightfall), [Flash](db:spells/spell-flash), [Light Channel](db:spells/spell-light-channel), [Light Shell](db:spells/spell-light-shell). You have three slots, and four from 24 Attunement. Leave the heal out first, or wear the [Darkmoon Ring](db:rings/ring-darkmoon-ring).
- **In a fight:** [Light Shell](db:spells/spell-light-shell) first: for 30 seconds hits don't interrupt you and hurt less. Stay close and cut through it.
- **Bosses, with light:** :spoiler[the King of the Storm, both princes, Pontiff Sulyvahn, Friede, the Demon Prince, Midir, Gael and the Soul of Cinder].
- **Bosses, with the Crystal Broadsword:** :spoiler[the Dragonslayer Armour, Faraam and Euclus].
- **Watch out for:** rings for lightning do nothing for the crystal sword. Change them at the door.
::::

::::play{#oolacile-lightblade-play-again stage=again}
- **Hotbar:** as before, with [Solar Zenith](db:spells/spell-solar-zenith) (50) if you like: a sun that makes your lightning stronger while it stands.
- **In a fight:** the same.
- **Bosses:** the same answers. Bosses have half again their health, early ones more.
- **Third playthrough:** run past everything between the bosses.
- **Watch out for:** keep both swords on you. The swaps are the same as before.
::::

::::bracket{#oolacile-lightblade-b-12-24 stage=early levels="12–24" after=09-shrine-1}
- **Attributes:** at level 24: Vigor **18**, Attunement **14**, Endurance **13**, Vitality **12**, Strength **12**, Dexterity **12**, Intelligence **16**, Faith **8**. Vigor first: you start with little.
- **Spells:** [Flash](db:spells/spell-flash) (10), [Light Channel](db:spells/spell-light-channel), [Cast Light](db:spells/spell-cast-light). Two fit at a time.
- **Gear check:** Eagle of Light at **+2**, [Ring of Favor](db:rings/ring-ring-of-favor), [Morne's Ring](db:rings/ring-mornes-ring). You may still be two levels behind.
::::

::::bracket{#oolacile-lightblade-b-25-33 stage=early levels="25–33" after=15-wolnir}
- **Attributes:** at level 33: Vigor **20**, Attunement **14**, Endurance **14**, Vitality **12**, Strength **12**, Dexterity **12**, Intelligence **22**, Faith **8**. Now Intelligence, for sword and Flash together.
- **Spells:** the same.
- **Gear check:** Eagle of Light at **+3**, [Chloranthy Ring](db:rings/ring-chloranthy-ring).
::::

::::bracket{#oolacile-lightblade-b-34-43 stage=early levels="34–43" after=24-shrine-2}
- **Attributes:** at level 43: Vigor **22**, Attunement **18**, Endurance **14**, Vitality **12**, Strength **12**, Dexterity **12**, Intelligence **26**, Faith **8**. Attunement 18 is your third spell slot.
- **Spells:** [Luminous Blade](db:spells/spell-luminous-blade) (25), if you can spare the souls. It is a slash of light in front of you that knocks enemies away.
- **Gear check:** Eagle of Light at **+4**, [Static Ring](db:rings/ring-static-ring), Broadsword with the **Crystal Gem**.
::::

::::bracket{#oolacile-lightblade-b-44-50 stage=mid levels="44–50" after=32-irithyll-4}
- **Attributes:** at level 50: Vigor **22**, Attunement **18**, Endurance **16**, Vitality **12**, Strength **12**, Dexterity **12**, Intelligence **31**, Faith **8**. Intelligence 30 opens the wand, the sword and the storm.
- **Spells:** [Lightfall](db:spells/spell-lightfall) (30), [Parallax Weapon](db:spells/spell-parallax-weapon) (15).
- **Gear check:** [Gold Leaf Wand](db:weapons/weapon-gold-leaf-wand) in the left hand, [Darkmoon Ring](db:rings/ring-darkmoon-ring) if you want more slots.
::::

::::bracket{#oolacile-lightblade-b-51-56 stage=mid levels="51–56" after=40-shrine-3}
- **Attributes:** at level 56: Vigor **24**, Attunement **18**, Endurance **16**, Vitality **12**, Strength **12**, Dexterity **12**, Intelligence **35**, Faith **8**. Everything into Intelligence.
- **Spells:** [Final Flash](db:spells/spell-final-flash) (30), one big bolt for 425 focus.
- **Gear check:** [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light), [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring), [Shell of Gamosh-Ra](db:rings/ring-shell-of-gamosh-ra), Crystal Broadsword at **+6**.
::::

::::bracket{#oolacile-lightblade-b-57-65 stage=mid levels="57–65" after=45-untended}
- **Attributes:** at level 65: Vigor **26**, Attunement **18**, Endurance **20**, Vitality **12**, Strength **12**, Dexterity **12**, Intelligence **38**, Faith **8**. Endurance, as the new sword has no shield and you roll more.
- **Spells:** the same.
- **Gear check:** [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) at **+2** or better, with the castle's Twinkling Titanite.
::::

::::bracket{#oolacile-lightblade-b-66-78 stage=late levels="66–78" after=51-shrine-4}
- **Attributes:** at level 78: Vigor **30**, Attunement **20**, Endurance **24**, Vitality **12**, Strength **12**, Dexterity **12**, Intelligence **41**, Faith **8**. Body first. The coming bosses hit hard.
- **Spells:** the same.
- **Gear check:** [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) at **+5**, Crystal Broadsword at **+8**.
::::

::::bracket{#oolacile-lightblade-b-79-92 stage=late levels="79–92" after=65-shrine-5}
- **Attributes:** at level 92: Vigor **35**, Attunement **24**, Endurance **24**, Vitality **12**, Strength **12**, Dexterity **12**, Intelligence **46**, Faith **8**. At 45 Intelligence the Ritual Spears open. Attunement 24 is your fourth own slot.
- **Spells:** [Ritual Spears](db:spells/spell-ritual-spears) (45), [Light Shell](db:spells/spell-light-shell) (30).
- **Gear check:** [Ring of the Sun's First Born](db:rings/ring-ring-of-the-suns-first-born), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), sword at **+8** or better.
::::

::::bracket{#oolacile-lightblade-b-93-105 stage=late levels="93–105" after=71-ending-1}
- **Attributes:** at level 105: Vigor **40**, Attunement **24**, Endurance **26**, Vitality **14**, Strength **12**, Dexterity **12**, Intelligence **50**, Faith **8**. Vigor 40 is enough for good.
- **Spells:** the same.
- **Gear check:** both swords at **+10**.
::::

::::bracket{#oolacile-lightblade-b-106-115 stage=again levels="106–115" after=86-r2-kiln}
- **Attributes:** at level 115: Vigor **40**, Attunement **26**, Endurance **28**, Vitality **14**, Strength **12**, Dexterity **12**, Intelligence **56**, Faith **8**. Only Intelligence and a little stamina are left.
- **Spells:** [Solar Zenith](db:spells/spell-solar-zenith) (50), [Light Storm](db:spells/spell-light-storm) (55).
- **Gear check:** [Life Ring+1](db:rings/ring-life-ring-plus-1) in a spare place.
::::

::::bracket{#oolacile-lightblade-b-116-121 stage=again levels="116–121" after=92-r3-kiln}
- **Attributes:** at level 121: Vigor **40**, Attunement **30**, Endurance **28**, Vitality **14**, Strength **12**, Dexterity **12**, Intelligence **58**, Faith **8**. Attunement 30 is the fifth own slot.
- **Spells:** the same.
- **Gear check:** nothing missing. Spend spare souls on Embers.
::::

::::loot{#oolacile-lightblade-loot-1 from=00-setup to=05-vordt}
- **Look for:** Twinkling Titanite for the Eagle, and **Sacred Idols**.
- **Equip if found:** the [Broadsword](step:03-high-wall-1-house), second place on the right.
- **Swap when:** nothing. The Eagle stays first for a long time.
- **Keep:** ordinary Titanite Shards for the Broadsword. The Eagle doesn't use them.
::::

::::loot{#oolacile-lightblade-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** more Twinkling Titanite.
- **Equip if found:** [Ring of Favor](step:06-settlement-1-blind-room).
- **Swap when:** your load passes 70%. Then the heavy gloves go first.
- **Leave:** other shields. Your weapon is one.
::::

::::loot{#oolacile-lightblade-loot-3 from=10-road to=16-caimar}
- **Look for:** Twinkling Titanite in the woods and the catacombs.
- **Equip if found:** [Chloranthy Ring](step:11-woods-flooded).
- **Swap when:** you have all three rings on. Morne's Ring, Favor and Chloranthy is the whole early set.
- **Leave:** the second [Morne's Ring](db:rings/ring-mornes-ring). Wearing two doesn't work.
::::

::::loot{#oolacile-lightblade-loot-4 from=17-cathedral-1 to=24-shrine-2}
- **Look for:** the **Golden Scroll**, the church's badge beside it, and the **Dreamchaser's Ashes**.
- **Equip if found:** [Gold Leaf Wand](step:18-cathedral-2-yard) from 30 Intelligence, [Spears of the Church](step:20-farron-1-spears), [Static Ring](step:22-farron-3-static), [Lloyd's Sword Ring](step:17-cathedral-1-ring) as your fourth ring until then.
- **Swap when:** the Static Ring comes. It replaces Lloyd's Sword Ring.
- **Keep:** every **Sacred Idol**. Three buy one Ornament.
::::

::::loot{#oolacile-lightblade-loot-5 from=25-patches to=32-irithyll-4}
- **Look for:** the **Oolacile Scroll** by the lake, and Large Titanite Shards.
- **Equip if found:** [Darkmoon Ring](step:30-irithyll-2-darkmoon-ring) for three more slots.
- **Swap when:** you reach 30 Intelligence. The wand replaces the Pilgrim Staff.
- **Leave:** [Blue Flame](db:weapons/weapon-blue-flame). It needs the same rare stones as your sword, and at +0 it is far weaker than the Crystal Broadsword.
::::

::::loot{#oolacile-lightblade-loot-6 from=33-dungeon-1 to=40-shrine-3}
- **Look for:** the last Ornaments, and the slab in the maze.
- **Equip if found:** [Lightning Clutch Ring](step:35-capital-roof), [Shell of Gamosh-Ra](step:40-shrine-3-shells), [Sword of Guiding Light](step:40-shrine-3-altar-spears).
- **Swap when:** you own the new sword. The Eagle goes into your bag as it is.
- **Keep:** the **Titanite Slab**. Don't spend it on the Eagle.
::::

::::loot{#oolacile-lightblade-loot-7 from=41-dancer to=51-shrine-4}
- **Look for:** Twinkling Titanite. By our count about 17 lie in the castle and on the mountain, enough for +4 with some left.
- **Equip if found:** nothing new to wear. [Pilgrim's Crook](step:44-castle-2-tearstone) only if you want faster casts.
- **Swap when:** a boss shrugs off lightning. Four of them wait in these parts.
- **Keep:** the **Ornaments** from the castle. They pay for spells later.
::::

::::loot{#oolacile-lightblade-loot-8 from=52-moonlight to=65-shrine-5}
- **Look for:** the **Scroll of Dusk**, and about ten Ornaments in the last expansion.
- **Equip if found:** [Ring of the Sun's First Born](step:52-moonlight-sun-ring), [Chloranthy Ring+3](step:62-midir-chloranthy).
- **Swap when:** the sun ring comes. It replaces the Static Ring.
- **Leave:** [Golden Censer](db:weapons/weapon-golden-censer). It makes spells cheaper, but asks for its own set of stones.
::::

::::loot{#oolacile-lightblade-loot-9 from=66-statues-1 to=71-ending-1}
- **Look for:** Remains for the sword's last levels.
- **Equip if found:** [Life Ring](step:65-shrine-5-handmaid) if single hits kill you.
- **Swap when:** a boss cuts lightning by a fifth or more. Crystal sword first then.
::::

::::loot{#oolacile-lightblade-loot-10 from=72-r2-start to=86-r2-kiln}
- **Look for:** nothing for your fights.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring).
- **Swap when:** you farm tokens: put on the badge the farm asks for.
::::

::::loot{#oolacile-lightblade-loot-11 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing.
- **Equip if found:** nothing new.
- **Swap when:** nothing. Keep both swords at hand.
::::

::::note{#oolacile-lightblade-note-01-cemetery-character for=01-cemetery-character}
Choose **Oolacile Vanguard** and **Firebombs**. Level 12 looks low, but sword, shield, staff and a heal are all in the set.
::::

::::note{#oolacile-lightblade-note-01-cemetery-boss for=01-cemetery-boss}
Lightning is neither stronger nor weaker. Leave the Firebombs: he takes 15% less from fire.

:::plan
Most of his hits are fire, which burns through a shield. Stay close at his side and roll. Two cuts after the two-paw slam.
:::
::::

::::note{#oolacile-lightblade-note-02-firelink-level for=02-firelink-level}
**Vigor** first, up to 18. Your sword is strong enough already.
::::

::::note{#oolacile-lightblade-note-02-firelink-smith for=02-firelink-smith}
**Twinkling Titanite** goes into the **Eagle of Light**. Take **one blue flask**.
::::

::::note{#oolacile-lightblade-note-02-firelink-badges for=02-firelink-badges}
You start with Halflight's badge, **Oolacile Survivors**. Keep it on: it brings **Sacred Idols**, which you need later.
::::

::::note{#oolacile-lightblade-note-02-firelink-spells for=02-firelink-spells}
None of these is yours. Go to **Halflight** instead and buy [Flash](db:spells/spell-flash) for **2,000** as soon as you have the souls.
::::

::::note{#oolacile-lightblade-note-03-high-wall-1-claymore for=03-high-wall-1-claymore}
Too heavy for you. Leave it in the bag.
::::

::::note{#oolacile-lightblade-note-05-vordt-boss for=05-vordt-boss}
Your lightning works in full.

:::plan
His weapon can be blocked, but the cold builds up through the shield. Two cuts at the back legs after each swing. Don't step into the ice he leaves.
:::
::::

::::note{#oolacile-lightblade-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
[Flash](db:spells/spell-flash) first if you still lack it. You own [Cast Light](db:spells/spell-cast-light). The rest can wait.
::::

::::note{#oolacile-lightblade-note-09-shrine-1-ring for=09-shrine-1-ring}
Not yet. You cast two spells, and this ring takes a place.
::::

::::note{#oolacile-lightblade-note-09-shrine-1-tool for=09-shrine-1-tool}
**Pilgrim Staff** to **+1** costs 3 Sacred Idols. Do that once, then save the rest: they buy Ornaments.
::::

::::note{#oolacile-lightblade-note-09-shrine-1-weapon for=09-shrine-1-weapon}
Twinkling Titanite into the **Eagle of Light**, ordinary shards into the **Broadsword** up to **+3**.
::::

::::note{#oolacile-lightblade-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Skip it. The gem you want needs ashes from Farron Keep.
::::

::::note{#oolacile-lightblade-note-12-sage-boss for=12-sage-boss}
Lightning does **20% more** to him. Your best boss so far.

:::plan
[Cast Light](db:spells/spell-cast-light) at the door. Flash him while he floats, run in, two thrusts. Nearly all his hits are magic, so roll instead of blocking.
:::
::::

::::note{#oolacile-lightblade-note-13-yoel-kit for=13-yoel-kit}
Bring the **Broadsword** too, and use the Eagle's shield bash (**LT**, then **RT**) on the skeletons.
::::

::::note{#oolacile-lightblade-note-14-catacombs-swordsman for=14-catacombs-swordsman}
Shield up, let him finish, thrust once. Lower the shield to get your stamina back.
::::

::::note{#oolacile-lightblade-note-15-wolnir-boss for=15-wolnir-boss}
Lightning works in full, while plain steel loses a fifth.

:::plan
Block a swing or two, then thrust. Any wind-up longer than a second ends in a dark burst: back off and cast [Flash](db:spells/spell-flash).
:::
::::

::::note{#oolacile-lightblade-note-16-caimar-boss for=16-caimar-boss}
Lightning in full, where magic would lose a quarter.

:::plan
More than half of each of his hits is magic, so roll. Thrust when he circles after a string. Use [Light Channel](db:spells/spell-light-channel) only if he is far off and busy.
:::
::::

::::note{#oolacile-lightblade-note-18-cathedral-2-yard for=18-cathedral-2-yard}
The [Gold Leaf Wand](db:weapons/weapon-gold-leaf-wand) is yours at **30 Intelligence**. Put it in your bag until then.
::::

::::note{#oolacile-lightblade-note-19-deacons-boss for=19-deacons-boss}
Lightning does **20% more**.

:::plan
Cut a way through the crowd and thrust only at the one who glows red. The others heal faster than you can hurt them. [Flash](db:spells/spell-flash) reaches him over their heads only when the line is clear.
:::
::::

::::note{#oolacile-lightblade-note-20-farron-1-golden-scroll for=20-farron-1-golden-scroll}
Give it to **Halflight** on your next visit. He then sells [Lightfall](db:spells/spell-lightfall) and [Luminous Blade](db:spells/spell-luminous-blade).
::::

::::note{#oolacile-lightblade-note-21-farron-2-knight for=21-farron-2-knight}
He takes 15% off lightning. Still your best choice.

:::plan
Half of each hit is dark and goes through the shield. Roll, thrust once, keep two rolls for the grab of his hand.
:::
::::

::::note{#oolacile-lightblade-note-22-farron-3-demon for=22-farron-3-demon}
He takes a quarter off lightning, but 40% off steel. Eagle and [Flash](db:spells/spell-flash). All his hits are physical and far too heavy to block.
::::

::::note{#oolacile-lightblade-note-23-watchers-boss for=23-watchers-boss}
Lightning does a little more, thrusts 10% more on top.

:::plan
Thrust from the stance while the red-eyed one holds him. Put the shield away in the second half: fire comes through it.
:::
::::

::::note{#oolacile-lightblade-note-24-shrine-2-weapon for=24-shrine-2-weapon}
**Eagle of Light** to **+4** and no further. The next level eats a slab, and that one belongs to your next sword.
::::

::::note{#oolacile-lightblade-note-24-shrine-2-tool for=24-shrine-2-tool}
Leave the staff at +1. Spend **Sacred Idols** on nothing now.
::::

::::note{#oolacile-lightblade-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Buy a **Crystal Gem** and **Giant's Coal**. The next step tells you why.
::::

::::note{#oolacile-lightblade-note-24-shrine-2-halflight for=24-shrine-2-halflight}
These two are for the list. [Lightfall](db:spells/spell-lightfall) (6,000) matters more, from 30 Intelligence.
::::

::::note{#oolacile-lightblade-note-26-lake-1-demon for=26-lake-1-demon}
Lightning is the only thing he doesn't cut.

:::plan
His swings are fire: roll, don't block. Cut behind his legs. At the slow, high wind-up run out and come back after the blast.
:::
::::

::::note{#oolacile-lightblade-note-28-lake-3-boss for=28-lake-3-boss}
**Crystal Broadsword** if it is at +4 or more: magic does 20% more to him. Otherwise stay with the Eagle.

:::plan
Leave at the triple slam and wait for the last burst. Cut while his hammer is down.
:::
::::

::::note{#oolacile-lightblade-note-28-lake-3-tomes for=28-lake-3-tomes}
The **Oolacile Scroll** is for Halflight. Buy [Parallax Weapon](db:spells/spell-parallax-weapon) today (2,500). It makes every cut count for more.
::::

::::note{#oolacile-lightblade-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
Good for you, but 25,000 souls are five levels' worth at this point. Buy [Lightfall](db:spells/spell-lightfall) first, then the ring.
::::

::::note{#oolacile-lightblade-note-30-irithyll-2-covenant for=30-irithyll-2-covenant}
Take the badge, but keep **Spears of the Church** on. You need its Ornaments more than Proofs.
::::

::::note{#oolacile-lightblade-note-31-irithyll-3-blue-flame for=31-irithyll-3-blue-flame}
For the list. It casts only soul sorceries and wants the stones your own sword needs.
::::

::::note{#oolacile-lightblade-note-32-irithyll-4-moonlight for=32-irithyll-4-moonlight}
Not your sword. Buy it for the list when souls are easy, after all your own things.
::::

::::note{#oolacile-lightblade-note-36-labyrinth-maze for=36-labyrinth-maze}
Leave [Lightfall](db:spells/spell-lightfall) unused in here. Flash and cuts are fine. Save the **Titanite Slab** for the [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light).
::::

::::note{#oolacile-lightblade-note-36-labyrinth-champion for=36-labyrinth-champion}
Flash and cuts only. Strong spells may crash the game here.
::::

::::note{#oolacile-lightblade-note-37-yhorm-boss for=37-yhorm-boss}
Lightning does **20% more**, while a plain blade loses 40%. [Flash](db:spells/spell-flash) and cuts at his **right hand**, then at his **head** when he falls.

:::plan
Charge the **Storm Ruler** once, when about a quarter of his bar is gone. Its hit brings him down. Then change back. Leave his head quickly: fire bursts there.
:::
::::

::::note{#oolacile-lightblade-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
He takes a fifth off lightning and steel. **Crystal Broadsword** at the head. Mind the ice on the ground.
::::

::::note{#oolacile-lightblade-note-39-aldrich-boss for=39-aldrich-boss}
Lightning does **15% more**.

:::plan
Stay within a few steps in front of his upper body, then he casts less. Never behind him. When he sinks, run on and use the pause for [Light Channel](db:spells/spell-light-channel).
:::
::::

::::note{#oolacile-lightblade-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) (7,500), [Shell of Gamosh-Ra](db:rings/ring-shell-of-gamosh-ra) (7,500), [Lightfall](db:spells/spell-lightfall) if missing. Then levels. All other spells wait.
::::

::::note{#oolacile-lightblade-note-40-shrine-3-sorcery for=40-shrine-3-sorcery}
Four of Halflight's five are for the list. [Light Channel](db:spells/spell-light-channel) and [Parallax Weapon](db:spells/spell-parallax-weapon) you own by now. [Teleport](db:spells/spell-teleport) is a fun way out, but a roll is cheaper.
::::

::::note{#oolacile-lightblade-note-40-shrine-3-weapon for=40-shrine-3-weapon}
**Crystal Broadsword** to **+6**. No chunks for 20,000: the castle has some. The maze's slab waits until the new sword is at **+4**.
::::

::::note{#oolacile-lightblade-note-40-shrine-3-tool for=40-shrine-3-tool}
Skip the trades. All **Remains** go to Greirat for your sword. The wand comes after that.
::::

::::note{#oolacile-lightblade-note-40-shrine-3-altar-spears for=40-shrine-3-altar-spears}
The [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) is **your next main weapon**. Take it before anything else. It needs 30 Intelligence, and the badge has brought Ornaments since Farron Keep. [Light Sentry](db:spells/spell-light-sentry) is for the list.
::::

::::note{#oolacile-lightblade-note-41-dancer-boss for=41-dancer-boss}
Lightning does **10% more**.

:::plan
Her strings go on longer than they look. Wait for the real end, cut twice, leave. Cast only when she is across the room.
:::
::::

::::note{#oolacile-lightblade-note-42-garden-boss for=42-garden-boss}
He cuts steel and magic by a fifth, but not lightning.

:::plan
Stay close to his side and cut after a string. Near half health he changes: run out, then watch for dark bolts.
:::
::::

::::note{#oolacile-lightblade-note-43-castle-1-straight for=43-castle-1-straight}
A good sword, but it needs 16 Dexterity. Your **Crystal Broadsword** does its job.
::::

::::note{#oolacile-lightblade-note-44-castle-2-boss for=44-castle-2-boss}
Lightning loses 15%, and more in his second part. Magic does **10% more**. **Crystal Broadsword**.
:::plan
Put the lightning rings away for [Ring of Favor](db:rings/ring-ring-of-favor) and [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring).
:::
::::

::::note{#oolacile-lightblade-note-45-untended-boss for=45-untended-boss}
**Crystal Broadsword** for both. The first, a slow demon, takes 10% more from it, she only 5% less. Light loses 15 to 20%.

:::plan
Stay behind the demon's legs. Fight her close: she dashes at anyone who casts from afar. Carry moss against bleeding.
:::
::::

::::note{#oolacile-lightblade-note-46-archdragon-1-boss for=46-archdragon-1-boss}
He takes a fifth off lightning, 40% off cuts, but **15% more** from magic. **Crystal Broadsword**.
::::

::::note{#oolacile-lightblade-note-47-archdragon-2-boss for=47-archdragon-2-boss}
First half: [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) on the head, 15% more. Second half: **Crystal Broadsword**, as he takes **40% off** lightning. Step well back at about half health.
::::

::::note{#oolacile-lightblade-note-50-princes-boss for=50-princes-boss}
Light for both. The older takes 15% more. The younger takes 20% off, but 40% off magic, so don't change swords.

:::plan
Cut the older one's side after his sweeps. Aim for the one on his back when they join.
:::
::::

::::note{#oolacile-lightblade-note-51-shrine-4-ten for=51-shrine-4-ten}
The **Crystal Broadsword** gets there first, as ordinary stones are cheap.
::::

::::note{#oolacile-lightblade-note-51-shrine-4-infuse for=51-shrine-4-infuse}
Use the Dagger. Your Broadsword keeps its crystal.
::::

::::note{#oolacile-lightblade-note-51-shrine-4-shells for=51-shrine-4-shells}
[Shell of Focalor](db:rings/ring-shell-of-focalor) is the other ring for you: cheaper sorceries and better flasks, no extra stamina. You can wear only one Shell, so choose between it and Gamosh-Ra.
::::

::::note{#oolacile-lightblade-note-51-shrine-4-halflight for=51-shrine-4-halflight}
You own [Lightfall](db:spells/spell-lightfall). [Luminous Blade](db:spells/spell-luminous-blade) is worth a try next: a slash of light for 300 focus. The other two are for the list.
::::

::::note{#oolacile-lightblade-note-52-moonlight-sun-ring for=52-moonlight-sun-ring}
Yours. It makes all your lightning **15% stronger**. Put it on in place of the Static Ring at once.
::::

::::note{#oolacile-lightblade-note-53-pontiff-boss for=53-pontiff-boss}
Lightning does **10% more**.

:::plan
Cut his double first. Later he heals to full: stand back and heal too. Keep half your flasks for that third part, where he fights with sword and spear.
:::
::::

::::note{#oolacile-lightblade-note-56-ariandel-3-boss for=56-ariandel-3-boss}
The man takes lightning in full, the wolf 30% less.

:::plan
Cut the man down slowly to a quarter of his bar. Then [Lightfall](db:spells/spell-lightfall) and everything else: the wolf comes just before he dies.
:::
::::

::::note{#oolacile-lightblade-note-57-friede-boss for=57-friede-boss}
Lightning does 10 to 15% more in her first and last part.

:::plan
Don't cast from far in front of her: she dashes at you. [Lightfall](db:spells/spell-lightfall) on both in the middle part. Keep a third of your flasks for the last.
:::
::::

::::note{#oolacile-lightblade-note-58-dreg-1-halflight for=58-dreg-1-halflight}
Buy both here and now: [Light Shell](db:spells/spell-light-shell) (6,000) at once, [Ritual Spears](db:spells/spell-ritual-spears) (8,000) at **45 Intelligence**.
::::

::::note{#oolacile-lightblade-note-59-dreg-2-boss for=59-dreg-2-boss}
Lightning works in full on the pair and the prince, magic loses a fifth. [Light Shell](db:spells/spell-light-shell) helps you to finish a string between two demons.
::::

::::note{#oolacile-lightblade-note-61-ringed-2-dragon for=61-ringed-2-dragon}
[Ritual Spears](db:spells/spell-ritual-spears) and [Flash](db:spells/spell-flash) from the edge. He can't be reached with the sword for long.
::::

::::note{#oolacile-lightblade-note-62-midir-boss for=62-midir-boss}
Lightning is the **only** thing he takes in full. You are the right character for this.

:::plan
Stand before his head: it takes double. Two cuts or one [Flash](db:spells/spell-flash) per opening. [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light), [Cast Light](db:spells/spell-cast-light), all lightning rings on.
:::
::::

::::note{#oolacile-lightblade-note-63-euclus-boss for=63-euclus-boss}
He takes **60% off** lightning. **Crystal Broadsword**, lightning rings off.

:::plan
Stay in front and a little to one side. Behind him, cut once and leave, or he grabs you. He throws lightning, so wear what stops it. Drink during his change.
:::
::::

::::note{#oolacile-lightblade-note-64-gael-boss for=64-gael-boss}
He cuts lightning and magic alike by a third, steel more. Use the sword with the higher number: [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light).

:::plan
Two cuts after his leap, [Light Shell](db:spells/spell-light-shell) for the second part. Keep stamina for two rolls.
:::
::::

::::note{#oolacile-lightblade-note-65-shrine-5-plan for=65-shrine-5-plan}
After the Shells, pay for the [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light): up to **69,000** for the Metallic stones from **Greirat**. The wand and the spells for the list come last.
::::

::::note{#oolacile-lightblade-note-65-shrine-5-orbeck for=65-shrine-5-orbeck}
[Final Flash](db:spells/spell-final-flash) is the one here you can use, if you passed it by until now: one strong bolt for 425 focus.
::::

::::note{#oolacile-lightblade-note-65-shrine-5-tool for=65-shrine-5-tool}
Only after the sword. The [Gold Leaf Wand](db:weapons/weapon-gold-leaf-wand) to **+4** takes 24 **Sacred Idols**. The levels after that need the same Remains as your sword.
::::

::::note{#oolacile-lightblade-note-65-shrine-5-weapon for=65-shrine-5-weapon}
Your sword doesn't stop at +5. With Metallic stones it goes to **+10**: about 520 attack with 46 Intelligence.
::::

::::note{#oolacile-lightblade-note-66-statues-1-caimar-1 for=66-statues-1-caimar-1}
Light again, in full.
::::

::::note{#oolacile-lightblade-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
Light again. Thrusts do 10% more on top.
::::

::::note{#oolacile-lightblade-note-66-statues-1-demon-king for=66-statues-1-demon-king}
**Crystal Broadsword**: magic does 20% more.
::::

::::note{#oolacile-lightblade-note-67-statues-2-ready for=67-statues-2-ready}
Carry both swords and both sets of rings. Each fight below says which.
::::

::::note{#oolacile-lightblade-note-67-statues-2-armour for=67-statues-2-armour}
**Crystal Broadsword**.
::::

::::note{#oolacile-lightblade-note-67-statues-2-king for=67-statues-2-king}
Light for the first half, **Crystal Broadsword** for the second.
::::

::::note{#oolacile-lightblade-note-67-statues-2-headless for=67-statues-2-headless}
**Crystal Broadsword**.
::::

::::note{#oolacile-lightblade-note-67-statues-2-euclus for=67-statues-2-euclus}
**Crystal Broadsword**. His soul also gives [Homing Light Soulmass](db:spells/spell-homing-light-soulmass), which you can use at 25 Intelligence.
::::

::::note{#oolacile-lightblade-note-67-statues-2-midir for=67-statues-2-midir}
Light on the head, as before. He has a quarter more health.
::::

::::note{#oolacile-lightblade-note-68-farm-1-spears for=68-farm-1-spears}
[Solar Zenith](db:spells/spell-solar-zenith) (50 Intelligence) is the better one for you: a sun that makes your lightning stronger. [Light Storm](db:spells/spell-light-storm) needs 55.
::::

::::note{#oolacile-lightblade-note-69-kiln-boss for=69-kiln-boss}
Lightning does **10% more**.

:::plan
[Cast Light](db:spells/spell-cast-light) at the door, [Light Shell](db:spells/spell-light-shell) when he takes up the curved sword. Press him when he starts to heal. Keep half your flasks for the second bar.
:::
::::

::::note{#oolacile-lightblade-note-70-rekindled-watcher for=70-rekindled-watcher}
Light does a little more, thrusts too.
::::

::::note{#oolacile-lightblade-note-70-rekindled-yhorm for=70-rekindled-yhorm}
Lightning does **20% more**. Cut his resting hand and stay at his feet. He leaves no time for the Storm Ruler. Run far out when less than half his bar is left and he gathers fire.
::::

::::note{#oolacile-lightblade-note-71-ending-1-next for=71-ending-1-next}
Both swords, the wand and all your spells go with you.
::::

::::note{#oolacile-lightblade-note-72-r2-start-guardian for=72-r2-start-guardian}
[Cast Light](db:spells/spell-cast-light), [Ritual Spears](db:spells/spell-ritual-spears), two or three cuts. He has over three times his old health, but you have grown more.
::::

::::note{#oolacile-lightblade-note-72-r2-start-plan for=72-r2-start-plan}
Your set is done. Run past every chest in this run.
::::

::::note{#oolacile-lightblade-note-73-r2-settlement-sage for=73-r2-settlement-sage}
Lightning does 20% more. A short fight.
::::

::::note{#oolacile-lightblade-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
Light in full. Keep off at his long wind-ups.
::::

::::note{#oolacile-lightblade-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
Lightning does 20% more. [Lightfall](db:spells/spell-lightfall) on the crowd.
::::

::::note{#oolacile-lightblade-note-76-r2-graves-boss for=76-r2-graves-boss}
**Crystal Broadsword** for both.
::::

::::note{#oolacile-lightblade-note-77-r2-farron-boss for=77-r2-farron-boss}
Light again, with thrusts.
::::

::::note{#oolacile-lightblade-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
**Crystal Broadsword**.
::::

::::note{#oolacile-lightblade-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
Light. Stay in front of him.
::::

::::note{#oolacile-lightblade-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
Light at hand and head. One charge of the **Storm Ruler** once a quarter of his bar is gone.
::::

::::note{#oolacile-lightblade-note-81-r2-castle-dancer for=81-r2-castle-dancer}
Light. Wait for the real end of her strings.
::::

::::note{#oolacile-lightblade-note-82-r2-archives-knight for=82-r2-archives-knight}
**Crystal Broadsword**.
::::

::::note{#oolacile-lightblade-note-82-r2-archives-princes for=82-r2-archives-princes}
Light for both.
::::

::::note{#oolacile-lightblade-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
Light. Half your flasks belong to his third part.
::::

::::note{#oolacile-lightblade-note-86-r2-kiln-boss for=86-r2-kiln-boss}
Light, with [Light Shell](db:spells/spell-light-shell) in each second part.
::::

::::note{#oolacile-lightblade-note-87-r3-start-wolnir for=87-r3-start-wolnir}
Light in full.
::::

::::note{#oolacile-lightblade-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
Light, with thrusts.
::::

::::note{#oolacile-lightblade-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
Light. Stay in front of him.
::::

::::note{#oolacile-lightblade-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
Light at hand and head: 20% more.
::::

::::note{#oolacile-lightblade-note-90-r3-castle-dancer for=90-r3-castle-dancer}
Light.
::::

::::note{#oolacile-lightblade-note-90-r3-castle-knight for=90-r3-castle-knight}
**Crystal Broadsword**.
::::

::::note{#oolacile-lightblade-note-90-r3-castle-princes for=90-r3-castle-princes}
Light for both.
::::

::::note{#oolacile-lightblade-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
Light.
::::

::::note{#oolacile-lightblade-note-92-r3-kiln-boss for=92-r3-kiln-boss}
Light, [Light Shell](db:spells/spell-light-shell) and every flask you have.
::::

:::step{#oolacile-lightblade-badge kind=prep priority=recommended est=1m after=20-farron-1-spears before=20-farron-1-alacrity grants="Your next main weapon, much sooner" ifSkipped="You buy Ornaments for 1,000 souls and 3 Sacred Idols each"}
### Wear the church's badge from here on
1. Put **Spears of the Church** in your covenant slot. It also gives you more focus than your old badge.
2. About one kill in ten now leaves one of **Filianore's Spear Ornaments**. Pick them up.
3. Keep it on until you hold **10**. They buy the [Sword of Guiding Light](db:weapons/weapon-sword-of-guiding-light) at 30 Intelligence, right at the altar here or at the third shopping visit.
4. One lies in Farron Keep and one by the lake. Two more lie in the castle, too late for the sword but good for a spell.

Done when: you wear the badge.
:::

:::step{#oolacile-lightblade-crystal-sword kind=prep priority=recommended est=5m after=24-shrine-2-infuse before=24-shrine-2-altars grants="A sword of magic for the bosses that shrug off lightning" ifSkipped="You fight those bosses with weaker lightning"}
### Put crystal on your Broadsword
1. You need **10 Strength** and **10 Dexterity**.
2. Buy **Giant's Coal** (**1,000 souls**) and a **Crystal Gem** (**2,500**) from the **Shrine Handmaid**. Give the coal to **Andre**.
3. Ask him to infuse the **Broadsword**.
4. Reinforce it with ordinary stones, as far as you can.

It grows with Intelligence, like everything you own. At +6 and 31 Intelligence it has about 264 attack, and it uses no stone your main sword wants.

Done when: the Broadsword deals magic damage.
:::
