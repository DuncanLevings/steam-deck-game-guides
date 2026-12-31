---
id: lightning-cleric
title: "Lightning cleric"
summary: "Mace and shield up close, thrown lightning from afar, and your own healing. Slow to start, and about nine bosses resist lightning, so it always carries a plain mace too. Planned from the numbers, not yet played."
online: "About level 48 with the first Lightning Spear, full strength at 50 Faith with the Dragon Chime"
sources:
  - { title: "SlashPwnt, Lightning Blade build. End state only, for the unmodded game. Stages are ours, not play-tested", url: "https://darksouls2.wiki.fextralife.com/Subcontent:PvE_Builds_64_Lightning_Blade_Build" }
  - { title: "Jimbos with Caldorien, The Strength Cleric starting guide (unmodded Scholar). Used for the opening", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=510006833" }
stages:
  - { id: early, title: "Mace and shield",  from: "level 14" }
  - { id: mid,   title: "First lightning",  from: "level 41" }
  - { id: late,  title: "Great lightning",  from: "level 88" }
goals:
  - id: lightning-cleric-faith-22
    kind: other
    target: "Faith 22"
    by: "16-purgatory"
    unlocks: "Casting [Lightning Spear](db:spells/spell-lightning-spear)"
    steps: [lightning-cleric-spear]
  - id: lightning-cleric-chime
    kind: item
    target: "Idol's Chime (25 Faith to use, 30 Faith to be given it)"
    by: "23-town-2"
    unlocks: "A much stronger casting tool"
    steps: [lightning-cleric-idol]
  - id: lightning-cleric-infused
    kind: item
    target: "One Mace with lightning, one without"
    by: "28-tseldora-1"
    unlocks: "The right weapon for every boss"
    steps: [lightning-cleric-infuse]
  - id: lightning-cleric-second-mace
    kind: item
    target: "The plain Mace at +8"
    by: "36-castle-2"
    unlocks: "An answer to the bosses that shrug off lightning"
    steps: [lightning-cleric-plain]
  - id: lightning-cleric-faith-42
    kind: other
    target: "Faith 42"
    by: "38-crypt-1"
    unlocks: "Casting [Great Lightning Spear](db:spells/spell-great-lightning-spear)"
  - id: lightning-cleric-faith-50
    kind: other
    target: "Faith 50"
    by: "50-shulva-2"
    unlocks: "The Dragon Chime and [Splintering Lightning Spear](db:spells/spell-splintering-lightning-spear)"
  - id: lightning-cleric-faith-55
    kind: other
    target: "Faith 55"
    by: "54-brume-2"
    unlocks: "Casting [Sunlight Spear](db:spells/spell-sunlight-spear), which lies in the second DLC"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Mace (12 Strength, 5 Dexterity), +3 and then +6 in the Bastille", via: "step:lightning-cleric-mace", fallback: "The Hand Axe you start with" }
      - { stage: mid, item: "The same Mace, infused with lightning after the Shaded Ruins, then up to +9", via: "step:lightning-cleric-infuse", fallback: "The plain Mace with Gold Pine Resin" }
      - { stage: late, item: "Lightning Mace at +10 with [Sunlight Blade](db:spells/spell-sunlight-blade) (36 Faith)", via: "step:65-smithing-limit", fallback: "The same Mace at +9 without the spell" }
  - slot: Second weapon
    tiers:
      - { stage: mid, item: "A second Mace. Never infuse this one", via: "step:15-copse-1-caves", fallback: "One from Lenigrast, 1,200" }
      - { stage: late, item: "The plain Mace at +8 or better", via: "step:lightning-cleric-plain", fallback: "+6, with stones from McDuff or Chloanne" }
  - slot: Casting tool
    tiers:
      - { stage: early, item: "Cleric's Sacred Chime (10 Faith)", via: "You start with it as a Cleric", fallback: "A second one comes up from Majula's [well](step:02-majula-well)" }
      - { stage: mid, item: "Idol's Chime (25 Faith), raised with Twinkling Titanite", via: "step:lightning-cleric-idol", fallback: "Cleric's Sacred Chime at +3" }
      - { stage: late, item: "Dragon Chime (50 Faith)", via: "step:46-dark-chasm-rank", fallback: "Idol's Chime at +5" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Shield of the Insolent (10 Strength)", via: "You start with it as a Cleric", fallback: "Silver Eagle Kite Shield from Maughlin, 1,500. It is half as heavy" }
      - { stage: mid, item: "Drangleic Shield (16 Strength). It blocks all physical damage", via: "step:09-pursuer-armour", fallback: "The shield you have" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The armour you start in, without its helm (4.8 weight): with the Mace and shield the full set takes you over 70% load. Then the Drangleic mail and leggings", via: "step:09-pursuer-armour", fallback: "Your first armour" }
      - { stage: late, item: "The heaviest you can wear under 70% load", via: "Vitality 14 and more, and the Third Dragon Ring", fallback: "Drangleic mail and leggings" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Ring of Binding](db:rings/ring-ring-of-binding), [First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring)", via: "step:05-forest-2-dragon-ring", fallback: "[Blue Seal](db:rings/ring-blue-seal) in an empty slot" }
      - { stage: mid, item: "[Southern Ritual Band](db:rings/ring-southern-ritual-band), First Dragon Ring, [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Sun Seal](db:rings/ring-sun-seal)", via: "step:12-belfry-luna-band", fallback: "Life Ring for the Sun Seal" }
      - { stage: late, item: "[Third Dragon Ring](db:rings/ring-third-dragon-ring), [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), Clear Bluestone Ring+1, and [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) from the first DLC", via: "step:45-memories-helm", fallback: "[Second Dragon Ring](db:rings/ring-second-dragon-ring) and Sun Seal" }
---

::::play{#lightning-cleric-play}
- **The idea:** throw lightning when a boss gives you distance, hit with the Mace when it doesn't, and heal yourself between fights.
- **Start:** choose the class **Cleric** and the gift **Estus Flask Shard**. You begin with a Hand Axe, a shield, a chime and [Heal](db:spells/spell-heal). The Mace comes from the smith.
- **Hotbar:** Mace in the right hand, the plain Mace in the second right slot. Shield in the left hand, chime in the second left slot. Spells on the D-pad.
- **In a fight:** block or roll the attack, one or two Mace hits, back off. If the enemy steps away too, change to the chime and throw.
- **Positioning and defence:** a throw takes about as long as a drink. Never cast while something is swinging at you.
- **When it is weak:** the first ten hours, before any lightning. Later, nine bosses resist it. Faith, health and slots all want your levels, so each grows slowly.
::::

::::play{#lightning-cleric-play-early stage=early}
- **Hotbar:** [Heal](db:spells/spell-heal), in your only spell slot. Use it on the road and keep the Estus for bosses.
- **In a fight:** shield up, wait, one hit, shield up. The Mace is slow but staggers well.
- **Bosses:** the Mace does **strike** damage, which many early bosses dislike: :spoiler[the Dragonrider and the Pursuer now, the Ruin Sentinels and Belfry Gargoyles soon]. Those four are the best fights this build has.
- **Watch out for:** you begin with 3 Endurance. Two swings and a block empty you. Hold back until you have raised it, and never spend the last of your stamina on a hit.
::::

::::play{#lightning-cleric-play-mid stage=mid}
- **Hotbar:** [Lightning Spear](db:spells/spell-lightning-spear) (22 Faith), 3 casts a copy and 4 from about 15 Attunement. Set **two** copies once you have the free one from the windmill. Then [Med Heal](db:spells/spell-med-heal) (18), later [Great Heal](db:spells/spell-great-heal) (28).
- **In a fight:** open with a throw while the enemy walks up, then shield and Mace. Throw again only when it backs off.
- **Bosses:** throw at :spoiler[the Chariot, the Old Iron King and the Prowling Magus]. All are weak to lightning. :spoiler[The Lost Sinner, the Old Dragonslayer, the Smelter Demon and the Rotten] take normal damage from it.
- **Don't throw at:** :spoiler[the Covetous Demon, Mytha and Freja]. Set healing instead, and hit the last two with the **plain** Mace.
- **:spoiler[Covetous Demon]:** it shrugs off strikes and lightning, your worst fight. Raise your old **Hand Axe** to +3: on paper it hurts him more than the Mace at +6. Add [Fireball](db:spells/spell-fireball), which needs no stats, with the Pyromancy Flame from Things Betwixt.
- **:spoiler[Skeleton Lords]:** Mace, any kind. Bones hate it.
::::

::::play{#lightning-cleric-play-late stage=late}
- **Hotbar:** [Great Lightning Spear](db:spells/spell-great-lightning-spear) (42 Faith), Lightning Spear, [Sunlight Blade](db:spells/spell-sunlight-blade) (36) for the Mace, Great Heal. From 55 Faith, [Sunlight Spear](db:spells/spell-sunlight-spear).
- **In a fight:** normal enemies get the Mace. Save the throws for casters and for the boss.
- **Bosses:** cast Sunlight Blade outside the fog. Throw the great spears first, at long range, then finish with the Mace.
- **Weak to lightning:** :spoiler[the Twin Dragonriders, the Throne Watcher, the blue Smelter Demon and Nashandra].
- **Plain Mace, and only healing in your slots:** :spoiler[the Mirror Knight]. He resists lightning most of all, and his shield can throw spells back.
- **Plain Mace first, a few throws:** :spoiler[Velstadt]. Against :spoiler[the Throne Defender, the Giant Lord, the Burnt Ivory King and Varg], the two Maces do about the same, so use the one with the higher level. Throw at the :spoiler[Throne Watcher] instead of her partner.
- **:spoiler[Fume Knight]:** resists every element a little. The lightning Mace at +10 is still ahead of a plain one at +8.
- **:spoiler[Aldia]:** strikes do little to him, lightning is normal. Throw everything you have.
- **[Sacred Oath](db:spells/spell-sacred-oath)** takes four slots. It pays with 25 Attunement or more. Below that, more spears are better.
- **Later playthroughs:** bosses have more health. Your casts grow too, because this plan raises Attunement to 43. Still expect to finish long fights by hand.
::::

::::bracket{#lightning-cleric-b-14-26 stage=early levels="14–26"}
- **Attributes:** Strength **12** for the Mace in one hand, Endurance **6**, Vigor **14**. Then Intelligence **8** before the Wharf. Everybody needs it there for one talk.
- **Gear check:** the Mace at +2 or better, your first shield, the [Ring of Binding](db:rings/ring-ring-of-binding) and the [First Dragon Ring](db:rings/ring-first-dragon-ring).
::::

::::bracket{#lightning-cleric-b-27-40 stage=early levels="27–40"}
- **Attributes:** Vigor **20**, Endurance **12**, then Faith **14**.
- **Gear check:** Mace at +4 with the Large Titanite Shards from the Forest, [Life Ring](db:rings/ring-life-ring), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring).
::::

::::bracket{#lightning-cleric-b-41-55 stage=mid levels="41–55"}
- **Attributes:** Faith **22** first, eight levels in a row. You reach it at level 48. Then Attunement **13** for a second slot, Endurance **16**.
- **Spells:** Lightning Spear and [Med Heal](db:spells/spell-med-heal). The [Southern Ritual Band](db:rings/ring-southern-ritual-band) adds one more slot.
- **Gear check:** Mace at **+6** without buying a stone.
::::

::::bracket{#lightning-cleric-b-56-70 stage=mid levels="56–70"}
- **Attributes:** Faith **30** first, at level 63. Then Attunement **16** for a third slot, Vigor **24**.
- **Spells:** two Lightning Spears, Med Heal, and Fireball for the windmill.
- **Gear check:** the Idol's Chime, and a second Mace in the bag.
::::

::::bracket{#lightning-cleric-b-71-87 stage=mid levels="71–87"}
- **Attributes:** Strength **16** for the Drangleic Shield, Attunement **20**, Faith **36**, Vitality **10**, Vigor **25**.
- **Spells:** two Lightning Spears, Med Heal and Fireball. [Great Heal](db:spells/spell-great-heal) replaces Med Heal after the Grave of Saints.
- **Gear check:** a lightning Mace at +8 or +9 after Tseldora, Idol's Chime at +3, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
::::

::::bracket{#lightning-cleric-b-88-107 stage=late levels="88–107"}
- **Attributes:** Faith **42** first, at level 93. Then Vigor **35**, Adaptability **8**. You have been thin for a long time.
- **Spells:** Great Lightning Spear as soon as you have the Faith. Sunlight Blade after the Shrine of Amana.
- **Gear check:** the plain Mace at **+8** before the castle's last boss.
::::

::::bracket{#lightning-cleric-b-108-121 stage=late levels="108–121"}
- **Attributes:** Faith **50** first, at level 115. Then Vitality **14**, Endurance **18**.
- **Spells:** a second Great Lightning Spear. A hidden chest in the [Undead Crypt](step:39-crypt-2-corridor) has one, for a Pharros' Lockstone. Or Straid sells it for 13,000 once that place's boss is dead.
- **Gear check:** the [Third Dragon Ring](db:rings/ring-third-dragon-ring) and the Dragon Chime.
::::

::::bracket{#lightning-cleric-b-122-145 stage=late levels="122–145"}
- **Attributes:** Faith **55** first, at level 126. Then Attunement **25**, Vigor **42**, Endurance **20**, Adaptability **13**.
- **Spells:** Sunlight Spear (2 slots), two Great Lightning Spears, Lightning Spear, Sunlight Blade, Great Heal. That fills seven slots.
- **Gear check:** Dragon Chime at +3 or better, Lightning Clutch Ring.
::::

::::bracket{#lightning-cleric-b-146-157 stage=late levels="146–157"}
- **Attributes:** Vigor **50**, Strength **20**. All together: Vigor 50, Endurance 20, Vitality 14, Attunement 25, Strength 20, Dexterity 5, Adaptability 13, Intelligence 8, Faith 55.
- **Gear check:** the lightning Mace at +10, the chime at +5.
::::

::::bracket{#lightning-cleric-b-158-172 stage=late levels="158–172"}
- **Attributes:** Attunement **30** for a sixth slot, Vitality **20**, Adaptability **17**.
- **Gear check:** [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2) from the second playthrough, the plain Mace at +10.
::::

::::bracket{#lightning-cleric-b-173-188 stage=late levels="173–188"}
- **Attributes:** Attunement **43**, for a seventh slot and clearly more casts of every spear. Vitality **23**.
- **Gear check:** [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2). Fill the new slots with a third Lightning Spear.
::::

::::bracket{#lightning-cleric-b-189-205 stage=late levels="189–205"}
- **Attributes:** Vitality **29**, Adaptability **24** for quicker drinking, Endurance **24**. After that, nothing is missing.
- **Gear check:** the same gear, in heavier armour.
::::

::::loot{#lightning-cleric-loot-1 from=00-setup to=09-pursuer}
- **Look for:** Titanite Shards. All of them go into the Mace. The **Pyromancy Flame** in Things Betwixt is for one boss much later.
- **Equip if found:** [First Dragon Ring](db:rings/ring-first-dragon-ring) (Forest), [Life Ring](db:rings/ring-life-ring) (Heide), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring) (Carhillion).
- **Swap when:** you have 12 Strength and 1,200 souls. The Mace replaces the Hand Axe. Keep the axe.
- **Leave:** the seven weapons in the mansion's cellar. Own them for the checklist, but none suits your stats.
::::

::::loot{#lightning-cleric-loot-2 from=10-bastille-1 to=17-skeleton-lords}
- **Look for:** Large Titanite Shards. The first six go into your one Mace.
- **Equip if found:** [Southern Ritual Band](db:rings/ring-southern-ritual-band) (Belfry Luna).
- **Swap when:** you have 22 Faith. Lightning Spear goes into the first slot, healing into the second.
- **Keep:** the second **Mace** from the necromancers' caves, and every **Twinkling Titanite**.
::::

::::loot{#lightning-cleric-loot-3 from=18-harvest-valley to=26-rosabeth}
- **Look for:** Large Titanite Shards again. Harvest Valley and the windmill hold more than the six your second Mace needs.
- **Equip if found:** [Sun Seal](db:rings/ring-sun-seal) (Harvest Valley), the free [Lightning Spear](step:19-earthen-peak-1-lightning), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1) (Shaded Ruins).
- **Swap when:** you hold the Idol's Chime. It replaces your first one, even without an upgrade.
- **Keep:** the **Boltstone** from the lizard in the [Shaded Ruins](step:25-shaded-ruins-house). It is the one your Mace waits for.
::::

::::loot{#lightning-cleric-loot-4 from=27-pharros to=34-exiles}
- **Look for:** **Titanite Chunks**. Six take one Mace to +9, three more take the other to +8. Tseldora alone has enough for one of them.
- **Equip if found:** [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1) (Tseldora), [Great Heal](db:spells/spell-great-heal) (Grave of Saints), [Great Lightning Spear](step:34-exiles-pit). Can't reach that door? Another copy lies in the [Undead Crypt](step:39-crypt-2-corridor).
- **Swap when:** you have 16 Strength. The Drangleic Shield goes into the left hand.
::::

::::loot{#lightning-cleric-loot-5 from=35-castle-1 to=47-borrowed-stats}
- **Look for:** Twinkling Titanite for the chime. The Undead Crypt has three pieces near its last bonfire.
- **Equip if found:** [Sunlight Blade](db:spells/spell-sunlight-blade) (Amana), [Third Dragon Ring](db:rings/ring-third-dragon-ring) (after the giants' memories), [Great Magic Barrier](db:spells/spell-great-magic-barrier) (Aldia's Keep, 28 Faith) against casters.
- **Swap when:** you reach 50 Faith. The **Dragon Chime** beats the Idol's Chime at once, even without upgrades.
- **Keep:** the free Slabs you find from the castle on. The first one goes into the lightning Mace.
::::

::::loot{#lightning-cleric-loot-6 from=48-shulva-1 to=67-before-ng}
- **Look for:** Twinkling Titanite. Shulva alone has more than the fifteen the Dragon Chime takes.
- **Equip if found:** [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) (more lightning, but physical hits hurt more), [Splintering Lightning Spear](db:spells/spell-splintering-lightning-spear) (50 Faith) for big bosses, [Sunlight Spear](step:52-brume-1-spear) (55 Faith).
- **Swap when:** Sunlight Spear is yours. It takes two slots, so it pushes out one Lightning Spear and Med Heal. If its wall never opens, keep a second Great Lightning Spear there.
- **Leave:** the [Defender Greatsword](db:boss-weapons/boss-defender-greatsword). It has lightning of its own, but asks for more Dexterity than you have.
- **Keep:** [Soothing Sunlight](db:spells/spell-soothing-sunlight) (52 Faith). It heals a little stronger than Great Heal, for two slots.
::::

::::loot{#lightning-cleric-loot-7 from=68-r2-start to=84-champion-seal}
- **Look for:** the two rings below. Nothing else gets better.
- **Equip if found:** [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2) (:spoiler[Skeleton Lords]), [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) (:spoiler[Najka]).
- **Swap when:** the second ring gives you its extra slot. Fill it with a third Lightning Spear.
- **Skip:** [Blinding Bolt](db:spells/spell-blinding-bolt) asks for **65** Faith, and the [Chime of Want](db:boss-weapons/boss-chime-of-want) wants Intelligence. Own both, don't build for them.
::::

::::loot{#lightning-cleric-loot-8 from=85-r3-road to=87-r3-king}
- **Look for:** nothing new. Spend souls on levels.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you meet :spoiler[the Mirror Knight and Velstadt] again. Both are fights for the plain Mace.
::::

:::step{#lightning-cleric-mace kind=prep priority=required est=3m after=04-mansion-cale before=04-mansion-upgrade grants="Your weapon for the whole first playthrough"}
### Buy a Mace from Lenigrast
You start with a Hand Axe. Most early bosses dislike blunt hits, so change now.

1. Raise **Strength to 12**. That is one level.
2. Buy a **Mace** from **Lenigrast** in Majula for **1,200 souls**.
3. Put it in your right hand. All your Titanite Shards go into it, starting with the next step.
4. Keep the Hand Axe in your bag. One boss in the windmill takes more from it.

Done when: the **Mace** is in your right hand.
:::

:::step{#lightning-cleric-spear kind=prep priority=recommended est=5m after=13-sinners-rise-vessel before=14-cathedral grants="Your first thrown lightning, in time for a boss that hates it" ifSkipped="The first copy comes free from the windmill. Until then you are a plain Mace fighter"}
### Learn your first lightning
1. In Majula, raise **Faith to 22**. In this plan that is level **48**.
2. Buy [Lightning Spear](db:spells/spell-lightning-spear) from **Licia** in the round room under the town, for **6,000 souls**.
3. At a bonfire, set it together with [Med Heal](db:spells/spell-med-heal). With the [Southern Ritual Band](db:rings/ring-southern-ritual-band) you have the slots for both.
4. Six Titanite Shards take your chime to **+3**. Lenigrast sells them for 800 each. Do it only if the Mace is already at +6.

Short of souls? Levels first. A free copy waits in the windmill, five parts from here.

Done when: Lightning Spear is set, or you've decided to wait for the free one.
:::

:::step{#lightning-cleric-idol kind=prep priority=recommended est=6m after=20-earthen-peak-2-blade before=21-iron-keep-1 grants="A chime that throws clearly stronger lightning, long before the rest of the route visits her for it" ifSkipped="You get it later, in the phase where you change your stats, and throw weaker lightning until then"}
### Earn the Idol's Chime from Licia
1. Raise **Faith to 30** with levels: level **63** in this plan. Rings don't count for this.
2. Talk to **Licia** under Majula until she repeats herself. She gives you the **Idol's Chime**, a miracle and a set of holy clothes.
3. Have **Lenigrast** raise it with **Twinkling Titanite**: +1 takes one, +2 two, +3 three. No other weapon of yours needs that stone. You should hold about three now.

A later phase sends everyone to her for this. You will have it already.

Done when: the **Idol's Chime** is in your second left slot.
:::

:::step{#lightning-cleric-infuse kind=prep priority=recommended est=7m after=26-rosabeth-herald before=27-pharros grants="A good quarter more damage on the status screen, and a big gain against bosses weak to lightning" ifSkipped="You go on with the plain Mace, which loses little in most fights"}
### Turn one Mace to lightning
You own two Maces: the one you've used so far, and the one from the caves in the Copse.

1. Warp to **McDuff's Workshop**. Bring the Mace from the Copse to **+3** with six Titanite Shards, then to **+6** with six Large ones. You've passed enough of them since the Copse, and he sells more for 4,000 each.
2. Give him the **Boltstone** from the lizard in the Shaded Ruins and **2,000 souls** for your **first** Mace. It keeps its level.
3. The lizard got away? **Targray** in the Blue Cathedral sells the stone for **7,000** once you join him. He asks for a **Token of Fidelity**, and you hold two. Joining early costs nothing.
4. Leave the **second** Mace plain for good.

Done when: one Mace says **Lightning**, and the other is plain.
:::

:::step{#lightning-cleric-plain kind=prep priority=recommended est=5m after=34-exiles-old-souls before=35-castle-1 grants="A weapon that ignores lightning resistance" ifSkipped="The boss at the end of the castle takes clearly longer"}
### Raise the plain Mace to +8
The boss at the end of the castle shrugs off almost all lightning, and the boss of the Undead Crypt more than half. By our numbers a plain Mace at +8 clearly beats your lightning Mace at +10 against the first. Against the second they are about level.

1. Take the **plain** Mace to **+6** if it isn't there yet.
2. Use three **Titanite Chunks** for **+7** and **+8**. You find about fifteen on the way here, and the lightning Mace took six at most.
3. Short of Chunks? **Chloanne** in Majula sells ten for 12,000 each. Pay for that only if you miss one or two.
4. Has **McDuff** done most of your upgrades and the infusion? After 14,000 souls of paid work he gives you a **Titanite Slab**, enough to take a +9 Mace to **+10** now.

Done when: the plain Mace is at **+8**, or at +6 if your Chunks are gone.
:::

:::step{#lightning-cleric-reset kind=prep priority=required est=5m after=47-borrowed-stats-check before=47-borrowed-stats-first grants="Both sets of numbers for the stat reset"}
### Write down both sets of numbers
You have more than 35 Faith already. Only the Intelligence is missing. One Soul Vessel changes you, a second one changes you back.

**While you borrow:** Intelligence **30**, Faith **42**, Attunement **20**, Strength **12**. The rest of your points at the Cleric's starting numbers. You can still cast and swing. This needs level **81**. Put everything above it into Vigor.

**When you change back, at level 118:**

- Vigor **35**, Endurance **16**, Vitality **13**
- Attunement **20**, Strength **16**, Dexterity **5**
- Adaptability **8**, Intelligence **8**, Faith **50**

Below level 118, take one point off Vigor for each level. Above it, add one to Vitality, then two to Endurance.

You have the Idol's Chime from Licia already, so skip her on this trip.

Done when: you've noted both sets.
:::
