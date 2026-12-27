---
id: sorcerer
title: "Sorcerer"
summary: "Kills from far away. Fragile and short of casts for the first third, then very strong once Soul Spear and the Staff of Wisdom come together."
sources:
  - { title: "TrueArchery: How to build a Sorcerer (Scholar of the First Sin, 2017, updated 2019). Base of the plan; the early brackets are adapted to this route and not play-tested", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=926954970" }
online: "Level 61 with Soul Spear, full strength at 50 Intelligence with the Staff of Wisdom"
stages:
  - { id: early, title: "Soul arrows",     from: "level 1" }
  - { id: mid,   title: "Soul Spear",      from: "level 49" }
  - { id: late,  title: "Staff of Wisdom", from: "level 81" }
goals:
  - id: sorcerer-arrows
    kind: item
    target: "[Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) set (16 Intelligence)"
    by: "09-pursuer"
    unlocks: "The strongest plain bolt, 10 more casts per rest"
    steps: [sorcerer-wharf-spells]
  - id: sorcerer-int-40
    kind: other
    target: "Vigor 20 and Intelligence 40"
    by: "19-iron-keep-1"
    unlocks: "[Soul Spear](db:spells/spell-soul-spear), which you pick up in Huntsman's Copse"
    steps: [sorcerer-soul-spear]
  - id: sorcerer-mace
    kind: item
    target: "A lightning Mace at +6"
    by: "26-tseldora-1"
    unlocks: "An answer to every boss that shrugs off magic"
    steps: [sorcerer-lightning-mace]
  - id: sorcerer-int-50
    kind: other
    target: "Intelligence 50"
    by: "30-black-gulch"
    unlocks: "The Staff of Wisdom, the best staff for sorceries"
    steps: [sorcerer-wisdom]
  - id: sorcerer-int-53
    kind: other
    target: "Intelligence 53"
    by: "66-r2-woods"
    unlocks: "[Crystal Soul Spear](db:spells/spell-crystal-soul-spear)"
    steps: [sorcerer-crystal]
gear:
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff, +3 and then +6", via: "You start with it", fallback: "Carhillion sells another for 1,000 souls" }
      - { stage: mid, item: "Sorcerer's Staff at +6 or better", via: "step:10-bastille-1-mcduff", fallback: "The same staff at +3" }
      - { stage: late, item: "Staff of Wisdom (50 Intelligence), +3 at first and +5 in the end", via: "step:26-tseldora-1-well", fallback: "Sorcerer's Staff, or the Witchtree Branch (16 Intelligence) from the [forgotten door](step:31-exiles-talon)" }
  - slot: Melee weapon
    tiers:
      - { stage: early, item: "The burning Longsword, held in both hands (5 Strength, 9 Dexterity)", via: "step:03-forest-1-sword", fallback: "Mace from Lenigrast, 1,200 souls, in both hands (6 Strength, 5 Dexterity)" }
      - { stage: mid, item: "Burning Longsword at +3, plus a lightning Mace", via: "step:sorcerer-lightning-mace", fallback: "A plain Mace with Gold Pine Resin" }
      - { stage: late, item: "Lightning Mace at +6, then +10", via: "step:sorcerer-lightning-mace", fallback: "Burning Longsword" }
  - slot: Second tool
    tiers:
      - { stage: early, item: "Pyromancy Flame with [Fireball](db:spells/spell-fireball). It has no stat requirement", via: "A chest in No-man's Wharf", fallback: "The burning Longsword" }
      - { stage: late, item: "Pyromancy Flame with [Great Fireball](db:spells/spell-great-fireball), strengthened with Fire Seeds", via: "step:27-tseldora-2-fireball", fallback: "[Fire Orb](db:spells/spell-fire-orb) from Rosabeth" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The robes you start in", via: "You wear them", fallback: "Any light clothes that keep you under 70% load" }
      - { stage: mid, item: "Lion Mage robe, cuffs and skirt", via: "step:23-shaded-ruins-mage", fallback: "Your first robes" }
      - { stage: late, item: "Lion Mage set with the Hexer's Hood, which gives 10% more casts", via: "step:42-borrowed-stats-felkin", fallback: "Lion Mage set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Life Ring](db:rings/ring-life-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), then [Southern Ritual Band](db:rings/ring-southern-ritual-band)", via: "step:03-forest-1-ballista", fallback: "[Blue Seal](db:rings/ring-blue-seal) in any empty place" }
      - { stage: mid, item: "[Southern Ritual Band](db:rings/ring-southern-ritual-band), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1)", via: "step:23-shaded-ruins-rings", fallback: "The plain versions" }
      - { stage: late, item: "[Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Third Dragon Ring](db:rings/ring-third-dragon-ring), and a free place. From the second playthrough the +2 versions of the first two", via: "step:38-dragon-shrine-ring", fallback: "[Second Dragon Ring](db:rings/ring-second-dragon-ring)" }
---

::::play{#sorcerer-play}
- **The idea:** hurt it before it reaches you. There is no magic bar: each spell has its own number of casts, and a bonfire refills them. When they run out, you need a weapon.
- **Start:** choose the class **Sorcerer** and the gift **Healing Wares**. You begin with a staff, a dagger and [Soul Arrow](db:spells/spell-soul-arrow).
- **Hotbar:** staff in the left hand, sword or mace in the right. The Pyromancy Flame goes in the second left-hand place.
- **Both hands:** your Strength is too low to swing with one. **Tap Y** to hold the weapon in both hands, and tap it again when you want the staff back.
- **Positioning and defence:** you can't block, so distance is your shield. Keep a clear path behind you. Cast after an attack, never during one.
- **Load:** 5 Vitality carries 46. Keep everything you wear under **32**, weapons in all places included.
::::

::::play{#sorcerer-play-early stage=early}
- **Hotbar:** [Soul Arrow](db:spells/spell-soul-arrow) (30 casts), [Great Soul Arrow](db:spells/spell-great-soul-arrow) (15) at 13 Attunement, and [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) (10) at 16.
- **In a fight:** pull one enemy at a time with a Soul Arrow. A second one as it runs, then the sword if it still stands. Save the stronger arrows for archers, armoured enemies and bosses.
- **When the casts are gone:** eat an **Amber Herb** in a boss fight. Anywhere else, walk back and rest. Enemies you kill 12 to 15 times stay away, so slow clearing pays off.
- **Bosses:** be human and call help where the step names it. An ally buys the seconds you need to cast. But [Pate](step:04-forest-2-boss) and [Lucatiel](step:06-wharf-boss) must live, so shoot early and draw the boss back to you if they get into trouble.
- **Weak to magic:** :spoiler[the Belfry Gargoyles and the Lost Sinner]. Spend everything on them.
- **Weak to your fire sword:** :spoiler[the Dragonrider and the Flexile Sentry]. Alone at the :spoiler[Old Dragonslayer], cast after he leaps and his spear sticks in the floor.
- **Watch out for:** you start with 5 Vigor. One or two hits kill you until about level 60. That is the build, not you.
::::

::::play{#sorcerer-play-mid stage=mid}
- **Hotbar:** [Soul Spear](db:spells/spell-soul-spear) (2 casts), [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [Great Soul Arrow](db:spells/spell-great-soul-arrow), [Soul Arrow](db:spells/spell-soul-arrow). With a fifth place, [Yearn](db:spells/spell-yearn).
- **In a fight:** cast **Yearn** away from you. Enemies crowd round the light, and you shoot into the crowd. The spear passes through everyone in a line.
- **Bosses:** open with both spears, then the heavy arrows after each attack. [Homing Soulmass](db:spells/spell-homing-soulmass) (24 Intelligence) before the fog is free damage.
- **These take only half from magic:** :spoiler[the Skeleton Lords, Mytha and Najka]. All three are weak to **fire**: set [Fireball](db:spells/spell-fireball) and hold the burning Longsword in both hands. :spoiler[Jester Thomas] helps with the second, and :spoiler[Tark] with the third.
- **The chapel in Tseldora:** its casters shrug off magic but are very weak to **lightning**. Take the lightning Mace.
- **The spider below it:** resists magic and lightning. Hit a head with the burning Longsword or the Mace, or throw [Fire Orb](db:spells/spell-fire-orb). Let an ally hold the other head.
- **Good targets:** :spoiler[the Covetous Demon] is weak to magic. :spoiler[The Smelter Demon and the Old Iron King] take normal damage. Never use fire on those two.
- **Watch out for:** Soul Spear is not a spell for the road. Two casts are gone in one room.
::::

::::play{#sorcerer-play-late stage=late}
- **Hotbar:** Soul Spear, twice once you own a second copy. Then [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass) (32 Intelligence), [Soul Bolt](db:spells/spell-soul-bolt) (45), Great Heavy Soul Arrow, Great Soul Arrow, Yearn. In the end [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) (53, 2 slots).
- **In a fight:** arrows for single enemies, a spear for two in a line, Yearn for a crowd.
- **Bosses:** soulmass before the fog, spears after each big attack, then arrows. Keep one Amber or Twilight Herb for the second half.
- **Weak to magic:** :spoiler[the Demon of Song, the Guardian Dragon and Elana].
- **Lightning Mace first:** :spoiler[the blue Smelter Demon in the Iron Passage] takes about a quarter of your spell damage, so fight it by hand, with both helpers. Use the Mace on :spoiler[the Throne Watcher] too, and spells on her partner.
- **Resist magic a little:** :spoiler[the Burnt Ivory King]. Spells are fine for his knights; use the Mace on him when it is safe. The :spoiler[Looking Glass Knight]'s shield throws spells back, so cast from his side or back. Of the :spoiler[three explorers], Varg resists every element, so shoot the other two first.
- **No weakness:** :spoiler[the Fume Knight, Sir Alonne, Vendrick and the Ancient Dragon]. These are long fights for limited casts. Finish with the Mace.
- **Later playthroughs:** bosses have up to twice the health, but you have the same number of casts. Take more slots of the same spear, not more kinds of spell. In the :spoiler[Company of Champions] you deal less and can't call anyone. Skip it with this build.
::::

::::bracket{#sorcerer-b-01-20 stage=early levels="1–20"}
- **Attributes:** Attunement **13** for the second slot, Strength **5**, Dexterity **9**, Vigor **9**. In that order.
- **Spells:** Soul Arrow 30 and Great Soul Arrow 15: **45 casts** a rest. You already have the Intelligence for both.
- **Gear check:** the burning Longsword, Sorcerer's Staff at +1 or better, [Life Ring](db:rings/ring-life-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring).
::::

::::bracket{#sorcerer-b-21-30 stage=early levels="21–30"}
- **Attributes:** Intelligence **18**, Attunement **16** for the third slot, Vigor **12**.
- **Spells:** add Great Heavy Soul Arrow, 10 casts: **55 casts** a rest.
- **Gear check:** staff at +3, [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), a flask with every shard so far.
::::

::::bracket{#sorcerer-b-31-48 stage=early levels="31–48"}
- **Attributes:** Vigor **17**, Intelligence **30**, Strength **6** for the Mace.
- **Spells:** [Yearn](db:spells/spell-yearn) at 19 Intelligence. The [Southern Ritual Band](db:rings/ring-southern-ritual-band) gives it a slot of its own.
- **Gear check:** staff at +6. McDuff sells the **Large Titanite Shards** for 2,500 each.
::::

::::bracket{#sorcerer-b-49-61 stage=mid levels="49–61"}
- **Attributes:** Vigor **20** first, then Intelligence **40**. You get there about when the windmill burns.
- **Spells:** [Soul Spear](db:spells/spell-soul-spear).
- **Gear check:** burning Longsword at +3, Pyromancy Flame with Fireball, staff at +6.
::::

::::bracket{#sorcerer-b-62-80 stage=mid levels="62–80"}
- **Attributes:** Attunement **25** for a fifth slot and 92 Agility, Endurance **10**, Intelligence **46**.
- **Gear check:** a lightning Mace at +6, Lion Mage set, Southern Ritual Band. The Staff of Wisdom is in your bag, but you can't use it yet.
::::

::::bracket{#sorcerer-b-81-95 stage=late levels="81–95"}
- **Attributes:** Intelligence **50** first, at level 84. Then Attunement **30** for a sixth slot, and Vigor **26**.
- **Gear check:** Staff of Wisdom at +3, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
::::

::::bracket{#sorcerer-b-96-120 stage=late levels="96–120"}
- **Attributes:** Vigor **36**, Attunement **40** for a seventh slot and 96 Agility, Endurance **15**.
- **The stat reset:** at level 120, change back to exactly this: Vigor **36**, Endurance **15**, Vitality 5, Attunement **40**, Strength **6**, Dexterity **9**, Adaptability 8, Intelligence **50**, Faith 4. A level more or less comes from Vigor.
- **Gear check:** two copies of Soul Spear, [Third Dragon Ring](db:rings/ring-third-dragon-ring), Staff of Wisdom at +4 or better.
::::

::::bracket{#sorcerer-b-121-135 stage=late levels="121–135"}
- **Attributes:** Vigor **50**, Adaptability **9**.
- **Gear check:** Staff of Wisdom at +5, the lightning Mace at +6 or better before the Iron Passage.
::::

::::bracket{#sorcerer-b-136-150 stage=late levels="136–150"}
- **Attributes:** Attunement **50** for an eighth slot and 99 Agility, Endurance **20**.
- **Gear check:** lightning Mace at +10 from the shared upgrade step, every slot filled.
::::

::::bracket{#sorcerer-b-151-160 stage=late levels="151–160"}
- **Attributes:** Intelligence **53** first, then Vitality **12**.
- **Gear check:** [Crystal Soul Spear](db:spells/spell-crystal-soul-spear), [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2), [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2).
::::

::::bracket{#sorcerer-b-161-170 stage=late levels="161–170"}
- **Attributes:** Adaptability **17** for 105 Agility, Endurance **22**. After that, nothing is missing.
- **Gear check:** the same gear. Keep the Mace repaired: long fights end with it.
::::

::::loot{#sorcerer-loot-1 from=00-setup to=05-heide}
- **Look for:** Titanite Shards for the **staff** (it counts as your main weapon), and Amber Herbs. Several herbs lie in the first cave and the Forest.
- **Equip if found:** the [burning Longsword](step:03-forest-1-sword). That step is optional for others; do it. Then the two rings below the ballistas.
- **Swap when:** you reach 5 Strength and 9 Dexterity. The sword replaces the Dagger for good.
::::

::::loot{#sorcerer-loot-2 from=06-wharf to=09-pursuer}
- **Look for:** the Pyromancy Flame and Fireball at the Wharf, and souls for Carhillion.
- **Equip if found:** [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring).
- **Swap when:** you have 16 Attunement. Great Heavy Soul Arrow takes the third slot; the other two arrows stay.
::::

::::loot{#sorcerer-loot-3 from=10-bastille-1 to=13-sinners-rise}
- **Look for:** Large Titanite Shards. Keep every **Twinkling Titanite** from here on: the Staff of Wisdom eats 15.
- **Equip if found:** [Southern Ritual Band](db:rings/ring-southern-ritual-band). [Northern Ritual Band](db:rings/ring-northern-ritual-band) costs health you don't have, so leave it off.
- **Swap when:** you own the Southern band. It replaces the [Ring of Binding](db:rings/ring-ring-of-binding) or the Blue Seal.
::::

::::loot{#sorcerer-loot-4 from=14-copse-1 to=18-earthen-peak}
- **Look for:** [Soul Spear](db:spells/spell-soul-spear) under the broken roof, and a second Great Heavy Soul Arrow in a chest near the Upper Earthen Peak bonfire. Two copies are 20 casts.
- **Equip if found:** nothing beats the staff you have.
- **Swap when:** you reach 40 Intelligence. The spear takes the slot of plain Soul Arrow in boss fights only.
::::

::::loot{#sorcerer-loot-5 from=19-iron-keep-1 to=25-pharros}
- **Look for:** the Boltstone from the small crystal lizard under the Shaded Ruins. It is for your Mace.
- **Equip if found:** [Life Ring+1](db:rings/ring-life-ring-plus-1), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), Lion Mage set, [Homing Soulmass](db:spells/spell-homing-soulmass).
- **Swap when:** a + version turns up. It simply replaces the plain ring. Magerold sells one more Great Heavy Soul Arrow.
::::

::::loot{#sorcerer-loot-6 from=26-tseldora-1 to=31-exiles}
- **Look for:** the **Staff of Wisdom** in the well, and every Twinkling Titanite.
- **Equip if found:** [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Second Dragon Ring](db:rings/ring-second-dragon-ring), [Great Fireball](db:spells/spell-great-fireball), [Soul Vortex](db:spells/spell-soul-vortex).
- **Swap when:** your own Intelligence is 50, and not before: a staff below its requirement casts badly. By our estimate the Staff of Wisdom without upgrades then beats the first staff at +10.
::::

::::loot{#sorcerer-loot-7 from=32-castle-1 to=42-borrowed-stats}
- **Look for:** a second Soul Spear at Agdayne, a Faintstone, Twilight Herbs.
- **Equip if found:** [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass), [Soul Bolt](db:spells/spell-soul-bolt), [Third Dragon Ring](db:rings/ring-third-dragon-ring), Hexer's Hood.
- **Swap when:** the Shrine of Winter is open. From then on Carhillion sells his arrows without limit, so fill spare slots with more copies.
::::

::::loot{#sorcerer-loot-8 from=43-shulva-1 to=59-before-ng}
- **Look for:** Twinkling Titanite for the last staff levels.
- **Equip if found:** [Sorcery Clutch Ring](db:rings/ring-sorcery-clutch-ring) from Brume Tower for more magic damage. You take more physical damage with it.
- **Swap when:** a boss hits you too hard. Take the Clutch ring off first and wear [Life Ring+3](db:rings/ring-life-ring-plus-3). [Focus Souls](db:spells/spell-focus-souls) (60) and [Soul Geyser](db:spells/spell-soul-geyser) (64) ask for more Intelligence than this plan has.
::::

::::loot{#sorcerer-loot-9 from=60-r2-start to=72-r2-throne}
- **Look for:** the two rings and the one soul this build waited for.
- **Equip if found:** [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2) (:spoiler[Skeleton Lords]), [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) (:spoiler[Najka]), then [Crystal Soul Spear](db:spells/spell-crystal-soul-spear).
- **Swap when:** you own Crystal Soul Spear. It takes two slots, so keep one or two plain spears beside it. The gain over Soul Spear is about a quarter, not double.
::::

::::loot{#sorcerer-loot-10 from=73-r3-coast to=85-dragon-scales}
- **Look for:** nothing new for this build. Spend souls on levels.
- **Equip if found:** nothing. The Moonlight Greatsword needs 18 Dexterity and 18 Strength (9 in both hands), and its magic fails on the same bosses as your spells.
- **Swap when:** you farm. Wear the [Covetous Gold Serpent Ring+2](db:rings/ring-covetous-gold-serpent-ring-plus-2) instead of the Clutch ring.
::::

:::step{#sorcerer-wharf-spells kind=prep priority=recommended est=4m after=06-wharf-carhillion before=06-wharf-boss grants="Your strongest arrow before the ship" ifSkipped="You buy it in Majula two phases later"}
### Buy your first strong spell at the Wharf
You just met Carhillion, so spend with him now. Bring about **6,500 souls**.

1. Buy [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) for **4,500**. It needs **16** Intelligence.
2. Buy the [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring) for **2,000**. You cast faster with it.
3. Rest at the bonfire and set the spell under **Attune Magic**. With 13 Attunement you have two slots: use Great Heavy and Great Soul Arrow for the ship, and leave Soul Arrow out.
4. Next, when you can pay: [Yearn](db:spells/spell-yearn) for **3,000** (19 Intelligence). The rest of his stock is only for the checklist.

Done when: **Great Heavy Soul Arrow** is set, or you've decided to buy it in Majula.
:::

:::step{#sorcerer-band kind=collect priority=optional est=3m after=13-sinners-rise-vessel before=14-copse-1 grants="20% more casts from one ring, at the price of some health" ifSkipped="You get the same ring later, in the phase where you change your stats"}
### Show Carhillion your 30 Intelligence
1. Raise Intelligence to **30** with the souls from Sinners' Rise.
2. In Majula, talk to **Carhillion** until he repeats himself. He gives you the [Northern Ritual Band+1](db:rings/ring-northern-ritual-band-plus-1).
3. It lowers your maximum health. Wear it to clear an area full of single enemies. Take it off for bosses.

Done when: you have the ring, or you're still below 30 and leave it for later.
:::

:::step{#sorcerer-soul-spear kind=prep priority=recommended est=5m after=17-harvest-valley-rest before=18-earthen-peak grants="Your boss spell for the rest of the game" ifSkipped="You go on with arrows until you reach the Intelligence"}
### Level up for Soul Spear
You have carried [Soul Spear](db:spells/spell-soul-spear) since the Copse.

1. In Majula, make sure Vigor is **20**.
2. Put everything else into Intelligence until it is **40**. That is level **61**. If you're short, take the windmill first and come back.
3. At a bonfire, set Soul Spear. It has **2 casts** until your Attunement reaches 32.
4. For the last fight in the windmill, set [Fireball](db:spells/spell-fireball) as well. Magic is weak there.

Done when: Soul Spear is set, or you know how many levels are missing.
:::

:::step{#sorcerer-lightning-mace kind=prep priority=recommended est=10m after=24-rosabeth-herald before=25-pharros grants="A blunt lightning weapon for everything that resists magic" ifSkipped="You fight those bosses with the burning Longsword, which is weak against several of them"}
### Make a lightning Mace
Two hands and **6 Strength** are enough for it.

1. Buy a **Mace** from Lenigrast in Majula for **1,200 souls**.
2. Upgrade it to **+3** with six Titanite Shards. Chloanne sells them without limit since the Old Iron King fell.
3. Warp to **McDuff's Workshop**. Buy Large Titanite Shards at 2,500 each and go to **+6** when you can. That takes six.
4. Give McDuff the **Boltstone** from the crystal lizard under the Shaded Ruins, plus **2,000 souls**. The lizard got away? **Targray** in the Blue Cathedral sells the stone for **7,000** once you join him. All he asks is the **Token of Fidelity** from [Huntsman's Copse](step:14-copse-1-token). Joining now costs you nothing: your ranks elsewhere are kept.

McDuff's work here also counts towards the 14,000 souls he wants from you.

Done when: the Mace is infused with lightning and at least **+3**.
:::

:::step{#sorcerer-wisdom kind=prep priority=recommended est=6m after=28-grave-of-saints-trade before=29-gutter grants="The strongest staff for sorceries" ifSkipped="You keep the Sorcerer's Staff and do clearly less damage"}
### Switch to the Staff of Wisdom
1. Raise Intelligence to **50**. That is level **84**, so a few levels may be missing. Then come back to this step after the next boss.
2. Put the **Staff of Wisdom** in your left hand.
3. Let **Lenigrast** upgrade it with **Twinkling Titanite**: one for +1, two for +2, three for +3. Six in all.
4. Keep all later Twinkling for it. +4 takes four more, +5 another five.

Done when: you cast with the **Staff of Wisdom**, or you've noted the levels you still need.
:::

:::step{#sorcerer-second-spear kind=prep priority=recommended est=5m after=35-crypt-return before=36-captive grants="Twice as many spears in every boss fight" ifSkipped="You run out of spears early in each long fight"}
### Buy a second Soul Spear
1. **Agdayne** in the Undead Crypt sells one more [Soul Spear](db:spells/spell-soul-spear) for **12,000 souls**. Put out any torch before you go near him.
2. At a bonfire, set both copies in two slots.

Done when: both copies are set.
:::

:::step{#sorcerer-infuse kind=prep priority=optional est=6m after=sorcerer-second-spear before=36-captive grants="About 6% more spell damage by our estimate, and progress on McDuff's 14,000 souls" ifSkipped="Your staff stays as it is, which is fine"}
### Optional: Infuse your staff with magic
1. Buy a **Faintstone** from **Chloanne** in Majula for **7,000 souls**. She sells them now that the Crypt's boss is dead. No hurry? A corpse in the Dragon Shrine, near the Shrine Entrance bonfire, has one for free.
2. Go to **McDuff's Workshop** and infuse the Staff of Wisdom with magic for **2,000 souls**. It keeps its level.
3. The gain is small. If the souls are short, levels and the second spear come first.

Done when: the staff is infused, or you've decided to wait.
:::

:::step{#sorcerer-crystal-early kind=grind priority=optional est=45m after=42-borrowed-stats-shop before=43-shulva-1 grants="Crystal Soul Spear for the three DLCs, about a quarter stronger than Soul Spear" ifSkipped="You get the same soul for free in the second playthrough"}
### Optional: Get Crystal Soul Spear early
**Most players should skip this.** It costs a Bonfire Ascetic and makes the lower part of Tseldora harder **for good**, in this playthrough and all later ones.

1. Only go if you have **53** Intelligence, 10,000 souls and one **Bonfire Ascetic** more than the two this guide needs later. Navlaan sells more for 7,500.
2. First pick up everything still lying around below the chapel.
3. Burn the Ascetic at **Lower Brightstone Cove**. Enemies and the spider come back as strong as in a second playthrough.
4. Beat :spoiler[Freja] again. She has **6,752** health instead of 4,220 and takes half from magic. Fight her [the same way](step:27-tseldora-2-freja), with the Mace or fire and an ally.
5. Give the **Old Paledrake Soul** to **Straid** with **10,000 souls** for [Crystal Soul Spear](db:spells/spell-crystal-soul-spear). It takes **two slots**.

Done when: you own the spell, or you've decided to wait for the second playthrough.
:::

:::step{#sorcerer-crystal kind=prep priority=recommended est=3m after=66-r2-woods-trades before=67-r2-gutter grants="The heaviest spear of all" ifSkipped="You go on with Soul Spear, which stays good to the end"}
### Set Crystal Soul Spear
1. Raise your Intelligence to **53**. That is level **153** in this plan.
2. At a bonfire, set [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) in two slots, beside at least one [Soul Spear](db:spells/spell-soul-spear).
3. Put on the [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) from the scorpion. It more than pays for the two slots.

Done when: the spear is set.
:::
