---
id: crimson-dancer
title: "Crimson dancer"
summary: "One quick blade that makes enemies bleed. You keep cutting until a red burst tears off a piece of their health. High Luck fills the bar faster. The sword carries the build, and the bleeding is a bonus on top."
online: "About level 43, with Carthus Rouge for sale"
sources:
  - { title: "Bobcat Status build, Fextralife (Luck 45, hollow katana with Rouge)", url: "https://darksouls3.wiki.fextralife.com/Bobcat+-+Status+build" }
  - { title: "Bloody Dancer, Fextralife (Dexterity 40, Luck 30)", url: "https://darksouls3.wiki.fextralife.com/Bloody+Dancer" }
  - { title: "Bleed builds, Steam discussion, February 2018. The curved sword plan is ours, calculated from game data and not play-tested", url: "https://steamcommunity.com/app/374320/discussions/0/1699415798769176434" }
stages:
  - { id: early, title: "The thief's katana", from: "level 5" }
  - { id: mid, title: "Red blades", from: "level 43" }
  - { id: late, title: "The dance", from: "level 88" }
goals:
  - id: crimson-dancer-uchigatana
    kind: item
    target: "**Uchigatana**"
    by: "09-greatwood"
    unlocks: "The first good blade that bleeds, and the build's safe choice to the end"
  - id: crimson-dancer-strength-15
    kind: other
    target: "Strength 15, Dexterity 18"
    by: "22-catacombs"
    unlocks: "Holding the Carthus Curved Sword"
    steps: [crimson-dancer-sword]
  - id: crimson-dancer-hollow-goal
    kind: item
    target: "Your main sword with a **Hollow** infusion"
    by: "33-yhorm"
    unlocks: "Attack that grows with Luck too"
    steps: [crimson-dancer-hollow]
  - id: crimson-dancer-luck-40
    kind: other
    target: "Dexterity 40, Luck 40"
    by: "59-ringed-2"
    unlocks: "The build's full damage. Health comes next"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Uchigatana** with the Fire Gem (11 Strength, 16 Dexterity)", via: "step:02-firelink-sword-master", fallback: "The **Bandit's Knife** you start with. It bleeds just as well, but does far less damage" }
      - { stage: mid, item: "**Carthus Curved Sword** (15 Strength, 18 Dexterity), Sharp, then Hollow", via: "step:crimson-dancer-sword", fallback: "The **Uchigatana** with the same infusions. Its attack is even a little higher" }
      - { stage: late, item: "Your main sword, Hollow, +10", via: "step:47-peak-2-shop", fallback: "The same sword, Sharp, +10" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "**Bandit's Knife**, plain, for resins", via: "You start with it", fallback: "Nothing" }
      - { stage: mid, item: "**Uchigatana** +6, Sharp, once you wear [Prisoner's Chain](db:rings/ring-prisoners-chain). Before that both swords and the Nameless Knight Set pass 70% load", via: "step:crimson-dancer-sharpen", fallback: "Nothing" }
      - { stage: late, item: "From the second playthrough: [Dancer's Enchanted Swords](db:boss-weapons/boss-dancers-enchanted-swords) +5, for bosses that can't bleed", via: "step:crimson-dancer-twin-swords", fallback: "Your main sword with a resin" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Your **Iron Round Shield**, against arrows and to parry", via: "You start with it", fallback: "Nothing" }
      - { stage: mid, item: "Nothing. Hold the sword in both hands", via: "**Tap Y**", fallback: "The small shield" }
      - { stage: late, item: "Nothing", via: "**Tap Y**", fallback: "The small shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Deserter** clothes you start in", via: "You wear them", fallback: "Anything under 70% load" }
      - { stage: mid, item: "**Nameless Knight Set**", via: "step:18-farron-1-flame3", fallback: "The clothes you start in" }
      - { stage: late, item: "**Slave Knight Set**", via: "step:52-ariandel-2-talons", fallback: "Nameless Knight Set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye), [Ring of Favor](db:rings/ring-ring-of-favor), [Prisoner's Chain](db:rings/ring-prisoners-chain)", via: "step:24-irithyll-gate-beast", fallback: "[Life Ring](db:rings/ring-life-ring) or [Carthus Milkring](db:rings/ring-carthus-milkring) in any free place" }
      - { stage: late, item: "[Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Prisoner's Chain](db:rings/ring-prisoners-chain)", via: "step:60-midir-chloranthy", fallback: "The plain version of each ring" }
---

::::play{#crimson-dancer-play}
- **The idea:** stay close, cut often, never stop for long. Each hit fills a hidden bar. When it is full, the enemy bleeds in one burst. The bar drains when you back off.
- **The numbers:** your swords add 30 to the bar per hit. Most bosses need 252, so about **nine hits**. **Carthus Rouge** adds roughly 20 more, which makes it about **six**. High Luck shortens that a little.
- **What a burst does:** about 8% of a boss's health, 20% or more from ordinary enemies.
- **Start:** choose the class **Thief** and the burial gift **Fire Gem**. Keep the gem for the **Uchigatana**, which you win [outside the shrine](step:02-firelink-sword-master). A burning blade still bleeds.
- **He beats you?** Use the knife, spend your first levels on health and come back after the next boss.
- **Load:** stay under 70%. With 9 Vitality that is 34 weight for everything you wear and hold.
- **Can't bleed at all, and what to do:**
  - :spoiler[Vordt]: Fire Uchigatana. His health is low.
  - :spoiler[Curse-rotted Greatwood]: Fire Uchigatana. It is his worst weakness.
  - :spoiler[Wolnir]: hit only the bracelets.
  - :spoiler[Old Demon King]: Sharp sword with Gold Pine Resin or plain. No fire.
  - :spoiler[Yhorm]: the sword by his throne.
  - :spoiler[Dragonslayer Armour]: Charcoal Pine Resin.
  - :spoiler[Demon Prince], the last part: plain, or Gold Pine Resin.
  - :spoiler[Darkeater Midir]: Gold Pine Resin, only at the head.
- **As good as immune:** :spoiler[the Abyss Watchers and the Ancient Wyvern] need 542. Burn the first, plunge on the second.
- **Honest warning:** this plan is calculated, not played. About twenty of your points go into Luck, and the same points in Vigor would keep you alive longer. You choose this build for its style.
::::

::::play{#crimson-dancer-play-early stage=early}
- **Hotbar:** Uchigatana in both hands, small shield behind it. **Firebombs** and Estus on the item slots. The **Short Bow** pulls enemies.
- **In a fight:** let the enemy miss, then **RB, RB**, step back. Big hollows and knights often bleed before they die.
- **Positioning and defence:** at the enemy's side. Roll past a swing, not away from it.
- **Bosses:** :spoiler[the Crystal Sage] is your best fight in the whole game: 112 fills the bar, so four hits do it. :spoiler[Iudex Gundyr] needs 200, :spoiler[the Deacons] 252.
- **Without bleeding:** fire does the work on :spoiler[Vordt, the Greatwood and the Abyss Watchers]. On :spoiler[Wolnir] only the bracelets count.
- **Fire demon in the settlement:** your blade does little there. Let :spoiler[Siegward] do the work.
- **Watch out for:** the Blood infusion later. It adds only 8 to the bar, costs a third of your damage and can't take Rouge.
::::

::::play{#crimson-dancer-play-mid stage=mid}
- **Hotbar:** your Sharp or Hollow sword in both hands. Item slots: Estus, **Carthus Rouge**, **Gold** and **Charcoal Pine Resin**.
- **Rouge:** the Handmaid sells it for 1,000 souls. Use it at the fog door of every boss that bleeds, and again when it fades. A resin and Rouge don't add up: the newer one replaces the older.
- **In a fight:** short strings, short pauses. Two or three cuts, one roll **towards** the enemy, two more. A long retreat empties the bar and wastes your work.
- **Skill:** with the curved sword in both hands, **LT** is a wide spin and **RT** goes on from it. The Uchigatana has a stance instead: **LT**, then **RB** for a fast lunge.
- **Positioning and defence:** no shield. [Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye) rewards you for not stopping. Always keep stamina for one roll.
- **Bosses that bleed at 252:** :spoiler[Pontiff Sulyvahn, Aldrich, the Dancer, Oceiros, Champion Gundyr, both princes, the King of the Storm and the Nameless King]. Rouge on all of them.
- **One exception:** a Gold Pine Resin does more on :spoiler[Oceiros], who takes 40% extra from lightning. Your sword still bleeds without Rouge.
- **Without bleeding:** Gold resin or plain for :spoiler[the Old Demon King]. Charcoal for :spoiler[Dragonslayer Armour], who resists lightning.
- **Watch out for:** chasing the burst. If the boss starts a string, leave, even if the bar must be nearly full.
::::

::::play{#crimson-dancer-play-late stage=late}
- **Hotbar:** Hollow sword +10 in both hands, Rouge and Gold Pine Resin ready. All flasks as Estus.
- **In a fight:** the same dance with more stamina. Three cuts where you took two.
- **Positioning and defence:** you have the health for one mistake now.
- **Bosses:** :spoiler[the Gravetender's wolf] bleeds at 112 and :spoiler[Father Ariandel] at 154. Those two are made for you. :spoiler[Friede], :spoiler[Gael] and :spoiler[the Soul of Cinder] need 252.
- **:spoiler[The first two demons of the Dreg Heap]** bleed at 252, but the one that rises afterwards doesn't. Let the Rouge run out and go on plain or with Gold.
- **:spoiler[Halflight]** fights like a person. Whether he bleeds isn't in our numbers. Use lightning.
- **The worst fight:** :spoiler[Darkeater Midir]. No bleeding, and he takes off more than half of every cut. Gold resin, only the head, two cuts, out. You can leave him until you're stronger.
- **Second playthrough:** the first bosses have about three times the health. Bleeding takes a share of it, so it pays more there than before.
- **Twin swords:** from the castle on you can own the pair that gives this build its name. They hit harder on paper, with magic and fire, but don't bleed. **Tap Y**, then **LB** for both.
- **Use the pair for:** :spoiler[Dragonslayer Armour], in the third playthrough. You get them after that fight in the second. **Never for** :spoiler[the Old Demon King, the demons, Yhorm or Midir], who shrug off fire.
- **Watch out for:** running out of Rouge in a new journey. Bring ten.
::::

::::bracket{#crimson-dancer-b-05-21 stage=early levels="5–21" after=05-vordt}
- **Attributes:** Strength **11** and Dexterity **16** for the katana, then Vigor **18** and Endurance **13**.
- **Gear check:** Fire Uchigatana **+1**. Still without it? The Bandit's Knife, and try again at this level.
::::

::::bracket{#crimson-dancer-b-22-42 stage=early levels="22–42" after=23-wolnir}
- **Attributes:** Vigor **24**, Dexterity **24**, Strength **15**, Luck **17**. Have the Strength before the Catacombs.
- **Gear check:** Uchigatana **+3** by the Road of Sacrifices, **+5** at the top. [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), Nameless Knight Set.
::::

::::bracket{#crimson-dancer-b-43-57 stage=mid levels="43–57" after=33-yhorm}
- **Attributes:** Luck **27**, Dexterity **28**, Vigor **25**.
- **Gear check:** your chosen sword at **+6**, then **+7** and **Hollow**. Five Carthus Rouge in the bag. [Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye) on.
::::

::::bracket{#crimson-dancer-b-58-72 stage=mid levels="58–72" after=41-castle-1}
- **Attributes:** Dexterity **36**, Luck **32**, Endurance **15**.
- **Gear check:** sword **+8**, and **+10** in the first half of the castle. [Ring of Favor](db:rings/ring-ring-of-favor) and [Prisoner's Chain](db:rings/ring-prisoners-chain) on.
::::

::::bracket{#crimson-dancer-b-73-87 stage=mid levels="73–87" after=47-peak-2}
- **Attributes:** Dexterity **40**, Luck **37**, Endurance **20**, Vigor **26**.
- **Gear check:** sword **+10**. Rouge and both resins stocked.
::::

::::bracket{#crimson-dancer-b-88-107 stage=late levels="88–107" after=68-kiln}
- **Attributes:** Luck **40**, Vigor **34**, Endurance **27**, Vitality **11**. Your damage is done after the first three points.
- **Gear check:** Slave Knight Set, [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3).
::::

::::bracket{#crimson-dancer-b-108-122 stage=late levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Vigor **42**, Endurance **32**, Faith **9**, Vitality **12**. The Faith is for the twin swords.
- **Gear check:** ten Carthus Rouge brought over. 15 **Titanite Scales** and a **Titanite Slab** saved.
::::

::::bracket{#crimson-dancer-b-123-137 stage=late levels="123–137" after=90-r2-kiln}
- **Attributes:** Vigor **46**, Endurance **38**, Vitality **17**.
- **Gear check:** the twin swords at **+5** if you like them. Load under 70% with both weapons.
::::

::::bracket{#crimson-dancer-b-138-152 stage=late levels="138–152" after=100-r3-kiln}
- **Attributes:** Vigor **50**, Endurance **40**, Vitality **26**.
- **Gear check:** nothing left to change.
::::

::::loot{#crimson-dancer-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards. Two make +1. Keep them for the katana.
- **Equip if found:** the [Uchigatana](step:02-firelink-sword-master).
- **Swap when:** you own it and have 11 Strength and 16 Dexterity. The Fire Gem goes on it the same day.
- **Keep:** the 2 **Gold Pine Resin**. A plain Bandit's Knife takes them.
::::

::::loot{#crimson-dancer-loot-2 from=06-settlement-1 to=13-sage}
- **Look for:** the [Sharp Gem](step:06-settlement-1-bridge) from the shining lizard. You need it after the Catacombs.
- **Equip if found:** [Chloranthy Ring](step:08-settlement-3-chloranthy).
- **Swap when:** nothing. The Brigand Twindaggers and the scythe are for the collection.
- **Keep:** the [Crystal Sage's Rapier](step:13-sage-rapier). You hold it while you hunt your sword.
::::

::::loot{#crimson-dancer-loot-3 from=14-cathedral-1 to=21-before-catacombs}
- **Look for:** Large Titanite Shards for +4, and 12 spare Titanite Shards for a second sword.
- **Equip if found:** [Lloyd's Sword Ring](step:14-cathedral-1-balcony), [Life Ring](step:18-farron-1-shop), [Nameless Knight Set](step:18-farron-1-flame3).
- **Swap when:** the Nameless Knight Set is yours and you stay under 70%.
- **Keep:** the [Hollow Gem](step:19-farron-2-atonement) from the end of Farron Keep. It is meant for your sword.
::::

::::loot{#crimson-dancer-loot-4 from=22-catacombs to=29-pontiff}
- **Look for:** the **Carthus Curved Sword**, a second [Sharp Gem](step:22-catacombs-tome) and **five Carthus Rouge** on the ground.
- **Equip if found:** [Pontiff's Right Eye](step:24-irithyll-gate-beast), [Carthus Milkring](step:22-catacombs-milkring) until your Dexterity is 40.
- **Swap when:** the curved sword is **+6**, about when you reach the manor. Until then the Uchigatana hits harder.
- **Careful with:** the [Carthus Bloodring](db:rings/ring-carthus-bloodring). Its rolls protect you longer, but you take 30% more damage. Not for a first playthrough.
::::

::::loot{#crimson-dancer-loot-5 from=30-dungeon-1 to=38-sirris-duel}
- **Look for:** 2 Titanite Chunks in the dungeon. From here **one** sword gets all of them. Decide now.
- **Equip if found:** [Ring of Favor](step:34-anor-londo-1-beasts) in place of Lloyd's Sword Ring.
- **Swap when:** the **Profaned Coal** is with Andre. Then your sword turns Hollow.
- **Ignore:** the advice to kill Anri for a Luck sword. It ruins an ending, and your sword is stronger.
::::

::::loot{#crimson-dancer-loot-6 from=39-garden to=50-spells-1}
- **Look for:** Titanite Chunks. Twelve and one **Titanite Slab** finish the sword. Keep **Titanite Scales**, you have a use for them later.
- **Equip if found:** [Prisoner's Chain](step:40-untended-trade) in place of the Life Ring.
- **Swap when:** nothing. **Onikiri and Ubadachi** and the **Chaos Blade** would need their own titanite.
- **Leave:** the soul of :spoiler[the Dancer] goes into a [miracle](step:37-dancer-trade) this time. Her swords come in the second playthrough.
::::

::::loot{#crimson-dancer-loot-7 from=51-ariandel-1 to=62-gael}
- **Look for:** nothing you must have.
- **Equip if found:** [Slave Knight Set](step:52-ariandel-2-talons), [Ring of Favor+3](step:56-dreg-2-favor), [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** you own them. All three stay on to the end.
- **For fun:** the [Crow Talons](step:52-ariandel-2-talons) bleed too and are very quick. They need 19 Dexterity and their own titanite, and hit about an eighth weaker.
::::

::::loot{#crimson-dancer-loot-8 from=63-farm-knights to=69-before-ng}
- **Look for:** drops. Your Luck adds 30 item discovery over an ordinary character, so the farms go a bit faster.
- **Equip if found:** nothing new.
- **Swap when:** nothing.
- **Buy before you leave:** 10 **Carthus Rouge**, 10 **Charcoal Pine Resin** and a few **Gold Pine Resin**. The Handmaid loses her stock, and Andre his coals, when the next journey starts.
::::

::::loot{#crimson-dancer-loot-9 from=70-r2-start to=90-r2-kiln}
- **Look for:** [Dancer's Enchanted Swords](step:81-r2-castle-trade).
- **Equip if found:** nothing else. The +1 rings are weaker than your +3 ones.
- **Swap when:** a boss can't bleed and doesn't resist fire. Then the twin swords come out.
- **Keep:** the Grave Warden's Ashes from the Catacombs, if you pass them. They bring Rouge back into the shop.
::::

::::loot{#crimson-dancer-loot-10 from=91-r3-start to=100-r3-kiln}
- **Look for:** only the rings the route collects.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life) in place of a ring you no longer feel.
- **Swap when:** nothing. The build is finished.
::::

::::note{#crimson-dancer-note-class for=01-cemetery-character}
Take the **Thief** and the **Fire Gem**.
::::

::::note{#crimson-dancer-note-gundyr for=01-cemetery-boss}
He bleeds sooner than most bosses. Your **Bandit's Knife** is quick, so stay close and keep the bar filling.

:::plan
Two or three quick cuts after each miss. Back off only when he starts a new string.
:::
::::

::::note{#crimson-dancer-note-fire-gem for=02-firelink-smith}
Don't put the **Fire Gem** on the knife. It is for the Uchigatana.
::::

::::note{#crimson-dancer-note-vordt for=05-vordt-boss}
He can't bleed. Fire does the work here, so take the **Fire Uchigatana**.
Still without it? Put **Gold Pine Resin** on the plain knife.
::::

::::note{#crimson-dancer-note-sharp-gem for=06-settlement-1-bridge}
Keep the **Sharp Gem** from the shining lizard. Your sword needs it after the Catacombs.
::::

::::note{#crimson-dancer-note-settlement-demon for=08-settlement-3-demon}
Your burning blade does little here. Let Siegward do the damage and look after your own health.
::::

::::note{#crimson-dancer-note-greatwood for=09-greatwood-boss}
It can't bleed, but fire is its worst weakness and cuts come second. The **Fire Uchigatana** does both.
::::

::::note{#crimson-dancer-note-sage for=13-sage-boss}
Your best fight in the whole game: about four hits make it bleed. **Fire Uchigatana**.

:::plan
Reach it, cut until it vanishes, and be there again quickly, before the bar drains.
:::
::::

::::note{#crimson-dancer-note-rapier for=13-sage-rapier}
Hold this rapier in your left hand when you hunt your curved sword in the Catacombs.
::::

::::note{#crimson-dancer-note-deacons for=16-deacons-boss}
**Fire Uchigatana** in both hands. Its cuts are among the best things here, and the burst is only a bonus.
::::

::::note{#crimson-dancer-note-stray-demon for=19-farron-2-demon}
It can't bleed, and fire does little. Bring your **Short Bow** and all the arrows you own.
::::

::::note{#crimson-dancer-note-hollow-gem for=19-farron-2-atonement}
Keep the **Hollow Gem**. It goes on your main sword in Part 31.
::::

::::note{#crimson-dancer-note-watchers for=20-watchers-boss}
Don't count on bleeding: the bar is more than twice as long here. The **Fire Uchigatana's** plain damage does it.
::::

::::note{#crimson-dancer-note-rouge for=22-catacombs-way-in}
Save the **Carthus Rouge**, these two and the three further on. A burning sword can't take it yet.
::::

::::note{#crimson-dancer-note-second-sharp for=22-catacombs-tome}
Keep this second **Sharp Gem** too. It is for the curved sword, if you find one.
::::

::::note{#crimson-dancer-note-wolnir for=23-wolnir-boss}
He can't bleed, and he resists cuts and fire.

:::plan
Hit only the bracelets.
:::
::::

::::note{#crimson-dancer-note-bridge-beast for=24-irithyll-gate-beast}
It bleeds well. Put **Carthus Rouge** on your Sharp sword as it drops down.
::::

::::note{#crimson-dancer-note-hall-demon for=25-lake-1-demon}
Your sword no longer burns, so it cuts this one properly. No **Charcoal Pine Resin**: fire does next to nothing.
::::

::::note{#crimson-dancer-note-large-shards for=25-lake-1-shards}
**Large Titanite Shards** go into one sword: the curved one if you own it, or else the Uchigatana. It should be +6 by the manor in Irithyll.
::::

::::note{#crimson-dancer-note-demon-king for=26-lake-2-boss}
He can't bleed. **Gold Pine Resin** on the Sharp sword, or nothing. Never fire, and no Rouge.
::::

::::note{#crimson-dancer-note-pontiff for=29-pontiff-boss}
He bleeds. **Carthus Rouge** at the fog door, and again when it fades.

:::plan
While he follows your helper, cut from behind without a long pause.
:::
::::

::::note{#crimson-dancer-note-chunks for=30-dungeon-1-giant}
From here one sword gets every **Titanite Chunk**. Both from this room take it to +7.
::::

::::note{#crimson-dancer-note-slab for=31-dungeon-2-siegward}
Save the **Titanite Slab** for your main sword.
::::

::::note{#crimson-dancer-note-big-hands for=32-capital-eleonora}
**Carthus Rouge** on your blade. These bleed very well.
::::

::::note{#crimson-dancer-note-yhorm for=33-yhorm-boss}
He can't bleed, so leave the Rouge in your bag. The sword by his throne does the work.
::::

::::note{#crimson-dancer-note-beasts for=34-anor-londo-1-beasts}
**Carthus Rouge** again. These bleed like the one on the bridge.
::::

::::note{#crimson-dancer-note-aldrich for=36-aldrich-boss}
He bleeds, so use **Carthus Rouge** and not the Charcoal.

:::plan
Stay on the upper body. When he sinks, run to where he rises, or the bar drains.
:::
::::

::::note{#crimson-dancer-note-dancer for=37-dancer-boss}
She bleeds. **Carthus Rouge** at the start, a second one when she kneels.

:::plan
Follow her round to her back, so the pauses stay short.
:::
::::

::::note{#crimson-dancer-note-soul for=37-dancer-trade}
Let this soul become the miracle. The twin swords come from her next soul, in the second playthrough.
::::

::::note{#crimson-dancer-note-duel for=38-sirris-duel-duel}
He bleeds. Put **Carthus Rouge** on once you stand in her world.
::::

::::note{#crimson-dancer-note-garden for=39-garden-boss}
**Gold Pine Resin**, not Rouge. He takes four tenths more from lightning, and your sword makes him bleed without help.
::::

::::note{#crimson-dancer-note-champion for=40-untended-boss}
He bleeds. **Carthus Rouge**, and short strings.

:::plan
Cut once or twice per chain. If he goes on, leave, even if the bar must be nearly full.
:::
::::

::::note{#crimson-dancer-note-castle-chunks for=41-castle-1-feeder}
All **Titanite Chunks** go into your main sword: +8, then +10 with Siegward's slab.
Keep every **Titanite Scale**. You need 15 much later.
::::

::::note{#crimson-dancer-note-armour for=42-castle-2-boss}
It can't bleed, and lightning does little. **Charcoal Pine Resin**.
::::

::::note{#crimson-dancer-note-second-slab for=43-archives-1-lever2}
Keep this **Titanite Slab** for the twin swords of the second playthrough.
::::

::::note{#crimson-dancer-note-princes for=45-princes-boss}
Both bleed. **Carthus Rouge** for the elder, and a fresh one when the second half starts.

:::plan
From behind you reach the younger. Plain cuts hurt him most of all.
:::
::::

::::note{#crimson-dancer-note-nameless for=47-peak-2-boss}
**Carthus Rouge** in both halves, and renew it between them.

:::plan
Two cuts at the dragon's head each time it comes down. On foot he waits, so you must wait too: one cut, sometimes two.
:::
::::

::::note{#crimson-dancer-note-infusions for=49-infusions-all}
**Fire**, **Sharp** and **Hollow** are done already if you turned your sword each time. Put the others on the dagger, never on your sword.
::::

::::note{#crimson-dancer-note-library for=52-ariandel-2-library}
He bleeds well. **Carthus Rouge** at the library door.
::::

::::note{#crimson-dancer-note-gravetender for=53-gravetender-boss}
**Carthus Rouge**, not a fire resin. :spoiler[The great wolf] bleeds after about three hits with it.

:::plan
Save a fresh Rouge for the moment the wolf arrives.
:::
::::

::::note{#crimson-dancer-note-friede for=54-friede-boss}
They all bleed, the giant in the second part soonest. **Carthus Rouge** at the start of each part.
::::

::::note{#crimson-dancer-note-demon-prince for=57-demon-prince-boss}
**Carthus Rouge** for the first two. The one that rises afterwards can't bleed: go on plain or with **Gold Pine Resin**. Never fire.
::::

::::note{#crimson-dancer-note-midir-bridge for=60-midir-bridge}
He can't bleed. **Gold Pine Resin**, or save it for the real fight.
::::

::::note{#crimson-dancer-note-midir for=60-midir-boss}
Your worst fight: no bleeding, and he takes off more than half of every cut. **Gold Pine Resin**. You can leave him until you're stronger.

:::plan
Only the head. Two cuts, then out.
:::
::::

::::note{#crimson-dancer-note-halflight for=61-halflight-boss}
**Gold Pine Resin**. Lightning works on both opponents, and nobody has numbers for bleeding here.
::::

::::note{#crimson-dancer-note-gael for=62-gael-boss}
He bleeds. **Carthus Rouge** at each new part, all flasks as Estus.

:::plan
Wait for the cape in the second part. Two cuts after his long spinning leap.
:::
::::

::::note{#crimson-dancer-note-cinder for=68-kiln-boss}
He bleeds. **Carthus Rouge** at the start, and again when he stands up.
::::

::::note{#crimson-dancer-note-stock-up for=69-before-ng-check}
Buy 10 **Carthus Rouge**, 10 **Charcoal Pine Resin** and a few **Gold Pine Resin** now. Bring 15 **Titanite Scales** and a **Titanite Slab** along as well.
::::

::::note{#crimson-dancer-note-r2-start for=70-r2-start-boss}
He bleeds sooner than most, and a burst takes a share of his larger health. **Carthus Rouge**.
::::

::::note{#crimson-dancer-note-r2-gate for=71-r2-high-wall-boss}
He can't bleed, so save the Rouge. **Gold Pine Resin** or plain.
::::

::::note{#crimson-dancer-note-r2-village for=72-r2-settlement-boss}
It can't bleed. **Charcoal Pine Resin**: fire does about double.
::::

::::note{#crimson-dancer-note-r2-hall for=73-r2-road-boss}
About four hits make it bleed, even without Rouge. Save that for later.
::::

::::note{#crimson-dancer-note-r2-crowd for=74-r2-cathedral-boss}
Plain cuts do well here. Keep the Rouge.
::::

::::note{#crimson-dancer-note-r2-tower for=75-r2-farron-demon}
It can't bleed, and resins do little. Plain cuts and patience.
::::

::::note{#crimson-dancer-note-r2-keep for=75-r2-farron-boss}
**Gold Pine Resin**: they are weak to lightning, and as good as immune to bleeding.
::::

::::note{#crimson-dancer-note-r2-fire-demon for=77-r2-catacombs-demon}
Plain. No fire resin here.
::::

::::note{#crimson-dancer-note-r2-old-king for=77-r2-catacombs-king}
He can't bleed. Plain or **Gold Pine Resin**.
::::

::::note{#crimson-dancer-note-r2-goblet for=77-r2-catacombs-boss}
He can't bleed. Plain cuts on the bracelets.
Short of Rouge? The [Grave Warden's Ashes](step:22-catacombs-ashes) lie in these tombs again. They bring it back into the shop.
::::

::::note{#crimson-dancer-note-r2-bridge for=78-r2-irithyll-bridge}
The beast bleeds well, with or without Rouge.
::::

::::note{#crimson-dancer-note-r2-city for=78-r2-irithyll-boss}
He bleeds. **Carthus Rouge**.
::::

::::note{#crimson-dancer-note-r2-lord for=80-r2-anor-londo-boss}
He bleeds. **Carthus Rouge**, not Charcoal.
::::

::::note{#crimson-dancer-note-r2-dancer for=81-r2-castle-dancer}
She bleeds. **Carthus Rouge**. Her soul is the one you want this time.
::::

::::note{#crimson-dancer-note-r2-garden for=81-r2-castle-king}
**Gold Pine Resin**. He bleeds without Rouge.
::::

::::note{#crimson-dancer-note-r2-champion for=81-r2-castle-champion}
He bleeds. **Carthus Rouge**.
::::

::::note{#crimson-dancer-note-r2-armour for=81-r2-castle-armour}
It can't bleed. **Charcoal Pine Resin**: the twin swords come only after this fight.
::::

::::note{#crimson-dancer-note-twin-swords for=81-r2-castle-trade}
[Dancer's Enchanted Swords](db:boss-weapons/boss-dancers-enchanted-swords) are your prize. You need 20 Dexterity, 9 Intelligence and 9 Faith to hold them.
::::

::::note{#crimson-dancer-note-r2-princes for=82-r2-archives-boss}
Both bleed. **Carthus Rouge**, and your own sword, not the pair.
::::

::::note{#crimson-dancer-note-r2-storm for=82-r2-archives-storm}
Both halves bleed. **Carthus Rouge**.
::::

::::note{#crimson-dancer-note-r2-sister for=83-r2-ariandel-boss}
They all bleed. **Carthus Rouge** at the start of each part.
::::

::::note{#crimson-dancer-note-r2-demons for=84-r2-dreg-boss}
**Carthus Rouge** for the first two, plain for the last. Leave the twin swords: half their damage is magic and fire.
::::

::::note{#crimson-dancer-note-r2-dragon for=85-r2-ringed-dragon}
As last time: **Gold Pine Resin**, only the head. Not the twin swords.
::::

::::note{#crimson-dancer-note-r2-spear for=85-r2-ringed-spear}
**Gold Pine Resin**.
::::

::::note{#crimson-dancer-note-r2-knight for=85-r2-ringed-knight}
He bleeds. **Carthus Rouge**.
::::

::::note{#crimson-dancer-note-r2-cinder for=90-r2-kiln-boss}
He bleeds. **Carthus Rouge**, and again for the second bar.
::::

::::note{#crimson-dancer-note-r3-gate for=91-r3-start-vordt}
He can't bleed. Here the twin swords earn their place: he resists magic and fire less than cuts.
::::

::::note{#crimson-dancer-note-r3-tree for=92-r3-settlement-tree}
The twin swords. Half of what they do is magic and fire, and fire is its worst weakness.
::::

::::note{#crimson-dancer-note-r3-keep for=93-r3-cathedral-watchers}
As good as immune to bleeding. **Gold Pine Resin** on your own sword, or the twin swords.
::::

::::note{#crimson-dancer-note-r3-goblet for=94-r3-lake-wolnir}
He can't bleed. The twin swords or your own, only on the bracelets.
::::

::::note{#crimson-dancer-note-r3-old-king for=94-r3-lake-king}
Your own sword, plain. He shrugs off fire.
::::

::::note{#crimson-dancer-note-r3-garden for=96-r3-castle-oceiros}
Your own sword with **Gold Pine Resin**, if you have any left.
::::

::::note{#crimson-dancer-note-r3-armour for=96-r3-castle-armour}
The twin swords. It can't bleed, and it resists cuts more than magic or fire.
::::

::::note{#crimson-dancer-note-r3-storm for=97-r3-peak-king}
Your own sword and **Carthus Rouge**. Both halves bleed.
::::

::::note{#crimson-dancer-note-r3-cinder for=100-r3-kiln-boss}
He bleeds. Use up the last of your **Carthus Rouge**.
::::

::::step{#crimson-dancer-sword kind=grind priority=optional est=30m after=22-catacombs-ashes at="Catacombs of Carthus bonfire" learn="hb:12-farming#how-drop-chances-work" grants="The Carthus Curved Sword, a quick curved blade that bleeds" ifSkipped="You keep the Uchigatana. Its attack is even a little higher, so you lose only the curved sword's quick moves"}
### Optional: Hunt the Carthus Curved Sword
Only three swordsmen in the Catacombs drop it, each in **3%** of kills.

1. Put the **Crystal Sage's Rapier** in your left hand. It adds 50 item discovery. A **Rusted Coin** adds 50 more for a minute.
2. Walk back up to **Catacombs of Carthus**, or use a **Homeward Bone** if you rested there last, and rest. Resting closes nothing here: Anri and the invader stay until this area's boss dies. Two of the three stand close together on the bonfire's own floor, about 50 steps away: go straight ahead, let the bone ball roll past, go right towards where it came from, then quickly left. The third is by the stone bridge at the start: too far for every lap.
3. Beat both. Block the chain or roll past it, hit twice, step back. If one has white lights in its eyes, wait for it to get up again.
4. Look at what they leave, go back, rest and repeat.

With 17 Luck and the rapier each has about a **5%** chance. So one lap in ten brings it, on average. They sometimes leave **Titanite** or a **Sharp Gem** too.

:::variant{when="mod:max-drop-rate"}
Start the game from your **DS3 with mods** entry. Rare weapon drops should come sooner with **Max Drop Rate**.
:::

It needs **15 Strength** and **18 Dexterity**.

Done when: the **Carthus Curved Sword** drops, or after about 30 minutes, when you go on with the **Uchigatana**.
::::


:::step{#crimson-dancer-sharpen kind=prep priority=recommended est=4m after=23-wolnir-hand-in at="Andre and the Handmaid" learn="hb:06-infusions#buffs-and-resins,hb:08-status#bleed-and-frost" grants="Carthus Rouge on your blade" ifSkipped="A burning sword takes no Rouge, and the boss of the Demon Ruins barely feels it"}
### Give up the fire for Carthus Rouge
1. Bring the **Uchigatana** to **+5**.
2. Ask **Andre** to infuse it with a **Sharp Gem**. The number falls from about **272 to 232**. The bleeding makes up for it on bosses.
3. **Do you own the Carthus Curved Sword?** Bring it to **+3** with 12 Titanite Shards and use the second Sharp Gem on it. Its next upgrades come from the Large Titanite Shards you find from now on.
4. Buy **3 Carthus Rouge** from the Handmaid (1,000 each) and put them in an item slot. Two bosses ahead bleed, one doesn't.

Done when: your main sword is Sharp and Rouge is in an item slot. No gem? Keep the fire and leave the Demon Ruins for later.
:::

:::step{#crimson-dancer-hollow kind=prep priority=recommended est=4m after=31-dungeon-2-tomes at="Andre, Firelink Shrine" learn="hb:06-infusions#which-infusion-suits-which-stats,hb:04-embers#hollowing-and-sigils" grants="Attack from Luck as well as Dexterity" ifSkipped="Stay with Sharp. At the end you lose about 5% attack"}
### Make your sword hollow
1. **Choose one sword** for the rest of the game: the curved one if it is **+6**, or else the Uchigatana.
2. Bring it to **+7** with the 2 Titanite Chunks from the dungeon.
3. **Andre** has the Profaned Coal now. Infuse the sword with your **Hollow Gem**. It still takes Rouge and resins.
4. The attack is only a little higher today. It grows with every point of Luck, to about 400 at the end.
5. A hollow sword also gives you **5 Luck** while your hollowing is **15** or more. After Yoel's fifth gift you have that. Never cure it.

Done when: the sword is **Hollow**. No gem? Two more lie ahead, the next on the [Archives' roof](step:44-archives-2-roofs). Stay with Sharp until then.
:::

:::step{#crimson-dancer-twin-swords kind=prep priority=optional est=4m after=81-r2-castle-trade at="Andre, Firelink Shrine" learn="hb:05-upgrades#materials" grants="A second weapon for bosses that can't bleed" ifSkipped="You use your main sword with a resin there. That works too"}
### Optional: Raise the dancer's swords
1. You need **12 Strength, 20 Dexterity, 9 Intelligence and 9 Faith**.
2. Bring [Dancer's Enchanted Swords](db:boss-weapons/boss-dancers-enchanted-swords) to **+5** with **15 Titanite Scales** and a **Titanite Slab**. You've used no scales so far, so you should have them.
3. Put them in the second right slot. They weigh **8.5**: check your load.
4. **Tap Y** for the pair. **LT** starts a long spin, and **RT** keeps it going until your stamina is gone.

They show about **555** against your sword's 400, but in three kinds of damage, and they don't bleed. Try both and keep what feels better.

Done when: the swords are +5, or you've decided to stay with one blade.
:::
