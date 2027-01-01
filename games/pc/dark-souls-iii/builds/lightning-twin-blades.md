---
id: lightning-twin-blades
title: "Lightning twin blades"
summary: "Two curved swords at once, long spinning combos and no shield. It works from the first minute and does a lot of damage, but it eats stamina and forgives little. Later a miracle covers both blades in lightning."
online: "The first fight. Full damage from about level 57, the lightning miracle from about level 87"
sources:
  - { title: "Best PvE builds, Steam discussion, February 2025 (idea of twin blades with Lightning Blade; no stats given)", url: "https://steamcommunity.com/app/374320/discussions/0/597391905481821844" }
  - { title: "Sellsword Twinblades, Fextralife (sharp with a buff beats blood). The plan itself is ours, calculated from game data and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Sellsword+Twinblades" }
stages:
  - { id: early, title: "Burning blades", from: "level 8" }
  - { id: mid, title: "Sharp blades and resin", from: "level 43" }
  - { id: late, title: "Lightning blades", from: "level 88" }
goals:
  - id: lightning-twin-blades-sharp-goal
    kind: item
    target: "**Sellsword Twinblades**, Sharp, +5"
    by: "26-lake-2-boss"
    unlocks: "Resins on your blades. The next boss barely feels fire"
    steps: [lightning-twin-blades-sharpen]
  - id: lightning-twin-blades-dex-40
    kind: other
    target: "Dexterity 40"
    by: "34-anor-londo-1"
    unlocks: "Nearly all the damage your stats can give these blades"
  - id: lightning-twin-blades-plus-10
    kind: item
    target: "**Sellsword Twinblades** at +10"
    by: "42-castle-2-boss"
    unlocks: "The blades' last upgrade"
  - id: lightning-twin-blades-faith-30
    kind: other
    target: "Faith 30 and a **Saint's Talisman** at +6 or more"
    by: "51-ariandel-1"
    unlocks: "[Lightning Blade](db:spells/spell-lightning-blade)"
    steps: [lightning-twin-blades-lightning]
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Sellsword Twinblades** with the Fire Gem", via: "You start with them. The gem is your burial gift", fallback: "The same blades without the gem" }
      - { stage: mid, item: "**Sellsword Twinblades**, Sharp, +5 to +10", via: "step:lightning-twin-blades-sharpen", fallback: "Keep them on fire until you have a Sharp Gem" }
      - { stage: late, item: "**Sellsword Twinblades**, Sharp, +10", via: "step:47-peak-2-shop", fallback: "The same blades at +9" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "**Longbow** in your bag, to pull enemies", via: "step:03-high-wall-1-right", fallback: "Firebombs" }
      - { stage: mid, item: "**Uchigatana** in your bag, only for corridors that are too narrow and only under 70% load", via: "step:02-firelink-sword-master", fallback: "Only the twinblades" }
      - { stage: late, item: "None. All spare titanite goes into the talisman", via: "step:lightning-twin-blades-lightning", fallback: "Nothing is missing" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Your **Wooden Shield**, only for arrows", via: "You start with it", fallback: "Nothing. You can't use it while you hold both blades" }
      - { stage: mid, item: "Nothing, to save weight", via: "Take the shield off", fallback: "The shield, if your load allows it" }
      - { stage: late, item: "**Saint's Talisman**, for your lightning miracle late in the game. Then +10", via: "step:07-settlement-2-tunnel", fallback: "Gold Pine Resin instead of the miracle" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Sellsword** clothes you start in", via: "You wear them", fallback: "Anything under 70% load" }
      - { stage: mid, item: "**Nameless Knight Set**", via: "step:18-farron-1-flame3", fallback: "The Sellsword clothes" }
      - { stage: late, item: "**Slave Knight Set**", via: "step:52-ariandel-2-talons", fallback: "Nameless Knight Set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye), [Ring of Favor](db:rings/ring-ring-of-favor), [Prisoner's Chain](db:rings/ring-prisoners-chain)", via: "step:24-irithyll-gate-beast", fallback: "[Life Ring](db:rings/ring-life-ring) in any free place" }
      - { stage: late, item: "[Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Prisoner's Chain](db:rings/ring-prisoners-chain)", via: "step:60-midir-chloranthy", fallback: "The plain version of each ring" }
---

::::play{#lightning-twin-blades-play}
- **The idea:** a curved sword in each hand. You stand close, cut in long strings and leave before the answer comes.
- **Start:** choose the class **Mercenary** and the burial gift **Fire Gem**. [At the smith](step:02-firelink-smith), put the gem on your **Sellsword Twinblades**. It lifts their attack from 113 to 168.
- **Both blades:** the pair sits in one slot. **Tap Y** to draw both. Now **LB** cuts with both blades and **RB** with the right one. In one hand you leave half the damage behind.
- **No block:** with both blades drawn you can't guard. Rolling is your whole defence, so always keep stamina for **one roll**.
- **Skill:** hold both blades and press **LT** for a wide spin. Follow with **RT** for a strong cut. It costs focus.
- **Load:** stay under 70%. With 10 Vitality that is 35 weight for everything you wear and hold.
- **Your souls:** health first, then Dexterity to 40, then Faith to 30. Dexterity stops at 40 on purpose: the next twenty points add about 6%.
- **Honest warning:** this plan is calculated, not played. It hits hard, and it is hard to learn on. Its reach is short, and big arena sweeps and armoured knights punish you. If the first area feels hopeless, carry the shield and one blade for a while.
::::

::::play{#lightning-twin-blades-play-early stage=early}
- **Hotbar:** Sellsword Twinblades in the right hand. Estus and **Firebombs** on the item slots. No resins: a fire weapon doesn't take them.
- **In a fight:** let the enemy swing and miss. Press **LB** twice, then roll away and let the green bar fill. Three cuts only on a staggered enemy.
- **Groups:** pull one at a time. The spin on **LT** clears a ring of weak enemies.
- **Positioning and defence:** roll **towards** the enemy and past it, then cut from its side.
- **Bosses:** fire is fine for every boss in this stretch. :spoiler[Curse-rotted Greatwood] takes far more from it, and :spoiler[the Crystal Sage and the Deacons] are soft to plain cuts too.
- **Weakest here:** :spoiler[Vordt] shrugs off a third of a cut, but his health is low. :spoiler[Wolnir] resists cuts and fire: go only for his bracelets.
- **Fire demon in the settlement:** your blades do little there. Let :spoiler[Siegward] do the work.
- **Watch out for:** shields. Your cuts bounce off a good one. Walk round it, or kick: stick forward and **RB**.
::::

::::play{#lightning-twin-blades-play-mid stage=mid}
- **Hotbar:** Sharp Sellsword Twinblades. Item slots: Estus, **Gold Pine Resin**, **Charcoal Pine Resin**.
- **Resin:** hold the blades, use it at the fog door. It lasts about a minute. The Handmaid sells Charcoal for 500 and Gold for 1,000. She has only three Gold until you bring the **Xanthous Ashes**. Before that, also use the 6 Gold Pine Bundles from Farron Keep. A bundle lasts about ten seconds.
- **In a fight:** two cuts with both blades, out, wait. [Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye) raises your attack while you keep landing hits, so many small cuts beat one big one.
- **Positioning and defence:** behind the back legs of large enemies, at the side of human ones.
- **Bosses:** choose the resin by boss.
- **Gold (lightning):** :spoiler[Oceiros] most of all, then :spoiler[the King of the Storm, Lorian and Champion Gundyr]. Fair on :spoiler[the Old Demon King].
- **Charcoal (fire):** :spoiler[Aldrich and Dragonslayer Armour]. The second one resists lightning and dark heavily.
- **Human Pine (dark):** save the four from the settlement roof for :spoiler[the Dancer], two for :spoiler[the Nameless King]. **Never lightning on him**: he takes off 83%.
- **None needed:** :spoiler[Pontiff Sulyvahn and Lothric] are soft to plain cuts. :spoiler[Yhorm] falls to the sword by his throne.
- **Watch out for:** greed. A string you can't stop is how this build dies.
::::

::::play{#lightning-twin-blades-play-late stage=late}
- **Hotbar:** Sharp Sellsword Twinblades right, **Saint's Talisman** left. [Lightning Blade](db:spells/spell-lightning-blade) is your one spell.
- **Before a boss:** hold the blades in one hand, cast with **LB**, then **tap Y** for both. One cast costs 50 focus of about 104. Turn one or two flasks into Ashen Estus.
- **In a fight:** the same loop with more stamina: three cuts instead of two when the gap is long.
- **Positioning and defence:** unchanged. You have the health for one mistake now, not for two.
- **Bosses:** lightning is right for nearly all of them, :spoiler[Friede's second part and Halflight] most of all.
- **Without lightning:** :spoiler[the Gravetender's wolf] burns, so take Charcoal Pine Resin. Against :spoiler[the Dreg Heap demons] your curved edge is the best kind, and no fire.
- **The worst fight:** :spoiler[Darkeater Midir] takes off more than half of your cuts, 61% of lightning and even more of the rest. Short blades must go to his head. Two cuts, out. It is long. You can leave him until you're stronger.
- **:spoiler[Slave Knight Gael]** takes off about 40% of everything. The miracle still adds a bit.
- **Later playthroughs:** the first bosses have about three times the health, the late ones hardly more. Play the same way. From 18 Attunement you can add [Sacred Oath](db:spells/spell-sacred-oath) before the miracle.
- **In the third:** [Darkmoon Blade](db:spells/spell-darkmoon-blade) uses the same 30 Faith. Take it for :spoiler[Dragonslayer Armour, Wolnir and the Nameless King], who resist lightning. Everywhere else keep Lightning Blade.
- **Watch out for:** the buff running out in mid-fight. Renew it after a boss leaps away, never next to him.
::::

::::bracket{#lightning-twin-blades-b-08-21 stage=early levels="8–21" after=05-vordt}
- **Attributes:** Vigor **20**, Dexterity **18**, Endurance **13**. Vigor first.
- **Gear check:** Fire Sellsword Twinblades **+1** in both hands, Sellsword clothes, load under 70%.
::::

::::bracket{#lightning-twin-blades-b-22-42 stage=early levels="22–42" after=23-wolnir}
- **Attributes:** Vigor **26**, Dexterity **30**, Endurance **16**.
- **Gear check:** Twinblades **+3** by the Road of Sacrifices, **+5** at the top of this bracket. [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), Nameless Knight Set.
::::

::::bracket{#lightning-twin-blades-b-43-57 stage=mid levels="43–57" after=33-yhorm}
- **Attributes:** Dexterity **40**, Vigor **27**, Endurance **20**.
- **Gear check:** **Sharp** Twinblades **+6**, then **+7** in the dungeon. [Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye) and [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring) beside the first two rings.
::::

::::bracket{#lightning-twin-blades-b-58-72 stage=mid levels="58–72" after=41-castle-1}
- **Attributes:** Faith **20**, Endurance **22**, Vigor **28**. Faith does nothing yet. It pays off at 30.
- **Gear check:** Twinblades **+8**, and **+10** in the first half of the castle. [Ring of Favor](db:rings/ring-ring-of-favor) and [Prisoner's Chain](db:rings/ring-prisoners-chain) on.
::::

::::bracket{#lightning-twin-blades-b-73-87 stage=mid levels="73–87" after=49-infusions}
- **Attributes:** Faith **30**, Endurance **25**, Vitality **12**.
- **Gear check:** Twinblades **+10**, Saint's Talisman **+6** or more, Lightning Blade attuned at the end.
::::

::::bracket{#lightning-twin-blades-b-88-107 stage=late levels="88–107" after=68-kiln}
- **Attributes:** Vigor **38**, Endurance **33**, Vitality **14**. Your damage is done, so all of this keeps you alive.
- **Gear check:** Talisman **+10**, Slave Knight Set, [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3).
::::

::::bracket{#lightning-twin-blades-b-108-122 stage=late levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Attunement **18**, Vigor **44**, Vitality **17**. The three slots hold Lightning Blade and Sacred Oath.
- **Gear check:** the same blades and rings. A stock of resins from the first playthrough.
::::

::::bracket{#lightning-twin-blades-b-123-137 stage=late levels="123–137" after=90-r2-kiln}
- **Attributes:** Faith **40** for a stronger buff, Endurance **38**.
- **Gear check:** everything at its limit. Load still under 70%.
::::

::::bracket{#lightning-twin-blades-b-138-152 stage=late levels="138–152" after=100-r3-kiln}
- **Attributes:** Faith **50**, Endurance **40**, Vigor **47**.
- **Gear check:** Darkmoon Blade beside Lightning Blade. The other rings stay.
::::

::::loot{#lightning-twin-blades-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards. Two make +1.
- **Equip if found:** nothing beats your starting blades. The **Longbow** helps to pull enemies.
- **Swap when:** nothing. Leave the **Claymore** and the **Uchigatana** in your bag.
- **Keep:** the 2 **Gold Pine Resin**. Your blades burn, so they can't use them until later.
::::

::::loot{#lightning-twin-blades-loot-2 from=06-settlement-1 to=13-sage}
- **Look for:** the [Sharp Gem](step:06-settlement-1-bridge) from the shining lizard. It is meant for your blades. Shards take them to +3.
- **Equip if found:** [Chloranthy Ring](step:08-settlement-3-chloranthy).
- **Swap when:** never for the second pair of [Sellsword Twinblades](step:12-woods-coal). They are the same as yours.
- **Keep:** the [Saint's Talisman](step:07-settlement-2-tunnel) and the [4 Human Pine Resin](step:08-settlement-3-roof).
::::

::::loot{#lightning-twin-blades-loot-3 from=14-cathedral-1 to=21-before-catacombs}
- **Look for:** Large Titanite Shards for +4 to +6.
- **Equip if found:** [Lloyd's Sword Ring](step:14-cathedral-1-balcony), [Life Ring](step:18-farron-1-shop), and the [Nameless Knight Set](step:18-farron-1-flame3) if you stay under 70%.
- **Swap when:** the Nameless Knight Set is yours. It weighs three more than your clothes and stops more.
- **Keep:** the [6 Gold Pine Bundles](step:18-farron-1-crab).
::::

::::loot{#lightning-twin-blades-loot-4 from=22-catacombs to=29-pontiff}
- **Look for:** Large Titanite Shards. The twelve for +6 go into the blades.
- **Equip if found:** [Pontiff's Right Eye](step:24-irithyll-gate-beast), the best ring for long combos. [Carthus Milkring](step:22-catacombs-milkring) until your Dexterity is 40.
- **Swap when:** the Right Eye is yours. It takes the Milkring's place, or an empty one.
- **Leave:** [Carthus Bloodring](db:rings/ring-carthus-bloodring). 30% more damage taken is too much without a shield. Use the Rouge if you like: it bleeds as a resin does.
::::

::::loot{#lightning-twin-blades-loot-5 from=30-dungeon-1 to=38-sirris-duel}
- **Look for:** 2 Titanite Chunks in the dungeon for +7.
- **Equip if found:** [Ring of Favor](step:34-anor-londo-1-beasts) in place of Lloyd's Sword Ring.
- **Swap when:** nothing. The **Washing Pole** and the **Murakumo** are for the collection.
- **Keep:** the [Lightning Blade](step:31-dungeon-2-lift) miracle, and the **Lightning Gem**. Your blades stay Sharp: a Lightning infusion shows 408 instead of 369 at the end, but then takes no buff.
::::

::::loot{#lightning-twin-blades-loot-6 from=39-garden to=50-spells-1}
- **Look for:** Titanite Chunks. Twelve and one **Titanite Slab** finish the blades. The next ones go into the talisman.
- **Equip if found:** [Prisoner's Chain](step:40-untended-trade) in place of the Life Ring.
- **Swap when:** nothing. The [Gotthard Twinswords](step:43-archives-1-key) show the same attack as your blades. Change only for the look: they need 12 Strength and all their titanite.
- **Leave:** the [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring). It makes every blow hurt you 10% more.
::::

::::loot{#lightning-twin-blades-loot-7 from=51-ariandel-1 to=62-gael}
- **Look for:** spare Slabs. One goes into the talisman.
- **Equip if found:** [Slave Knight Set](step:52-ariandel-2-talons), [Ring of Favor+3](step:56-dreg-2-favor), [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** you own them. All three stay on to the end.
- **For one fight:** [Ring of Steel Protection+3](step:56-dreg-2-steel) instead of Pontiff's Right Eye, if plain blows keep killing you.
::::

::::loot{#lightning-twin-blades-loot-8 from=63-farm-knights to=69-before-ng}
- **Look for:** [Sacred Oath](step:63-farm-knights-offer). You can cast it from 18 Attunement.
- **Equip if found:** nothing new.
- **Swap when:** nothing.
- **Buy before you leave:** 10 **Charcoal Pine Resin** and a few **Gold Pine Resin**. The Handmaid loses her stock when the next journey starts.
::::

::::loot{#lightning-twin-blades-loot-9 from=70-r2-start to=90-r2-kiln}
- **Look for:** nothing you must have. The +1 rings are weaker than your +3 ones.
- **Equip if found:** [Life Ring+2](db:rings/ring-life-ring-plus-2) in place of Pontiff's Right Eye, if you want more health.
- **Swap when:** a boss resists lightning: put on the resin named in the late play notes.
- **Keep:** [Darkmoon Blade](step:87-r2-farm-silver-offer) for the third playthrough.
::::

::::loot{#lightning-twin-blades-loot-10 from=91-r3-start to=100-r3-kiln}
- **Look for:** only the rings the route collects.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life) in place of a ring you no longer feel.
- **Swap when:** nothing. The build is finished.
::::

::::note{#lightning-twin-blades-note-both-blades for=01-cemetery-boss}
**Tap Y** to draw both blades before you go in. In one hand you leave half the damage behind.
::::

::::note{#lightning-twin-blades-note-gate for=05-vordt-boss}
Your blades burn, so they take no resin. Keep the **2 Gold Pine Resin**. He shrugs off a third of each cut, but his health is low.
::::

::::note{#lightning-twin-blades-note-sharp-gem for=06-settlement-1-bridge}
Keep the lizard's **Sharp Gem**. It goes on your blades later.
::::

::::note{#lightning-twin-blades-note-talisman for=07-settlement-2-tunnel}
Keep the **Saint's Talisman**, but don't wear it yet. It carries your lightning later.
::::

::::note{#lightning-twin-blades-note-demon for=08-settlement-3-demon}
Your burning blades do little here. Let your partner do the work.
::::

::::note{#lightning-twin-blades-note-resin for=08-settlement-3-roof}
Save the **4 Human Pine Resin** for a later boss that is weak to dark.
::::

::::note{#lightning-twin-blades-note-tree for=09-greatwood-boss}
Fire and cuts are both right here. Use the blades as they are.
::::

::::note{#lightning-twin-blades-note-shards for=10-shrine-1-andre}
All shards go into your blades. They already burn, so the demon's Fire Gem is spare.
::::

::::note{#lightning-twin-blades-note-stray for=19-farron-2-demon}
Only half of your burning blades counts here. If you have the **Longbow**, shoot from the stairs.
::::

::::note{#lightning-twin-blades-note-wolnir for=23-wolnir-boss}
He resists both cuts and fire, so this takes longer than usual.
::::

::::note{#lightning-twin-blades-note-beast for=24-irithyll-gate-beast}
Your blades are Sharp now, so put **Charcoal Pine Resin** on them.
::::

::::note{#lightning-twin-blades-note-demon-king for=26-lake-2-boss}
Use the Sharp blades, with **Gold Pine Resin** or a Bundle if you have one. No Charcoal. Still on fire? Leave this fight for later.
::::

::::note{#lightning-twin-blades-note-pontiff for=29-pontiff-boss}
No resin needed: plain cuts work well.
::::

::::note{#lightning-twin-blades-note-chunks for=30-dungeon-1-giant}
Both **Titanite Chunks** from this room go into your blades. They make **+7**.
::::

::::note{#lightning-twin-blades-note-gold for=31-dungeon-2-dusk}
Give the **Xanthous Ashes** to the Shrine Handmaid on your next visit. She then sells **Gold Pine Resin** without limit, for 1,000 souls.
::::

::::note{#lightning-twin-blades-note-miracle for=31-dungeon-2-lift}
[Lightning Blade](db:spells/spell-lightning-blade) is the miracle this build is made for. You can cast it at **30 Faith**.
::::

::::note{#lightning-twin-blades-note-slab for=31-dungeon-2-siegward}
This **Titanite Slab** is for your blades, once they are at +9.
::::

::::note{#lightning-twin-blades-note-aldrich for=36-aldrich-boss}
**Charcoal Pine Resin** on the blades.
::::

::::note{#lightning-twin-blades-note-dancer for=37-dancer-boss}
**Human Pine Resin** on the blades. This is what you saved it for.
::::

::::note{#lightning-twin-blades-note-dark-resin for=39-garden-pool}
Save the **Human Pine Resin** you find here. A later boss is weak to dark in its second half.
::::

::::note{#lightning-twin-blades-note-garden for=39-garden-boss}
**Gold Pine Resin** on the blades. No other boss is this weak to lightning.
::::

::::note{#lightning-twin-blades-note-champion for=40-untended-boss}
**Gold Pine Resin** on the blades.
::::

::::note{#lightning-twin-blades-note-armour for=42-castle-2-boss}
**Charcoal Pine Resin** on the blades. Lightning and dark are wasted here.
::::

::::note{#lightning-twin-blades-note-princes for=45-princes-boss}
**Gold Pine Resin** for the elder. The younger is soft to plain cuts.
::::

::::note{#lightning-twin-blades-note-storm for=47-peak-2-boss}
**Gold Pine Resin** for the first half only. For the second, **Human Pine Resin**: the rider takes off **83%** of lightning.
::::

::::note{#lightning-twin-blades-note-lightning-gem for=49-infusions-gems}
Don't put the **Lightning Gem** on your blades. They would show more attack, but take no miracle and no resin.
::::

::::note{#lightning-twin-blades-note-cold for=51-ariandel-1-ready}
The Bundles work on your blades, but not together with your miracle.
::::

::::note{#lightning-twin-blades-note-gravetender for=53-gravetender-boss}
Leave the miracle. Use **Charcoal Pine Resin** here.
::::

::::note{#lightning-twin-blades-note-friede for=54-friede-boss}
Cast [Lightning Blade](db:spells/spell-lightning-blade) before you go down. It counts most in the second part.

:::plan
Cast it again while she stands up for the third part, from a safe distance.
:::
::::

::::note{#lightning-twin-blades-note-demons for=57-demon-prince-boss}
Your cuts are the best kind here. The miracle still adds something, fire nothing.
::::

::::note{#lightning-twin-blades-note-midir for=60-midir-boss}
Your worst fight. He takes off more than half of your cuts and 61% of lightning. It is long, and you can leave it until you're stronger.

:::plan
Your blades are short, so stay at the head. Two cuts, then out.
:::
::::

::::note{#lightning-twin-blades-note-halflight for=61-halflight-boss}
Cast [Lightning Blade](db:spells/spell-lightning-blade). Lightning is his weak point.
::::

::::note{#lightning-twin-blades-note-gael for=62-gael-boss}
He takes off about 40% of everything. The miracle still adds a bit.
::::

::::note{#lightning-twin-blades-note-oath for=63-farm-knights-offer}
Keep [Sacred Oath](db:spells/spell-sacred-oath). You can attune it beside your miracle from **18 Attunement**.
::::

::::note{#lightning-twin-blades-note-kiln for=68-kiln-boss}
[Lightning Blade](db:spells/spell-lightning-blade), and no Charcoal: fire works worst here.
::::

::::note{#lightning-twin-blades-note-resins for=69-before-ng-check}
Buy about ten **Charcoal Pine Resin** and a few **Human Pine Resin** (**Patches**, 1,500 souls), for bosses that lightning doesn't suit. The Handmaid loses her stock when the next journey starts.
::::

::::note{#lightning-twin-blades-note-r2-start for=70-r2-start-boss}
[Lightning Blade](db:spells/spell-lightning-blade) before you pull the sword out.
::::

::::note{#lightning-twin-blades-note-r2-gate for=71-r2-high-wall-boss}
**Human Pine Resin** is better than your miracle here. He is weak to dark and shrugs off a third of each cut.
::::

::::note{#lightning-twin-blades-note-r2-tree for=72-r2-settlement-boss}
Leave the miracle and use **Charcoal Pine Resin**. Fire does by far the most.
::::

::::note{#lightning-twin-blades-note-r2-watchers for=75-r2-farron-boss}
[Lightning Blade](db:spells/spell-lightning-blade). Lightning is their weak point.
::::

::::note{#lightning-twin-blades-note-r2-goblet for=77-r2-catacombs-boss}
Lightning is poor here. **Charcoal Pine Resin** loses less.
::::

::::note{#lightning-twin-blades-note-r2-lord for=80-r2-anor-londo-boss}
**Charcoal Pine Resin** instead of the miracle.
::::

::::note{#lightning-twin-blades-note-r2-dancer for=81-r2-castle-dancer}
**Human Pine Resin**, or the miracle if you have none left.
::::

::::note{#lightning-twin-blades-note-r2-king for=81-r2-castle-king}
[Lightning Blade](db:spells/spell-lightning-blade). Lightning hurts him most.
::::

::::note{#lightning-twin-blades-note-r2-champion for=81-r2-castle-champion}
[Lightning Blade](db:spells/spell-lightning-blade). Cast it before you enter the arena.
::::

::::note{#lightning-twin-blades-note-r2-armour for=81-r2-castle-armour}
**Charcoal Pine Resin**. The armour takes off **72%** of lightning.
::::

::::note{#lightning-twin-blades-note-r2-princes for=82-r2-archives-boss}
[Lightning Blade](db:spells/spell-lightning-blade) for the elder. The younger is soft to plain cuts.
::::

::::note{#lightning-twin-blades-note-r2-storm for=82-r2-archives-storm}
[Lightning Blade](db:spells/spell-lightning-blade) for the mount, **Human Pine Resin** for the rider.
::::

::::note{#lightning-twin-blades-note-r2-sister for=83-r2-ariandel-boss}
[Lightning Blade](db:spells/spell-lightning-blade). It counts most in part two.
::::

::::note{#lightning-twin-blades-note-r2-spear for=85-r2-ringed-spear}
[Lightning Blade](db:spells/spell-lightning-blade). Lightning is his weak point.
::::

::::note{#lightning-twin-blades-note-darkmoon for=87-r2-farm-silver-offer}
[Darkmoon Blade](db:spells/spell-darkmoon-blade) works with your **30 Faith**. In the third journey it is your answer to bosses that resist lightning.
::::

::::note{#lightning-twin-blades-note-r3-tree for=92-r3-settlement-tree}
**Charcoal Pine Resin**, if you have any left. Otherwise [Lightning Blade](db:spells/spell-lightning-blade).
::::

::::note{#lightning-twin-blades-note-r3-goblet for=94-r3-lake-wolnir}
[Darkmoon Blade](db:spells/spell-darkmoon-blade) here. He resists lightning more.
::::

::::note{#lightning-twin-blades-note-r3-lord for=95-r3-irithyll-aldrich}
**Charcoal Pine Resin**, or [Lightning Blade](db:spells/spell-lightning-blade). No Darkmoon Blade: he resists magic most.
::::

::::note{#lightning-twin-blades-note-r3-king for=96-r3-castle-oceiros}
[Lightning Blade](db:spells/spell-lightning-blade). Lightning hurts him most, and he resists magic.
::::

::::note{#lightning-twin-blades-note-r3-armour for=96-r3-castle-armour}
[Darkmoon Blade](db:spells/spell-darkmoon-blade). Lightning is wasted here.
::::

::::note{#lightning-twin-blades-note-r3-princes for=97-r3-peak-princes}
[Lightning Blade](db:spells/spell-lightning-blade) for the elder. Magic is poor against the younger.
::::

::::note{#lightning-twin-blades-note-r3-storm for=97-r3-peak-king}
[Lightning Blade](db:spells/spell-lightning-blade) for the mount, [Darkmoon Blade](db:spells/spell-darkmoon-blade) for the rider.
::::

:::step{#lightning-twin-blades-sharpen kind=prep priority=recommended est=4m after=23-wolnir-hand-in at="Andre, Firelink Shrine" learn="hb:06-infusions#buffs-and-resins" grants="Blades that take resins, and more damage with every point of Dexterity" ifSkipped="Your blades keep burning. The boss of the Demon Ruins then takes almost nothing from half your damage"}
### Turn the blades from fire to sharp
1. Check that you have **30 Dexterity**. A few points less is fine.
2. Bring the **Sellsword Twinblades** to **+5**. That takes six Large Titanite Shards in all.
3. Ask **Andre** to infuse them with a **Sharp Gem**. You hold up to two: from the lizard in the settlement and from the Catacombs.
4. The number falls from about **258 to 236**. That is right. With a resin you're ahead, and from +7 on you're ahead without one.
5. Put **Charcoal Pine Resin** (500 souls) in an item slot.

The gem isn't wasted: this counts as your Sharp infusion for the achievement.

Done when: the blades are **Sharp**. No gem? Keep them on fire, leave the Demon Ruins for later and ask again when you find one.
:::

:::step{#lightning-twin-blades-lightning kind=prep priority=required est=6m after=49-infusions-all at="Andre and a bonfire" learn="hb:07-magic#slots-and-focus,hb:04-embers#splitting-the-flasks" grants="Lightning on both blades whenever you want it"}
### Put lightning on both blades
1. Reach **30 Faith**. The route has given you the souls by now.
2. Bring the **Saint's Talisman** as far as your titanite goes, best to **+10**. The better the talisman, the stronger the buff. The twinblades come first.
3. At a bonfire, choose **Attune Spell** and take [Lightning Blade](db:spells/spell-lightning-blade).
4. Ask **Andre** to turn one or two flasks into **Ashen Estus**.
5. Hold the blades in the right hand and the talisman in the left. Press **LB** to cast, then **tap Y** to draw both blades.

Short of Faith? Go on with **Gold Pine Resin**. It does the same job for a while.

Done when: both blades glow, or you have ten **Gold Pine Resin** and know which level is missing.
:::
