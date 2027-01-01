---
id: blood-guard
title: "Blood Guard"
summary: "A long axe in one hand, a blade that casts blood magic in the other. You bleed enemies and drink the health back. Spending health is the price: blood spells cost your own, and a mistake right after a cast can kill you. Hard for a first game, thin until the blood book, and dark damage fails on many big bosses, so you carry a fire spear and two more swords. Planned from the game's numbers, not yet played."
sources:
  - { title: "YouTube: Blood knight, patch 1.6.3. The idea of axe and blood magic; the stat plan and the route are ours", url: "https://www.youtube.com/watch?v=PwURhEHppv4" }
  - { title: "The Convergence wiki: Blood Guard (no version given). Class and the health cost of blood spells", url: "https://the-convergence-mod.wikidot.com/blood-guard" }
online: "No plan for this version was found. Stats, weapons and order are calculated from the game's own numbers"
stages:
  - { id: early, title: "Axe and blood blade", from: "level 16" }
  - { id: blood, title: "Blood book", from: "goal:blood-guard-goal-tome" }
  - { id: full, title: "Full blood magic", from: "goal:blood-guard-goal-londor" }
  - { id: late, title: "Later playthroughs", from: "level 106" }
goals:
  - id: blood-guard-goal-spear
    kind: item
    target: "[Azure Spear](db:weapons/weapon-azure-spear), a spear of pure fire"
    by: "11-woods"
    unlocks: "An answer to everything that shrugs off dark"
    steps: []
  - id: blood-guard-goal-axe
    kind: other
    target: "Evangelist's Axe at +4"
    by: "17-cathedral-1"
    unlocks: "About a third more damage than at the start"
    steps: []
  - id: blood-guard-goal-tome
    kind: item
    target: "The blood book handed to Vyasa"
    by: "24-shrine-2"
    unlocks: "[Blood Feast](db:spells/spell-blood-feast), which keeps an enemy bleeding while you swing"
    steps: []
  - id: blood-guard-goal-blade
    kind: other
    target: "Sacrificial Blade at +6"
    by: "40-shrine-3"
    unlocks: "Every blood spell hits harder at once"
    steps: []
  - id: blood-guard-goal-londor
    kind: item
    target: "[Blood Blade](db:spells/spell-blood-blade) and [Vampiric Grasp](db:spells/spell-vampiric-grasp)"
    by: "51-shrine-4"
    unlocks: "An axe with extra dark damage, and a grab that heals"
    steps: []
  - id: blood-guard-goal-ten
    kind: other
    target: "Axe and Sacrificial Blade at +10"
    by: "67-statues-2"
    unlocks: "Nearly all the damage this build can have"
    steps: []
gear:
  - slot: "Right hand"
    tiers:
      - { stage: early, item: "[Evangelist's Axe](db:weapons/weapon-evangelists-axe), +3 on the road, +4 at the cathedral", via: "You start with it. A spare lies [by the gate](step:06-settlement-1-axe)", fallback: "None needed" }
      - { stage: blood, item: "Evangelist's Axe, +5 with your first Titanite Slab", via: "step:40-shrine-3-weapon", fallback: "The same at +4. It is about a twentieth weaker" }
      - { stage: full, item: "Evangelist's Axe, +10 after the rematches", via: "step:67-statues-2-spend", fallback: "The same at +5 or +7" }
      - { stage: late, item: "Evangelist's Axe +10", via: "step:67-statues-2-spend", fallback: "The same at +5 or +7" }
  - slot: "Second right-hand place"
    tiers:
      - { stage: early, item: "[Azure Spear](db:weapons/weapon-azure-spear) (fire; 12 Dexterity, 15 Intelligence, 15 Faith)", via: "step:11-woods-flooded", fallback: "The axe with a Charcoal Pine Resin" }
      - { stage: blood, item: "[Azure Spear](db:weapons/weapon-azure-spear), or [Jade Sword](db:weapons/weapon-jade-sword) where magic is right", via: "step:11-woods-arch", fallback: "The spear alone" }
      - { stage: full, item: "[Azure Spear](db:weapons/weapon-azure-spear) +4 and [Sunlight Straight Sword](db:weapons/weapon-sunlight-straight-sword) +3 (lightning; 12 Strength, 12 Dexterity, 16 Faith)", via: "step:40-shrine-3-altar-sunlight", fallback: "[Silver Knight Sword](db:weapons/weapon-silver-knight-sword), from a chest in Irithyll" }
      - { stage: late, item: "[Azure Spear](db:weapons/weapon-azure-spear) +5, more if stones are left", via: "step:86-r2-kiln-trades", fallback: "The same at +4" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "[Sacrificial Blade](db:weapons/weapon-sacrificial-blade), +1 or +2", via: "You start with it. Andre [raises it](step:09-shrine-1-tool)", fallback: "None needed. You start with it" }
      - { stage: blood, item: "Sacrificial Blade, +4, then +6", via: "step:40-shrine-3-tool", fallback: "The same at +4" }
      - { stage: full, item: "Sacrificial Blade, +10 after the rematches", via: "step:65-shrine-5-tool", fallback: "The same at +8" }
      - { stage: late, item: "Sacrificial Blade +10", via: "step:65-shrine-5-tool", fallback: "The same at +8" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "The set you start in, or any light pieces that keep you under 70% load", via: "You wear it", fallback: "None needed" }
      - { stage: full, item: "The heaviest pieces that still keep you under 70% with your two weapons and the blade", via: "What you own by then", fallback: "What you wear now" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Deep Ring](db:rings/ring-deep-ring) (you start with it), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring), then [Nether Ring](db:rings/ring-nether-ring)", via: "step:15-wolnir-nether", fallback: "[Sage Ring](db:rings/ring-sage-ring) for a missing one" }
      - { stage: blood, item: "[Ring of Manus](db:rings/ring-ring-of-manus), [Nether Ring](db:rings/ring-nether-ring), [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:30-irithyll-2-manus-ring", fallback: "Keep the [Deep Ring](db:rings/ring-deep-ring)" }
      - { stage: full, item: "[Ring of Manus](db:rings/ring-ring-of-manus), [Shell of Graz'zt](db:rings/ring-shell-of-grazzt), [Loop of the Leech](db:rings/ring-loop-of-the-leech), [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:40-shrine-3-altar-rosaria", fallback: "[Nether Ring](db:rings/ring-nether-ring)" }
      - { stage: late, item: "The same, with [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), or [Life Ring+1](db:rings/ring-life-ring-plus-1) for more health", via: "step:72-r2-start-ring", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor)" }
  - slot: "Badge"
    tiers:
      - { stage: early, item: "**Children of Velka**. Enemies then sometimes drop Murky Sediment, which your blade eats", via: "You start with it", fallback: "[Karla](step:02-firelink-badges) gives it for free" }
      - { stage: blood, item: "**Aldrich Faithful** for bosses, 5% more dark damage. **Children of Velka** while you still need stones", via: "step:17-cathedral-1-light", fallback: "**Children of Velka**" }
---

::::play{#blood-guard-play}
- **The idea:** hit with the axe until the enemy bleeds, and take health back with blood magic. You trade your own health for damage, so you must keep hitting.
- **Start:** choose the class **Blood Guard**. You begin at level 16 with the axe, the [Sacrificial Blade](db:weapons/weapon-sacrificial-blade), the [Deep Ring](db:rings/ring-deep-ring), [Lifehunt Blade](db:spells/spell-lifehunt-blade) and [Vampirism](db:spells/spell-vampirism). As a gift, take the **Alchemy Reagents**.
- **Hotbar:** axe in the right hand, Sacrificial Blade in the left. The blade is your casting tool. The up button on the D-pad changes the spell.
- **In a fight:** axe first, spell in the pause. Two hits, one spell, then move.
- **Health is a price:** blood spells take a share of your own health. Players report between 1% and 40% for an older version. Cast each new spell once in a safe place and look at your bar.
- **Blade's skill:** its skill makes spells 15% cheaper for 60 seconds. Use it before a fog door.
- **Resins:** the axe should take resins and weapon spells. That is read from the game's tables, not seen in play. The Sacrificial Blade takes neither. Neither can be infused.
- **Positioning and defence:** you have no shield. Roll **towards** the enemy and past its weapon, then hit its back.
- **Load:** stay under 70%. The axe weighs 6, the blade 2, the Azure Spear 7.5. Carry only the second weapon the day needs.
- **Flasks:** mostly Estus. Focus refills by itself in about 20 seconds, so one or two blue flasks are enough, and two or three for a boss.
::::

::::play{#blood-guard-play-early stage=early}
- **Hotbar:** Lifehunt Blade and Vampirism. [Bite](db:spells/spell-bite) replaces Lifehunt Blade when you want to hit from afar. [Blood Orb](db:spells/spell-blood-orb) joins at 20 Faith, with the third slot at 18 Attunement.
- **In a fight:** cast **Vampirism** before the first swing. For 45 seconds it makes enemies close to you bleed and gives you health back. So stay close while it runs. How much it heals, nobody has measured.
- **Low on health:** [Lifehunt Blade](db:spells/spell-lifehunt-blade) gives back 5% of your health per hit. Use it on a slow enemy, not in a panic.
- **Bosses, axe:** :spoiler[the Watchdog, Vordt, the Crystal Sage, Caimar] and :spoiler[the giant in the Catacombs]. Dark does full damage or more on all of them.
- **Bosses, spear:** :spoiler[the Deacons, the Royal Darkwraith] and :spoiler[the Abyss Watchers]. They lose 20%, 35% and 50% of your dark damage, and none of your fire.
- **Watch out for:** your low health. Until 20 Vigor two hits can kill you. Never cast a blood spell below half health.
- **Weak stretch:** the first 24 parts. The good blood spells need books you don't have yet. Play it as an axe fighter who casts now and then.
::::

::::play{#blood-guard-play-blood stage=blood}
- **Hotbar:** Vampirism, [Blood Feast](db:spells/spell-blood-feast) and [Gnaw](db:spells/spell-gnaw). With the [Deep Tome](step:30-irithyll-2-handin) the [Lifehunt Scythe](db:spells/spell-lifehunt-scythe) takes the place of Blood Feast. Blood Orb is your fourth if a ring gives a slot.
- **In a fight:** Gnaw to pull an enemy, axe as it arrives, Blood Feast or the scythe while it reels. Blood Feast leaves maggots on the enemy that fill its bleed bar for 80 seconds. The scythe steals health.
- **Bleed:** the axe fills the bleed bar. When it bursts, a large piece of the enemy's health is gone. Against big bosses that is worth more than your dark bonus.
- **Second weapon:** the D-pad's right button swaps axe and spear. Look at the boss note in the step before you go in.
- **Bosses, axe:** :spoiler[the Dancer] is weak to dark. :spoiler[The Beheaded Knight] too. :spoiler[The King of the Storm] takes dark in full.
- **Bosses, spear:** :spoiler[Aldrich, the Frigid Wyvern, the Consumed King, the Dragonslayer Armour], and :spoiler[the second fighter in the dark court].
- **Bosses, Jade Sword:** the first bar of :spoiler[the fight in the dark court], where the axe does almost nothing. On :spoiler[the Old Demon King] it is about even with the axe.
- **The giant on his throne:** :spoiler[Yhorm] takes a fifth more dark. The :spoiler[Storm Ruler] makes him fall once. After that the axe does the work.
- **Watch out for:** the [Dark Clutch Ring](db:rings/ring-dark-clutch-ring). It makes you take 10% more damage, and you already pay with health. Leave it off.
::::

::::play{#blood-guard-play-full stage=full}
- **Hotbar:** Vampirism, [Lifehunt Scythe](db:spells/spell-lifehunt-scythe), [Blood Blade](db:spells/spell-blood-blade), and [Vampiric Grasp](db:spells/spell-vampiric-grasp) at 24 Attunement.
- **In a fight:** before the fog: blade's skill, then Blood Blade, then Vampirism. Inside, swing the axe and use the scythe as the finisher. Blood Blade costs 750 focus, so cast it, wait for the bar, and only then go in.
- **Crowds:** [Gnaw](db:spells/spell-gnaw) or [Dorhys' Gnawing](db:spells/spell-dorhys-gnawing) from a doorway. Then back off and let them come.
- **One more life:** [Rise Again](db:spells/spell-rise-again) lets you survive one deadly blow. After that you can't heal for 30 seconds, but rolls and spells cost much less. It costs 750 focus and needs 30 Faith. Set it for the longest bosses.
- **Bosses, axe:** :spoiler[Pontiff Sulyvahn, Friede, the demons at the source of the heap, and the Soul of Cinder]. The second of these bleeds, but for about half the usual damage.
- **Bosses, spear:** :spoiler[Lorian and Lothric]. :spoiler[Gael and Euclus] cut dark and fire about alike: use the weapon with the higher level. At the same level the axe is ahead, since your rings raise only dark.
- **Boss, lightning:** :spoiler[Midir] loses 80% of your dark and 70% of your fire. Only the [Sunlight Straight Sword](db:weapons/weapon-sunlight-straight-sword) does full damage. Hit only the **head**.
- **Watch out for:** long second bars. Don't spend health on spells while the boss is still fresh. Keep at least half your flasks.
::::

::::play{#blood-guard-play-late stage=late}
- **Hotbar:** as before. [Blood of the Dark Soul](db:spells/spell-blood-of-the-dark-soul) and [Rain of Blood](db:spells/spell-rain-of-blood) come from Rosaria and cost 700 focus each. Use them as an opener on a big, slow boss.
- **In a fight:** nothing changes, but everything takes longer. The healing now matters more than the damage.
- **Bosses, axe:** :spoiler[Vordt, the Crystal Sage, Wolnir, the Dancer, the Beheaded Knight, Pontiff Sulyvahn and the Soul of Cinder].
- **Bosses, spear:** :spoiler[the Watchers, the Darkwraith, the Deacons, Aldrich and the Frigid Wyvern]. On :spoiler[the twins] an axe at +10 is about even with it.
- **Boss, Jade Sword then spear:** :spoiler[the two in the dark court].
- **Watch out for:** the price in health is a share of your bar, as far as is known. More Vigor makes you safer, but the spells cost more too.
::::

::::bracket{#blood-guard-b-16-24 stage=early levels="16–24" after=09-shrine-1}
- **Attributes:** Vigor **14** first. Then Intelligence **16** and Faith **16**, enough for the Azure Spear that comes next.
- **Spells:** Lifehunt Blade and Vampirism. Bite for range.
- **Gear check:** Axe at **+2**, Sacrificial Blade at **+1**, Deep Ring, Ring of Favor. Your first Twinkling Titanite goes into the axe.
- **At 24:** 14 Vigor, 14 Attunement, 10 Endurance, 9 Vitality, 9 Strength, 16 Dexterity, 16 Intelligence, 16 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-25-35 stage=early levels="25–35" after=16-caimar}
- **Attributes:** Strength **10** for the Jade Sword, Faith **20** for Blood Orb, Intelligence **18**, then Vigor **16** and Endurance **12**.
- **Spells:** Vampirism and Blood Orb, or Lifehunt Blade when you need healing more than range.
- **Gear check:** Axe at **+3**, Azure Spear as it is, Nether Ring, Chloranthy Ring.
- **At 35:** 16 Vigor, 14 Attunement, 12 Endurance, 9 Vitality, 10 Strength, 16 Dexterity, 18 Intelligence, 20 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-36-43 stage=early levels="36–43" after=24-shrine-2}
- **Attributes:** Vigor **20** and Attunement **18**. That is the third slot.
- **Spells:** Vampirism, Blood Feast, Gnaw.
- **Gear check:** Axe at **+4**, blade at **+2** or better, the blood book handed in.
- **At 43:** 20 Vigor, 18 Attunement, 12 Endurance, 9 Vitality, 10 Strength, 16 Dexterity, 18 Intelligence, 20 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-44-56 stage=blood levels="44–56" after=40-shrine-3}
- **Attributes:** Faith **25** and Intelligence **22**, then Vigor **22** and Endurance **14**.
- **Spells:** Vampirism, Lifehunt Scythe, Gnaw. The scythe needs 20 Faith and the book from Irithyll.
- **Gear check:** Axe at **+5**, blade at **+4** or better, Ring of Manus, Shell of Graz'zt.
- **At 56:** 22 Vigor, 18 Attunement, 14 Endurance, 9 Vitality, 10 Strength, 16 Dexterity, 22 Intelligence, 25 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-57-65 stage=blood levels="57–65" after=45-untended}
- **Attributes:** Strength **12** for the Sunlight Straight Sword, Vigor **25**, Intelligence **25**.
- **Spells:** Vampirism, Lifehunt Scythe, and Blood Blade in the place of Gnaw.
- **Gear check:** Two weapons and the blade under 70% load, Loop of the Leech.
- **At 65:** 25 Vigor, 18 Attunement, 15 Endurance, 9 Vitality, 12 Strength, 16 Dexterity, 25 Intelligence, 25 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-66-78 stage=blood levels="66–78" after=51-shrine-4}
- **Attributes:** Vigor **27**, Attunement **20** for 1,000 focus, then Intelligence **29** and Faith **29**.
- **Spells:** Vampirism, Lifehunt Scythe, Blood Blade.
- **Gear check:** Axe at **+7** if you have the Remains, spear at **+4**, blade at **+6**.
- **At 78:** 27 Vigor, 20 Attunement, 16 Endurance, 9 Vitality, 12 Strength, 16 Dexterity, 29 Intelligence, 29 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-79-92 stage=full levels="79–92" after=65-shrine-5}
- **Attributes:** Vigor **30**, Endurance **18**, Intelligence **34** and Faith **33**. Faith passes 30 on the way, and Rise Again opens.
- **Spells:** No change. Rise Again replaces Blood Blade for a boss with two bars.
- **Gear check:** Sunlight Straight Sword at **+3**, blade at **+8**, Chloranthy Ring+3.
- **At 92:** 30 Vigor, 20 Attunement, 18 Endurance, 9 Vitality, 12 Strength, 16 Dexterity, 34 Intelligence, 33 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-93-105 stage=full levels="93–105" after=71-ending-1}
- **Attributes:** Attunement **24** for the fourth slot, then Intelligence **37** and Faith **37**.
- **Spells:** Vampirism, Lifehunt Scythe, Blood Blade, Vampiric Grasp.
- **Gear check:** Axe and blade at **+10**, paid with the Remains of the rematches.
- **At 105:** 32 Vigor, 24 Attunement, 18 Endurance, 9 Vitality, 12 Strength, 16 Dexterity, 37 Intelligence, 37 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-106-115 stage=late levels="106–115" after=86-r2-kiln}
- **Attributes:** Vigor **36**, Endurance **20**, Intelligence **39** and Faith **39**.
- **Spells:** The same four. Rain of Blood as a guest.
- **Gear check:** Life Ring+1 if you die with focus left over.
- **At 115:** 36 Vigor, 24 Attunement, 20 Endurance, 9 Vitality, 12 Strength, 16 Dexterity, 39 Intelligence, 39 Faith, 10 Luck.
::::

::::bracket{#blood-guard-b-116-121 stage=late levels="116–121" after=92-r3-kiln}
- **Attributes:** Vigor **40**, which makes about 1,400 health. Then Intelligence **40** and Faith **40**.
- **Spells:** No change.
- **Gear check:** Nothing new. Spare stones go into the spear.
- **At 121:** 40 Vigor, 24 Attunement, 20 Endurance, 9 Vitality, 12 Strength, 16 Dexterity, 40 Intelligence, 40 Faith, 10 Luck.
::::

::::loot{#blood-guard-loot-1 from=00-setup to=05-vordt}
- **Look for:** Twinkling Titanite. Your axe takes nothing else.
- **Equip if found:** nothing. You start with the best you can use here.
- **Swap when:** never here. Keep the axe.
- **Keep:** **Murky Sediment**, for the blade. Normal Titanite Shards are for the collection, not for you.
- **Leave:** Shields. Both your hands are busy.
::::

::::loot{#blood-guard-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** [Blood Orb](step:06-settlement-1-blood-orb), a spell you can cast from 20 Faith on.
- **Equip if found:** [Ring of Favor](step:06-settlement-1-blind-room), [Sage Ring](step:06-settlement-1-blood-orb), [Blood Mass](step:07-settlement-2-birch).
- **Swap when:** you own the Ring of Favor. It goes beside the Deep Ring.
- **Keep:** The second **Evangelist's Axe**. It is only for the list.
- **Leave:** The Bloodoath Rapier. It is dark like your axe, and weaker.
::::

::::loot{#blood-guard-loot-3 from=10-road to=13-yoel}
- **Look for:** The flooded room near the ruins. Its spear carries you through every fight that hates dark.
- **Equip if found:** [Azure Spear](step:11-woods-flooded), [Chloranthy Ring](step:11-woods-flooded), [Jade Sword](step:11-woods-arch) from 10 Strength on.
- **Swap when:** a boss resists dark. Then the spear leads and the axe waits in the second place.
- **Keep:** All **Twinkling Titanite** for the axe until it is +4.
- **Leave:** The Corrupted Talisman. Your blade casts the same spells.
::::

::::loot{#blood-guard-loot-4 from=14-catacombs to=16-caimar}
- **Look for:** The ring in the tunnel before the great hall.
- **Equip if found:** [Nether Ring](step:15-wolnir-nether), [Bloodring](step:14-catacombs-bloodring) only for the list.
- **Swap when:** you own the Nether Ring. Wear it with the Deep Ring. Whether the two add up isn't tested.
- **Keep:** The boss souls, as the route says.
- **Leave:** The tomes in your bag: hand them in, but buy nothing from them.
::::

::::loot{#blood-guard-loot-5 from=17-cathedral-1 to=19-deacons}
- **Look for:** The blood book at the far end of the cathedral. Without it this build stays thin.
- **Equip if found:** [Aldrich's Sapphire](step:17-cathedral-1-chapel) if you run out of focus, [Aldrich Faithful](step:17-cathedral-1-light) badge.
- **Swap when:** the axe is at +4. From then on Twinkling Titanite goes into the spear.
- **Keep:** All **Murky Sediment** for the one blade you have used from the start.
- **Leave:** The [Blood Talisman](db:weapons/weapon-blood-talisman) and the second Sacrificial Blade. Raising a new tool would cost every stone again. The second Deep Ring is for the list too.
::::

::::loot{#blood-guard-loot-6 from=20-farron-1 to=25-patches}
- **Look for:** Nothing you must have. Souls for Vyasa matter more.
- **Equip if found:** [Blood Feast](step:24-shrine-2-tomes), as soon as the book is his.
- **Swap when:** you can cast Blood Feast. It replaces Lifehunt Blade.
- **Keep:** Every **Hollow's Remains** and **Soldier's Remains**.
- **Leave:** The Dark Sword. It needs 16 Strength and has no bleed.
::::

::::loot{#blood-guard-loot-7 from=26-lake-1 to=32-irithyll-4}
- **Look for:** Irithyll's church and the fighter with the deep book.
- **Equip if found:** [Ring of Manus](step:30-irithyll-2-manus-ring), [Lifehunt Scythe](step:30-irithyll-2-handin), [Silver Knight Sword](step:31-irithyll-3-sword) as a spare lightning weapon.
- **Swap when:** you own the Ring of Manus. It replaces the Deep Ring.
- **Keep:** **Knight's Remains** and the champion souls, as the route says.
- **Leave:** The Sunless Talisman, and the Arachnid Spear for now.
::::

::::loot{#blood-guard-loot-8 from=33-dungeon-1 to=40-shrine-3}
- **Look for:** The first **Titanite Slab**, in the maze. It takes the axe to +5.
- **Equip if found:** [Shell of Graz'zt](step:40-shrine-3-shells), [Loop of the Leech](step:40-shrine-3-altar-rosaria), [Sunlight Straight Sword](step:40-shrine-3-altar-sunlight) from 12 Strength on.
- **Swap when:** you own the Loop of the Leech. It replaces the Ring of Favor.
- **Keep:** 5 **Sunlight Medals** and 5 **Pale Tongues**. They buy the sword and the ring.
- **Leave:** The [Dark Clutch Ring](db:rings/ring-dark-clutch-ring). You lose enough health already.
::::

::::loot{#blood-guard-loot-9 from=41-dancer to=47-archdragon-2}
- **Look for:** Twinkling Titanite. About 16 lie in the castle and on the mountain, enough for the spear's first four levels.
- **Equip if found:** nothing new to wear. Look for stones.
- **Swap when:** the spear is at +4. Take it wherever a boss shrugs off a fifth or more of your dark and none of your fire.
- **Keep:** **Champion's Remains**. You need two in the end: one for the axe, one for the blade.
- **Leave:** The Morion Greatsword. It bleeds too, but it needs 15 Strength and a full set of stones.
::::

::::loot{#blood-guard-loot-10 from=48-archives-1 to=53-pontiff}
- **Look for:** The Londor spells at Vyasa's.
- **Equip if found:** [Vampiric Grasp](step:51-shrine-4-vyasa), [Rise Again](step:51-shrine-4-vyasa), [Blood Blade](step:51-shrine-4-books).
- **Swap when:** you own Blood Blade. It replaces Gnaw.
- **Keep:** Titanite Slabs: one each for the spear and the lightning sword.
- **Leave:** The Scholar Ring. It raises Intelligence alone.
::::

::::loot{#blood-guard-loot-11 from=54-ariandel-1 to=57-friede}
- **Look for:** Nothing you must have.
- **Equip if found:** nothing. Your gear is better than what lies here.
- **Swap when:** never here.
- **Keep:** **Frozen Tears**: pay for White Mist for the list only.
- **Leave:** White Mist. It is as strong as your axe, but without bleed, and it wants new stones.
::::

::::loot{#blood-guard-loot-12 from=58-dreg-1 to=64-gael}
- **Look for:** The stronger stamina ring on the way to the dragon.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy).
- **Swap when:** you own it. It replaces the plain one.
- **Keep:** Every kind of **Remains** for the last stones.
- **Leave:** The boss weapons. They belong to the collection.
::::

::::loot{#blood-guard-loot-13 from=65-shrine-5 to=71-ending-1}
- **Look for:** Remains. Each rematch leaves one.
- **Equip if found:** [Dorhys' Gnawing](step:65-shrine-5-vyasa), [Siphon](step:66-statues-1-watchers-2), [Blood of the Dark Soul](step:68-farm-1-rosaria).
- **Swap when:** axe and blade are both at +10. Then the build is complete.
- **Keep:** Spare Twinkling Titanite for the spear.
- **Leave:** The [Ring of the Lost](db:rings/ring-ring-of-the-lost) until all spells are bought. 75,000 souls is too much for two points.
::::

::::loot{#blood-guard-loot-14 from=72-r2-start to=79-r2-aldrich}
- **Look for:** Rings only.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring).
- **Swap when:** you die with focus left over. It then takes the place of the Shell.
- **Keep:** 15 **Pale Tongues** for Rosaria's last spell.
- **Leave:** All boss weapons, unless a list still misses them.
::::

::::loot{#blood-guard-loot-15 from=80-r2-dungeon to=86-r2-kiln}
- **Look for:** Stones for the spear, nothing else.
- **Equip if found:** [Rain of Blood](step:84-r2-farm-2-tongues), if you like big spells.
- **Swap when:** a boss is big and slow. Rain of Blood then takes the place of Vampiric Grasp.
- **Keep:** Axe and blade as they are.
- **Leave:** The token farms, unless you play for the lists.
::::

::::loot{#blood-guard-loot-16 from=87-r3-start to=92-r3-kiln}
- **Look for:** Nothing. You only pass through.
- **Equip if found:** nothing. The build is finished.
- **Swap when:** a boss note says so. Swap the weapon, never the plan.
- **Keep:** One flask more than you think you need before the last fight.
- **Leave:** Everything beside the road.
::::

::::note{#blood-guard-note-01-cemetery-character for=01-cemetery-character}
Choose **Blood Guard** and the **Alchemy Reagents**. The axe is one of the strongest starting weapons, but you begin with only 8 Vigor. Play the first hour slowly.
::::

::::note{#blood-guard-note-01-cemetery-boss for=01-cemetery-boss}
Your dark damage works in full here. Most of his hits are **fire**.

:::plan
Cast Vampirism before you walk in. Stay close at his side. Hit twice after the slam with both paws, then roll. Keep the blood blade for his long breath.
:::
::::

::::note{#blood-guard-note-02-firelink-level for=02-firelink-level}
Your first six points go into **Vigor**.
::::

::::note{#blood-guard-note-02-firelink-smith for=02-firelink-smith}
Your axe takes **Twinkling Titanite**, not normal shards. Don't spend shards on another weapon.
::::

::::note{#blood-guard-note-02-firelink-badges for=02-firelink-badges}
Wear **Children of Velka**. Enemies then sometimes drop **Murky Sediment**, the stone for your Sacrificial Blade.
::::

::::note{#blood-guard-note-02-firelink-spells for=02-firelink-spells}
None of these five is for you. Save the souls for **Bite** at Vyasa's, 2,000, and fill this list later.
::::

::::note{#blood-guard-note-03-high-wall-1-tower-top for=03-high-wall-1-tower-top}
No shield for you: both hands are busy. Roll to the side of big swings and hit the back.
::::

::::note{#blood-guard-note-04-high-wall-2-room for=04-high-wall-2-room}
The Twinkling Titanite and the Murky Sediment here are both yours. The first two stones make the axe **+1**.
::::

::::note{#blood-guard-note-05-vordt-ready for=05-vordt-ready}
The axe's dark damage is right for this one: he takes a tenth more of it.
::::

::::note{#blood-guard-note-05-vordt-boss for=05-vordt-boss}
Dark does a tenth more here.

:::plan
Blood spells only when he has just missed a charge. Vampirism before the fog, then the axe at his back legs.
:::
::::

::::note{#blood-guard-note-06-settlement-1-blood-orb for=06-settlement-1-blood-orb}
Both are for you. **Blood Orb** needs 15 Intelligence and 20 Faith: you can cast it at about level 35. The ring makes every cast faster.
::::

::::note{#blood-guard-note-06-settlement-1-axe for=06-settlement-1-axe}
You started with this axe. Take the second one for the list and leave it at +0.
::::

::::note{#blood-guard-note-07-settlement-2-giant for=07-settlement-2-giant}
Keep this ring in mind: most spell effects last twice as long with it. It should help **Blood Blade** later. It does nothing for Vampirism.
::::

::::note{#blood-guard-note-07-settlement-2-birch for=07-settlement-2-birch}
**Blood Mass** is blood magic too, but it does little damage. Take it for the list.
::::

::::note{#blood-guard-note-09-shrine-1-sorcery for=09-shrine-1-sorcery}
Nothing here fits you. Leave all seven for later.
::::

::::note{#blood-guard-note-09-shrine-1-fire-earth for=09-shrine-1-fire-earth}
Buy only **Bite** today. It is your first ranged spell. The other six can wait for weeks.
::::

::::note{#blood-guard-note-09-shrine-1-faith for=09-shrine-1-faith}
**Heal** for 1,000 souls suits you: your Faith is high enough, and blood magic costs health. Nobody has tested whether your blade casts it. If it doesn't, the Handmaid's **Cleric's Sacred Chime** costs 1,000 more. Leave the rest.
::::

::::note{#blood-guard-note-09-shrine-1-ring for=09-shrine-1-ring}
Worth 2,000 souls once you own three spells. Before that, leave it.
::::

::::note{#blood-guard-note-09-shrine-1-tool for=09-shrine-1-tool}
Raise the **Sacrificial Blade** with 3 **Murky Sediment**. It is your casting tool as well as a sword. The route has given you two, so you may have to wait for a drop.
::::

::::note{#blood-guard-note-09-shrine-1-weapon for=09-shrine-1-weapon}
**Evangelist's Axe** with Twinkling Titanite: 2 stones, then 3. That makes **+2**.
::::

::::note{#blood-guard-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Skip this. Neither your axe nor your blade can be infused.
::::

::::note{#blood-guard-note-10-road-axe for=10-road-axe}
Two more Twinkling Titanite for the axe. With the one by the staff it reaches **+3**.
::::

::::note{#blood-guard-note-11-woods-arch for=11-woods-arch}
The **Jade Sword** is pure magic. It needs 10 Strength: raise it by one. A few later bosses are weak to it.
::::

::::note{#blood-guard-note-11-woods-flooded for=11-woods-flooded}
The **Azure Spear** is your second weapon for the whole game. It is pure fire and, without any upgrade, hits about as hard as your axe at +2. You can hold it now: 15 Intelligence and 15 Faith.
::::

::::note{#blood-guard-note-12-sage-boss for=12-sage-boss}
Dark works in full here, and the spells it throws are magic, so wear the **Magic Stoneplate Ring**.

:::plan
Run to it and swing. One Bite as it starts to cast. No Lifehunt Blade: it vanishes too soon.
:::
::::

::::note{#blood-guard-note-13-yoel-kit for=13-yoel-kit}
Your kit: axe at **+3**, spear at +0, blade at +1. Spend spare souls on **Gnaw** at Vyasa's, 4,000. It needs no book.
::::

::::note{#blood-guard-note-14-catacombs-swordsman for=14-catacombs-swordsman}
He bleeds you, and you bleed him. Your axe is good here.
::::

::::note{#blood-guard-note-15-wolnir-nether for=15-wolnir-nether}
Put it on at once: 10% more dark damage for your axe and every spell.
::::

::::note{#blood-guard-note-15-wolnir-boss for=15-wolnir-boss}
Dark does full damage. The **Jade Sword** does a fifth more magic, but at +0 it isn't better than your axe. He can't bleed, so count on plain hits.

:::plan
He fights on foot with a great axe. Roll into the swings and hit once or twice after the last one. Long wind-up? Back off: a dark burst follows. No blood spell while he is close.
:::
::::

::::note{#blood-guard-note-15-wolnir-spend for=15-wolnir-spend}
Faith to **20** first. Blood Orb opens.
::::

::::note{#blood-guard-note-16-caimar-damage for=16-caimar-damage}
The axe. He is weak to dark, 15% more.
::::

::::note{#blood-guard-note-16-caimar-boss for=16-caimar-boss}
One of your best fights: he is weak to dark, 15% more.

:::plan
Vampirism before the fog. Hit and heal while he **circles**, not when he jumps back. At 60% he stomps and shrugs off most damage for a moment: wait. Blood Orb is often sidestepped, so keep to the axe.
:::
::::

::::note{#blood-guard-note-17-cathedral-1-light for=17-cathedral-1-light}
**Aldrich Faithful** adds 5% dark damage. Wear it for bosses. Keep **Children of Velka** on the road until the blade is at +4.
::::

::::note{#blood-guard-note-18-cathedral-2-blade for=18-cathedral-2-blade}
You have had this blade since the start. Take it for the list and put no stone into it.
::::

::::note{#blood-guard-note-18-cathedral-2-evangelist for=18-cathedral-2-evangelist}
Axe and bleed. Her kind bleeds well. Stay behind her: with your health her grab can kill.
::::

::::note{#blood-guard-note-19-deacons-talisman for=19-deacons-talisman}
At best a tenth stronger than your blade as a tool, but it would need all the stones again, and you would lose the sword. Leave it at +0.
::::

::::note{#blood-guard-note-19-deacons-tome for=19-deacons-tome}
**The book this build waits for.** Hand it to Vyasa on your next visit.
::::

::::note{#blood-guard-note-19-deacons-join for=19-deacons-join}
Keep your **Pale Tongues** from now on. Five of them buy the Loop of the Leech.
::::

::::note{#blood-guard-note-19-deacons-boss for=19-deacons-boss}
Leave the axe at home: dark loses 20% here. The **Azure Spear** is right, with 20% more fire damage and a long thrust.

:::plan
Thrust through the crowd at the red one. Don't chase wounded ones, they heal. The second part starts at about two thirds of the bar: leave its mist at once. You have little health to lose.
:::
::::

::::note{#blood-guard-note-20-farron-1-elder for=20-farron-1-elder}
Axe and bleed. Stay behind it.
::::

::::note{#blood-guard-note-21-farron-2-dark-sword for=21-farron-2-dark-sword}
Not for you. It needs 16 Strength and doesn't bleed. Only for the list.
::::

::::note{#blood-guard-note-21-farron-2-knight for=21-farron-2-knight}
He takes off a third of your dark damage. Use the **Azure Spear**, which loses nothing. Half of each of his hits is dark.

:::plan
Nothing staggers him, so never trade blows. Thrust once or twice after a chain. Keep enough stamina for two rolls: his free hand takes half your health. Below half his chains change, so start carefully again.
:::
::::

::::note{#blood-guard-note-22-farron-3-crab for=22-farron-3-crab}
This ring raises only fire. It helps the spear a little. Keep it for boss fights with the spear.
::::

::::note{#blood-guard-note-22-farron-3-demon for=22-farron-3-demon}
Fire loses 70% here and dark 25%. So the **axe** it is. Blood spells also lose a quarter.
::::

::::note{#blood-guard-note-23-watchers-boss for=23-watchers-boss}
Half your dark damage is lost. **Azure Spear** again. The **Jade Sword** does 20% more magic, but at +0 the two come out about even.

:::plan
Let the red-eyed one work for you. Thrust him in the back. They bleed quickly, so a few axe hits while he is stuck in a chain pay off too.
:::
::::

::::note{#blood-guard-note-24-shrine-2-tomes for=24-shrine-2-tomes}
**Vyasa first.** The blood book opens Blood Feast.
::::

::::note{#blood-guard-note-24-shrine-2-level for=24-shrine-2-level}
Vigor **20** and Attunement **18**. The third slot is worth more than two points of Faith.
::::

::::note{#blood-guard-note-24-shrine-2-weapon for=24-shrine-2-weapon}
The axe goes to **+4** with five Twinkling Titanite. Its next level takes a Slab. Then start on the **Azure Spear**.
::::

::::note{#blood-guard-note-24-shrine-2-tool for=24-shrine-2-tool}
All **Murky Sediment** into the Sacrificial Blade. **+4** takes 24 stones in all. Short? Wear **Children of Velka** and go on.
::::

::::note{#blood-guard-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Tick it. None of your weapons can be infused.
::::

::::note{#blood-guard-note-24-shrine-2-cornyx for=24-shrine-2-cornyx}
Not your school. First buy **Blood Feast** (5,000) and **Gnaw** (4,000) from Vyasa. They stand on the list of a later part, but his shelf has them now.
::::

::::note{#blood-guard-note-24-shrine-2-einar for=24-shrine-2-einar}
Leave all of Einar's spells for later. **Black Flame Arc** would put dark on your axe, but it needs a flame in your hand. Your own Blood Blade comes later.
::::

::::note{#blood-guard-note-26-lake-1-demon for=26-lake-1-demon}
Fire does almost nothing here. Axe. Dark goes through in full.
::::

::::note{#blood-guard-note-27-lake-2-chaos-flame for=27-lake-2-chaos-flame}
Not your tool. Only for the list.
::::

::::note{#blood-guard-note-28-lake-3-boss for=28-lake-3-boss}
Fire loses 70%, dark 20%, and he can't bleed. The **Jade Sword** does a fifth more magic. At +0 that makes it about even with your axe, so take the one you like better. Leave the spear.

:::plan
Weapon hits only: your blood spells lose a fifth and still cost health. When he slams three times in a row, leave and wait for the fourth burst. Nearly dead, he makes one last explosion. Run, then finish him.
:::
::::

::::note{#blood-guard-note-30-irithyll-2-manus-ring for=30-irithyll-2-manus-ring}
The best ring of this build. It replaces the **Deep Ring**.
::::

::::note{#blood-guard-note-30-irithyll-2-deep-tome for=30-irithyll-2-deep-tome}
This opens the **Lifehunt Scythe**. Bring it to Vyasa soon.
::::

::::note{#blood-guard-note-30-irithyll-2-darkmoon-ring for=30-irithyll-2-darkmoon-ring}
Three more slots for 25,000 souls. You have no fourth spell you need now. Wait until after the castle.
::::

::::note{#blood-guard-note-30-irithyll-2-handin for=30-irithyll-2-handin}
**Lifehunt Scythe** (8,000) is on Vyasa's shelf as soon as he has the book. Buy it before anything else: 10 Intelligence, 20 Faith, and it steals health.
::::

::::note{#blood-guard-note-30-irithyll-2-lost-ring for=30-irithyll-2-lost-ring}
Don't buy it now. 75,000 souls are eight levels or your whole spell list.
::::

::::note{#blood-guard-note-31-irithyll-3-sword for=31-irithyll-3-sword}
A spare lightning weapon that you can hold at once. It stays at +0. The sword from the sun altar is stronger later.
::::

::::note{#blood-guard-note-31-irithyll-3-pontiff-knight for=31-irithyll-3-pontiff-knight}
Fire is his weak side. Take the **Azure Spear**.
::::

::::note{#blood-guard-note-32-irithyll-4-handin for=32-irithyll-4-handin}
Your own spells come first: the scythe. Leave the others.
::::

::::note{#blood-guard-note-33-dungeon-1-two-chests for=33-dungeon-1-two-chests}
15% more dark, but you take 10% more damage. You already pay with health. Leave it in the bag.
::::

::::note{#blood-guard-note-36-labyrinth-maze for=36-labyrinth-maze}
The first **Titanite Slab** is for your axe.
::::

::::note{#blood-guard-note-36-labyrinth-champion for=36-labyrinth-champion}
The step's warning about strong spells fits you well. Axe and spear only.
::::

::::note{#blood-guard-note-37-yhorm-boss for=37-yhorm-boss}
The **axe** is right: he takes 20% more dark. The sword from his hall brings him down once, when he has lost about a quarter of his health. After that go back to the axe.

:::plan
Hit the hand that rests on the floor until he kneels, then the head. Leave at once: fire bursts where he fell.
:::
::::

::::note{#blood-guard-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
Dark loses a quarter, and it can't bleed. Fire does 20% more: **Azure Spear** in its belly or head.
::::

::::note{#blood-guard-note-38-anor-londo-ruby for=38-anor-londo-ruby}
Hits in a row give back health. Good until you own the **Loop of the Leech**.
::::

::::note{#blood-guard-note-39-aldrich-ready for=39-aldrich-ready}
Pack the **Azure Spear**. He shrugs off 40% of your dark damage.
::::

::::note{#blood-guard-note-39-aldrich-boss for=39-aldrich-boss}
Spear. Fire does a tenth more here, dark 40% less.

:::plan
No blood spells except Vampirism. Stay in front of his upper body, within a few steps: from far away he starts to cast. When he sinks, keep running. The burst comes where you stand.
:::
::::

::::note{#blood-guard-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: Lifehunt Scythe if you still lack it, axe **+5**, Shell of Graz'zt, blade **+4** and up, Loop of the Leech, Sunlight Straight Sword. Then the rest of the list.
::::

::::note{#blood-guard-note-40-shrine-3-dark for=40-shrine-3-dark}
You started with Vampirism and Lifehunt Blade. Buy Blood Feast and Gnaw if you don't have them. Karla's and Brazius's spells can wait.
::::

::::note{#blood-guard-note-40-shrine-3-shells for=40-shrine-3-shells}
**Shell of Graz'zt** first. It adds 10% dark damage.
::::

::::note{#blood-guard-note-40-shrine-3-weapon for=40-shrine-3-weapon}
Your Slab goes into the **axe**: +5. Spare Twinkling Titanite goes into the spear.
::::

::::note{#blood-guard-note-40-shrine-3-tool for=40-shrine-3-tool}
**Vyasa** sells the **Ebony Titanite** for your blade. Aim for **+6**.
::::

::::note{#blood-guard-note-40-shrine-3-altar-sunlight for=40-shrine-3-altar-sunlight}
Buy the **sword** now and leave the spell. It needs 12 Strength, 12 Dexterity and 16 Faith, and it is your answer to one huge dragon later.
::::

::::note{#blood-guard-note-40-shrine-3-altar-rosaria for=40-shrine-3-altar-rosaria}
**Loop of the Leech** first, then Exsanguinate for the list. The ring heals you when your axe hits. That pays for your spells.
::::

::::note{#blood-guard-note-40-shrine-3-altar-darkmoon for=40-shrine-3-altar-darkmoon}
The ring here gives a slot as well, but the other rings help you more.
::::

::::note{#blood-guard-note-41-dancer-boss for=41-dancer-boss}
Dark does 20% more, and the axe is your best weapon of all here.

:::plan
Vampirism before you wake her. One hit after each string, then wait: most strings have one more blow at the end. Lifehunt Scythe when she backs away.
:::
::::

::::note{#blood-guard-note-42-garden-boss for=42-garden-boss}
He loses 40% of your dark, and none of your fire. His bleed bar is very short, so both weapons work.

:::plan
He fights with a halberd, like a man, not a beast. Roll into the swings and stay at his side. Axe until he bleeds once, then the spear. At about half health, run out before the dark blast.
:::
::::

::::note{#blood-guard-note-42-garden-tome for=42-garden-tome}
The next book for Vyasa. It opens **Blood Blade**, **Wrathful Spirits** and **Blood Assault**.
::::

::::note{#blood-guard-note-42-garden-trade for=42-garden-trade}
Buy from the Londor book **today**, not on the next shopping trip: **Blood Blade** (9,000) puts 80 more dark damage on your axe.
::::

::::note{#blood-guard-note-44-castle-2-priest for=44-castle-2-priest}
Another light lightning sword. The one from the sun altar is stronger, so this is for the list.
::::

::::note{#blood-guard-note-44-castle-2-boss for=44-castle-2-boss}
Dark does 15% more. **Axe** and Lifehunt Scythe.
:::plan
In his second part he answers slow spells as he answers drinks. Cast only right after a missed swing.
:::
::::

::::note{#blood-guard-note-45-untended-champion for=45-untended-champion}
Axe or spear, whichever is higher.
::::

::::note{#blood-guard-note-45-untended-boss for=45-untended-boss}
**Your axe is useless here:** the first one loses 90% of your dark, the second 80%. Take the **Jade Sword** for the first bar and the **Azure Spear** for the second. Put both in your right hand before the fog and the axe in the box.

:::plan
Blood spells heal almost nothing here. The first is a slow giant: stay behind the legs and leave at a long wind-up. Against the second stay close and hit after two swings. Her throw makes you bleed.
:::
::::

::::note{#blood-guard-note-45-untended-roof for=45-untended-roof}
The **Morion Greatsword** is for the list. It needs 15 Strength, and its stones are worth more in your spear.
::::

::::note{#blood-guard-note-46-archdragon-1-boss for=46-archdragon-1-boss}
Bleed does nothing, dark loses 20%, and fire goes through: **Azure Spear**.
::::

::::note{#blood-guard-note-46-archdragon-1-trade for=46-archdragon-1-trade}
Before you spend: three Large Metallic stones, a Chunk pair and a Slab are still missing for the axe. Keep every **Remains**.
::::

::::note{#blood-guard-note-47-archdragon-2-boss for=47-archdragon-2-boss}
Fire loses half on the winged one. Use the **axe** on its head. Lightning does 15% more, but your sword is still at +0 and comes out behind.

:::plan
For the king himself go back to the axe: dark does 15% more, while lightning loses 40%. At about 60% step well away from him and keep moving through the storm.
:::
::::

::::note{#blood-guard-note-48-archives-1-rapier for=48-archives-1-rapier}
The slab in the chest is for another school's tools. Your blade needs **Ebony Titanite**.
::::

::::note{#blood-guard-note-48-archives-1-scholar for=48-archives-1-scholar}
More Intelligence, but no Faith. Not for you.
::::

::::note{#blood-guard-note-50-princes-boss for=50-princes-boss}
The elder takes off a fifth of your dark, and fire goes through: **Azure Spear**. Lightning does a little more on him, but your sword is weaker.

:::plan
When the younger rides on his back, turn and hit him. He takes dark in full too.
:::
::::

::::note{#blood-guard-note-51-shrine-4-books for=51-shrine-4-books}
The Londor book belongs to Vyasa, and **Blood Blade** opens with it. Buy it here if you haven't done it after the garden.
::::

::::note{#blood-guard-note-51-shrine-4-ten for=51-shrine-4-ten}
Your **axe** can go there too, on its own path. From +5 it takes Metallic Titanite, which **Greirat** trades for Remains. For the achievement now, a cheap normal weapon is quicker.
::::

::::note{#blood-guard-note-51-shrine-4-infuse for=51-shrine-4-infuse}
Use the bought Dagger, as the step says. Your weapons can't be infused.
::::

::::note{#blood-guard-note-51-shrine-4-shells for=51-shrine-4-shells}
Your Shell stays on for the axe and for spells. **Shell of Asmodeus** adds 12% to every weapon. Wear it with the spear or the lightning sword, where yours does nothing.
::::

::::note{#blood-guard-note-51-shrine-4-vyasa for=51-shrine-4-vyasa}
Both good ones are for you. **Vampiric Grasp** first (10 Intelligence, 25 Faith). **Rise Again** needs 30 Faith.
::::

::::note{#blood-guard-note-53-pontiff-ready for=53-pontiff-ready}
The **axe** at its highest. The spear at +4 does about as well, as fire does a tenth more. Bleed does nothing to him.
::::

::::note{#blood-guard-note-53-pontiff-boss for=53-pontiff-boss}
Dark goes through in full. Bleed does nothing.

:::plan
Blood Blade before the fog. Save your health in the first two parts. When he heals to full, keep away from the blast. Only then does he take a spear. Learn it from a distance first, then hit after his last thrust.
:::
::::

::::note{#blood-guard-note-54-ariandel-1-white-mist for=54-ariandel-1-white-mist}
A strong dark blade, about the same as your axe, but without bleed. Buy it for the list, later if souls are short.
::::

::::note{#blood-guard-note-55-ariandel-2-duelist for=55-ariandel-2-duelist}
He fights like a player. Keep a wall behind you and use the spear's reach.
::::

::::note{#blood-guard-note-56-ariandel-3-boss for=56-ariandel-3-boss}
The human one loses 30% of your dark, takes 10% more fire and bleeds fast. The great wolf loses 30% of your dark and 20% of your fire. So take the **spear**.

:::plan
The wolf only comes when the first bar is almost empty. Go slowly to a quarter, then cast and hit with everything: you can end that bar just as it lands. Then the wolf is alone.
:::
::::

::::note{#blood-guard-note-57-friede-ready for=57-friede-ready}
Bring **Blood Blade**, **Vampirism** and **Lifehunt Scythe**. This is a fight for the axe.
::::

::::note{#blood-guard-note-57-friede-boss for=57-friede-boss}
Dark does 15% more in the first and last part. She bleeds, but for about half the usual damage.

:::plan
Cast Blood Blade during her entrance. One or two hits whenever she lands. Don't cast from afar in front of her: she dashes at you. Keep a third of your flasks and a full focus bar for the last part.
:::
::::

::::note{#blood-guard-note-59-dreg-2-boss for=59-dreg-2-boss}
Fire does half or nothing to them. **Axe** for all of it. Dark loses a fifth on the first two.
::::

::::note{#blood-guard-note-60-ringed-1-champion for=60-ringed-1-champion}
The weapon with the highest level. Keep moving between hits: it strikes with lightning.
::::

::::note{#blood-guard-note-61-ringed-2-dragon for=61-ringed-2-dragon}
Lightning is the only type that hurts him in full: **Sunlight Straight Sword**.
::::

::::note{#blood-guard-note-62-midir-ready for=62-midir-ready}
**Dark loses 80% and fire 70%.** Pack the **Sunlight Straight Sword** and raise it to **+3** first. That takes 9 Twinkling Titanite. Short? Greirat sells them for 16,000 each. No blood spell but Vampirism.
::::

::::note{#blood-guard-note-62-midir-boss for=62-midir-boss}
Lightning sword, head only. No other weapon of yours does much more than half as well.

:::plan
Hold the sword in both hands. Two hits on the head after the claws, then wait. Expect the longest fight of this build.
:::
::::

::::note{#blood-guard-note-63-euclus-boss for=63-euclus-boss}
Everything loses about a third here, lightning more. Use the weapon with the highest level, most likely the axe.

:::plan
Stay in **front** of him, a little to one side. At his side or back he grabs. No Lifehunt Blade from behind. While he changes at about 60%, heal instead of hitting.
:::
::::

::::note{#blood-guard-note-64-gael-boss for=64-gael-boss}
Dark and fire both lose 35%. Use the weapon with the highest level, most likely the axe. Bleed does half or less here.

:::plan
Rise Again before you drop in. Spend no health on spells in the last part.
:::
::::

::::note{#blood-guard-note-65-shrine-5-plan for=65-shrine-5-plan}
First the last stones for the axe and the blade. All spells you need are bought. **Dorhys' Gnawing** is an extra.
::::

::::note{#blood-guard-note-65-shrine-5-edyrem for=65-shrine-5-edyrem}
**Lightning Blade** adds 80 lightning, as much as Blood Blade adds dark, and costs 350 focus instead of 750. But your rings don't raise lightning, and nobody has tested whether your blade casts it. Buy it for the list.
::::

::::note{#blood-guard-note-65-shrine-5-vyasa for=65-shrine-5-vyasa}
**Dorhys' Gnawing** is the best of these for you after the two you own, from 25 Faith on. **Wrathful Spirits** needs 30 Faith, **Blood Assault** 28.
::::

::::note{#blood-guard-note-65-shrine-5-tool for=65-shrine-5-tool}
The blade takes **Ebony Titanite** from Vyasa. It wants one Champion's Remains, and your axe wants one too. **Axe first.**
::::

::::note{#blood-guard-note-65-shrine-5-weapon for=65-shrine-5-weapon}
**Evangelist's Axe** first. From +5 to **+10** it eats 3 small Metallic stones, 3 large ones, 2 chunks and a slab. Your blade wants the same **Remains**, so count them before you trade.
::::

::::note{#blood-guard-note-66-statues-1-held for=66-statues-1-held}
The **Pontiff's Right Eye** makes your attack climb while you keep hitting. Good with the axe on a boss that stands still.
::::

::::note{#blood-guard-note-66-statues-1-vordt for=66-statues-1-vordt}
Axe. He is weak to dark.
::::

::::note{#blood-guard-note-66-statues-1-darkwraith for=66-statues-1-darkwraith}
Azure Spear, as before.
::::

::::note{#blood-guard-note-66-statues-1-caimar-1 for=66-statues-1-caimar-1}
Axe: 15% more dark. You need him three times, so keep the weapon ready.
::::

::::note{#blood-guard-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
Azure Spear. Half of your dark is lost.
::::

::::note{#blood-guard-note-66-statues-1-watchers-2 for=66-statues-1-watchers-2}
The spell for the second soul, **Siphon**, is blood magic: it drains health for 150 focus. Try it on the road.
::::

::::note{#blood-guard-note-66-statues-1-wolnir for=66-statues-1-wolnir}
Axe. One or two hits after his last swing, and away from every long wind-up. He can't bleed.
::::

::::note{#blood-guard-note-66-statues-1-demon-king for=66-statues-1-demon-king}
Axe. By now it beats the Jade Sword at +0. No spear.
::::

::::note{#blood-guard-note-67-statues-2-armour for=67-statues-2-armour}
Azure Spear. No bleed, no axe.
::::

::::note{#blood-guard-note-67-statues-2-king for=67-statues-2-king}
Axe for the first bleed, then the spear.
::::

::::note{#blood-guard-note-67-statues-2-headless for=67-statues-2-headless}
Axe.
::::

::::note{#blood-guard-note-67-statues-2-yhorm-1 for=67-statues-2-yhorm-1}
Axe. The sword from his hall only for the one fall.
::::

::::note{#blood-guard-note-67-statues-2-princes for=67-statues-2-princes}
Azure Spear.
::::

::::note{#blood-guard-note-67-statues-2-pontiff for=67-statues-2-pontiff}
Axe with Blood Blade. Half your flasks for the part with the spear.
::::

::::note{#blood-guard-note-67-statues-2-euclus for=67-statues-2-euclus}
The highest weapon you have. Stay in front of him, never at his side.
::::

::::note{#blood-guard-note-67-statues-2-gael for=67-statues-2-gael}
As before: Rise Again, then weapon hits only.
::::

::::note{#blood-guard-note-67-statues-2-midir for=67-statues-2-midir}
Lightning sword on the head.
::::

::::note{#blood-guard-note-67-statues-2-spend for=67-statues-2-spend}
**Axe to +10 first, then the blade.** If Remains run short, leave the blade at +8.
::::

::::note{#blood-guard-note-68-farm-1-rosaria for=68-farm-1-rosaria}
This one is yours: 24 Intelligence and 32 Faith, 700 focus. An opener for big targets.
::::

::::note{#blood-guard-note-69-kiln-supplies for=69-kiln-supplies}
Two or three blue flasks, the rest Estus. Blood Blade and Vampirism must be up when you walk in.
::::

::::note{#blood-guard-note-69-kiln-boss for=69-kiln-boss}
Dark does 15% more, fire loses 40%. Axe from start to end.

:::plan
Axe and Vampirism for the first bar, no costly spells. When it stands up again, recast both from a distance, then keep close: it is weakest at arm's length.
:::
::::

::::note{#blood-guard-note-70-rekindled-watcher for=70-rekindled-watcher}
He should lose half your dark, as at the first time. **Azure Spear**.
::::

::::note{#blood-guard-note-70-rekindled-yhorm for=70-rekindled-yhorm}
He should be weak to dark. Carry the **axe** as your main weapon. The giant-killing sword has no special fall here.

:::plan
Stay at his feet. Far away he never rests. At 40% run far out from the fire storm.
:::
::::

::::note{#blood-guard-note-71-ending-1-greirat-shop for=71-ending-1-greirat-shop}
The last chance to trade Remains for **Metallic Titanite**. Is the axe at +10? If not, spend them here.
::::

::::note{#blood-guard-note-71-ending-1-souls for=71-ending-1-souls}
Attunement **24** comes before more Faith: the fourth slot is for Vampiric Grasp.
::::

::::note{#blood-guard-note-72-r2-start-guardian for=72-r2-start-guardian}
Same axe, same plan. He dies much faster than at the start of your first run.
::::

::::note{#blood-guard-note-72-r2-start-plan for=72-r2-start-plan}
You need no book again: your spells stay with you.
::::

::::note{#blood-guard-note-72-r2-start-ring for=72-r2-start-ring}
**Life Ring+1** is good for you. Wear it where a spell ring does nothing, as with the spear.
::::

::::note{#blood-guard-note-72-r2-start-boss for=72-r2-start-boss}
Axe at the back legs. Dark does a tenth more.
::::

::::note{#blood-guard-note-73-r2-settlement-sage for=73-r2-settlement-sage}
Axe. One or two hits each time it shows itself.
::::

::::note{#blood-guard-note-73-r2-settlement-demon for=73-r2-settlement-demon}
Axe. Fire is wasted here.
::::

::::note{#blood-guard-note-74-r2-catacombs-swordsman for=74-r2-catacombs-swordsman}
Axe. Don't trade blows: his cuts bleed you too.
::::

::::note{#blood-guard-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
Axe. Roll into his swings, hit after the last one, and back off at a long wind-up.
::::

::::note{#blood-guard-note-75-r2-cathedral-champion for=75-r2-cathedral-champion}
She bleeds well. Two axe hits, then back.
::::

::::note{#blood-guard-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
Azure Spear. Dark loses 20%.
::::

::::note{#blood-guard-note-76-r2-graves-boss for=76-r2-graves-boss}
**Jade Sword** first, **Azure Spear** second. The axe stays out. Both must be in your right hand before you go in.

:::plan
Behind the legs of the first. Close to the second, and never drink in front of her.
:::
::::

::::note{#blood-guard-note-77-r2-farron-darkwraith for=77-r2-farron-darkwraith}
Azure Spear.
::::

::::note{#blood-guard-note-77-r2-farron-boss for=77-r2-farron-boss}
Azure Spear. Half of your dark is lost.
::::

::::note{#blood-guard-note-78-r2-irithyll-pontiff-knight for=78-r2-irithyll-pontiff-knight}
Azure Spear.
::::

::::note{#blood-guard-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
Azure Spear: 20% more, and it can't bleed.
::::

::::note{#blood-guard-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
Azure Spear. 40% of your dark is lost.
::::

::::note{#blood-guard-note-80-r2-dungeon-pack for=80-r2-dungeon-pack}
Your main weapon here is the **axe**: 20% more damage to him. The giant-killing sword is for the one fall.
::::

::::note{#blood-guard-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
Axe on the resting hand, then on the head.
::::

::::note{#blood-guard-note-81-r2-castle-dancer for=81-r2-castle-dancer}
Your best boss. Axe, Blood Blade and the scythe.
::::

::::note{#blood-guard-note-82-r2-archives-knight for=82-r2-archives-knight}
Axe.
::::

::::note{#blood-guard-note-82-r2-archives-princes for=82-r2-archives-princes}
Azure Spear, or the axe at +10: about even.
::::

::::note{#blood-guard-note-83-r2-moonlight-ready for=83-r2-moonlight-ready}
Set **Rise Again** in the place of Vampiric Grasp for this one.
::::

::::note{#blood-guard-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
Axe with Blood Blade. Save your health in the first bar.
::::

::::note{#blood-guard-note-84-r2-farm-2-tongues for=84-r2-farm-2-tongues}
The last blood spell: 24 Intelligence, 32 Faith. Nice to have on big bosses, never needed.
::::

::::note{#blood-guard-note-86-r2-kiln-boss for=86-r2-kiln-boss}
Axe. Fire loses 40%.
::::

::::note{#blood-guard-note-86-r2-kiln-next for=86-r2-kiln-next}
Spend your souls on **Vigor**. Your gear comes with you.
::::

::::note{#blood-guard-note-87-r3-start-guardian for=87-r3-start-guardian}
Axe. Same plan.
::::

::::note{#blood-guard-note-87-r3-start-vordt for=87-r3-start-vordt}
Axe at the back legs.
::::

::::note{#blood-guard-note-87-r3-start-wolnir for=87-r3-start-wolnir}
Axe. Same plan as before.
::::

::::note{#blood-guard-note-88-r3-lords-1-knight for=88-r3-lords-1-knight}
Azure Spear.
::::

::::note{#blood-guard-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
Azure Spear.
::::

::::note{#blood-guard-note-89-r3-lords-2-devourer for=89-r3-lords-2-devourer}
Azure Spear.
::::

::::note{#blood-guard-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
Axe on the resting hand, then on the head. The giant-killing sword for one fall.
::::

::::note{#blood-guard-note-90-r3-castle-dancer for=90-r3-castle-dancer}
Axe with Blood Blade.
::::

::::note{#blood-guard-note-90-r3-castle-knight for=90-r3-castle-knight}
Axe.
::::

::::note{#blood-guard-note-90-r3-castle-princes for=90-r3-castle-princes}
Azure Spear, or the axe at +10: about even.
::::

::::note{#blood-guard-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
Axe with Blood Blade, and Rise Again in a slot.
::::

::::note{#blood-guard-note-92-r3-kiln-trades for=92-r3-kiln-trades}
Put the last souls into **Vigor** until it is 40.
::::

::::note{#blood-guard-note-92-r3-kiln-boss for=92-r3-kiln-boss}
The axe one last time. Dark does 15% more.
::::
