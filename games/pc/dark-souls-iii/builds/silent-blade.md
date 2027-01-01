---
id: silent-blade
title: "Silent blade"
summary: "You walk up unheard, stab from behind and walk on. One stab kills most ordinary enemies, and knights take two. Bosses rarely show their back, so there you poke with a long thin sword and parry where you can. Strong in the levels, modest against bosses."
online: "About level 43, with Spook, Hidden Body and the silent ring"
sources:
  - { title: "Rashtor the Aged Knight, Fextralife (Spook or Hidden Body with the silent ring)", url: "https://darksouls3.wiki.fextralife.com/Rashtor+The+Aged+Knight" }
  - { title: "Hidden Body in the single-player game, Steam discussion", url: "https://steamcommunity.com/app/374320/discussions/0/361787186426231347" }
  - { title: "Hornet Ring, Fextralife. The fire dagger plan is ours, calculated from game data and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Hornet+Ring" }
stages:
  - { id: early, title: "Soft shoes", from: "level 10" }
  - { id: mid, title: "Unseen", from: "level 43" }
  - { id: late, title: "The hornet", from: "level 88" }
goals:
  - id: silent-blade-dagger-goal
    kind: item
    target: "A **Dagger** with your **Fire Gem** on it"
    by: "03-high-wall-1"
    unlocks: "One stab kills nearly every hollow on the wall"
    steps: [silent-blade-dagger]
  - id: silent-blade-unseen
    kind: other
    target: "[Hidden Body](db:spells/spell-hidden-body) and 15 Intelligence"
    by: "22-catacombs"
    unlocks: "Walking up to enemies that would otherwise see you"
  - id: silent-blade-ring-goal
    kind: item
    target: "[Slumbering Dragoncrest Ring](db:rings/ring-slumbering-dragoncrest-ring)"
    by: "22-catacombs"
    unlocks: "Silent steps without a spell"
    steps: [silent-blade-silent-ring]
  - id: silent-blade-dex-40
    kind: other
    target: "Dexterity 40"
    by: "42-castle-2"
    unlocks: "The Sharp Estoc's real strength against bosses"
  - id: silent-blade-hornet
    kind: item
    target: "[Hornet Ring](db:rings/ring-hornet-ring)"
    by: "41-castle-1"
    unlocks: "Stronger stabs from behind and after a parry"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Dagger**, Fire (5 Strength, 9 Dexterity)", via: "step:silent-blade-dagger", fallback: "The **Estoc** you start with. Its stab from behind does less than half as much" }
      - { stage: mid, item: "**Dagger**, Fire, +5 to +10", via: "step:22-catacombs-milkring", fallback: "The same dagger, one or two steps lower" }
      - { stage: late, item: "**Dagger**, Fire, +10", via: "step:47-peak-2-shop", fallback: "The same dagger at +9" }
  - slot: Boss weapon
    tiers:
      - { stage: early, item: "**Estoc**, plain, then Fire, then Sharp", via: "step:silent-blade-estoc", fallback: "The plain Estoc with resins" }
      - { stage: mid, item: "**Estoc**, Sharp, with resins", via: "step:silent-blade-sharp", fallback: "The Fire Estoc, except against bosses that shrug off fire" }
      - { stage: late, item: "**Estoc**, Sharp, +10", via: "step:47-peak-2-shop", fallback: "The same sword at +9" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "**Target Shield** for parries, **Sorcerer's Staff** behind it", via: "You start with both", fallback: "Nothing" }
      - { stage: mid, item: "**Target Shield** and **Sorcerer's Staff**", via: "You start with both", fallback: "Nothing" }
      - { stage: late, item: "**Target Shield** and **Sorcerer's Staff**", via: "You start with both", fallback: "Nothing" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Assassin** clothes you start in. They are for looks: clothes don't hide you in this game", via: "You wear them", fallback: "Anything under 70% load" }
      - { stage: mid, item: "**Nameless Knight Set**, with no bow equipped", via: "step:18-farron-1-flame3", fallback: "The Assassin clothes" }
      - { stage: late, item: "**Slave Knight Set**", via: "step:52-ariandel-2-talons", fallback: "Nameless Knight Set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring), [Life Ring](db:rings/ring-life-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "[Slumbering Dragoncrest Ring](db:rings/ring-slumbering-dragoncrest-ring), [Hornet Ring](db:rings/ring-hornet-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring), [Ring of Favor](db:rings/ring-ring-of-favor)", via: "step:silent-blade-silent-ring", fallback: "[Chloranthy Ring](db:rings/ring-chloranthy-ring) or [Life Ring](db:rings/ring-life-ring) in any free place" }
      - { stage: late, item: "[Slumbering Dragoncrest Ring](db:rings/ring-slumbering-dragoncrest-ring), [Hornet Ring](db:rings/ring-hornet-ring), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Prisoner's Chain](db:rings/ring-prisoners-chain)", via: "step:40-untended-outside", fallback: "The plain version of each ring" }
  - slot: Spells
    tiers:
      - { stage: early, item: "[Spook](db:spells/spell-spook)", via: "You start with it", fallback: "Nothing" }
      - { stage: mid, item: "[Hidden Body](db:spells/spell-hidden-body) and [Spook](db:spells/spell-spook)", via: "step:20-watchers-orbeck", fallback: "[Spook](db:spells/spell-spook) alone" }
      - { stage: late, item: "[Hidden Body](db:spells/spell-hidden-body) and [Spook](db:spells/spell-spook)", via: "step:20-watchers-orbeck", fallback: "[Spook](db:spells/spell-spook) alone" }
---

::::play{#silent-blade-play}
- **The idea:** enemies notice you by sight and by sound. You take away both, walk round behind them and press **RB**.
- **Why a dagger:** every weapon can stab from behind, but a dagger's stab does about **four times** its normal hit. An Estoc's does twice.
- **Why fire:** a Fire Dagger is the strongest one for a stab from the first hour to the last, whatever your stats are.
- **Start:** choose the class **Assassin** and the burial gift **Fire Gem**. You begin with the spell for silent steps, a sword for bosses and a small shield that parries.
- **There is no sneaking stance** in this game. Push the left stick only a little to walk. Enemies also don't take extra damage because they haven't seen you. It is the stab that hurts.
- **Load:** stay under 70%. With 10 Vitality that is 35 weight for everything you wear and hold.
- **What can't be stabbed in the back:** dogs, slimes, mimics, crabs, giants, demons, the big brutes with saws and pots, the black masses that burst from hollows, and nearly every boss.
- **Bosses you can stab in the back:** :spoiler[the Abyss Watchers, the Deacons, Sister Friede and Halflight], and every human invader.
- **Bosses you can parry:** :spoiler[Iudex Gundyr, the Abyss Watchers, Pontiff Sulyvahn and Champion Gundyr]. Hold the **Dagger** for the stab that follows.
- **All other bosses:** the **Estoc**, a resin and patience. You stay at their back anyway, as that is the safe place.
- **Honest warning:** this is a build for the fun of the levels, not for fast boss fights. Your health is average and your boss damage is a little under that of other builds. The numbers are calculated, not played.
::::

::::play{#silent-blade-play-early stage=early}
- **Hotbar:** right hand **Dagger**, then **Estoc**. Left hand **Target Shield**, then **Sorcerer's Staff**. [Spook](db:spells/spell-spook) is your one spell.
- **The stab:** stand close behind a human-sized enemy, stand still for a moment, press **RB**. If you get a normal cut, you were too far away or too much to the side.
- **In a fight:** look first. Who stands alone, and which way does he face? Cast Spook round a corner, walk up, stab. It lasts **20 seconds**.
- **Seen anyway?** Step back to a doorway. Roll past one big swing and you stand behind him again. Or swap to the Estoc and poke.
- **Groups:** never walk into the middle. Stab the last one in the row, back off, wait until the others turn away.
- **Positioning and defence:** alone against one enemy, never between two. You can't be hurt during the stab, only as it ends.
- **Bosses:** Fire Dagger on the first ones, Estoc as soon as it burns too. At :spoiler[the Curse-rotted Greatwood] fire is the best you can have.
- **Focus:** split your flasks, one or two for focus. Spook costs 15. It also takes away the damage from falls, but a drop that would kill you still does.
- **Watch out for:** dogs. They turn quickly and can't be stabbed. Kill them first, with the Estoc.
::::

::::play{#silent-blade-play-mid stage=mid}
- **Hotbar:** the same four things. Spells: [Hidden Body](db:spells/spell-hidden-body) and [Spook](db:spells/spell-spook). Item slots: Estus, **Gold** and **Charcoal Pine Resin**.
- **Hidden Body:** enemies see only a tenth as far for **15 seconds**. Cast it just before you step into view, not in the corridor before. It costs 25 focus.
- **The silent ring** does the work of Spook all day. Keep Spook for long falls.
- **In a fight:** cast, walk round, stab, step back into cover. The enemy falls down. If he lives, walk behind him while he gets up and stab again.
- **Knights:** the tall ones from here on need two stabs. Never try a third while his friend is awake.
- **Full health matters:** [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring) adds 10% only while you are unhurt. A sneak attack nearly always is.
- **Positioning and defence:** you have no heavy shield. When a plan fails, leave by the way you came.
- **Bosses:** Sharp **Estoc** with a resin. **Gold** for most, **Charcoal** for :spoiler[Aldrich and Dragonslayer Armour], **Human Pine** for :spoiler[the Dancer]. Take the silent ring off and put on the [Chloranthy Ring](db:rings/ring-chloranthy-ring): no boss cares about your footsteps.
- **Watch out for:** never put a resin on the burning Dagger. It can't take one.
::::

::::play{#silent-blade-play-late stage=late}
- **Hotbar:** Dagger +10, Estoc +10, shield, staff. Most flasks as Estus, three for focus.
- **In a fight:** as before, with the [Hornet Ring](db:rings/ring-hornet-ring) on. Players measure about three tenths more damage per stab.
- **The Ringed City's knights** have 2,000 to 3,300 health and shrug off a fifth of each hit. Count on three stabs, and four for the strongest. Walk past those who guard nothing.
- **Positioning and defence:** you have the health for one mistake now, not for a long exchange.
- **Bosses:** :spoiler[Sister Friede] is yours. She goes unseen herself, and when she lands she shows you her back. :spoiler[Halflight] can be stabbed like any person. Against :spoiler[the Demon Prince, Midir and Gael] only the Estoc helps.
- **The worst fight:** :spoiler[Darkeater Midir]. He has very much health, and you have to stand before his head. You can leave him until you're stronger.
- **Second and third playthrough:** the first enemies have far more health, but from Irithyll on little changes. All your tools come with you.
- **Watch out for:** empty resins in a new journey. Bring ten of each kind.
::::

::::bracket{#silent-blade-b-10-21 stage=early levels="10–21" after=05-vordt}
- **Attributes:** Vigor **20**, Endurance **12**. You can hold everything you need from the start.
- **Gear check:** Fire Dagger **+1**, plain Estoc as the second weapon. Spook in its slot.
::::

::::bracket{#silent-blade-b-22-42 stage=early levels="22–42" after=23-wolnir}
- **Attributes:** Vigor **25**, Endurance **18**, Dexterity **18**, Intelligence **15**, Vitality **12**. Have the Intelligence before the Catacombs.
- **Gear check:** Dagger **+3** by the Road of Sacrifices, **+5** at the top. Estoc **+3** and Sharp. [Slumbering Dragoncrest Ring](db:rings/ring-slumbering-dragoncrest-ring) on, [Hidden Body](db:spells/spell-hidden-body) learned.
::::

::::bracket{#silent-blade-b-43-57 stage=mid levels="43–57" after=33-yhorm}
- **Attributes:** Dexterity **29**, Vigor **27**, Endurance **20**.
- **Gear check:** Dagger **+6**, then **+7**. Estoc **+6**. Nameless Knight Set, under 70%.
::::

::::bracket{#silent-blade-b-58-72 stage=mid levels="58–72" after=41-castle-1}
- **Attributes:** Dexterity **40**, Vigor **30**, Endurance **21**.
- **Gear check:** Dagger **+10** and Estoc **+8** by the end of the castle's first half. [Hornet Ring](db:rings/ring-hornet-ring) and [Ring of Favor](db:rings/ring-ring-of-favor) on.
::::

::::bracket{#silent-blade-b-73-87 stage=mid levels="73–87" after=47-peak-2}
- **Attributes:** Vigor **38**, Endurance **28**. Your damage is done for now.
- **Gear check:** both weapons **+10**. Gold and Charcoal Pine Resin in stock.
::::

::::bracket{#silent-blade-b-88-107 stage=late levels="88–107" after=68-kiln}
- **Attributes:** Dexterity **50**, Vigor **42**, Endurance **34**.
- **Gear check:** Slave Knight Set, [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3) for bosses.
::::

::::bracket{#silent-blade-b-108-122 stage=late levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Dexterity **57**, Vigor **46**, Endurance **38**.
- **Gear check:** ten Gold and ten Charcoal Pine Resin brought over.
::::

::::bracket{#silent-blade-b-123-137 stage=late levels="123–137" after=90-r2-kiln}
- **Attributes:** Vigor **50**, Dexterity **60**, Endurance **40**, Vitality **18**.
- **Gear check:** nothing new. Load under 70%.
::::

::::bracket{#silent-blade-b-138-152 stage=late levels="138–152" after=100-r3-kiln}
- **Attributes:** Vitality **25**, Attunement **18**, Strength **14**. The third slot has room for [Chameleon](db:spells/spell-chameleon), for fun.
- **Gear check:** nothing left to change.
::::

::::loot{#silent-blade-loot-1 from=00-setup to=05-vordt}
- **Look for:** Titanite Shards. Two make +1, and they go into the Dagger.
- **Equip if found:** nothing beats what you start with.
- **Swap when:** the burning [Dagger](step:silent-blade-dagger) is yours. From then on it leads.
- **Keep:** the 2 **Gold Pine Resin** and the [Longbow](step:03-high-wall-1-right) with its arrows. You can draw it, and you need it once in Farron Keep.
::::

::::loot{#silent-blade-loot-2 from=06-settlement-1 to=13-sage}
- **Look for:** the [Sharp Gem](step:06-settlement-1-bridge) from the shining lizard, and a second [Fire Gem](step:08-settlement-3-demon).
- **Equip if found:** [Chloranthy Ring](step:08-settlement-3-chloranthy).
- **Swap when:** your Estoc burns too. Then it is your boss weapon.
- **Keep:** the [4 Human Pine Resin](step:08-settlement-3-roof) for a later boss, and your **Alluring Skulls**. Many enemies, though not all, walk to the spot where one breaks.
- **Ignore:** the **Brigand Twindaggers**. They stab a little weaker than your Dagger and would need their own titanite.
::::

::::loot{#silent-blade-loot-3 from=14-cathedral-1 to=21-before-catacombs}
- **Look for:** Large Titanite Shards for the Dagger, 12 Titanite Shards for the Estoc.
- **Equip if found:** [Lloyd's Sword Ring](step:14-cathedral-1-balcony), [Life Ring](step:18-farron-1-shop), [Nameless Knight Set](step:18-farron-1-flame3).
- **Swap when:** you own the [silent ring](step:silent-blade-silent-ring). It replaces the Life Ring in the levels.
- **Keep:** the 6 **Gold Pine Bundles** from [the white tree](step:18-farron-1-crab), and the **Golden Scroll**. It brings you your best spell.
::::

::::loot{#silent-blade-loot-4 from=22-catacombs to=29-pontiff}
- **Look for:** Large Titanite Shards. The Dagger gets them first, then the Estoc. Both can be **+6** at the end of Irithyll.
- **Equip if found:** [Carthus Milkring](step:22-catacombs-milkring) in any free place. Its Dexterity helps the Estoc.
- **Swap when:** the Nameless Knight Set leaves you under 70%. Take the bow off for it.
- **Keep:** the [Silvercat Ring](step:24-irithyll-gate-sirris), for the collection. You don't need to wear it: Spook also stops damage from falls.
::::

::::loot{#silent-blade-loot-5 from=30-dungeon-1 to=38-sirris-duel}
- **Look for:** 2 Titanite Chunks in the dungeon. Together they take the Dagger to +7. The [Xanthous Ashes](step:31-dungeon-2-dusk) there let the Handmaid sell **Gold Pine Resin** without limit.
- **Equip if found:** [Ring of Favor](step:34-anor-londo-1-beasts). [Aldrich's Ruby](step:34-anor-londo-1-hall) gives back health with each stab. Wear it in long levels if you like.
- **Swap when:** nothing. **Aldrich's Sapphire** gives back focus instead, if you run dry.
- **Ignore:** Sirris's **Blessed Mail Breaker**. Your Dagger stabs harder.
::::

::::loot{#silent-blade-loot-6 from=39-garden to=50-spells-1}
- **Look for:** Titanite Chunks and slabs. Twelve chunks and one slab finish each weapon. Dagger first.
- **Equip if found:** [Hornet Ring](step:40-untended-outside) at once, and for good. [Prisoner's Chain](step:40-untended-trade) and [Hunter's Ring](step:44-archives-2-rafters) at bosses.
- **Swap when:** you reach the garden's pool. The **Shadow** clothes there suit you, but they only look the part. Keep the heavier set for fights.
- **Keep:** the **Human Pine Resin** from [the pool](step:39-garden-pool). One boss on the mountain is weak to dark.
::::

::::loot{#silent-blade-loot-7 from=51-ariandel-1 to=62-gael}
- **Look for:** nothing you must have.
- **Equip if found:** [Slave Knight Set](step:52-ariandel-2-talons), [Ring of Favor+3](step:56-dreg-2-favor), [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** you own them. All three stay on to the end.
- **Ignore:** the **Aquamarine Dagger** from the Dreg Heap. It would need its own stones, and yours is finished.
::::

::::loot{#silent-blade-loot-8 from=63-farm-knights to=69-before-ng}
- **Look for:** drops. The farms are knights and skeletons, all of them easy to stab in the back.
- **Equip if found:** nothing new.
- **Swap when:** nothing.
- **Buy before you leave:** 10 **Gold Pine Resin** and 10 **Charcoal Pine Resin**. The Handmaid loses that stock when the next journey starts.
::::

::::loot{#silent-blade-loot-9 from=70-r2-start to=90-r2-kiln}
- **Look for:** only what the route collects.
- **Equip if found:** nothing. The [Obscuring Ring](step:76-r2-tongues-offer) sounds right for you, but it only hides you from other players.
- **Swap when:** nothing. Your +3 rings stay better than the +1 rings of this journey.
::::

::::loot{#silent-blade-loot-10 from=91-r3-start to=100-r3-kiln}
- **Look for:** only the rings the route collects.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life) at bosses, in place of the silent ring.
- **Swap when:** nothing. The build is finished.
::::

::::note{#silent-blade-note-class for=01-cemetery-character}
Take the **Assassin** and the **Fire Gem**.
::::

::::note{#silent-blade-note-gundyr for=01-cemetery-boss}
Use the **Estoc** and your **Firebombs**. This is also the best place to learn the parry: his halberd swings can be parried with the **Target Shield**.

:::plan
Try it while your flask is full: **LT** just before the blade arrives. He drops, you walk to his front and press **RB**. Once the black mass breaks out, stop parrying.
:::
::::

::::note{#silent-blade-note-souls for=02-firelink-level}
Keep about **1,000 souls**, not 500: a Dagger for 300 and the smith's fee come before the miracle.
::::

::::note{#silent-blade-note-fire-gem for=02-firelink-smith}
Don't put the **Fire Gem** on the Estoc. The next step gives you a Dagger for it.
::::

::::note{#silent-blade-note-right-tower for=03-high-wall-1-right}
The kneeling hollow is your first good target. Walk up behind it, stand still, **RB**. It should die before it can change. No stab comes? Keep hitting.
Cast [Spook](db:spells/spell-spook) if others are near. Take the **Longbow** too: you can use it.
::::

::::note{#silent-blade-note-plaza for=04-high-wall-2-plaza}
You can stab the winged knight. Count on two or three stabs, so only try if you want the practice. Cast [Spook](db:spells/spell-spook) as it walks away.
::::

::::note{#silent-blade-note-vordt for=05-vordt-boss}
No stabs here: he has no back you can use. **Fire Dagger** in both hands at his hind legs, and your **Firebombs** when he breathes.
The **Gold Pine Resin** doesn't work on the burning Dagger. Save it.
::::

::::note{#silent-blade-note-sharp-gem for=06-settlement-1-bridge}
Keep the **Sharp Gem** from the shining lizard. Your Estoc needs it in Farron Keep.
::::

::::note{#silent-blade-note-settlement-demon for=08-settlement-3-demon}
Your burning Dagger does next to nothing. Use the plain **Estoc** with a **Gold Pine Resin**, and let Siegward do most of it.
::::

::::note{#silent-blade-note-greatwood for=09-greatwood-boss}
You can't stab it from behind, but fire is its worst weakness. Your **Fire Estoc** reaches the sores better than the Dagger.
::::

::::note{#silent-blade-note-andre for=10-shrine-1-andre}
Both weapons burn already, so there is nothing to infuse. Your titanite goes into the **Dagger** first.
::::

::::note{#silent-blade-note-orbeck for=12-woods-orbeck}
This man sells everything that makes you hard to find. Don't lose him: he leaves if he gets no scroll.
::::

::::note{#silent-blade-note-exiles for=12-woods-guards}
Both are people, so both can be stabbed. An arrow splits them.

:::plan
Cast [Spook](db:spells/spell-spook) out of sight and stab the one with the curved sword. Then run, and do it again when they turn back.
:::
::::

::::note{#silent-blade-note-sage for=13-sage-boss}
**Fire Estoc**. Each vanishing act ends with a mage who looks the other way, but a stab in the back isn't possible here.
::::

::::note{#silent-blade-note-deacons for=16-deacons-boss}
The clerics **can** be stabbed in the back. It pays on the red glow when he stands at the edge, and on the leader.

:::plan
In the thick of the crowd, don't try it: the stab takes too long and the others reach you as it ends. Poke with the **Fire Estoc** instead.
:::
::::

::::note{#silent-blade-note-crab for=18-farron-1-crab}
Keep the 6 **Gold Pine Bundles** for boss fights. Your Estoc can take them soon.
::::

::::note{#silent-blade-note-stray-demon for=19-farron-2-demon}
No stab works here and your fire does little. Equip the **Longbow** and bring 60 or more **Standard Arrows**. Wear the Assassin clothes, as the bow is too heavy with the knight's set. It is slow and safe. The Sharp Estoc finishes him.
::::

::::note{#silent-blade-note-scrolls for=20-watchers-orbeck}
Also buy [Hidden Body](db:spells/spell-hidden-body) (**3,000**) as soon as he has the Golden Scroll. You need **15 Intelligence** and the second spell slot you start with.
::::

::::note{#silent-blade-note-watchers for=20-watchers-boss}
One of your best bosses: these men can be parried **and** stabbed in the back. Hold the **Fire Dagger** for that, and the Estoc with a **Gold Pine Bundle** for the rest.

:::plan
1. While the red-eyed one fights the main one, walk behind your target and stab.
2. In the second half he is alone. Parry the single cuts, never the long slide.
3. Can't get the timing? Poke once or twice after each leap.
:::
::::

::::note{#silent-blade-note-teacher for=21-before-catacombs-spells}
Your next step buys four more spells for his first gift. Do that one **first** if your souls don't reach for both.
::::

::::note{#silent-blade-note-catacombs for=22-catacombs-way-in}
Skeletons and swordsmen all have a back. With the silent ring and [Hidden Body](db:spells/spell-hidden-body) you can clear whole rooms. A stabbed skeleton may still stand up once more.
::::

::::note{#silent-blade-note-second-sharp for=22-catacombs-tome}
You have no use for this second **Sharp Gem**. Keep it for the infusions.
::::

::::note{#silent-blade-note-wolnir for=23-wolnir-boss}
No back, and fire does little. Plain **Sharp Estoc**, no resin.

:::plan
Only the bracelets count.
:::
::::

::::note{#silent-blade-note-bridge-beast for=24-irithyll-gate-beast}
It can't be stabbed, but fire works well: Estoc with **Charcoal Pine Resin**, or the Fire Dagger when you stand at its flank.
::::

::::note{#silent-blade-note-rival for=24-irithyll-gate-rival}
He is a person, so he has a back. While he fights Sirris, walk behind him with the **Fire Dagger** and press **RB**.
::::

::::note{#silent-blade-note-hall-demon for=25-lake-1-demon}
Leave the fire. **Sharp Estoc**, with Gold Pine Resin if you have some to spare.
::::

::::note{#silent-blade-note-demon-king for=26-lake-2-boss}
**Sharp Estoc** with **Gold Pine Resin**. Never fire, and no stabs here.
::::

::::note{#silent-blade-note-street for=27-irithyll-1-street}
These knights are made for you. They patrol, and most walk alone for a while. One stab nearly kills them, the second surely does.

:::plan
Cast [Hidden Body](db:spells/spell-hidden-body) when one turns away. Don't shoot, as the others come too.
:::
::::

::::note{#silent-blade-note-manor for=28-irithyll-2-hall}
Silver knights have about 1,000 health, so count on two stabs. Hidden Body works even on the archer.
::::

::::note{#silent-blade-note-pontiff for=29-pontiff-boss}
He has no back you can use, but he takes more from thrusts and his first lunge can be parried. **Sharp Estoc** with **Gold** or **Charcoal Pine Resin**.

:::plan
Start with the Dagger and shield for the parry on the lunge. After that swap to the Estoc and hit from behind while he follows your helper.
:::
::::

::::note{#silent-blade-note-jailers for=30-dungeon-1-first-cells}
The jailers only hurt you while they **look at you**. Silent ring, Hidden Body, one stab, sometimes a second. This is where the build feels best.
::::

::::note{#silent-blade-note-chunks for=30-dungeon-1-giant}
Both **Titanite Chunks** go into the Dagger: +7. Kill the giant with your **Longbow**.
::::

::::note{#silent-blade-note-slab for=31-dungeon-2-siegward}
Save the **Titanite Slab** for the Dagger.
::::

::::note{#silent-blade-note-big-hands for=32-capital-eleonora}
They can't be stabbed. Estoc with **Charcoal Pine Resin**, one at a time. The silent ring lets you reach the sleepers without waking them.
::::

::::note{#silent-blade-note-yhorm for=33-yhorm-boss}
Leave your blades. The sword by his throne does the work.
::::

::::note{#silent-blade-note-beasts for=34-anor-londo-1-beasts}
No stabs. **Charcoal Pine Resin** on the Estoc. Your silent ring helps you wake only one of them.
::::

::::note{#silent-blade-note-aldrich for=36-aldrich-boss}
He can't be stabbed or parried. Estoc with **Charcoal Pine Resin**: fire is his weakness.
::::

::::note{#silent-blade-note-dancer for=37-dancer-boss}
Her back is the safe place, but the stab doesn't exist for her. Dark hurts her most: put **Human Pine Resin** on the Estoc. You have four from the village. Two pokes, then move.
::::

::::note{#silent-blade-note-duel for=38-sirris-duel-duel}
He is a person. Let Sirris hold his eyes, then stab him from behind with the **Fire Dagger**.
::::

::::note{#silent-blade-note-resin for=39-garden-pool}
Keep this **Human Pine Resin** for a boss on the dragons' mountain.
::::

::::note{#silent-blade-note-garden for=39-garden-boss}
Estoc with **Gold Pine Resin**. He takes four tenths more from lightning. No stab, no parry.
::::

::::note{#silent-blade-note-champion for=40-untended-boss}
You can parry him, and it is worth more than anything else you can do. **Fire Dagger** and **Target Shield**.

:::plan
1. Parry the halberd swings, never the kick or the shoulder.
2. No luck with it? Estoc with **Gold Pine Resin**, one or two pokes after the long overhead swing.
:::
::::

::::note{#silent-blade-note-hornet for=40-untended-outside}
The [Hornet Ring](db:rings/ring-hornet-ring) is the best ring in the game for you. Put it on here. The Black Knights on the path can be stabbed.
::::

::::note{#silent-blade-note-gate for=41-castle-1-gate}
All three knights can be stabbed. Lothric Knights have about 1,100 health here, so count on two stabs each.
::::

::::note{#silent-blade-note-castle-chunks for=41-castle-1-feeder}
**Titanite Chunks** go into the Dagger until it is +9, then Siegward's slab. After that the Estoc.
The black mass has no back. Keep away from it and throw fire.
::::

::::note{#silent-blade-note-armour for=42-castle-2-boss}
Your hardest match in the castle: it resists thrusts and lightning, and no stab works. Estoc with **Charcoal Pine Resin**, or the Fire Dagger after a slam. Take the helper.
::::

::::note{#silent-blade-note-second-slab for=43-archives-1-lever2}
This **Titanite Slab** is for the Estoc.
::::

::::note{#silent-blade-note-princes for=45-princes-boss}
**Gold Pine Resin** for the elder. No stab from behind exists here, but his back is where you want to be.

:::plan
In the second half poke at the younger one on his back. Plain thrusts hurt him most.
:::
::::

::::note{#silent-blade-note-mountain for=47-peak-2-ashes}
Snake men can be stabbed, the two huge ones only after a parry. Let Hawkwood draw them, then walk behind.
::::

::::note{#silent-blade-note-nameless for=47-peak-2-boss}
**Gold Pine Resin** on the Estoc for the first half. For the second, **Human Pine Resin**: he shrugs off lightning and is weak to dark.
::::

::::note{#silent-blade-note-hawkwood for=48-dragon-duel-fight}
A person again, and a parry or a stab from behind takes a big piece of him. **Fire Dagger** and **Target Shield**.
::::

::::note{#silent-blade-note-infusions for=49-infusions-all}
**Fire** and **Sharp** are done already if you turned your Estoc in Farron Keep. Put the others on a **second** dagger, never on yours.
::::

::::note{#silent-blade-note-shelf for=50-spells-1-orbeck}
You own the first four spells, the silent ring and **Hidden Body** already, so the list is **11,000** cheaper.
::::

::::note{#silent-blade-note-library for=52-ariandel-2-library}
He is a person. After a missed swing his back is open for the **Fire Dagger**.
::::

::::note{#silent-blade-note-gravetender for=53-gravetender-boss}
Kill the small wolves with the Estoc first. Then save a **Charcoal Pine Resin** for :spoiler[the great wolf]. He has no back you can use.
::::

::::note{#silent-blade-note-friede for=54-friede-boss}
A duel between two assassins. She **can** be stabbed in the back in her first and last part.

:::plan
1. **Part 1:** when she leaps out of hiding and misses, she shows her back. Walk up, **Fire Dagger**, **RB**.
2. **Part 2:** Estoc with **Gold Pine Resin** at the giant's back. He can't be stabbed.
3. **Part 3:** the same as the first, but only after a long combo or a big landing. Don't chase her.
:::
::::

::::note{#silent-blade-note-demon-prince for=57-demon-prince-boss}
Estoc with **Gold Pine Resin**. Never fire, and no stabs. Call one helper.
::::

::::note{#silent-blade-note-ringed for=58-ringed-1-streets}
Ringed Knights have 2,000 health and more. Count on three stabs each, with Hidden Body renewed between them. Walk past the ones that guard nothing.
::::

::::note{#silent-blade-note-midir-bridge for=60-midir-bridge}
No stab here. Plain Estoc: he shrugs off most lightning.
::::

::::note{#silent-blade-note-twin-blades for=60-midir-twin-blades}
He can be stabbed. Cast [Hidden Body](db:spells/spell-hidden-body) behind the statue and go round him.
::::

::::note{#silent-blade-note-midir for=60-midir-boss}
Your worst fight. Use the plain Estoc: he shrugs off most lightning, so a **Gold Pine Resin** adds only a little. You can leave him until you're stronger.

:::plan
Only the head. Two pokes, then out. If he breaks down, run to his head and press **RB**.
:::
::::

::::note{#silent-blade-note-halflight for=61-halflight-boss}
He is built like a person, so he can be stabbed in the back. **Fire Dagger** when he draws the bow, or Estoc with **Gold Pine Resin**.
::::

::::note{#silent-blade-note-gael for=62-gael-boss}
He can't be stabbed in the back. Plain Estoc, or **Gold Pine Resin**, and all flasks as Estus.

:::plan
Two pokes while his sword is stuck in the ground, one after the cape has passed.
:::
::::

::::note{#silent-blade-note-farm-knights for=63-farm-knights-loop}
Hidden Body and two stabs per knight. Put the silent ring in place of a discovery ring only if they keep hearing you.
::::

::::note{#silent-blade-note-farm-silver for=64-farm-silver-loop}
Both knights can be stabbed. Cast Hidden Body at the foot of the stairs.
::::

::::note{#silent-blade-note-cinder for=68-kiln-boss}
No stab from behind. Estoc with **Gold Pine Resin**, and a new one when he stands up.
::::

::::note{#silent-blade-note-stock-up for=69-before-ng-check}
Buy 10 **Gold Pine Resin** and 10 **Charcoal Pine Resin** now, and a few **Alluring Skulls** if you used yours.
::::

::::note{#silent-blade-note-r2-start for=70-r2-start-boss}
Parry him with the **Fire Dagger** in hand, or poke with **Gold Pine Resin**.
::::

::::note{#silent-blade-note-r2-gate for=71-r2-high-wall-boss}
Estoc with **Charcoal Pine Resin**, at his hind legs.
::::

::::note{#silent-blade-note-r2-darkwraith for=71-r2-high-wall-darkwraith}
It can be parried and stabbed in the back. **Fire Dagger**. Cast [Hidden Body](db:spells/spell-hidden-body) in the lift.
::::

::::note{#silent-blade-note-r2-village for=72-r2-settlement-boss}
**Charcoal Pine Resin**. Fire is its worst weakness.
::::

::::note{#silent-blade-note-r2-hall for=73-r2-road-boss}
Plain Estoc. Save your resins.
::::

::::note{#silent-blade-note-r2-crowd for=74-r2-cathedral-boss}
Plain Estoc in the crowd, a stab on the leader if he stands alone.
::::

::::note{#silent-blade-note-r2-tower for=75-r2-farron-demon}
Bow first, then the plain Estoc. No fire.
::::

::::note{#silent-blade-note-r2-keep for=75-r2-farron-boss}
Parry or stab with the **Fire Dagger**. **Gold Pine Resin** on the Estoc for the rest.
::::

::::note{#silent-blade-note-r2-fire-demon for=77-r2-catacombs-demon}
Plain Estoc. No fire here.
::::

::::note{#silent-blade-note-r2-horace for=77-r2-catacombs-horace}
He is a person in heavy armour. Parry him or stab him in the back.
::::

::::note{#silent-blade-note-r2-old-king for=77-r2-catacombs-king}
Estoc, plain or with **Gold Pine Resin**.
::::

::::note{#silent-blade-note-r2-goblet for=77-r2-catacombs-boss}
Plain Estoc on the bracelets.
::::

::::note{#silent-blade-note-r2-bridge for=78-r2-irithyll-bridge}
**Charcoal Pine Resin** for the beast.
::::

::::note{#silent-blade-note-r2-city for=78-r2-irithyll-boss}
Parry the opening lunge with the Dagger in hand, then the Estoc with a resin.
::::

::::note{#silent-blade-note-r2-cells for=79-r2-dungeon-hall}
Cast [Hidden Body](db:spells/spell-hidden-body) before the great hall. You can cross it almost unseen.
::::

::::note{#silent-blade-note-r2-lord for=80-r2-anor-londo-boss}
**Charcoal Pine Resin**.
::::

::::note{#silent-blade-note-r2-dancer for=81-r2-castle-dancer}
**Human Pine Resin** if you have one left, else **Gold** or **Charcoal**, from behind her.
::::

::::note{#silent-blade-note-r2-garden for=81-r2-castle-king}
**Gold Pine Resin**.
::::

::::note{#silent-blade-note-r2-champion for=81-r2-castle-champion}
Parry with the **Fire Dagger** in hand, or **Gold Pine Resin** on the Estoc.
::::

::::note{#silent-blade-note-r2-armour for=81-r2-castle-armour}
**Charcoal Pine Resin**. It resists thrusts, so be patient.
::::

::::note{#silent-blade-note-r2-princes for=82-r2-archives-boss}
**Gold Pine Resin** for the elder, plain thrusts for the younger.
::::

::::note{#silent-blade-note-r2-storm for=82-r2-archives-storm}
**Gold Pine Resin** for the first half only. Then **Human Pine Resin** if you have one left, or plain.
::::

::::note{#silent-blade-note-r2-sister for=83-r2-ariandel-boss}
Stab her in the back in the first and last part. **Gold Pine Resin** for the giant between them.
::::

::::note{#silent-blade-note-r2-demons for=84-r2-dreg-boss}
**Gold Pine Resin**, never fire.
::::

::::note{#silent-blade-note-r2-dragon for=85-r2-ringed-dragon}
Plain Estoc, only the head.
::::

::::note{#silent-blade-note-r2-spear for=85-r2-ringed-spear}
**Fire Dagger** at his back, or the Estoc with **Gold Pine Resin**.
::::

::::note{#silent-blade-note-r2-knight for=85-r2-ringed-knight}
Estoc, plain or with **Gold Pine Resin**.
::::

::::note{#silent-blade-note-r2-farm-knights for=86-r2-farm-knights-farm}
Your kind of work: [Hidden Body](db:spells/spell-hidden-body), then two stabs per knight.
::::

::::note{#silent-blade-note-r2-farm-silver for=87-r2-farm-silver-farm}
Hidden Body at the foot of the stairs, then the nearest back.
::::

::::note{#silent-blade-note-r2-farm-bones for=88-r2-farm-bones-farm}
The warriors can be stabbed. Mind that some stand up once more.
::::

::::note{#silent-blade-note-r2-cinder for=90-r2-kiln-boss}
**Gold Pine Resin**, and a new one for the second bar.
::::

::::note{#silent-blade-note-r3-start for=91-r3-start-gundyr}
Parry him with the **Fire Dagger** in hand, or plain Estoc.
::::

::::note{#silent-blade-note-r3-gate for=91-r3-start-vordt}
Estoc with **Charcoal Pine Resin**, at his hind legs.
::::

::::note{#silent-blade-note-r3-tree for=92-r3-settlement-tree}
**Charcoal Pine Resin**, or the Fire Dagger on the low sores.
::::

::::note{#silent-blade-note-r3-keep for=93-r3-cathedral-watchers}
Parry or stab with the **Fire Dagger**.
::::

::::note{#silent-blade-note-r3-goblet for=94-r3-lake-wolnir}
Plain Estoc on the bracelets.
::::

::::note{#silent-blade-note-r3-old-king for=94-r3-lake-king}
Plain Estoc or **Gold Pine Resin**. No fire.
::::

::::note{#silent-blade-note-r3-city for=95-r3-irithyll-pontiff}
Parry the lunge, then thrust from behind him.
::::

::::note{#silent-blade-note-r3-lord for=95-r3-irithyll-aldrich}
**Charcoal Pine Resin**.
::::

::::note{#silent-blade-note-r3-garden for=96-r3-castle-oceiros}
**Gold Pine Resin**, if you have any left.
::::

::::note{#silent-blade-note-r3-champion for=96-r3-castle-champion}
Parry with the **Fire Dagger** in hand.
::::

::::note{#silent-blade-note-r3-armour for=96-r3-castle-armour}
**Charcoal Pine Resin** and patience.
::::

::::note{#silent-blade-note-r3-storm for=97-r3-peak-king}
**Gold Pine Resin** for the first half, plain for the second.
::::

::::note{#silent-blade-note-r3-eygon for=98-r3-goodbyes-eygon}
He is a person with a slow hammer. Bait one swing and stab him in the back.
::::

::::note{#silent-blade-note-r3-cinder for=100-r3-kiln-boss}
Use up the last of your **Gold Pine Resin**.
::::

::::step{#silent-blade-dagger kind=prep priority=required est=4m after=02-firelink-smith at="Shrine Handmaid, then Andre" learn="hb:06-infusions#which-infusion-suits-which-stats,hb:02-combat#parries-and-backstabs" grants="The weapon this build is about"}
### Buy your dagger and set it on fire
1. Talk to the **Shrine Handmaid** and buy a **Dagger** for **300 souls**. Short? Use a soul item from your bag.
2. Ask **Andre** to infuse it with your **Fire Gem**, and to turn one flask into a focus flask.
3. Put the **Dagger** in the first right slot and the **Estoc** in the second.
4. Put the **Target Shield** in the first left slot and the **Sorcerer's Staff** in the second.
5. Rest at the bonfire and check that [Spook](db:spells/spell-spook) is attuned.

The Dagger shows about **136** attack. A stab from behind does nearly **four times** that, before the enemy's armour takes its part.

Done when: the **Fire Dagger** is in your right hand.
::::

::::step{#silent-blade-estoc kind=prep priority=recommended est=3m after=08-settlement-3-saints-ring at="Andre, Firelink Shrine" learn="hb:06-infusions#buffs-and-resins" grants="A burning boss weapon for the next part" ifSkipped="Use Charcoal Pine Bundles on the plain Estoc for the next boss"}
### Light your second blade
1. Travel to **Firelink Shrine**.
2. Ask **Andre** to infuse the **Estoc** with the **Fire Gem** you got from the demon.
3. Your attack with it rises from about **121 to 168**. It takes no resins now. That changes again in Farron Keep.

Done when: the **Estoc** burns too.
::::

::::step{#silent-blade-sharp kind=prep priority=recommended est=4m after=18-farron-1-shop at="Andre, the Handmaid and Greirat" learn="hb:06-infusions#buffs-and-resins" grants="An Estoc that takes any resin" ifSkipped="Several coming bosses barely feel fire, and both your blades burn"}
### Sharpen the Estoc
1. Bring the **Estoc** to **+3** with Titanite Shards.
2. Ask **Andre** to infuse it with your **Sharp Gem**. The number falls from about **222 to 164**. A resin makes up much of it, and the sword now grows with your Dexterity.
3. Buy the 3 **Gold Pine Resin** from the Handmaid (1,000 each) if you can spare the souls.
4. Buy 60 **Standard Arrows** for your Longbow from **Greirat** (10 each). The Handmaid doesn't have them. The demon on the bridge is best shot.

The Dagger stays on fire for the whole game.

Done when: the Estoc is Sharp.
::::

::::step{#silent-blade-silent-ring kind=unlock priority=recommended est=4m after=21-before-catacombs-spells at="Orbeck, Firelink Shrine" learn="hb:16-collections" grants="The Slumbering Dragoncrest Ring: your steps make no sound" ifSkipped="Cast Spook before each approach. Part 50 brings the ring anyway"}
### Earn the silent ring early
Everybody buys these four spells later. You do it now.

1. Talk to **Orbeck** with **8,000 souls**. He must hold at least one scroll.
2. Buy **Farron Flashsword** (3,000), [Spook](db:spells/spell-spook) (2,000), [Aural Decoy](db:spells/spell-aural-decoy) (2,000) and **Pestilent Mist** (1,000). Buy Spook even though you know it: he counts what he has sold.
3. Talk to him again until he gives you the [Slumbering Dragoncrest Ring](db:rings/ring-slumbering-dragoncrest-ring). The gesture **Silent Ally** comes with it.
4. Put it on, and attune [Hidden Body](db:spells/spell-hidden-body) and **Spook** at the bonfire.

It costs you a little under one level for now.

Done when: you wear the ring.
::::
