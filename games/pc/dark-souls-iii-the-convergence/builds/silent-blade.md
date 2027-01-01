---
id: silent-blade
title: "Silent blade"
summary: "You drink a potion, walk up unheard and stab from behind. Later your clothes and rings hide you all day, and twin blades with one of the strongest stabs in the game do the work. Bosses rarely show a back you can use, so there you thrust with a short spear. Great in the levels, average against bosses, and no spells at all."
online: "Level 33 with silent steps, level 43 with the twin blades"
sources:
  - { title: "Assassin class, Fextralife. The idea comes from the normal game; gear, numbers and stages here are ours, from the mod's own tables, not play-tested", url: "https://darksouls3.wiki.fextralife.com/Assassin" }
  - { title: "Hornet Ring, Fextralife, for the normal game", url: "https://darksouls3.wiki.fextralife.com/Hornet+Ring" }
stages:
  - { id: early, title: "Knife and potion", from: "level 13" }
  - { id: mid, title: "Twin blades", from: "goal:silent-blade-goal-blades" }
  - { id: late, title: "The shadow", from: "level 79" }
goals:
  - id: silent-blade-goal-spear
    kind: item
    target: "The **Iklwa**, a short spear"
    by: "06-settlement-1"
    unlocks: "Your boss weapon for the whole game, and a better stab than the knife"
  - id: silent-blade-goal-insignia
    kind: item
    target: "[Assassin's Insignia](db:rings/ring-assassins-insignia)"
    by: "16-caimar"
    unlocks: "Silent steps, all day"
    steps: [silent-blade-insignia]
  - id: silent-blade-goal-blades
    kind: item
    target: "[Dragon's Blood Blades](db:weapons/weapon-dragons-blood-blades), with 32 Dexterity"
    by: "25-patches"
    unlocks: "One of the strongest stabs from behind in the game"
    steps: [silent-blade-blades]
  - id: silent-blade-goal-obscuring
    kind: item
    target: "[Obscuring Ring](db:rings/ring-obscuring-ring)"
    by: "42-garden"
    unlocks: "Enemies see only half as far, without a potion"
  - id: silent-blade-goal-shadow
    kind: item
    target: "The whole **Shadow** set"
    by: "50-princes"
    unlocks: "10% more weapon damage and harder to see"
    steps: [silent-blade-shadow]
gear:
  - slot: "Weapon for stabs"
    tiers:
      - { stage: early, item: "**Sharp Bandit's Knife**, then the **Iklwa**", via: "step:06-settlement-1-main-street", fallback: "The knife you start with" }
      - { stage: mid, item: "[Dragon's Blood Blades](db:weapons/weapon-dragons-blood-blades), to +4 (8 Strength, 32 Dexterity)", via: "step:silent-blade-blades", fallback: "The **Iklwa**. Its stab is about a tenth weaker" }
      - { stage: late, item: "Dragon's Blood Blades +10", via: "step:65-shrine-5-weapon", fallback: "The same at +5" }
  - slot: "Weapon for bosses"
    tiers:
      - { stage: early, item: "**Iklwa**, Sharp, +3 and higher (8 Strength, 10 Dexterity)", via: "step:06-settlement-1-main-street", fallback: "The knife, until you find the spear" }
      - { stage: mid, item: "Sharp Iklwa, +6 to +8", via: "step:24-shrine-2-weapon", fallback: "The same, a level lower" }
      - { stage: late, item: "Sharp Iklwa +10", via: "step:51-shrine-4-ten", fallback: "The same at +9" }
  - slot: "Left hand"
    tiers:
      - { stage: early, item: "**Buckler**, for parries", via: "You start with it", fallback: "Nothing" }
      - { stage: mid, item: "Buckler with the spear. The twin blades fill both hands", via: "You have it", fallback: "Nothing" }
      - { stage: late, item: "Buckler with the spear", via: "You have it", fallback: "Nothing" }
  - slot: "Armour"
    tiers:
      - { stage: early, item: "**Thief Mask** and the black clothes you start in. The mask really makes you harder to see", via: "You wear them", fallback: "None needed" }
      - { stage: mid, item: "The **Shadow** set, piece by piece, the garb first", via: "step:silent-blade-shadow", fallback: "The clothes you start in" }
      - { stage: late, item: "The whole **Shadow** set", via: "step:silent-blade-shadow", fallback: "The pieces you have" }
  - slot: "Rings"
    tiers:
      - { stage: early, item: "[Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring), then [Assassin's Insignia](db:rings/ring-assassins-insignia)", via: "step:06-settlement-1-blind-room", fallback: "Any ring you find" }
      - { stage: mid, item: "[Assassin's Insignia](db:rings/ring-assassins-insignia), [Obscuring Ring](db:rings/ring-obscuring-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring), [Ring of Favor](db:rings/ring-ring-of-favor)", via: "step:42-garden-rings", fallback: "[Chloranthy Ring](db:rings/ring-chloranthy-ring) in any free place, and Stealth Potions" }
      - { stage: late, item: "[Assassin's Insignia](db:rings/ring-assassins-insignia), [Obscuring Ring](db:rings/ring-obscuring-ring), [Hornet Ring](db:rings/ring-hornet-ring), [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus)", via: "step:46-archdragon-1-hornet", fallback: "[Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring) in any free place" }
  - slot: "Badge"
    tiers:
      - { stage: early, item: "[Assassin's Brotherhood](db:rings/ring-assassins-brotherhood): 3% more weapon damage, stamina, and enemies drop **Bloody Coins**", via: "step:07-settlement-2-dead-drop", fallback: "None needed" }
---

::::play{#silent-blade-play}
- **The idea:** enemies notice you by sight and by sound. Take away both, walk round behind them and press **RB**.
- **The tools:** a **Stealth Potion** halves how far enemies see and how loud you are, for **30 seconds**. You brew it at any bonfire for 50 souls and 2 **Alchemy Reagents**, from the first hour.
- **Later** rings and clothes do the same all day. Most of them come from one small altar in the Undead Settlement and cost **Bloody Coins**.
- **Start:** choose the class **Assassin** and the gift **Alchemy Reagents**. You begin with a quick knife, a small shield that parries and a mask that hides you a little.
- **Two weapons:** one for backs, one for bosses. They use different stones, so neither steals from the other.
- **There is no sneaking stance** in this game. Push the left stick only a little to walk. Enemies also don't take extra damage because they haven't seen you. It is the stab that hurts.
- **What can't be stabbed in the back:** dogs, slimes, mimics, giants, demons, nearly every boss, and the named **champions**, even if they look like enemies that can.
- **Bosses you can stab in the back:** :spoiler[the Abyss Watchers, the Deacons, Lilianne and Sister Friede, but not the rekindled Watcher], and every human opponent.
- **All other bosses:** the spear, the right resin and patience.
- **Load:** your clothes weigh next to nothing, so you always roll fast. The price is that hits hurt. Most of your levels after Dexterity go into health.
- **Honest warning:** this is a build for the fun of the levels. Boss fights take a little longer than with others. The numbers come from the mod's own files, nobody has played it. Whether the hiding effects add up is not known.
::::

::::play{#silent-blade-play-early stage=early}
- **Hotbar:** right hand the knife, later the **Iklwa**. **Buckler** on the left. Item slots: Estus, **Stealth Potion**, a resin.
- **The stab:** stand close behind a human-sized enemy, stand still for a moment, press **RB**. If you get a normal cut, you were too far away or too much to the side.
- **In a fight:** look first. Who stands alone, and which way does he face? Drink round the corner, walk up, stab, step back.
- **Seen anyway?** Go back to a doorway. Roll past one big swing and you are behind him again.
- **Groups:** never walk into the middle. Take the last one in the row, back off, and wait until the others turn away.
- **Reagents:** wear the [Apprentice Alchemist](db:rings/ring-apprentice-alchemist) badge when you run out of potions, and the assassins' badge at all other times.
- **Positioning and defence:** against bosses stay at the end of your spear. It reaches further than it looks.
- **Bosses:** the Iklwa with a resin. At :spoiler[the Deacons] thrusts do more, and you can stab the single ones at the edge.
- **Watch out for:** dogs. They turn quickly and have no back. Use the spear.
::::

::::play{#silent-blade-play-mid stage=mid}
- **Hotbar:** right hand [Dragon's Blood Blades](db:weapons/weapon-dragons-blood-blades), then the **Iklwa**. **Tap Y** holds the blades as a pair.
- **In a fight:** the blades for everything with a back, the spear for the rest. The silent ring is always on, so you only need the potion for eyes.
- **After one stab** the enemy lies on the floor. If he lives, walk behind him while he gets up and stab again. Knights in the castle need two or three.
- **Full health matters:** [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring) only works while you are unhurt. A sneak attack nearly always is.
- **Coins:** each kill has a 10% chance of a **Bloody Coin** while you wear the badge. The blades come first, then the clothes.
- **Positioning and defence:** you wear cloth. When a plan fails, leave by the way you came.
- **Bosses:** Iklwa and resin: **Gold** for most, **Human Pine** for :spoiler[the Dancer and the Beheaded Knight], **Pale** for :spoiler[the Old Demon King and the Dragonslayer Armour]. Swap the hiding rings for health and stamina.
- **The best one:** :spoiler[Lilianne] has a back. Most of her kind do not.
- **Watch out for:** :spoiler[Yhorm], who shrugs off thrusts. One charge of the sword from his own city brings him down, then a resin on the spear does the rest.
::::

::::play{#silent-blade-play-late stage=late}
- **Hotbar:** twin blades +10 and Iklwa +10. All flasks as Estus: you have no use for focus.
- **In a fight:** whole Shadow set, [Obscuring Ring](db:rings/ring-obscuring-ring) and [Assassin's Insignia](db:rings/ring-assassins-insignia). Keep potions for archers and open squares.
- **Stronger stabs:** the [Hornet Ring](db:rings/ring-hornet-ring) and the Shadow Mask both raise them.
- **Positioning and defence:** 40 and later 50 Vigor let you survive one mistake. Two in a row kill you.
- **Bosses:** :spoiler[Sister Friede] can be stabbed in her first and last part. :spoiler[Euclus and Gael] cut everything you have, and :spoiler[Midir] everything but lightning. These fights are long.
- **Second and third playthrough:** the early enemies have far more health now. Everything you wear comes with you, so you hide as well as before.
- **Skip what you can:** these runs lead you past most enemies. Nobody sneaks past better than you.
- **Watch out for:** the rematches are bosses only. There you are a spear fighter in thin clothes, so wear your protection rings.
::::

::::bracket{#silent-blade-b-13-20 stage=early levels="13–20" after=06-settlement-1-gifts}
- **Attributes:** Vigor **15**, Dexterity **20**.
- **Gear check:** Sharp Bandit's Knife at **+1**, Thief Mask, two Stealth Potions. The **Iklwa** waits a few steps ahead.
- **At 20:** 15 Vigor, 10 Attunement, 14 Endurance, 10 Vitality, 10 Strength, 20 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-21-26 stage=early levels="21–26" after=13-yoel-kit}
- **Attributes:** Vigor **18**, Dexterity **23**.
- **Gear check:** Iklwa at **+3**, Sharp. Assassin's Brotherhood badge, [Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring).
- **At 26:** 18 Vigor, 10 Attunement, 14 Endurance, 10 Vitality, 10 Strength, 23 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-27-34 stage=early levels="27–34" after=15-wolnir-spend}
- **Attributes:** Vigor **20**, Dexterity **29**.
- **Gear check:** Iklwa at **+3** or **+4**. Ten Bloody Coins for the silent ring.
- **At 34:** 20 Vigor, 10 Attunement, 14 Endurance, 10 Vitality, 10 Strength, 29 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-35-43 stage=early levels="35–43" after=24-shrine-2-level}
- **Attributes:** Dexterity **32** for the blades, Vigor **24**, Endurance **16**.
- **Gear check:** Iklwa at **+5** or **+6**, [Assassin's Insignia](db:rings/ring-assassins-insignia) on. Ten more Bloody Coins.
- **At 43:** 24 Vigor, 10 Attunement, 16 Endurance, 10 Vitality, 10 Strength, 32 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-44-56 stage=mid levels="44–56" after=40-shrine-3-plan}
- **Attributes:** Dexterity **40**, Vigor **27**, Endurance **18**.
- **Gear check:** Blades at **+4**, Iklwa at **+6** to **+8**. The Shadow Garb, if your coins allow.
- **At 56:** 27 Vigor, 10 Attunement, 18 Endurance, 10 Vitality, 10 Strength, 40 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-57-78 stage=mid levels="57–78" after=53-pontiff-ready}
- **Attributes:** Vigor **39**, Endurance **28**. This is where you stop being fragile.
- **Gear check:** Iklwa at **+10**, blades at **+5**. [Obscuring Ring](db:rings/ring-obscuring-ring), [Hornet Ring](db:rings/ring-hornet-ring), the whole Shadow set.
- **At 78:** 39 Vigor, 10 Attunement, 28 Endurance, 10 Vitality, 10 Strength, 40 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-79-92 stage=late levels="79–92" after=65-shrine-5-plan}
- **Attributes:** Dexterity **50**, Vigor **42**, Endurance **29**.
- **Gear check:** Blades at **+7** or higher with Metallic Titanite. [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3) for bosses.
- **At 92:** 42 Vigor, 10 Attunement, 29 Endurance, 10 Vitality, 10 Strength, 50 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-93-105 stage=late levels="93–105" after=70-rekindled-ready}
- **Attributes:** Dexterity **56**, Vigor **46**, Endurance **32**.
- **Gear check:** both weapons at **+10**.
- **At 105:** 46 Vigor, 10 Attunement, 32 Endurance, 10 Vitality, 10 Strength, 56 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-106-115 stage=late levels="106–115" after=86-r2-kiln-ready}
- **Attributes:** Dexterity **60**, Vigor **50**, Endurance **34**.
- **Gear check:** nothing new. A stock of resins and potions.
- **At 115:** 50 Vigor, 10 Attunement, 34 Endurance, 10 Vitality, 10 Strength, 60 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::bracket{#silent-blade-b-116-121 stage=late levels="116–121" after=92-r3-kiln-ready}
- **Attributes:** Endurance **40**.
- **Gear check:** everything from the last checkpoint.
- **At 121:** 50 Vigor, 10 Attunement, 40 Endurance, 10 Vitality, 10 Strength, 60 Dexterity, 10 Intelligence, 8 Faith, 12 Luck.
::::

::::loot{#silent-blade-loot-1 from=00-setup to=05-vordt}
- **Look for:** Alchemy Reagents for potions, and Titanite Shards. Two of them make the knife +1. Save the others for a spear.
- **Equip if found:** the badge from the [alchemist's corner](step:03-high-wall-1-alchemist). It brings reagents.
- **Swap when:** nothing beats your knife here.
- **Coins:** the first **Bloody Coin** lies above the [Club](step:03-high-wall-1-club), about 12 metres from it.
- **Keep:** every coin and every **Twinkling Titanite**.
::::

::::loot{#silent-blade-loot-2 from=06-settlement-1 to=09-shrine-1}
- **Look for:** the spear, and a **Sharp Gem** on the stone bridge.
- **Equip if found:** the Iklwa from the [house on the street](step:06-settlement-1-main-street), [Ring of Favor](step:06-settlement-1-blind-room), the [assassins' badge](step:07-settlement-2-dead-drop).
- **Swap when:** the **Iklwa** is at the same level as your knife. It stabs harder from behind too, and reaches further.
- **Coins:** two lie with the badge. More lie in or beside the [big house](step:06-settlement-1-big-house), level with the **3 Firebombs**, a little way from the [Demon's Spear](step:06-settlement-1-spear) and below it, and in the streets round the **2 Charcoal Pine Resin**.
- **Leave:** the [Bloodoath Rapier](step:06-settlement-1-rapier). It needs 10 Faith, and eats the Twinkling Titanite your blades need.
::::

::::loot{#silent-blade-loot-3 from=10-road to=16-caimar}
- **Look for:** Bloody Coins. Ten buy your silent steps.
- **Coins:** one lies some 20 metres from the **Bronze Axe** in the woods. Two lie in the catacombs: one close to the first bonfire, one further down, between the [Carthus Milkring](step:14-catacombs-milkring) and the **Grave Warden Cryomancy Tome**.
- **Equip if found:** [Chloranthy Ring](step:11-woods-flooded), then the [Assassin's Insignia](step:silent-blade-insignia).
- **Swap when:** nothing. The [Arched Ebony Blade](step:11-woods-arch) is a dark dagger, but weaker than your spear from behind.
- **Keep:** Twinkling Titanite. Fourteen take the twin blades to +4 in one visit.
::::

::::loot{#silent-blade-loot-4 from=17-cathedral-1 to=25-patches}
- **Look for:** Large Titanite Shards for the Iklwa, and ten more Bloody Coins.
- **Equip if found:** [Lloyd's Sword Ring](step:17-cathedral-1-ring), then the [twin blades](step:silent-blade-blades).
- **Swap when:** you have 32 Dexterity and the blades are at **+3** or better. Then they do all stabs.
- **Never wear:** the [Redeye Ring](step:21-farron-2-redeye). It makes enemies notice you sooner.
::::

::::loot{#silent-blade-loot-5 from=26-lake-1 to=40-shrine-3}
- **Look for:** Bloody Coins for the clothes, Titanite Chunks for the Iklwa.
- **Equip if found:** the [Leo Ring](step:31-irithyll-3-leo) at bosses. It adds damage when your thrust hits an enemy in the middle of his swing.
- **Swap when:** you own the [Shadow Garb](step:silent-blade-shadow). Each piece adds a little damage.
- **Keep:** the **Titanite Slab** from the maze. It goes into the Iklwa.
::::

::::loot{#silent-blade-loot-6 from=41-dancer to=53-pontiff}
- **Look for:** two or more **Titanite Slabs**: one per weapon.
- **Equip if found:** [Obscuring Ring](step:42-garden-rings) at once. [Hornet Ring](step:46-archdragon-1-hornet) in place of Lloyd's Sword Ring.
- **Swap when:** a boss waits: then the Obscuring Ring gives way to the [Chloranthy Ring](step:11-woods-flooded) or a protection ring.
- **Ignore:** the [Slumbering Dragoncrest Ring](step:42-garden-orbeck) for your fingers. Your Insignia is silent too and does more.
::::

::::loot{#silent-blade-loot-7 from=54-ariandel-1 to=65-shrine-5}
- **Look for:** Metallic Titanite for the blades.
- **Equip if found:** [Chloranthy Ring+3](step:62-midir-chloranthy) at bosses.
- **Swap when:** nothing. Try [Priscilla's Dagger](step:57-friede-dagger) for fun: by the mod's files it can hide you completely for 10 seconds. It needs 12 Dexterity, 10 Intelligence and 10 Faith, and you are two Faith short.
- **Leave:** the [Frayed Blade](step:60-ringed-1-frayed-blade). Take it for the list. It has no use for your stabs.
::::

::::loot{#silent-blade-loot-8 from=66-statues-1 to=71-ending-1}
- **Look for:** stones you still lack for **+10**.
- **Equip if found:** nothing new.
- **Swap when:** you farm tokens: then wear the badge whose token you want.
- **Keep:** unused stones and coins. They come with you.
::::

::::loot{#silent-blade-loot-9 from=72-r2-start to=86-r2-kiln}
- **Look for:** nothing you must have.
- **Equip if found:** [Life Ring+1](step:72-r2-start-ring) at bosses.
- **Swap when:** nothing. Your set is complete.
- **Use up:** potions. This run hurries past enemies, and a potion at each long road saves flasks.
::::

::::loot{#silent-blade-loot-10 from=87-r3-start to=92-r3-kiln}
- **Look for:** nothing. Your gear is complete.
- **Equip if found:** nothing new.
- **Swap when:** nothing.
- **Use up:** every ember, resin and potion you've saved.
::::

::::note{#silent-blade-note-class for=01-cemetery-character}
Choose the **Assassin**, and **Alchemy Reagents** as your gift. They become potions.
::::

::::note{#silent-blade-note-watchdog for=01-cemetery-boss}
No back to stab here. Knife in one hand, stay at its side, two cuts and away.
::::

::::note{#silent-blade-note-badges for=02-firelink-badges}
None of these is yours. Your badge lies in the Undead Settlement.
::::

::::note{#silent-blade-note-spells for=02-firelink-spells}
You never cast, so leave all five until souls are easy.
::::

::::note{#silent-blade-note-alchemist for=03-high-wall-1-alchemist}
Wear this badge until you reach the Undead Settlement. Two reagents make one **Stealth Potion**.
::::

::::note{#silent-blade-note-plaza for=04-high-wall-2-plaza}
Your first hard target. Drink a **Stealth Potion** in the passage, follow the winged knight and stab. It takes several stabs, so leave between them, or just take the loot unseen.
::::

::::note{#silent-blade-note-vordt for=05-vordt-boss}
No stabs here. Knife with **Human Pine Resin** if you can brew one: dark does a tenth more. Stay behind him.
::::

::::note{#silent-blade-note-spear for=06-settlement-1-main-street}
This is your boss weapon for the whole game. You can hold it at once. All **Titanite Shards** go into it from here.
::::

::::note{#silent-blade-note-dead-drop for=07-settlement-2-dead-drop}
Your altar and your badge. Wear it from now on, and remember the place: nearly all your best things are sold here.
::::

::::note{#silent-blade-note-weapon for=09-shrine-1-weapon}
Your weapon is the **Iklwa**. Aim for +3.
::::

::::note{#silent-blade-note-infuse for=09-shrine-1-infuse}
Do this now. **Sharp Gem** from the bridge on the **Iklwa**, and the **Farron Coal** for 1,000 souls. Sharp stays right for the whole game.
::::

::::note{#silent-blade-note-alchemy for=09-shrine-1-alchemy}
Brew **Stealth Potions** too: 50 souls and **2 reagents** each. Three are enough for one area. Keep the other reagents for resins.
::::

::::note{#silent-blade-note-ebony for=11-woods-arch}
The [Arched Ebony Blade](db:weapons/weapon-arched-ebony-blade) is a dagger, but your spear stabs harder. Take it for the list and keep your Twinkling Titanite.
::::

::::note{#silent-blade-note-sage for=12-sage-boss}
**Iklwa** with **Gold Pine Resin**: lightning does 20% more. He can't be stabbed in the back.
::::

::::note{#silent-blade-note-kit for=13-yoel-kit}
Skeletons and swordsmen all have a back. Brew three **Stealth Potions**. Your spear does little against bones from the front.
::::

::::note{#silent-blade-note-swordsman for=14-catacombs-swordsman}
He looks like the others, but he can't be stabbed in the back, and thrusts lose almost half. Put **Pale Pine Resin** on the **Iklwa**: magic is hardly cut. One thrust after each chain.
::::

::::note{#silent-blade-note-wolnir for=15-wolnir-boss}
No back here, and thrusts lose a fifth. **Pale Pine Resin** on the Iklwa: magic does 20% more.
::::

::::note{#silent-blade-note-spend for=15-wolnir-spend}
Keep **10,000 souls** back. Your next step buys silent steps with them.
::::

::::note{#silent-blade-note-caimar for=16-caimar-boss}
**Iklwa** with **Human Pine Resin**: dark does 15% more. No stabs.
::::

::::note{#silent-blade-note-evangelist for=18-cathedral-2-evangelist}
The others of her kind can be stabbed in the back, she can't. But thrusts do almost a fifth more. Stay behind her with the plain **Iklwa**, two thrusts, then a step back.
::::

::::note{#silent-blade-note-deacons for=19-deacons-boss}
**Iklwa** with **Charcoal** or **Gold Pine Resin**. Thrusts do 15% more, so this is a good fight for you.

:::plan
The clerics can be stabbed in the back, but only do it at the edge of the crowd. The others reach you as the stab ends.
:::
::::

::::note{#silent-blade-note-knight for=21-farron-2-knight}
No stab from behind here. Plain **Iklwa**: nothing of it is cut. Thrust once per opening.
::::

::::note{#silent-blade-note-redeye for=21-farron-2-redeye}
For the list only. On your finger it ruins the build.
::::

::::note{#silent-blade-note-stray-demon for=22-farron-3-demon}
Your worst match so far: thrusts lose 40%. Use a resin: **Gold**, **Pale** and **Human Pine** all lose only a quarter.
::::

::::note{#silent-blade-note-watchers for=23-watchers-boss}
These men can be stabbed in the back. **Iklwa** with **Pale Pine Resin**: magic does 20% more and thrusts 10%.

:::plan
While the red-eyed one holds the main one, walk behind your target, stand still, **RB**. In the second part thrust once after each leap.
:::
::::

::::note{#silent-blade-note-shop-weapon for=24-shrine-2-weapon}
**Large Titanite Shards** go into the Iklwa. Bring your **Twinkling Titanite** too, the next step spends it.
::::

::::note{#silent-blade-note-shop-infuse for=24-shrine-2-infuse}
Done already, if the Iklwa is Sharp. Dragon's Blood Blades take no gem.
::::

::::note{#silent-blade-note-shop-sorcery for=24-shrine-2-halflight}
Leave these for later. In this visit your souls go into levels and the blades.
::::

::::note{#silent-blade-note-demon for=26-lake-1-demon}
No stabs. **Gold** or **Human Pine Resin** on the Iklwa. Never fire.
::::

::::note{#silent-blade-note-demon-king for=28-lake-3-boss}
**Pale Pine Resin** on the Iklwa: magic does 20% more. Never fire.
::::

::::note{#silent-blade-note-rival for=29-irithyll-1-rival}
He is a person, so he has a back. While he fights your partner, walk behind him with the blades and press **RB**.
::::

::::note{#silent-blade-note-hall for=31-irithyll-3-hall}
The witches can't be stabbed in the back. A potion still gets you close before they cast, and then the **Iklwa** is quick enough. The thin servants do have a back.
::::

::::note{#silent-blade-note-jailers for=33-dungeon-1-jailers}
They only hurt you while they **look at you**. Silent ring, a potion, and mostly one stab each. This is where the build feels best.
::::

::::note{#silent-blade-note-champion for=36-labyrinth-champion}
No stab here, and plain thrusts lose a fifth. **Gold**, **Pale** or **Human Pine Resin** on the **Iklwa**: none of the three is cut. Never fire.
::::

::::note{#silent-blade-note-yhorm for=37-yhorm-boss}
Your spear loses 40% here. **Gold** or **Human Pine Resin** on it: lightning and dark both do 20% more. Use the **Storm Ruler** for its one full charge, then go back to the spear.
::::

::::note{#silent-blade-note-wyvern for=38-anor-londo-wyvern}
**Charcoal Pine Resin** on the Iklwa: fire does 20% more.
::::

::::note{#silent-blade-note-aldrich for=39-aldrich-boss}
A good one: thrusts and lightning both do 15% more. **Iklwa** with **Gold Pine Resin**. No stabs.
::::

::::note{#silent-blade-note-plan for=40-shrine-3-plan}
You buy no spells for yourself. First the Shadow pieces at the Dead Drop, then the Iklwa, then the list.
::::

::::note{#silent-blade-note-altar for=40-shrine-3-altar-assassins}
You own the [Assassin's Insignia](db:rings/ring-assassins-insignia) already. Your coins go into the **Shadow** clothes.
::::

::::note{#silent-blade-note-up-weapon for=40-shrine-3-weapon}
The **Iklwa** to +8. Keep the slab for its last level.
::::

::::note{#silent-blade-note-dancer for=41-dancer-boss}
**Human Pine Resin** on the Iklwa: dark does 20% more. Her back is the safe place, but there is no stab for her.
::::

::::note{#silent-blade-note-obscuring for=42-garden-rings}
The [Obscuring Ring](db:rings/ring-obscuring-ring) is half a potion that never ends: enemies see only half as far. Put it on here.
::::

::::note{#silent-blade-note-garden for=42-garden-boss}
**Gold Pine Resin** on the Iklwa. Plain thrusts lose a fifth.
::::

::::note{#silent-blade-note-gate for=43-castle-1-gate}
All the priests can be stabbed in the back. Drink a potion and take those at the edge first, then nobody heals the rest.
::::

::::note{#silent-blade-note-headless for=44-castle-2-boss}
**Human Pine Resin** on the Iklwa. His later shield cuts plain hits, but not dark.
::::

::::note{#silent-blade-note-pair for=45-untended-boss}
The first one: **Pale Pine Resin** on the Iklwa, from behind his legs. The second has a back you can stab.

:::plan
1. Swap to the blades when the first one falls.
2. Let her dash or finish a two-hit string, walk round her and press **RB**.
3. She is fast. No clean chance? One thrust with the spear, **Charcoal Pine Resin** on it.
:::
::::

::::note{#silent-blade-note-hornet for=46-archdragon-1-hornet}
The [Hornet Ring](db:rings/ring-hornet-ring) makes every stab stronger. It takes the place of Lloyd's Sword Ring.
::::

::::note{#silent-blade-note-armour for=46-archdragon-1-boss}
No stab, no parry. But thrusts lose only 20% where swords lose 40. **Pale Pine Resin** on the Iklwa.
::::

::::note{#silent-blade-note-storm for=47-archdragon-2-boss}
First part **Gold Pine Resin**. Second part **Human Pine Resin**, never Gold.
::::

::::note{#silent-blade-note-princes for=50-princes-boss}
**Gold Pine Resin** for the elder. For the younger on his back go on plain: thrusts do a tenth more and lightning loses a fifth.
::::

::::note{#silent-blade-note-ten for=51-shrine-4-ten}
The **Iklwa** goes to +10 first. The next slab takes the blades to +5.
::::

::::note{#silent-blade-note-list for=51-shrine-4-halflight}
[Hidden Body](db:spells/spell-hidden-body) sounds made for you, but it wants 20 Intelligence. A potion does the same. Buy it only for the list.
::::

::::note{#silent-blade-note-shells for=51-shrine-4-shells}
Take the [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus) first: 12% more weapon damage. It replaces the Ring of Favor.
::::

::::note{#silent-blade-note-pontiff for=53-pontiff-boss}
**Iklwa** with **Gold** or **Charcoal Pine Resin**: both do a tenth more, and so do thrusts. Keep half your flasks for the second bar.
::::

::::note{#silent-blade-note-duelist for=55-ariandel-2-duelist}
He is a person. Let a swing pass, step behind him, **RB** with the blades.
::::

::::note{#silent-blade-note-master for=56-ariandel-3-boss}
**Charcoal Pine Resin** on the Iklwa. Thrusts aren't cut on the man. Neither of them can be stabbed.
::::

::::note{#silent-blade-note-friede for=57-friede-boss}
A duel between two assassins. She **can** be stabbed in the back in her first and last part.

:::plan
1. **Part 1:** when she leaps out of hiding and misses, walk behind her. Blades, **RB**.
2. **Part 2:** Iklwa with **Gold Pine Resin** at the giant's back. He can't be stabbed.
3. **Part 3:** only after a long combo or a big landing. Otherwise one thrust with **Human Pine Resin**.
:::
::::

::::note{#silent-blade-note-demons for=59-dreg-2-boss}
**Gold Pine Resin** on the Iklwa. Never fire. No stabs.
::::

::::note{#silent-blade-note-ringed for=60-ringed-1-champion}
This one can't be stabbed. **Charcoal Pine Resin** on the **Iklwa**: fire isn't cut, thrusts and lightning lose a fifth.

The ordinary knights of this city do have a back. They take two stabs or more each, so walk past those who guard nothing.
::::

::::note{#silent-blade-note-ledo for=61-ringed-2-ledo}
A person with slow swings: the best target in this city. Roll past the hammer and stab.
::::

::::note{#silent-blade-note-midir for=62-midir-boss}
**Gold Pine Resin**: lightning isn't cut, all else loses 40% or more. Only the head.
::::

::::note{#silent-blade-note-euclus for=63-euclus-boss}
He cuts everything by about a third. **Charcoal Pine Resin** loses the least. Never Gold.
::::

::::note{#silent-blade-note-gael for=64-gael-boss}
He can't be stabbed from behind. Thrusts lose 35%, swords 45, so the Iklwa is right. One thrust after the cape has passed.
::::

::::note{#silent-blade-note-finish for=65-shrine-5-weapon}
Now the blades: **Metallic Titanite** takes them on from +5.
::::

::::note{#silent-blade-note-statue-watchers for=66-statues-1-watchers-1}
Same as the first time: **Pale Pine Resin**, and a stab when another one holds your target.
::::

::::note{#silent-blade-note-statue-armour for=67-statues-2-armour}
**Pale Pine Resin** on the Iklwa.
::::

::::note{#silent-blade-note-statue-headless for=67-statues-2-headless}
**Human Pine Resin** on the Iklwa.
::::

::::note{#silent-blade-note-farm-altar for=68-farm-1-assassins}
The blades are yours already, so you need **20 coins**, not 30.
::::

::::note{#silent-blade-note-cinder for=69-kiln-boss}
**Human Pine** or **Gold Pine Resin** on the Iklwa. No stabs.
::::

::::note{#silent-blade-note-rekindled for=70-rekindled-watcher}
**Pale Pine Resin** on the Iklwa: magic does 20% more and thrusts 10%. Unlike the first time, he can't be stabbed in the back. One thrust when a string has really ended.
::::

::::note{#silent-blade-note-rekindled-giant for=70-rekindled-yhorm}
Thrusts lose 40%. **Gold** or **Human Pine Resin**: lightning and dark both do 20% more.
::::

::::note{#silent-blade-note-stock for=71-ending-1-souls}
Brew ten **Stealth Potions** and five of each resin with what your reagents allow.
::::

::::note{#silent-blade-note-r2-kept for=72-r2-start-kept}
Everything that hides you came along.
::::

::::note{#silent-blade-note-r2-guardian for=72-r2-start-guardian}
**Pale Pine Resin** on the Iklwa.
::::

::::note{#silent-blade-note-r2-vordt for=72-r2-start-boss}
**Human Pine Resin**, from behind.
::::

::::note{#silent-blade-note-r2-sage for=73-r2-settlement-sage}
**Gold Pine Resin**.
::::

::::note{#silent-blade-note-r2-swamp for=73-r2-settlement-demon}
Any resin except fire. Thrusts alone lose 40%.
::::

::::note{#silent-blade-note-r2-swordsman for=74-r2-catacombs-swordsman}
**Pale Pine Resin** on the Iklwa. Thrusts alone lose almost half, and he has no back to stab.
::::

::::note{#silent-blade-note-r2-wolnir for=74-r2-catacombs-boss}
**Pale Pine Resin**.
::::

::::note{#silent-blade-note-r2-crowd for=75-r2-cathedral-boss}
**Charcoal** or **Gold Pine Resin**, and thrusts.
::::

::::note{#silent-blade-note-r2-pair for=76-r2-graves-boss}
**Pale Pine Resin** for the first one, blades in her back for the second.
::::

::::note{#silent-blade-note-r2-knight for=77-r2-farron-darkwraith}
Plain Iklwa, one thrust per opening.
::::

::::note{#silent-blade-note-r2-watchers for=77-r2-farron-boss}
**Pale Pine Resin**, and a stab while they fight each other.
::::

::::note{#silent-blade-note-r2-wyvern for=78-r2-irithyll-wyvern}
**Charcoal Pine Resin**.
::::

::::note{#silent-blade-note-r2-aldrich for=79-r2-aldrich-boss}
**Gold Pine Resin**.
::::

::::note{#silent-blade-note-r2-hall for=80-r2-dungeon-hall}
Drink a potion before the great hall. With your gear you have a good chance to cross it unseen.
::::

::::note{#silent-blade-note-r2-yhorm for=80-r2-dungeon-boss}
One charge of the **Storm Ruler** again. For the rest **Gold** or **Human Pine Resin** on the Iklwa.
::::

::::note{#silent-blade-note-r2-dancer for=81-r2-castle-dancer}
**Human Pine Resin**, from behind her.
::::

::::note{#silent-blade-note-r2-headless for=82-r2-archives-knight}
**Human Pine Resin**.
::::

::::note{#silent-blade-note-r2-princes for=82-r2-archives-princes}
**Gold Pine Resin** for the elder, plain for the younger.
::::

::::note{#silent-blade-note-r2-pontiff for=83-r2-moonlight-boss}
**Gold** or **Charcoal Pine Resin**.
::::

::::note{#silent-blade-note-r2-cinder for=86-r2-kiln-boss}
**Human Pine** or **Gold Pine Resin**.
::::

::::note{#silent-blade-note-r3-guardian for=87-r3-start-guardian}
**Pale Pine Resin** on the Iklwa.
::::

::::note{#silent-blade-note-r3-vordt for=87-r3-start-vordt}
**Human Pine Resin**.
::::

::::note{#silent-blade-note-r3-wolnir for=87-r3-start-wolnir}
**Pale Pine Resin**.
::::

::::note{#silent-blade-note-r3-watchers for=88-r3-lords-1-watchers}
**Pale Pine Resin**, and a stab when one turns his back.
::::

::::note{#silent-blade-note-r3-aldrich for=89-r3-lords-2-devourer}
**Gold Pine Resin**.
::::

::::note{#silent-blade-note-r3-giant for=89-r3-lords-2-giant}
One charge of the **Storm Ruler**, then **Gold** or **Human Pine Resin** on the Iklwa. Never plain.
::::

::::note{#silent-blade-note-r3-dancer for=90-r3-castle-dancer}
**Human Pine Resin**.
::::

::::note{#silent-blade-note-r3-princes for=90-r3-castle-princes}
**Gold Pine Resin**, then plain for the younger.
::::

::::note{#silent-blade-note-r3-pontiff for=91-r3-moonlight-boss}
**Gold** or **Charcoal Pine Resin**.
::::

::::note{#silent-blade-note-r3-cinder for=92-r3-kiln-boss}
Use up the last of your **Human Pine** or **Gold Pine Resin**.
::::

::::step{#silent-blade-insignia kind=unlock priority=recommended est=5m after=15-wolnir-spend at="The Assassin's Dead Drop, Dilapidated Bridge" learn="hb:12-covenants" grants="Silent steps, softer falls and 10% more stamina" ifSkipped="You need a Stealth Potion for every approach. Part 40 buys the ring anyway"}
### Buy silent steps
Everybody buys this ring in Part 40. You do it now.

1. Count your **Bloody Coins**. You need **10**. Several lay on your way, and each kill with the badge had a chance of one.
2. Travel to **Dilapidated Bridge** with **10,000 souls** and go a short way back up the path to the small altar by the cliff.
3. Your build page names where they lie. Coins short? The altar sells one for **1,000 souls and 3 Titanite Shards**. Buy one or two at most, once the **Iklwa** is at +3. Still short? Leave this step open and come back after the Cathedral.
4. Buy the [Assassin's Insignia](db:rings/ring-assassins-insignia) and put it on.

Done when: you wear the ring.
::::

::::step{#silent-blade-blades kind=unlock priority=recommended est=7m after=24-shrine-2-weapon at="The Assassin's Dead Drop, then Andre" learn="hb:12-covenants,hb:06-upgrades" grants="One of the strongest stabs from behind in the game" ifSkipped="You go on stabbing with the Iklwa. That does about a tenth less now, and a fifth less at the end"}
### Buy the twin blades
1. Have **32 Dexterity**.
2. Travel to **Dilapidated Bridge** with **10 Bloody Coins** and **3,750 souls**. The altar sells missing coins for 1,000 souls and 3 **Titanite Shards** each.
3. Buy [Dragon's Blood Blades](db:weapons/weapon-dragons-blood-blades).
4. Travel to **Firelink Shrine**. Ask **Andre** to reinforce them with **Twinkling Titanite**: 2, 3, 4 and 5 stones for +1 to +4.
5. Put them in the first right slot and the **Iklwa** in the second.

Their plain cuts are weaker than your spear's. Use them for backs.

Done when: you hold the blades.
::::

::::step{#silent-blade-shadow kind=collect priority=recommended est=8m after=40-shrine-3-altar-assassins at="The Assassin's Dead Drop, Dilapidated Bridge" learn="hb:12-covenants" grants="10% more weapon damage, and you are harder to see" ifSkipped="You keep your first clothes. Potions and rings still hide you"}
### Dress as a shadow
Four pieces, **35 Bloody Coins** and **15,500 souls** in all. Buy them one by one, in this order:

1. **Shadow Garb**: 15 coins, 5,000 souls. 4% more damage and the best hiding.
2. **Shadow Mask**: 10 coins, 3,500 souls. 2% more damage, and stronger stabs. It replaces the Thief Mask.
3. **Shadow Gauntlets** and **Shadow Leggings**: 5 coins and 3,500 souls each. 2% each.

Keep the badge on and let the coins come by themselves. Leave this step open and return after the castle. Don't buy more than a few coins with souls: you need those for levels now.

Done when: you wear all four pieces.
::::
