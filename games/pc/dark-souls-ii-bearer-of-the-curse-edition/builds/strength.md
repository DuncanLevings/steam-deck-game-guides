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

::::bracket{#strength-b-13-17 stage=early levels="13–17"}
- **Attributes:** Strength **14** first, then Vigor 13.
- **Why:** 14 Strength is enough for the club in both hands.
- **Gear check:** Stained Great Club +2. Without the helmet, club and armour stay under 70% load.
::::

::::bracket{#strength-b-18-26 stage=early levels="18–26"}
- **Attributes:** Intelligence **8**, which every character needs at the Wharf. Then Vigor 17.
- **Gear check:** club +3 or better, First Dragon Ring and Life Ring on.
::::

::::bracket{#strength-b-27-40 stage=early levels="27–40"}
- **Attributes:** Vigor **20**, Endurance 10, Vitality 10, then Strength 16 and Dexterity 10 for the axe and the hammer.
- **Gear check:** club +4, then **+6** at McDuff. Royal Soldier's Ring on.
::::

::::bracket{#strength-b-41-55 stage=early levels="41–55"}
- **Attributes:** Endurance **15**, Vitality 14, Strength 22.
- **Gear check:** club +6, Ring of Blades on.
::::

::::bracket{#strength-b-56-70 stage=mid levels="56–70"}
- **Attributes:** Strength **28**, so one hand is enough for the club. Endurance 18, Vigor 26.
- **Gear check:** Golden Greataxe +5, club +7 or +8 after the valley.
::::

::::bracket{#strength-b-71-87 stage=mid levels="71–87"}
- **Attributes:** Strength 34, Vigor 30, Vitality 19, Endurance 20.
- **Gear check:** club **+9**, axe +6 or better, the Drangleic pieces, under 70% load.
::::

::::bracket{#strength-b-88-107 stage=mid levels="88–107"}
- **Attributes:** Strength **40**, Vigor 38, Vitality 25.
- **Gear check:** club +10, axe +9, Second Dragon Ring.
::::

::::bracket{#strength-b-108-121 stage=mid levels="108–121"}
- **Attributes:** Vigor **45**, then Adaptability 16 to drink a little faster.
- **Gear check:** both weapons +10, Third Dragon Ring.
- **Borrowed stats, while you borrow:** Strength 14 as well, so you can still use the club in both hands.
- **Borrowed stats, level 110:** change back to Vigor 41, Endurance 20, Vitality 25, Attunement 4, Strength 40, Dexterity 10, Adaptability 9, Intelligence 8, Faith 6.
- **Borrowed stats, level 118:** the same, but Vigor 45 and Adaptability 13. In between, add one Vigor for each level up to 45, then Adaptability.
::::

::::bracket{#strength-b-122-145 stage=late levels="122–145"}
- **Attributes:** Strength **48** and Dexterity **15** for both weapons together. Vigor 50, Vitality 28, Adaptability 19.
- **Gear check:** both weapons +10, Chloranthy Ring+2, Royal Soldier's Ring+1.
::::

::::bracket{#strength-b-146-157 stage=late levels="146–157"}
- **Attributes:** Vitality **32**, Adaptability 24 for full drinking speed, Endurance 23.
- **Gear check:** both weapons and the Drangleic pieces under 70% load.
::::

::::bracket{#strength-b-158-172 stage=late levels="158–172"}
- **Attributes:** Endurance 30, Vitality 40.
- **Gear check:** the same set. Add the Drangleic Helm if the load allows it.
::::

::::bracket{#strength-b-173-205 stage=late levels="173–205"}
- **Attributes:** Endurance 40, Vitality 49, Adaptability 32, Vigor 54, Strength 50.
- **Gear check:** Ring of Blades+2 and Royal Soldier's Ring+2 from the second playthrough.
::::

::::loot{#strength-loot-1 from=00-setup to=05-forest-2}
- **Look for:** Titanite Shards. You find four before the smith, enough for **+2**. All go into the club.
- **Equip if found:** **Stained Great Club**, [First Dragon Ring](db:rings/ring-first-dragon-ring), [Ring of Binding](db:rings/ring-ring-of-binding).
- **Swap when:** you have 14 Strength. The Broadsword then stays in the bag.
- **Keep:** the **Golden Greataxe** from the same chest. The Greatsword in the salamander pit is a little stronger than the axe but weighs 22, so you don't need to go there for it.
::::

::::loot{#strength-loot-2 from=06-heide to=09-pursuer}
- **Look for:** Titanite Shards and Large Titanite Shards, all for the club.
- **Equip if found:** [Life Ring](db:rings/ring-life-ring), [Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring), [Ring of Blades](db:rings/ring-ring-of-blades).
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
- **Equip if found:** [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1), [Stone Ring](db:rings/ring-stone-ring) if you like to stagger enemies.
- **Swap when:** a boss resists blunt hits. Then the axe comes out of the bag.
- **Keep:** every Large Titanite Shard, for the axe.
::::

::::loot{#strength-loot-5 from=23-town-2 to=31-rat-tails}
- **Look for:** seven more Chunks: one each in the Shaded Ruins and the Doors of Pharros, five in Tseldora. The first finishes the club's +9, the others go into the axe.
- **Equip if found:** [Chloranthy Ring](db:rings/ring-chloranthy-ring), in place of the Life Ring.
- **Swap when:** your Vitality reaches 19. The Drangleic pieces then fit beside one weapon.
- **Keep:** the **Boltstone** for a spare weapon. The achievement for McDuff's work can use it later.
::::

::::loot{#strength-loot-6 from=32-gutter to=39-crypt-2}
- **Look for:** **Titanite Slabs**. The [castle](step:35-castle-1-golem) has the first, for the club. The [shrine](step:37-amana-old-room) has the second, for the axe.
- **Equip if found:** [Second Dragon Ring](db:rings/ring-second-dragon-ring), [Royal Soldier's Ring+1](db:rings/ring-royal-soldiers-ring-plus-1).
- **Swap when:** a ring replaces its older version.
- **Leave:** the Great Club in the Gutter. It is the same weapon as yours, and a third set of stones buys you nothing.
::::

::::loot{#strength-loot-7 from=40-captive to=47-borrowed-stats}
- **Look for:** nothing you must have. A spare Slab lies in the Dragon Shrine.
- **Equip if found:** [Third Dragon Ring](db:rings/ring-third-dragon-ring).
- **Swap when:** you have it. The Second Dragon Ring comes off.
- **Leave:** Havel's set. It is too heavy next to a great club.
::::

::::loot{#strength-loot-8 from=48-shulva-1 to=67-before-ng}
- **Look for:** nothing for your weapons. Sell or save what the DLC hands out.
- **Equip if found:** [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2), [Life Ring+3](db:rings/ring-life-ring-plus-3). The [Strength Ring](db:rings/ring-strength-ring) may let you swing both weapons a few levels early: put it on and try.
- **Swap when:** you reach 48 Strength and 15 Dexterity, then try both weapons.
- **Keep:** the Fume Ultra Greatsword and other boss weapons for the collection only.
::::

::::loot{#strength-loot-9 from=68-r2-start to=87-r3-king}
- **Look for:** the +2 rings the route collects.
- **Equip if found:** [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2), [Royal Soldier's Ring+2](db:rings/ring-royal-soldiers-ring-plus-2).
- **Swap when:** each ring replaces its older version at once. For a farm, put item discovery gear on, and your own set back on before a boss.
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
