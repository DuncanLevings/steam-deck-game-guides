---
id: dragonslayer
title: "Dragonslayer"
summary: "A heavy spear that throws lightning, a lightning blade cast from a chime, and your own healing. The weapon exists in this strength only here, and an early detour brings it by about hour 16. Planned from the numbers, not yet played."
online: "Level 50, with the Dragonslayer Spear turned to lightning"
sources:
  - { title: "Seeker of Fire 2, mod page. Its own data files gave every number here. No published build was found; the plan is ours and not play-tested", url: "https://www.nexusmods.com/darksouls2/mods/978" }
stages:
  - { id: early, title: "Mace and shield",   from: "level 5" }
  - { id: mid,   title: "The knight's spear", from: "goal:dragonslayer-spear-goal" }
  - { id: late,  title: "Great lightning",   from: "level 88" }
goals:
  - id: dragonslayer-spear-goal
    kind: item
    target: "[Dragonslayer Spear](db:boss-weapons/boss-dragonslayer-spear), turned to lightning"
    by: "14-belfry-luna"
    unlocks: "The whole build. On paper 351 damage at +1, against 244 for a Mace at +5"
    steps: [dragonslayer-bridge, dragonslayer-knight, dragonslayer-boltstone, dragonslayer-trade]
  - id: dragonslayer-dex-25
    kind: other
    target: "16 Strength, 25 Dexterity, 14 Faith"
    by: "14-belfry-luna"
    unlocks: "Using the spear without a penalty"
  - id: dragonslayer-faith-20
    kind: other
    target: "Faith 20"
    by: "15-sinners-rise"
    unlocks: "Casting [Lightning Sword](db:spells/spell-lightning-sword)"
  - id: dragonslayer-spear-5
    kind: item
    target: "The spear at +5, 15 Petrified Dragon Bones"
    by: "42-castle-2-mirror"
    unlocks: "About 560 damage with 42 Faith"
  - id: dragonslayer-mace-8
    kind: item
    target: "A plain Mace at +8 or better"
    by: "42-castle-2-mirror"
    unlocks: "An answer to the boss that shrugs off lightning most"
    steps: [dragonslayer-mace]
  - id: dragonslayer-faith-42
    kind: other
    target: "Faith 42"
    by: "41-castle-1"
    unlocks: "Casting [Sunlight Spear](db:spells/spell-sunlight-spear)"
  - id: dragonslayer-faith-50
    kind: other
    target: "Faith 50"
    by: "58-dark-chasm"
    unlocks: "Using the Dragon Chime"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Morning Star from the start (15 Strength), then a Mace (12), +5 before the detour", via: "Lenigrast in Majula, 1,200", fallback: "Stay with the Morning Star" }
      - { stage: mid, item: "[Dragonslayer Spear](db:boss-weapons/boss-dragonslayer-spear) with a Boltstone in it", via: "step:dragonslayer-trade", fallback: "The same spear without the stone, or the Mace until phase 22 gives you the soul" }
      - { stage: late, item: "The same spear at +5, with [Sunlight Blade](db:spells/spell-sunlight-blade)", via: "step:34-amana-1-blade", fallback: "+4 and no blade spell" }
  - slot: Second weapon
    tiers:
      - { stage: mid, item: "The plain Mace. Never infuse it", via: "You carried it from the start", fallback: "The free one in Huntsman's Copse" }
      - { stage: late, item: "The plain Mace at +8, later +10", via: "step:dragonslayer-mace", fallback: "+6, with stones from Chloanne" }
  - slot: Casting tool
    tiers:
      - { stage: early, item: "Cleric's Sacred Chime (10 Faith)", via: "You start with it", fallback: "Licia sells another for 1,400" }
      - { stage: mid, item: "Priest's Chime (18 Faith), upgraded with ordinary titanite", via: "step:05-forest-3-dragoncrest", fallback: "Cleric's Sacred Chime" }
      - { stage: late, item: "Priest's Chime +10 with a Boltstone, then the Dragon Chime (50 Faith)", via: "step:58-dark-chasm-rank", fallback: "Priest's Chime" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Silver Eagle Kite Shield (10 Strength, 5 Dexterity)", via: "Maughlin in Majula, 1,500", fallback: "Your Cleric's Parma" }
      - { stage: mid, item: "Silver Eagle Kite Shield. It weighs only 3, and the spear weighs 10", via: "Keep it", fallback: "Golden Wing Shield (12 Strength, 8 Dexterity) from the [platform](step:22-cathedral-villard)" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your Archdrake robes", via: "You start with them", fallback: "Nothing better fits your load yet" }
      - { stage: late, item: "The Dragonslayer armour, 29 in weight. Leave a piece off below 25 Vitality", via: "Melentia, 19,500 for all four, once its first owner is beaten", fallback: "Single pieces that keep you under 70% load" }
  - slot: Rings
    tiers:
      - { stage: early, item: "Southern Ritual Band, Ring of Prayer, [Ring of Binding](db:rings/ring-ring-of-binding)", via: "Your starting gift, your class, and the first beach", fallback: "[Blue Seal](db:rings/ring-blue-seal) in an empty slot" }
      - { stage: mid, item: "Southern Ritual Band, [Old Leo Ring](db:rings/ring-old-leo-ring), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), [Havel's Ring](db:rings/ring-havels-ring)", via: "step:22-cathedral-knight", fallback: "[Sun Seal](db:rings/ring-sun-seal) once you no longer need the load" }
      - { stage: late, item: "[Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), Old Leo Ring, [Ring of Favor](db:rings/ring-ring-of-favor), [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring)", via: "step:42-castle-2-passage", fallback: "[Life Ring](db:rings/ring-life-ring) instead of the Clutch Ring" }
---

::::play{#dragonslayer-play}
- **The idea:** stab from behind a shield, throw a bolt when the enemy steps back, and swing a blade of lightning into a long opening. Start as a **Cleric** with the **Southern Ritual Band**: that plain ring exists nowhere else.
- **Hotbar:** main weapon in the right hand, plain Mace in the second right slot. Shield in the left hand, chime in the second left slot. Spells on the D-pad.
- **In a fight:** shield up, one or two stabs after the enemy's string, back off. Heal at range, never beside a boss.
- **Bosses:** lightning suits more of them than any other element. About one in five shrugs off a good part of it. Even then the spear usually beats the Mace.
- **Watch out for:** the spear weighs 10 and you have little Vitality. Check your load after every change of gear.
- **When it is weak:** until the detour in phase 13 you are an ordinary Mace fighter who is saving points for a weapon you don't own yet.
::::

::::play{#dragonslayer-play-early stage=early}
- **Hotbar:** [Heal](db:spells/spell-heal) and [Emit Shock](db:spells/spell-emit-shock). Both need **12 Faith**, so raise it by two first. The Ring of Prayer should cover the gap until then.
- **In a fight:** shield up, wait, one hit, shield up. Take the Mace in both hands (tap Y) for a big opening.
- **Bosses:** the Mace does strike damage. That hurts the :spoiler[Pursuer] more than anything else you own. Put Gold Pine Resin on it for the :spoiler[Moonlight Princess].
- **:spoiler[Covetous Demon]:** strikes do about a third less. Set [Fireball](db:spells/spell-fireball), which needs no stats, and cast it from the Pyromancy Flame. Hit the tail with the Mace between throws.
- **Watch out for:** 8 Endurance is three or four actions. Always keep one roll back.
::::

::::play{#dragonslayer-play-mid stage=mid}
- **Hotbar:** Lightning Sword and Heal. Then [Great Lightning Spear](db:spells/spell-great-lightning-spear) at 28 Faith.
- **Controls:** RB stabs. **RT in one hand** stabs and throws a bolt. In both hands the first RT is a strong stab, and the second one throws.
- **In a fight:** open with a one-handed RT from a few steps away. Close in behind the shield and stab. When the boss retreats, throw again.
- **Lightning Sword:** 8 casts. It swings right in front of you and, on paper, hits harder than any thrown miracle you have before 42 Faith. Use it after a boss's longest attack.
- **Bosses:** lightning is at its best against :spoiler[the Chariot, the Crypt Apostle, the Rotten, the Song Demon and the Aged Smelter Demon]. Most others take about two thirds of it, which is normal.
- **:spoiler[Skeleton Lords]:** the plain Mace. Bones laugh at thrusts.
- **:spoiler[Mytha]:** half the lightning is lost, but she dislikes thrusts, so stay with the spear.
- **:spoiler[Freja]:** resists lightning and thrusts. Spear and Mace come out about even there. Hit a head, whichever you hold.
- **Watch out for:** each bolt wears the spear. A bonfire mends it. Carry **Repair Powder** on long roads.
::::

::::play{#dragonslayer-play-late stage=late}
- **Hotbar:** [Sunlight Spear](db:spells/spell-sunlight-spear) (42 Faith, 2 slots), Lightning Sword, and a heal. Sunlight Blade goes in when you have a slot to spare.
- **In a fight:** cast Sunlight Blade before the fog. Sunlight Spears first, while the boss walks up, then the spear.
- **Bosses:** use lightning on all of them except the next one.
- **:spoiler[Mirror Knight]:** plain Mace, both hands, only healing in your slots. Lightning loses 70% here.
- **:spoiler[Velstadt, the Fume Knight and the Prince of Alken]:** they resist nearly half, yet the spear still beats your Mace. Expect long fights.
- **:spoiler[Aldia]:** the spear, not the Mace: he takes 30% less from strikes.
- **[Lightning Strike](db:spells/spell-lightning-strike)** (38 Faith) sends bolts along the ground. Try it on big, slow bosses.
- **Later playthrough:** the same fights with 10 to 70% more boss health and the same casts. Two Sunlight Spears and the spear at +5 are what carry you. For :spoiler[the Mirror Knight] have the Mace at +10.
::::

::::bracket{#dragonslayer-b-05-20 stage=early levels="5–20"}
- **Attributes:** Faith **12** first, Strength **12**, then Vigor 16, Endurance 8.
- **Spells:** Heal, and Emit Shock from the [Forest](step:04-forest-2-locked-wing).
- **Gear check:** a Mace from Lenigrast, +1 or +2, and a shield.
::::

::::bracket{#dragonslayer-b-21-30 stage=early levels="21–30"}
- **Attributes:** Strength **16** for the spear, Intelligence **8**. Two people on this route won't talk to you below 8.
- **Gear check:** Mace **+3**. Priest's Chime in the bag: 13 Faith and the Ring of Prayer should be enough to use it.
::::

::::bracket{#dragonslayer-b-31-46 stage=early levels="31–46"}
- **Attributes:** Dexterity **21**, Faith 14. These points do nothing for the Mace. They make the spear work on the day you get it.
- **Gear check:** Mace **+5**. Three Large Titanite Shards lie in the Bastille, two in [McDuff's workshop](step:12-bastille-1-mcduff) and one [below the hall](step:13-bastille-2-way).
::::

::::bracket{#dragonslayer-b-47-50 stage=early levels="47–50"}
- **Attributes:** Dexterity **25**. The early boss pays for these four levels and for the weapon.
- **Gear check:** the spear at +1 with the Boltstone in it.
::::

::::bracket{#dragonslayer-b-51-62 stage=mid levels="51–62"}
- **Attributes:** Faith **20**, then Vigor 19, Vitality 8.
- **Spells:** Lightning Sword, free in the [first belfry](step:14-belfry-luna-sword), and Heal.
- **Gear check:** spear **+2**, Havel's Ring, load under 70%. Put the Mace in the box if you're over.
::::

::::bracket{#dragonslayer-b-63-70 stage=mid levels="63–70"}
- **Attributes:** Vigor **25**, Vitality 10. You have been thin for a long time.
- **Gear check:** Priest's Chime at +3, Mace at +6 for the backup role.
::::

::::bracket{#dragonslayer-b-71-79 stage=mid levels="71–79"}
- **Attributes:** Faith **28**, Endurance 9.
- **Spells:** Great Lightning Spear from the [windmill](step:20-earthen-peak-spells). Lightning Sword stays.
- **Gear check:** spear **+3**. The sixth bone lies among the [crystals in Tseldora](step:27-tseldora-1-crystals).
::::

::::bracket{#dragonslayer-b-80-87 stage=mid levels="80–87"}
- **Attributes:** Attunement **13** for a third spell, Vigor 28, Endurance 11.
- **Spells:** Lightning Sword, Great Lightning Spear, [Med Heal](db:spells/spell-med-heal).
- **Gear check:** the spare Boltstone from the [Shaded Ruins](step:24-shaded-ruins-pots) in the Priest's Chime.
::::

::::bracket{#dragonslayer-b-88-103 stage=late levels="88–103"}
- **Attributes:** Faith **42**, Vitality 12.
- **Spells:** Sunlight Spear from the [Pit](step:33-exiles-pit) and the one from the [medals](step:33-exiles-medals). Each takes two slots.
- **Gear check:** spear **+4**, Mace **+8** before the castle's mirror boss.
::::

::::bracket{#dragonslayer-b-104-119 stage=late levels="104–119"}
- **Attributes:** Vigor **38**, Endurance 14, Vitality 15.
- **Gear check:** spear **+5**, Southern Ritual Band+1.
::::

::::bracket{#dragonslayer-b-120-132 stage=late levels="120–132"}
- **Attributes:** Faith **50**, Endurance 16, Vitality 18.
- **Spells:** Splintering Lightning Spear (46 Faith) from [Shulva](step:50-shulva-2-spear), if you want one more.
- **Gear check:** Lightning Clutch Ring for bosses. Off again where you die a lot: physical hits hurt more with it.
::::

::::bracket{#dragonslayer-b-133-142 stage=late levels="133–142"}
- **Attributes:** Attunement 16, Vigor 40, Vitality 20, Endurance 19. All together: Vigor 40, Endurance 19, Vitality 20, Attunement 16, Strength 16, Dexterity 25, Adaptability 2, Intelligence 8, Faith 50.
- **Gear check:** the **Dragon Chime**, raised with Twinkling Titanite.
::::

::::bracket{#dragonslayer-b-143-167 stage=late levels="143–167"}
- **Attributes:** Vitality **29**, Endurance 26, Vigor 45, Attunement 20.
- **Gear check:** all four pieces of the Dragonslayer armour under 70% load. Mace +10.
::::

::::bracket{#dragonslayer-b-168-208 stage=late levels="168–208"}
- **Attributes:** Adaptability **20** for faster drinking, Vigor 50, Attunement 25, Vitality 34, Endurance 30, Strength 20.
- **Gear check:** nothing new. The spear hardly gains from more Faith after 50.
::::

::::loot{#dragonslayer-loot-1 from=00-setup to=07-pursuer}
- **Look for:** Titanite Shards. Six take the Mace to +3.
- **Equip if found:** Emit Shock, the [Priest's Chime](step:05-forest-3-dragoncrest).
- **Swap when:** you can pay 1,200 for the Mace. It beats the Morning Star at every level.
- **Keep:** Repair Powder and every Pyromancy item. Leave the Drangleic armour off: it weighs 34.
::::

::::loot{#dragonslayer-loot-2 from=08-passage to=13-bastille-2}
- **Look for:** the **Petrified Dragon Bone** in the [Wharf's cave](step:10-wharf-chests) and Large Titanite Shards.
- **Equip if found:** Clear Bluestone Ring, Havel's Ring.
- **Swap when:** the detour gives you the spear. Then the Mace goes to the second slot.
- **Keep:** the **Token of Fidelity** from Heide. It buys your Boltstone. Don't buy Lightning Sword from Licia: a free one comes in the next phase after the detour.
::::

::::loot{#dragonslayer-loot-3 from=14-belfry-luna to=22-cathedral}
- **Look for:** bones for the spear: one in the [yard below the first belfry](step:14-belfry-luna-yard), one in the [poison trench](step:19-harvest-valley-pit), one up [Gilligan's ladder](step:20-earthen-peak-gilligan).
- **Equip if found:** [Sacred Oath](db:spells/spell-sacred-oath) (25 Faith) and Great Lightning Spear, both in the windmill.
- **Swap when:** you reach 20 Faith. Lightning Sword replaces Emit Shock.
- **Good to know:** in the last part of this stretch most steps are already ticked. The [drowned hall](step:22-cathedral-low) is the only thing left there.
::::

::::loot{#dragonslayer-loot-4 from=23-shaded-woods to=33-exiles}
- **Look for:** the **Boltstone** lizard in the Shaded Ruins, and one more bone in Tseldora for +3.
- **Equip if found:** Med Heal (Grave of Saints), both Sunlight Spears. Keep them until 42 Faith.
- **Swap when:** you reach 28 Faith. Great Lightning Spear goes into a slot. The plain [Lightning Spear](step:30-grave-of-saints-spear) is only for the collection.
- **Keep:** the Titanite Slab from the duel in Tseldora, for the chime or the Mace.
::::

::::loot{#dragonslayer-loot-5 from=34-amana-1 to=43-crypt}
- **Look for:** bones: one in each half of Amana, two in Brume Tower, two in Iron Keep, three in the castle. That is +5 before the mirror boss.
- **Equip if found:** Sunlight Blade (Amana), [Great Heal](db:spells/spell-great-heal) (Brume Tower), Southern Ritual Band+1 (castle).
- **Swap when:** you have 42 Faith. Sunlight Spear replaces the Great Lightning Spear.
- **Skip:** Chloanne's bones at 17,500 each, unless you're one short.
::::

::::loot{#dragonslayer-loot-6 from=44-captive to=58-dark-chasm}
- **Look for:** Twinkling Titanite. You have used none so far, and the Dragon Chime takes up to 15.
- **Equip if found:** Lightning Strike (Dragon Shrine), Ring of Favor, Lightning Clutch Ring, and the Dragon Chime at the very end.
- **Swap when:** the Dragon Chime is at **+5**. Below that, a Priest's Chime at +10 with its Boltstone does as much or more.
- **Skip:** the [Spitfire Spear](db:boss-weapons/boss-spitfire-spear) and other boss spears. They are for the collection.
::::

::::loot{#dragonslayer-loot-7 from=59-borrowed-stats to=67-before-ng}
- **Look for:** nothing new for the weapon.
- **Equip if found:** [Judgment](db:spells/spell-judgment) (44 Faith, 2 slots) from Amana, if you want to try it.
- **Swap when:** you change your stats. The spear stays usable with the numbers in the [step](step:dragonslayer-reset).
- **Keep:** finish every infusion before the next playthrough. The Dull Ember doesn't come with you.
::::

::::loot{#dragonslayer-loot-8 from=68-r2-start to=85-champion-seal}
- **Look for:** only the boss souls the route asks for.
- **Equip if found:** nothing beats what you wear.
- **Swap when:** never. A second Soul of the Old Dragonslayer isn't needed, so don't fight him again.
- **Leave:** the [Chime of Want](db:boss-weapons/boss-chime-of-want) needs 15 Intelligence, which you don't have.
::::

:::step{#dragonslayer-bridge kind=prep priority=recommended est=6m after=13-bastille-2-shop before=14-belfry-luna-door grants="The way to your weapon, nine phases early" ifSkipped="Nothing is lost. Phase 22 visits the same place, and you stay a Mace fighter until then"}
### Go back to Heide for the raised bridge
No key guards the way to your weapon. A knight on a side platform does. Go now, with about **level 46**.

1. Raise the Mace to **+5**. Rest, fill the flask and be **human**.
2. Bring the **Token of Fidelity** and one **Petrified Dragon Bone** from the Wharf.
3. Warp to **Heide Ruins** and play two shared steps early: [Take three medals from the platform](step:22-cathedral-villard) and [Light the bonfire on the bridge](step:22-cathedral-bonfire). Tick both.
4. The platform's knight also drops a second **Petrified Dragon Bone**. Keep it.
5. Is he too strong for you? Leave, and come back at any later point. The road is always open.

Done when: **The Blue Cathedral** is lit, or you decide to wait for phase 22.
:::

::::step{#dragonslayer-knight kind=boss priority=recommended est=30m after=13-bastille-2-shop before=14-belfry-luna-door grants="The soul for your spear, 30,000 souls and the Old Leo Ring" ifSkipped="You meet him in phase 22"}
### Beat :spoiler[Ornstein] early
[Boss card](db:bosses/boss-fight-dragonslayer-ornstein). Read the [shared step](step:22-cathedral-knight) too. This is that fight, and you tick it afterwards.

1. He has **8,180 health**. The plain Mace does about 250 with both hands, so plan for more than 30 hits. It is the hardest fight up to here.
2. Use the Mace **without** resin or lightning. He resists 60% of it.
3. Be human and call **Siegbert the Brave** by the bonfire.
4. Set Heal in one slot and [Fireball](db:spells/spell-fireball) in the other. Fire works on him, and the spell needs no stats.
5. Spend your souls before the fog.

:::threats
- At this level two clean hits can kill you.
- He crosses the room faster than you can drink.
- His lightning comes through your shield.
:::

:::plan
1. Stay close, circle to one side and roll through the last thrust of a string. Then one hit, not two.
2. While he goes for Siegbert, hit him from behind with both hands on the Mace.
3. Drink or heal only straight after a dash that missed.
4. About **eight tries** without getting him below half? Stop. Go on with the first belfry and Sinners' Rise and come back with more Vigor and a Mace at +6.
:::

Done when: he is dead, or you have left him for later.
::::

:::step{#dragonslayer-boltstone kind=collect priority=recommended est=5m after=13-bastille-2-shop before=14-belfry-luna-door grants="A Boltstone, about 45 more damage on the spear" ifSkipped="Use the free Boltstone from the Shaded Ruins instead"}
### Buy the Boltstone behind the arena
1. Play [Join the Blue Sentinels](step:22-cathedral-targray) now and tick it. The shared step says to buy nothing. For you there is one exception.
2. He trades only with members. Talk to him **again** after you join, and buy one **Boltstone** for **4,000** souls.
3. Take the ring [at the foot of the stairs](step:22-cathedral-restoration) as well, and tick that.
4. Don't worry about your covenant. The next phase replaces it.

Done when: you hold a **Boltstone**, or you go on without it.
:::

:::step{#dragonslayer-trade kind=unlock priority=recommended est=6m after=13-bastille-2-shop before=14-belfry-luna-door grants="Your weapon for the rest of the game" ifSkipped="Trade the soul in phase 22"}
### Make the spear and turn it to lightning
This step costs **6,520** souls, and the four levels about 15,600. The knight paid 30,000.

1. In Majula, raise **Dexterity to 25**. You need 16 Strength and 14 Faith too.
2. Warp to **Straid's Cell**. Give **Straid** the **Soul of the Old Dragonslayer** and **3,000** souls for the [Dragonslayer Spear](db:boss-weapons/boss-dragonslayer-spear). Tick the [shared step](step:22-cathedral-spear).
3. Warp to **McDuff's Workshop**. Raise the spear to **+1** for one bone and 1,520 souls.
4. Let him infuse it with the **Boltstone** for 2,000 souls. It keeps its level.
5. Try **RT** with the spear in one hand. It stabs and throws a bolt.
6. Check your load. The spear weighs 10. Take off the gloves or box the Mace if you're over 70%.

When the route reaches phase 22, only [the drowned hall](step:22-cathedral-low) is left to play. Tick [leaving the covenant](step:22-cathedral-leave) too: joining the bell keepers in the next phase already did that.

Done when: the spear is in your right hand.
:::

:::step{#dragonslayer-mace kind=prep priority=recommended est=5m after=41-castle-1-riders before=42-castle-2-mirror grants="A weapon that ignores lightning resistance" ifSkipped="The fight with the mirror boss takes longer"}
### Raise the plain Mace
One boss in this castle loses 70% of all lightning. A plain Mace beats your spear there from about **+7**.

1. Take the Mace from +5 to **+6** with three Large Titanite Shards.
2. Then **+8** takes three Titanite Chunks. You have found more than that, and Chloanne now sells them for 6,000.
3. Don't infuse it.

Done when: the plain Mace is at **+8**.
:::

:::step{#dragonslayer-reset kind=prep priority=required est=5m after=59-borrowed-stats-check before=59-borrowed-stats-first grants="Both sets of numbers for the stat reset"}
### Write down both sets of numbers
One Soul Vessel changes you, a second one changes you back. These are for **level 142**.

**While you borrow:** Intelligence **30**, Faith **35**, Strength 16, Dexterity 25, Attunement 11, Vigor 40, Endurance 17, Vitality 20, Adaptability 2. The spear still works.

**When you change back:**

- Vigor **40**, Endurance **19**, Vitality **20**
- Attunement **16**, Strength **16**, Dexterity **25**
- Intelligence **8**, Faith **50**, Adaptability **2**

At another level, change Vigor by one for each level, both times. With 11 Attunement you lose some slots, so set your spells again after you change back.

Done when: you've noted both sets.
:::
