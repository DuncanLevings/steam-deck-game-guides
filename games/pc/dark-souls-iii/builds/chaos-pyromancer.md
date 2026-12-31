---
id: chaos-pyromancer
title: "Chaos pyromancer"
summary: "The flame is the weapon: throw fire at range, burn at arm's length. Strong from the second area on. Some bosses barely feel fire, so you carry a mace from the start and learn black flame in the dungeon. Only two late bosses shrug off both. Planned from the game's numbers, not yet played."
sources:
  - { title: "MercwithMouth82: Standard Pyromancer. Base of the plan; its stats add up to level 135, so the brackets are ours, and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Standard_Pyromancer_SL_120" }
  - { title: "Steam: best builds against the game (2025). Great Combustion beside Black Flame", url: "https://steamcommunity.com/app/374320/discussions/0/597391905481821844" }
  - { title: "Eluciddator: Windalf the Mage. Pestilent Mist in the expansions", url: "https://darksouls3.wiki.fextralife.com/Windalf+The+Mage" }
online: "Level 24 with Great Combustion. Complete at about level 54, when Black Flame covers the bosses that fire can't hurt"
stages:
  - { id: early, title: "First flames",        from: "level 8" }
  - { id: mid,   title: "Black flame",         from: "level 44" }
  - { id: late,  title: "Fire and dark",       from: "level 58" }
  - { id: again, title: "Later playthroughs",  from: "level 108" }
goals:
  - id: chaos-pyromancer-mace
    kind: item
    target: "A raw Mace at +6"
    by: "26-lake-2-boss"
    unlocks: "Real damage on the demons before you have dark spells"
    steps: [chaos-pyromancer-raw-mace, chaos-pyromancer-demon-king]
  - id: chaos-pyromancer-combustion
    kind: item
    target: "[Great Combustion](db:spells/spell-great-combustion) set"
    by: "09-greatwood"
    unlocks: "Your main attack for the first half of the game"
  - id: chaos-pyromancer-vestiges
    kind: other
    target: "Intelligence 20 and two free slots"
    by: "26-lake-2-trade"
    unlocks: "[Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges), the hardest hit you have until the expansions"
  - id: chaos-pyromancer-dark
    kind: item
    target: "[Black Flame](db:spells/spell-black-flame) and [Black Fire Orb](db:spells/spell-black-fire-orb)"
    by: "37-dancer"
    unlocks: "An answer to all but two of the bosses that resist fire"
    steps: [chaos-pyromancer-black-flame]
  - id: chaos-pyromancer-dark-mace-goal
    kind: item
    target: "The Mace with a Dark Gem"
    by: "37-dancer"
    unlocks: "Strong hits when your focus is gone"
    steps: [chaos-pyromancer-dark-mace]
gear:
  - slot: Catalyst
    tiers:
      - { stage: early, item: "Pyromancy Flame at +3. It has no requirements", via: "You start with it", fallback: "The same flame, not upgraded" }
      - { stage: mid, item: "Pyromancy Flame at +6", via: "step:28-irithyll-2-dungeon", fallback: "The flame at +3" }
      - { stage: late, item: "Pyromancy Flame at +10", via: "step:47-peak-2-shop", fallback: "The flame at +8" }
  - slot: Mace
    tiers:
      - { stage: early, item: "Mace with a Raw Gem, +3 and then +6 (12 Strength, 7 Dexterity)", via: "step:chaos-pyromancer-raw-mace", fallback: "A plain Mace, or your Hand Axe" }
      - { stage: mid, item: "The same Mace with a Dark Gem, at +7", via: "step:chaos-pyromancer-dark-mace", fallback: "Leave it raw. Then it takes resins" }
      - { stage: late, item: "Dark Mace at +10, raw again for two bosses of the far city", via: "step:chaos-pyromancer-raw-again", fallback: "Dark Mace at +10 for everything" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The clothes you start in (weight 9)", via: "You wear them", fallback: "Anything that keeps you under 70% load" }
      - { stage: mid, item: "The same. Leave the Crown of Dusk: it strengthens magic, not fire or dark, and magic hurts you more", via: "You wear them", fallback: "Any light pieces" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Great Swamp Ring](db:rings/ring-great-swamp-ring), [Fire Clutch Ring](db:rings/ring-fire-clutch-ring), [Saint's Ring](db:rings/ring-saints-ring), [Deep Ring](db:rings/ring-deep-ring)", via: "step:15-cathedral-2-deepring", fallback: "[Sage Ring](db:rings/ring-sage-ring) or [Life Ring](db:rings/ring-life-ring) in any empty place" }
      - { stage: mid, item: "[Witch's Ring](db:rings/ring-witchs-ring), [Great Swamp Ring](db:rings/ring-great-swamp-ring), [Fire Clutch Ring](db:rings/ring-fire-clutch-ring), [Deep Ring](db:rings/ring-deep-ring)", via: "step:25-lake-1-tomb", fallback: "[Sage Ring](db:rings/ring-sage-ring) in place of the Clutch ring" }
      - { stage: late, item: "[Witch's Ring](db:rings/ring-witchs-ring), [Great Swamp Ring](db:rings/ring-great-swamp-ring), [Sage Ring](db:rings/ring-sage-ring), and [Fire Clutch Ring](db:rings/ring-fire-clutch-ring) or [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) for the damage you use", via: "step:30-dungeon-1-chests", fallback: "[Prisoner's Chain](db:rings/ring-prisoners-chain) when you die too fast" }
      - { stage: again, item: "[Witch's Ring](db:rings/ring-witchs-ring), [Great Swamp Ring](db:rings/ring-great-swamp-ring), [Darkmoon Ring](db:rings/ring-darkmoon-ring), and the Clutch ring that fits", via: "step:64-farm-silver-offer", fallback: "[Deep Ring](db:rings/ring-deep-ring) for one extra slot" }
---

::::play{#chaos-pyromancer-play}
- **The idea:** big bursts right after an enemy misses. You fight closer than a sorcerer, so timing matters more than aim.
- **Start:** class **Pyromancer**, burial gift **Life Ring**. You begin with the flame, a Hand Axe, [Fireball](db:spells/spell-fireball) and the [Great Swamp Ring](db:rings/ring-great-swamp-ring).
- **Hotbar:** Mace in the right hand, flame in the left. **LB** casts, **D-pad up** changes the spell.
- **Fire or dark:** before each boss, open its [card](db:bosses) and look at **Resists**. Fire there means black flame, or the Mace before you have it.
- **Focus:** give about half the flask to Ashen Estus in areas, a third in fights where the Mace works.
- **Positioning and defence:** stand just outside a swing, let it miss, step in and cast. Keep the stamina for the roll after it.
- **Load:** 8 Vitality carries 48. Stay under **33**. You wear about 20.
::::

::::play{#chaos-pyromancer-play-early stage=early}
- **Hotbar:** [Great Combustion](db:spells/spell-great-combustion) (17 focus) up close, [Fireball](db:spells/spell-fireball) (10) from afar. [Fire Orb](db:spells/spell-fire-orb) (14) replaces Fireball after the woods.
- **In a fight:** Fire Orb as they come, Great Combustion when the first one has swung. The Mace finishes what still stands.
- **Bosses, by fire:** the :spoiler[Curse-rotted Greatwood] takes double damage: burn the sores. :spoiler[Iudex Gundyr, the Crystal Sage and the Deacons] take full damage, the :spoiler[Abyss Watchers] almost.
- **:spoiler[Vordt]:** a fifth less from fire. Stay behind him and mix in the Mace.
- **:spoiler[High Lord Wolnir]:** the Mace on his bracelets. Blunt hits lose least on him, fire over a quarter.
- **:spoiler[Fire demons and the Stray Demon]:** no fire at all. Raw Mace on one leg.
- **:spoiler[Old Demon King]:** he takes off 78% from fire, and black flame isn't yours yet. Raw Mace at +6, and [Black Serpent](db:spells/spell-black-serpent) from range: its fire is dark, and he has no defence against dark.
- **Watch out for:** Great Combustion reaches about as far as your arm. If you miss, roll away before you try again.
::::

::::play{#chaos-pyromancer-play-mid stage=mid}
- **Hotbar:** [Great Combustion](db:spells/spell-great-combustion), [Fire Orb](db:spells/spell-fire-orb), and [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) (35 focus, two slots) for openings. In the dungeon [Black Flame](db:spells/spell-black-flame) joins them.
- **In a fight:** Vestiges into a group, then orbs. Close in with Great Combustion.
- **Bosses:** :spoiler[Pontiff Sulyvahn] takes nearly full fire damage. Let the helper hold him and burn his copy as it forms. Fire does **nothing** to :spoiler[Yhorm]: the **Storm Ruler** by his throne does the work and asks for no stats.
- **Which burst?** Black Flame hits a fifth harder than Great Combustion and costs 25 focus against 17. Use fire unless the target resists it.
- **Watch out for:** the Clutch rings make physical hits hurt more. Take them off if two hits kill you.
::::

::::play{#chaos-pyromancer-play-late stage=late}
- **Hotbar:** [Great Combustion](db:spells/spell-great-combustion), [Black Flame](db:spells/spell-black-flame), [Fire Orb](db:spells/spell-fire-orb), [Black Fire Orb](db:spells/spell-black-fire-orb). [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) where two slots are free, [Seething Chaos](db:spells/spell-seething-chaos) for big targets that stand still.
- **In a fight:** fire by default. Look for the pause after a combo: one burst, then away.
- **Bosses, by fire:** :spoiler[Aldrich, Lorian and Lothric, Champion Gundyr, and the Gravetender with his great wolf]. The wolf and Aldrich are weak to it.
- **Bosses, by dark:** the :spoiler[Dancer] is weak to it. The :spoiler[King of the Storm] takes off 35% from fire and nothing from dark, and his rider is a little weak to dark. The :spoiler[Soul of Cinder] takes off 35% from fire, 15% from dark.
- **:spoiler[Both demons of the Dreg Heap]:** they take off 78% from fire. Black Flame and the dark Mace at their hind legs. The :spoiler[Demon Prince] is **immune** to fire and has no defence against dark.
- **Either one:** :spoiler[Oceiros, Sister Friede and Halflight]. The giant in :spoiler[Friede's] second part is weak to both: burn his back.
- **:spoiler[Dragonslayer Armour]:** fire only. Dark loses two thirds.
- **:spoiler[Darkeater Midir]:** fire loses 76%, dark 89%. Hit his head with the **raw** Mace. [Pestilent Mist](db:spells/spell-pestilent-mist) from Orbeck (30 Intelligence, any staff you can wield) eats a share of his health.
- **:spoiler[Slave Knight Gael]:** fire loses 42%, dark far more. Fire after his leaps, raw Mace when your focus is gone.
- **:spoiler[Ancient Wyvern]:** one falling attack, any weapon.
- **Watch out for:** the last two of the far city are your weakest fights. That is the plan, not you.
::::

::::play{#chaos-pyromancer-play-again stage=again}
- **Hotbar:** six slots and the [Darkmoon Ring](db:rings/ring-darkmoon-ring): [Great Combustion](db:spells/spell-great-combustion), [Black Flame](db:spells/spell-black-flame), [Fire Orb](db:spells/spell-fire-orb), [Black Fire Orb](db:spells/spell-black-fire-orb), [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) and [Great Chaos Fire Orb](db:spells/spell-great-chaos-fire-orb) or [Seething Chaos](db:spells/spell-seething-chaos).
- **In a fight:** the same, with two or three more bursts per flask.
- **Bosses:** the early ones have about three times the health. Fire for :spoiler[Gundyr, the Greatwood, the Sage, the Deacons, the Watchers, Pontiff, Aldrich, the princes and the Dragonslayer Armour]. Dark for :spoiler[Vordt, the Old Demon King, the Dancer, the storm king and the Soul of Cinder].
- **Special cases:** Mace on :spoiler[Wolnir's] bracelets, Storm Ruler for :spoiler[Yhorm]. Either element for :spoiler[Oceiros and Champion Gundyr]. The :spoiler[Stray Demon] takes dark well.
- **Optional bosses:** in the expansions, dark for the :spoiler[Demon Prince], either for :spoiler[Friede]. Skip :spoiler[Midir and Gael] unless you want their weapons.
- **Third playthrough:** nothing new to learn. Health rises by about a tenth.
- **Watch out for:** coals don't come with you. The Mace keeps the gem it has when the new journey starts.
::::

::::bracket{#chaos-pyromancer-b-08-21 stage=early levels="8–21"}
- **Attributes:** Vigor **20**, Attunement **14** for a second slot, Endurance **12**. You start with everything Great Combustion needs.
- **Spells:** Fireball.
- **Gear check:** raw Mace at +1, flame, [Great Swamp Ring](db:rings/ring-great-swamp-ring), [Life Ring](db:rings/ring-life-ring).
::::

::::bracket{#chaos-pyromancer-b-22-32 stage=early levels="22–32"}
- **Attributes:** Attunement **18** for a third slot, Intelligence **18**, Faith **17**.
- **Spells:** [Great Combustion](db:spells/spell-great-combustion), then [Fire Orb](db:spells/spell-fire-orb).
- **Gear check:** Mace at **+3**, [Fire Clutch Ring](db:rings/ring-fire-clutch-ring), [Saint's Ring](db:rings/ring-saints-ring) for one more slot.
::::

::::bracket{#chaos-pyromancer-b-33-43 stage=early levels="33–43"}
- **Attributes:** Vigor **24**, Intelligence **21**, Faith **21**.
- **Spells:** [Black Serpent](db:spells/spell-black-serpent) from the Catacombs, [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges) from the lake.
- **Gear check:** Mace at **+6** and flame at +3 before the lake's boss, [Deep Ring](db:rings/ring-deep-ring), [Witch's Ring](db:rings/ring-witchs-ring).
::::

::::bracket{#chaos-pyromancer-b-44-57 stage=mid levels="44–57"}
- **Attributes:** Attunement **24** for a fourth slot, Intelligence **25**, Faith **25**. Two spells bought early cost you about two of these levels. You get them back by the expansions.
- **Spells:** [Black Flame](db:spells/spell-black-flame) (15 and 15), [Black Fire Orb](db:spells/spell-black-fire-orb) (20 and 20).
- **Gear check:** flame at **+6**, dark Mace at +7, [Witch's Ring](db:rings/ring-witchs-ring), [Dark Clutch Ring](db:rings/ring-dark-clutch-ring).
::::

::::bracket{#chaos-pyromancer-b-58-67 stage=late levels="58–67"}
- **Attributes:** Intelligence **30**, Faith **30**. Raise them together.
- **Gear check:** Mace at +8. The Clutch ring you wear fits the spell you use.
::::

::::bracket{#chaos-pyromancer-b-68-82 stage=late levels="68–82"}
- **Attributes:** Vigor **30**, Attunement **30** for a fifth slot, Endurance **15**.
- **Gear check:** Mace and flame at **+10** by the end of the Archives, [Prisoner's Chain](db:rings/ring-prisoners-chain) if you die too fast.
::::

::::bracket{#chaos-pyromancer-b-83-94 stage=late levels="83–94"}
- **Attributes:** Intelligence **35**, Faith **35**, Vigor **32**. The route now buys every spell, so levels come slowly.
- **Spells:** [Great Chaos Fire Orb](db:spells/spell-great-chaos-fire-orb) (no requirement, two slots, 32 focus), nearly as strong as Vestiges.
- **Gear check:** four damage spells set, two of fire and two of dark, before the Dreg Heap.
::::

::::bracket{#chaos-pyromancer-b-95-107 stage=late levels="95–107"}
- **Attributes:** Intelligence **38**, Faith **38**, Vigor **36**, Endurance **18**.
- **Spells:** [Seething Chaos](db:spells/spell-seething-chaos) (18 and 18).
- **Gear check:** Mace raw for the dragon and the last knight, dark again afterwards. [Darkmoon Ring](db:rings/ring-darkmoon-ring) after the farm in Anor Londo.
::::

::::bracket{#chaos-pyromancer-b-108-122 stage=again levels="108–122"}
- **Attributes:** Intelligence **40**, Faith **40**. Then Attunement **40** for a sixth slot, Vigor **37**.
- **Gear check:** the same set.
::::

::::bracket{#chaos-pyromancer-b-123-137 stage=again levels="123–137"}
- **Attributes:** Vigor **44**, Endurance **26**.
- **Gear check:** [Warmth](db:spells/spell-warmth) from the skeleton farm, if you like a healing flame beside you (two slots).
::::

::::bracket{#chaos-pyromancer-b-138-152 stage=again levels="138–152"}
- **Attributes:** Endurance **34**, Vigor **48**, Vitality **11**.
- **Gear check:** nothing missing. Spend spare souls on Embers.
::::

::::loot{#chaos-pyromancer-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards. They go into the **Mace**: at 14 and 14, stones in the flame change little.
- **Equip if found:** the [Blue Tearstone Ring](db:rings/ring-blue-tearstone-ring) from the man in the cell.
- **Swap when:** you own the Mace. It replaces the Hand Axe.
- **Keep:** the **Raw Gem** from the lizard. It is for the Mace.
::::

::::loot{#chaos-pyromancer-loot-2 from=06-settlement-1 to=10-shrine-1}
- **Look for:** 3,000 souls for [Great Combustion](db:spells/spell-great-combustion). Buy it **first** of all four spells. You own Fireball already.
- **Equip if found:** [Fire Clutch Ring](db:rings/ring-fire-clutch-ring), [Saint's Ring](db:rings/ring-saints-ring).
- **Swap when:** you own Great Combustion. It goes in the first slot.
- **Keep:** the **Fire Gem** for the infusion list. Never put it on the Mace: you need one weapon that isn't fire.
::::

::::loot{#chaos-pyromancer-loot-3 from=11-road to=16-deacons}
- **Look for:** the **Great Swamp Pyromancy Tome**.
- **Equip if found:** [Sage Ring](db:rings/ring-sage-ring), then [Deep Ring](db:rings/ring-deep-ring). A second Great Swamp Ring does nothing for you.
- **Swap when:** you own Fire Orb. It replaces Fireball for good.
::::

::::loot{#chaos-pyromancer-loot-4 from=17-shrine-tower to=21-before-catacombs}
- **Look for:** shards for the flame, from the swamp and the Handmaid.
- **Equip if found:** [Boulder Heave](db:spells/spell-boulder-heave) throws a stone, not fire. It helps a little against demons.
- **Swap when:** nothing to swap here. Keep your fire rings on.
- **Leave:** the **Crown of Dusk**. It strengthens magic, not fire or dark, and magic hurts you more.
::::

::::loot{#chaos-pyromancer-loot-5 from=22-catacombs to=26-lake-2}
- **Look for:** Large Titanite Shards for the Mace, up to +6 before the lake's boss.
- **Equip if found:** [Witch's Ring](db:rings/ring-witchs-ring), [Black Serpent](db:spells/spell-black-serpent), [Chaos Bed Vestiges](db:spells/spell-chaos-bed-vestiges). [Sacred Flame](db:spells/spell-sacred-flame) hits hard but only at arm's length: try it on slow enemies.
- **Swap when:** you own Vestiges. It takes two slots, so wear the [Deep Ring](db:rings/ring-deep-ring).
- **Keep:** the **Dark Gem** and the **Grave Warden Pyromancy Tome**. Both pay off in the dungeon.
::::

::::loot{#chaos-pyromancer-loot-6 from=27-irithyll-1 to=33-yhorm}
- **Look for:** the woman in the locked cell. She teaches your second element.
- **Equip if found:** [Dark Clutch Ring](db:rings/ring-dark-clutch-ring), [Black Flame](db:spells/spell-black-flame), [Black Fire Orb](db:spells/spell-black-fire-orb).
- **Swap when:** a target resists fire. Change the Clutch ring with the spell.
- **Leave:** [Profaned Flame](db:spells/spell-profaned-flame) for the list. It hits less hard than Vestiges and needs a target that stands still.
::::

::::loot{#chaos-pyromancer-loot-7 from=34-anor-londo-1 to=40-untended}
- **Look for:** Titanite Chunks: Mace first, then flame.
- **Equip if found:** [Ashen Estus Ring](db:rings/ring-ashen-estus-ring) for more from each blue drink, [Prisoner's Chain](db:rings/ring-prisoners-chain).
- **Swap when:** the :spoiler[Dancer] is next. Black Flame in the first slot, Dark Clutch Ring on.
- **Keep:** the second **Dark Gem** from the garden. The Mace needs it later.
::::

::::loot{#chaos-pyromancer-loot-8 from=41-castle-1 to=50-spells-1}
- **Look for:** the **Raw Gem** above the castle's cellar, and slabs in the Archives.
- **Equip if found:** nothing new. [Power Within](db:spells/spell-power-within) makes you hit harder but drains your health. Leave it off.
- **Swap when:** you can pay for [Great Chaos Fire Orb](db:spells/spell-great-chaos-fire-orb). It shares Vestiges' place.
- **Keep:** that Raw Gem and one **Dark Gem**. The Mace gave you both ticks already, so leave **Raw** and **Dark** out in Part 49.
::::

::::loot{#chaos-pyromancer-loot-9 from=51-ariandel-1 to=62-gael}
- **Look for:** dark spells in every slot before the :spoiler[Dreg Heap's demons].
- **Equip if found:** [Seething Chaos](db:spells/spell-seething-chaos). [Floating Chaos](db:spells/spell-floating-chaos) fires by itself while you roll.
- **Swap when:** the dragon of the far city is next. Turn the Mace raw.
- **Leave:** the **Pyromancer's Parting Flame**. It needs 15 Strength and its spells are weaker than your own flame's.
::::

::::loot{#chaos-pyromancer-loot-10 from=63-farm-knights to=69-before-ng}
- **Look for:** the [Darkmoon Ring](db:rings/ring-darkmoon-ring). It replaces both rings that give one slot.
- **Equip if found:** nothing else. For the farms wear the discovery set.
- **Swap when:** the farms are done. Put your fighting rings back on, and check that the Mace is dark.
::::

::::loot{#chaos-pyromancer-loot-11 from=70-r2-start to=82-r2-archives}
- **Look for:** nothing you must have. Your spells all came with you.
- **Equip if found:** [Life Ring+1](db:rings/ring-life-ring-plus-1), [Sage Ring+1](db:rings/ring-sage-ring-plus-1).
- **Swap when:** a better version of a ring you wear turns up.
::::

::::loot{#chaos-pyromancer-loot-12 from=83-r2-ariandel to=100-r3-kiln}
- **Look for:** [Warmth](db:spells/spell-warmth) from the farm for the skeletons' covenant. The rest is for the collection.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you farm souls. Wear the best **Covetous Silver Serpent Ring** you own in place of the Clutch ring.
::::

:::step{#chaos-pyromancer-raw-mace kind=prep priority=required est=5m after=04-high-wall-2-andre before=04-high-wall-2-ring grants="A weapon for everything that fire can't hurt"}
### Buy a Mace and put the Raw Gem on it
Your spells are fire, so your weapon should be anything else.

1. Buy the **Mace** from **Greirat** at the shrine for **600 souls**. You have the 12 Strength and 7 Dexterity for it.
2. Let **Andre** infuse it with the **Raw Gem** from the lizard on the roofs. Raw needs no coal.
3. Reinforce it to **+1**. All shards go here until it is **+3**.
4. The lizard got away? Use the Mace plain. The only other sure Raw Gem lies in Lothric Castle, and the infusion list needs that one.

A raw weapon takes resins. This infusion also counts for the achievement of all fifteen.

Done when: you hold the **Mace** in your right hand.
:::

:::step{#chaos-pyromancer-fire-orb kind=prep priority=recommended est=3m after=13-sage-errands before=14-cathedral-1 grants="A third more damage at range than Fireball" ifSkipped="You throw Fireballs until after the swamp"}
### Buy Fire Orb before the Cathedral
**Cornyx** has the Great Swamp tome now.

1. Buy [Fire Orb](db:spells/spell-fire-orb) for **3,000 souls**. It needs 8 Intelligence and 8 Faith.
2. Set it in place of Fireball. It costs **14** focus against 10.
3. His other three can wait. You need them only for the list.

Done when: Fire Orb is set.
:::

:::step{#chaos-pyromancer-demon-king kind=prep priority=required est=5m after=26-lake-2-ballista before=26-lake-2-boss grants="A fair fight against a boss that barely feels fire"}
### Prepare for a boss that ignores fire
He takes off **78%** from fire. Black Flame comes one dungeon later.

1. Take the raw **Mace** to **+6** at Andre. The large shards of the lake are for this.
2. Set [Black Serpent](db:spells/spell-black-serpent) (19 focus) for range. It is black fire, which he doesn't resist.
3. Put a **resin** on the Mace, but not the fire one. **Gold Pine Resin** or a Gold Pine Bundle works.
4. Split your flask: one or two Ashen, the rest Estus. This is a mace fight.

Too hard? You can come back with [Black Flame](db:spells/spell-black-flame), but one thing hangs on him: **Greirat** comes home only when a boss falls. Until then, **don't talk to Siegward** in Irithyll's kitchen, or you lose Greirat. More levels here are the safer way.

Done when: the Mace is at **+6** and Black Serpent is set, or you've put him off.
:::

:::step{#chaos-pyromancer-black-flame kind=prep priority=required est=4m after=31-dungeon-2-tomes before=32-capital grants="Dark damage for every boss that resists fire, but two"}
### Learn black flame
:spoiler[Karla] now has the Grave Warden tome. The shared list buys her spells much later. You need two of them now.

1. Buy [Black Flame](db:spells/spell-black-flame) for **10,000 souls** (15 Intelligence, 15 Faith). It bursts in front of your hand like Great Combustion, and staggers.
2. Buy [Black Fire Orb](db:spells/spell-black-fire-orb) for **10,000** when you have it (20 and 20). It is your dark Fire Orb. Have it before the :spoiler[Dancer].
3. Each costs a bit less than one level. You would pay for both later anyway.

Done when: **Black Flame** is set.
:::

:::step{#chaos-pyromancer-dark-mace kind=prep priority=recommended est=3m after=31-dungeon-2-tomes before=32-capital grants="About a third more damage than raw, from the stats you raise for spells" ifSkipped="The raw Mace goes on working, but falls behind"}
### Turn the Mace dark
**Andre** has the **Profaned Coal** now.

1. Give him the **Dark Gem** from the rolling ball in the Catacombs, and let him infuse the Mace. Its level stays.
2. It now grows with Intelligence **and** Faith. It can't take resins any more.
3. No Dark Gem? One lies in the garden below the High Wall, a few parts from here.

Dark, not chaos: a chaos Mace would fail on the same bosses as your fire.

Done when: the Mace is dark, or you know where the next gem lies.
:::

:::step{#chaos-pyromancer-raw-again kind=prep priority=recommended est=3m after=60-midir-statue before=60-midir-ready grants="Half as much damage again on the dragon, by the numbers" ifSkipped="Your dark Mace loses most of its hit on the next boss"}
### Make the Mace raw for the dragon
The next boss takes off 76% from fire and 89% from dark. Plain blows on the head are what is left.

1. Let **Andre** put the **Raw Gem** from Lothric Castle on the Mace. It keeps its **+10**. Already used it for the infusion list? Then stay dark.
2. Buy [Pestilent Mist](db:spells/spell-pestilent-mist) from **Orbeck** if you don't own it (1,000), and carry a **Sorcerer's Staff** (Handmaid, 500). The cloud eats a share of any health bar. Yours too, so step out.
3. Bring **Gold Pine Resin** for the Mace. He resists lightning least of the four elements.
4. Keep the Mace raw until the last boss of this expansion is dead.

Done when: the Mace is raw, or you go in with what you have.
:::

:::step{#chaos-pyromancer-dark-again kind=prep priority=recommended est=2m after=62-gael-trade before=63-farm-knights grants="Your better all-round weapon back, before the coals are lost" ifSkipped="The Mace stays raw for the later playthroughs"}
### Turn the Mace dark again
1. Use the next **Dark Gem**: from the garden, the painting's village or the far city's swamp.
2. Let **Andre** do it **before** you begin the next playthrough. The coal doesn't come with you.

Done when: the Mace is dark at +10.
:::
