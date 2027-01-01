---
id: wolf-blood-warden
title: "Wolf-blood warden"
summary: "You guard the old wolf's grave and fight like him: low, wide sweeps, always moving, out on the far side before the answer comes. A greatsword in one hand, a dagger wedged in the other. Light armour and no shield."
online: "About level 42, when you trade the swamp Lord's soul for his sword. Before that you fight with a Claymore"
sources:
  - { title: "The Convergence wiki (weapons and covenants). The plan itself is ours, calculated from the 2.2.1 game data and not play-tested", url: "https://the-convergence-mod.wikidot.com/" }
  - { title: "Farron Greatsword, Fextralife (how the sword moves in the game without the mod)", url: "https://darksouls3.wiki.fextralife.com/Farron+Greatsword" }
stages:
  - { id: early, title: "The Claymore", from: "level 17" }
  - { id: mid, title: "Sword and dagger", from: "level 43" }
  - { id: late, title: "The full pack", from: "level 71" }
goals:
  - id: wolf-blood-warden-dex-20
    kind: other
    target: "Dexterity 20"
    by: "09-shrine-1"
    unlocks: "The Farron Greatsword. You start one point short of it"
  - id: wolf-blood-warden-scales
    kind: currency
    target: "9 **Titanite Scales**, none of them spent"
    by: "23-watchers"
    unlocks: "The Farron Greatsword at +3 on its first day"
  - id: wolf-blood-warden-sword
    kind: item
    target: "[Farron Greatsword](db:weapons/weapon-farron-greatsword)"
    by: "24-shrine-2"
    unlocks: "Your main weapon for the rest of all three playthroughs"
  - id: wolf-blood-warden-second-sword
    kind: item
    target: "[Wolf Knight's Greatsword](db:weapons/weapon-wolf-knights-greatsword)"
    by: "40-shrine-3"
    unlocks: "Dark damage for the bosses that fear it"
  - id: wolf-blood-warden-plus-10
    kind: other
    target: "Farron Greatsword **+10**"
    by: "51-shrine-4"
    unlocks: "About 580 attack, and the achievement for a +10 weapon"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Claymore**, Refined, +2 to +3", via: "step:03-high-wall-1-claymore", fallback: "Your Refined Shortsword" }
      - { stage: mid, item: "[Farron Greatsword](db:weapons/weapon-farron-greatsword), +3 to +5", via: "step:23-watchers-trade", fallback: "The Claymore, Refined" }
      - { stage: late, item: "[Farron Greatsword](db:weapons/weapon-farron-greatsword), +5 to +10", via: "step:51-shrine-4-ten", fallback: "The same sword at +5" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Your **Refined Shortsword**, and the **Composite Bow** for pulling enemies", via: "You start with them", fallback: "Firebombs" }
      - { stage: mid, item: "[Wolf Knight's Greatsword](db:weapons/weapon-wolf-knights-greatsword) +4, dark", via: "step:22-farron-3-wolf-altar", fallback: "**Human Pine Resin** on the first sword" }
      - { stage: late, item: "[Wolf Knight's Greatsword](db:weapons/weapon-wolf-knights-greatsword) +4. Later the [Rekindled Farron Greatsword](db:weapons/weapon-rekindled-farron-greatsword), fire", via: "step:70-rekindled-watcher", fallback: "**Charcoal Pine Resin** on the first sword" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Your **Buckler**", via: "You start with it", fallback: "Nothing. Hold the sword in both hands" }
      - { stage: mid, item: "Nothing. The dagger comes with the sword", via: "Take the shield off", fallback: "The Buckler, with the sword in one hand" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Leather** clothes you start in", via: "You wear them", fallback: "Anything under 70% load" }
      - { stage: mid, item: "**Sellsword** set, 16 weight", via: "step:20-farron-1-twinblades", fallback: "The Leather clothes" }
      - { stage: late, item: "**Nameless Knight** set, 28 weight, once you wear Havel's Ring", via: "step:22-farron-3-exiles", fallback: "The Sellsword set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Ring of Favor](db:rings/ring-ring-of-favor), then the [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:06-settlement-1-blind-room", fallback: "Any ring you find" }
      - { stage: mid, item: "Ring of Favor, Chloranthy Ring, [Telekinetic Band](db:rings/ring-telekinetic-band), [Farron Ring](db:rings/ring-farron-ring)", via: "step:22-farron-3-band", fallback: "[Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring), for the first blows of a fight" }
      - { stage: late, item: "[Havel's Ring](db:rings/ring-havels-ring), Chloranthy Ring, [Battlemage Band](db:rings/ring-battlemage-band), [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus)", via: "step:44-castle-2-trade", fallback: "The Ring of Favor for Havel's Ring, with the Sellsword set" }
---

::::play{#wolf-blood-warden-play}
- **The idea:** you copy the men who guard the wolf's grave. Come in from the side, sweep low, roll **through** to the far side, turn, sweep again.
- **Two halves:** until level 42 you use a **Claymore**. Then a boss gives you the real sword. The shared route takes another weapon for that soul, so follow your note there.
- **Start:** choose the class **Ranger** and the gift **Alchemy Reagents** or **Firebombs**. It starts with 19 Strength and 19 Dexterity, only one point short of the sword.
- **Strength, not Dexterity:** the sword grows more with Strength here. At +5, 40 Strength and 20 Dexterity give about 420 attack. The other way round gives only 390.
- **No shield:** rolls are your defence. Stay under **70%** load, always. The armour weights in this plan are calculated. The percentage in the equipment menu decides.
- **Magic:** none. All flasks into plain Estus, and all **Remains** into your sword.
- **Badges:** the wolf's own badge makes every swing 10% cheaper and collects his Swordgrass.
- **Honest warning:** this plan is calculated, not played. You do less damage per blow than a great hammer, and the sword takes no infusion. You win by hitting more often without being hit. If you like to stand still and block, choose another build.
::::

::::play{#wolf-blood-warden-play-early stage=early}
- **Hotbar:** Claymore right, Buckler left, Shortsword second. The Composite Bow goes into the second left slot. Estus, Firebombs and resin below.
- **In a fight:** both hands on the Claymore. One or two sweeps, roll, look again. Use the strong thrust in narrow halls, where a sweep hits the wall.
- **Bow:** pull one enemy from a group. Arrows are cheap, a lost fight isn't.
- **Practise the later style:** move sideways around the enemy and strike from his flank.
- **Positioning and defence:** you have little armour. Fight **one** enemy at once, and use the Buckler only against small blows.
- **Bosses:** lightning resin for the first ones, fire for :spoiler[the Deacons]. At :spoiler[the Crystal Sage] and :spoiler[Caimar] get to the side at once: a wide sweep finds them even when they move.
- **The men you want to copy:** watch how :spoiler[the Abyss Watchers] slide, cut and leave. That will be you.
- **Watch out for:** greed. The third sweep is the one that kills you.
::::

::::play{#wolf-blood-warden-play-mid stage=mid}
- **Hotbar:** Farron Greatsword right, nothing left. **Tap Y** and you hold the dagger as well.
- **In a fight:** low sweep, one more, then roll past and turn. Try **LB** and **LT** in a safe place first: the dagger has its own moves. In the game without the mod, it can knock a human-sized enemy's weapon aside. Nobody has confirmed that here.
- **The skill:** **Kindle Wolfblood** lunges low, and the strong attack after it sets the blade on **fire**. Use it as you close in on something that hates fire.
- **Groups:** this is where the sword shines. Sweep through all of them, leave on the far side, turn, sweep again.
- **Positioning and defence:** keep room around you, and never stop beside a wall.
- **Bosses:** physical damage is rarely cut before the castle, so the first sword is nearly always right. Change to the dark one for :spoiler[Yhorm], :spoiler[the Dancer] and :spoiler[the Beheaded Knight].
- **Watch out for:** load. Two greatswords together are too heavy until you wear Havel's Ring. Keep the second in the bag.
::::

::::play{#wolf-blood-warden-play-late stage=late}
- **Hotbar:** Farron Greatsword first. With Havel's Ring and light armour the dark sword fits into the second slot.
- **In a fight:** the same dance with better rings. Use resin before each boss.
- **The wolf's stance:** the dark sword's skill is a stance. The normal attack gives a low spin, the strong one a leaping somersault. Good against big, slow things, bad near an edge.
- **Positioning and defence:** you have health now, but still no shield. At the last bosses most strings are longer than two blows, so count them before you answer.
- **Bosses:** :spoiler[the Dragonslayer Armour] and :spoiler[Gael] take nearly half off a sweep. Use **thrusts** there, they lose less. At :spoiler[Darkeater Midir] hit only the head, never with the dark sword.
- **Later playthroughs:** early bosses have about three times the health. You never need to change your sword, only the resin.
- **Something new:** the swamp Lord's second form gives you a **burning** twin of your sword. It needs 15 Intelligence and 15 Faith, and it is worth it for your third playthrough.
- **Watch out for:** rolling away. Roll forward, like the wolf.
::::

::::bracket{#wolf-blood-warden-b-17-24 stage=early levels="17–24" after=09-shrine-1}
- **Attributes:** Dexterity **20**, one point and never more. Then Vigor **16**.
- **Spells:** none. All flasks into Estus.
- **Gear check:** **Claymore**, Refined, **+2** or **+3**. [Ring of Favor](db:rings/ring-ring-of-favor) on.
::::

::::bracket{#wolf-blood-warden-b-25-35 stage=early levels="25–35" after=16-caimar}
- **Attributes:** Strength **24**, Vigor **20**, Endurance **16**.
- **Spells:** none.
- **Gear check:** Claymore **+3**, about 270 attack. [Chloranthy Ring](db:rings/ring-chloranthy-ring) on. Every Titanite Scale still in your bag.
::::

::::bracket{#wolf-blood-warden-b-36-43 stage=early levels="36–43" after=24-shrine-2}
- **Attributes:** Strength **30**, Vitality **10**.
- **Spells:** none.
- **Gear check:** [Farron Greatsword](db:weapons/weapon-farron-greatsword) **+3**, about 345 attack. **Sellsword** set. Armour up to **20** with the Ring of Favor.
::::

::::bracket{#wolf-blood-warden-b-44-56 stage=mid levels="44–56" after=40-shrine-3}
- **Attributes:** Strength **38**, Vigor **24**, Endurance **17**.
- **Spells:** none.
- **Gear check:** first sword **+3**, or **+4** with 14 Scales. [Wolf Knight's Greatsword](db:weapons/weapon-wolf-knights-greatsword) **+4**, about 360 attack.
::::

::::bracket{#wolf-blood-warden-b-57-70 stage=mid levels="57–70" after=46-archdragon-1}
- **Attributes:** Strength **46**, Vigor **27**, Endurance **19**, Vitality **11**.
- **Spells:** none.
- **Gear check:** first sword **+5**, about 440 attack. [Havel's Ring](db:rings/ring-havels-ring) on. Armour up to **32** with one sword, **21** with two.
::::

::::bracket{#wolf-blood-warden-b-71-79 stage=late levels="71–79" after=58-dreg-1}
- **Attributes:** Strength **52**, Vigor **30**.
- **Spells:** none.
- **Gear check:** first sword **+10**, about 580 attack. [Battlemage Band](db:rings/ring-battlemage-band) and [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus) on.
::::

::::bracket{#wolf-blood-warden-b-80-92 stage=late levels="80–92" after=66-statues-1}
- **Attributes:** Strength **58**, Vigor **34**, Endurance **22**.
- **Spells:** none.
- **Gear check:** [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3) on.
::::

::::bracket{#wolf-blood-warden-b-93-105 stage=late levels="93–105" after=71-ending-1}
- **Attributes:** Vigor **38**, Intelligence **15**, Faith **15**.
- **Spells:** none. The nine points are for the burning twin of your sword.
- **Gear check:** the [Rekindled Farron Greatsword](db:weapons/weapon-rekindled-farron-greatsword) in the bag. Don't want it? Put the nine points into Strength.
::::

::::bracket{#wolf-blood-warden-b-106-115 stage=late levels="106–115" after=86-r2-kiln}
- **Attributes:** Strength **66**, Vigor **40**.
- **Spells:** none.
- **Gear check:** first sword **+10**, about 650 attack. The burning one at **+4** or more, if you feed it.
::::

::::bracket{#wolf-blood-warden-b-116-121 stage=late levels="116–121" after=92-r3-kiln}
- **Attributes:** Strength **70**, Endurance **24**.
- **Spells:** none.
- **Gear check:** first sword about 670 attack. The burning one about 700, but only at **+10**.
::::

::::loot{#wolf-blood-warden-loot-1 from=00-setup to=09-shrine-1}
- **Look for:** **Titanite Shards** for the Claymore. **Titanite Scales** go into the bag and stay there.
- **Equip if found:** the **Claymore** [on the side roof](step:03-high-wall-1-claymore) and the [Ring of Favor](step:06-settlement-1-blind-room).
- **Swap when:** at once. You have all the stats for the Claymore.
- **Keep:** **Twinkling Titanite** and every **Swordgrass**. Both are for the dark sword.
::::

::::loot{#wolf-blood-warden-loot-2 from=10-road to=23-watchers}
- **Look for:** the last Scales before the swamp Lord. Nine make your new sword +3.
- **Equip if found:** the [Chloranthy Ring](step:11-woods-flooded), [Lloyd's Sword Ring](step:17-cathedral-1-ring), the [Telekinetic Band](step:22-farron-3-band) and the [Farron Ring](step:23-watchers-hawkwood).
- **Swap when:** you find the **Sellsword** armour [on the balcony](step:20-farron-1-twinblades).
- **Keep:** the **Nameless Knight** set for later. It is too heavy today.
- **Astora Greatsword:** a good thrusting sword, but it would eat shards for only five phases. Leave it at +0.
::::

::::loot{#wolf-blood-warden-loot-3 from=24-shrine-2 to=40-shrine-3}
- **Look for:** Scales, 14 in all for +4, and the maze's **Titanite Slab**.
- **Equip if found:** the [Watchdogs of Farron](step:22-farron-3-watchdogs) badge, if you don't wear it yet, and the [Stone Clutch Ring](step:35-capital-clutch) for bosses you know. That ring also costs you 10% protection.
- **Swap when:** a boss fears dark. Then take the [Wolf Knight's Greatsword](db:weapons/weapon-wolf-knights-greatsword) out of the bag.
- **Keep:** **Titanite Shards**. Three of them and 1,000 souls buy one Swordgrass.
::::

::::loot{#wolf-blood-warden-loot-4 from=41-dancer to=57-friede}
- **Look for:** **Remains** of every size. The one Champion's you need [waits on the dark shrine's roof](step:45-untended-roof).
- **Equip if found:** the [Battlemage Band](step:44-castle-2-altar), [Havel's Ring](step:44-castle-2-trade), the [Hornet Ring](step:46-archdragon-1-hornet) against enemies you can stab, and the [Shell of Asmodeus](step:51-shrine-4-shells).
- **Swap when:** you wear Havel's Ring: either the Nameless Knight set or both swords.
- **[Wolf Ring](db:rings/ring-wolf-ring):** poise counts only during heavy swings. Try it when you are often stopped in the middle of a sweep.
::::

::::loot{#wolf-blood-warden-loot-5 from=58-dreg-1 to=71-ending-1}
- **Look for:** nothing for the first sword. New Scales are for its burning twin.
- **Equip if found:** the [Chloranthy Ring+3](step:62-midir-chloranthy).
- **Swap when:** a boss kills you in one string: a [Life Ring](step:65-shrine-5-handmaid) for the Battlemage Band.
- **Keep:** the [Rekindled Farron Greatsword](step:70-rekindled-watcher).
::::

::::loot{#wolf-blood-warden-loot-6 from=72-r2-start to=86-r2-kiln}
- **Look for:** 14 Scales and a slab for the burning sword.
- **Equip if found:** the [Life Ring+1](step:72-r2-start-ring).
- **Swap when:** the burning sword is at **+5** and the enemy isn't made of fire.
- **Old Wolf Curved Sword:** it needs **25 Dexterity**, five points that give your real sword little. Collect it, don't use it.
::::

::::loot{#wolf-blood-warden-loot-7 from=87-r3-start to=92-r3-kiln}
- **Look for:** the way to the last boss.
- **Equip if found:** nothing new. Your gear is final.
- **Swap when:** a boss resists one sword. Then take the other.
::::

::::note{#wolf-blood-warden-note-01-cemetery-character for=01-cemetery-character}
Choose the **Ranger** and the gift **Alchemy Reagents** or **Firebombs**. Its 19 Strength and 19 Dexterity are nearly all your sword needs.
::::

::::note{#wolf-blood-warden-note-01-cemetery-boss for=01-cemetery-boss}
**Refined Shortsword**, no bow.

:::plan
Stay close at its side. Two cuts after the heavy slam with both paws, then roll. When it breathes fire, go round to the side and cut again.
:::
::::

::::note{#wolf-blood-warden-note-02-firelink-smith for=02-firelink-smith}
Save your first **Titanite Shards**. The next part has a **Claymore**, and they belong in it, not in the Shortsword.
::::

::::note{#wolf-blood-warden-note-02-firelink-badges for=02-firelink-badges}
Keep your **Unkindled Warriors** badge on until you meet the wolf: 5% more physical damage, and it collects titanite.
::::

::::note{#wolf-blood-warden-note-02-firelink-spells for=02-firelink-spells}
None of these helps you. They are only for the list, so pay them when souls are spare.
::::

::::note{#wolf-blood-warden-note-03-high-wall-1-claymore for=03-high-wall-1-claymore}
Your weapon for the next 20 parts. You can use it **at once**, in one hand or two.
::::

::::note{#wolf-blood-warden-note-05-vordt-boss for=05-vordt-boss}
**Claymore** in both hands, with **Gold Pine Resin**.
::::

::::note{#wolf-blood-warden-note-05-vordt-trade for=05-vordt-trade}
This hammer isn't for you. It can wait, and its **Scales** must not go into it: your sword needs every one.
::::

::::note{#wolf-blood-warden-note-05-vordt-spend for=05-vordt-spend}
**1 Dexterity** first: 20 is what your later sword needs. Then Vigor. All shards into the **Claymore**.
::::

::::note{#wolf-blood-warden-note-09-shrine-1-weapon for=09-shrine-1-weapon}
**Claymore** to +2 or +3. Don't touch your **Titanite Scales** and **Twinkling Titanite**.
::::

::::note{#wolf-blood-warden-note-09-shrine-1-infuse for=09-shrine-1-infuse}
- Your first purchase here: **Refined Gem** 2,500, for the Claymore. It needs no coal.
- It also counts for the list of infusions in Part 51. Use the Sharp Gem there, not here.
::::

::::note{#wolf-blood-warden-note-09-shrine-1-tool for=09-shrine-1-tool}
No casting tool. Tick this and go on.
::::

::::note{#wolf-blood-warden-note-12-sage-boss for=12-sage-boss}
**Claymore** with **Gold Pine Resin**: lightning does 20% more. With Charcoal Pine Resin it is 10%.

:::plan
Run at him from the side and sweep twice. Your wide cut also clears his copies.
:::
::::

::::note{#wolf-blood-warden-note-13-yoel-kit for=13-yoel-kit}
Swords do less to the skeletons below. Carry the **Club** from the High Wall for them, and use **both** hands.
::::

::::note{#wolf-blood-warden-note-15-wolnir-boss for=15-wolnir-boss}
**Claymore** in both hands. A sword blow loses a fifth, so take your time. **Pale Pine Resin** helps: magic does 20% more.

:::plan
Your sideways style suits him. Two cuts after the last blow, then out.
:::
::::

::::note{#wolf-blood-warden-note-16-caimar-boss for=16-caimar-boss}
**Claymore**. Nothing of it is cut. Wear what protects against **magic**.

:::plan
Cut when he circles after a string, not when he jumps back. Your bow is no help: he steps aside and runs at you.
:::
::::

::::note{#wolf-blood-warden-note-19-deacons-boss for=19-deacons-boss}
**Claymore** with **Charcoal Pine Resin**: fire does 20% more. Use the thrust where you can.

:::plan
Sweep through the crowd and finish the wounded, because they heal.
:::
::::

::::note{#wolf-blood-warden-note-20-farron-1-twinblades for=20-farron-1-twinblades}
Put on the **Sellsword** armour from here: 16 weight, much better than leather, and you still roll well with a big sword.
::::

::::note{#wolf-blood-warden-note-21-farron-2-knight for=21-farron-2-knight}
**Claymore**. Plain blows lose nothing here.

:::plan
He fights like you will soon: long chains, short pauses. One cut per opening, and stamina for two rolls because of his dark hand.
:::
::::

::::note{#wolf-blood-warden-note-22-farron-3-demon for=22-farron-3-demon}
**Claymore**. Plain blows lose 40%, everything else 25%, so the fight is long.

:::plan
Cut his feet from behind, run out when he jumps, and stay away from the edge.
:::
::::

::::note{#wolf-blood-warden-note-22-farron-3-watchdogs for=22-farron-3-watchdogs}
Your covenant. Wear this badge from here on: swings cost 10% less stamina, and enemies drop **Swordgrass**.
::::

::::note{#wolf-blood-warden-note-22-farron-3-wolf-altar for=22-farron-3-wolf-altar}
- Your first **5 Swordgrass** go into the [Wolf Knight's Greatsword](db:weapons/weapon-wolf-knights-greatsword), 3,250 souls. The wolf sells it too, although the shared list names it only in Part 40.
- Give it 14 **Twinkling Titanite** for **+4**. The sword and shield in this step can wait.
::::

::::note{#wolf-blood-warden-note-23-watchers-boss for=23-watchers-boss}
- **Claymore**, not the dark sword: they take only half of the dark.
- **Keep his soul.** It is your sword.

:::plan
Fight in his own way: sideways, two cuts, out. Let the red-eyed one draw the others.
:::
::::

::::note{#wolf-blood-warden-note-23-watchers-trade for=23-watchers-trade}
- **Take another weapon here.** Trade the soul and 10,000 souls for the [Farron Greatsword](db:weapons/weapon-farron-greatsword), not for the Wolf Knight's Sword.
- Leave this step open. You get the Wolf Knight's Sword for the same Lord's next soul, in Part 66.
::::

::::note{#wolf-blood-warden-note-23-watchers-hawkwood for=23-watchers-hawkwood}
Yours: this ring makes weapon skills cheaper, and you use **Kindle Wolfblood** often.
::::

::::note{#wolf-blood-warden-note-24-shrine-2-weapon for=24-shrine-2-weapon}
**9 Titanite Scales** into the **Farron Greatsword**: +3. The Claymore gets nothing more.
::::

::::note{#wolf-blood-warden-note-24-shrine-2-infuse for=24-shrine-2-infuse}
Your new sword takes no gem. The Claymore is Refined already. Tick this.
::::

::::note{#wolf-blood-warden-note-24-shrine-2-tool for=24-shrine-2-tool}
No tool. Tick this, and keep every **Remains** you find for your sword.
::::

::::note{#wolf-blood-warden-note-26-lake-1-demon for=26-lake-1-demon}
**Wolf Knight's Greatsword**: dark isn't cut, plain blows lose a fifth. Don't own it yet? **Human Pine Resin**.

:::plan
Cut the legs from behind. Run out at the slow, high wind-up and return after the blast.
:::
::::

::::note{#wolf-blood-warden-note-28-lake-3-boss for=28-lake-3-boss}
**Farron Greatsword**. Don't use its skill here: the fire on the blade would do very little.

:::plan
Cut his side, leave after two. When he slams three times, wait for the fourth burst.
:::
::::

::::note{#wolf-blood-warden-note-32-irithyll-4-handin for=32-irithyll-4-handin}
**Large Titanite Shards** aren't for you. Spend on levels.
::::

::::note{#wolf-blood-warden-note-36-labyrinth-maze for=36-labyrinth-maze}
This **Titanite Slab** is for the **Farron Greatsword**: +5, as soon as it is +4.
::::

::::note{#wolf-blood-warden-note-37-yhorm-boss for=37-yhorm-boss}
**Wolf Knight's Greatsword**: dark does 20% more. Carry the **Storm Ruler** in the second slot, and take off helmet and gauntlets for its weight.

:::plan
Cut the resting hand, then the head when he sinks. One Storm Ruler hit, after he has lost a fifth of his health, brings him down too. Leave the head early: fire bursts there.
:::
::::

::::note{#wolf-blood-warden-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
**Farron Greatsword** with **Charcoal Pine Resin** or its own fire: 20% more. Only the head, never the legs.
::::

::::note{#wolf-blood-warden-note-39-aldrich-boss for=39-aldrich-boss}
**Farron Greatsword** with **Gold Pine Resin**: lightning does 15% more. He takes 40% off dark.

:::plan
Stay within a few steps of his front, so he doesn't cast. Never behind him. When he sinks, keep running.
:::
::::

::::note{#wolf-blood-warden-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: the dark sword, if you don't have it, then levels, then Scales you still lack. No spells. Keep one champion soul for the **Shell of Asmodeus**.
::::

::::note{#wolf-blood-warden-note-40-shrine-3-altar-wolf for=40-shrine-3-altar-wolf}
The **Wolf Knight's Greatsword** comes first. The other two swords are for the list only.
::::

::::note{#wolf-blood-warden-note-40-shrine-3-weapon for=40-shrine-3-weapon}
**Farron Greatsword** to **+4** with 14 Scales in all. One or two are missing until the castle. Greirat sells one for 18,000 souls. The **Slab** goes into this sword, not into the dark one.
::::

::::note{#wolf-blood-warden-note-41-dancer-boss for=41-dancer-boss}
**Wolf Knight's Greatsword**: she takes 20% more from dark.

:::plan
Stay at her back and circle with her. Cut once when a string seems over, because often one more follows.
:::
::::

::::note{#wolf-blood-warden-note-42-garden-boss for=42-garden-boss}
**Farron Greatsword**. Dark loses 40% here.

:::plan
Roll past the blade to his side, cut twice, leave. After his change stay away from the dark arm.
:::
::::

::::note{#wolf-blood-warden-note-44-castle-2-boss for=44-castle-2-boss}
**Wolf Knight's Greatsword**: dark does 15% more, and his second part cuts plain blows but not dark.
::::

::::note{#wolf-blood-warden-note-44-castle-2-trade for=44-castle-2-trade}
**Havel's Ring** changes your day: the Nameless Knight set with one sword, or the Sellsword set with both.
::::

::::note{#wolf-blood-warden-note-45-untended-boss for=45-untended-boss}
**Farron Greatsword**. Both of them shrug off dark.

:::plan
First one: behind the legs, and away at the long wind-up. Second one: close, one cut after her two. Carry something against bleeding.
:::
::::

::::note{#wolf-blood-warden-note-46-archdragon-1-boss for=46-archdragon-1-boss}
**Farron Greatsword** with **Pale Pine Resin**: magic does 15% more. A sweep loses 40%, a **thrust** only a fifth. No resin? Then the dark sword.
:::plan
One cut per opening, not two. Your circling is just right here.
:::
::::

::::note{#wolf-blood-warden-note-47-archdragon-2-boss for=47-archdragon-2-boss}
**Farron Greatsword** for the flying one, and **Human Pine Resin** on it for the rider.

:::plan
Only the head of the flying one. At about 60% of the rider's health step well back before the storm.
:::
::::

::::note{#wolf-blood-warden-note-50-princes-boss for=50-princes-boss}
**Farron Greatsword** with **Gold Pine Resin**. The elder cuts plain blows by a fifth, and lightning does 15% more.
::::

::::note{#wolf-blood-warden-note-51-shrine-4-ten for=51-shrine-4-ten}
- This is the **Farron Greatsword**. After +5 it takes Metallic stones: 3 Shards, 3 Large Shards, 2 Chunks and 1 Slab.
- **Greirat** sells them all for **69,000** souls and your saved Remains. Use the loose stones you found first.
::::

::::note{#wolf-blood-warden-note-51-shrine-4-gems for=51-shrine-4-gems}
You have made the **Refined** infusion already, so you need only 14 gems.
::::

::::note{#wolf-blood-warden-note-51-shrine-4-shells for=51-shrine-4-shells}
**Asmodeus** first: 12% more weapon damage, cheaper swings and 12% more load.
::::

::::note{#wolf-blood-warden-note-53-pontiff-boss for=53-pontiff-boss}
**Farron Greatsword** with **Charcoal** or **Gold Pine Resin**.

:::plan
Parts one and two are the smaller half. Keep **half your flasks** for part three, when he heals to full and takes up the spear. Roll towards the sword side, and don't cut while he heals.
:::
::::

::::note{#wolf-blood-warden-note-56-ariandel-3-boss for=56-ariandel-3-boss}
**Farron Greatsword** with **Charcoal Pine Resin**. A sweep loses 30% on the man, a **thrust** nothing, and fire does a tenth more.

:::plan
Take it slowly until the man has about a quarter left. Then give all you have: the wolf comes only near his end.
:::
::::

::::note{#wolf-blood-warden-note-57-friede-boss for=57-friede-boss}
**Farron Greatsword** with **Human Pine Resin** for her first and last part.

:::plan
Your sweep is wide enough to catch her as she lands. Cut once when a string ends, never twice. Leave the bow in the bag: she dashes at archers.
:::
::::

::::note{#wolf-blood-warden-note-59-dreg-2-boss for=59-dreg-2-boss}
**Farron Greatsword**. Plain blows lose about a third in the first half and nothing in the second.

:::plan
Let your helper hold one demon, and fight the other from its front, at the head.
:::
::::

::::note{#wolf-blood-warden-note-62-midir-boss for=62-midir-boss}
**Farron Greatsword**, never the dark one. Plain blows lose 60%, but the **head** takes about double.

:::plan
Stay in front and wait for the head to come down. Use the skill's strong thrust there.
:::
::::

::::note{#wolf-blood-warden-note-63-euclus-boss for=63-euclus-boss}
**Farron Greatsword** and lightning protection. He cuts everything by about a third.

:::plan
Here your sideways style is **wrong**: at his flank he grabs you. Stay in front and a little to one side.
:::
::::

::::note{#wolf-blood-warden-note-64-gael-boss for=64-gael-boss}
A sweep loses 45%, a **thrust** 35%. Use the skill's lunge and its strong thrust when his sword sticks in the ground.

:::plan
In the second part wait for the cape before you cut. In the third watch the ground: lightning strikes where the skulls lie.
:::
::::

::::note{#wolf-blood-warden-note-65-shrine-5-plan for=65-shrine-5-plan}
You need none of the spells. Life Ring first, then levels. Close the spell steps with what the rematches pay.
::::

::::note{#wolf-blood-warden-note-65-shrine-5-weapon for=65-shrine-5-weapon}
**Farron Greatsword** at **+10** already? Then tick this. The dark sword stays at +4: its next stones cost more than they give you.
::::

::::note{#wolf-blood-warden-note-65-shrine-5-tool for=65-shrine-5-tool}
No tool. Skip this.
::::

::::note{#wolf-blood-warden-note-66-statues-1-vordt for=66-statues-1-vordt}
**Human Pine Resin** on the finished sword: dark does 10% more.
::::

::::note{#wolf-blood-warden-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
- You own the **Farron Greatsword** already. Trade this soul for the [Wolf Knight's Sword](db:weapons/weapon-wolf-knights-sword) instead.
- Then tick this step and the one you left open in Part 23. **Pale Pine Resin** helps in the fight.
::::

::::note{#wolf-blood-warden-note-67-statues-2-armour for=67-statues-2-armour}
**Farron Greatsword** with **Pale Pine Resin**, and thrusts: they lose a fifth, a sweep loses 40%.
::::

::::note{#wolf-blood-warden-note-67-statues-2-headless for=67-statues-2-headless}
**Human Pine Resin** on the finished sword. It beats the dark sword by now.
::::

::::note{#wolf-blood-warden-note-68-farm-1-watchdogs for=68-farm-1-watchdogs}
The Black Lotus needs 17 Intelligence and 17 Faith. It is only for the list.
::::

::::note{#wolf-blood-warden-note-69-kiln-boss for=69-kiln-boss}
**Farron Greatsword** with **Gold Pine** or **Human Pine Resin**. Don't light the blade with the skill after that: he cuts fire by 40%.

:::plan
Cut once after each string. When he begins to **heal** himself, run in and press him.
:::
::::

::::note{#wolf-blood-warden-note-70-rekindled-watcher for=70-rekindled-watcher}
The master of your style, and his sword is the prize. **Farron Greatsword** with **Pale Pine Resin**, and fire protection.
::::

::::note{#wolf-blood-warden-note-70-rekindled-yhorm for=70-rekindled-yhorm}
**Farron Greatsword** with **Human** or **Gold Pine Resin**. Don't count on the Storm Ruler.

:::plan
Stay at his feet and cut the resting hand. At 40% of his health run far out for a few seconds.
:::
::::

::::note{#wolf-blood-warden-note-72-r2-start-kept for=72-r2-start-kept}
Both swords, all rings and badges stay. You need nothing new to be strong here.
::::

::::note{#wolf-blood-warden-note-72-r2-start-guardian for=72-r2-start-guardian}
The same fight with the real sword. Its health has more than tripled, so don't hurry.
::::

::::note{#wolf-blood-warden-note-72-r2-start-sword for=72-r2-start-sword}
It looks like your style, but the burning twin of your own sword is better for you. Only for the list.
::::

::::note{#wolf-blood-warden-note-73-r2-settlement-demon for=73-r2-settlement-demon}
**Farron Greatsword** with **Pale Pine Resin**. No fire on the blade, so leave the skill alone.
::::

::::note{#wolf-blood-warden-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
**Farron Greatsword** with **Pale Pine Resin**: magic does 20% more, a sword blow a fifth less.
::::

::::note{#wolf-blood-warden-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
**Farron Greatsword** with its own fire or **Charcoal Pine Resin**. Sweep through the whole crowd.
::::

::::note{#wolf-blood-warden-note-76-r2-graves-boss for=76-r2-graves-boss}
**Farron Greatsword**, nothing dark. Bring a cure for bleeding.
::::

::::note{#wolf-blood-warden-note-77-r2-farron-boss for=77-r2-farron-boss}
- **Farron Greatsword** with **Pale Pine Resin**.
- Do you still lack one of his three trades? Then this soul pays for it.
::::

::::note{#wolf-blood-warden-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
**Charcoal Pine Resin** or the skill's fire, on the head or the belly.
::::

::::note{#wolf-blood-warden-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
**Farron Greatsword**. Close in front of him, never at the tail.
::::

::::note{#wolf-blood-warden-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
He cuts slashes and thrusts by 40%. By the data your plain sweeps count as neither. **Gold** or **Human Pine Resin**, no lunging thrusts.
::::

::::note{#wolf-blood-warden-note-81-r2-castle-dancer for=81-r2-castle-dancer}
**Human Pine Resin**. Circle with her, and count one more cut than you see.
::::

::::note{#wolf-blood-warden-note-82-r2-archives-knight for=82-r2-archives-knight}
**Human Pine Resin**, all flasks as Estus, and time.
::::

::::note{#wolf-blood-warden-note-82-r2-archives-princes for=82-r2-archives-princes}
**Gold Pine Resin** for the elder.
::::

::::note{#wolf-blood-warden-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
**Charcoal** or **Gold Pine Resin**. Half your flasks belong to the part with the spear.
::::

::::note{#wolf-blood-warden-note-84-r2-farm-2-buy for=84-r2-farm-2-buy}
Your **Swordgrass** is worth a second look: sell none until you have counted the wolf's list.
::::

::::note{#wolf-blood-warden-note-85-r2-farm-3-giants for=85-r2-farm-3-giants}
Nothing at this tree is for you. Use spare souls for **Titanite Scales** and the burning sword.
::::

::::note{#wolf-blood-warden-note-86-r2-kiln-boss for=86-r2-kiln-boss}
Same as the first time: **Gold** or **Human Pine Resin**, no fire.
::::

::::note{#wolf-blood-warden-note-87-r3-start-guardian for=87-r3-start-guardian}
The first sword, and no fire: it shrugs off part of that. **Pale Pine Resin** does a little more.
::::

::::note{#wolf-blood-warden-note-87-r3-start-vordt for=87-r3-start-vordt}
**Human Pine Resin**. Frost does nothing to him, so don't waste it.
::::

::::note{#wolf-blood-warden-note-87-r3-start-wolnir for=87-r3-start-wolnir}
**Pale Pine Resin** and your sideways dance.
::::

::::note{#wolf-blood-warden-note-88-r3-lords-1-knight for=88-r3-lords-1-knight}
The burning sword, if it is ready, or the plain one. Nothing dark.
::::

::::note{#wolf-blood-warden-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
**Pale Pine Resin** on the first sword. Your last match with the men you learned from.
::::

::::note{#wolf-blood-warden-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
**Gold** or **Human Pine Resin**. Hand first, then the head. Leave the burning sword in the bag.
::::

::::note{#wolf-blood-warden-note-90-r3-castle-knight for=90-r3-castle-knight}
**Human Pine Resin**, or the burning sword: fire does a little more as well.
::::

::::note{#wolf-blood-warden-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
The burning sword or **Charcoal Pine Resin**, and half the flasks for the last part.
::::

::::note{#wolf-blood-warden-note-92-r3-kiln-boss for=92-r3-kiln-boss}
The last hunt. First sword, **Gold Pine Resin**, no fire. Roll forward.
::::
