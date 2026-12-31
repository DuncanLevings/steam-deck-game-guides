---
id: sorcerer
title: "Sorcerer"
summary: "Kills from far away. Fragile and short of casts for the first third, then very strong once Soul Spear and the Staff of Wisdom come together. Planned from the numbers, not yet played."
sources:
  - { title: "TrueArchery: How to build a Sorcerer (unmodded Scholar, 2017, updated 2019). Base of the plan; the brackets are ours and not play-tested", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=926954970" }
online: "Level 61 with Soul Spear, full strength at level 71 with 50 Intelligence and the Staff of Wisdom"
stages:
  - { id: early, title: "Soul arrows",     from: "level 11" }
  - { id: mid,   title: "Soul Spear",      from: "level 56" }
  - { id: late,  title: "Staff of Wisdom", from: "level 72" }
goals:
  - id: sorcerer-arrows
    kind: item
    target: "[Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) set (16 Intelligence)"
    by: "08-town-1"
    unlocks: "The strongest plain bolt, 10 more casts per rest"
    steps: [sorcerer-wharf-spells]
  - id: sorcerer-plain-mace
    kind: item
    target: "A plain Mace at +3"
    by: "17-skeleton-lords"
    unlocks: "A weapon for the first bosses that shrug off magic"
    steps: [sorcerer-mace]
  - id: sorcerer-int-40
    kind: other
    target: "Vigor 20 and Intelligence 40"
    by: "20-earthen-peak-2"
    unlocks: "[Soul Spear](db:spells/spell-soul-spear), which you pick up in Huntsman's Copse"
    steps: [sorcerer-soul-spear]
  - id: sorcerer-int-50
    kind: other
    target: "Intelligence 50"
    by: "23-town-2"
    unlocks: "The Staff of Wisdom, which you have carried since the Bastille"
    steps: [sorcerer-wisdom]
  - id: sorcerer-lightning
    kind: item
    target: "A lightning Mace at +6"
    by: "28-tseldora-1"
    unlocks: "An answer to most late bosses that shrug off magic"
    steps: [sorcerer-lightning-mace]
  - id: sorcerer-int-53
    kind: other
    target: "Intelligence 53"
    by: "35-castle-1"
    unlocks: "[Crystal Soul Spear](db:spells/spell-crystal-soul-spear)"
    steps: [sorcerer-crystal]
gear:
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff (10 Intelligence), +3 and then +6 in the Bastille", via: "You start with it", fallback: "A second one lies in the [Forest](step:03-forest-1-pate), behind a false wall" }
      - { stage: mid, item: "Sorcerer's Staff at +6", via: "step:10-bastille-1-mcduff", fallback: "The same staff at +3" }
      - { stage: late, item: "Staff of Wisdom (50 Intelligence), +2 at first and +5 in the end", via: "step:11-bastille-2-trades", fallback: "Sorcerer's Staff at +6, or the Witchtree Branch (16 Intelligence) from the [forgotten door](step:34-exiles-pit)" }
  - slot: Melee weapon
    tiers:
      - { stage: early, item: "The burning Longsword, held in both hands (5 Strength, 9 Dexterity)", via: "step:03-forest-1-sword", fallback: "Mace from Lenigrast, 1,200 souls, in both hands (6 Strength, 5 Dexterity)" }
      - { stage: mid, item: "Burning Longsword and a plain Mace at +3", via: "step:sorcerer-mace", fallback: "Either one alone" }
      - { stage: late, item: "Lightning Mace at +6, then +10", via: "step:sorcerer-lightning-mace", fallback: "The plain Mace with Gold Pine Resin" }
  - slot: Second tool
    tiers:
      - { stage: early, item: "Pyromancy Flame with [Fireball](db:spells/spell-fireball). It has no stat requirement", via: "step:01-betwixt-cave-2", fallback: "The burning Longsword" }
      - { stage: late, item: "Pyromancy Flame with [Great Fireball](db:spells/spell-great-fireball), strengthened with Fire Seeds", via: "step:29-tseldora-2-fireball", fallback: "[Fire Orb](db:spells/spell-fire-orb) from Rosabeth" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The robes you start in", via: "You wear them", fallback: "Any light clothes that keep you under 70% load" }
      - { stage: mid, item: "The Black set that comes with the staff. It weighs about the same as your robes (6.5), and its hood quickens casting a little", via: "step:11-bastille-2-trades", fallback: "Your first robes" }
      - { stage: late, item: "The same, with the Hexer's Hood, which gives 10% more casts", via: "step:47-borrowed-stats-felkin", fallback: "The hood you have" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), then [Southern Ritual Band](db:rings/ring-southern-ritual-band)", via: "step:05-forest-2-dragon-ring", fallback: "[Blue Seal](db:rings/ring-blue-seal) or [Ring of Binding](db:rings/ring-ring-of-binding) in any empty place" }
      - { stage: mid, item: "[Southern Ritual Band](db:rings/ring-southern-ritual-band), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), First Dragon Ring, [Life Ring](db:rings/ring-life-ring)", via: "step:12-belfry-luna-band", fallback: "Blue Seal in any empty place" }
      - { stage: late, item: "[Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Third Dragon Ring](db:rings/ring-third-dragon-ring), and [Life Ring+1](db:rings/ring-life-ring-plus-1). From the second playthrough the +2 versions of the first two", via: "step:45-memories-helm", fallback: "[Second Dragon Ring](db:rings/ring-second-dragon-ring)" }
---

::::play{#sorcerer-play}
- **The idea:** hurt it before it reaches you. There is no magic bar: each spell has its own number of casts, and a bonfire refills them. When they run out, you need a weapon.
- **Start:** choose the class **Sorcerer** and the gift **Estus Flask Shard**. You begin with a staff, a dagger and [Soul Arrow](db:spells/spell-soul-arrow).
- **Hotbar:** staff in the left hand, sword or mace in the right. The Pyromancy Flame goes in the second left-hand place.
- **In a fight:** cast after an attack, never during one. Then make distance again.
- **Both hands:** your Strength is too low to swing with one. **Tap Y** to hold the weapon in both hands, and tap it again when you want the staff back.
- **Positioning and defence:** you can't block, so distance is your shield. Keep a clear path behind you.
- **Load:** 5 Vitality carries 46. Keep everything you wear under **32**, weapons in all places included.
::::

::::play{#sorcerer-play-early stage=early}
- **Hotbar:** [Soul Arrow](db:spells/spell-soul-arrow) (30 casts), [Great Soul Arrow](db:spells/spell-great-soul-arrow) (15) at 13 Attunement, and [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) (10) at 16.
- **In a fight:** pull one enemy at a time with a Soul Arrow. A second one as it runs, then the sword if it still stands. Save the stronger arrows for archers, armoured enemies and bosses.
- **When the casts are gone:** eat an **Amber Herb** in a boss fight. Anywhere else, walk back and rest. Enemies you kill 12 to 15 times stay away, so slow clearing pays off.
- **Bosses:** be human and call help where the step names it. An ally buys the seconds you need to cast. But [Pate](step:05-forest-2-boss) and [Lucatiel](step:07-wharf-boss) must live, so shoot early and draw the boss back to you if they get into trouble.
- **Weak to magic:** only :spoiler[the Belfry Gargoyles].
- **Weak to your fire sword:** :spoiler[the Dragonrider and the Flexile Sentry]. Alone at the :spoiler[Old Dragonslayer], cast after he leaps and his spear sticks in the floor.
- **Watch out for:** you start with 5 Vigor. One or two hits kill you until about level 60. That is the build, not you.
::::

::::play{#sorcerer-play-mid stage=mid}
- **Hotbar:** [Soul Spear](db:spells/spell-soul-spear) (2 casts), [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow), [Great Soul Arrow](db:spells/spell-great-soul-arrow), and [Yearn](db:spells/spell-yearn) or Soul Arrow for the road.
- **In a fight:** cast **Yearn** away from you. Enemies crowd round the light, and you shoot into the crowd. The spear passes through everyone in a line.
- **Bosses:** open with both spears, then the heavy arrows after each attack.
- **These take only half from magic:** :spoiler[the Skeleton Lords and Mytha]. Hold the **plain** Mace in both hands for them. Set [Fireball](db:spells/spell-fireball) too, for the moments you can't get close. :spoiler[Jester Thomas] helps with the second.
- **Good targets:** :spoiler[the Executioner's Chariot, the Covetous Demon, the Smelter Demon and the Old Iron King] take normal damage. Never use fire on the last two.
- **Watch out for:** Soul Spear is not a spell for the road. Two casts are gone in one room.
::::

::::play{#sorcerer-play-late stage=late}
- **Hotbar:** Soul Spear, Great Heavy Soul Arrow, Great Soul Arrow, Yearn and [Homing Soulmass](db:spells/spell-homing-soulmass) (24 Intelligence). From the castle on [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) (53, 2 slots) and [Soul Greatsword](db:spells/spell-soul-greatsword) (27, **6** casts). Later [Soul Bolt](db:spells/spell-soul-bolt) (45) and [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass) (32).
- **In a fight:** arrows for single enemies, a spear for two in a line, Yearn for a crowd. **Soul Greatsword** is a wide cut right in front of you: use it when something has reached you and just missed.
- **Bosses:** soulmass before the fog, spears after each big attack, then Soul Greatsword and arrows. Keep one Amber or Twilight Herb for the second half.
- **Weak to magic:** :spoiler[the Throne Defender and the Demon of Song].
- **Lightning Mace first:** :spoiler[the blue Smelter Demon in the Iron Passage] takes about a quarter of your spell damage, so fight it by hand, with both helpers. :spoiler[The chapel's casters in Tseldora and the Throne Watcher] take half from magic and are weak to lightning. Keep your spells for the Watcher's partner.
- **Half from magic, no lightning weakness:** :spoiler[Najka and Freja]. Use the plain Mace on the first, and :spoiler[Tark] helps there. The second shrugs off lightning too, so throw [Great Fireball](db:spells/spell-great-fireball) and [Fire Orb](db:spells/spell-fire-orb) at her. Let an ally hold one head while you hit the other.
- **Resist magic partly:** :spoiler[the Giant Lord, the Burnt Ivory King, Varg and the Darklurker]. So do the Mace's elements, so cast as usual and finish by hand.
- **Shield that throws spells back:** :spoiler[the Mirror Knight]. Cast from his side or back, and leave the lightning Mace alone: he shrugs it off.
- **No weakness:** :spoiler[Velstadt, the Fume Knight, Sir Alonne, Vendrick, the Guardian Dragon and the Ancient Dragon]. These are long fights for limited casts.
- **Later playthroughs:** bosses have more health, but your casts grow little. Take more slots of the same spear, not more kinds of spell. In the :spoiler[Company of Champions] you deal less and can't call anyone. Skip it with this build.
::::

::::bracket{#sorcerer-b-11-26 stage=early levels="11–26"}
- **Attributes:** Attunement **13** for the second slot, Strength **5**, Dexterity **9**, Vigor **9**. Then Intelligence **18**, Vigor **11**.
- **Spells:** Soul Arrow 30 and Great Soul Arrow 15: **45 casts** a rest. You already have the Intelligence for both.
- **Gear check:** the burning Longsword, Sorcerer's Staff at +3, [First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring).
::::

::::bracket{#sorcerer-b-27-40 stage=early levels="27–40"}
- **Attributes:** Attunement **16** for the third slot, Vigor **16**, Intelligence **24**.
- **Spells:** add Great Heavy Soul Arrow, 10 casts: **55 casts** a rest.
- **Gear check:** staff at +5 with the two Large Titanite Shards from the Forest and the one from the Wharf, [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring), a flask with every shard so far. No lizard at the Wharf? Then it is +4.
::::

::::bracket{#sorcerer-b-41-55 stage=early levels="41–55"}
- **Attributes:** Strength **6** for the Mace, Vigor **20**, Intelligence **34**.
- **Spells:** [Yearn](db:spells/spell-yearn) (19 Intelligence). The [Southern Ritual Band](db:rings/ring-southern-ritual-band) gives it a slot of its own.
- **Gear check:** staff at **+6**. All your Large Titanite Shards go into it until then.
::::

::::bracket{#sorcerer-b-56-71 stage=mid levels="56–71"}
- **Attributes:** Intelligence and nothing else: **40** at level 61, **50** at level 71.
- **Spells:** [Soul Spear](db:spells/spell-soul-spear) at 40.
- **Gear check:** a plain Mace at +3, Pyromancy Flame with Fireball. The Staff of Wisdom is in your bag, but it needs all 50.
::::

::::bracket{#sorcerer-b-72-87 stage=late levels="72–87"}
- **Attributes:** Attunement **25** for a fifth slot, Endurance **10**, Vigor **23**.
- **Spells:** fill the new slot with Homing Soulmass, or a second Great Heavy Soul Arrow.
- **Gear check:** Staff of Wisdom at +3, a lightning Mace at +6, [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1).
::::

::::bracket{#sorcerer-b-88-107 stage=late levels="88–107"}
- **Attributes:** Attunement **30** for a sixth slot. Intelligence **53**, at level 95. Then Vigor **35**.
- **Spells:** Crystal Soul Spear, one Soul Spear, Soul Greatsword, and your arrows.
- **Gear check:** Staff of Wisdom at +4 or better, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
::::

::::bracket{#sorcerer-b-108-121 stage=late levels="108–121"}
- **Attributes:** Attunement **40** for a seventh slot, Endurance **14**.
- **Gear check:** two copies of Soul Spear, [Third Dragon Ring](db:rings/ring-third-dragon-ring), Staff of Wisdom at +5.
::::

::::bracket{#sorcerer-b-122-145 stage=late levels="122–145"}
- **Attributes:** Vigor **50**, Endurance **18**, Adaptability **13**.
- **Gear check:** the lightning Mace as high as your stones allow before the Iron Passage. Sorcery Clutch Ring from the second DLC.
::::

::::bracket{#sorcerer-b-146-157 stage=late levels="146–157"}
- **Attributes:** Attunement **50** for an eighth slot, Endurance **20**.
- **Gear check:** lightning Mace at +10 from the shared upgrade step, every slot filled.
::::

::::bracket{#sorcerer-b-158-172 stage=late levels="158–172"}
- **Attributes:** Vitality **14**, Adaptability **19**.
- **Gear check:** [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2), and heavier clothes now that you can carry them.
::::

::::bracket{#sorcerer-b-173-188 stage=late levels="173–188"}
- **Attributes:** Intelligence **60** for [Focus Souls](db:spells/spell-focus-souls), Endurance **24**, Adaptability **24** for quicker drinking.
- **Gear check:** [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2).
::::

::::bracket{#sorcerer-b-189-205 stage=late levels="189–205"}
- **Attributes:** Attunement **58** for a few more casts of most spells, Vitality **23**. After that, nothing is missing.
- **Gear check:** the same gear. Keep the Mace repaired: long fights end with it.
::::

::::loot{#sorcerer-loot-1 from=00-setup to=06-heide}
- **Look for:** Titanite Shards for the **staff** (it counts as your main weapon), Amber Herbs, and the **Pyromancy Flame** in the second cave.
- **Equip if found:** the [burning Longsword](step:03-forest-1-sword). That step is optional for others; do it. Then the [First Dragon Ring](step:05-forest-2-dragon-ring).
- **Swap when:** you reach 5 Strength and 9 Dexterity. The sword replaces the Dagger for good.
::::

::::loot{#sorcerer-loot-2 from=07-wharf to=09-pursuer}
- **Look for:** [Fireball](db:spells/spell-fireball) at the Wharf, and souls for Carhillion.
- **Equip if found:** [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring).
- **Swap when:** you have 16 Attunement. Great Heavy Soul Arrow takes the third slot; the other two arrows stay.
::::

::::loot{#sorcerer-loot-3 from=10-bastille-1 to=13-sinners-rise}
- **Look for:** Large Titanite Shards. Keep every **Twinkling Titanite** from here on: the Staff of Wisdom eats 15.
- **Equip if found:** [Southern Ritual Band](db:rings/ring-southern-ritual-band). [Northern Ritual Band](db:rings/ring-northern-ritual-band) costs health you don't have, so leave it off.
- **Swap when:** you own the Southern band. It replaces the [Ring of Binding](db:rings/ring-ring-of-binding) or the Blue Seal.
- **Keep:** the **Staff of Wisdom** from Straid's gift. You can't use it yet.
::::

::::loot{#sorcerer-loot-4 from=14-cathedral to=20-earthen-peak-2}
- **Look for:** [Soul Spear](step:15-copse-1-soul-spear), a free **Mace** in the [necromancers' caves](step:15-copse-1-caves), and a second Great Heavy Soul Arrow in a chest near the Upper Earthen Peak bonfire. Two copies are 20 casts.
- **Equip if found:** nothing beats the staff you have.
- **Swap when:** you reach 40 Intelligence. The spear takes the slot of plain Soul Arrow in boss fights only.
::::

::::loot{#sorcerer-loot-5 from=21-iron-keep-1 to=27-pharros}
- **Look for:** the **Boltstone** from the small crystal lizard in the [Shaded Ruins](step:25-shaded-ruins-house). It is for your Mace.
- **Equip if found:** [Life Ring+1](db:rings/ring-life-ring-plus-1), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Homing Soulmass](db:spells/spell-homing-soulmass), [Chloranthy Ring](db:rings/ring-chloranthy-ring).
- **Swap when:** your own Intelligence is 50, and not before: a staff below its requirement casts badly. Without upgrades the Staff of Wisdom already beats your first staff at +10 for sorceries.
::::

::::loot{#sorcerer-loot-6 from=28-tseldora-1 to=34-exiles}
- **Look for:** every Twinkling Titanite. Tseldora and the Gutter hold several.
- **Equip if found:** [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Second Dragon Ring](db:rings/ring-second-dragon-ring), [Great Fireball](db:spells/spell-great-fireball), [Soul Vortex](db:spells/spell-soul-vortex).
- **Swap when:** you own Crystal Soul Spear. It takes two slots, so keep one plain spear beside it. The gain over Soul Spear is about a quarter, not double.
- **Leave:** the Witchtree Branch behind the forgotten door. Yours is stronger for sorceries.
::::

::::loot{#sorcerer-loot-7 from=35-castle-1 to=47-borrowed-stats}
- **Look for:** [Soul Greatsword](step:35-castle-1-shard), a second Soul Spear at Agdayne, Twilight Herbs.
- **Equip if found:** [Soul Bolt](db:spells/spell-soul-bolt), [Homing Crystal Soulmass](db:spells/spell-homing-crystal-soulmass), [Third Dragon Ring](db:rings/ring-third-dragon-ring), Hexer's Hood.
- **Swap when:** the Shrine of Winter is open. From then on Carhillion sells Great Heavy Soul Arrow without limit, so fill spare slots with more copies.
::::

::::loot{#sorcerer-loot-8 from=48-shulva-1 to=67-before-ng}
- **Look for:** Twinkling Titanite for the last staff levels, then Chunks and a Slab for the Mace.
- **Equip if found:** [Sorcery Clutch Ring](db:rings/ring-sorcery-clutch-ring) from Brume Tower for more magic damage. You take more physical damage with it.
- **Swap when:** a boss hits you too hard. Take the Clutch ring off first and wear [Life Ring+3](db:rings/ring-life-ring-plus-3).
- **Keep:** [Focus Souls](db:spells/spell-focus-souls) (60) for the second playthrough. [Soul Geyser](db:spells/spell-soul-geyser) (64) asks for more than this plan has.
::::

::::loot{#sorcerer-loot-9 from=68-r2-start to=84-champion-seal}
- **Look for:** the two rings this build waited for.
- **Equip if found:** [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2) (:spoiler[Skeleton Lords]), [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) (:spoiler[Najka]).
- **Swap when:** a +2 ring drops. It simply replaces the older one. Fill the extra slot with another Soul Spear.
::::

::::loot{#sorcerer-loot-10 from=85-r3-road to=87-r3-king}
- **Look for:** nothing new for this build. Spend souls on levels.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you farm souls. Wear the [Covetous Silver Serpent Ring](db:rings/ring-covetous-silver-serpent-ring) instead of the Clutch ring.
::::

:::step{#sorcerer-wharf-spells kind=prep priority=recommended est=4m after=07-wharf-carhillion before=07-wharf-boss grants="Your strongest arrow before the ship" ifSkipped="You buy it in Majula one phase later"}
### Buy your first strong spell at the Wharf
You just met Carhillion, so spend with him now. Bring about **6,500 souls**.

1. Buy [Great Heavy Soul Arrow](db:spells/spell-great-heavy-soul-arrow) for **4,500**. It needs **16** Intelligence.
2. Buy the [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring) for **2,000**. You cast faster with it.
3. Rest at the bonfire and set the spell under **Attune Magic**. With 13 Attunement you have two slots: use Great Heavy and Great Soul Arrow for the ship, and leave Soul Arrow out.
4. Next, when you can pay: [Yearn](db:spells/spell-yearn) for **3,000** (19 Intelligence). The rest of his stock is only for the checklist.

What you buy here is gone from the later shopping list in Majula.

Done when: **Great Heavy Soul Arrow** is set, or you've decided to buy it in Majula.
:::

:::step{#sorcerer-band kind=collect priority=optional est=3m after=13-sinners-rise-vessel before=14-cathedral grants="20% more casts from one ring, at the price of some health" ifSkipped="You get the same ring later, in the phase where you change your stats"}
### Show Carhillion your 30 Intelligence
1. Raise Intelligence to **30** with the souls from Sinners' Rise. That is level **51** in this plan.
2. In Majula, talk to **Carhillion** until he repeats himself. He gives you the [Northern Ritual Band+1](db:rings/ring-northern-ritual-band-plus-1).
3. It lowers your maximum health. Wear it to clear an area full of single enemies. Take it off for bosses.

Done when: you have the ring, or you're still below 30 and leave it for later.
:::

:::step{#sorcerer-mace kind=prep priority=recommended est=6m after=15-copse-1-shard before=16-purgatory grants="A blunt weapon for the bosses that halve your magic" ifSkipped="You fight two bosses with Fireball and the burning Longsword"}
### Raise the Mace from the caves
You took a **Mace** from the necromancers' caves. Two hands and **6 Strength** are enough for it.

1. Warp to Majula and have **Lenigrast** take it to **+3**. That takes six Titanite Shards, and he sells them for 800 each.
2. No Mace? He sells one for **1,200**.
3. Put it in your second right-hand place. The burning Longsword stays in the first.
4. **Don't infuse it yet.** The stone for it comes later.

Done when: the Mace is at **+3** and in your second slot.
:::

:::step{#sorcerer-soul-spear kind=prep priority=recommended est=5m after=18-harvest-valley-rest before=19-earthen-peak-1 grants="Your boss spell for the rest of the game" ifSkipped="You go on with arrows until you reach the Intelligence"}
### Level up for Soul Spear
You have carried [Soul Spear](db:spells/spell-soul-spear) since the Copse.

1. Warp to Majula if you aren't there, and make sure Vigor is **20**.
2. Put everything else into Intelligence until it is **40**. That is level **61**. If you're short, take the windmill first and come back.
3. At a bonfire, set Soul Spear. It has **2 casts** until your Attunement reaches 32.
4. For the last fight in the windmill, set [Fireball](db:spells/spell-fireball) as well and bring the Mace. Magic is weak there.

Done when: Soul Spear is set, or you know how many levels are missing.
:::

:::step{#sorcerer-wisdom kind=prep priority=recommended est=6m after=22-iron-keep-2-primal before=23-town-2 grants="The strongest staff for sorceries, about a third stronger than your first one at +6" ifSkipped="You keep the Sorcerer's Staff and do clearly less damage"}
### Switch to the Staff of Wisdom
Straid gave you this staff after your boss soul trades. Now you can use it.

1. Raise Intelligence to **50**. That is level **71**. A few levels missing? Come back to this step when you have them.
2. Put the **Staff of Wisdom** in your left hand.
3. Let **Lenigrast** upgrade it with **Twinkling Titanite**: one for +1, two for +2, three for +3. You should have enough for +2 now, and for +3 after the Shaded Woods.
4. Keep all later Twinkling for it. +4 takes four more, +5 another five.
5. A magic stone does nothing for this staff, so don't infuse it.

Done when: you cast with the **Staff of Wisdom**, or you've noted the levels you still need.
:::

:::step{#sorcerer-lightning-mace kind=prep priority=recommended est=8m after=26-rosabeth-herald before=27-pharros grants="A blunt lightning weapon for what resists magic" ifSkipped="You fight those bosses with a plain Mace, which is weaker against several of them"}
### Turn the Mace to lightning
1. Warp to **McDuff's Workshop**. Take the Mace to **+6** with six Large Titanite Shards. Your staff no longer needs them, and you have found enough since the Copse. He sells more for 4,000 each.
2. Give him the **Boltstone** from the crystal lizard in the Shaded Ruins, plus **2,000 souls**.
3. The lizard got away? **Targray** in the Blue Cathedral sells the stone for **7,000** once you join him. He asks for a **Token of Fidelity**, and you hold two. Joining early costs nothing.

McDuff's work here also counts towards the 14,000 souls he wants from you.

Done when: the Mace is infused with lightning and at least **+3**.
:::

:::step{#sorcerer-crystal kind=prep priority=recommended est=4m after=34-exiles-old-souls before=35-castle-1 grants="The heaviest spear of all, for the whole second half of this playthrough" ifSkipped="You go on with Soul Spear, which stays good to the end"}
### Set Crystal Soul Spear
You just traded for it.

1. Raise your Intelligence to **53**. That is level **95** in this plan.
2. At a bonfire, set [Crystal Soul Spear](db:spells/spell-crystal-soul-spear) in **two slots**, beside [Soul Spear](db:spells/spell-soul-spear).
3. Wear the [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1). It pays for the two slots.

Done when: the spear is set, or you know how many levels are missing.
:::

:::step{#sorcerer-second-spear kind=prep priority=recommended est=3m after=38-crypt-1-agdayne before=38-crypt-1-ditch grants="Twice as many plain spears in every boss fight" ifSkipped="You run out of spears early in each long fight"}
### Buy a second Soul Spear
1. **Agdayne** sells one more [Soul Spear](db:spells/spell-soul-spear) for **12,000 souls**. Put out any torch before you go near him.
2. At the next bonfire, set both copies in two slots.

Done when: you own both copies.
:::

:::step{#sorcerer-reset kind=prep priority=required est=5m after=47-borrowed-stats-check before=47-borrowed-stats-first grants="Both sets of numbers for the stat reset"}
### Write down both sets of numbers
You have the Intelligence already. Only the Faith is missing. One Soul Vessel changes you, a second one changes you back.

**While you borrow:** Intelligence **50**, Faith **35**, Attunement **16**, Strength **6**, Dexterity **9**. Leave the rest at the Sorcerer's starting numbers. You keep your staff and most spells, but not Crystal Soul Spear. This needs level **87**. Put everything above it into Vigor.

**When you change back, at level 118:**

- Vigor **35**, Endurance **11**, Vitality **5**
- Attunement **40**, Strength **6**, Dexterity **9**
- Adaptability **8**, Intelligence **53**, Faith **4**

Below level 118, take one point off Vigor for each level. Above it, add one to Endurance.

Done when: you've noted both sets.
:::
