---
id: dragonbreaker
title: "Dragonbreaker"
summary: "One enormous weapon in both hands. Few swings, but nothing stays standing."
sources:
  - { title: "Own design from the game's data. Not a published build and not play-tested", url: "https://store.steampowered.com/app/211420/" }
stages:
  - { id: early, title: "Zweihander",           from: "level 4" }
  - { id: mid,   title: "Dragon King Greataxe", from: "level 46" }
  - { id: late,  title: "Dragon Tooth",         from: "level 63" }
goals:
  - id: dragonbreaker-zweihander
    kind: item
    target: "Zweihander"
    by: "03-undead-burg"
    unlocks: "The weapon for the first third of the game"
  - id: dragonbreaker-havel
    kind: item
    target: "[Havel's Ring](db:rings/ring-100) and [Wolf Ring](db:rings/ring-146)"
    by: "07-depths"
    unlocks: "Heavy armour without a slow roll, and swings that small hits can't stop"
    steps: [dragonbreaker-load]
  - id: dragonbreaker-strength
    kind: other
    target: "Strength 34"
    by: "12-sens-fortress"
    unlocks: "The [Dragon King Greataxe](db:rare-weapons/rare-752000), held in both hands"
    steps: [dragonbreaker-greataxe]
  - id: dragonbreaker-faith
    kind: other
    target: "Faith 25"
    by: "29-spell-shopping-sunlight"
    unlocks: "The Warriors of Sunlight, which the shared route asks of everybody"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Zweihander (24 Strength, 10 Dexterity). 16 Strength is enough in both hands", via: "step:02-firelink-graveyard", fallback: "Your starting Battle Axe" }
      - { stage: mid, item: "[Dragon King Greataxe](db:rare-weapons/rare-752000) (50 Strength, 8 Dexterity). 34 is enough in both hands. Then the Dragon Tooth", via: "step:dragonbreaker-greataxe", fallback: "Zweihander, raised to +10 in Anor Londo" }
      - { stage: late, item: "[Dragon Tooth](db:rare-weapons/rare-854000) +4 or better (40 Strength, 27 in both hands)", via: "step:dragonbreaker-scales", fallback: "Zweihander +15" }
  - slot: Second weapon, kept in the bag
    tiers:
      - { stage: mid, item: "Zweihander +10", via: "step:14-anor-londo-2-smith", fallback: "Zweihander at any level" }
      - { stage: late, item: "Zweihander +15", via: "step:35-smithing-1-strongest", fallback: "Zweihander +10" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Spider Shield: it blocks 100% physical", via: "You start with it as a Bandit", fallback: "Heater Shield, 1,000 souls" }
      - { stage: mid, item: "Grass Crest Shield. Leave it off with the greataxe if you're too heavy", via: "step:11-forest-hunt-basin", fallback: "Spider Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Elite Knight set: 46 poise for 26.8 weight. Until then, your Brigand set", via: "step:05-darkroot-garden-clearing", fallback: "Any set that keeps you under half your carry weight" }
      - { stage: late, item: "Black Iron set: 79 poise for 40 weight. Or stay with the Elite Knight set", via: "step:13-anor-londo-1-hall", fallback: "Elite Knight set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Havel's Ring](db:rings/ring-100) and [Wolf Ring](db:rings/ring-146)", via: "step:06-lower-burg-havel", fallback: "Wolf Ring, with lighter armour" }
      - { stage: late, item: "[Havel's Ring](db:rings/ring-100) and [Wolf Ring](db:rings/ring-146). With the Black Iron set, [Ring of Favor and Protection](db:rings/ring-143) instead of the Wolf Ring", via: "step:16-ornstein-smough-lautrec", fallback: "Havel's Ring and Wolf Ring" }
---

::::play{#dragonbreaker-play}
- **The idea:** wear enough poise to swing through a hit, and carry one weapon that ends the fight in two. Start as a **Bandit** with the **Master Key**.
- **Hotbar:** one heavy weapon in the right hand, always held in both hands (Y). A shield in the left, for walking into new rooms. Estus first in the items.
- **Positioning and defence:** stay under **half** your carry weight. Aim for **76 poise**. Swing where the enemy will be, not where it is.
- **Watch out for:** both slots of each hand count as weight. Carry one big weapon and keep the other in the bag.
::::

::::play{#dragonbreaker-play-early stage=early}
- **Hotbar:** Zweihander in both hands, and Gold Pine Resin in an item slot for bosses.
- **In a fight:** use the heavy attack (R2) as an enemy steps in. A solid hit throws it to the ground. Wait for it to get up and do it again.
- **Bosses:** use the resin, wait for a swing to miss, hit **once**, and step out. Two swings only when it's down or stunned.
- **Watch out for:** each swing eats a big part of the green bar. Keep enough for one roll, always.
::::

::::play{#dragonbreaker-play-mid stage=mid}
- **Hotbar:** Dragon King Greataxe in both hands. Resins work on it.
- **In a fight:** with 76 poise, start your swing just before the enemy's. You take the blow and it takes the axe. Don't try this against anything twice your size.
- **Bosses:** one swing per opening, then roll. In Anor Londo, change to the Dragon Tooth as soon as you've raised it to +2. The fat one of the city's two bosses shrugs off hammers: use the Zweihander there.
- **Watch out for:** narrow corridors stop long swings. Turn round and fight in the last wide place.
::::

::::play{#dragonbreaker-play-late stage=late}
- **Hotbar:** Dragon Tooth in both hands. Resins work on it as well.
- **In a fight:** one overhead for a single enemy, a wide swing for a group. Skeletons and stone enemies take more from it.
- **Bosses:** the Tooth with the right resin from [the boss list](db:bosses). The cursed knight of the DLC takes more from hammers than from blades. The big fire demon and its brother under the Asylum take less from hammers: use the Zweihander on them.
- **Watch out for:** fast bosses punish the second swing. Hit once, always.
::::

::::bracket{#dragonbreaker-b-04-20 stage=early levels="4–20" after=04-undead-parish}
- **Attributes:** Strength **16** first, for the Zweihander in both hands. Dexterity **12**, for the sword and the bow. Then Vitality 18, Endurance 19.
- **Gear check:** the Zweihander at +3 or better, a 100% shield, and less than half your carry weight.
::::

::::bracket{#dragonbreaker-b-21-45 stage=early levels="21–45" after=11-forest-hunt}
- **Attributes:** Strength **34** first. Then Endurance 23 and Vitality 21.
- **Gear check:** Havel's Ring, Wolf Ring and the Elite Knight set: 86 poise. The Zweihander at +5 or better.
::::

::::bracket{#dragonbreaker-b-46-62 stage=mid levels="46–62" after=16-ornstein-smough}
- **Attributes:** Endurance 31 and Vitality 30, a point in each by turns.
- **Gear check:** the Dragon Tooth with every Dragon Scale you own in it, and the Zweihander at +10 in the bag.
::::

::::bracket{#dragonbreaker-b-63-80 stage=late levels="63–80" after=29-spell-shopping}
- **Attributes:** Faith **25** first: the shared route needs it for one covenant, and it costs you 15 levels. Then Strength 37.
- **Gear check:** the Dragon Tooth at +4, and still 76 poise under half your weight.
::::

::::bracket{#dragonbreaker-b-81-95 stage=late levels="81–95" after=41-ng1-swamp}
- **Attributes:** Strength **40**, to hold the Dragon Tooth in one hand. Then Endurance 36, Vitality 37.
- **Gear check:** the Zweihander at +15 after the smithing phases. The Black Iron set if you like it, though it slows your stamina a little.
::::

::::bracket{#dragonbreaker-b-96-120 stage=late levels="96 and up" after=47-gwyn-2}
- **Attributes:** Endurance 40, Vitality 42, Strength 43. Then Strength 50, for the greataxe in one hand, and Vitality 48.
- **Gear check:** the Dragon Tooth at +5.
::::

::::loot{#dragonbreaker-loot-1 from=00-setup to=04-undead-parish}
- **Look for:** Titanite Shards. All of them go into the Zweihander.
- **Equip if found:** Zweihander (graveyard at Firelink). The [Drake Sword](db:rare-weapons/rare-211000) is only for your collection.
- **Swap when:** you have 16 Strength. Until then, use the Battle Axe.
::::

::::loot{#dragonbreaker-loot-2 from=05-darkroot-garden to=07-depths}
- **Look for:** poise and carry weight.
- **Equip if found:** [Wolf Ring](db:rings/ring-146) and Elite Knight set (Darkroot), [Havel's Ring](db:rings/ring-100) (Undead Burg), [Dragon King Greataxe](db:rare-weapons/rare-752000) (the Depths, into the bag for now).
- **Swap when:** a set raises your poise and you still wear less than half your limit.
::::

::::loot{#dragonbreaker-loot-3 from=08-asylum-return to=11-forest-hunt}
- **Look for:** Dragon Scales. Save every one for the Dragon Tooth. The swamp chest has the first, and the lake below the forest the second. When Eingyi's shop is open, buy a spare Egg Vermifuge (1,000): it trades for another.
- **Equip if found:** Grass Crest Shield (basin).
- **Swap when:** you reach 34 Strength. The greataxe then beats a Zweihander at +5 by a good margin.
::::

::::loot{#dragonbreaker-loot-4 from=12-sens-fortress to=14-anor-londo-2}
- **Look for:** Large Titanite Shards for the Zweihander.
- **Equip if found:** [Dragon Tooth](db:rare-weapons/rare-854000) (room behind the fireplace), Black Iron set (hall below the beams).
- **Swap when:** the Dragon Tooth is at +2. Then it beats both the greataxe and the Zweihander at +10. New, it only matches the greataxe, but weighs 6 less.
::::

::::loot{#dragonbreaker-loot-5 from=15-painted-world to=22-ash-lake}
- **Look for:** Dragon Scales: one from the painting's dragon, five at Ash Lake.
- **Equip if found:** [Ring of Favor and Protection](db:rings/ring-143) (Lautrec), [Cloranthy Ring](db:rings/ring-104) (Ash Lake).
- **Swap when:** a fight needs fewer hits taken and more swings. Then wear the Cloranthy Ring instead of the Wolf Ring.
::::

::::loot{#dragonbreaker-loot-6 from=23-souvenirs-1 to=38-gwyn-1}
- **Look for:** chunks, only for the achievement weapons.
- **Equip if found:** nothing heavier. The great hammer from Anor Londo's boss needs 58 Strength and is a trophy.
- **Swap when:** the Zweihander is at +15. It hits nearly as hard as the Tooth and is lighter, so take it against fast bosses.
::::

::::loot{#dragonbreaker-loot-7 from=39-ng1-bells to=51-the-dark-soul}
- **Look for:** the last Dragon Scales, if the Tooth isn't at +5. The swamp chest holds one again.
- **Equip if found:** nothing new. Boss weapons go into your bag for the achievement.
- **Swap when:** you'd like a change. With scales to spare, raise the greataxe.
::::

::::note{#dragonbreaker-note-zweihander for=02-firelink-graveyard}
Not optional for you. The **Zweihander** is your weapon for the first third of the game.
::::

::::note{#dragonbreaker-note-taurus for=03-undead-burg-taurus}
With 16 Strength, hold the **Zweihander** in both hands. Until then, use the Battle Axe. The resin works on both.
::::

::::note{#dragonbreaker-note-drake for=03-undead-burg-drake}
Get the **Drake Sword** for the collection only. The Zweihander stays in your hands.
::::

::::note{#dragonbreaker-note-shards for=04-undead-parish-andre}
Every shard goes into the **Zweihander**.
::::

::::note{#dragonbreaker-note-wolf-ring for=05-darkroot-garden-wolf}
Put the ring on and keep it on. It lets you finish a swing when small hits land.
::::

::::note{#dragonbreaker-note-charcoal for=06-lower-burg-shortcut}
The merchant in the tunnel sells **Charcoal Pine Resin** for 500. Buy three. It adds about half as much as Gold, so use it where lightning is no good.
::::

::::note{#dragonbreaker-note-gaping for=07-depths-gaping}
The **Dragon King Greataxe** from the tail is your next weapon. It stays in the bag until you have 34 Strength.
::::

::::note{#dragonbreaker-note-large-shards for=07-depths-upgrade}
The **Large Titanite Shards** go into the Zweihander.
::::

::::note{#dragonbreaker-note-scale-swamp for=09-blighttown-sweep}
Keep the **Dragon Scale**. You need ten in all for the weapon you find in Anor Londo.
::::

::::note{#dragonbreaker-note-vermifuge for=10-quelaag-mist}
Buy a second **Egg Vermifuge** (1,000) and keep it. Snuggly trades it for a Dragon Scale.
::::

::::note{#dragonbreaker-note-scale-nest for=10-quelaag-nest}
Shooting the dead dragon is worth your time. You want its **Dragon Scale**.
::::

::::note{#dragonbreaker-note-scale-hydra for=11-forest-hunt-hydra}
Keep the **Dragon Scale** it leaves.
::::

::::note{#dragonbreaker-note-sif for=11-forest-hunt-sif}
Zweihander with **Charcoal Pine Resin**. Save the Gold.
::::

::::note{#dragonbreaker-note-golem for=12-sens-fortress-golem}
Use the **Dragon King Greataxe**, with **Gold Pine Resin** if you have one left. The next ones for sale are far away.
::::

::::note{#dragonbreaker-note-scale-painting for=15-painted-world-upper}
Fight the rotting dragon for its **Dragon Scale**. Save it for the Dragon Tooth.
::::

::::note{#dragonbreaker-note-priscilla for=15-painted-world-priscilla}
**Dragon Tooth** with **Charcoal Pine Resin**. Fire is one of her weak sides.
::::

::::note{#dragonbreaker-note-pair for=16-ornstein-smough-boss}
Take the **Zweihander +10**: the big one shrugs off hammers. Use **Charcoal Pine Resin**. Lightning does next to nothing to the thin one, and little to the big one once he's alone.
::::

::::note{#dragonbreaker-note-kings for=18-four-kings-boss}
**Dragon Tooth** in both hands, **Black Iron set** on. Lightning is their weak side, so use a **Gold Pine Resin** if you have one.
::::

::::note{#dragonbreaker-note-chunks for=19-catacombs-divine}
Plain **Titanite Chunks** go into the Zweihander. It becomes your +15 weapon.
::::

::::note{#dragonbreaker-note-nito for=21-nito-boss}
Carry the **Divine Club** for the small skeletons. For him, the **Dragon Tooth** with **Charcoal Pine Resin**.
::::

::::note{#dragonbreaker-note-scale-lake for=22-ash-lake-hydra}
Worth doing: its **2 Dragon Scales** go into the Dragon Tooth.
::::

::::note{#dragonbreaker-note-seath for=25-seath-boss}
Bring the **Zweihander** for the tail, because it's lighter. Then either weapon with a resin: fire and lightning both work.
::::

::::note{#dragonbreaker-note-gwyndolin for=26-souvenirs-2-gwyndolin}
Take the **Zweihander** with **Charcoal Pine Resin**. The lighter weapon suits all this running.
::::

::::note{#dragonbreaker-note-ceaseless for=27-demon-ruins-ceaseless}
**Dragon Tooth**. No Charcoal Pine Resin: fire does nothing.
::::

::::note{#dragonbreaker-note-firesage for=27-demon-ruins-firesage}
Put the Dragon Tooth away: hammers do less here. Use the **Zweihander**, with **Gold Pine Resin** if you have one.
::::

::::note{#dragonbreaker-note-centipede for=27-demon-ruins-centipede}
**Dragon Tooth**, with Gold Pine Resin or none. Never Charcoal.
::::

::::note{#dragonbreaker-note-faith for=29-spell-shopping-sunlight}
Put your levels into **Faith** before any more Strength. You need all of it here.
::::

::::note{#dragonbreaker-note-guardian for=30-royal-wood-guardian}
**Dragon Tooth** with no resin. Elements do little to it.
::::

::::note{#dragonbreaker-note-gold-resin for=30-royal-wood-elizabeth}
Buy her **6 Gold Pine Resin** (1,000 each). Don't spend them on the bosses down here, who all resist it. They're for the Asylum demon and the next playthrough.
::::

::::note{#dragonbreaker-note-artorias for=30-royal-wood-artorias}
The **Dragon Tooth**, no resin: he takes more from hammers than from blades.

:::plan
One swing after the last slam, then roll. Take a second only while he gathers light.
:::
::::

::::note{#dragonbreaker-note-manus for=32-manus-boss}
**Dragon Tooth**, no resin. He resists every element.
::::

::::note{#dragonbreaker-note-kalameet for=33-kalameet-boss}
**Dragon Tooth**: hammers do more to him than blades.
::::

::::note{#dragonbreaker-note-stray for=34-kiln-knights-stray}
The big demon shrugs off hammers. Use the **Zweihander** with **Gold Pine Resin**.
::::

::::note{#dragonbreaker-note-black-shield for=34-kiln-knights-farm}
Keep the **Black Knight Shield** when it drops. It blocks 95% of fire, which you want for the last boss.
::::

::::note{#dragonbreaker-note-gwyn for=38-gwyn-1-boss}
**Zweihander +15** with **Charcoal Pine Resin**, and the **Black Knight Shield**. It's lighter than the Dragon Tooth, and he gives you little time.

:::plan
Don't parry. Block a chain, swing once, and step back.
:::
::::

::::note{#dragonbreaker-note-ng1-taurus for=39-ng1-bells-taurus}
**Dragon Tooth**. On the way, the chest in the locked house has **3 Gold Pine Resin** again. Your Master Key opens the door.
::::

::::note{#dragonbreaker-note-ng1-scale for=41-ng1-swamp-valley}
Dragon Tooth not at +5 yet? The chest above the tunnel by this bonfire holds a **Dragon Scale** again.
::::

::::note{#dragonbreaker-note-ng1-quelaag for=41-ng1-swamp-quelaag}
**Dragon Tooth** with **Gold Pine Resin**.
::::

::::note{#dragonbreaker-note-ng1-golem for=42-ng1-anor-londo-golem}
This time you have the **Dragon Tooth**. Hammers are what hurts him most.
::::

::::note{#dragonbreaker-note-ng1-pair for=42-ng1-anor-londo-pair}
**Zweihander +15** with **Gold Pine Resin** for the big one. Then the **Dragon Tooth** with **Charcoal** for the giant: lightning does nothing to him.
::::

::::note{#dragonbreaker-note-ng1-kings for=44-ng1-kings-seath-kings}
**Dragon Tooth**, **Gold Pine Resin**, Black Iron set.
::::

::::note{#dragonbreaker-note-ng1-ceaseless for=45-ng1-izalith-ceaseless}
**Dragon Tooth**. No Charcoal.
::::

::::note{#dragonbreaker-note-ng1-firesage for=45-ng1-izalith-firesage}
**Zweihander** again, with **Gold Pine Resin**. Not the Dragon Tooth.
::::

::::note{#dragonbreaker-note-ng1-gwyn for=47-gwyn-2-boss}
**Zweihander +15**, **Charcoal Pine Resin**, Black Knight Shield.
::::

::::note{#dragonbreaker-note-ng2-golem for=49-ng2-golem-boss}
**Dragon Tooth** once more.
::::

:::step{#dragonbreaker-load kind=prep priority=recommended est=8m after=06-lower-burg-havel before=07-depths learn="hb:04-weight-poise" grants="Swings that small hits can't stop, without a slow roll" ifSkipped="Wear lighter armour and don't trade blows"}
### Check your weight and poise
Heavy weapons only work if you aren't slow and aren't staggered. Do this check again after every new weapon.

1. Put on [Havel's Ring](db:rings/ring-100), the [Wolf Ring](db:rings/ring-146) and the whole **Elite Knight** set. That's **86 poise**.
2. Hold the **Zweihander** and one shield. Empty the second slot of each hand.
3. Open the status screen and look at **Equip Load**. The first number must be **less than half** the second.
4. Too heavy? Take off the helmet first, then the gloves.

No Havel's Ring yet? Go back and beat him, or wear only the chest and leg pieces.

Done when: you roll without the slow stand-up and have as much poise as your weight allows.
:::

:::step{#dragonbreaker-greataxe kind=prep priority=recommended est=6m after=11-forest-hunt-guard before=12-sens-fortress grants="A weapon stronger than your Zweihander, with no upgrades at all" ifSkipped="Keep the Zweihander until Anor Londo"}
### Switch to the Dragon King Greataxe
1. Raise **Strength to 34**. Held in both hands, that counts as 51, and the axe asks for 50.
2. Put the Zweihander in the bag and take the **Dragon King Greataxe**. It weighs **24**.
3. Take off your shield and the Elite Knight **helmet**. With Havel's Ring and 23 Endurance you're just under half your limit, and with the Wolf Ring you still have 78 poise.
4. Swing it a few times at the bonfire. Learn how long it takes, and how little stamina is left.

It gets nothing from more Strength, so don't raise it further yet. Don't spend Dragon Scales on it: the Dragon Tooth needs them.

Done when: you can swing the axe in both hands and still roll well, or you stay with the Zweihander until you have the Strength.
:::

:::step{#dragonbreaker-tooth kind=prep priority=recommended est=8m after=14-anor-londo-2-smith before=15-painted-world grants="A lighter weapon than the greataxe, which grows with Strength" ifSkipped="Stay with the greataxe or the Zweihander +10"}
### Change to the Dragon Tooth
1. Take the **Dragon Tooth** from the room behind the fireplace. In both hands it needs only 27 Strength.
2. Give the **Giant Blacksmith** your Dragon Scales for it. You should have **2**, from the swamp chest and the Hydra in the basin. That makes **+2**.
3. Put the shield and the helmet back on. The Tooth weighs 18, so with Havel's Ring and 24 Endurance they fit.

It never breaks, and it protects you a little from magic and fire.

Done when: you fight with the **Dragon Tooth**, at +2 if you had the scales.
:::

:::step{#dragonbreaker-scales kind=prep priority=recommended est=15m after=22-ash-lake-fog before=23-souvenirs-1 grants="The Dragon Tooth at +4, close to its best" ifSkipped="The Tooth stays at +2, only a little stronger than the Zweihander +10"}
### Raise the Dragon Tooth to +4
You need **10** Dragon Scales for +5: 1, 1, 2, 2 and then 4. The route gives you nearly all of them.

1. Did you keep a spare **Egg Vermifuge** from Eingyi? You're at Snuggly's nest now, so leave it there, quit and load. She gives a scale for it.
2. Count what you've found: the chest in the swamp, the Hydra in the basin, the dead dragon on the painting's bridge, three on the beaches of Ash Lake, and two from the Hydra there.
3. Missing some? The [lake monster](step:22-ash-lake-hydra) is optional and gives two. The rotting dragon in the [Valley of Drakes](step:10-quelaag-nest) gives one, if you shoot it from across the gap.
4. Take them to the **Giant Blacksmith**.

Done when: the **Dragon Tooth** is at **+4**, or all your scales are in it.
:::
