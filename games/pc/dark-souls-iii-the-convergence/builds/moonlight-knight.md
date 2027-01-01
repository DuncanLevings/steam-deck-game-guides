---
id: moonlight-knight
title: "Moonlight knight"
summary: "A fighter in armour with swords of moonlight. You wrap the blade in magic, cut in close, and send a wave of light with a charged swing. Few spells, no chasing of focus. The big sword comes near level 47. Before that, and against bosses that shrug off magic, a Claymore does the work. Planned from the game's numbers, not yet played."
sources:
  - { title: "The Convergence wiki: weapons, sorceries, classes. The plan itself is ours, calculated and not played", url: "https://the-convergence-mod.wikidot.com/" }
  - { title: "Crystal Sorcerer video for version 1.6.3. An older version, used only for the spell list", url: "https://www.youtube.com/watch?v=GSuPYpwNcL0" }
online: "Level 47 to 60, once the Moonlight Greatsword is yours and raised to +2"
stages:
  - { id: early, title: "Small moon and Claymore", from: "level 15" }
  - { id: mid, title: "Moonlight Greatsword", from: "level 44" }
  - { id: late, title: "Blessed blade", from: "level 66" }
  - { id: again, title: "Later playthroughs", from: "level 106" }
goals:
  - id: moonlight-knight-wrap
    kind: item
    target: "[Magic Weapon](db:spells/spell-magic-weapon) in use (16 Intelligence)"
    by: "05-vordt"
    unlocks: "40 more magic attack on any sword for 90 seconds"
  - id: moonlight-knight-claymore
    kind: item
    target: "A Claymore with the Light Gem"
    by: "26-lake-1"
    unlocks: "An answer to every boss that shrugs off magic"
    steps: [moonlight-knight-light-claymore]
  - id: moonlight-knight-moon
    kind: item
    target: "[Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) (16 Strength, 11 Dexterity, 26 Intelligence)"
    by: "32-irithyll-4"
    unlocks: "The sword this plan is named after"
    steps: [moonlight-knight-greatsword]
  - id: moonlight-knight-blessing
    kind: item
    target: "[Darkmoon Blade](db:spells/spell-darkmoon-blade) (40 Intelligence)"
    by: "45-untended"
    unlocks: "160 more magic attack for a minute, the strongest wrap we found"
  - id: moonlight-knight-ten
    kind: item
    target: "[Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) at +10"
    by: "69-kiln"
    unlocks: "Half again the attack it had at +0"
gear:
  - slot: Main sword
    tiers:
      - { stage: early, item: "[Moonlight Straight Sword](db:weapons/weapon-moonlight-straight-sword) at +3, no higher (10 Strength, 16 Dexterity, 15 Intelligence)", via: "You start with it", fallback: "The same sword at +2" }
      - { stage: mid, item: "[Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword), +2 at first, +5 in the castle", via: "step:moonlight-knight-greatsword", fallback: "The Light Claymore" }
      - { stage: late, item: "[Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) at +10", via: "step:65-shrine-5-weapon", fallback: "The same sword at +5" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Claymore at +3 (16 Strength, 13 Dexterity)", via: "step:03-high-wall-1-claymore", fallback: "Your straight sword alone" }
      - { stage: mid, item: "Claymore with the Light Gem, at +6", via: "step:moonlight-knight-light-claymore", fallback: "The plain Claymore with a resin" }
      - { stage: late, item: "Light Claymore at +10", via: "step:51-shrine-4-ten", fallback: "The same sword at +8" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Sorcerer's Staff at +0. It only casts your wraps", via: "You start with it", fallback: "Any staff you can hold" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Assassin clothes (weight 10), then the Fallen Knight Set if you stay under 70% load", via: "step:11-woods-grass", fallback: "Assassin clothes" }
      - { stage: late, item: "Pieces of the Lothric Knight armour (the full set weighs 48)", via: "step:44-castle-2-gate", fallback: "Fallen Knight Set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Young Dragon Ring](db:rings/ring-young-dragon-ring), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring)", via: "step:17-cathedral-1-ring", fallback: "An empty place hurts nobody" }
      - { stage: mid, item: "[Crystalline Loop](db:rings/ring-crystalline-loop), [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Shell of Anse Syen](db:rings/ring-shell-of-anse-syen)", via: "step:40-shrine-3-shells", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor) in any empty place" }
      - { stage: late, item: "[Magic Clutch Ring](db:rings/ring-magic-clutch-ring), [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3)", via: "step:51-shrine-4-shells", fallback: "[Shell of Anse Syen](db:rings/ring-shell-of-anse-syen) instead of Asmodeus. Wear one Shell at a time" }
---

::::play{#moonlight-knight-play}
- **The idea:** a knight, not a wizard. Wrap the sword in magic, step in, cut twice, step out. Spells serve the blade.
- **Start:** class **Arcane Infiltrator**, gift **Alchemy Reagents**. You begin with the [Moonlight Straight Sword](db:weapons/weapon-moonlight-straight-sword), a staff, [Magic Weapon](db:spells/spell-magic-weapon) and [Spook](db:spells/spell-spook). Magic Weapon needs **16** Intelligence and you have 15: your first point goes there. Spook needs 18.
- **Not the Blue Flame spellblade:** that one owns the same big sword but only draws it to finish something off. It shoots and wears robes. You fight with this sword all day, and your blades **can** hold weapon spells.
- **Hotbar:** moon sword first on the right, Claymore second. Staff on the left, **LB** casts the wrap.
- **The wave:** hold **RT** until the swing is fully charged. A wave of moonlight flies out. Both moon swords do it.
- **Two hands:** press **Y** before a real opening. Your Strength then counts half again.
- **Positioning and defence:** roll through the swing and stand at the enemy's side. Your armour forgives one mistake, not three.
- **Watch out for:** a wrap runs out after 90 seconds or less. Cast it at the fog door, and again behind a pillar.
::::

::::play{#moonlight-knight-play-early stage=early}
- **Hotbar:** [Moonlight Straight Sword](db:weapons/weapon-moonlight-straight-sword), then the Claymore. [Magic Weapon](db:spells/spell-magic-weapon) is your only spell in use.
- **In a fight:** wrap, two cuts, roll. Charge a wave at something that walks towards you.
- **Straight sword's skill, Stance:** hold **LT**, then **RB** breaks a guard and **RT** lunges upward.
- **Which sword?** At +3 the moon sword has about 268 attack, the plain Claymore 222. Where magic loses a quarter or more, take the Claymore with a resin.
- **Bosses, with moonlight:** :spoiler[the Watchdog, Wolnir and the Abyss Watchers]. They take extra damage from magic.
- **Bosses, with the Claymore:** :spoiler[the Crystal Sage and Caimar].
- **Watch out for:** the blades want different stones. Twinkling Titanite for the moon, ordinary for the Claymore.
::::

::::play{#moonlight-knight-play-mid stage=mid}
- **Hotbar:** [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword), Light Claymore, staff. [Great Magic Weapon](db:spells/spell-great-magic-weapon) from 30 Intelligence, [Darkmoon Blade](db:spells/spell-darkmoon-blade) from 40.
- **In a fight:** it is slow. Wait for the miss, give **one** heavy swing or two light ones, and keep stamina for the roll.
- **Skill, Moonlight Vortex:** costs focus. We haven't seen it in use, so test it on a group before a boss.
- **Which sword?** At +2 with 32 Intelligence the big one has about 361 attack, the Light Claymore at +6 about 343. So let the boss's weakness decide.
- **Bosses, with moonlight:** :spoiler[the Old Demon King, the Beheaded Knight, the Vessel and Lilianne].
- **Bosses, with light:** :spoiler[Orcus, Aldrich, the Dancer and the Consumed King].
- **Yhorm:** :spoiler[the Storm Ruler] for one collapse, the big sword for the rest.
- **Watch out for:** the sword weighs **10.5** and the Claymore 9. Take off the one you don't need when you come near 70% load.
::::

::::play{#moonlight-knight-play-late stage=late}
- **Hotbar:** [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword), Light Claymore, staff with [Darkmoon Blade](db:spells/spell-darkmoon-blade) and [Great Magic Weapon](db:spells/spell-great-magic-weapon).
- **In a fight:** [Darkmoon Blade](db:spells/spell-darkmoon-blade) lasts one minute. Cast it when the boss walks, not at the door. Then stay close for the whole minute.
- **Bosses, with moonlight:** :spoiler[the Dragonslayer Armour, Faraam, Friede, Euclus and Gael].
- **Bosses, with light:** :spoiler[the King of the Storm, both princes, Pontiff Sulyvahn, the Demon Prince, Midir and the Soul of Cinder].
- **The wrap adds magic.** On a boss that cuts magic it helps the Claymore little.
- **Watch out for:** [Magic Clutch Ring](db:rings/ring-magic-clutch-ring) makes you take 10% more damage. In close fights that adds up. [Ring of Favor](db:rings/ring-ring-of-favor) is the safe choice.
::::

::::play{#moonlight-knight-play-again stage=again}
- **Hotbar:** unchanged.
- **In a fight:** the same rhythm. Bosses have half again their health, early ones more.
- **Bosses:** the same answers as in the first playthrough.
- **Third playthrough:** run past everything between the bosses.
- **Watch out for:** the wave is for range. Up close the blade itself does the damage.
::::

::::bracket{#moonlight-knight-b-15-24 stage=early levels="15–24" after=09-shrine-1}
- **Attributes:** at level 24: Vigor **18**, Attunement **14**, Endurance **13**, Vitality **9**, Strength **12**, Dexterity **16**, Intelligence **16**, Faith **5**. Intelligence 16 first, for [Magic Weapon](db:spells/spell-magic-weapon). Then Vigor.
- **Spells:** [Magic Weapon](db:spells/spell-magic-weapon).
- **Gear check:** [Moonlight Straight Sword](db:weapons/weapon-moonlight-straight-sword) at **+2**, Claymore in your bag, [Ring of Favor](db:rings/ring-ring-of-favor).
::::

::::bracket{#moonlight-knight-b-25-33 stage=early levels="25–33" after=15-wolnir}
- **Attributes:** at level 33: Vigor **20**, Attunement **14**, Endurance **15**, Vitality **9**, Strength **16**, Dexterity **16**, Intelligence **17**, Faith **5**. Strength 16 lets you hold the Claymore in one hand. The big sword needs the same 16.
- **Spells:** the same.
- **Gear check:** moon sword and Claymore at **+3**, [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Young Dragon Ring](db:rings/ring-young-dragon-ring).
::::

::::bracket{#moonlight-knight-b-34-43 stage=early levels="34–43" after=24-shrine-2}
- **Attributes:** at level 43: Vigor **20**, Attunement **14**, Endurance **16**, Vitality **10**, Strength **16**, Dexterity **16**, Intelligence **25**, Faith **5**. Now Intelligence: it feeds the moon sword and, after the gem, the Claymore.
- **Spells:** the same.
- **Gear check:** Claymore with the **Light Gem**, [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring). All further Twinkling Titanite saved.
::::

::::bracket{#moonlight-knight-b-44-50 stage=mid levels="44–50" after=32-irithyll-4}
- **Attributes:** at level 50: Vigor **22**, Attunement **14**, Endurance **18**, Vitality **11**, Strength **16**, Dexterity **16**, Intelligence **27**, Faith **5**. Intelligence **26** before you reach the captive's tower.
- **Spells:** the same.
- **Gear check:** [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) at **+2**, Light Claymore near **+6**.
::::

::::bracket{#moonlight-knight-b-51-56 stage=mid levels="51–56" after=40-shrine-3}
- **Attributes:** at level 56: Vigor **22**, Attunement **14**, Endurance **18**, Vitality **12**, Strength **16**, Dexterity **16**, Intelligence **32**, Faith **5**. Intelligence pays more than anything else here.
- **Spells:** [Great Magic Weapon](db:spells/spell-great-magic-weapon) (30).
- **Gear check:** [Bellowing Dragoncrest Ring](db:rings/ring-bellowing-dragoncrest-ring), [Crystalline Loop](db:rings/ring-crystalline-loop), [Shell of Anse Syen](db:rings/ring-shell-of-anse-syen).
::::

::::bracket{#moonlight-knight-b-57-65 stage=mid levels="57–65" after=45-untended}
- **Attributes:** at level 65: Vigor **22**, Attunement **14**, Endurance **18**, Vitality **13**, Strength **16**, Dexterity **16**, Intelligence **40**, Faith **5**. Straight to **40** for the blessing. It adds 160 attack to a sword of about 430.
- **Spells:** [Darkmoon Blade](db:spells/spell-darkmoon-blade) (40).
- **Gear check:** [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) at **+4**, then **+5** with the maze slab.
::::

::::bracket{#moonlight-knight-b-66-78 stage=late levels="66–78" after=51-shrine-4}
- **Attributes:** at level 78: Vigor **28**, Attunement **14**, Endurance **22**, Vitality **16**, Strength **16**, Dexterity **16**, Intelligence **40**, Faith **5**. Body now: Vigor, Endurance, Vitality for armour.
- **Spells:** the same two wraps.
- **Gear check:** [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus), Light Claymore at **+8** or better.
::::

::::bracket{#moonlight-knight-b-79-92 stage=late levels="79–92" after=65-shrine-5}
- **Attributes:** at level 92: Vigor **34**, Attunement **14**, Endurance **26**, Vitality **18**, Strength **16**, Dexterity **16**, Intelligence **42**, Faith **5**. More of the same.
- **Spells:** the same.
- **Gear check:** [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) at **+8** or better.
::::

::::bracket{#moonlight-knight-b-93-105 stage=late levels="93–105" after=71-ending-1}
- **Attributes:** at level 105: Vigor **38**, Attunement **14**, Endurance **28**, Vitality **20**, Strength **16**, Dexterity **16**, Intelligence **47**, Faith **5**. Vigor first, then Intelligence.
- **Spells:** the same.
- **Gear check:** both swords at **+10**.
::::

::::bracket{#moonlight-knight-b-106-115 stage=again levels="106–115" after=86-r2-kiln}
- **Attributes:** at level 115: Vigor **40**, Attunement **14**, Endurance **30**, Vitality **22**, Strength **16**, Dexterity **16**, Intelligence **51**, Faith **5**. Vigor 40 is enough for good.
- **Spells:** the same.
- **Gear check:** [Life Ring+1](db:rings/ring-life-ring-plus-1), or the plain [Ring of Steel Protection](db:rings/ring-ring-of-steel-protection) when you want less damage.
::::

::::bracket{#moonlight-knight-b-116-121 stage=again levels="116–121" after=92-r3-kiln}
- **Attributes:** at level 121: Vigor **40**, Attunement **14**, Endurance **30**, Vitality **24**, Strength **16**, Dexterity **16**, Intelligence **55**, Faith **5**. The rest into Intelligence.
- **Spells:** the same.
- **Gear check:** nothing missing. Spend spare souls on Embers.
::::

::::loot{#moonlight-knight-loot-1 from=00-setup to=05-vordt}
- **Look for:** Twinkling Titanite for the moon sword, Titanite Shards for the Claymore.
- **Equip if found:** the [Claymore](step:03-high-wall-1-claymore), from 16 Strength, or sooner in both hands.
- **Swap when:** a boss shrugs off magic. Otherwise the moon sword stays first.
- **Keep:** **Proofs of a Concord Kept**. The big sword costs ten. The first two lie in Farron Keep.
::::

::::loot{#moonlight-knight-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** **Charcoal Pine Resin** for the Claymore.
- **Equip if found:** [Ring of Favor](step:06-settlement-1-blind-room).
- **Swap when:** the moon sword is at +3. Stop there. All later Twinkling Titanite waits for the big sword.
- **Leave:** the [Sage Ring](db:rings/ring-sage-ring). You cast one spell per fight.
::::

::::loot{#moonlight-knight-loot-3 from=10-road to=16-caimar}
- **Look for:** armour you can carry.
- **Equip if found:** the [Fallen Knight Set](step:11-woods-grass), [Chloranthy Ring](step:11-woods-flooded).
- **Swap when:** the set keeps you under 70% load. Wear half of it if the whole is too heavy.
- **Keep:** **Arcane Crystals**. Three buy one Proof.
::::

::::loot{#moonlight-knight-loot-4 from=17-cathedral-1 to=24-shrine-2}
- **Look for:** the **Dreamchaser's Ashes** for your gem, and two more Proofs in the swamp.
- **Equip if found:** [Lloyd's Sword Ring](step:17-cathedral-1-ring), [Crystalline Loop](step:21-farron-2-loop), [Watchdogs of Farron](step:22-farron-3-watchdogs) for cheaper swings.
- **Swap when:** the Loop comes. It replaces the Young Dragon Ring.
- **Leave:** [Vinheim Battlestaff](db:weapons/weapon-vinheim-battlestaff). You throw no spells that need it.
::::

::::loot{#moonlight-knight-loot-5 from=25-patches to=32-irithyll-4}
- **Look for:** Proofs. You need ten for the sword, before anything else.
- **Equip if found:** [Moonlight Greatsword](step:30-irithyll-2-darkmoon-ring), [Magic Clutch Ring](step:30-irithyll-2-clutch-ring), [Darkmoon Faithful](step:30-irithyll-2-covenant).
- **Swap when:** the big sword is at +1. The straight sword retires.
::::

::::loot{#moonlight-knight-loot-6 from=33-dungeon-1 to=40-shrine-3}
- **Look for:** the slab in the maze, for the big sword's +5.
- **Equip if found:** [Bellowing Dragoncrest Ring](step:33-dungeon-1-window), [Shell of Anse Syen](step:40-shrine-3-shells).
- **Swap when:** you own both. They replace Lloyd's Sword Ring and the Ring of Favor.
- **Keep:** all **Remains**. Greirat turns them into Metallic stones.
::::

::::loot{#moonlight-knight-loot-7 from=41-dancer to=51-shrine-4}
- **Look for:** Twinkling Titanite. By our count about 17 lie in the castle and on the mountain, enough for +4 with some left.
- **Equip if found:** [Lothric Knight armour](step:44-castle-2-gate) piece by piece, [Shell of Asmodeus](step:51-shrine-4-shells).
- **Swap when:** you own Asmodeus. It replaces Anse Syen, as you wear one Shell at a time.
- **Leave:** the second [Moonlight Straight Sword](db:weapons/weapon-moonlight-straight-sword) in the castle yard. It is for your list only.
::::

::::loot{#moonlight-knight-loot-8 from=52-moonlight to=65-shrine-5}
- **Look for:** Metallic Titanite and Remains.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy).
- **Swap when:** you have it. It replaces the old Chloranthy Ring at once.
::::

::::loot{#moonlight-knight-loot-9 from=66-statues-1 to=71-ending-1}
- **Look for:** the last Remains for +10.
- **Equip if found:** [Life Ring](step:65-shrine-5-handmaid) if a boss kills you in one hit.
- **Swap when:** a boss cuts magic by 30% or more and lightning by less. Then the Light Claymore comes first.
::::

::::loot{#moonlight-knight-loot-10 from=72-r2-start to=86-r2-kiln}
- **Look for:** two stronger rings.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring).
- **Swap when:** physical hits kill you: the plain [Ring of Steel Protection](step:46-archdragon-1-steel) replaces the Clutch ring. It cuts 25%, the +1 only 12%.
::::

::::loot{#moonlight-knight-loot-11 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing.
- **Equip if found:** nothing new.
- **Swap when:** nothing. [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3) stays on for the long runs.
::::

::::note{#moonlight-knight-note-01-cemetery-character for=01-cemetery-character}
Choose **Arcane Infiltrator** and **Alchemy Reagents**. The class starts with a small sword of moonlight.
::::

::::note{#moonlight-knight-note-01-cemetery-boss for=01-cemetery-boss}
Magic does **10% more**. Your sword alone is enough.

:::plan
Stay close at his side. Cut twice after his two-paw slam, then step away. A charged **RT** reaches him while he breathes fire.
:::
::::

::::note{#moonlight-knight-note-02-firelink-level for=02-firelink-level}
Your first point goes into **Intelligence**: 16 switches on [Magic Weapon](db:spells/spell-magic-weapon).
::::

::::note{#moonlight-knight-note-02-firelink-smith for=02-firelink-smith}
**Twinkling Titanite** goes into the [Moonlight Straight Sword](db:weapons/weapon-moonlight-straight-sword), but only to **+3**. One blue flask is enough.
::::

::::note{#moonlight-knight-note-02-firelink-badges for=02-firelink-badges}
Wear **Students of the Dragon** for now. Its Arcane Crystals buy Proofs later.
::::

::::note{#moonlight-knight-note-02-firelink-spells for=02-firelink-spells}
You don't need [Farron Dart](db:spells/spell-farron-dart) to fight. Put the 1,000 souls into a level and come back.
::::

::::note{#moonlight-knight-note-03-high-wall-1-claymore for=03-high-wall-1-claymore}
Your second sword. Keep your first 12 Titanite Shards for it.
::::

::::note{#moonlight-knight-note-05-vordt-boss for=05-vordt-boss}
Magic is normal. Cast [Magic Weapon](db:spells/spell-magic-weapon) at the door.

:::plan
Cut his back legs twice after each swing. Don't step into the ice he leaves.
:::
::::

::::note{#moonlight-knight-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
You own [Magic Weapon](db:spells/spell-magic-weapon). The other six can wait for a richer day.
::::

::::note{#moonlight-knight-note-09-shrine-1-ring for=09-shrine-1-ring}
You use one or two spells. Leave this ring until later.
::::

::::note{#moonlight-knight-note-09-shrine-1-tool for=09-shrine-1-tool}
Skip it. Your staff only casts wraps. Save the **Arcane Crystals** for Proofs.
::::

::::note{#moonlight-knight-note-09-shrine-1-weapon for=09-shrine-1-weapon}
Moon sword towards **+3** (nine Twinkling Titanite in all), Claymore to **+3** with twelve ordinary shards.
::::

::::note{#moonlight-knight-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Leave the Claymore plain. Its real gem comes in Farron Keep.
::::

::::note{#moonlight-knight-note-12-sage-boss for=12-sage-boss}
**40% off magic**. Use the **Claymore** with **Charcoal Pine Resin**: fire does 10% more. Don't cast [Magic Weapon](db:spells/spell-magic-weapon).

:::plan
Run at him as soon as he appears. Two heavy cuts, then step behind a pillar.
:::
::::

::::note{#moonlight-knight-note-12-sage-weapons for=12-sage-weapons}
Both are for spell throwers. Collect them, nothing more.
::::

::::note{#moonlight-knight-note-13-yoel-kit for=13-yoel-kit}
Neither of your swords crushes bones. Bring the **Claymore** anyway: its weight pushes skeletons back.
::::

::::note{#moonlight-knight-note-14-catacombs-swordsman for=14-catacombs-swordsman}
He is quick, so use the quick sword. [Magic Weapon](db:spells/spell-magic-weapon) first, one cut after each of his combos.
::::

::::note{#moonlight-knight-note-15-wolnir-boss for=15-wolnir-boss}
Magic does **20% more**, and plain steel loses a fifth. Moon sword with [Magic Weapon](db:spells/spell-magic-weapon).

:::plan
Circle close to him and roll into his swings. Two cuts after the last one. At any long wind-up step away: a dark burst follows.
:::
::::

::::note{#moonlight-knight-note-15-wolnir-spend for=15-wolnir-spend}
Strength **16** comes first if you still lack it.
::::

::::note{#moonlight-knight-note-16-caimar-boss for=16-caimar-boss}
He takes a quarter off magic, nothing off a slash. **Claymore**, with a resin if you have one.

:::plan
He pauses and circles after a string. Hit and heal then, not when he jumps back. His pauses get short near half health.
:::
::::

::::note{#moonlight-knight-note-17-cathedral-1-ring for=17-cathedral-1-ring}
Good for you: 15% more while your health is full. That covers the first cuts of every fight.
::::

::::note{#moonlight-knight-note-19-deacons-boss for=19-deacons-boss}
Magic loses only 10%. The moon sword's cuts clear the crowd.

:::plan
Cut only towards the one who glows red: the others heal. Keep moving, or they bury you.
:::
::::

::::note{#moonlight-knight-note-20-farron-1-hut for=20-farron-1-hut}
Neither item is for you. Take them for the list.
::::

::::note{#moonlight-knight-note-21-farron-2-knight for=21-farron-2-knight}
He takes 15% off magic and nothing off steel. Your swords come out about even, so use the quicker moon sword.

:::plan
Roll, don't block. Keep two rolls for the grab of his dark hand. Below half health give one cut instead of two.
:::
::::

::::note{#moonlight-knight-note-22-farron-3-demon for=22-farron-3-demon}
He takes 40% off steel, 25% off magic. So the moon sword wins, with [Magic Weapon](db:spells/spell-magic-weapon).

:::plan
Stay behind his legs. Cut twice after each swing, and run out when he jumps.
:::
::::

::::note{#moonlight-knight-note-23-watchers-boss for=23-watchers-boss}
Magic does **20% more**. Moon sword and [Magic Weapon](db:spells/spell-magic-weapon).

:::plan
Let the red-eyed one hold him and cut his back. In the second half, wait out the fire, then cut once.
:::
::::

::::note{#moonlight-knight-note-24-shrine-2-weapon for=24-shrine-2-weapon}
Leave the moon sword at **+3**. Save all further Twinkling Titanite. Large shards go into the **Claymore**.
::::

::::note{#moonlight-knight-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Buy a **Light Gem** now. The next step fits it.
::::

::::note{#moonlight-knight-note-24-shrine-2-altars for=24-shrine-2-altars}
Wear **Watchdogs of Farron** if you have it: every swing costs a tenth less stamina.
::::

::::note{#moonlight-knight-note-24-shrine-2-orbeck for=24-shrine-2-orbeck}
[Great Magic Weapon](db:spells/spell-great-magic-weapon) (3,000) is the one you want, at 30 Intelligence. The others are for the list.
::::

::::note{#moonlight-knight-note-26-lake-1-demon for=26-lake-1-demon}
Lightning is the only thing he doesn't cut. **Light Claymore**.

:::plan
Two cuts behind his legs, roll, repeat. When he winds up slowly and high, run out: a big fire blast follows. Hit after it.
:::
::::

::::note{#moonlight-knight-note-28-lake-3-boss for=28-lake-3-boss}
Magic does **20% more**. Moon sword and [Magic Weapon](db:spells/spell-magic-weapon).

:::plan
For his triple slam, leave and wait for the last burst. Then walk in and cut. When his bar is almost empty he blows up once more, and is weak after that.
:::
::::

::::note{#moonlight-knight-note-29-irithyll-1-staff for=29-irithyll-1-staff}
Count the **Proofs** after this lake. You should hold about five.
::::

::::note{#moonlight-knight-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
**Don't** buy the ring yet. All Proofs go into the big sword first, as the next step shows. [Darkmoon Blade](db:spells/spell-darkmoon-blade) gets the next five. The ring comes after that.
::::

::::note{#moonlight-knight-note-30-irithyll-2-covenant for=30-irithyll-2-covenant}
Keep this badge on until you own [Darkmoon Blade](db:spells/spell-darkmoon-blade). It also makes magic 5% stronger.
::::

::::note{#moonlight-knight-note-31-irithyll-3-pontiff-knight for=31-irithyll-3-pontiff-knight}
First real test for the big sword. One heavy swing after his combo, then roll. Don't try for two.
::::

::::note{#moonlight-knight-note-32-irithyll-4-moonlight for=32-irithyll-4-moonlight}
You already own it. Tick this.
::::

::::note{#moonlight-knight-note-32-irithyll-4-darkmoon-blade for=32-irithyll-4-darkmoon-blade}
Yours, but it needs **40 Intelligence**. Buy it as soon as five Proofs are in, before the ring.
::::

::::note{#moonlight-knight-note-36-labyrinth-maze for=36-labyrinth-maze}
You need no big spells, so this part is easy for you. The **Titanite Slab** is for the big sword's **+5**. Spend it on nothing else.
::::

::::note{#moonlight-knight-note-36-labyrinth-champion for=36-labyrinth-champion}
Use the wave to stay out of his reach. Leave other spells alone in here.
::::

::::note{#moonlight-knight-note-37-yhorm-boss for=37-yhorm-boss}
Magic loses nothing on him, a plain blade 40%. Big sword at his **right hand**, then his **head** when he falls.

:::plan
Charge the **Storm Ruler** once, when about a quarter of his bar is gone. Its hit brings him down. Change back to your sword, hit the head and leave: fire bursts there.
:::
::::

::::note{#moonlight-knight-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
Magic does full damage, lightning and steel don't. Big sword.
::::

::::note{#moonlight-knight-note-39-aldrich-boss for=39-aldrich-boss}
**40% off magic**. **Light Claymore**: lightning does 15% more.

:::plan
Stay within a few steps **in front** of his upper body, so that he doesn't cast. Never stand at the tail. When he sinks, keep running.
:::
::::

::::note{#moonlight-knight-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: [Shell of Anse Syen](db:rings/ring-shell-of-anse-syen), [Great Magic Weapon](db:spells/spell-great-magic-weapon), then levels to 40 Intelligence. Spells for the list wait.
::::

::::note{#moonlight-knight-note-40-shrine-3-weapon for=40-shrine-3-weapon}
The Claymore stops at **+6** here. Chunks cost 20,000, and the castle has some lying around. The big sword waits for the castle's Twinkling Titanite too.
::::

::::note{#moonlight-knight-note-40-shrine-3-tool for=40-shrine-3-tool}
Skip it, and keep the **Remains**. Greirat needs them for your sword.
::::

::::note{#moonlight-knight-note-40-shrine-3-altar-darkmoon for=40-shrine-3-altar-darkmoon}
[Darkmoon Blade](db:spells/spell-darkmoon-blade) first, then the [Darkmoon Ring](db:rings/ring-darkmoon-ring). The two items here come last. You gain little from them.
::::

::::note{#moonlight-knight-note-41-dancer-boss for=41-dancer-boss}
**30% off magic**, 10% more from lightning. **Light Claymore** in one hand, as you roll a lot.

:::plan
Her strings go on longer than they look. Wait for the real end, cut once or twice, leave.
:::
::::

::::note{#moonlight-knight-note-42-garden-boss for=42-garden-boss}
He cuts magic and steel by a fifth, but not lightning. **Light Claymore**.

:::plan
Stay close to his side, roll into the big weapon, hit after a string. Near half health run out, then watch for the dark arm.
:::
::::

::::note{#moonlight-knight-note-43-castle-1-straight for=43-castle-1-straight}
Your first sword once more, for the list. The **two Proofs** by the stairs are worth more: they go into [Darkmoon Blade](db:spells/spell-darkmoon-blade).
::::

::::note{#moonlight-knight-note-44-castle-2-boss for=44-castle-2-boss}
Magic does **10% more**, lightning less. Big sword with your best wrap.
:::plan
A long fight. Renew the wrap when he walks away. One heavy swing per opening.
:::
::::

::::note{#moonlight-knight-note-45-untended-boss for=45-untended-boss}
Big sword for both. The first, a slow demon, takes 10% **more** from magic, she only 5% less.

:::plan
Stay behind the demon's legs and leave at the long wind-up. Fight her close, and swing after her two-hit strings. Bring moss against bleeding.
:::
::::

::::note{#moonlight-knight-note-46-archdragon-1-boss for=46-archdragon-1-boss}
Magic does **15% more**, and he shrugs off steel. Big sword.
:::plan
One heavy swing per opening, not two.
:::
::::

::::note{#moonlight-knight-note-47-archdragon-2-boss for=47-archdragon-2-boss}
First half: **Light Claymore** on the head, 15% more. Second half: the big sword, as he takes 40% off lightning. Step well back from him at about half health.
::::

::::note{#moonlight-knight-note-50-princes-boss for=50-princes-boss}
**Light Claymore** all the way. The older takes 15% more from it, the younger cuts your magic by 40%.

:::plan
Cut the older one's side after his sweeps. Aim for the one on his back when they join.
:::
::::

::::note{#moonlight-knight-note-51-shrine-4-ten for=51-shrine-4-ten}
The **Claymore** gets there first, as ordinary stones are cheap. The big sword needs Metallic ones and comes later.
::::

::::note{#moonlight-knight-note-51-shrine-4-infuse for=51-shrine-4-infuse}
Use the Dagger. Your Claymore keeps its light.
::::

::::note{#moonlight-knight-note-51-shrine-4-shells for=51-shrine-4-shells}
[Shell of Asmodeus](db:rings/ring-shell-of-asmodeus) first: 12% more weapon damage, cheaper swings and a higher load. It replaces Anse Syen.
::::

::::note{#moonlight-knight-note-51-shrine-4-orbeck for=51-shrine-4-orbeck}
[Crystal Magic Weapon](db:spells/spell-crystal-magic-weapon) adds 80 for 30 seconds. [Darkmoon Blade](db:spells/spell-darkmoon-blade) adds 160 for 60. So all eight are for the list.
::::

::::note{#moonlight-knight-note-53-pontiff-boss for=53-pontiff-boss}
**30% off magic**, 10% more from lightning. **Light Claymore**.

:::plan
When his double appears, cut the double first. Later he heals to full: stand back and drink. Keep half your flasks for that third part, where he fights with sword and spear.
:::
::::

::::note{#moonlight-knight-note-56-ariandel-3-boss for=56-ariandel-3-boss}
The man takes 10% off magic, the wolf 30% off both elements. Big sword.

:::plan
Take him down slowly to a quarter of his bar. Then wrap the sword and give him everything: the wolf comes just before he dies.
:::
::::

::::note{#moonlight-knight-note-57-friede-boss for=57-friede-boss}
Magic works in full in all three parts.

:::plan
Stay near her and swing after her strings. In the middle part, cut the big man. Renew [Darkmoon Blade](db:spells/spell-darkmoon-blade) at each pause.
:::
::::

::::note{#moonlight-knight-note-59-dreg-2-boss for=59-dreg-2-boss}
Magic loses a fifth, lightning nothing. **Light Claymore** on the pair and on the prince.
::::

::::note{#moonlight-knight-note-61-ringed-2-dragon for=61-ringed-2-dragon}
He takes **40% off magic** and lightning in full, so use the **Light Claymore** on his front claws. Waves from the edge are the safe, slow way.
::::

::::note{#moonlight-knight-note-62-midir-boss for=62-midir-boss}
He takes **40% off magic**, lightning in full. **Light Claymore** at **+8** or better.

:::plan
Stand before his head and cut it twice per opening. [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3) does more here than any magic ring.
:::
::::

::::note{#moonlight-knight-note-63-euclus-boss for=63-euclus-boss}
Never light here: **60% off**. The big sword loses about a third, and that is the best you get.

:::plan
Stay in front and a little to one side. Behind him, swing once and leave, or he grabs you. Don't attack during his change. Drink then.
:::
::::

::::note{#moonlight-knight-note-64-gael-boss for=64-gael-boss}
He cuts magic by a third and steel by almost half. Big sword, [Darkmoon Blade](db:spells/spell-darkmoon-blade).

:::plan
One heavy swing after his leap. Keep stamina for two rolls at all times.
:::
::::

::::note{#moonlight-knight-note-65-shrine-5-plan for=65-shrine-5-plan}
After the Shells, all souls go into the big sword: up to **69,000** for the Metallic stones from **Greirat**. Spells come last.
::::

::::note{#moonlight-knight-note-65-shrine-5-tool for=65-shrine-5-tool}
Skip it. Spend the **Remains** in the next step.
::::

::::note{#moonlight-knight-note-65-shrine-5-weapon for=65-shrine-5-weapon}
The big sword doesn't stop at +5. With Metallic stones it goes to **+10**: about 60% more attack than at +0.
::::

::::note{#moonlight-knight-note-66-statues-1-caimar-1 for=66-statues-1-caimar-1}
**Light Claymore**. He cuts magic by a quarter.
::::

::::note{#moonlight-knight-note-66-statues-1-wolnir for=66-statues-1-wolnir}
Big sword, one heavy swing after each string. Magic does 20% more.
::::

::::note{#moonlight-knight-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
Big sword. Magic does 20% more.
::::

::::note{#moonlight-knight-note-66-statues-1-demon-king for=66-statues-1-demon-king}
Big sword. Magic does 20% more.
::::

::::note{#moonlight-knight-note-67-statues-2-ready for=67-statues-2-ready}
Carry both swords. Each fight below says which one.
::::

::::note{#moonlight-knight-note-67-statues-2-armour for=67-statues-2-armour}
Big sword. Magic does 15% more.
::::

::::note{#moonlight-knight-note-67-statues-2-king for=67-statues-2-king}
Light Claymore for the first half, big sword for the second.
::::

::::note{#moonlight-knight-note-67-statues-2-princes for=67-statues-2-princes}
**Light Claymore**.
::::

::::note{#moonlight-knight-note-67-statues-2-pontiff for=67-statues-2-pontiff}
**Light Claymore**. Half your flasks belong to the third part.
::::

::::note{#moonlight-knight-note-67-statues-2-midir for=67-statues-2-midir}
**Light Claymore** on the head. He has a quarter more health than before.
::::

::::note{#moonlight-knight-note-68-farm-1-darkmoon for=68-farm-1-darkmoon}
Neither spell beats a swing of your sword. Buy them for the list.
::::

::::note{#moonlight-knight-note-69-kiln-boss for=69-kiln-boss}
Lightning does 10% more, magic is normal. Both swords work: take the one with the higher number.

:::plan
Renew your wrap when he changes weapons. Press him when he starts to heal. Keep half your flasks for the second bar.
:::
::::

::::note{#moonlight-knight-note-70-rekindled-watcher for=70-rekindled-watcher}
Big sword, [Darkmoon Blade](db:spells/spell-darkmoon-blade). Magic does **20% more**.
:::plan
One heavy swing per opening, never two.
:::
::::

::::note{#moonlight-knight-note-70-rekindled-yhorm for=70-rekindled-yhorm}
Big sword at his resting hand. Stay at his feet: he gives you no time to charge the Storm Ruler. Run far out when less than half his bar is left and he gathers fire.
::::

::::note{#moonlight-knight-note-71-ending-1-next for=71-ending-1-next}
Both swords go with you, and every wrap. Nothing has to be built again.
::::

::::note{#moonlight-knight-note-72-r2-start-guardian for=72-r2-start-guardian}
He has over three times his old health, and your sword well over twice its old attack. One wrap should do.
::::

::::note{#moonlight-knight-note-72-r2-start-plan for=72-r2-start-plan}
Your set is done. The one thing worth a detour is the stronger ring of steel in the castle, and the route takes it.
::::

::::note{#moonlight-knight-note-73-r2-settlement-sage for=73-r2-settlement-sage}
**Light Claymore**. He still takes 40% off magic.
::::

::::note{#moonlight-knight-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
Big sword, one heavy swing after each string.
::::

::::note{#moonlight-knight-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
**Light Claymore**: 20% more, and its wide cuts clear the crowd.
::::

::::note{#moonlight-knight-note-76-r2-graves-boss for=76-r2-graves-boss}
Big sword for both.
::::

::::note{#moonlight-knight-note-77-r2-farron-boss for=77-r2-farron-boss}
Big sword. Magic does 20% more.
::::

::::note{#moonlight-knight-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
Big sword, never the light one.
::::

::::note{#moonlight-knight-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
**Light Claymore**, magic rings off.
::::

::::note{#moonlight-knight-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
Big sword at hand and head. One charge of the **Storm Ruler** once a quarter of his bar is gone.
::::

::::note{#moonlight-knight-note-81-r2-castle-dancer for=81-r2-castle-dancer}
**Light Claymore** in one hand.
::::

::::note{#moonlight-knight-note-82-r2-archives-knight for=82-r2-archives-knight}
Big sword. Magic does 10% more.
::::

::::note{#moonlight-knight-note-82-r2-archives-princes for=82-r2-archives-princes}
**Light Claymore** for both.
::::

::::note{#moonlight-knight-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
**Light Claymore**.
::::

::::note{#moonlight-knight-note-85-r2-farm-3-darkmoon for=85-r2-farm-3-darkmoon}
The [Moonlight Swordspear](db:weapons/weapon-moonlight-swordspear) looks like a sister of your sword. Buy it for the list. Your stones are spent already.
::::

::::note{#moonlight-knight-note-86-r2-kiln-boss for=86-r2-kiln-boss}
The sword with the higher attack, in both hands. Lightning has 10% on its side.
::::

::::note{#moonlight-knight-note-87-r3-start-wolnir for=87-r3-start-wolnir}
Big sword, one heavy swing after each string.
::::

::::note{#moonlight-knight-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
Big sword. Magic does 20% more.
::::

::::note{#moonlight-knight-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
**Light Claymore**, magic rings off.
::::

::::note{#moonlight-knight-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
Big sword at hand and head, one charge of the **Storm Ruler**.
::::

::::note{#moonlight-knight-note-90-r3-castle-dancer for=90-r3-castle-dancer}
**Light Claymore**.
::::

::::note{#moonlight-knight-note-90-r3-castle-knight for=90-r3-castle-knight}
Big sword.
::::

::::note{#moonlight-knight-note-90-r3-castle-princes for=90-r3-castle-princes}
**Light Claymore**.
::::

::::note{#moonlight-knight-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
**Light Claymore**.
::::

::::note{#moonlight-knight-note-92-r3-kiln-boss for=92-r3-kiln-boss}
Everything you have: Ember, wrap, both hands.
::::

:::step{#moonlight-knight-light-claymore kind=prep priority=recommended est=5m after=24-shrine-2-infuse before=24-shrine-2-altars grants="A heavy sword for every boss that shrugs off magic" ifSkipped="You fight those bosses with a plain Claymore and resin"}
### Put light on your Claymore
1. You need **16 Strength** and **13 Dexterity**.
2. Buy a **Light Gem** from the **Shrine Handmaid** for **2,500 souls**.
3. Ask **Andre** to infuse the **Claymore**. Light should need no coal.
4. Reinforce it with ordinary stones as far as you can.

At +3 and 25 Intelligence it has about 280 attack, a little less than your moon sword at +3. At +4 the two are level, and from +5 it is ahead. Use it as your main sword from then on, except where a boss is weak to magic.

Done when: the Claymore deals lightning.
:::

:::step{#moonlight-knight-greatsword kind=unlock priority=required est=5m after=30-irithyll-2-darkmoon-ring before=30-irithyll-2-tower grants="The sword this plan is named after"}
### Buy the Moonlight Greatsword first
1. Level to **16 Strength** and **26 Intelligence**. You have the 11 Dexterity.
2. Count your **Proofs of a Concord Kept**. **6** lay on your way: 2 in Farron Keep, 3 in the lake and 1 in the church.
3. Buy the missing ones from :spoiler[Yorshka] for **1,000 souls and 3 Arcane Crystals** each. Four cost 4,000 souls and 12 crystals.
4. Buy the [Moonlight Greatsword](db:weapons/weapon-moonlight-greatsword) for **10 Proofs and 4,250 souls**.
5. At Firelink, put your saved Twinkling Titanite in: **2** for +1, then **3** for +2.
6. Leave the ring and the blade spell for later. They cost 5 Proofs each.

Not enough crystals? Wear the **Darkmoon Faithful** badge in this city. One more Proof lies on the way, and about one kill in ten drops one. Come back at the end of the city.

Done when: you have the **Moonlight Greatsword**.
:::
