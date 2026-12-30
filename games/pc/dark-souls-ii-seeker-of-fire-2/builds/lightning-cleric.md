---
id: lightning-cleric
title: "Lightning cleric"
summary: "A blade of lightning up close, thrown bolts from afar, a mace for the rest, and your own healing. Much easier to start here than in the original game. Planned from the numbers, not yet played."
online: "Level 34, with Lightning Sword from Licia"
sources:
  - { title: "Seeker of Fire 2, mod page. Its own data files gave every number here. No published build was found; the plan is ours and not play-tested", url: "https://www.nexusmods.com/darksouls2/mods/978" }
  - { title: "SlashPwnt, Lightning Blade build for the unmodded game. Idea only: every stat and item was replanned", url: "https://darksouls2.wiki.fextralife.com/Subcontent:PvE_Builds_64_Lightning_Blade_Build" }
stages:
  - { id: early, title: "Mace and first spark", from: "level 5" }
  - { id: mid,   title: "Lightning Sword",      from: "goal:lightning-cleric-faith-20" }
  - { id: late,  title: "Sunlight",             from: "level 80" }
goals:
  - id: lightning-cleric-faith-20
    kind: other
    target: "Faith 20 and [Lightning Sword](db:spells/spell-lightning-sword)"
    by: "10-wharf"
    unlocks: "Eight strong hits for each copy, from the Wharf on"
    steps: [lightning-cleric-sword]
  - id: lightning-cleric-faith-28
    kind: other
    target: "Faith 28"
    by: "20-earthen-peak"
    unlocks: "Casting [Great Lightning Spear](db:spells/spell-great-lightning-spear) on the day you find it"
  - id: lightning-cleric-mace
    kind: item
    target: "A lightning Mace"
    by: "23-shaded-woods"
    unlocks: "On paper, 317 damage at +6 instead of 245"
    steps: [lightning-cleric-infuse]
  - id: lightning-cleric-plain-goal
    kind: item
    target: "A second Mace, plain, at +8"
    by: "42-castle-2-mirror"
    unlocks: "An answer to the boss that shrugs off lightning most"
    steps: [lightning-cleric-plain]
  - id: lightning-cleric-faith-42
    kind: other
    target: "Faith 42"
    by: "36-iron-passage"
    unlocks: "Casting [Sunlight Spear](db:spells/spell-sunlight-spear)"
  - id: lightning-cleric-faith-50
    kind: other
    target: "Faith 50"
    by: "58-dark-chasm"
    unlocks: "Using the Dragon Chime"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Morning Star from the start (15 Strength), then a Mace (12)", via: "Lenigrast in Majula, 1,200", fallback: "The Morning Star in both hands" }
      - { stage: mid, item: "Lightning Mace, +6 to +9", via: "step:lightning-cleric-infuse", fallback: "The plain Mace with Gold Pine Resin, until the free Boltstone in the [Shaded Ruins](step:24-shaded-ruins-pots)" }
      - { stage: late, item: "Lightning Mace +10 with [Sunlight Blade](db:spells/spell-sunlight-blade)", via: "step:34-amana-1-blade", fallback: "The same Mace without the spell" }
  - slot: Second weapon
    tiers:
      - { stage: mid, item: "A second Mace, plain. Never infuse it", via: "step:16-copse-1-wood", fallback: "One from Lenigrast, 1,200" }
      - { stage: late, item: "The plain Mace at +8 or better", via: "step:lightning-cleric-plain", fallback: "+6, with stones from Chloanne" }
  - slot: Casting tool
    tiers:
      - { stage: early, item: "Cleric's Sacred Chime (10 Faith)", via: "You start with it", fallback: "Licia sells another for 1,400" }
      - { stage: mid, item: "Priest's Chime (18 Faith), upgraded with ordinary titanite", via: "step:05-forest-3-dragoncrest", fallback: "Cleric's Sacred Chime" }
      - { stage: late, item: "Priest's Chime +10 with a Boltstone, then the Dragon Chime (50 Faith)", via: "step:58-dark-chasm-rank", fallback: "Priest's Chime" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Silver Eagle Kite Shield (10 Strength, 5 Dexterity)", via: "Maughlin in Majula, 1,500", fallback: "Your Cleric's Parma" }
      - { stage: late, item: "The same shield. You don't meet the needs of many larger ones", via: "Keep it", fallback: "Cleric's Parma" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your Archdrake robes, 18 in weight", via: "You start with them", fallback: "Single light pieces" }
      - { stage: mid, item: "The Vagabond armour, 21 in weight", via: "step:05-forest-3-dragoncrest", fallback: "Your robes" }
      - { stage: late, item: "The Drangleic armour, 34 in weight, from about 24 Vitality", via: "step:07-pursuer-armour", fallback: "The Vagabond armour" }
  - slot: Rings
    tiers:
      - { stage: early, item: "Southern Ritual Band, Ring of Prayer, [Ring of Binding](db:rings/ring-ring-of-binding)", via: "Your starting gift, your class, and the first beach", fallback: "[Blue Seal](db:rings/ring-blue-seal) in an empty slot" }
      - { stage: mid, item: "Southern Ritual Band, Ring of Prayer, [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), [Sun Seal](db:rings/ring-sun-seal)", via: "step:11-town-2-carhillion", fallback: "[Havel's Ring](db:rings/ring-havels-ring) if you're over 70% load" }
      - { stage: late, item: "[Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Northern Ritual Band](db:rings/ring-northern-ritual-band), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring)", via: "step:42-castle-2-passage", fallback: "[Ring of Favor](db:rings/ring-ring-of-favor) instead of the Clutch Ring" }
---

::::play{#lightning-cleric-play}
- **The idea:** wait behind your shield for a long opening, cut with a blade of lightning, and use the Mace for everything small. Start as a **Cleric** with the **Southern Ritual Band**: that plain ring exists nowhere else.
- **Hotbar:** Mace in the right hand, plain Mace in the second right slot. Shield in the left hand, chime in the second left slot. Spells on the D-pad.
- **In a fight:** block or roll the string, step in and cast Lightning Sword. If the boss is too far away, throw a spear instead.
- **Bosses:** lightning is the element bosses resist least. About one in five takes much less of it.
- **Watch out for:** your miracles come back only at a bonfire. When they're gone, you're a Mace fighter with modest strength.
- **When it is weak:** before 20 Faith, and in long fights with a boss that resists lightning.
::::

::::play{#lightning-cleric-play-early stage=early}
- **Hotbar:** [Heal](db:spells/spell-heal) and [Emit Shock](db:spells/spell-emit-shock). Both need **12 Faith**, so raise it by two first. The Ring of Prayer should cover the gap until then.
- **In a fight:** shield up, wait, one hit, shield up. Emit Shock flies slowly and does little, but it can pull one enemy out of a group.
- **Bosses:** the Mace does strike damage, which hurts the :spoiler[Pursuer] more than usual. Put Gold Pine Resin on it for the :spoiler[Moonlight Princess]: she is weak to lightning, and Lightning Sword is sold behind her.
- **Watch out for:** you start with 5 Endurance and run out of breath fast. Block more than you roll.
::::

::::play{#lightning-cleric-play-mid stage=mid}
- **Hotbar:** Lightning Sword twice, once you own the second copy from the [first belfry](step:14-belfry-luna-sword), and a heal. [Great Lightning Spear](db:spells/spell-great-lightning-spear) joins at 28 Faith.
- **Sword or spear?** The sword has a large fixed bonus. On paper it hits a little harder than the Great Lightning Spear and has more casts. The spear wins on distance.
- **In a fight:** sword after the longest attack, Mace for one-hit openings, spear when the boss walks away.
- **Bosses to cut down fast:** :spoiler[the Flexile Sentry, the Chariot, the Crypt Apostle and the Rotten]. All are weak to lightning.
- **:spoiler[Covetous Demon]:** strikes do about a third less, so spend every cast of Lightning Sword on its tail.
- **:spoiler[Belfry Gargoyles and Skeleton Lords]:** the Mace, any kind.
- **:spoiler[Ornstein]:** resists 60% of lightning. Plain Mace, and heals in your slots.
- **:spoiler[Mytha and Freja]:** half the lightning is lost, and strikes hurt both a little more than usual. Use sword casts first, then the plain Mace.
- **Watch out for:** you have to stand close to use the sword. Never start it while something is swinging at you.
::::

::::play{#lightning-cleric-play-late stage=late}
- **Hotbar:** [Sunlight Spear](db:spells/spell-sunlight-spear) (42 Faith, 2 slots), Lightning Sword, [Great Heal](db:spells/spell-great-heal). Sunlight Blade for the Mace when you have a slot left.
- **In a fight:** Sunlight Spears first, while the boss walks up. Then the sword in its openings. The Mace finishes.
- **Bosses:** most take about two thirds of your lightning, which is normal. The exceptions follow.
- **:spoiler[Mirror Knight]:** plain Mace at **+8** in both hands, only healing in your slots. Lightning loses 70% here.
- **:spoiler[Velstadt, the Fume Knight and the Prince of Alken]:** they resist nearly half. Your casts still beat the Mace, so use them all. Then take the plain Mace to the first. For the other two both Maces come out about even.
- **Weak to lightning:** :spoiler[the Song Demon, the Aged Smelter Demon, one of the Dragonriders, the Ruin Sentinels and Darklurker].
- **:spoiler[Aldia]:** keep your casts for him. He takes 30% less from strikes.
- **Later playthrough:** 10 to 70% more boss health and the same number of casts. Fill your extra slots with a second Sunlight Spear and carry Amber Herbs, which refill some casts.
::::

::::bracket{#lightning-cleric-b-05-20 stage=early levels="5–20"}
- **Attributes:** Faith **12** first, Strength **12**, then Vigor 16, Endurance 8.
- **Spells:** Heal, and Emit Shock from the [Forest](step:04-forest-2-locked-wing).
- **Gear check:** a Mace from Lenigrast, +1 or +2, and a shield.
::::

::::bracket{#lightning-cleric-b-21-34 stage=early levels="21–34"}
- **Attributes:** Faith **20**, then Intelligence **8**. Two people on this route won't talk to you below 8.
- **Spells:** the Ring of Prayer adds 5 Faith while you wear it, so 15 of your own should be enough for Lightning Sword.
- **Gear check:** Mace **+3**, and the Priest's Chime in your left hand. Lightning Sword follows once the boss of Heide is dead.
::::

::::bracket{#lightning-cleric-b-35-44 stage=mid levels="35–44"}
- **Attributes:** Attunement **13** for one more spell, Vigor 20, Endurance 11.
- **Spells:** Lightning Sword, Heal, Emit Shock.
- **Gear check:** Priest's Chime **+3**, Clear Bluestone Ring.
::::

::::bracket{#lightning-cleric-b-45-55 stage=mid levels="45–55"}
- **Attributes:** Faith **28**, Vitality 8.
- **Spells:** two Lightning Swords and Heal. The first Great Lightning Spear lies in the [windmill](step:20-earthen-peak-spells).
- **Gear check:** Mace **+5** in the Bastille, **+6** once Chloanne sells you stones.
::::

::::bracket{#lightning-cleric-b-56-64 stage=mid levels="56–64"}
- **Attributes:** Vigor **26**, Endurance 13, Vitality 9.
- **Spells:** two Lightning Swords and the Great Lightning Spear. Heal instead of one sword on long roads.
- **Gear check:** a **lightning** Mace, and a plain one in the bag.
::::

::::bracket{#lightning-cleric-b-65-79 stage=mid levels="65–79"}
- **Attributes:** Attunement **16**, Vigor 30, Vitality 13, Endurance 14, Faith 31.
- **Spells:** two Lightning Swords, Great Lightning Spear, and Heal, then [Med Heal](db:spells/spell-med-heal) from the Grave of Saints.
- **Gear check:** the free Boltstone in the Priest's Chime, chime at +6.
::::

::::bracket{#lightning-cleric-b-80-90 stage=late levels="80–90"}
- **Attributes:** Faith **42**, eleven levels in a row. With the Ring of Prayer on, 37 of your own should be enough for Sunlight Spear.
- **Spells:** Sunlight Spear from the [Pit](step:33-exiles-pit), and Sunlight Blade.
- **Gear check:** lightning Mace +7 or better.
::::

::::bracket{#lightning-cleric-b-91-103 stage=late levels="91–103"}
- **Attributes:** Vigor **36**, Vitality 17, Endurance 17.
- **Spells:** Great Heal from [Brume Tower](step:37-brume-1-upper) replaces Med Heal.
- **Gear check:** the plain Mace at **+8** before the castle's mirror boss.
::::

::::bracket{#lightning-cleric-b-104-119 stage=late levels="104–119"}
- **Attributes:** Faith **50**, Vigor 40, Vitality 20, Endurance 18.
- **Spells:** the second Sunlight Spear, now that the better ritual band gives you slots.
- **Gear check:** lightning Mace **+10**, Priest's Chime +10.
::::

::::bracket{#lightning-cleric-b-120-142 stage=late levels="120–142"}
- **Attributes:** Attunement **25**, Vigor 45, Vitality 24, Endurance 20, Adaptability 5. All together: Vigor 45, Endurance 20, Vitality 24, Attunement 25, Strength 12, Dexterity 7, Adaptability 5, Intelligence 8, Faith 50.
- **Spells:** [Splintering Lightning Spear](db:spells/spell-splintering-lightning-spear) (46 Faith) or [Lightning Strike](db:spells/spell-lightning-strike) (38), if you want something new.
- **Gear check:** the **Dragon Chime** at the end of the band.
::::

::::bracket{#lightning-cleric-b-143-167 stage=late levels="143–167"}
- **Attributes:** Attunement **30**, Adaptability 16 for faster drinking, Vitality 29, Endurance 23, Vigor 46.
- **Gear check:** Dragon Chime at +5.
::::

::::bracket{#lightning-cleric-b-168-208 stage=late levels="168–208"}
- **Attributes:** Attunement **40** for a seventh slot, Vitality 40, Endurance 30, Vigor 50, Adaptability 21, Strength 16.
- **Spells:** two Sunlight Spears, two Lightning Swords, Great Heal, and what you like.
- **Gear check:** nothing new. More Faith than 50 adds almost nothing.
::::

::::loot{#lightning-cleric-loot-1 from=00-setup to=08-passage}
- **Look for:** Titanite Shards. Six take the Mace to +3.
- **Equip if found:** Emit Shock, the [Priest's Chime](step:05-forest-3-dragoncrest), and the Vagabond armour near it if your load allows it.
- **Swap when:** you can pay 1,200 for the Mace. It beats the Morning Star at every level.
- **Keep:** the Gold Pine Resin for the boss of Heide. The Drangleic armour too: it's far too heavy for now.
::::

::::loot{#lightning-cleric-loot-2 from=09-heide to=15-sinners-rise}
- **Look for:** Large Titanite Shards for the Mace, small ones for the chime. Save **7,000** of the 10,000 souls from the boss of Heide for Licia, who waits past that hall.
- **Equip if found:** Clear Bluestone Ring, the second Lightning Sword in the first belfry.
- **Swap when:** you own Lightning Sword. It takes Emit Shock's place in every serious fight.
- **Skip:** Licia's Lightning Spear for 6,000. It does clearly less than the sword, and a free one lies in the Grave of Saints.
::::

::::loot{#lightning-cleric-loot-3 from=16-copse-1 to=22-cathedral}
- **Look for:** the free **Mace** in Huntsman's Copse. It becomes your plain one.
- **Equip if found:** Sun Seal, Great Lightning Spear, [Sacred Oath](db:spells/spell-sacred-oath) (25 Faith).
- **Swap when:** the Mace has turned to lightning. From then on the plain one is for a few named bosses.
- **Keep:** a **Token of Fidelity** for the Cathedral of Blue.
::::

::::loot{#lightning-cleric-loot-4 from=23-shaded-woods to=33-exiles}
- **Look for:** Titanite Chunks. The first six go into the lightning Mace, the next three into the plain one.
- **Equip if found:** the **Boltstone** from the lizard in the Shaded Ruins, for your chime. Clear Bluestone Ring+1 at the end of Tseldora. Med Heal.
- **Swap when:** you enter a long area. The Northern Ritual Band gives more casts for a little health.
- **Keep:** the Titanite Slab from the duel in Tseldora, for the lightning Mace. Both Sunlight Spears.
::::

::::loot{#lightning-cleric-loot-5 from=34-amana-1 to=43-crypt}
- **Look for:** more Chunks in Brume Tower and Iron Keep. Once the shrine is open, Chloanne sells them for 6,000.
- **Equip if found:** Sunlight Blade (Amana), Great Heal (Brume Tower), Southern Ritual Band+1 (castle).
- **Swap when:** you have 42 Faith. Sunlight Spear takes the place of the Great Lightning Spear and one more spell.
- **Skip:** a third Sunlight Spear in the crypt costs a Lockstone. Two are enough.
::::

::::loot{#lightning-cleric-loot-6 from=44-captive to=58-dark-chasm}
- **Look for:** Twinkling Titanite. You have used none so far, and the Dragon Chime takes up to 15.
- **Equip if found:** Lightning Strike, Ring of Favor, Lightning Clutch Ring, and the Dragon Chime at the very end.
- **Swap when:** the Dragon Chime is at **+5**. Below that, a Priest's Chime at +10 with its Boltstone does as much or more.
- **Good to know:** [Soothing Sunlight](db:spells/spell-soothing-sunlight) needs 40 Faith and two slots. It is a large heal with few casts.
::::

::::loot{#lightning-cleric-loot-7 from=59-borrowed-stats to=67-before-ng}
- **Look for:** nothing new. The **Idol's Chime** from Licia is weaker for lightning than the Priest's Chime.
- **Equip if found:** [Judgment](db:spells/spell-judgment) and [Blinding Bolt](db:spells/spell-blinding-bolt), both 44 Faith, if you want to try them.
- **Swap when:** you hunt for a drop. Item discovery gear goes on, spell rings off.
- **Keep:** finish every infusion before the next playthrough. The Dull Ember doesn't come with you.
::::

::::loot{#lightning-cleric-loot-8 from=68-r2-start to=85-champion-seal}
- **Look for:** only the boss souls the route asks for.
- **Equip if found:** nothing beats what you wear.
- **Swap when:** a seventh slot opens at 40 Attunement.
- **Leave:** the [Chime of Want](db:boss-weapons/boss-chime-of-want). It needs 15 Intelligence and is weaker than yours.
::::

:::step{#lightning-cleric-sword kind=prep priority=recommended est=4m after=09-heide-miracles before=09-heide-upper-corridor grants="Lightning Sword before the boss of the Wharf, who is weak to it" ifSkipped="A free copy lies in the first belfry. Until then you are a Mace fighter"}
### Buy Lightning Sword from Licia
1. You need **20 Faith** to cast it. **15** and the **Ring of Prayer** should do as well. If you're short, go to Majula and level first.
2. Buy [Lightning Sword](db:spells/spell-lightning-sword) from **Licia** for **7,000** souls. The boss you just beat paid 10,000.
3. Short of souls or Faith? She moves to **Majula** next and sells the same ones there.
4. Set it at a bonfire. Put the **Priest's Chime** in your left hand if you have 18 Faith, or 13 and the ring.
5. Try it on a Heide Knight. It swings close in front of you, so learn how near you must stand.

Buy no Lightning Spear. A second copy of the sword comes free in the Lost Bastille.

Done when: Lightning Sword is set, or you wait for the free one.
:::

:::step{#lightning-cleric-infuse kind=prep priority=recommended est=6m after=22-cathedral-targray before=23-shaded-woods grants="A lightning Mace, on paper from 245 to 317 at +6" ifSkipped="Use the free Boltstone from the Shaded Ruins instead, and leave the chime plain"}
### Turn a Mace to lightning
You need **6,000** souls. The knight you've just beaten paid 30,000.

1. **Targray** trades only with members. After you join, talk to him **again** and buy his one **Boltstone** for **4,000** souls. The shared step says to buy nothing. For you there is this one exception.
2. Warp to **McDuff's Workshop** and have him infuse your best Mace for **2,000** souls. It keeps its level.
3. Keep the second Mace **plain**.
4. Another Boltstone is free in the next area. Put that one into the **Priest's Chime** for 2,000 souls. Your lightning then does about a seventh more.

Done when: the Mace's name says **Lightning**, or you wait for the free stone.
:::

:::step{#lightning-cleric-plain kind=prep priority=recommended est=5m after=41-castle-1-riders before=42-castle-2-mirror grants="A weapon that ignores lightning resistance" ifSkipped="The fight with the mirror boss takes longer"}
### Raise the plain Mace
One boss in this castle loses 70% of all lightning. A plain Mace does clearly more there than your lightning one.

1. Take the second **Mace**, the one from Huntsman's Copse. Don't infuse it.
2. It needs 6 Titanite Shards for +3 and 6 Large Titanite Shards for +6. Chloanne sells both without limit.
3. Three **Titanite Chunks** take it to **+8**. She sells those too now, for 6,000 each.

Done when: the plain Mace is at **+8**, or at +6 if you're short of souls.
:::

:::step{#lightning-cleric-reset kind=prep priority=required est=5m after=59-borrowed-stats-check before=59-borrowed-stats-first grants="Both sets of numbers for the stat reset"}
### Write down both sets of numbers
You have more than 35 Faith already. Only the Intelligence is missing. One Soul Vessel changes you, a second one changes you back. These are for **level 142**.

**While you borrow:** Intelligence **30**, Faith **35**, Attunement 20, Strength 12, Dexterity 7, Vigor 45, Endurance 20, Vitality 24, Adaptability 3. You can still swing and cast, but Sunlight Spear and the Dragon Chime wait.

**When you change back:**

- Vigor **45**, Endurance **20**, Vitality **24**
- Attunement **25**, Strength **12**, Dexterity **7**
- Intelligence **8**, Faith **50**, Adaptability **5**

At another level, change Vigor by one for each level, both times. Set your spells again after you change back.

Done when: you've noted both sets.
:::
