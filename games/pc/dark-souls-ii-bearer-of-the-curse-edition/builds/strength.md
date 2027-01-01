---
id: strength
title: "Strength"
summary: "One huge club, one heavy hit at a time. Simple to learn, and the hardest hits this guide plans for. It starts in the mansion, within the first hours."
online: "Level 16 with the Stained Great Club from the mansion in Majula"
sources:
  - { title: "Mugenjura's Strength is Stronk: ideas for a finished Strength character. Edition not stated, adapted to this overhaul", url: "https://darksouls2.wiki.fextralife.com/Mugenjura's_Strength_is_Stronk_Build" }
  - { title: "The Strength Cleric starting guide: ideas for the opening. Scholar edition", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=510006833" }
  - { title: "Power Stance: the rule for swinging two weapons together", url: "https://darksouls2.wiki.fextralife.com/Power_Stance" }
stages:
  - { id: early, title: "The great club",   from: "level 13" }
  - { id: mid,   title: "Club and axe",     from: "level 56" }
  - { id: late,  title: "Both giants",      from: "level 122" }
goals:
  - id: strength-str-14
    kind: other
    target: "Strength 14"
    by: "04-mansion"
    steps: [strength-club]
    unlocks: "Swinging the **Stained Great Club** with both hands"
  - id: strength-club-6
    kind: item
    target: "**Stained Great Club +6**"
    by: "11-bastille-2"
    unlocks: "A weapon that carries you to the burning castle"
  - id: strength-axe-ready
    kind: item
    target: "**Golden Greataxe +5**, with Strength 16 and Dexterity 10"
    by: "19-earthen-peak-1"
    steps: [strength-axe]
    unlocks: "An answer to the few bosses that shrug off blunt hits"
  - id: strength-club-10
    kind: item
    target: "**Stained Great Club +10**"
    by: "38-crypt-1"
    unlocks: "Your main weapon is finished"
  - id: strength-str-48
    kind: other
    target: "Strength 48 and Dexterity 15"
    by: "66-throne"
    steps: [strength-two-weapons]
    unlocks: "Swinging the club and the axe together"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Stained Great Club** (28 Strength, or 14 in both hands; 4 Dexterity), without an element", via: "step:04-mansion-cellar", fallback: "Your starting Broadsword until you have 14 Strength" }
      - { stage: mid, item: "**Stained Great Club**, +8 to +10", via: "step:strength-axe-nine", fallback: "The club at +8" }
      - { stage: late, item: "**Stained Great Club +10**", via: "The Slab from the [castle](step:35-castle-1-golem)", fallback: "The club at +9" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "**Craftsman's Hammer** (20 Strength, or 10 in both hands; 10 Dexterity) for tight corridors", via: "step:10-bastille-1-mcduff", fallback: "Your Broadsword" }
      - { stage: mid, item: "**Golden Greataxe** (32 Strength, or 16 in both hands; 10 Dexterity), +5 to +9, without an element", via: "step:strength-axe", fallback: "The club. It still works, only slower" }
      - { stage: late, item: "**Golden Greataxe +10**", via: "The Slab from the [shrine](step:37-amana-old-room)", fallback: "The axe at +9" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "**Light Crossbow** (13 Strength, 4 Dexterity)", via: "McDuff sells one for 1,500 souls", fallback: "Short Bow (12 Dexterity) or throwing knives" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The Alva set you start in (20.6 weight), without the helmet at first", via: "You start in it", fallback: "Whatever keeps you under 70% load" }
      - { stage: mid, item: "**Drangleic** mail, gauntlets and leggings (28.3 weight)", via: "step:09-pursuer-armour", fallback: "Alva set" }
      - { stage: late, item: "The same Drangleic pieces, next to both weapons", via: "step:09-pursuer-armour", fallback: "Drangleic mail with lighter gloves and boots" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), [Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring), then [Ring of Blades](db:rings/ring-ring-of-blades)", via: "step:05-forest-2-dragon-ring", fallback: "[Ring of Binding](db:rings/ring-ring-of-binding) in any empty place" }
      - { stage: mid, item: "[Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring](db:rings/ring-chloranthy-ring), Royal Soldier's Ring, and the [Second Dragon Ring](db:rings/ring-second-dragon-ring) in place of the First", via: "[Iron Keep](step:21-iron-keep-1-pursuer), [the fog](step:25-shaded-ruins-rings) and [Saulden](step:34-exiles-ring)", fallback: "The plain rings" }
      - { stage: late, item: "[Third Dragon Ring](db:rings/ring-third-dragon-ring), [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2), Ring of Blades+1, [Royal Soldier's Ring+1](db:rings/ring-royal-soldiers-ring-plus-1)", via: "[Drummond](step:45-memories-helm), [Shulva](step:48-shulva-1-ghosts) and [the castle](step:35-castle-1-statue-hall)", fallback: "Second Dragon Ring and the plain Chloranthy Ring" }
---

::::play{#strength-play}
- **The idea:** wait, hit once very hard, step away. Start as a **Knight** with the **Estus Flask Shard**. Nothing needs luck or magic.
- **Hotbar:** club in the first right-hand place, the spare weapon in the second, crossbow in the left hand. Estus first in the items. **Y** puts both hands on the weapon.
- **Both hands:** this halves the Strength a weapon asks for. It does **not** raise your damage, and it doesn't count for swinging two weapons together.
- **Positioning and defence:** you roll, you don't block. Stay **under 70%** load, or the roll turns slow and short. Each big weapon weighs **15**, so look at the load whenever you change gear.
- **Watch out for:** an empty green bar. Swing once or twice, and keep enough for a roll.
- **No element:** leave both weapons plain. On paper lightning gains almost nothing on the club, and it loses a lot on the bosses that resist it.
- **Honest warning:** the swing is slow, and fast bosses are hard work. Nobody has played this exact plan. The figures here are our estimates.
- **Later playthroughs:** nothing changes but the rings. Your weapons are finished, and no boss resists both.
::::

::::play{#strength-play-early stage=early}
- **Hotbar:** Broadsword and shield until the mansion. Then the **club** in both hands. The **Craftsman's Hammer** joins it in the Bastille.
- **In a fight:** let the enemy finish its swings. One light attack (**RB**), then roll. Strong attacks (**RT**) are for enemies that are down or have their back to you.
- **Bosses:** the club for all of them. :spoiler[The Pursuer and the Dragonrider] take a fifth more from blunt hits, :spoiler[the Ruin Sentinels and the Belfry Gargoyles] a third more.
- **The first wall:** :spoiler[the Old Dragonslayer] and :spoiler[the Lost Sinner] have a lot of health and no weakness. One hit for each opening, however long it takes.
- **Watch out for:** narrow corridors. A wide swing bounces off the wall. Use the hammer there, or lead the enemy into the open.
::::

::::play{#strength-play-mid stage=mid}
- **Hotbar:** club in both hands. Put the **Golden Greataxe** in the second place only for the fights below, because it weighs 15 as well.
- **In a fight:** the same single hit. The club's second light swing is nearly as strong as the first, so take it when the gap is long enough.
- **Bosses that hate the club:** :spoiler[the Skeleton Lords] take half as much again. :spoiler[Mytha, both Smelter Demons, the Old Iron King, the Duke's Dear Freja, the twin Dragonriders, the Mirror Knight and Velstadt] all take more than normal or shrug off elements. Hit :spoiler[Freja's] heads.
- **Bosses for the axe:** :spoiler[the Covetous Demon and the Rotten]. The axe does a sixth to a quarter more on them, even at a lower level.
- **Either works:** :spoiler[the Executioner's Chariot] resists blunt hits a little. The club at +6 is still ahead of a new axe.
- **No weakness, no trouble:** :spoiler[Najka, both rat bosses, the Congregation, the Demon of Song, the Guardian Dragon, the Giant Lord, Darklurker and the throne guards]. Use the club.
- **Watch out for:** a boss that keeps swinging. Count its string first and don't answer in the middle.
::::

::::play{#strength-play-late stage=late}
- **Hotbar:** club right. With 48 Strength, the axe in the left hand. **Hold Y** to swing both together, tap it to use the club in both hands.
- **In a fight:** two weapons only after a long miss or a stagger: one **LB**, then away. For everything else, one weapon in both hands.
- **Bosses for the club:** :spoiler[Elana, Sinh, the three explorers, the Fume Knight, Sir Alonne, the Burnt Ivory King, Vendrick, the Ancient Dragon and Nashandra]. None of them resists it.
- **Boss for the axe:** :spoiler[Aldia]. He resists blunt hits and is weak to blades. On paper the axe does about two fifths more.
- **Nearly equal:** :spoiler[Aava, and the two beasts of the Frigid Outskirts]. Stay with the club.
- **Armour that shrugs off every element:** :spoiler[Varg in the Cave of the Dead] can't shrug off a plain club. Take him last.
- **Second playthrough:** the same list. Axe for :spoiler[the Chariot, the Covetous Demon, the Rotten and Aldia], club for the rest.
- **Watch out for:** a second swing of both weapons. It nearly empties the green bar.
::::

::::bracket{#strength-b-13-17 stage=early levels="13–17" after=04-mansion}
- **Attributes:** Strength **14** first, then Vigor 13.
- **Why:** 14 Strength is enough for the club in both hands.
- **Gear check:** Stained Great Club +2. Without the helmet, club and armour stay under 70% load.
::::

::::bracket{#strength-b-18-26 stage=early levels="18–26" after=06-heide}
- **Attributes:** Intelligence **8**, which every character needs at the Wharf. Then Vigor 17.
- **Gear check:** club +3 or better, First Dragon Ring and Life Ring on.
::::

::::bracket{#strength-b-27-40 stage=early levels="27–40" after=10-bastille-1}
- **Attributes:** Vigor **20**, Endurance 10, Vitality 10, then Strength 16 and Dexterity 10 for the axe and the hammer.
- **Gear check:** club +4, then **+6** at McDuff. Royal Soldier's Ring on.
::::

::::bracket{#strength-b-41-55 stage=early levels="41–55" after=14-cathedral}
- **Attributes:** Endurance **15**, Vitality 14, Strength 22.
- **Gear check:** club +6, Ring of Blades on.
::::

::::bracket{#strength-b-56-70 stage=mid levels="56–70" after=19-earthen-peak-1}
- **Attributes:** Strength **28**, so one hand is enough for the club. Endurance 18, Vigor 26.
- **Gear check:** Golden Greataxe +5, club +7 or +8 after the valley.
::::

::::bracket{#strength-b-71-87 stage=mid levels="71–87" after=29-tseldora-2}
- **Attributes:** Strength 34, Vigor 30, Vitality 19, Endurance 20.
- **Gear check:** club **+9**, axe +6 or better, the Drangleic pieces, under 70% load.
::::

::::bracket{#strength-b-88-107 stage=mid levels="88–107" after=39-crypt-2}
- **Attributes:** Strength **40**, Vigor 38, Vitality 25.
- **Gear check:** club +10, axe +9, Second Dragon Ring.
::::

::::bracket{#strength-b-108-121 stage=mid levels="108–121" after=49-shulva-sanctum}
- **Attributes:** Vigor **45**, then Adaptability 16 to drink a little faster.
- **Gear check:** both weapons +10, Third Dragon Ring.
- **Borrowed stats, while you borrow:** Strength 14 as well, so you can still use the club in both hands.
- **Borrowed stats, level 110:** change back to Vigor 41, Endurance 20, Vitality 25, Attunement 4, Strength 40, Dexterity 10, Adaptability 9, Intelligence 8, Faith 6.
- **Borrowed stats, level 118:** the same, but Vigor 45 and Adaptability 13. In between, add one Vigor for each level up to 45, then Adaptability.
::::

::::bracket{#strength-b-122-145 stage=late levels="122–145" after=59-eleum-souls}
- **Attributes:** Strength **48** and Dexterity **15** for both weapons together. Vigor 50, Vitality 28, Adaptability 19.
- **Gear check:** both weapons +10, Chloranthy Ring+2, Royal Soldier's Ring+1.
::::

::::bracket{#strength-b-146-157 stage=late levels="146–157" after=66-throne}
- **Attributes:** Vitality **32**, Adaptability 24 for full drinking speed, Endurance 23.
- **Gear check:** both weapons and the Drangleic pieces under 70% load.
::::

::::bracket{#strength-b-158-172 stage=late levels="158–172" after=74-r2-woods}
- **Attributes:** Endurance 30, Vitality 40.
- **Gear check:** the same set. Add the Drangleic Helm if the load allows it.
::::

::::bracket{#strength-b-173-205 stage=late levels="173–205" after=83-r2-throne}
- **Attributes:** Endurance 40, Vitality 49, Adaptability 32, Vigor 54, Strength 50.
- **Gear check:** Ring of Blades+2 and Royal Soldier's Ring+2 from the second playthrough.
::::

::::loot{#strength-loot-1 from=00-setup to=05-forest-2}
- **Look for:** Titanite Shards. You find four before the smith, enough for **+2**. All go into the club.
- **Equip if found:** **Stained Great Club**, [First Dragon Ring](step:05-forest-2-dragon-ring), [Ring of Binding](step:01-betwixt-ring).
- **Swap when:** you have 14 Strength. The Broadsword then stays in the bag.
- **Keep:** the **Golden Greataxe** from the same chest. The Greatsword in the salamander pit is a little stronger than the axe but weighs 22, so you don't need to go there for it.
::::

::::loot{#strength-loot-2 from=06-heide to=09-pursuer}
- **Look for:** Titanite Shards and Large Titanite Shards, all for the club.
- **Equip if found:** [Life Ring](step:06-heide-life-ring), [Royal Soldier's Ring](step:07-wharf-branch), [Ring of Blades](step:09-pursuer-boss).
- **Swap when:** nothing new. The Zweihander and the Bandit Axe at the Wharf aren't needed.
- **Keep:** the **Drangleic** pieces for later. They are too heavy now.
::::

::::loot{#strength-loot-3 from=10-bastille-1 to=14-cathedral}
- **Look for:** Large Titanite Shards. Six of the eight on the way take the club to +6. Save the rest for the axe.
- **Equip if found:** Craftsman's Hammer, for tight rooms. Don't spend Twinkling Titanite on it.
- **Swap when:** a corridor is too narrow for the club.
- **Keep:** the five Titanite Shards from McDuff's chests, for the axe.
::::

::::loot{#strength-loot-4 from=15-copse-1 to=22-iron-keep-2}
- **Look for:** **Titanite Chunks** for the club: one in the Copse, two in the valley, two in Iron Keep.
- **Equip if found:** [Ring of Blades+1](step:21-iron-keep-1-pursuer), [Life Ring+1](step:21-iron-keep-1-life-ring), [Stone Ring](step:16-purgatory-ring) if you like to stagger enemies.
- **Swap when:** a boss resists blunt hits. Then the axe comes out of the bag.
- **Keep:** every Large Titanite Shard, for the axe.
::::

::::loot{#strength-loot-5 from=23-town-2 to=31-rat-tails}
- **Look for:** seven more Chunks: one each in the Shaded Ruins and the Doors of Pharros, five in Tseldora. The first finishes the club's +9, the others go into the axe.
- **Equip if found:** [Chloranthy Ring](step:25-shaded-ruins-rings), in place of the Life Ring.
- **Swap when:** your Vitality reaches 19. The Drangleic pieces then fit beside one weapon.
- **Keep:** the **Boltstone** for a spare weapon. The achievement for McDuff's work can use it later.
::::

::::loot{#strength-loot-6 from=32-gutter to=39-crypt-2}
- **Look for:** **Titanite Slabs**. The [castle](step:35-castle-1-golem) has the first, for the club. The [shrine](step:37-amana-old-room) has the second, for the axe.
- **Equip if found:** [Second Dragon Ring](step:34-exiles-ring), [Royal Soldier's Ring+1](step:35-castle-1-statue-hall).
- **Swap when:** a ring replaces its older version.
- **Leave:** the Great Club in the Gutter. It is the same weapon as yours, and a third set of stones buys you nothing.
::::

::::loot{#strength-loot-7 from=40-captive to=47-borrowed-stats}
- **Look for:** nothing you must have. A spare Slab lies in the Dragon Shrine.
- **Equip if found:** [Third Dragon Ring](step:45-memories-helm).
- **Swap when:** you have it. The Second Dragon Ring comes off.
- **Leave:** Havel's set. It is too heavy next to a great club.
::::

::::loot{#strength-loot-8 from=48-shulva-1 to=67-before-ng}
- **Look for:** nothing for your weapons. Sell or save what the DLC hands out.
- **Equip if found:** [Chloranthy Ring+2](step:48-shulva-1-ghosts), [Life Ring+3](step:53-brume-idols-life). The [Strength Ring](step:54-brume-2-strength) may let you swing both weapons a few levels early: put it on and try.
- **Swap when:** you reach 48 Strength and 15 Dexterity, then try both weapons.
- **Keep:** the Fume Ultra Greatsword and other boss weapons for the collection only.
::::

::::loot{#strength-loot-9 from=68-r2-start to=87-r3-king}
- **Look for:** the +2 rings the route collects.
- **Equip if found:** [Ring of Blades+2](step:77-r2-castle-pursuers), [Royal Soldier's Ring+2](step:78-r2-crypt-velstadt).
- **Swap when:** each ring replaces its older version at once. For a farm, put item discovery gear on, and your own set back on before a boss.
::::

::::note{#strength-note-start for=01-betwixt-character}
Choose **Knight**, and the **Estus Flask Shard** as your gift.
::::

::::note{#strength-note-first-shards for=04-mansion-upgrade}
Every shard goes into the **Stained Great Club**: your first three make it **+2**. The **Golden Greataxe** waits, so keep it.
::::

::::note{#strength-note-dragonrider for=06-heide-boss}
The **club** in both hands does a fifth more to him.
::::

::::note{#strength-note-second-shards for=08-town-1-upgrade}
Only the **club** gets stones: **+4** now. The axe has to wait.
::::

::::note{#strength-note-pursuer for=09-pursuer-boss}
The **club** in both hands does a fifth more to him.

:::plan
Your swing is slow. One hit after a finished string, never two.
:::
::::

::::note{#strength-note-drangleic for=09-pursuer-armour}
Too heavy beside the club for now. Keep the pieces until **19 Vitality**.
::::

::::note{#strength-note-resin for=10-bastille-1-barrel}
Keep the **Gold Pine Resin** for :spoiler[the Executioner's Chariot], who is weak to lightning and resists your club a little.
::::

::::note{#strength-note-smith for=10-bastille-1-mcduff}
Six Large Titanite Shards make the **club +6**. Keep the five **Titanite Shards** for the axe, and don't spend Twinkling Titanite on the hammer.
::::

::::note{#strength-note-sentinels for=11-bastille-2-sentinels}
The **club** does a third more here. No need for McDuff's hammer.
::::

::::note{#strength-note-gargoyles for=12-belfry-luna-gargoyles}
The **club** does a third more here.
::::

::::note{#strength-note-sinner for=13-sinners-rise-boss}
Your club has no edge here, only its weight.

:::plan
One hit for each opening, however long it takes.
:::
::::

::::note{#strength-note-dragonslayer for=14-cathedral-dragonslayer}
The **club** in both hands. He has no weakness, and the axe does less.

:::plan
Save your swing for the moment his spear sticks in the floor. One hit, then away.
:::
::::

::::note{#strength-note-chariot for=16-purgatory-chariot}
Stay with the **club +6**: he resists it a little, but it still beats the axe you haven't upgraded. Bring the **Gold Pine Resin**.

:::plan
Put the resin on once the chariot has crashed and the horse is alone.
:::
::::

::::note{#strength-note-stones for=18-harvest-valley-rest}
If you raised the axe to **+5**, put it in your hand now. The next boss is its first job.
::::

::::note{#strength-note-covetous for=19-earthen-peak-1-covetous}
**Golden Greataxe** in both hands. Even at +5 it beats the club here.
::::

::::note{#strength-note-mytha for=20-earthen-peak-2-mytha}
Back to the **club**. Leave the axe in the bag.
::::

::::note{#strength-note-smelter for=21-iron-keep-1-smelter}
The **club**. It does far more than the axe here.
::::

::::note{#strength-note-iron-king for=22-iron-keep-2-king}
The **club** in both hands does a fifth more to him.

:::plan
One slam on the resting hand is enough. Your second swing may come too late.
:::
::::

::::note{#strength-note-hold-chunks for=23-town-2-upgrade}
Don't buy a Chunk. Two wait in your bag, and the third one for the club's **+9** lies in the Shaded Ruins.
::::

::::note{#strength-note-boltstone for=25-shaded-ruins-house}
The **Chunk** is the last one for the club's **+9**. The **Boltstone** is for a spare weapon: your club and axe stay plain.
::::

::::note{#strength-note-najka for=25-shaded-ruins-najka}
You need no thrusting weapon. The **club** does normal damage and beats the axe.
::::

::::note{#strength-note-rats for=27-pharros-boss}
The **club**. No element needed.
::::

::::note{#strength-note-congregation for=28-tseldora-1-congregation}
The **club** does normal damage to all of them. You don't need lightning.
::::

::::note{#strength-note-crystals for=29-tseldora-2-crystals}
With the club at +9, these **Chunks** go into the **axe**.
::::

::::note{#strength-note-freja for=29-tseldora-2-freja}
The **club** in both hands. Its heads take a little more from it.
::::

::::note{#strength-note-rotten for=33-black-gulch-rotten}
**Golden Greataxe** in both hands. It resists your club.
::::

::::note{#strength-note-riders for=35-castle-1-riders}
The **club** does a fifth more to both. A **Light Crossbow** from McDuff, 1,500 souls, reaches the archer.
::::

::::note{#strength-note-slab for=35-castle-1-golem}
This **Titanite Slab** is for the **club**: +10.
::::

::::note{#strength-note-mirror for=36-castle-2-mirror}
This is a fight for your **club**: only blunt hits do more than normal.
::::

::::note{#strength-note-slab-two for=37-amana-old-room}
This **Titanite Slab** is for the **axe**. It takes it from +9 to **+10**.
::::

::::note{#strength-note-song for=37-amana-song}
The **club**. It does normal damage, and the axe a little less.
::::

::::note{#strength-note-velstadt for=39-crypt-2-velstadt}
The **club** in both hands. It is plain already, so he resists nothing of it.
::::

::::note{#strength-note-guardian for=42-aldias-keep-2-boss}
The plain **club** loses nothing here.

:::plan
One heavy hit on the foot after each stamp, not two.
:::
::::

::::note{#strength-note-guards for=44-throne-guards-boss}
The plain **club** works on both, so you never have to change weapons.
::::

::::note{#strength-note-giant-lord for=45-memories-boss}
The **club**. Plain hits are his weak point.
::::

::::note{#strength-note-darklurker for=46-dark-chasm-boss}
The plain **club** is the right weapon.

:::plan
Don't follow the teleports. Let it come to you and swing once.
:::
::::

::::note{#strength-note-borrow for=47-borrowed-stats-first}
Raise **Strength to 14** as well, so you can still use the club in both hands. For all three numbers you need level **72**.
::::

::::note{#strength-note-change-back for=47-borrowed-stats-second}
**At level 118:** Vigor 45, Endurance 20, Vitality 25, Attunement 4, Strength 40, Dexterity 10, Adaptability 13, Intelligence 8, Faith 6.

**At level 110:** the same, with Vigor 41 and Adaptability 9.
::::

::::note{#strength-note-elana for=50-shulva-2-elana}
The **club**. She doesn't resist it.
::::

::::note{#strength-note-sinh for=50-shulva-2-sinh}
**Club** first. Carry the **axe** as your second weapon if you stay under 70% load, because his hide wears both down.
::::

::::note{#strength-note-explorers for=51-shulva-3-boss}
The plain **club** suits all three, even the armoured one who shrugs off every element.
::::

::::note{#strength-note-strength-ring for=54-brume-2-strength}
Try the [Strength Ring](db:rings/ring-strength-ring). It may let you swing club and axe together a few levels early.
::::

::::note{#strength-note-fume for=54-brume-2-fume}
The plain **club** is as good as it gets here.
::::

::::note{#strength-note-blue-demon for=55-iron-passage-demon}
The **club**. You don't need lightning: he resists none of it.
::::

::::note{#strength-note-alonne for=56-old-memory-alonne}
The **club** in both hands.

:::plan
One hit after the slide. Your swing is too slow for his other pauses.
:::
::::

::::note{#strength-note-aava for=57-eleum-1-aava}
The **club**. The axe is nearly equal, so don't bother to change.
::::

::::note{#strength-note-ivory for=60-eleum-3-king}
The **club**. Plain hits are his weak point.
::::

::::note{#strength-note-frigid for=61-frigid-boss}
The **club**. The axe is nearly equal, so don't bother to change.
::::

::::note{#strength-note-ancient for=63-dragon-and-king-dragon}
The plain **club** loses nothing here.

:::plan
One heavy hit on the foot, then step out. An empty green bar means you can't run when he takes off.
:::
::::

::::note{#strength-note-vendrick for=63-dragon-and-king-vendrick}
The **club** in both hands. Leave the second weapon in the bag.
::::

::::note{#strength-note-mcduff for=65-smithing-mcduff}
Your club and axe are at their limit already. Use the **Boltstone** on a spare, never on these two.
::::

::::note{#strength-note-throne-ready for=66-throne-ready}
Take **both** weapons: club in the first place, axe in the second. The two fights ask for different ones, and there is no rest between them.
::::

::::note{#strength-note-nashandra for=66-throne-nashandra}
The **club**. She takes a little more from it.
::::

::::note{#strength-note-aldia for=66-throne-aldia}
Change to the **Golden Greataxe** in both hands. On paper it does about two fifths more than the club.
::::

::::note{#strength-note-r2-begin for=68-r2-start-begin}
Both weapons are finished, so you need no stones in this run. Boss for boss, the choice is the same as before.
::::

::::note{#strength-note-r2-sinner for=70-r2-sinner-boss}
The **club** again.

:::plan
One hit for each opening. Swing club and axe together only after her leap misses by a long way.
:::
::::

::::note{#strength-note-r2-chariot for=71-r2-copse-chariot}
The **axe** this time. At +10 it is a little ahead of the club.
::::

::::note{#strength-note-r2-lords for=71-r2-copse-lords}
Back to the **club** for these.
::::

::::note{#strength-note-r2-covetous for=72-r2-peak-covetous}
**Golden Greataxe**. The club is at its worst here.
::::

::::note{#strength-note-r2-mytha for=72-r2-peak-mytha}
Back to the **club**.
::::

::::note{#strength-note-r2-najka for=74-r2-woods-najka}
The **club**. You don't need a thrusting weapon.
::::

::::note{#strength-note-r2-congregation for=74-r2-woods-congregation}
The **club**. You don't need lightning.
::::

::::note{#strength-note-r2-rotten for=76-r2-gutter-rotten}
**Golden Greataxe** in both hands.
::::

::::note{#strength-note-r2-riders for=77-r2-castle-riders}
Back to the **club**.
::::

::::note{#strength-note-r2-mirror for=77-r2-castle-mirror}
The **club**.

:::plan
When he plants the shield, get behind him, take club and axe together and use **LB** once.
:::
::::

::::note{#strength-note-r2-velstadt for=78-r2-crypt-velstadt}
The **club**. Afterwards, wear the [Royal Soldier's Ring+2](db:rings/ring-royal-soldiers-ring-plus-2) at once.

:::plan
When he kneels, take club and axe together and use **LB**.
:::
::::

::::note{#strength-note-r2-vendrick for=78-r2-crypt-vendrick}
The **club** in both hands, not both weapons.
::::

::::note{#strength-note-r2-guards for=83-r2-throne-guards}
The plain **club** works on both.
::::

::::note{#strength-note-r2-nashandra for=83-r2-throne-nashandra}
The **club** for her, with the **axe** in the second place for what follows.
::::

::::note{#strength-note-r2-aldia for=83-r2-throne-aldia}
Change to the **Golden Greataxe**.
::::

::::note{#strength-note-r3-velstadt for=87-r3-king-velstadt}
The **club**.

:::plan
Use club and axe together when he kneels.
:::
::::

::::note{#strength-note-r3-najka for=87-r3-king-najka}
The **club**, not the axe.
::::

:::step{#strength-club kind=prep priority=required est=5m after=04-mansion-cale before=04-mansion-upgrade at="Emerald Herald, in Majula" learn="hb:03-stats#equipment-load,hb:02-combat#two-weapons-at-once" grants="The weapon you use to the end of the game"}
### Make the great club your weapon
1. Raise **Strength to 14** with the Emerald Herald. That is three levels.
2. Put the **Stained Great Club** in your right hand and press **Y** to hold it with both.
3. Take off the **helmet**, the shield and the Broadsword, then check that your load is **under 70%**. The ring in the next part lets you carry more. Try the helmet again then.
4. Try it on the pigs or by the river. Learn how long one swing takes, and when you can roll again.

In the next step it gets all your shards.

Done when: you hold the club in both hands and your load is under 70%.
:::

:::step{#strength-axe kind=prep priority=recommended est=6m after=18-harvest-valley-lucatiel before=18-harvest-valley-rest at="Lenigrast, in Majula" learn="hb:05-upgrades#what-to-upgrade-first" grants="A blade for the few bosses that resist blunt hits" ifSkipped="The next boss takes about a seventh less from each of your hits"}
### Raise the Golden Greataxe
The next boss shrugs off blunt hits, so the axe earns its place now.

1. Warp to **Majula**. You need **16 Strength** and **10 Dexterity** to hold the axe in both hands.
2. Give the axe **6 Titanite Shards**: +3. The Bastille, the Copse and the valley gave you enough. **Chloanne** sells ten for 400 each.
3. Add **3 Large Titanite Shards**: **+5**. You should have five or six over. With three more it goes to +6.
4. Give the club your **Titanite Chunks**: one for +7, two for +8.
5. Carry only the weapon you need. Both together may push you over 70%.

Done when: the axe is **+5**, or as high as your stones allow.
:::

:::step{#strength-axe-nine kind=prep priority=recommended est=5m after=29-tseldora-2-bloodbite before=30-grave-of-saints at="Lenigrast, in Majula" learn="hb:05-upgrades#materials" grants="A finished pair of weapons, but for two Slabs" ifSkipped="The boss at the bottom of the Gutter takes longer"}
### Bring both weapons to +9
1. Count your **Titanite Chunks**. The route has named **twelve** so far, and each weapon takes six from +6 to +9.
2. Finish the **club** first: **+9**.
3. Then the axe: **+6** with Large Titanite Shards, and as far as the other Chunks go.
4. Missed a lizard or two? **Chloanne** sells Chunks for 12,000 each. Don't buy more than one or two. More come in the Gutter.
5. **Quicker:** let **McDuff** in the Bastille do this work instead. Once you've paid him 14,000 souls for work, he gives you a **Titanite Slab** for the club.
6. Otherwise, the last level waits for a **Titanite Slab** you find. You find the first ones in the king's castle and in the shrine behind it. The club gets the first, the axe the second.

Done when: the club is **+9** and the axe has taken the rest.
:::

:::step{#strength-two-weapons kind=prep priority=optional est=5m after=61-frigid-trade before=66-throne at="Majula, open ground" learn="hb:02-combat#two-weapons-at-once" grants="The heaviest hit this plan has" ifSkipped="You keep one weapon in both hands, which is safer and enough for everything"}
### Try both giants at once
1. You need **Strength 48** and **Dexterity 15** in real points: one and a half times what the axe asks for. You reach that around level 145. Below it, come back later.
2. Club in the right hand, axe in the left. Check that you're still under 70% load.
3. **Hold Y** until your stance changes. **LB** swings both.
4. Watch the green bar: two swings nearly empty it.
5. If holding Y does nothing, look at both numbers again. Holding a weapon in both hands doesn't count here.

Done when: you've swung both together, or decided to stay with one.
:::
