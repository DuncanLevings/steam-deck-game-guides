---
id: dragonbreaker
title: "Dragonbreaker"
summary: "The biggest weapons in both hands. Every hit counts, most enemies fall over."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://www.nexusmods.com/darksouls/mods/1372" }
stages:
  - { id: early, title: "Zweihander",    from: "level 7" }
  - { id: mid,   title: "Heavy hitter",  from: "level 21" }
  - { id: late,  title: "Dragon's tooth", from: "goal:dragonbreaker-tooth" }
goals:
  - id: dragonbreaker-zweihander
    kind: item
    target: "Zweihander (24 Strength, or 16 in both hands, and 10 Dexterity)"
    by: "04-parish"
    unlocks: "Your weapon for the first half"
  - id: dragonbreaker-wolf
    kind: item
    target: "[Wolf Ring](db:rings/ring-146)"
    by: "06-darkroot"
    unlocks: "40 poise, so that small hits don't stop your swing"
  - id: dragonbreaker-ten
    kind: item
    target: "Your main weapon at +10"
    by: "22-cathedral"
    unlocks: "Enough damage for the rest of Anor Londo"
  - id: dragonbreaker-tooth
    kind: item
    target: "[Dragon Tooth](db:rare-weapons/rare-854000) (35 Strength, or 24 in both hands)"
    by: "44-ash-lake-2"
    unlocks: "A huge club that needs only Dragon Scales"
    steps: [dragonbreaker-tooth-up]
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Bastard Sword (16 Strength, 10 Dexterity)", via: "You find it in the Asylum as a Bandit", fallback: "A Longsword from Andre, 1,000 souls" }
      - { stage: early, item: "Zweihander, held in both hands", via: "step:04-parish-lift", fallback: "Bastard Sword" }
      - { stage: mid, item: "Demon's Great Hammer, held in both hands (26 Strength; 38 in one hand)", via: "step:dragonbreaker-hammer", fallback: "Zweihander +10" }
      - { stage: late, item: "[Dragon Tooth](db:rare-weapons/rare-854000) +5, or the Demon's Great Hammer +15 if you have it", via: "step:dragonbreaker-tooth-up", fallback: "Zweihander +15" }
  - slot: Second weapon
    tiers:
      - { stage: mid, item: "Zweihander, for enemies that blunt weapons hurt less", via: "You own it already. Keep it in your bag", fallback: "Claymore from the [Parish](step:04-parish-black-knight)" }
      - { stage: late, item: "Zweihander +10 or better", via: "step:46-smithing-1-strongest", fallback: "Zweihander at any level" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Large Leather Shield, for arrows. You lower it to swing with both hands", via: "You find it in the Asylum as a Bandit", fallback: "Heater Shield from the Burg merchant" }
      - { stage: mid, item: "Grass Crest Shield (10 Strength), which refills stamina faster", via: "step:06-darkroot-tower", fallback: "Large Leather Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "What you find, as long as you stay under half of your carry limit", via: "You start in it", fallback: "Hard Leather set" }
      - { stage: mid, item: "Elite Knight set, piece by piece as your limit grows", via: "step:18-sens-2-merchant", fallback: "The same set lies free in the valley of the [Catacombs](step:30-catacombs-valley)" }
      - { stage: late, item: "One or two pieces of Havel's armour, if you still roll fast", via: "step:44-ash-lake-2-havel", fallback: "Elite Knight set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Wolf Ring](db:rings/ring-146) and [Cloranthy Ring](db:rings/ring-104)", via: "The first lies behind a false wall in Darkroot, the second by the [Darkroot bonfire](step:06-darkroot-bonfire)", fallback: "Any ring you find" }
      - { stage: mid, item: "Wolf Ring and [Havel's Ring](db:rings/ring-100), 20% more carry limit", via: "step:14-gaping-dragon-havel", fallback: "Wolf Ring and Cloranthy Ring" }
      - { stage: late, item: "Wolf Ring and [Ring of Favor and Protection](db:rings/ring-143), never taken off", via: "step:25-darkmoon-lautrec", fallback: "Wolf Ring and Havel's Ring" }
---

::::play{#dragonbreaker-play}
- **The idea:** one hit from you is worth three from anyone else, and it knocks most enemies down. Start as a **Bandit**. Take the **10 Black Firebombs** as your gift: they win you a great hammer in the first ten minutes.
- **Hotbar:** big weapon in the right hand, a light shield in the left. Estus first in the items.
- **Positioning and defence:** press **Y** and hold the weapon in both hands. This makes your Strength count half as much again. Stay under half of your carry limit so that you roll fast.
- **Watch out for:** a missed swing costs a lot of time and stamina. Always keep enough stamina for one roll.
::::

::::play{#dragonbreaker-play-early stage=early}
- **Hotbar:** Bastard Sword, then the Zweihander from Firelink.
- **In a fight:** the heavy attack (**RT**) slams down and flattens hollows and soldiers. Hit them again as they get up.
- **Bosses:** one swing after each of their attacks, never two. Then roll.
- **Watch out for:** walls. A long sword bounces off them, so step back into the open before you swing.
::::

::::play{#dragonbreaker-play-mid stage=mid}
- **Hotbar:** Demon's Great Hammer if you have it. The Zweihander stays with you for bosses that blunt weapons hurt less.
- **In a fight:** let the shield down and swing first. With the Wolf Ring, a light hit no longer stops you.
- **Bosses:** wait for the end of a combo, then one heavy hit. Resins work on both weapons.
- **Watch out for:** blunt weapons do less to :spoiler[the Stray Demon and the Demon Firesage]. Take the Zweihander there. The hammer weighs 20 and the Zweihander 10, and a spare weapon in the second slot counts too. Carry one and leave the other in your bag.
::::

::::play{#dragonbreaker-play-late stage=late}
- **Hotbar:** Dragon Tooth or Demon's Great Hammer, both in two hands.
- **In a fight:** one swing for one enemy. Rest your stamina behind the shield in between.
- **Bosses:** :spoiler[Artorias and Kalameet] take the most from blunt weapons. Your heavy hits also stop :spoiler[Artorias] sooner when he gathers dark light.
- **Watch out for:** Havel's whole set weighs 50. All of it together will end your fast roll.
::::

::::bracket{#dragonbreaker-b-07-20 stage=early levels="7–20" after=06-darkroot}
- **Attributes:** your 16 Strength is enough for the Zweihander in both hands. Vitality 16, Endurance 17, Strength 18.
- **Gear check:** the Zweihander at +3 or better, and a fast roll with it.
::::

::::bracket{#dragonbreaker-b-21-45 stage=mid levels="21–45" after=18-sens-2}
- **Attributes:** Vitality 25, Endurance 25, Strength **26** for the great hammer in both hands.
- **Gear check:** the Wolf Ring on. Your main weapon at +5 or better.
::::

::::bracket{#dragonbreaker-b-46-70 stage=mid levels="46–70" after=32-oolacile}
- **Attributes:** Strength 35, Vitality 33, Endurance 33.
- **Gear check:** the main weapon at +10.
::::

::::bracket{#dragonbreaker-b-71-95 stage=late levels="71–95" after=45-kiln-farm}
- **Attributes:** Vitality 41, Endurance 40, Strength 45.
- **Gear check:** the main weapon at +12 or better, or the Dragon Tooth at +3.
::::

::::bracket{#dragonbreaker-b-96-120 stage=late levels="96 and up" after=61-r2-kings}
- **Attributes:** Strength **50**, where it stops paying. Vitality 52, Endurance 49.
- **Gear check:** the hammer or Zweihander at +15, the Dragon Tooth at +5.
::::

::::loot{#dragonbreaker-loot-1 from=00-setup to=07-lower-burg}
- **Look for:** a **Short Bow** for the dragon's tail in the Parish. It wants 12 Dexterity and you have 10, so it shoots weaker. Bring more than 40 arrows. Then Titanite Shards. If you have the great hammer, save them for it until you have 26 Strength. If you don't, they go into the Zweihander.
- **Equip if found:** Zweihander, [Wolf Ring](step:06-darkroot-wolf), Grass Crest Shield.
- **Swap when:** you hold the Zweihander. The Bastard Sword is done.
::::

::::loot{#dragonbreaker-loot-2 from=08-depths to=18-sens-2}
- **Look for:** Large Titanite Shards.
- **Equip if found:** [Havel's Ring](db:rings/ring-100).
- **Swap when:** the [Dragon King Greataxe](db:rare-weapons/rare-752000) (35 Strength) is in your bag: leave it there. On paper it is weaker than your weapons at +10, and it takes no resin.
::::

::::loot{#dragonbreaker-loot-3 from=19-anor-londo to=29-four-kings}
- **Look for:** Titanite Chunks. Keep the slab from the Asylum's cellar for your main weapon.
- **Equip if found:** the armour of Tarkus, one piece at a time.
- **Swap when:** the Kings are dead. Then put the [Ring of Favor and Protection](db:rings/ring-143) on for good. Before that, both ring slots have a job in the dark.
::::

::::loot{#dragonbreaker-loot-4 from=30-catacombs to=43-izalith}
- **Look for:** **Dragon Scales**, for the Dragon Tooth later. Don't spend them on anything else.
- **Equip if found:** the free Elite Knight set (Catacombs).
- **Swap when:** the skeletons in the Catacombs keep standing up. Kill the necromancer with the lantern first. Or let Andre, who has the Divine Ember from you, turn a cheap weapon at +5 into a Divine one, which keeps them down. You need a Divine weapon for an achievement later anyway.
::::

::::loot{#dragonbreaker-loot-5 from=44-ash-lake-2 to=50-dream-gwyn}
- **Look for:** the rest of the Dragon Scales, and Titanite Chunks for the smithing phases.
- **Equip if found:** [Dragon Tooth](step:44-ash-lake-2-havel), and Havel's gauntlets or helm.
- **Swap when:** the Dragon Tooth is at +3 or better, unless your hammer is already at +10. Then the hammer still hits harder on paper.
::::

::::loot{#dragonbreaker-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** the upgraded Wolf and Havel's rings along the way.
- **Equip if found:** the other hammers and axes, for fun. Smough's Hammer asks for 36 Strength or more.
- **Swap when:** you'd like a change. Nothing in the later runs is needed for this build.
::::

::::note{#dragonbreaker-note-01-asylum-class for=01-asylum-class}
Pick the **Bandit** and the **10 Black Firebombs**. They can win you a great hammer at the first boss.
::::

::::note{#dragonbreaker-note-01-asylum-demon for=01-asylum-demon}
Did you beat it with your bombs already? Tick this off. If not, use the **Bastard Sword** in both hands.
::::

::::note{#dragonbreaker-note-02-firelink-level for=02-firelink-level}
Your 16 Strength is enough for now. Put the first points into Vitality and Endurance.
::::

::::note{#dragonbreaker-note-03-upper-burg-taurus for=03-upper-burg-taurus}
**Gold Pine Resin** on the Bastard Sword for the demon.

:::plan
You hit hard. Strike the knight **once** with one hand and look at his health before you do it again.
:::
::::

::::note{#dragonbreaker-note-04-parish-andre for=04-parish-andre}
Got the great hammer? Then keep your shards for it, until you have **26** Strength. If you don't, keep them for the **Zweihander**, which you pick up at the end of this part.
::::

::::note{#dragonbreaker-note-04-parish-lift for=04-parish-lift}
The **Zweihander** by the shaft is your weapon for the first half. Hold it in both hands with **Y**: then 16 Strength is enough.
::::

::::note{#dragonbreaker-note-05-first-bell-ready for=05-first-bell-ready}
No great hammer? Then all your shards go into the **Zweihander** now, +3 or better.
::::

::::note{#dragonbreaker-note-05-first-bell-gargoyles for=05-first-bell-gargoyles}
**Zweihander** in both hands with a **Charcoal Pine Resin** from the Burg. Fire hurts these most.

:::plan
One heavy slam (**RT**) after each combo, then step to the side. Don't stand on the edge when you swing.
:::
::::

::::note{#dragonbreaker-note-06-darkroot-wolf for=06-darkroot-wolf}
Put it on right away and keep it on. With 40 more poise, small hits no longer stop your swing.
::::

::::note{#dragonbreaker-note-06-darkroot-butterfly for=06-darkroot-butterfly}
Bring **Firebombs** for the time it's in the air, and your second **Charcoal Pine Resin** for the Zweihander.

:::plan
When it settles, use heavy blows on the head. You have time for two.
:::
::::

::::note{#dragonbreaker-note-06-darkroot-tower for=06-darkroot-tower}
The **Grass Crest Shield** goes on your left arm. You carry it for the stamina.
::::

::::note{#dragonbreaker-note-06-darkroot-andre for=06-darkroot-andre}
Main weapon to **+5**. Nine shards do it.
::::

::::note{#dragonbreaker-note-07-lower-burg-capra for=07-lower-burg-capra}
**Gold Pine Resin** on the Zweihander.

:::plan
The room is too small for your sword. Do as much as you can out in the street, and use the drop from the ledge inside.
:::
::::

::::note{#dragonbreaker-note-08-depths-domhnall for=08-depths-domhnall}
Keep this **Dragon Scale** and every other one. Ten of them raise a huge club near the end of this run.
::::

::::note{#dragonbreaker-note-08-depths-embers for=08-depths-embers}
All Large Titanite Shards go into your main weapon. Buy about 5 **Charcoal Pine Resins** from the aqueduct merchant, 500 each.
::::

::::note{#dragonbreaker-note-10-swamp-mildred for=10-swamp-mildred}
She is slow and you hit harder. One heavy blow knocks her down.
::::

::::note{#dragonbreaker-note-12-quelaag-boss for=12-quelaag-boss}
**Gold Pine Resin** on your weapon, and a second one in the item slot.

:::plan
One blow at the spider's side while it spits. Use the second resin when her sister joins: she has no defence against lightning and falls to a few hits.
:::
::::

::::note{#dragonbreaker-note-13-ceaseless-boss for=13-ceaseless-boss}
No resin for this one: you have nothing that adds magic yet, and fire does nothing.

:::plan
Hold your heavy blow until the arm lies on the ledge. One is enough, then step back.
:::
::::

::::note{#dragonbreaker-note-14-gaping-dragon-boss for=14-gaping-dragon-boss}
**Gold Pine Resin**, both hands. The axe from its tail isn't for you: it's weaker than your weapon at +10.
::::

::::note{#dragonbreaker-note-14-gaping-dragon-havel for=14-gaping-dragon-havel}
His ring is yours: 20% more carry limit. Wear it next to the Wolf Ring.

:::plan
Take the Zweihander rather than a hammer. You need the quick backstab more than the big blow.
:::
::::

::::note{#dragonbreaker-note-15-valley-ghosts for=15-valley-ghosts}
**Rickert** sells **Pale Pine Resin** for 1,000. It adds magic to your weapon. Buy 3: one for the end of the Fortress, two for the pair in the cathedral.
::::

::::note{#dragonbreaker-note-15-valley-undead-dragon for=15-valley-undead-dragon}
**Charcoal** or **Gold Pine Resin**, whichever you have more of. Both are its weak sides.
::::

::::note{#dragonbreaker-note-16-asylum-return-stray for=16-asylum-return-stray}
**Zweihander** with Gold Pine Resin, not the hammer. Blunt weapons do less to it.
::::

::::note{#dragonbreaker-note-18-sens-2-merchant for=18-sens-2-merchant}
Buy the **Elite Knight** body first, then the legs, as far as your fast roll allows.
::::

::::note{#dragonbreaker-note-18-sens-2-golem for=18-sens-2-golem}
**Gold** or **Pale Pine Resin**. Hammer and Zweihander are equally good.

:::plan
Your heavy blows hardly stagger it. Hit once per swing and never with your back to the edge.
:::
::::

::::note{#dragonbreaker-note-20-anor-londo-2-smith for=20-anor-londo-2-smith}
Bring your main weapon to **+10**. This is worth more than any piece of armour now.
::::

::::note{#dragonbreaker-note-21-silver-knights-farm for=21-silver-knights-farm}
Heavy blows in both hands break through their shields and knock most of them down.
::::

::::note{#dragonbreaker-note-22-cathedral-pair for=22-cathedral-pair}
**Zweihander** with a **Pale Pine Resin**, not the hammer: the big one shrugs off blunt weapons.

:::plan
Your swing is wide. When both are close, use the slam (**RT**), so you hit only the thin one. After he falls, use the second resin.
:::
::::

::::note{#dragonbreaker-note-22-cathedral-hammer for=22-cathedral-hammer}
This hammer needs 36 Strength or more, and it's only for fun here. Don't put titanite into it.
::::

::::note{#dragonbreaker-note-24-painted-world-2-priscilla for=24-painted-world-2-priscilla}
**Charcoal Pine Resin**, both hands.

:::plan
One heavy blow at the footprints makes her visible at once.
:::
::::

::::note{#dragonbreaker-note-24-painted-world-2-dream for=24-painted-world-2-dream}
**Charcoal Pine Resin** again. One blow after each of her swings, never two.
::::

::::note{#dragonbreaker-note-25-darkmoon-lautrec for=25-darkmoon-lautrec}
His ring is one of your lasting ones. Leave it in the bag until the Kings are dead.
::::

::::note{#dragonbreaker-note-26-sif-sif for=26-sif-sif}
**Charcoal Pine Resin**.

:::plan
Until Oscar joins, swing freely. Then only the straight slam (**RT**): your wide swings hit him too.
:::
::::

::::note{#dragonbreaker-note-28-dark-sun-trio for=28-dark-sun-trio}
**Zweihander** rather than the hammer. A slow swing often lands when your target can't be hurt any more.
::::

::::note{#dragonbreaker-note-28-dark-sun-gwyndolin for=28-dark-sun-gwyndolin}
**Charcoal Pine Resin**. A few heavy blows per run are just right here.
::::

::::note{#dragonbreaker-note-28-dark-sun-prince for=28-dark-sun-prince}
**Charcoal Pine Resin**. Wide swings clear several copies at once.
::::

::::note{#dragonbreaker-note-29-four-kings-prep for=29-four-kings-prep}
Second slot: the [Wolf Ring](db:rings/ring-146), so that small hits don't stop your swing. The [Ring of Favor and Protection](db:rings/ring-143) waits until you are out of here. Wear the heaviest armour you own.
::::

::::note{#dragonbreaker-note-29-four-kings-boss for=29-four-kings-boss}
**Gold Pine Resin**, both hands. Lightning hurts them most.

:::plan
Use the slam, not the wide swing, while a sleeping King is near.
:::
::::

::::note{#dragonbreaker-note-29-four-kings-leave for=29-four-kings-leave}
You are out of the dark. Wear the [Wolf Ring](db:rings/ring-146) and the [Ring of Favor and Protection](db:rings/ring-143) from now on, and never take the second one off.
::::

::::note{#dragonbreaker-note-30-catacombs-valley for=30-catacombs-valley}
This **Elite Knight** set is free. Take the pieces you didn't buy.
::::

::::note{#dragonbreaker-note-30-catacombs-pinwheel for=30-catacombs-pinwheel}
The **great hammer** if you have it: it breaks the wheels at once. **Gold Pine Resin** for the boss.
::::

::::note{#dragonbreaker-note-32-oolacile-golem for=32-oolacile-golem}
Your **hammer** is right for this one. With the Zweihander, add a Gold Pine Resin.
::::

::::note{#dragonbreaker-note-32-oolacile-guardian for=32-oolacile-guardian}
Your best weapon, plain. No resin helps here.

:::plan
It's fast. Wait until it lands or sweeps with its tail, then one heavy blow.
:::
::::

::::note{#dragonbreaker-note-32-oolacile-elizabeth for=32-oolacile-elizabeth}
She also sells six **Gold Pine Resins**, 1,000 each. Buy them for the rest of this run.
::::

::::note{#dragonbreaker-note-33-artorias-boss for=33-artorias-boss}
He is weak to blunt weapons, so take the **great hammer** if you have it. The Zweihander does well too. No resin.

:::plan
When he gathers light, run in with two heavy blows. You stop him more easily than others can.
:::
::::

::::note{#dragonbreaker-note-35-manus-ring for=35-manus-ring}
If you wear the [Ring of Favor and Protection](db:rings/ring-143), this ring goes in the **other** slot, instead of the Wolf Ring.
::::

::::note{#dragonbreaker-note-35-manus-boss for=35-manus-boss}
Your strongest weapon, plain, in both hands.
::::

::::note{#dragonbreaker-note-36-kalameet-boss for=36-kalameet-boss}
The **great hammer** if you have it. Blunt weapons hurt him most. No resin.
::::

::::note{#dragonbreaker-note-37-dream-manus-fight for=37-dream-manus-fight}
The **great hammer** suits the knight, and any strong weapon the bigger one. No resin.
::::

::::note{#dragonbreaker-note-39-archives-shelves for=39-archives-shelves}
Take the 2 **Dragon Scales** at the big crystal golem. You need ten.
::::

::::note{#dragonbreaker-note-40-seath-boss for=40-seath-boss}
**Gold** or **Charcoal Pine Resin**. The sword from his tail isn't for you.
::::

::::note{#dragonbreaker-note-41-nito-boss for=41-nito-boss}
**Charcoal Pine Resin** for him. Blunt weapons break his small skeletons fastest.
::::

::::note{#dragonbreaker-note-42-demon-ruins-firesage for=42-demon-ruins-firesage}
**Zweihander** with Gold Pine Resin. Leave the hammer: it does less to this demon.
::::

::::note{#dragonbreaker-note-42-demon-ruins-centipede for=42-demon-ruins-centipede}
A **Pale Pine Resin** is best, a Gold one also works. The ring from this place goes in the slot of the [Wolf Ring](db:rings/ring-146).
::::

::::note{#dragonbreaker-note-43-izalith-bed for=43-izalith-bed}
**Zweihander** rather than the hammer. It is quicker, and the target has almost no armour.
::::

::::note{#dragonbreaker-note-44-ash-lake-2-havel for=44-ash-lake-2-havel}
The prize is your last weapon, the [Dragon Tooth](db:rare-weapons/rare-854000). **Gold Pine Resin**: lightning gets through his armour better than steel.

:::plan
Even your weapon doesn't stagger him. One blow after each of his, then out.
:::
::::

::::note{#dragonbreaker-note-45-kiln-farm-knights for=45-kiln-farm-knights}
The Gold Serpent Ring goes in the slot of the [Wolf Ring](db:rings/ring-146), never in the place of the [Ring of Favor and Protection](db:rings/ring-143).
::::

::::note{#dragonbreaker-note-46-smithing-1-clubs for=46-smithing-1-clubs}
Pass the female merchant in the aqueduct. Buy about 5 **Charcoal Pine Resins** for the last fights of this run.
::::

::::note{#dragonbreaker-note-46-smithing-1-strongest for=46-smithing-1-strongest}
Take your **great hammer**, or the **Zweihander** if you don't have it. The Dragon Tooth can't be used here: it stops at +5.
::::

::::note{#dragonbreaker-note-49-gwyn-boss for=49-gwyn-boss}
**Charcoal Pine Resin**.

:::plan
He leaves no room for two blows. One after the last slash of the chain, then roll.
:::
::::

::::note{#dragonbreaker-note-49-gwyn-oscar for=49-gwyn-oscar}
**Gold Pine Resin**. Put it on behind the rock. Lightning hurts him most.
::::

::::note{#dragonbreaker-note-50-dream-gwyn-boss for=50-dream-gwyn-boss}
Bring four **Charcoal Pine Resins**, one for each stage.

:::plan
Use the slam near his helpers, so you don't waste swings on them.
:::
::::

::::note{#dragonbreaker-note-50-dream-gwyn-trinket for=50-dream-gwyn-trinket}
Before you use it, buy about 10 **Charcoal Pine Resins** from the female merchant and some **Pale Pine Resins** from Rickert. You can't reach them early in the next run.
::::

::::note{#dragonbreaker-note-51-r2-bell-stray for=51-r2-bell-stray}
**Zweihander**, not hammer or tooth. Blunt weapons do less.
::::

::::note{#dragonbreaker-note-51-r2-bell-gargoyles for=51-r2-bell-gargoyles}
**Charcoal Pine Resin**. Put everything into the first one.
::::

::::note{#dragonbreaker-note-52-r2-darkroot-butterfly for=52-r2-darkroot-butterfly}
**Charcoal Pine Resin**, for the moments when it lands.
::::

::::note{#dragonbreaker-note-52-r2-darkroot-sif for=52-r2-darkroot-sif}
**Charcoal Pine Resin**. Only straight slams (**RT**) once Oscar is there.
::::

::::note{#dragonbreaker-note-53-r2-depths-quelaag for=53-r2-depths-quelaag}
**Gold Pine Resin**. Keep one for the sister.
::::

::::note{#dragonbreaker-note-54-r2-fire-ceaseless for=54-r2-fire-ceaseless}
**Pale Pine Resin** if you carry one. Magic hurts him most.
::::

::::note{#dragonbreaker-note-54-r2-fire-up for=54-r2-fire-up}
**Rickert** sells **Pale Pine Resin**, 1,000 each. Two for the pair in the great hall.
::::

::::note{#dragonbreaker-note-55-r2-sens-golem for=55-r2-sens-golem}
Great hammer or Dragon Tooth with a **Gold Pine Resin**.
::::

::::note{#dragonbreaker-note-56-r2-anor-londo-pair for=56-r2-anor-londo-pair}
**Zweihander** with Gold for the big one: he shrugs off blunt weapons. For the other, who then grows, a **Pale Pine Resin**. Lightning does nothing to him.
::::

::::note{#dragonbreaker-note-57-r2-painted-priscilla for=57-r2-painted-priscilla}
**Charcoal Pine Resin**. A heavy blow to open.
::::

::::note{#dragonbreaker-note-58-r2-oolacile-1-golem for=58-r2-oolacile-1-golem}
**Dragon Tooth** or great hammer. Blunt weapons work well.
::::

::::note{#dragonbreaker-note-58-r2-oolacile-1-guardians for=58-r2-oolacile-1-guardians}
Your strongest weapon, plain. No resin.
::::

::::note{#dragonbreaker-note-58-r2-oolacile-1-artorias for=58-r2-oolacile-1-artorias}
**Dragon Tooth** or great hammer. Blunt is his weak side.
::::

::::note{#dragonbreaker-note-59-r2-oolacile-2-kalameet for=59-r2-oolacile-2-kalameet}
**Dragon Tooth** or great hammer, plain.
::::

::::note{#dragonbreaker-note-59-r2-oolacile-2-manus for=59-r2-oolacile-2-manus}
Your strongest weapon, plain.
::::

::::note{#dragonbreaker-note-60-r2-tomb-pinwheel for=60-r2-tomb-pinwheel}
A **hammer** for the wheels, with Gold Pine Resin for the boss.
::::

::::note{#dragonbreaker-note-61-r2-kings-gwyndolin for=61-r2-kings-gwyndolin}
**Charcoal Pine Resin**. The Darkmoon Seance Ring goes in the slot of the [Wolf Ring](db:rings/ring-146).
::::

::::note{#dragonbreaker-note-61-r2-kings-way for=61-r2-kings-way}
The ring against the dark goes in the slot of the [Wolf Ring](db:rings/ring-146). The [Ring of Favor and Protection](db:rings/ring-143) stays on.
::::

::::note{#dragonbreaker-note-61-r2-kings-boss for=61-r2-kings-boss}
**Gold Pine Resin**, both hands.
::::

::::note{#dragonbreaker-note-62-r2-seath-boss for=62-r2-seath-boss}
**Gold** or **Charcoal Pine Resin**.
::::

::::note{#dragonbreaker-note-63-r2-izalith-firesage for=63-r2-izalith-firesage}
**Zweihander** with Gold Pine Resin. No blunt weapon.
::::

::::note{#dragonbreaker-note-63-r2-izalith-sisters for=63-r2-izalith-sisters}
**Zweihander** with Gold Pine Resin. They shrug off blunt weapons as well.
::::

::::note{#dragonbreaker-note-64-r2-nito-boss for=64-r2-nito-boss}
**Charcoal Pine Resin** for him, a blunt divine weapon for the skeletons if you have one.
::::

::::note{#dragonbreaker-note-65-r2-end-gwyn for=65-r2-end-gwyn}
**Charcoal Pine Resin** first, **Gold** for the second fight.
::::

::::note{#dragonbreaker-note-65-r2-end-trinket for=65-r2-end-trinket}
Buy **Charcoal** and **Pale Pine Resins** again before you go on.
::::

::::note{#dragonbreaker-note-66-r3-bell-stray for=66-r3-bell-stray}
**Zweihander**, not a blunt weapon.
::::

::::note{#dragonbreaker-note-66-r3-bell-gargoyles for=66-r3-bell-gargoyles}
**Charcoal Pine Resin**.
::::

::::note{#dragonbreaker-note-68-r3-sens-golem for=68-r3-sens-golem}
Great hammer or Dragon Tooth with a **Gold Pine Resin**.
::::

::::note{#dragonbreaker-note-69-r3-dark-city-gwyndolin for=69-r3-dark-city-gwyndolin}
**Charcoal Pine Resin**. The Seance Ring goes in the slot of the [Wolf Ring](db:rings/ring-146).
::::

::::note{#dragonbreaker-note-69-r3-dark-city-smough for=69-r3-dark-city-smough}
**Zweihander** with Charcoal Pine Resin. He shrugs off blunt weapons.
::::

::::note{#dragonbreaker-note-71-r3-oolacile-guardian for=71-r3-oolacile-guardian}
Your strongest weapon, plain.
::::

::::note{#dragonbreaker-note-71-r3-oolacile-artorias for=71-r3-oolacile-artorias}
**Dragon Tooth** or great hammer.
::::

::::note{#dragonbreaker-note-72-r3-archives-quelaag for=72-r3-archives-quelaag}
**Gold Pine Resin**.
::::

::::note{#dragonbreaker-note-73-r3-lords-1-seath for=73-r3-lords-1-seath}
**Gold** or **Charcoal Pine Resin**.
::::

::::note{#dragonbreaker-note-73-r3-lords-1-abyss for=73-r3-lords-1-abyss}
You need both hands for your weapon, and the sword only protects you while you hold it. Get the [Covenant of Artorias](db:rings/ring-138), or fight with one hand.
::::

::::note{#dragonbreaker-note-75-r3-lords-3-firesage for=75-r3-lords-3-firesage}
**Zweihander**. No blunt weapon.
::::

::::note{#dragonbreaker-note-75-r3-lords-3-twins for=75-r3-lords-3-twins}
**Zweihander** with Gold Pine Resin.
::::

::::note{#dragonbreaker-note-76-r3-gwyn-oscar for=76-r3-gwyn-oscar}
**Gold Pine Resin**.
::::

:::step{#dragonbreaker-hammer kind=collect priority=optional est=6m after=01-asylum-cell before=01-asylum-flee grants="The Demon's Great Hammer, the hardest hitter of this build on paper" ifSkipped="The Zweihander carries you, and the Dragon Tooth comes later"}
### Optional: Bomb the first demon
You can beat the first boss at the very first meeting, but only with the **10 Black Firebombs** from your gift. Only then does it leave its hammer.

1. Rest at the courtyard bonfire. Put the Black Firebombs in an item slot.
2. Go through the big doors. The demon lands in front of you.
3. Run round to the side and get some distance.
4. Wait for a slam, throw **one** bomb with **X**, and move again. It has about 800 health.
5. When it takes off, run out from under it.
6. Out of bombs, or nearly dead? Run through the doorway on the **left**, as the next step says. Nothing is lost but the hammer.

If you win, you get the **Demon's Great Hammer**. You still need your weapon, shield and flask, so go through the left doorway afterwards and follow the route. Tick the boss step when you reach it.

Done when: you have the **Demon's Great Hammer**, or you've run.
:::

:::step{#dragonbreaker-tooth-up kind=prep priority=recommended est=6m after=44-ash-lake-2-leave before=45-kiln-farm grants="A huge club ready for the last bosses" ifSkipped="Stay with your weapon at +10 or better"}
### Raise the Dragon Tooth
1. Count your **Dragon Scales**. The Dragon Tooth takes 1, 1, 2, 2 and then 4: **10** for +5.
2. Go to **Andre** or the Giant Blacksmith and give it all you have.
3. Hold it in both hands. That needs **24** Strength instead of 35.

On paper, before the enemy's defence and with 40 Strength, the Dragon Tooth +5 does about **620**. A Zweihander +15 does about 520, and the Demon's Great Hammer +15 about 700.

Done when: every **Dragon Scale** you had is in the Dragon Tooth, or you've chosen to keep your hammer.
:::
