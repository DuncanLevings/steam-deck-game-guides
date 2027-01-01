---
id: dreadnought
title: "Dreadnought"
summary: "A walking rock. You turn your skin to stone, walk into the blow that should have thrown you, and bring a great hammer down on whoever gave it. Slow and simple, and very hard to knock over."
online: "From the first minute: Stone Form, Havel's Ring and a great hammer come with the class. At full strength about level 78, with the Quakestone Hammer"
sources:
  - { title: "Dreadnought, The Convergence 1.6.3 (idea; an older version). The plan itself is ours, calculated from the 2.2.1 game data and not play-tested", url: "https://www.youtube.com/watch?v=HKLGFsZ9v0c" }
  - { title: "The Convergence wiki", url: "https://the-convergence-mod.wikidot.com/" }
stages:
  - { id: early, title: "Stone and frost", from: "level 15" }
  - { id: mid, title: "Two hammers", from: "level 44" }
  - { id: late, title: "The quake", from: "level 79" }
goals:
  - id: dreadnought-vordt-hammer
    kind: item
    target: "[Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer)"
    by: "06-settlement-1"
    unlocks: "Your main weapon until the Painted World. Held in both hands it works from 20 Strength"
  - id: dreadnought-str-30
    kind: other
    target: "Strength 30"
    by: "15-wolnir"
    unlocks: "Both boss hammers in one hand, and later the Quakestone Hammer"
  - id: dreadnought-hybrid
    kind: other
    target: "Intelligence 25 and Faith 25"
    by: "58-dreg-1"
    unlocks: "Seismic Crack. Both stats also raise every hammer you carry"
  - id: dreadnought-twinkling
    kind: currency
    target: "14 **Twinkling Titanite** and a **Titanite Slab** kept for the last hammer"
    by: "57-friede"
    unlocks: "The Quakestone Hammer at +5 on the day you find it"
  - id: dreadnought-quakestone
    kind: item
    target: "**Quakestone Hammer**"
    by: "58-dreg-1"
    unlocks: "Your weapon for the rest of all three playthroughs"
  - id: dreadnought-plus-10
    kind: other
    target: "Quakestone Hammer **+10**"
    by: "65-shrine-5"
    unlocks: "About 790 attack in one hand, and the achievement for a +10 weapon"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "[Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer), dark and frost, +1 to +3", via: "step:05-vordt-trade", fallback: "Your **Stone Hammer**" }
      - { stage: mid, item: "[Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer) +4, then +5 with the maze's slab", via: "step:36-labyrinth-maze", fallback: "The same hammer at +3" }
      - { stage: late, item: "**Quakestone Hammer**, physical, +5 to +10", via: "step:57-friede-hammer", fallback: "Vordt's Great Hammer +5" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "[Stone Hammer](db:weapons/weapon-stone-hammer), physical, to +4", via: "You start with it", fallback: "Nothing else is needed" }
      - { stage: mid, item: "[Stone Hammer](db:weapons/weapon-stone-hammer) +4 for everything that shrugs off dark", via: "You start with it", fallback: "The Stone Hammer at +3" }
      - { stage: late, item: "[Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer) +5 for frost and dark", via: "step:05-vordt-trade", fallback: "The [Old King's Great Hammer](db:weapons/weapon-old-kings-great-hammer) for fire" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "**Doused Flame**, for Stone Form", via: "You start with it", fallback: "Nothing else is needed" }
      - { stage: mid, item: "[Entombed Flame](db:weapons/weapon-entombed-flame). Its skill adds defence and stamina recovery for a minute", via: "step:18-cathedral-2-entombed", fallback: "Doused Flame" }
      - { stage: late, item: "[Entombed Flame](db:weapons/weapon-entombed-flame), raised with Glimmering Dust", via: "step:18-cathedral-2-entombed", fallback: "Doused Flame" }
  - slot: Armour
    tiers:
      - { stage: early, item: "**Sunset** set, 30 weight", via: "You wear it", fallback: "Nothing else is needed" }
      - { stage: mid, item: "**Sunset** set. It leaves room for both hammers", via: "You wear it", fallback: "The **Nameless Knight** set, 28 weight" }
      - { stage: late, item: "**Sunset** set. Two hammers and the Battlemage Band together: leave off the gauntlets. One hammer: room for something heavier", via: "You wear it", fallback: "Anything under 70% load" }
  - slot: Rings
    tiers:
      - { stage: early, item: "**Havel's Ring** always, [Ring of Favor](db:rings/ring-ring-of-favor), then the [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:06-settlement-1-blind-room", fallback: "Havel's Ring alone" }
      - { stage: mid, item: "Havel's Ring, [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Ring of Favor](db:rings/ring-ring-of-favor), and the [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus) as soon as you can buy it", via: "step:51-shrine-4-shells", fallback: "The [Telekinetic Band](db:rings/ring-telekinetic-band) with a physical hammer" }
      - { stage: late, item: "Havel's Ring, [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), Shell of Asmodeus, and the [Battlemage Band](db:rings/ring-battlemage-band) for the physical hammer", via: "step:62-midir-chloranthy", fallback: "The plain Chloranthy Ring" }
---

::::play{#dreadnought-play}
- **The idea:** **Stone Form** cuts the damage you take by 30% and stops blows from staggering you, for 30 seconds. So you finish your swing while others would be thrown back.
- **Start:** choose the class **Dreadnought** and the gift **Alchemy Reagents**. You begin with the Stone Hammer, the Doused Flame, Stone Form, Warmth, heavy armour and Havel's Ring, which other builds get only in the castle.
- **Hammers are strike weapons.** They break skeletons and heavy armour. They are slow, so one good blow beats three quick ones.
- **Two hands:** tap **Y**. Your Strength counts one and a half times, for damage and for what you can lift. In the normal game that is how the second part works. To be confirmed while playing.
- **Stats:** all your hammers grow with Strength, Intelligence and Faith together. No point you spend is wasted.
- **Never take Havel's Ring off.** With it you can carry about **56** under 70% load. Without it, only 42. Rings count in that weight, and both numbers are calculated: the percentage in the equipment menu decides.
- **Infusions are not for you.** None of your hammers takes a gem. They should take resins by the game's data, but nobody has tested that for this guide.
- **Honest warning:** this plan is calculated, not played. You have no shield and no fast attack. Small quick enemies and bosses that never stand still are your worst fights, and Stone Form doesn't make you immortal: two big hits still kill.
::::

::::play{#dreadnought-play-early stage=early}
- **Hotbar:** Stone Hammer in the first right slot, Vordt's Great Hammer in the second. The flame stays left. Estus, Firebombs and resin below.
- **In a fight:** cast Stone Form **before** the enemy reaches you. It takes 500 of your 840 blue points. Then roll his swing, or take it, and answer with **one** strong blow.
- **Blue bar:** it fills by itself, in about 20 seconds from empty. So you can cast again before the old stone falls off. Put **every** flask into plain Estus.
- **Positioning and defence:** in the open, one enemy at a time. Under stone you can trade a hit with a normal soldier, never with something twice your size.
- **Bosses:** cast just outside the fog, then walk in. Cast again only while the boss walks or roars. :spoiler[Vordt] and :spoiler[Wolnir] both take more from a strike.
- **Burst attacks:** bosses here often end a long wind-up with a blast around them. Stone Form is no reason to stay for it. Step out, then come back.
- **Watch out for:** your green bar. Great hammers empty it fast, and then you can't roll.
::::

::::play{#dreadnought-play-mid stage=mid}
- **Hotbar:** Vordt's Great Hammer first, Stone Hammer second, [Entombed Flame](db:weapons/weapon-entombed-flame) left.
- **In a fight:** use the flame's skill, cast Stone Form, go in. The skill adds 15% defence and faster stamina for a minute.
- **Which hammer?** Dark hurts :spoiler[the Dancer], :spoiler[the Beheaded Knight] and :spoiler[Yhorm]. It does almost nothing to :spoiler[Lilianne and the Vessel] and little to :spoiler[Aldrich] and :spoiler[the Consumed King]. Then the Stone Hammer comes out.
- **Frost:** the big hammer fills a frost bar. When it bursts, the enemy loses about 5% of its full health at once. By the mod's numbers a frozen enemy doesn't take more damage from your other hits.
- **Positioning and defence:** stand close to big bosses and strike the legs. Your skill, **Perseverance**, plants the hammer and lets you stand through a blow. Use it against one big hit, not against a string.
- **Bosses:** from Irithyll on, blows come in strings. Stone Form stops the stagger, not the damage. Roll out after the second hit you take.
- **Second spell:** [Earthen Restoration](db:spells/spell-earthen-restoration) heals you over 5 seconds. Use it between fights and save the flask.
- **Watch out for:** grabs. Stone Form is not known to stop one. Roll when a hand reaches for you.
::::

::::play{#dreadnought-play-late stage=late}
- **Hotbar:** Quakestone Hammer first. Second, Vordt's hammer for frost, without your gauntlets, or nothing and heavier armour.
- **In a fight:** the same dance with much more behind it. Its skill, **Quake**, drives the hammer into the ground, and the strong attack then tears the earth open. Use it on groups and on bosses that are down.
- **Seismic Crack:** the one attack spell worth a slot. Use it when a boss stands still at a distance. It costs 550 blue points, so cast Stone Form first and wait.
- **Positioning and defence:** in the DLC areas never let three enemies surround you. Put your back to a wall, hit the first, roll past the second.
- **Bosses:** :spoiler[Darkeater Midir] cuts a strike by 40% except on the head, and hardly feels dark at all. :spoiler[Gael] and :spoiler[Euclus] take a third off everything. Bring patience and resin.
- **Resins:** magic for :spoiler[the Abyss Watchers and the Dragonslayer Armour], lightning or dark for :spoiler[the Soul of Cinder].
- **Later playthroughs:** enemies have about three times the health. The hammer is finished by then, so your levels go into Strength and Vigor.
- **Watch out for:** edges. A great swing carries you forward, and Stone Form doesn't stop a fall.
::::

::::bracket{#dreadnought-b-15-22 stage=early levels="15–22" after=08-settlement-3}
- **Attributes:** Vigor **17**. Nothing else yet.
- **Spells:** Stone Form and Warmth. Two slots are all you have.
- **Gear check:** [Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer) **+2** in **both** hands, Stone Hammer **+2**. Sunset set and Havel's Ring.
::::

::::bracket{#dreadnought-b-23-33 stage=early levels="23–33" after=15-wolnir}
- **Attributes:** Strength **30** first, then Vigor **20** and Endurance **13**.
- **Spells:** Stone Form and Warmth.
- **Gear check:** now the big hammer fits in one hand too. Stone Hammer **+3**. [Ring of Favor](db:rings/ring-ring-of-favor) and [Chloranthy Ring](db:rings/ring-chloranthy-ring) on.
::::

::::bracket{#dreadnought-b-34-43 stage=early levels="34–43" after=24-shrine-2}
- **Attributes:** Intelligence **16**, Faith **14**.
- **Spells:** Stone Form and [Boulder Throw](db:spells/spell-boulder-throw), to call single enemies.
- **Gear check:** Vordt's Great Hammer **+3**, Stone Hammer **+4**. Each uses its own stone: Scales for the big one, Twinkling for yours.
::::

::::bracket{#dreadnought-b-44-56 stage=mid levels="44–56" after=40-shrine-3}
- **Attributes:** Intelligence **18**, Faith **18**, Vigor **24**, Endurance **16**.
- **Spells:** Stone Form and [Earthen Restoration](db:spells/spell-earthen-restoration).
- **Gear check:** Stone Hammer **+4**, and no higher. The maze's **Titanite Slab** is for Vordt's Great Hammer.
::::

::::bracket{#dreadnought-b-57-70 stage=mid levels="57–70" after=46-archdragon-1}
- **Attributes:** Intelligence **22**, Faith **22**, Attunement **18**, Vigor **26**.
- **Spells:** a third slot opens at 18 Attunement. Add [Great Boulder Throw](db:spells/spell-great-boulder-throw).
- **Gear check:** Vordt's Great Hammer **+5**, about 490 attack. Keep all Twinkling Titanite from the castle on.
::::

::::bracket{#dreadnought-b-71-79 stage=mid levels="71–79" after=58-dreg-1}
- **Attributes:** Intelligence **25**, Faith **25**, Vigor **29**.
- **Spells:** [Seismic Crack](db:spells/spell-seismic-crack) takes the boulder's place.
- **Gear check:** **Quakestone Hammer +5**, about 610 attack in one hand.
::::

::::bracket{#dreadnought-b-80-92 stage=late levels="80–92" after=66-statues-1}
- **Attributes:** Strength **37**, Vigor **33**, Endurance **18**.
- **Spells:** Stone Form, Earthen Restoration, Seismic Crack.
- **Gear check:** the hammer at **+10**, about 790 attack. [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3) on.
::::

::::bracket{#dreadnought-b-93-105 stage=late levels="93–105" after=71-ending-1}
- **Attributes:** Strength **44**, Vigor **37**, Endurance **20**.
- **Spells:** the same three.
- **Gear check:** nothing new to buy. Ember and resins for the last fights.
::::

::::bracket{#dreadnought-b-106-115 stage=late levels="106–115" after=86-r2-kiln}
- **Attributes:** Strength **50**, Vigor **40**, Vitality **21**.
- **Spells:** the same three.
- **Gear check:** Quakestone Hammer **+10**. Vigor stops here.
::::

::::bracket{#dreadnought-b-116-121 stage=late levels="116–121" after=92-r3-kiln}
- **Attributes:** Strength **54**, Endurance **22**.
- **Spells:** the same three.
- **Gear check:** about 880 attack in one hand, over 1,000 in two.
::::

::::loot{#dreadnought-loot-1 from=00-setup to=08-settlement-3}
- **Look for:** **Titanite Scales** for the big hammer and **Twinkling Titanite** for your own.
- **Equip if found:** [Vordt's Great Hammer](step:05-vordt-trade) and the [Ring of Favor](step:06-settlement-1-blind-room).
- **Swap when:** you own the big hammer. Hold it in both hands until you have 30 Strength.
- **Keep:** ordinary **Titanite Shards**. Your hammers never need them, but the altars of the giants and the wolf take them.
::::

::::loot{#dreadnought-loot-2 from=09-shrine-1 to=23-watchers}
- **Look for:** **Glimmering Dust** for the flame, and every geomancy tome for Morax.
- **Equip if found:** the [Chloranthy Ring](step:11-woods-flooded), the [Entombed Flame](step:18-cathedral-2-entombed) and the [Telekinetic Band](step:22-farron-3-band).
- **Swap when:** you hold the Stone Hammer: the Telekinetic Band adds 10% to physical damage only.
- **Badge:** the [Clan of Giants](step:10-road-clan) badge adds 5% to every weapon attack. Your own badge collects Glimmering Dust instead. Wear the giants' at bosses.
::::

::::loot{#dreadnought-loot-3 from=24-shrine-2 to=40-shrine-3}
- **Look for:** one **Titanite Slab** in the maze, and **Vertebra Shackles** for Seismic Crack.
- **Equip if found:** the [Stone Clutch Ring](step:35-capital-clutch), for the Stone Hammer only. You also take more damage with it, so never at a boss you don't know.
- **Swap when:** a boss resists dark. Then take the Stone Hammer and the physical rings.
- **Keep:** the **Old King's** and **Yhorm's** weapons in the box. Their stones would come out of your main hammer.
::::

::::loot{#dreadnought-loot-4 from=41-dancer to=57-friede}
- **Look for:** all **Twinkling Titanite** and a second **Titanite Slab**. Castle and mountain hold more than the 14 you need.
- **Equip if found:** the [Battlemage Band](step:44-castle-2-altar), then the [Shell of Asmodeus](step:51-shrine-4-shells).
- **Swap when:** you find the [Quakestone Hammer](step:57-friede-hammer). Even at +0 it beats the Stone Hammer by far.
- **Keep:** the **Remains** of every size. The hammer's last five levels are paid with them.
::::

::::loot{#dreadnought-loot-5 from=58-dreg-1 to=71-ending-1}
- **Look for:** **Champion's Remains** for the last Metallic stone.
- **Equip if found:** the [Chloranthy Ring+3](step:62-midir-chloranthy).
- **Swap when:** nothing. The hammer stays.
- **Second Stone Hammer:** the one in the swamp city is the same as yours. Leave it.
::::

::::loot{#dreadnought-loot-6 from=72-r2-start to=86-r2-kiln}
- **Look for:** nothing for your body. Souls go into levels and the shared lists.
- **Equip if found:** the [Life Ring+1](step:72-r2-start-ring) in place of a damage ring, when a boss kills you too fast, and the plain [Ring of Steel Protection](step:46-archdragon-1-steel) against plain steel. Its +1 version protects less: 12% against 25%.
- **Swap when:** you want fire: the **Rekindled Yhorm's Machete** needs 35 Strength and **15 Dexterity**, so ten points only to hold it. Not worth it.
::::

::::loot{#dreadnought-loot-7 from=87-r3-start to=92-r3-kiln}
- **Look for:** the way to the last boss.
- **Equip if found:** nothing new. Your gear is final.
- **Swap when:** a boss resists strikes. Then change the resin, not the hammer.
::::

::::note{#dreadnought-note-01-cemetery-character for=01-cemetery-character}
Choose the **Dreadnought** and the gift **Alchemy Reagents**. You start with Stone Form, Warmth, the Stone Hammer and Havel's Ring.
::::

::::note{#dreadnought-note-01-cemetery-boss for=01-cemetery-boss}
**Stone Hammer** in both hands. Every plain blow loses a tenth here, so no weapon of yours is better.

:::plan
Cast **Stone Form** just outside the fog. Stay close at its side and strike after the heavy slam with both paws. Cast again during the long breath, once you are beside it.
:::
::::

::::note{#dreadnought-note-02-firelink-spells for=02-firelink-spells}
Buy none of these for fighting. Your own two spells are better than all five.
::::

::::note{#dreadnought-note-02-firelink-badges for=02-firelink-badges}
Keep **Stray Wanderers** on, your class's badge. It collects **Glimmering Dust** for your flame.
::::

::::note{#dreadnought-note-02-firelink-smith for=02-firelink-smith}
Your Stone Hammer needs **Twinkling Titanite**, not shards: 2, 3, 4 and 5. Keep the shards for the covenant altars.
::::

::::note{#dreadnought-note-05-vordt-boss for=05-vordt-boss}
Stone Hammer. Strike does 10% more here.

:::plan
Cast before the fog. Stay at his back legs, one blow after each swing. Recast while he breathes away from you, and never stand in the ice he leaves.
:::
::::

::::note{#dreadnought-note-05-vordt-trade for=05-vordt-trade}
Do this **first of all**, before any level. The hammer needs 30 Strength, but in **both hands** your 25 is enough.
::::

::::note{#dreadnought-note-05-vordt-spend for=05-vordt-spend}
**2 Titanite Scales** make Vordt's Great Hammer **+1**, and 2 Twinkling do the same for your own. Then Vigor.
::::

::::note{#dreadnought-note-09-shrine-1-weapon for=09-shrine-1-weapon}
Your hammers don't compete: **Scales** go into Vordt's, **Twinkling** into the Stone Hammer. Both can be at **+2** today. Keep your shards.
::::

::::note{#dreadnought-note-09-shrine-1-infuse for=09-shrine-1-infuse}
None of your hammers takes a gem, so buy none. Only test one cheap resin on the **Stone Hammer** here, then tick this.
::::

::::note{#dreadnought-note-09-shrine-1-tool for=09-shrine-1-tool}
The flame comes last. You cast Stone Form, and its 30% is a fixed number. Keep the **Glimmering Dust** for the Entombed Flame.
::::

::::note{#dreadnought-note-12-sage-boss for=12-sage-boss}
Vordt's Great Hammer. Dark isn't cut here.

:::plan
**Stone Form** keeps his small bolts from stopping you. Walk through them, strike once, and look for where he appears next.
:::
::::

::::note{#dreadnought-note-13-yoel-kit for=13-yoel-kit}
Your hammers are just what the skeletons below hate. Stone Hammer to **+3** with 4 Twinkling, if you have them.
::::

::::note{#dreadnought-note-15-wolnir-boss for=15-wolnir-boss}
**Vordt's Great Hammer** in both hands. Its dark isn't cut, so it does a little more than the Stone Hammer, although a strike does 20% more here.

:::plan
Cast **Stone Form** before you go in and again after each burst he makes. It keeps you on your feet in his strings, but a burst still hurts, so walk out of those.
:::
::::

::::note{#dreadnought-note-16-caimar-boss for=16-caimar-boss}
**Vordt's Great Hammer**: he takes 15% more from dark, and 20% less from a plain strike.

:::plan
Strike when he **circles** after a string, not when he jumps back. Don't hit during his stomp: he hardly feels it then. Use that time to cast Stone Form again.
:::
::::

::::note{#dreadnought-note-18-cathedral-2-entombed for=18-cathedral-2-entombed}
Yours. Put it in the left hand. Its skill raises defence by 15% and your stamina recovery for a minute, and it casts geomancy like the old one.
::::

::::note{#dreadnought-note-19-deacons-boss for=19-deacons-boss}
Put **Charcoal Pine Resin** on the **Stone Hammer**: fire does 20% more, and dark loses a fifth.

:::plan
Kill a deacon or leave him, because wounded ones heal. Walk in under Stone Form and swing where the glowing one stands.
:::
::::

::::note{#dreadnought-note-21-farron-2-knight for=21-farron-2-knight}
**Stone Hammer**. Dark loses a third here, a plain strike almost nothing.

:::plan
Strike once in each opening and no more. Always keep stamina for two rolls: his dark hand takes half your health, stone or not.
:::
::::

::::note{#dreadnought-note-22-farron-3-demon for=22-farron-3-demon}
**Vordt's Great Hammer**: dark loses a quarter, a strike a fifth, other plain blows 40%. Expect a long fight.

:::plan
Strike his feet from behind and run out when he jumps. Stone Form doesn't keep you on the bridge, so stay away from the edge.
:::
::::

::::note{#dreadnought-note-22-farron-3-mound for=22-farron-3-mound}
Wear this badge now and then. Its **Vertebra Shackles** buy Seismic Crack later: you need **10**.
::::

::::note{#dreadnought-note-23-watchers-boss for=23-watchers-boss}
**Stone Hammer**, with the Telekinetic Band. They take only half of the dark. **Pale Pine Resin** adds the magic they hate, if you have one.
::::

::::note{#dreadnought-note-23-watchers-trade for=23-watchers-trade}
This sword isn't for you. It's only for the list, so let it wait and buy levels with the 10,000 souls.
::::

::::note{#dreadnought-note-24-shrine-2-weapon for=24-shrine-2-weapon}
Vordt's Great Hammer goes to **+3** with 9 Scales in all, the Stone Hammer to **+4** with 14 Twinkling. Stop there and keep every later Twinkling stone.
::::

::::note{#dreadnought-note-24-shrine-2-morax for=24-shrine-2-morax}
Your first purchase here: **Boulder Throw**, 3,000. It needs no stats and brings single enemies to you. Toxic Mist can wait.
::::

::::note{#dreadnought-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Nothing to infuse. Tick this and go on.
::::

::::note{#dreadnought-note-26-lake-1-demon for=26-lake-1-demon}
**Vordt's Great Hammer**: neither dark nor a strike is cut, and it has far more attack than the Stone Hammer. Put on your best ring against fire.

:::plan
Stay behind the legs. Run out at the slow, high wind-up: the slam ends in a great fire blast. Strike after it.
:::
::::

::::note{#dreadnought-note-28-lake-3-boss for=28-lake-3-boss}
**Vordt's Great Hammer** in both hands still does most. Dark loses a fifth, a plain strike a tenth. Never fire.

:::plan
When he slams three times, leave and wait for the **fourth** burst before you go back in.
:::
::::

::::note{#dreadnought-note-28-lake-3-trade-2 for=28-lake-3-trade-2}
It fits your stats, but it eats the same **Scales** as your main hammer. Buy it for the list and leave it at +0.
::::

::::note{#dreadnought-note-32-irithyll-4-handin for=32-irithyll-4-handin}
Your hammers can't use **Large Titanite Shards**. Spend on levels here.
::::

::::note{#dreadnought-note-36-labyrinth-maze for=36-labyrinth-maze}
This **Titanite Slab** is for **Vordt's Great Hammer**: +5, as soon as it is +4.
::::

::::note{#dreadnought-note-37-yhorm-boss for=37-yhorm-boss}
**Vordt's Great Hammer** does most of the work: dark does 20% more. Carry the **Storm Ruler** in the second slot.

:::plan
Hit the resting hand, then the head. Use the Storm Ruler **once**, when he has lost a fifth of his health, to bring him down. Then back to the hammer. Leave the head early: fire bursts there.
:::
::::

::::note{#dreadnought-note-37-yhorm-trade for=37-yhorm-trade}
Not for you: it needs 10 Dexterity. Buy it only for the list, when souls are spare.
::::

::::note{#dreadnought-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
**Stone Hammer** with **Charcoal Pine Resin**: fire does 20% more. Dark loses a quarter, and frost does nothing to it. Aim at the head, never the legs.
::::

::::note{#dreadnought-note-39-aldrich-boss for=39-aldrich-boss}
**Stone Hammer**. He takes 40% off dark. **Gold Pine Resin** helps: lightning does 15% more.

:::plan
Stay within a few steps of his **front**, so he doesn't cast. Never behind him. When he sinks, keep running, because he comes up under you.
:::
::::

::::note{#dreadnought-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: Earthen Restoration, then levels. All other schools can wait for the rematches. Keep one champion soul for the Shell of Asmodeus.
::::

::::note{#dreadnought-note-40-shrine-3-fire for=40-shrine-3-fire}
Buy **Earthen Restoration** first. You have the 15 Intelligence and Faith for it. Great Boulder Throw is next, the rest is for the list.
::::

::::note{#dreadnought-note-40-shrine-3-weapon for=40-shrine-3-weapon}
Don't put the slab into the Stone Hammer. Vordt's Great Hammer gets it once it is +4. A Scale or two may still be missing until the castle.
::::

::::note{#dreadnought-note-40-shrine-3-altar-mound for=40-shrine-3-altar-mound}
Get **Seismic Crack** here. You need 25 Intelligence and Faith to cast it, at about level 79, so it can wait until then.
::::

::::note{#dreadnought-note-41-dancer-boss for=41-dancer-boss}
**Vordt's Great Hammer**: she takes 20% more from dark. She can't be frozen.

:::plan
Cast **Stone Form** when she walks, never when she spins. Strike once at her back, then expect one more cut than you think.
:::
::::

::::note{#dreadnought-note-42-garden-boss for=42-garden-boss}
**Stone Hammer** with your physical rings. He takes 40% off dark.

:::plan
His change at about half his health gives you the time to run out and cast **Stone Form** again.
:::
::::

::::note{#dreadnought-note-44-castle-2-boss for=44-castle-2-boss}
**Vordt's Great Hammer**: dark does 15% more. In his second part plain blows lose even more, dark doesn't.
::::

::::note{#dreadnought-note-44-castle-2-trade for=44-castle-2-trade}
You **start** with Havel's Ring, so take **Lightning Conduit** for this soul instead. Then the rematch in Part 67 has nothing left to give you. Need levels first? Keep the soul and come back.
::::

::::note{#dreadnought-note-45-untended-boss for=45-untended-boss}
**Stone Hammer** for the whole fight, with your physical rings. Dark does almost nothing to either of them.

:::plan
First one: stay behind the legs and leave at the long wind-up. Second one: stay close and strike after her two cuts. Stone Form for her, because she is the quick one.
:::
::::

::::note{#dreadnought-note-46-archdragon-1-boss for=46-archdragon-1-boss}
**Vordt's Great Hammer**: dark loses a fifth, a plain strike 40%. Its frost fills fast here.
:::plan
One strike per opening, not two.
:::
::::

::::note{#dreadnought-note-47-archdragon-2-boss for=47-archdragon-2-boss}
**Vordt's Great Hammer**. Dark isn't cut for the first and does 15% more to the second.

:::plan
On the flying one, strike only the head. On the rider, one blow per opening. At about 60% of his health step well back: a burst and a storm follow.
:::
::::

::::note{#dreadnought-note-50-princes-boss for=50-princes-boss}
**Stone Hammer** with **Gold Pine Resin** and your physical rings for the elder, who cuts dark by a fifth.

:::plan
**Stone Form** helps most here: he appears beside you already swinging, and it keeps you on your feet. Recast in every quiet moment. In the second part you hit the younger one on his back. He doesn't cut dark, so change to **Vordt's Great Hammer**.
:::
::::

::::note{#dreadnought-note-51-shrine-4-ten for=51-shrine-4-ten}
Leave this open. Your **+10** weapon is the hammer you find in Part 57. Save the **Remains** and one **Slab** for it.
::::

::::note{#dreadnought-note-51-shrine-4-shells for=51-shrine-4-shells}
Take **Asmodeus** first: 12% more weapon damage, 12% cheaper swings and 12% more load.
::::

::::note{#dreadnought-note-51-shrine-4-morax for=51-shrine-4-morax}
You own **Stone Form** already. Iron Flesh makes you far heavier, so you could hardly move. Buy the others late, for the list.
::::

::::note{#dreadnought-note-51-shrine-4-gems for=51-shrine-4-gems}
Nothing here helps you fight. Do it when your levels are paid.
::::

::::note{#dreadnought-note-53-pontiff-boss for=53-pontiff-boss}
**Vordt's Great Hammer**. Dark isn't cut, a strike loses a fifth. He can't be frozen.

:::plan
Parts one and two are only half the fight. Keep **half your flasks** for part three, when he heals to full and takes up the spear. Don't strike while he heals: cast Stone Form.
:::
::::

::::note{#dreadnought-note-56-ariandel-3-boss for=56-ariandel-3-boss}
Both hammers lose about a third. **Vordt's** is still the stronger one. Add **Charcoal Pine Resin**: the man takes a tenth more fire.

:::plan
Fight the man slowly down to about a quarter of his health. Then cast Stone Form and hit with both hands: the wolf comes only near his end, and then you have it alone.
:::
::::

::::note{#dreadnought-note-57-friede-boss for=57-friede-boss}
The new **Quakestone Hammer** with **Human Pine Resin**: dark does 15% more in her first and last part, and a strike 20% more in the middle one. Vordt's hammer has less attack now.

:::plan
Under Stone Form, strike after her string ends. Don't try Seismic Crack or boulders from the front: she dashes at you.
:::
::::

::::note{#dreadnought-note-57-friede-hammer for=57-friede-hammer}
- The weapon you've been waiting for. It needs only **30 Strength**.
- Give it **14 Twinkling Titanite** and a **Titanite Slab** at once, before the fight below: **+5**.
::::

::::note{#dreadnought-note-59-dreg-2-boss for=59-dreg-2-boss}
**Quakestone Hammer** for both halves. Wear fire protection.

:::plan
Let your helper hold one demon. Strike the head when it comes down to you, and save Stone Form for the second half.
:::
::::

::::note{#dreadnought-note-61-ringed-2-stone-hammer for=61-ringed-2-stone-hammer}
You own this hammer since the first minute. Skip the drop and tick the step.
::::

::::note{#dreadnought-note-62-midir-boss for=62-midir-boss}
**Quakestone Hammer**, never the dark one: he takes 80% off dark.

:::plan
Stay in front and strike the **head**, where blows do about double. Roll his breath. Stone Form isn't enough against it.
:::
::::

::::note{#dreadnought-note-63-euclus-boss for=63-euclus-boss}
**Quakestone Hammer**. He cuts everything by about a third. Wear lightning protection.

:::plan
Stand in front of him and a little to one side. At his flank or back he **grabs** you, so strike once there and leave. During his long change, cast and heal. Don't hit.
:::
::::

::::note{#dreadnought-note-64-gael-boss for=64-gael-boss}
**Quakestone Hammer**. A strike loses 35%, a slash 45%, so yours is the better kind of weapon.

:::plan
Cast Stone Form at the start of each part. Strike once when his sword sticks in the ground. Don't wait for the cape under stone: it still hurts.
:::
::::

::::note{#dreadnought-note-65-shrine-5-plan for=65-shrine-5-plan}
Your first purchase is the hammer, then levels. Life Ring and the foreign spells are for the list.
::::

::::note{#dreadnought-note-65-shrine-5-weapon for=65-shrine-5-weapon}
This is the **Quakestone Hammer**. Your **Remains** go into it before anything else. All of its last five levels together cost **69,000** souls at Greirat's.
::::

::::note{#dreadnought-note-65-shrine-5-tool for=65-shrine-5-tool}
Skip this until the hammer is done. Both eat the same **Remains**, and your spells hardly need it.
::::

::::note{#dreadnought-note-66-statues-1-vordt for=66-statues-1-vordt}
**Quakestone Hammer**. His weakness to strikes fits it.
::::

::::note{#dreadnought-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
**Quakestone Hammer** with **Pale Pine Resin**. Leave the dark hammer in the box.
::::

::::note{#dreadnought-note-66-statues-1-caimar-1 for=66-statues-1-caimar-1}
He cuts a strike by a fifth and takes more from dark. Put **Human Pine Resin** on the Quakestone Hammer.
::::

::::note{#dreadnought-note-67-statues-2-headless for=67-statues-2-headless}
You took **Lightning Conduit** in Part 44 already? Then tick this without a fight.
::::

::::note{#dreadnought-note-67-statues-2-armour for=67-statues-2-armour}
**Quakestone Hammer** with **Pale Pine Resin**: magic does 15% more.
::::

::::note{#dreadnought-note-67-statues-2-midir for=67-statues-2-midir}
**Quakestone Hammer**, and only the head.
::::

::::note{#dreadnought-note-68-farm-1-mound for=68-farm-1-mound}
**Stone Rain** fits your stats, but Seismic Crack is cheaper to cast. Buy it for the list.
::::

::::note{#dreadnought-note-69-kiln-boss for=69-kiln-boss}
**Quakestone Hammer** with **Gold Pine** or **Human Pine Resin**. Leave fire at home.

:::plan
Cast Stone Form just before he begins a string. Strike once after it. When he starts to **heal** himself, go in and strike with both hands.
:::
::::

::::note{#dreadnought-note-70-rekindled-watcher for=70-rekindled-watcher}
**Quakestone Hammer** with **Pale Pine Resin**. Wear the best fire protection you own.
:::plan
One strike per opening, never two.
:::
::::

::::note{#dreadnought-note-70-rekindled-yhorm for=70-rekindled-yhorm}
**Quakestone Hammer** with **Gold Pine** or **Human Pine Resin**. Don't count on the Storm Ruler here.

:::plan
Stay at his feet and hit the resting hand. He never gives you peace at a distance. At 40% of his health run far out for a few seconds, and cast again there.
:::
::::

::::note{#dreadnought-note-72-r2-start-kept for=72-r2-start-kept}
Hammer, Stone Form and Havel's Ring all stay with you. Nothing of your build has to be bought again.
::::

::::note{#dreadnought-note-72-r2-start-guardian for=72-r2-start-guardian}
Same fight, more than three times the health. **Quakestone Hammer**, and Stone Form before you touch it.
::::

::::note{#dreadnought-note-72-r2-start-sword for=72-r2-start-sword}
Only for the list. You have no Dexterity for it, and its stones would be wasted.
::::

::::note{#dreadnought-note-73-r2-settlement-demon for=73-r2-settlement-demon}
A strike loses a fifth, other plain blows 40%, dark a quarter. The finished **Quakestone Hammer** still does more than Vordt's. Add **Pale Pine Resin**.
::::

::::note{#dreadnought-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
**Quakestone Hammer**: a strike does 20% more. Of all bosses in this playthrough, he suits you best.
::::

::::note{#dreadnought-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
**Quakestone Hammer** with **Charcoal** or **Gold Pine Resin**, both 20% more. Swing into the crowd.
::::

::::note{#dreadnought-note-76-r2-graves-boss for=76-r2-graves-boss}
No dark at all here. **Quakestone Hammer** and your physical rings.
::::

::::note{#dreadnought-note-77-r2-farron-boss for=77-r2-farron-boss}
**Quakestone Hammer** with **Pale Pine Resin**. Save Stone Form for the burning half.
::::

::::note{#dreadnought-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
**Charcoal Pine Resin** on the hammer, and strike the head or belly, not the legs.
::::

::::note{#dreadnought-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
**Quakestone Hammer**. Dark and magic lose 40%, so no Pale or Human Pine Resin. Stay close in front of him.
::::

::::note{#dreadnought-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
One **Storm Ruler** hit to bring him down, then the **Quakestone Hammer** with **Gold Pine Resin**. A strike loses nothing, unlike slashes and thrusts.
::::

::::note{#dreadnought-note-81-r2-castle-dancer for=81-r2-castle-dancer}
**Quakestone Hammer** with **Human Pine Resin**. She takes more from strikes and from dark.
::::

::::note{#dreadnought-note-82-r2-archives-knight for=82-r2-archives-knight}
He shrugs off some of every strike. **Human Pine Resin** adds the dark he can't cut. Count on a long fight and bring all flasks.
::::

::::note{#dreadnought-note-82-r2-archives-princes for=82-r2-archives-princes}
**Gold Pine Resin** for the elder. Recast Stone Form in every quiet moment.
::::

::::note{#dreadnought-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
**Charcoal** or **Gold Pine Resin** on the hammer. Half your flasks belong to his third part, with the spear.
::::

::::note{#dreadnought-note-84-r2-farm-2-buy for=84-r2-farm-2-buy}
Don't trade away your last **Glimmering Dust** here. The Entombed Flame needs 24 for its first four levels.
::::

::::note{#dreadnought-note-86-r2-kiln-boss for=86-r2-kiln-boss}
Same plan as the first time: **Gold Pine** or **Human Pine Resin**, one blow after each string.
::::

::::note{#dreadnought-note-87-r3-start-guardian for=87-r3-start-guardian}
You know this beast by now. Stone Form, both hands, and stay close at its side.
::::

::::note{#dreadnought-note-87-r3-start-vordt for=87-r3-start-vordt}
**Quakestone Hammer**: he takes more from strikes. In both hands it does about 1,000 attack now.
::::

::::note{#dreadnought-note-87-r3-start-wolnir for=87-r3-start-wolnir}
**Quakestone Hammer**. He is as weak to it as ever.
::::

::::note{#dreadnought-note-88-r3-lords-1-knight for=88-r3-lords-1-knight}
Plain **Quakestone Hammer**, no Human Pine Resin. Dark loses a third.
::::

::::note{#dreadnought-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
**Pale Pine Resin** once more, and fire protection for the second half.
::::

::::note{#dreadnought-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
One hit of the **Storm Ruler**, then the hammer with **Gold Pine Resin** on hand and head.
::::

::::note{#dreadnought-note-90-r3-castle-knight for=90-r3-castle-knight}
**Human Pine Resin**, and nearly all flasks as Estus. His health makes this one of your longest fights.
::::

::::note{#dreadnought-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
**Charcoal** or **Gold Pine Resin**. Cast a fresh Stone Form while he heals for his last part.
::::

::::note{#dreadnought-note-92-r3-kiln-boss for=92-r3-kiln-boss}
The last fight of the build. **Gold Pine Resin**, Stone Form, one blow at a time.
::::
