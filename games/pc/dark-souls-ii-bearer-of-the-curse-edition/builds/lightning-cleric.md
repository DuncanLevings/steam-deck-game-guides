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
- **Don't throw at:** :spoiler[the Covetous Demon, Mytha and Freja]. Set healing instead. The plain Mace is right for the second. On the last one both Maces do about the same, so take the one with the higher level.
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

::::bracket{#lightning-cleric-b-14-26 stage=early levels="14–26" after=06-heide}
- **Attributes:** Strength **12** for the Mace in one hand, Endurance **6**, Vigor **14**. Then Intelligence **8** before the Wharf. Everybody needs it there for one talk.
- **Gear check:** the Mace at +2 or better, your first shield, the [Ring of Binding](db:rings/ring-ring-of-binding) and the [First Dragon Ring](db:rings/ring-first-dragon-ring).
::::

::::bracket{#lightning-cleric-b-27-40 stage=early levels="27–40" after=09-pursuer}
- **Attributes:** Vigor **20**, Endurance **12**, then Faith **14**.
- **Gear check:** Mace at +4 with the Large Titanite Shards from the Forest, [Life Ring](db:rings/ring-life-ring), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring).
::::

::::bracket{#lightning-cleric-b-41-55 stage=mid levels="41–55" after=14-cathedral}
- **Attributes:** Faith **22** first, eight levels in a row. You reach it at level 48. Then Attunement **13** for a second slot, Endurance **16**.
- **Spells:** Lightning Spear and [Med Heal](db:spells/spell-med-heal). The [Southern Ritual Band](db:rings/ring-southern-ritual-band) adds one more slot.
- **Gear check:** Mace at **+6** without buying a stone.
::::

::::bracket{#lightning-cleric-b-56-70 stage=mid levels="56–70" after=20-earthen-peak-2}
- **Attributes:** Faith **30** first, at level 63. Then Attunement **16** for a third slot, Vigor **24**.
- **Spells:** two Lightning Spears, Med Heal, and Fireball for the windmill.
- **Gear check:** the Idol's Chime, and a second Mace in the bag.
::::

::::bracket{#lightning-cleric-b-71-87 stage=mid levels="71–87" after=29-tseldora-2}
- **Attributes:** Strength **16** for the Drangleic Shield, Attunement **20**, Faith **36**, Vitality **10**, Vigor **25**.
- **Spells:** two Lightning Spears, Med Heal and Fireball. [Great Heal](db:spells/spell-great-heal) replaces Med Heal after the Grave of Saints.
- **Gear check:** a lightning Mace at +8 or +9 after Tseldora, Idol's Chime at +3, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
::::

::::bracket{#lightning-cleric-b-88-107 stage=late levels="88–107" after=39-crypt-2}
- **Attributes:** Faith **42** first, at level 93. Then Vigor **35**, Adaptability **8**. You have been thin for a long time.
- **Spells:** Great Lightning Spear as soon as you have the Faith. Sunlight Blade after the Shrine of Amana.
- **Gear check:** the plain Mace at **+8** before the castle's last boss.
::::

::::bracket{#lightning-cleric-b-108-121 stage=late levels="108–121" after=49-shulva-sanctum}
- **Attributes:** Faith **50** first, at level 115. Then Vitality **14**, Endurance **18**.
- **Spells:** a second Great Lightning Spear. A hidden chest in the [Undead Crypt](step:39-crypt-2-corridor) has one, for a Pharros' Lockstone. Or Straid sells it for 13,000 once that place's boss is dead.
- **Gear check:** the [Third Dragon Ring](db:rings/ring-third-dragon-ring) and the Dragon Chime.
::::

::::bracket{#lightning-cleric-b-122-145 stage=late levels="122–145" after=59-eleum-souls}
- **Attributes:** Faith **55** first, at level 126. Then Attunement **25**, Vigor **42**, Endurance **20**, Adaptability **13**.
- **Spells:** Sunlight Spear (2 slots), two Great Lightning Spears, Lightning Spear, Sunlight Blade, Great Heal. That fills seven slots.
- **Gear check:** Dragon Chime at +3 or better, Lightning Clutch Ring.
::::

::::bracket{#lightning-cleric-b-146-157 stage=late levels="146–157" after=66-throne}
- **Attributes:** Vigor **50**, Strength **20**. All together: Vigor 50, Endurance 20, Vitality 14, Attunement 25, Strength 20, Dexterity 5, Adaptability 13, Intelligence 8, Faith 55.
- **Gear check:** the lightning Mace at +10, the chime at +5.
::::

::::bracket{#lightning-cleric-b-158-172 stage=late levels="158–172" after=74-r2-woods}
- **Attributes:** Attunement **30** for a sixth slot, Vitality **20**, Adaptability **17**.
- **Gear check:** [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2) from the second playthrough, the plain Mace at +10.
::::

::::bracket{#lightning-cleric-b-173-188 stage=late levels="173–188" after=80-r2-giant-lord}
- **Attributes:** Attunement **43**, for a seventh slot and clearly more casts of every spear. Vitality **23**.
- **Gear check:** [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2). Fill the new slots with a third Lightning Spear.
::::

::::bracket{#lightning-cleric-b-189-205 stage=late levels="189–205" after=83-r2-throne}
- **Attributes:** Vitality **29**, Adaptability **24** for quicker drinking, Endurance **24**. After that, nothing is missing.
- **Gear check:** the same gear, in heavier armour.
::::

::::loot{#lightning-cleric-loot-1 from=00-setup to=09-pursuer}
- **Look for:** Titanite Shards. All of them go into the Mace. The **Pyromancy Flame** in Things Betwixt is for one boss much later.
- **Equip if found:** [Ring of Binding](step:01-betwixt-ring) (Things Betwixt), [First Dragon Ring](step:05-forest-2-dragon-ring) (Forest), [Life Ring](step:06-heide-life-ring) (Heide), [Clear Bluestone Ring](step:08-town-1-carhillion) (Carhillion), [Drangleic mail and leggings](step:09-pursuer-armour).
- **Swap when:** you have 12 Strength and 1,200 souls. The Mace replaces the Hand Axe. Keep the axe.
- **Leave:** the seven weapons in the mansion's cellar. Own them for the checklist, but none suits your stats.
::::

::::loot{#lightning-cleric-loot-2 from=10-bastille-1 to=17-skeleton-lords}
- **Look for:** Large Titanite Shards. The first six go into your one Mace.
- **Equip if found:** [Southern Ritual Band](step:12-belfry-luna-band) (Belfry Luna).
- **Swap when:** you have 22 Faith. Lightning Spear goes into the first slot, healing into the second.
- **Keep:** the second **Mace** from the necromancers' caves, and every **Twinkling Titanite**.
::::

::::loot{#lightning-cleric-loot-3 from=18-harvest-valley to=26-rosabeth}
- **Look for:** Large Titanite Shards again. Harvest Valley and the windmill hold more than the six your second Mace needs.
- **Equip if found:** [Sun Seal](step:18-harvest-valley-altar) (Harvest Valley), the free [Lightning Spear](step:19-earthen-peak-1-lightning), [Clear Bluestone Ring+1](step:25-shaded-ruins-rings) (Shaded Ruins).
- **Swap when:** you hold the Idol's Chime. It replaces your first one, even without an upgrade.
- **Keep:** the **Boltstone** from the lizard in the [Shaded Ruins](step:25-shaded-ruins-house). It is the one your Mace waits for.
::::

::::loot{#lightning-cleric-loot-4 from=27-pharros to=34-exiles}
- **Look for:** **Titanite Chunks**. Six take one Mace to +9, three more take the other to +8. Tseldora alone has enough for one of them.
- **Equip if found:** [Southern Ritual Band+1](step:28-tseldora-1-ritual) (Tseldora), [Great Heal](step:30-grave-of-saints-dust) (Grave of Saints), [Great Lightning Spear](step:34-exiles-pit). Can't reach that door? Another copy lies in the [Undead Crypt](step:39-crypt-2-corridor).
- **Swap when:** you have 16 Strength. The Drangleic Shield goes into the left hand.
::::

::::loot{#lightning-cleric-loot-5 from=35-castle-1 to=47-borrowed-stats}
- **Look for:** Twinkling Titanite for the chime. The Undead Crypt has three pieces near its last bonfire.
- **Equip if found:** [Sunlight Blade](step:37-amana-pillars) (Amana), [Third Dragon Ring](step:45-memories-helm) (after the giants' memories), [Great Magic Barrier](step:41-aldias-keep-1-mirrors) (Aldia's Keep, 28 Faith) against casters.
- **Swap when:** you reach 50 Faith. The **Dragon Chime** beats the Idol's Chime at once, even without upgrades.
- **Keep:** the free Slabs you find from the castle on. The first one goes into the lightning Mace.
::::

::::loot{#lightning-cleric-loot-6 from=48-shulva-1 to=67-before-ng}
- **Look for:** Twinkling Titanite. Shulva alone has more than the fifteen the Dragon Chime takes.
- **Equip if found:** [Lightning Clutch Ring](step:49-shulva-sanctum-door) (more lightning, but physical hits hurt more), [Splintering Lightning Spear](step:49-shulva-sanctum-door) (50 Faith) for big bosses, [Sunlight Spear](step:52-brume-1-spear) (55 Faith).
- **Swap when:** Sunlight Spear is yours. It takes two slots, so it pushes out one Lightning Spear and Med Heal. If its wall never opens, keep a second Great Lightning Spear there.
- **Leave:** the [Defender Greatsword](db:boss-weapons/boss-defender-greatsword). It has lightning of its own, but asks for more Dexterity than you have.
- **Keep:** [Soothing Sunlight](db:spells/spell-soothing-sunlight) (52 Faith). It heals a little stronger than Great Heal, for two slots.
::::

::::loot{#lightning-cleric-loot-7 from=68-r2-start to=84-champion-seal}
- **Look for:** the two rings below. Nothing else gets better.
- **Equip if found:** [Clear Bluestone Ring+2](step:71-r2-copse-lords) (:spoiler[Skeleton Lords]), [Southern Ritual Band+2](step:74-r2-woods-najka) (:spoiler[Najka]).
- **Swap when:** the second ring gives you its extra slot. Fill it with a third Lightning Spear.
- **Skip:** [Blinding Bolt](db:spells/spell-blinding-bolt) asks for **65** Faith, and the [Chime of Want](db:boss-weapons/boss-chime-of-want) wants Intelligence. Own both, don't build for them.
::::

::::loot{#lightning-cleric-loot-8 from=85-r3-road to=87-r3-king}
- **Look for:** nothing new. Spend souls on levels.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you meet :spoiler[the Mirror Knight and Velstadt] again. Both are fights for the plain Mace.
::::

::::note{#lightning-cleric-note-start for=01-betwixt-character}
Choose **Cleric**, and the **Estus Flask Shard** as your gift.
::::

::::note{#lightning-cleric-note-flame for=01-betwixt-cave-2}
Keep the **Pyromancy Flame** in your bag. It needs no stats, and you use it for one boss in the windmill.
::::

::::note{#lightning-cleric-note-first-shards for=04-mansion-upgrade}
Every shard goes into the **Mace**. Nothing from the cellar suits you.
::::

::::note{#lightning-cleric-note-dragonrider for=06-heide-boss}
Your **Mace** is the blunt weapon this fight wants. He takes a fifth more from it.
::::

::::note{#lightning-cleric-note-second-shards for=08-town-1-upgrade}
Large Titanite Shards from the Forest make the **Mace +4**. Your chime waits.
::::

::::note{#lightning-cleric-note-bluestone for=08-town-1-carhillion}
You cast none of these. If souls are short, buy only the [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring) for now: 2,000.
::::

::::note{#lightning-cleric-note-med-heal for=08-town-1-licia}
Buy [Med Heal](db:spells/spell-med-heal) first. It is the one you will use, from **18 Faith** on.
::::

::::note{#lightning-cleric-note-pursuer for=09-pursuer-boss}
The **Mace** in one hand and your shield. He takes a fifth more from it.
::::

::::note{#lightning-cleric-note-drangleic for=09-pursuer-armour}
Wear the **mail and leggings** if you stay under 70% load. The shield needs **16 Strength**, so it waits.
::::

::::note{#lightning-cleric-note-smith for=10-bastille-1-mcduff}
Six Large Titanite Shards make the **Mace +6**. Keep every **Twinkling Titanite** for a chime you get later.
::::

::::note{#lightning-cleric-note-sentinels for=11-bastille-2-sentinels}
The **Mace** does a third more here. One of your best fights.
::::

::::note{#lightning-cleric-note-gargoyles for=12-belfry-luna-gargoyles}
The **Mace** does a third more here.
::::

::::note{#lightning-cleric-note-sinner for=13-sinners-rise-boss}
**Mace** and shield. You have no lightning yet, and she has no weakness you could use.
::::

::::note{#lightning-cleric-note-dragonslayer for=14-cathedral-dragonslayer}
Lightning does normal damage. If you bought [Lightning Spear](db:spells/spell-lightning-spear), your few casts help, but the **Mace** does most of the work.

:::plan
Throw when his spear sticks in the floor. Never throw while he has room to leap at you.
:::
::::

::::note{#lightning-cleric-note-chariot for=16-purgatory-chariot}
Weak to lightning. This is what you bought [Lightning Spear](db:spells/spell-lightning-spear) for: keep every cast for the boss. Your Mace is a little weak here.

:::plan
Don't spend a throw on the skeletons. Start when the horse is alone, and throw after each breath or charge.
:::
::::

::::note{#lightning-cleric-note-lords for=17-skeleton-lords-boss}
Your **Mace** is the right weapon. Set healing beside your lightning.
::::

::::note{#lightning-cleric-note-hand-axe for=18-harvest-valley-rest}
Have Lenigrast raise your old **Hand Axe** to **+3** for the next boss: six Titanite Shards. Set [Fireball](db:spells/spell-fireball) and put the **Pyromancy Flame** in a left-hand place.
::::

::::note{#lightning-cleric-note-covetous for=19-earthen-peak-1-covetous}
Your worst fight: he resists blunt hits and lightning. Use the **Hand Axe +3** and [Fireball](db:spells/spell-fireball). No lightning.
::::

::::note{#lightning-cleric-note-second-copy for=19-earthen-peak-1-lightning}
Bought one from Licia already? Set **both** copies for twice the casts.
::::

::::note{#lightning-cleric-note-mytha for=20-earthen-peak-2-mytha}
Back to the **Mace**. She halves lightning, so set healing in those slots.
::::

::::note{#lightning-cleric-note-chunks for=20-earthen-peak-2-upgrade}
The first **Titanite Chunks** go into the Mace you fight with. The one from the caves gets none yet.
::::

::::note{#lightning-cleric-note-smelter for=21-iron-keep-1-smelter}
The **Mace** does a little more, and lightning works normally. Leave Fireball out.
::::

::::note{#lightning-cleric-note-iron-pursuer for=21-iron-keep-1-pursuer}
Now you have his weakness. Open with every [Lightning Spear](db:spells/spell-lightning-spear), then use the Mace.
::::

::::note{#lightning-cleric-note-iron-king for=22-iron-keep-2-king}
Weak to lightning: set both copies of [Lightning Spear](db:spells/spell-lightning-spear). The Mace works well too.

:::plan
Throw while he pulls himself up after a big attack. Hit the resting hand with the Mace.
:::
::::

::::note{#lightning-cleric-note-blinding-bolt for=23-town-2-old-souls}
[Blinding Bolt](db:spells/spell-blinding-bolt) is for the checklist only. It asks for 65 Faith, more than you ever have.
::::

::::note{#lightning-cleric-note-boltstone for=25-shaded-ruins-house}
The **Boltstone** is for your first Mace. Don't let the lizard get away.
::::

::::note{#lightning-cleric-note-najka for=25-shaded-ruins-najka}
No thrusting weapon needed. Mace and [Lightning Spear](db:spells/spell-lightning-spear) both do normal damage.
::::

::::note{#lightning-cleric-note-rats for=27-pharros-boss}
Set [Fireball](db:spells/spell-fireball): fire is the weakness here. The **lightning Mace** does normal damage.
::::

::::note{#lightning-cleric-note-congregation for=28-tseldora-1-congregation}
Weak to lightning. Bring both [Lightning Spears](db:spells/spell-lightning-spear) for the casters and the **lightning Mace** for the crowd.
::::

::::note{#lightning-cleric-note-crystals for=29-tseldora-2-crystals}
The lightning Mace takes **Chunks** first, up to **+9**. The rest are for the plain one.
::::

::::note{#lightning-cleric-note-freja for=29-tseldora-2-freja}
No throws: lightning is halved. Set healing. Use the Mace with the **higher level**; the two are nearly equal here.
::::

::::note{#lightning-cleric-note-rotten for=33-black-gulch-rotten}
He resists blunt hits, but lightning is normal: **lightning Mace** and every [Lightning Spear](db:spells/spell-lightning-spear).
::::

::::note{#lightning-cleric-note-great-spear for=34-exiles-pit}
[Great Lightning Spear](db:spells/spell-great-lightning-spear) needs **42 Faith**. Put your next levels there.
::::

::::note{#lightning-cleric-note-riders for=35-castle-1-riders}
Weak to lightning, and you have the ranged attack this fight wants.

:::plan
All your throws go at the archer on his ledge. The lightning Mace is for the other one.
:::
::::

::::note{#lightning-cleric-note-slab for=35-castle-1-golem}
This **Titanite Slab** is for the **lightning Mace**: +10.
::::

::::note{#lightning-cleric-note-mirror for=36-castle-2-mirror}
Take the **plain Mace +8**. Only healing in your slots: he shrugs off lightning and can throw spells back.
::::

::::note{#lightning-cleric-note-song for=37-amana-song}
Lightning does normal damage. [Great Lightning Spear](db:spells/spell-great-lightning-spear) first, then the lightning Mace.

:::plan
Throw only while the face is open.
:::
::::

::::note{#lightning-cleric-note-second-great for=39-crypt-2-corridor}
The hidden chest is worth a **Lockstone** to you. It holds a second [Great Lightning Spear](db:spells/spell-great-lightning-spear), and two copies mean twice the casts.
::::

::::note{#lightning-cleric-note-velstadt for=39-crypt-2-velstadt}
The **plain Mace +8**, and healing in most slots. He resists more than half of your lightning.

:::plan
Keep the few throws you have for when he kneels.
:::
::::

::::note{#lightning-cleric-note-oath for=39-crypt-2-oath}
[Sacred Oath](db:spells/spell-sacred-oath) takes four slots. Below **25 Attunement**, more spears are better.
::::

::::note{#lightning-cleric-note-guardian for=42-aldias-keep-2-boss}
You don't need a plain weapon here. The **lightning Mace** is ahead, and your spears do normal damage.
::::

::::note{#lightning-cleric-note-guards for=44-throne-guards-boss}
Your spears are for the **quick** one: lightning is her weakness. The heavy one halves it, so use a Mace on him, whichever has the higher level.
::::

::::note{#lightning-cleric-note-giant-lord for=45-memories-boss}
He halves lightning, so throws are poor. Set healing and take the Mace with the higher level.
::::

::::note{#lightning-cleric-note-darklurker for=46-dark-chasm-boss}
**Lightning Mace** and spears. It resists lightning only a little, and you still do more than with the plain Mace.
::::

::::note{#lightning-cleric-note-chime for=46-dark-chasm-rank}
The **Dragon Chime** needs **50 Faith**, level 115 in this plan. From then on, every **Twinkling Titanite** goes into it.
::::

::::note{#lightning-cleric-note-shulva-stones for=49-shulva-sanctum-wheel}
Take all the **Twinkling Titanite** here. The Dragon Chime needs **15** pieces for +5.
::::

::::note{#lightning-cleric-note-elana for=50-shulva-2-elana}
Lightning does normal damage: [Great Lightning Spear](db:spells/spell-great-lightning-spear), then the lightning Mace.
::::

::::note{#lightning-cleric-note-sinh for=50-shulva-2-sinh}
Throw first: spells don't wear out on his hide. Bring **both Maces** for the rest.
::::

::::note{#lightning-cleric-note-explorers for=51-shulva-3-boss}
Spears for the archer and the lighter one. The armoured one halves lightning, so finish him with the Mace that has the higher level.
::::

::::note{#lightning-cleric-note-sunlight-spear for=52-brume-1-spear}
[Sunlight Spear](db:spells/spell-sunlight-spear) needs **55 Faith** and two slots. It pushes out one Lightning Spear and Med Heal.
::::

::::note{#lightning-cleric-note-fume for=54-brume-2-fume}
Use the **lightning Mace +10**, even though plain damage is best on paper: it still beats your plain Mace.
::::

::::note{#lightning-cleric-note-blue-demon for=55-iron-passage-demon}
Your best target in this tower: weak to lightning. Bring every spear, and [Sunlight Blade](db:spells/spell-sunlight-blade) on the lightning Mace.
::::

::::note{#lightning-cleric-note-alonne for=56-old-memory-alonne}
Lightning does normal damage.

:::plan
Throw while he stands still after the slide.
:::
::::

::::note{#lightning-cleric-note-aava for=57-eleum-1-aava}
You have neither fire nor thrusts, but lightning does normal damage. Spears first, then the lightning Mace.
::::

::::note{#lightning-cleric-note-ivory for=60-eleum-3-king}
Use up your spears on the knights. The king halves lightning. On him both Maces do about the same.
::::

::::note{#lightning-cleric-note-frigid for=61-frigid-boss}
Lightning does normal damage. Throw everything at the **first** beast, before the second one comes.
::::

::::note{#lightning-cleric-note-ancient for=63-dragon-and-king-dragon}
Lightning does normal damage. Fill every slot with spears: this fight is long enough for all of them.
::::

::::note{#lightning-cleric-note-vendrick for=63-dragon-and-king-vendrick}
The **lightning Mace** with [Sunlight Blade](db:spells/spell-sunlight-blade). Lightning does normal damage.
::::

::::note{#lightning-cleric-note-soothing for=64-licia-miracle}
[Soothing Sunlight](db:spells/spell-soothing-sunlight) heals a little more than Great Heal, but takes two slots. Keep Great Heal set.
::::

::::note{#lightning-cleric-note-stones for=65-smithing-stones}
Is your lightning Mace at +10 already? Then buy for the **plain Mace**.
::::

::::note{#lightning-cleric-note-nashandra for=66-throne-nashandra}
Weak to lightning and blunt hits. The **lightning Mace** with [Sunlight Blade](db:spells/spell-sunlight-blade) is enough, so save your best spears for what follows.
::::

::::note{#lightning-cleric-note-aldia for=66-throne-aldia}
Throw everything you have left. Your Mace does little here.
::::

::::note{#lightning-cleric-note-fume-again for=67-before-ng-fume}
The **lightning Mace +10** with [Sunlight Blade](db:spells/spell-sunlight-blade), as before.
::::

::::note{#lightning-cleric-note-r2-begin for=68-r2-start-begin}
Your spears are ready from the first boss this time. You need no Dull Ember: the Mace keeps its lightning.
::::

::::note{#lightning-cleric-note-r2-pursuer for=68-r2-start-pursuer}
Weak to lightning. Open with [Sunlight Spear](db:spells/spell-sunlight-spear) or your great spears.
::::

::::note{#lightning-cleric-note-r2-rider for=68-r2-start-dragonrider}
Weak to lightning. Throw first, then the lightning Mace.
::::

::::note{#lightning-cleric-note-r2-gargoyles for=69-r2-wharf-gargoyles}
Both Maces are equally good here. Take the lightning one.
::::

::::note{#lightning-cleric-note-r2-sinner for=70-r2-sinner-boss}
You have lightning this time, and it does normal damage.

:::plan
Throw right after a full chain, once you have some distance.
:::
::::

::::note{#lightning-cleric-note-r2-chariot for=71-r2-copse-chariot}
Weak to lightning. Keep your spears for the horse.
::::

::::note{#lightning-cleric-note-r2-lords for=71-r2-copse-lords}
Either **Mace**.
::::

::::note{#lightning-cleric-note-r2-covetous for=72-r2-peak-covetous}
Leave the Hand Axe this time. Your **lightning Mace +10** beats it, though he still halves lightning. No throws.
::::

::::note{#lightning-cleric-note-r2-mytha for=72-r2-peak-mytha}
No throws. The **plain Mace** at +10 is best. Below that, both are equal.
::::

::::note{#lightning-cleric-note-r2-king for=73-r2-keep-king}
Weak to lightning. Fill your slots with spears.
::::

::::note{#lightning-cleric-note-r2-najka for=74-r2-woods-najka}
Spears and lightning Mace do normal damage. Put the [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) on at once and add a third Lightning Spear.
::::

::::note{#lightning-cleric-note-r2-congregation for=74-r2-woods-congregation}
Weak to lightning. Spears for the casters.
::::

::::note{#lightning-cleric-note-r2-freja for=74-r2-woods-freja}
No throws. The **plain Mace** if it is +10, or else the lightning one.
::::

::::note{#lightning-cleric-note-r2-rotten for=76-r2-gutter-rotten}
Spears and the **lightning Mace**. Leave the plain one.
::::

::::note{#lightning-cleric-note-r2-throne-pursuer for=77-r2-castle-pursuers}
Weak to lightning. Throw as he appears.
::::

::::note{#lightning-cleric-note-r2-riders for=77-r2-castle-riders}
Weak to lightning. Your throws go at the archer.
::::

::::note{#lightning-cleric-note-r2-mirror for=77-r2-castle-mirror}
**Plain Mace** and healing only, as last time.
::::

::::note{#lightning-cleric-note-r2-song for=78-r2-crypt-demon}
Great spears at the open face, then the lightning Mace.
::::

::::note{#lightning-cleric-note-r2-velstadt for=78-r2-crypt-velstadt}
**Plain Mace**. At +10 it is clearly ahead now.
::::

::::note{#lightning-cleric-note-r2-vendrick for=78-r2-crypt-vendrick}
Back to the **lightning Mace** with [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-cleric-note-r2-guardian for=79-r2-aldia-dragon}
Spears and the **lightning Mace**.
::::

::::note{#lightning-cleric-note-r2-giant-lord for=80-r2-giant-lord-boss}
He halves lightning. Healing in your slots, and either Mace.
::::

::::note{#lightning-cleric-note-r2-fume for=82-r2-tower-depths-fume}
The **lightning Mace** with [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-cleric-note-r2-alonne for=82-r2-tower-depths-alonne}
The **lightning Mace**, and your spears after his slide.
::::

::::note{#lightning-cleric-note-r2-guards for=83-r2-throne-guards}
Spears for the Watcher, the **plain Mace** for the Defender.
::::

::::note{#lightning-cleric-note-r2-nashandra for=83-r2-throne-nashandra}
The **lightning Mace** with [Sunlight Blade](db:spells/spell-sunlight-blade). Save your best spears for the fight after.
::::

::::note{#lightning-cleric-note-r2-aldia for=83-r2-throne-aldia}
Throw everything you have left.
::::

::::note{#lightning-cleric-note-r3-riders for=85-r3-road-riders}
Weak to lightning. Your throws go at the archer.
::::

::::note{#lightning-cleric-note-r3-mirror for=86-r3-king-road-mirror}
**Plain Mace** and healing only.
::::

::::note{#lightning-cleric-note-r3-song for=86-r3-king-road-demon}
Great spears at the open face, then the lightning Mace.
::::

::::note{#lightning-cleric-note-r3-velstadt for=87-r3-king-velstadt}
**Plain Mace** and healing.
::::

::::note{#lightning-cleric-note-r3-vendrick for=87-r3-king-vendrick}
The **lightning Mace** with [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-cleric-note-r3-najka for=87-r3-king-najka}
Spears first, then the lightning Mace.
::::

::::note{#lightning-cleric-note-r3-town for=87-r3-king-town}
Weak to lightning. Spears for the casters.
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
