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
      - { stage: early, item: "Silver Eagle Kite Shield (10 Strength, 5 Dexterity)", via: "Maughlin's [shop in Majula](step:02-majula-loot), 1,500", fallback: "Your Cleric's Parma" }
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

::::bracket{#lightning-cleric-b-05-20 stage=early levels="5–20" after=04-forest-2}
- **Attributes:** Faith **12** first, Strength **12**, then Vigor 16, Endurance 8.
- **Spells:** Heal, and Emit Shock from the [Forest](step:04-forest-2-locked-wing).
- **Gear check:** a Mace from Lenigrast, +1 or +2, and a shield.
::::

::::bracket{#lightning-cleric-b-21-34 stage=early levels="21–34" after=07-pursuer}
- **Attributes:** Faith **20**, then Intelligence **8**. Two people on this route won't talk to you below 8.
- **Spells:** the Ring of Prayer adds 5 Faith while you wear it, so 15 of your own should be enough for Lightning Sword.
- **Gear check:** Mace **+3**, and the Priest's Chime in your left hand. Lightning Sword follows once the boss of Heide is dead.
::::

::::bracket{#lightning-cleric-b-35-44 stage=mid levels="35–44" after=11-town-2}
- **Attributes:** Attunement **13** for one more spell, Vigor 20, Endurance 11.
- **Spells:** Lightning Sword, Heal, Emit Shock.
- **Gear check:** Priest's Chime **+3**, Clear Bluestone Ring.
::::

::::bracket{#lightning-cleric-b-45-55 stage=mid levels="45–55" after=20-earthen-peak}
- **Attributes:** Faith **28**, Vitality 8.
- **Spells:** two Lightning Swords and Heal. The first Great Lightning Spear lies in the [windmill](step:20-earthen-peak-spells).
- **Gear check:** Mace **+5** in the Bastille, **+6** once Chloanne sells you stones.
::::

::::bracket{#lightning-cleric-b-56-64 stage=mid levels="56–64" after=24-shaded-ruins}
- **Attributes:** Vigor **26**, Endurance 13, Vitality 9.
- **Spells:** two Lightning Swords and the Great Lightning Spear. Heal instead of one sword on long roads.
- **Gear check:** a **lightning** Mace, and a plain one in the bag.
::::

::::bracket{#lightning-cleric-b-65-79 stage=mid levels="65–79" after=30-grave-of-saints}
- **Attributes:** Attunement **16**, Vigor 30, Vitality 13, Endurance 14, Faith 31.
- **Spells:** two Lightning Swords, Great Lightning Spear, and Heal, then [Med Heal](db:spells/spell-med-heal) from the Grave of Saints.
- **Gear check:** the free Boltstone in the Priest's Chime, chime at +6.
::::

::::bracket{#lightning-cleric-b-80-90 stage=late levels="80–90" after=36-iron-passage}
- **Attributes:** Faith **42**, eleven levels in a row. With the Ring of Prayer on, 37 of your own should be enough for Sunlight Spear.
- **Spells:** Sunlight Spear from the [Pit](step:33-exiles-pit), and Sunlight Blade.
- **Gear check:** lightning Mace +7 or better.
::::

::::bracket{#lightning-cleric-b-91-103 stage=late levels="91–103" after=41-castle-1}
- **Attributes:** Vigor **36**, Vitality 17, Endurance 17.
- **Spells:** Great Heal from [Brume Tower](step:37-brume-1-upper) replaces Med Heal.
- **Gear check:** the plain Mace at **+8** before the castle's mirror boss.
::::

::::bracket{#lightning-cleric-b-104-119 stage=late levels="104–119" after=48-memories}
- **Attributes:** Faith **50**, Vigor 40, Vitality 20, Endurance 18.
- **Spells:** the second Sunlight Spear, now that the better ritual band gives you slots.
- **Gear check:** lightning Mace **+10**, Priest's Chime +10.
::::

::::bracket{#lightning-cleric-b-120-142 stage=late levels="120–142" after=59-borrowed-stats}
- **Attributes:** Attunement **25**, Vigor 45, Vitality 24, Endurance 20, Adaptability 5. All together: Vigor 45, Endurance 20, Vitality 24, Attunement 25, Strength 12, Dexterity 7, Adaptability 5, Intelligence 8, Faith 50.
- **Spells:** [Splintering Lightning Spear](db:spells/spell-splintering-lightning-spear) (46 Faith) or [Lightning Strike](db:spells/spell-lightning-strike) (38), if you want something new.
- **Gear check:** the **Dragon Chime** at the end of the band.
::::

::::bracket{#lightning-cleric-b-143-167 stage=late levels="143–167" after=67-before-ng}
- **Attributes:** Attunement **30**, Adaptability 16 for faster drinking, Vitality 29, Endurance 23, Vigor 46.
- **Gear check:** Dragon Chime at +5.
::::

::::bracket{#lightning-cleric-b-168-208 stage=late levels="168–208" after=84-r2-throne}
- **Attributes:** Attunement **40** for a seventh slot, Vitality 40, Endurance 30, Vigor 50, Adaptability 21, Strength 16.
- **Spells:** two Sunlight Spears, two Lightning Swords, Great Heal, and what you like.
- **Gear check:** nothing new. More Faith than 50 adds almost nothing.
::::

::::loot{#lightning-cleric-loot-1 from=00-setup to=08-passage}
- **Look for:** Titanite Shards. Six take the Mace to +3.
- **Equip if found:** [Ring of Binding](step:01-betwixt-coffin), [Emit Shock](step:04-forest-2-locked-wing), the [Priest's Chime](step:05-forest-3-dragoncrest), and the Vagabond armour near it if your load allows it.
- **Swap when:** you can pay 1,200 for the Mace. It beats the Morning Star at every level.
- **Keep:** the Gold Pine Resin for the boss of Heide. The Drangleic armour too: it's far too heavy for now.
::::

::::loot{#lightning-cleric-loot-2 from=09-heide to=15-sinners-rise}
- **Look for:** Large Titanite Shards for the Mace, small ones for the chime. Save **7,000** of the 10,000 souls from the boss of Heide for Licia, who waits past that hall.
- **Equip if found:** [Clear Bluestone Ring](step:11-town-2-carhillion), the second [Lightning Sword](step:14-belfry-luna-sword) in the first belfry.
- **Swap when:** you own Lightning Sword. It takes Emit Shock's place in every serious fight.
- **Skip:** Licia's Lightning Spear for 6,000. It does clearly less than the sword, and a free one lies in the Grave of Saints.
::::

::::loot{#lightning-cleric-loot-3 from=16-copse-1 to=22-cathedral}
- **Look for:** the free **Mace** in Huntsman's Copse. It becomes your plain one.
- **Equip if found:** [Sun Seal](step:19-harvest-valley-altar), [Great Lightning Spear](step:20-earthen-peak-spells) (28 Faith), [Sacred Oath](step:20-earthen-peak-spells) (25).
- **Swap when:** the Mace has turned to lightning. From then on the plain one is for a few named bosses.
- **Keep:** a **Token of Fidelity** for the Cathedral of Blue.
::::

::::loot{#lightning-cleric-loot-4 from=23-shaded-woods to=33-exiles}
- **Look for:** Titanite Chunks. The first six go into the lightning Mace, the next three into the plain one.
- **Equip if found:** the **Boltstone** from the lizard in the Shaded Ruins, for your chime. [Northern Ritual Band](step:23-shaded-woods-band), [Clear Bluestone Ring+1](step:29-freja-duke) at the end of Tseldora, [Med Heal](step:30-grave-of-saints-heal).
- **Swap when:** you enter a long area. The Northern Ritual Band gives more casts for a little health.
- **Keep:** the Titanite Slab from the duel in Tseldora, for the lightning Mace. Both Sunlight Spears.
::::

::::loot{#lightning-cleric-loot-5 from=34-amana-1 to=43-crypt}
- **Look for:** more Chunks in Brume Tower and Iron Keep. Once the shrine is open, Chloanne sells them for 6,000.
- **Equip if found:** [Sunlight Blade](step:34-amana-1-blade) (Amana), [Great Heal](step:37-brume-1-upper) (Brume Tower), [Southern Ritual Band+1](step:42-castle-2-passage) (castle).
- **Swap when:** you have 42 Faith. Sunlight Spear takes the place of the Great Lightning Spear and one more spell.
- **Skip:** a third Sunlight Spear in the crypt costs a Lockstone. Two are enough.
::::

::::loot{#lightning-cleric-loot-6 from=44-captive to=58-dark-chasm}
- **Look for:** Twinkling Titanite. You have used none so far, and the Dragon Chime takes up to 15.
- **Equip if found:** [Lightning Strike](step:47-dragon-shrine-strike), [Ring of Favor](step:48-memories-favor), [Lightning Clutch Ring](step:50-shulva-2-clutch), and the [Dragon Chime](step:58-dark-chasm-rank) at the very end.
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

::::note{#lightning-cleric-note-betwixt-character for=01-betwixt-character}
Take the class **Cleric** and the gift **Southern Ritual Band**. The plain band can't be found later.
::::

::::note{#lightning-cleric-note-forest-2-boss for=04-forest-2-boss}
**Mace** in both hands. Emit Shock adds little, so fill your slots with **Heal**.
::::

::::note{#lightning-cleric-note-town-1-smith for=06-town-1-smith}
Buy a **Mace** from him first (1,200, 12 Strength). Every shard goes into it, none into the Morning Star.
::::

::::note{#lightning-cleric-note-pursuer-boss for=07-pursuer-boss}
**Mace** in both hands: strikes hurt him more than usual. He is weak to lightning too, but your miracles are too small yet.
::::

::::note{#lightning-cleric-note-heide-boss for=09-heide-boss}
Resin on the **Mace**. Keep **7,000** of the 10,000 souls you get: Lightning Sword is sold behind this hall.
::::

::::note{#lightning-cleric-note-wharf-boss for=10-wharf-boss}
**Lightning Sword** does more than twice what your Mace does here. Spend every cast on this boss and none on the ship's crew.

:::plan
Cast after its longest string, when you already stand close. It swings right in front of you and has little reach.
:::
::::

::::note{#lightning-cleric-note-town-2-upgrade for=11-town-2-upgrade}
**Mace** to +3 first. The next shards go into the **Priest's Chime**: every miracle gains from it.
::::

::::note{#lightning-cleric-note-bastille-1-mcduff for=12-bastille-1-mcduff}
Both **Large Shards** go into the **Mace**. The one below the hall makes +5.
::::

::::note{#lightning-cleric-note-bastille-2-demon for=13-bastille-2-demon}
Strikes do a third less, so the Mace is poor here. All **Lightning Sword** casts at the tail, Mace only when they're gone.
::::

::::note{#lightning-cleric-note-belfry-luna-sword for=14-belfry-luna-sword}
Set this second copy beside the first. That makes **16 casts** for each rest.
::::

::::note{#lightning-cleric-note-belfry-luna-gargoyles for=14-belfry-luna-gargoyles}
**Mace** in both hands, and Lightning Sword while only one is close. Heal in one slot: this fight is long.
::::

::::note{#lightning-cleric-note-sinners-rise-boss for=15-sinners-rise-boss}
**Lightning Sword** twice in your slots. One cast does twice what the Mace does, and she leaves clear gaps after her strings.
::::

::::note{#lightning-cleric-note-copse-1-felkin for=16-copse-1-felkin}
You meet both numbers, so he deals with you. His hexes are only for your checklist. Buy them when your levels are paid.
::::

::::note{#lightning-cleric-note-copse-1-wood for=16-copse-1-wood}
Keep this **Mace** plain for good. The one you carry now turns to lightning after the Cathedral.
::::

::::note{#lightning-cleric-note-purgatory-chariot for=17-purgatory-chariot}
**Lightning** is what this one hates, and it shrugs off some of the Mace. Save both Lightning Swords for the horse.
::::

::::note{#lightning-cleric-note-skeleton-lords-boss for=18-skeleton-lords-boss}
**Mace** in both hands. Cast Lightning Sword at a lord who stands alone, not at the small bones.
::::

::::note{#lightning-cleric-note-mytha-boss for=21-mytha-boss}
Lightning loses half here. A **Lightning Sword** cast still beats one Mace hit, so use them up, then the plain **Mace**.
::::

::::note{#lightning-cleric-note-mytha-spend for=21-mytha-spend}
**Mace to +6** first, with stones from Chloanne. Put spare Titanite Shards into the **Priest's Chime**.
::::

::::note{#lightning-cleric-note-cathedral-knight for=22-cathedral-knight}
**Plain Mace** and heals. He resists 60% of lightning, so don't give a slot to it, and keep the Mace uninfused until he is dead.
::::

::::note{#lightning-cleric-note-shaded-ruins-pots for=24-shaded-ruins-pots}
This **Boltstone** goes into the **Priest's Chime**, 2,000 souls at McDuff. If your Mace still has none, the Mace comes first.
::::

::::note{#lightning-cleric-note-shaded-ruins-najka for=24-shaded-ruins-najka}
**Lightning Sword** at her claws, then the **lightning Mace**. Set Great Lightning Spear for when she runs off.
::::

::::note{#lightning-cleric-note-pharros-stallion for=26-pharros-stallion}
It takes over a third off lightning, but **Lightning Sword** still does nearly double your Mace. Cast when it brakes beside you.
::::

::::note{#lightning-cleric-note-tseldora-1-duel for=27-tseldora-1-duel}
Keep the **Titanite Slab** for the **lightning Mace**. It is the last stone, from +9 to +10.
::::

::::note{#lightning-cleric-note-tseldora-1-crystals for=27-tseldora-1-crystals}
The **Chunk** goes to the **lightning Mace**. The first six take it to +9. Keep the Twinkling for a chime much later.
::::

::::note{#lightning-cleric-note-tseldora-1-keepers for=27-tseldora-1-keepers}
**Lightning Sword** on the two casters: they hardly resist it. The lightning Mace for the knight.
::::

::::note{#lightning-cleric-note-freja-boss for=29-freja-boss}
Bring the **plain Mace**: it beats the lightning one here. Lightning Sword still does more than either, so use the casts on a head that lies down.
::::

::::note{#lightning-cleric-note-grave-of-saints-apostle for=30-grave-of-saints-apostle}
**Lightning Sword** twice and the Great Lightning Spear. This boss has no defence against you.
::::

::::note{#lightning-cleric-note-black-gulch-rotten for=32-black-gulch-rotten}
Your best target so far. **Lightning Sword** again and again. Strikes do less, so keep the Mace for the very end.
::::

::::note{#lightning-cleric-note-exiles-pit for=33-exiles-pit}
**Sunlight Spear** needs **42 Faith**, or 37 with the Ring of Prayer on. Your next eleven levels go there.
::::

::::note{#lightning-cleric-note-amana-2-demon for=35-amana-2-demon}
**Lightning** at almost full strength. **Sunlight Spear** as it comes, if you have the Faith by now. Then Lightning Sword.
::::

::::note{#lightning-cleric-note-iron-passage-demon for=36-iron-passage-demon}
Use your **lightning** first: it loses only a fifth here. Throw spears while it glows, then step in with the sword.
::::

::::note{#lightning-cleric-note-alonne-knight for=38-alonne-knight}
**Sunlight Spear** while he walks up. He leaves short gaps, so the **lightning Mace** hits more often than the sword.
::::

::::note{#lightning-cleric-note-iron-keep-1-prince for=39-iron-keep-1-prince}
He takes almost half off lightning, yet a **Lightning Sword** cast still beats any Mace hit. Use them all, then either Mace.
::::

::::note{#lightning-cleric-note-iron-keep-2-king for=40-iron-keep-2-king}
**Sunlight Spears** from the middle, **lightning Mace** at his fists. Strikes hurt him more than usual.
::::

::::note{#lightning-cleric-note-castle-1-riders for=41-castle-1-riders}
**Sunlight Spears** at the archer, who takes almost full lightning. Then Lightning Sword and either Mace for the other one.
::::

::::note{#lightning-cleric-note-castle-1-trade for=41-castle-1-trade}
Buy **Chunks** for the **plain Mace** now: it should be +8 before the boss of the next part.
::::

::::note{#lightning-cleric-note-castle-2-moonlight for=42-castle-2-moonlight}
This **Slab** takes the **Priest's Chime** from +9 to +10.
::::

::::note{#lightning-cleric-note-castle-2-mirror for=42-castle-2-mirror}
**Plain Mace** at +8 in both hands, only heals in your slots. Lightning loses 70%, so the lightning Mace stays in the bag.
::::

::::note{#lightning-cleric-note-crypt-knight for=43-crypt-knight}
He takes half off lightning. Your casts still beat the Mace, so spend them first. Then the **plain Mace**, a little ahead of the other.
::::

::::note{#lightning-cleric-note-captive-levels for=44-captive-levels}
**Faith 50** first, then Vigor. After 50 it hardly pays any more.
::::

::::note{#lightning-cleric-note-aldias-keep-boss for=45-aldias-keep-boss}
**Sunlight Spears** while it hangs on the cage. Lightning Sword at its feet when it lands.
::::

::::note{#lightning-cleric-note-memories-boss for=48-memories-boss}
**Sunlight Spears** from the edge, then **Lightning Sword** at his ankles.
::::

::::note{#lightning-cleric-note-shulva-2-clutch for=50-shulva-2-clutch}
Wear it for bosses that take lightning well. Physical hits hurt more with it, so take it off on the road.
::::

::::note{#lightning-cleric-note-shulva-2-sentinels for=50-shulva-2-sentinels}
**Lightning Sword** for the first one, alone on its ledge. The **lightning Mace** is at its best here: strikes and lightning both hurt them.
::::

::::note{#lightning-cleric-note-shulva-3-elana for=51-shulva-3-elana}
**Sunlight Spears** at once, before her helper arrives. You don't need magic for her.
::::

::::note{#lightning-cleric-note-shulva-3-sinh for=51-shulva-3-sinh}
Casts wear no weapon. Use **all your lightning** first, then the Mace, with the plain one as a spare.
::::

::::note{#lightning-cleric-note-fume-2-boss for=53-fume-2-boss}
He takes half off lightning, but your casts still do nearly double your Mace. Both Maces are even after that.
::::

::::note{#lightning-cleric-note-eleum-1-aava for=54-eleum-1-aava}
**Sunlight Spears** when she backs away, Lightning Sword beside her. Lightning is on her list, strikes aren't.
::::

::::note{#lightning-cleric-note-eleum-3-king for=56-eleum-3-king}
Keep every **Sunlight Spear** for the king. The Mace is enough for the knights at the gates. It's lightning already, so skip the resin.
::::

::::note{#lightning-cleric-note-frigid-boss for=57-frigid-boss}
**Lightning** on the knight, as the step says. Lightning Sword when he stands alone.
::::

::::note{#lightning-cleric-note-dark-chasm-prep for=58-dark-chasm-prep}
You bring all the lightning you need. No resin. Set **Lightning Sword** twice for the lord at the end.
::::

::::note{#lightning-cleric-note-dark-chasm-boss for=58-dark-chasm-boss}
**Lightning** is its weak point. Sunlight Spears at the start, then Lightning Sword each time it appears beside you.
::::

::::note{#lightning-cleric-note-borrowed-stats-second for=59-borrowed-stats-second}
Use the second list you wrote down. The **Dragon Chime** needs its **50 Faith** back.
::::

::::note{#lightning-cleric-note-old-souls-1-first for=61-old-souls-1-first}
Two **Lightning Swords** for her. The **lightning Mace** is enough for the casters.
::::

::::note{#lightning-cleric-note-old-souls-2-first for=62-old-souls-2-first}
**Sunlight Spears** as he rises, then the Mace at his fists.
::::

::::note{#lightning-cleric-note-old-souls-3-darklurker for=63-old-souls-3-darklurker}
**Lightning** again, all of it.
::::

::::note{#lightning-cleric-note-old-souls-3-freja for=63-old-souls-3-freja}
Bring the **plain Mace** once more. Your casts go into a head that lies on the ground.
::::

::::note{#lightning-cleric-note-dragon-and-king-vendrick for=64-dragon-and-king-vendrick}
**Sunlight Spears** from a distance. Lightning Sword after his slowest swing does nearly twice what the Mace does.
::::

::::note{#lightning-cleric-note-dragon-and-king-dragon for=64-dragon-and-king-dragon}
He takes a third off lightning. **Sunlight Spears** when he lands, Lightning Sword at his feet.
::::

::::note{#lightning-cleric-note-smithing-limit for=65-smithing-limit}
Your **lightning Mace at +10** is at its limit. Then this is done already.
::::

::::note{#lightning-cleric-note-throne-ready for=66-throne-ready}
Lightning works on all three fights. Set **two Sunlight Spears** if your slots allow it, and spread the casts.
::::

::::note{#lightning-cleric-note-throne-smelter for=66-throne-smelter}
**Lightning Sword** and the Mace. Keep the Sunlight Spears for the next two.
::::

::::note{#lightning-cleric-note-throne-nashandra for=66-throne-nashandra}
**Lightning** is the right answer: Sunlight Spears, then sword and lightning Mace.
::::

::::note{#lightning-cleric-note-throne-aldia for=66-throne-aldia}
Save casts for this one: strikes do a third less. **Lightning Sword** each time its fire goes out.
::::

::::note{#lightning-cleric-note-before-ng-branches for=67-before-ng-branches}
Last chance for stones: Mace and Priest's Chime should both be **lightning**. Leave the second Mace plain.
::::

::::note{#lightning-cleric-note-r2-start-giant for=68-r2-start-giant}
**Sunlight Spears** first, then Lightning Sword at his feet.
::::

::::note{#lightning-cleric-note-r2-start-pursuer for=68-r2-start-pursuer}
**Lightning** is his weak point. Lightning Sword right after a combo.
::::

::::note{#lightning-cleric-note-r2-wharf-sentry for=69-r2-wharf-sentry}
**Lightning** again, with far more casts than last time.
::::

::::note{#lightning-cleric-note-r2-bastille-demon for=70-r2-bastille-demon}
**Lightning Sword** at the tail, no Mace.
::::

::::note{#lightning-cleric-note-r2-bastille-sinner for=70-r2-bastille-sinner}
**Lightning Sword** for her, Mace for the two casters.
::::

::::note{#lightning-cleric-note-r2-copse-chariot for=71-r2-copse-chariot}
**Lightning** only. Throw it while the chariot still moves.
::::

::::note{#lightning-cleric-note-r2-copse-lords for=71-r2-copse-lords}
**Mace**, plain or lightning, and Lightning Sword at a lord who stands alone.
::::

::::note{#lightning-cleric-note-r2-peak-mytha for=72-r2-peak-mytha}
Lightning Sword casts first, though they lose half. Then either **Mace**.
::::

::::note{#lightning-cleric-note-r2-tseldora-stallion for=73-r2-tseldora-stallion}
**Lightning Sword** when it stops beside you, as before.
::::

::::note{#lightning-cleric-note-r2-tseldora-keepers for=73-r2-tseldora-keepers}
**Lightning Sword** on the casters first.
::::

::::note{#lightning-cleric-note-r2-tseldora-freja for=73-r2-tseldora-freja}
**Plain Mace** in the bag, casts into a head on the ground.
::::

::::note{#lightning-cleric-note-r2-gutter-rotten for=74-r2-gutter-rotten}
**Lightning Sword** twice. Strikes still do less.
::::

::::note{#lightning-cleric-note-r2-passage-demon for=75-r2-passage-demon}
**Lightning** loses only a fifth. Spears while it glows.
::::

::::note{#lightning-cleric-note-r2-fume-knight for=76-r2-fume-knight}
All your **casts** first. The two Maces are even.
::::

::::note{#lightning-cleric-note-r2-keep-prince for=77-r2-keep-prince}
**Lightning Sword** still beats the Mace. One more heal in your slots.
::::

::::note{#lightning-cleric-note-r2-keep-king for=77-r2-keep-king}
**Sunlight Spears** first, then the lightning Mace.
::::

::::note{#lightning-cleric-note-r2-castle-riders for=78-r2-castle-riders}
**Sunlight Spears** at the archer first.
::::

::::note{#lightning-cleric-note-r2-castle-mirror for=78-r2-castle-mirror}
**Plain Mace** in both hands, heals only. +10 helps.
::::

::::note{#lightning-cleric-note-r2-crypt-velstadt for=79-r2-crypt-velstadt}
Casts first, then the **plain Mace**.
::::

::::note{#lightning-cleric-note-r2-crypt-vendrick for=79-r2-crypt-vendrick}
**Sunlight Spears** from range, then Lightning Sword.
::::

::::note{#lightning-cleric-note-r2-aldia-drake for=80-r2-aldia-drake}
**Sunlight Spears** while it hangs still.
::::

::::note{#lightning-cleric-note-r2-shulva-first for=81-r2-shulva-first}
**Lightning Sword** for the first one, **lightning Mace** for the rest.
::::

::::note{#lightning-cleric-note-r2-eleum-1-aava for=82-r2-eleum-1-aava}
**Lightning** casts. The Mace is weak on her.
::::

::::note{#lightning-cleric-note-r2-eleum-2-king for=83-r2-eleum-2-king}
**Sunlight Spears** only for the king himself.
::::

::::note{#lightning-cleric-note-r2-throne-check for=84-r2-throne-check}
Same three fights, same answer: **two Sunlight Spears, two Lightning Swords** and a heal.
::::

::::note{#lightning-cleric-note-r2-throne-smelter for=84-r2-throne-smelter}
**Lightning Sword** and the Mace. Save the Sunlight Spears.
::::

::::note{#lightning-cleric-note-r2-throne-nashandra for=84-r2-throne-nashandra}
**Sunlight Spears**, then sword and lightning Mace.
::::

::::note{#lightning-cleric-note-r2-throne-aldia for=84-r2-throne-aldia}
Your last casts belong here. No Mace.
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
