---
id: halberdier
title: "Halberdier"
summary: "A long blade on a longer pole. You fight from just outside the enemy's reach, sweep through groups and finish with a spin. Simple, steady and good everywhere. Only tight rooms bother it."
online: "The first hour, with a burning Halberd. Its real weapon is ready at about level 32"
sources:
  - { title: "Best PvE halberd, Steam discussion, February 2017 (which halberds are worth it; older than the last expansion)", url: "https://steamcommunity.com/app/374320/discussions/0/133256240740555608" }
  - { title: "Halberds, Fextralife (blade and pole)", url: "https://darksouls3.wiki.fextralife.com/Halberds" }
  - { title: "Ashen One, Standard Quality Build, Fextralife (end stats 40 and 40). The plan itself is ours, calculated from game data and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Ashen+One+(Standard+Quality+Build)" }
stages:
  - { id: early, title: "The burning Halberd", from: "level 7" }
  - { id: mid, title: "The red halberd", from: "level 32" }
  - { id: late, title: "Two halberds", from: "level 78" }
goals:
  - id: halberdier-dex-12
    kind: other
    target: "Dexterity 12"
    by: "02-firelink-smith"
    unlocks: "The Halberd. A Warrior has the Strength for it already"
    steps: [halberdier-first-halberd]
  - id: halberdier-red-goal
    kind: item
    target: "**Red Hilted Halberd**, Heavy, +3"
    by: "14-cathedral-1"
    unlocks: "Your main weapon for the whole game"
    steps: [halberdier-heavy]
  - id: halberdier-plus-10
    kind: item
    target: "**Red Hilted Halberd** at +10"
    by: "42-castle-2-boss"
    unlocks: "Its last upgrade, with Siegward's slab"
  - id: halberdier-str-40
    kind: other
    target: "Strength 40, then Dexterity"
    by: "51-ariandel-1"
    unlocks: "Most of what a Heavy halberd can gain"
  - id: halberdier-glaive-goal
    kind: item
    target: "**Black Knight Glaive** +5"
    by: "44-archives-2"
    unlocks: "Long sweeps and a spinning skill"
    steps: [halberdier-glaive]
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Halberd** with the Fire Gem, +1. Then the **Red Hilted Halberd** with the demon's Fire Gem", via: "step:halberdier-first-halberd", fallback: "**Battle Axe** with the Fire Gem" }
      - { stage: mid, item: "**Red Hilted Halberd**, Heavy, +3 to +10", via: "step:halberdier-heavy", fallback: "The first Halberd, Heavy, with the same upgrades" }
      - { stage: late, item: "**Red Hilted Halberd** +10, Refined from level 107", via: "step:halberdier-refined", fallback: "The same halberd, Heavy" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Your **Battle Axe**, plain, for narrow rooms", via: "You start with it", fallback: "The Halberd in both hands" }
      - { stage: mid, item: "**Lucerne**, in the bag, if you want to try a spinning skill early", via: "step:04-high-wall-2-lucerne", fallback: "None" }
      - { stage: late, item: "**Black Knight Glaive** +5", via: "step:40-untended-glaive", fallback: "None. The red halberd is as strong" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Your **Round Shield**, for arrows and for learning new enemies", via: "You start with it", fallback: "Both hands on the pole" }
      - { stage: mid, item: "Nothing. Both hands on the pole", via: "Take the shield off", fallback: "The Round Shield, if your load allows it" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "**Throwing Knives** and Firebombs from Greirat", via: "step:04-high-wall-2-greirat", fallback: "Walk close and back off again" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **northern** armour you start in, 22 weight. Without its helmet while you carry axe and shield too", via: "You wear it", fallback: "Anything under 70% load" }
      - { stage: mid, item: "Northern armour, or the **Knight** armour (25.8) from Greirat from level 44", via: "You start with the northern set", fallback: "**Nameless Knight Set**, 21.5 weight" }
      - { stage: late, item: "**Dragonslayer** armour, 31.6 weight, from about level 125. Until then the Knight armour", via: "step:47-peak-2-hoard", fallback: "Northern armour" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring) and the [Blue Tearstone Ring](db:rings/ring-blue-tearstone-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring), then the [Ring of Favor](db:rings/ring-ring-of-favor)", via: "step:14-cathedral-1-balcony", fallback: "[Lloyd's Shield Ring](db:rings/ring-lloyds-shield-ring) in any free place" }
      - { stage: late, item: "[Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Prisoner's Chain](db:rings/ring-prisoners-chain), [Ring of Steel Protection+3](db:rings/ring-ring-of-steel-protection-plus-3)", via: "step:56-dreg-2-favor", fallback: "The plain version of each ring" }
---

::::play{#halberdier-play}
- **The idea:** distance is your armour. You stand one step outside the enemy's reach, let it miss, and cut it from there. You rarely need to press close.
- **Start:** choose the class **Warrior** and the burial gift **Fire Gem**. Keep the gem until you [buy the Halberd](step:halberdier-first-halberd) in the shrine.
- **The blade is at the end:** a hit with the blade does a little more than one with the pole. The gap is small, so don't risk a hit for it. If an enemy stands against your chest, step back before you swing.
- **Both hands:** **tap Y** for every real fight. It hits harder, and only then does **LT** use the halberd's own skill.
- **Learn your swings:** try **RB** and **RT** in an empty corner first. You need to know which one sweeps wide and which one strikes a single line.
- **Load:** a halberd weighs only 8, so you can wear decent armour. Stay under **70%**.
- **Honest warning:** this plan is calculated, not played. It is steady, never spectacular. In corridors your sweeps hit the wall, and its best damage comes only after level 107.
::::

::::play{#halberdier-play-early stage=early}
- **Hotbar:** Halberd in the right hand, Round Shield in the left, Battle Axe in the second right slot. With all three, leave the **helmet** off, or you're over 70%. Estus, Firebombs and Throwing Knives below.
- **In a fight:** walk up until the enemy swings at air. Then **one or two** sweeps, and one step back. Repeat.
- **Skill:** the Halberd's **LT** is a charge. It is good to open a fight from afar, but you run past the target if it moves.
- **Positioning and defence:** keep open floor **behind** you, so you can step back. Roll when you can't. Block arrows with the shield.
- **Bosses:** :spoiler[Vordt] shrugs off blades, so put **Gold Pine Resin** on your plain Battle Axe and stay at his back legs. Your fire is ideal on :spoiler[the Greatwood].
- **No fire here:** the demon in the settlement hardly feels it. Take the plain axe and let your companion do the work.
- **Watch out for:** doorways and stairs. Switch to the axe, or lure the enemy out into the open.
::::

::::play{#halberdier-play-mid stage=mid}
- **Hotbar:** Red Hilted Halberd in the first right slot, both hands on it. The axe stays in the bag now.
- **In a fight:** sweep as they walk in, step back, sweep again. Against groups, move sideways so that they line up in front of you, and catch several with one swing.
- **Skill:** the red halberd's **LT** steels you for a moment, so small hits don't stop your swing. Use it just before you trade blows with a slow enemy.
- **Resins:** a Heavy halberd takes them, a burning one doesn't. **Gold Pine Resin** for most bosses, **Charcoal Pine Resin** for beasts and trees.
- **Positioning and defence:** big enemies: stay at the end of your reach and to the side of the weapon arm. Then roll **through** the swing and cut the back.
- **Bosses:** reach helps most against :spoiler[the Dancer]: hit her from behind and leave before the spin. Against :spoiler[Pontiff Sulyvahn], one sweep after his overhead blow, never two.
- **Held back:** :spoiler[High Lord Wolnir's] bracelets take a third less from blades. Put your spare titanite into nothing for him. Just take more swings, or call the helper.
- **Resin won't help on:** :spoiler[the Dragonslayer Armour], which ignores most lightning. Use Charcoal Pine Resin there, or none.
- **Watch out for:** the third swing. Two are safe, and the third leaves you without stamina to roll.
::::

::::play{#halberdier-play-late stage=late}
- **Hotbar:** Red Hilted Halberd in the first slot, Black Knight Glaive in the second. **D-pad right** changes between them.
- **Glaive:** the choice for groups and for enemies on their knees. **LT** is a **spin**, and it costs focus, so keep one or two Ashen flasks.
- **Red halberd:** the choice for every boss with a weak element, because it takes resins. The glaive takes none.
- **In a fight:** glaive sweep, spin through the group, step out. At a boss: one or two cuts, then distance.
- **Lightning resin for:** :spoiler[Oceiros, Champion Gundyr, the Twin Princes, the King of the Storm and Father Ariandel].
- **Dark resin (Human Pine Resin) for:** :spoiler[the Nameless King] on foot. Lightning is wasted on him.
- **Fire resin for:** :spoiler[the great wolf of the Gravetender].
- **Bosses:** your reach is at its best against :spoiler[Sister Friede]. Cut her as she lands, not as she jumps. Against :spoiler[the two demons], stay at the side of the nearer one.
- **Held back:** :spoiler[Darkeater Midir's] body halves your damage. Hit only the head, where blows do about double. :spoiler[Gael] takes off a third: bring patience and one cut per pause.
- **Later playthroughs:** the second one starts with bosses that have about three times the health. Your weapons are finished, so it only takes longer. [Gundyr's Halberd](db:boss-weapons/boss-gundyrs-halberd) is a third pole worth trying there.
- **Watch out for:** the spin. You can't stop it once it starts, so never use it beside a drop or in front of a boss that is ready to strike.
::::

::::bracket{#halberdier-b-7-15 stage=early levels="7–15" after=02-firelink}
- **Attributes:** Dexterity **12** first, then Vigor **19**.
- **Gear check:** Halberd with fire at **+1**. Everything you wear and hold under **35** weight.
::::

::::bracket{#halberdier-b-16-24 stage=early levels="16–24" after=06-settlement-1}
- **Attributes:** Vigor **22**, Strength **18**, Dexterity **14**, Endurance **14**.
- **Gear check:** the first Halberd still at **+1**. All other shards wait for the red one, which needs **14** in both stats.
::::

::::bracket{#halberdier-b-25-32 stage=early levels="25–32" after=13-sage}
- **Attributes:** Strength **22**, Vigor **24**, Endurance **16**.
- **Gear check:** Red Hilted Halberd, Heavy, **+3** before the Cathedral. Armour up to **25**.
::::

::::bracket{#halberdier-b-33-43 stage=mid levels="33–43" after=25-lake-1}
- **Attributes:** Vigor **27**, Strength **26**, Endurance **18**, Vitality **13**.
- **Gear check:** red halberd **+4** before the first Lord, **+6** at the lake. Armour up to **26**.
::::

::::bracket{#halberdier-b-44-57 stage=mid levels="44–57" after=33-yhorm}
- **Attributes:** Strength **30**, Vigor **29**, Endurance **20**, Vitality **17**, Dexterity **16**.
- **Gear check:** red halberd **+7**. Armour up to **29**.
::::

::::bracket{#halberdier-b-58-70 stage=mid levels="58–70" after=40-untended}
- **Attributes:** Strength **34**, Vigor **32**, Endurance **22**, Vitality **19**, Dexterity **18** for the glaive.
- **Gear check:** red halberd **+8**, [Ring of Favor](db:rings/ring-ring-of-favor) on. Then the castle brings **+10**.
::::

::::bracket{#halberdier-b-71-87 stage=late levels="71–87" after=47-peak-2}
- **Attributes:** Strength **40**, Vigor **35**, Endurance **25**, Dexterity **22**, Vitality **20**.
- **Gear check:** red halberd **+10**, glaive **+5**, [Prisoner's Chain](db:rings/ring-prisoners-chain) on. With both weapons in your slots, armour up to **26**.
::::

::::bracket{#halberdier-b-88-107 stage=late levels="88–107" after=68-kiln}
- **Attributes:** Vigor **40**, Endurance **30**, Dexterity **30**, Vitality **22**.
- **Gear check:** the +3 rings of the last expansion. Armour up to **29**. At Dexterity 30, change the red halberd to **Refined**.
::::

::::bracket{#halberdier-b-108-122 stage=late levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Dexterity **40**, Endurance **34**, Vitality **23**.
- **Gear check:** both halberds finished. Armour up to **30**.
::::

::::bracket{#halberdier-b-123-137 stage=late levels="123–137" after=90-r2-kiln}
- **Attributes:** Vigor **45**, Endurance **38**, Vitality **29**.
- **Gear check:** the Dragonslayer armour fits now. Armour up to **34**.
::::

::::bracket{#halberdier-b-138-152 stage=late levels="138–152" after=100-r3-kiln}
- **Attributes:** Vigor **50**, Endurance **40**, Vitality **37**.
- **Gear check:** armour up to **40**, which fits nearly any set.
::::

::::loot{#halberdier-loot-1 from=00-setup to=07-settlement-2}
- **Look for:** **Titanite Shards**. The first Halberd gets two, and no more.
- **Equip if found:** the [Blue Tearstone Ring](step:04-high-wall-2-greirat).
- **Swap when:** not yet. The **Lucerne** strikes about as hard as your Halberd and has a spinning skill, but it would cost you the shards.
- **Keep:** the **Red Hilted Halberd** and, just past it, the lizard's **Heavy Gem**, both from [the tunnel under the settlement](step:07-settlement-2-tunnel).
::::

::::loot{#halberdier-loot-2 from=08-settlement-3 to=13-sage}
- **Look for:** the demon's **Fire Gem**. Your burial gift was the first, so this one is spare.
- **Equip if found:** [Chloranthy Ring](step:08-settlement-3-chloranthy). The northern armour in the demon's courtyard is the set you already wear.
- **Swap when:** you light [the red halberd](step:halberdier-red-hilted). The old Halberd goes into the bag.
- **Keep:** Gold Pine Resin. Fire blades can't use it, but a Heavy one can.
::::

::::loot{#halberdier-loot-3 from=14-cathedral-1 to=26-lake-2}
- **Look for:** Large Titanite Shards, all for the red halberd.
- **Equip if found:** [Lloyd's Sword Ring](step:14-cathedral-1-balcony) and the [Life Ring](step:18-farron-1-shop).
- **Swap when:** nothing. The swamp's Greatsword is the wrong style for you.
- **Keep:** Twinkling Titanite. The glaive needs 15.
::::

::::loot{#halberdier-loot-4 from=27-irithyll-1 to=39-garden}
- **Look for:** Titanite Chunks, and Siegward's **Titanite Slab** for the red halberd.
- **Equip if found:** [Ring of Favor](step:34-anor-londo-1-beasts).
- **Leo Ring:** it only strengthens thrusts that land while the enemy is attacking. Most of your blows are sweeps, so leave it off.
- **Swap when:** nothing. Your weapon stays.
::::

::::loot{#halberdier-loot-5 from=40-untended to=50-spells-1}
- **Look for:** the **Black Knight Glaive** in [the arena of the dark graveyard](step:40-untended-glaive).
- **Equip if found:** the [Prisoner's Chain](step:40-untended-trade) in place of the Life Ring.
- **Swap when:** the glaive is at +3 or more. It joins the red halberd and doesn't replace it.
- **Winged knights:** they rarely drop their own halberd. It is good but 6 heavier. Don't farm it.
- **Keep:** a **Refined Gem** besides the one for the gem collection. The lizard [near the Fleshbite Ring](step:43-archives-1-fleshbite) has one.
::::

::::loot{#halberdier-loot-6 from=51-ariandel-1 to=69-before-ng}
- **Look for:** the +3 rings of the last expansion.
- **Equip if found:** [Ring of Steel Protection+3](step:56-dreg-2-steel) in place of Lloyd's Sword Ring, then [Ring of Favor+3](step:56-dreg-2-favor) and [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** each one is in your bag. For a boss of fire or lightning, give the steel ring's place to the matching stoneplate ring.
- **Splitleaf Greatsword:** the old woman in the Dreg Heap sells it. Buy it for the collection, not for your hands.
::::

::::loot{#halberdier-loot-7 from=70-r2-start to=90-r2-kiln}
- **Look for:** Titanite Scales, if you want a third pole.
- **Equip if found:** [Gundyr's Halberd](step:81-r2-castle-trade), 13 weight. It is no stronger than your two and takes no resin.
- **Swap when:** only for fun. It isn't a real step up.
::::

::::loot{#halberdier-loot-8 from=91-r3-start to=100-r3-kiln}
- **Look for:** nothing new for this build.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life), when weapon hits aren't what kills you.
- **Swap when:** nothing. Your halberds are finished.
::::

::::note{#halberdier-note-first-halberd for=04-high-wall-2-andre}
The first Halberd stops at **+1**. Keep every other shard for the red one.
::::

::::note{#halberdier-note-gate for=05-vordt-boss}
Your burning Halberd does little here. Take the plain **Battle Axe** in both hands and put **Gold Pine Resin** on it.
::::

::::note{#halberdier-note-red-halberd for=07-settlement-2-tunnel}
The **Red Hilted Halberd** is your weapon for the rest of the game, and the lizard's **Heavy Gem** is for it. Keep both.
::::

::::note{#halberdier-note-demon for=08-settlement-3-demon}
Your burning Halberd does little here. Take the plain **Battle Axe** and let your partner do the work.
::::

::::note{#halberdier-note-resin for=08-settlement-3-roof}
Save the **4 Human Pine Resin** for a later boss that is weak to dark.
::::

::::note{#halberdier-note-tree for=09-greatwood-boss}
The burning Halberd is ideal here. No resin.
::::

::::note{#halberdier-note-crowd for=16-deacons-boss}
Wide sweeps are what this fight wants, and any plain hit does extra. Both hands on the pole.
::::

::::note{#halberdier-note-stray for=19-farron-2-demon}
Swing the red halberd plain. **Gold Pine Resin** and **Charcoal Pine Resin** are wasted here.
::::

::::note{#halberdier-note-watchers for=20-watchers-boss}
Red halberd with **Gold Pine Resin**. The Handmaid has three, or use the Bundles from the white tree.
::::

::::note{#halberdier-note-wolnir for=23-wolnir-boss}
Blades lose a third here, and he resists every resin too. Expect to need more swings.
::::

::::note{#halberdier-note-beast for=24-irithyll-gate-beast}
Put **Charcoal Pine Resin** on the red halberd.
::::

::::note{#halberdier-note-demon-king for=26-lake-2-boss}
Red halberd with **Gold Pine Resin** if you have one. No Charcoal: he hardly feels fire.
::::

::::note{#halberdier-note-pontiff for=29-pontiff-boss}
No resin is needed here.

:::plan
One sweep after his overhead blow, never two.
:::
::::

::::note{#halberdier-note-chunks for=30-dungeon-1-giant}
Both **Titanite Chunks** from this room go into the red halberd. They make **+7**.
::::

::::note{#halberdier-note-gold for=31-dungeon-2-dusk}
Give the **Xanthous Ashes** to the Shrine Handmaid on your next visit. She then sells **Gold Pine Resin** without limit, for 1,000 souls.
::::

::::note{#halberdier-note-slab for=31-dungeon-2-siegward}
This **Titanite Slab** is for the **red halberd**, once it is at +9.
::::

::::note{#halberdier-note-aldrich for=36-aldrich-boss}
Red halberd with **Charcoal Pine Resin**.
::::

::::note{#halberdier-note-dancer for=37-dancer-boss}
Put **Human Pine Resin** on the red halberd. This is what you saved it for.

:::plan
Your reach helps: cut her from behind and leave before the spin.
:::
::::

::::note{#halberdier-note-dark-resin for=39-garden-pool}
Save the **Human Pine Resin** you find here. A later boss is weak to dark in its second half.
::::

::::note{#halberdier-note-garden for=39-garden-boss}
Red halberd with **Gold Pine Resin**. It does more here than anywhere else so far.
::::

::::note{#halberdier-note-champion for=40-untended-boss}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-armour for=42-castle-2-boss}
Red halberd with **Charcoal Pine Resin**, or no resin. Gold is wasted here.
::::

::::note{#halberdier-note-refined-gem for=43-archives-1-fleshbite}
Keep the lizard's **Refined Gem** besides the one for your collection. It goes on the red halberd at **30 Dexterity**.
::::

::::note{#halberdier-note-princes for=45-princes-boss}
Red halberd with **Gold Pine Resin** for the elder. Against the younger a plain blade is enough.
::::

::::note{#halberdier-note-storm for=47-peak-2-boss}
Red halberd: **Gold Pine Resin** for the first half, **Human Pine Resin** for the second. The glaive takes neither.
::::

::::note{#halberdier-note-cold for=51-ariandel-1-ready}
The Bundles work on the red halberd, not on the glaive.
::::

::::note{#halberdier-note-gravetender for=53-gravetender-boss}
Red halberd with **Charcoal Pine Resin**. Renew it before the second enemy arrives.
::::

::::note{#halberdier-note-friede for=54-friede-boss}
Red halberd with **Gold Pine Resin**. It counts most in the second part.

:::plan
Use your reach. Cut her as she lands, not as she jumps.
:::
::::

::::note{#halberdier-note-demons for=57-demon-prince-boss}
Either halberd works. Leave Charcoal at home.

:::plan
Stay at the side of the nearer demon.
:::
::::

::::note{#halberdier-note-midir for=60-midir-boss}
His body halves your damage. If you use a resin, take Gold, the one he resists least.

:::plan
Cut only at the head, once or twice after each pair of swipes.
:::
::::

::::note{#halberdier-note-halflight for=61-halflight-boss}
Red halberd with **Gold Pine Resin**.

:::plan
Keep both hands on the pole. He parries slow one-handed swings.
:::
::::

::::note{#halberdier-note-gael for=62-gael-boss}
He takes off about a third of your damage, and every resin does even less. Bring patience.

:::plan
One cut per pause.
:::
::::

::::note{#halberdier-note-kiln for=68-kiln-boss}
Red halberd with **Gold Pine Resin**. Leave Charcoal at home.
::::

::::note{#halberdier-note-resins for=69-before-ng-check}
Stock up on resins for the red halberd: about ten **Charcoal Pine Resin**, some **Gold Pine Resin** and a few **Human Pine Resin** (**Patches**, 1,500 souls). The Handmaid loses her stock when the next journey starts.
::::

::::note{#halberdier-note-r2-start for=70-r2-start-boss}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-r2-gate for=71-r2-high-wall-boss}
Red halberd with **Human Pine Resin**. It makes up for what your blade loses here.
::::

::::note{#halberdier-note-r2-tree for=72-r2-settlement-boss}
Red halberd with **Charcoal Pine Resin**. It doesn't burn by itself any more.
::::

::::note{#halberdier-note-r2-crowd for=74-r2-cathedral-boss}
The **glaive** is good here. Its spin goes through the crowd.
::::

::::note{#halberdier-note-r2-watchers for=75-r2-farron-boss}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-r2-old-king for=77-r2-catacombs-king}
Either halberd. No Charcoal.
::::

::::note{#halberdier-note-r2-goblet for=77-r2-catacombs-boss}
Blades still lose a third here. No resin helps much.
::::

::::note{#halberdier-note-r2-lord for=80-r2-anor-londo-boss}
Red halberd with **Charcoal Pine Resin**.
::::

::::note{#halberdier-note-r2-dancer for=81-r2-castle-dancer}
Red halberd with **Human Pine Resin**, if you have one left.
::::

::::note{#halberdier-note-r2-king for=81-r2-castle-king}
Red halberd with **Gold Pine Resin**. Lightning hurts him most.
::::

::::note{#halberdier-note-r2-champion for=81-r2-castle-champion}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-r2-armour for=81-r2-castle-armour}
Red halberd with **Charcoal Pine Resin**. No Gold.
::::

::::note{#halberdier-note-r2-princes for=82-r2-archives-boss}
Red halberd with **Gold Pine Resin** for the elder. The younger is soft to a plain blade.
::::

::::note{#halberdier-note-r2-storm for=82-r2-archives-storm}
Red halberd: **Gold Pine Resin** for the mount, **Human Pine Resin** for the rider.
::::

::::note{#halberdier-note-r2-sister for=83-r2-ariandel-boss}
Red halberd with **Gold Pine Resin**. It counts most against the giant in part two.
::::

::::note{#halberdier-note-r2-spear for=85-r2-ringed-spear}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-r2-kiln for=90-r2-kiln-boss}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-r3-start for=91-r3-start-gundyr}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-r3-tree for=92-r3-settlement-tree}
Red halberd with **Charcoal Pine Resin**.
::::

::::note{#halberdier-note-r3-crowd for=93-r3-cathedral-deacons}
Take the **glaive** and spin through the crowd.
::::

::::note{#halberdier-note-r3-watchers for=93-r3-cathedral-watchers}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-r3-lord for=95-r3-irithyll-aldrich}
Red halberd with **Charcoal Pine Resin**.
::::

::::note{#halberdier-note-r3-king for=96-r3-castle-oceiros}
Red halberd with **Gold Pine Resin**.
::::

::::note{#halberdier-note-r3-armour for=96-r3-castle-armour}
Red halberd with **Charcoal Pine Resin**.
::::

::::note{#halberdier-note-r3-princes for=97-r3-peak-princes}
Red halberd with **Gold Pine Resin** for the elder.
::::

::::note{#halberdier-note-r3-storm for=97-r3-peak-king}
Gold Pine Resin first, then **Human Pine** or none for the rider.
::::

:::step{#halberdier-first-halberd kind=prep priority=required est=5m after=02-firelink-people before=02-firelink-level at="Shrine Handmaid, Fire Keeper and Andre" learn="hb:02-combat#weapon-skills-and-focus,hb:06-infusions#which-infusion-suits-which-stats" grants="Your own weapon style from the second area on"}
### Buy a Halberd before you level up
1. Buy the **Halberd** from the **Shrine Handmaid** for **1,500 souls**. With the three levels below that makes about **3,900**, plus a small fee for the smith. The first boss gives 3,000, so crush every soul item from the cemetery too.
2. At the **Fire Keeper**, raise **Dexterity** to **12**. That is three levels. Your Strength is enough already.
3. Have **Andre** put your **Fire Gem** on the Halberd. Its attack goes from about 150 to just over 200.
4. Equip it in the right hand, the **Round Shield** in the left and the **Battle Axe** in the second right slot. Take your **helmet** off, or this is over **70%** load.
5. Keep **500 souls** for a purchase in this part. Short on souls for all of it? Fight on with the axe, and come back after the first tower of the next area. Don't put the gem on the axe.

Done when: the burning **Halberd** is in your hand without a red number.
:::

:::step{#halberdier-red-hilted kind=prep priority=recommended est=3m after=10-shrine-1-andre before=10-shrine-1-greirat at="Andre, Firelink Shrine" learn="hb:05-upgrades#what-to-upgrade-first" grants="The weapon you keep, and shards that aren't wasted" ifSkipped="You keep the first Halberd for three more parts. Save the shards in that case"}
### Light the red halberd
1. Check that you have **14 Strength** and **14 Dexterity**.
2. Have **Andre** put the demon's **Fire Gem** on the **Red Hilted Halberd**.
3. Give it every Titanite Shard you kept. It takes 2 for **+1** and 4 more for **+2**. From now on, all shards are its own.
4. Equip it and put the old Halberd away.

Done when: the **Red Hilted Halberd** burns and is at least **+1**.
:::

:::step{#halberdier-heavy kind=prep priority=required est=4m after=13-sage-errands before=14-cathedral-1 at="Andre, Firelink Shrine" learn="hb:06-infusions#which-infusion-suits-which-stats,hb:06-infusions#buffs-and-resins" grants="Damage that grows with every point of Strength, and resins on your blade"}
### Make the red halberd heavy
**Andre** has the Farron Coal now, so he can make Heavy weapons.

1. Raise **Strength** to **22** if it isn't there yet.
2. Bring the **Red Hilted Halberd** to **+3** with your shards.
3. Infuse it with the **Heavy Gem** from the settlement's lizard. No gem? Hawkwood gives one, today or after the swamp.
4. The number drops a little below the burning one. That is fine: one kind of damage meets one defence, and it grows from here on.
5. Hold it in both hands and press **LT** once, so you know what the skill looks like.

Done when: the **Red Hilted Halberd** is Heavy and **+3**.
:::

:::step{#halberdier-glaive kind=prep priority=recommended est=5m after=43-archives-1-lever2 before=44-archives-2 at="Andre, Firelink Shrine" learn="hb:05-upgrades#slabs" grants="A second halberd with a spinning skill" ifSkipped="You use the red halberd alone, which is enough for every boss"}
### Finish the Black Knight Glaive
Siegward's slab belongs to the red halberd. The one from the Archives is for the glaive.

1. Check your stats: the glaive needs **28 Strength** and **18 Dexterity**.
2. Bring it to **+4** with **15 Twinkling Titanite**: 1, 2, 4 and 8.
3. Use the **Titanite Slab** for **+5**. Stones short? Stop where you are. Endless ones come after the mountain.
4. Put it in your second right slot and check your load.
5. Hold it in both hands and press **LT** in an open place. See how far the spin carries you.

Done when: the glaive is **+5**, or you've used all the stones you have.
:::

:::step{#halberdier-refined kind=prep priority=recommended est=3m after=67-before-kiln-spells before=67-before-kiln-rings at="Andre, Firelink Shrine" learn="hb:06-infusions#which-infusion-suits-which-stats" grants="A halberd that grows with both stats" ifSkipped="The halberd stays Heavy. At 40 and 40 that costs you some damage"}
### Refine the red halberd
1. Do this only with **Dexterity 30** or more. Below that, Heavy is as good.
2. Have **Andre** put a **Refined Gem** on the **Red Hilted Halberd**. The upgrades stay, and this infusion needs no coal.
3. No Refined Gem left? The **Shrine Handmaid** sells three for **5,000 souls** each, once she has the **Captain's Ashes** from the painted world.

Its attack in both hands goes to about 480 now, and to about 515 at Dexterity 40.

Done when: the **Red Hilted Halberd** is Refined, or you've decided to wait.
:::
