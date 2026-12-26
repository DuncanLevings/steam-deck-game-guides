---
id: dragonbreaker
title: "Dragonbreaker"
summary: "One enormous weapon in both hands. Few swings, but nothing stays standing."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://dark-souls-1-daughters-of-ash.fandom.com/wiki/Dark_Souls:_Daughters_of_Ash_Wiki" }
stages:
  - { id: early, title: "Zweihander",         from: "level 4" }
  - { id: mid,   title: "Corroded greataxe",  from: "level 46" }
  - { id: late,  title: "Painted greataxe",   from: "level 80" }
goals:
  - id: dragonbreaker-zweihander
    kind: item
    target: "Zweihander"
    by: "08-grove"
    unlocks: "The weapon for the first half of the game"
    steps: [dragonbreaker-zweihander-early]
  - id: dragonbreaker-strength
    kind: other
    target: "Strength 34"
    by: "20-anor-londo-1"
    unlocks: "The [Corroded King Greataxe](db:rare-weapons/rare-752000), held in both hands"
  - id: dragonbreaker-rock
    kind: item
    target: "[Ring of the Rock](db:rings/ring-100)"
    by: "23-crystal-cave"
    unlocks: "Two fifths more carry weight"
  - id: dragonbreaker-faith
    kind: other
    target: "Faith 25"
    by: "36-sunlight"
    unlocks: "The Warriors of Sunlight, which the shared route asks of everybody"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Battle Axe, then the [Hellkite Sword](db:rare-weapons/rare-211000), then the Zweihander (24 Strength, 16 in both hands)", via: "step:dragonbreaker-zweihander-early", fallback: "Hellkite Sword in both hands" }
      - { stage: mid, item: "[Corroded King Greataxe](db:rare-weapons/rare-752000) (50 Strength, 34 in both hands)", via: "step:19-cloister-2-bane", fallback: "Zweihander +10" }
      - { stage: late, item: "Painted King Greataxe (40 Strength, 27 in both hands) or the [Dragon Tooth](db:rare-weapons/rare-854000) (the same)", via: "step:44-r2-memory-memory", fallback: "Corroded King Greataxe" }
  - slot: Second weapon, kept in the bag
    tiers:
      - { stage: mid, item: "Zweihander +10, for when the greataxe wears down", via: "step:20-anor-londo-1-smith", fallback: "Zweihander at any level" }
      - { stage: late, item: "Zweihander +15", via: "step:37-smithing-1-standard", fallback: "Zweihander +10" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Spider Shield", via: "You start with it as a Bandit", fallback: "Any shield" }
      - { stage: mid, item: "Grass Crest Shield. Leave it off if it makes you roll slowly", via: "step:08-grove-dusk", fallback: "Nothing" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your Brigand set, then the Elite Knight set: 46 poise for 26.8 weight", via: "step:11-cloister-1-bonfire", fallback: "Brigand set" }
      - { stage: late, item: "Black Iron set: 79 poise for 40 weight", via: "step:20-anor-londo-1-onyx", fallback: "Elite Knight set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Lithic Bond](db:rings/ring-105): 25 poise and a little health", via: "step:14-first-bell-lithic", fallback: "Any ring you own" }
      - { stage: mid, item: "[Ring of the Rock](db:rings/ring-100) and the Lithic Bond", via: "step:23-crystal-cave-rock", fallback: "Lithic Bond" }
      - { stage: late, item: "Ring of the Rock and [Wolf Ring](db:rings/ring-146) for 40 poise, or the [Ring of the Embraced](db:rings/ring-143), never taken off", via: "step:30-oolacile-township-wolf", fallback: "Lithic Bond" }
---

::::play{#dragonbreaker-play}
- **The idea:** wear enough poise to swing through a hit, and carry one weapon that ends the fight in two. Start as a **Bandit** with the **Sunlight Elixir**.
- **Hotbar:** one heavy weapon, always held in both hands (**Y**). A shield on your back for walking into new rooms.
- **Positioning and defence:** stay under **half** your carry weight. Aim for **76 poise** late. Swing where the enemy will be, not where it is.
- **Watch out for:** both slots of each hand count as weight. Carry one big weapon and keep the other in the bag.
::::

::::play{#dragonbreaker-play-early stage=early}
- **Hotbar:** Battle Axe, then the Hellkite Sword, then the Zweihander.
- **In a fight:** use the heavy attack (**RT**) with the Zweihander as an enemy steps in. A solid hit throws it to the ground. Wait for it to get up and do it again.
- **Bosses:** wait for a swing to miss, hit **once**, and step out. Two swings only when it's down or stunned.
- **Watch out for:** each swing eats a big part of the green bar. Keep enough for one roll, always.
::::

::::play{#dragonbreaker-play-mid stage=mid}
- **Hotbar:** Corroded King Greataxe. Swap to the Zweihander when the axe is close to breaking.
- **In a fight:** one light attack (**RB**), then move. Its strong attack in both hands releases the axe's own power, but it wears the axe out: save it.
- **Bosses:** without a resin the axe does only physical damage. That suits the black dragon and Artorias, who shrug off everything else. Sen's golem barely feels an axe: bring the **Reinforced Club** for it, raised as far as you can spare.
- **Watch out for:** it has only **200 durability** and is quick to break. Carry Repair Powder and check it at every bonfire.
::::

::::play{#dragonbreaker-play-late stage=late}
- **Hotbar:** Painted King Greataxe, or the Dragon Tooth against anything a **club** hurts more.
- **In a fight:** with 76 poise, trade blows on purpose against single enemies. Never against two.
- **Bosses:** the same one-hit rhythm. The numbers get bigger; the openings don't.
- **Watch out for:** these levels cost Dragon Scales, and scales are few. Choose one weapon and stay with it.
::::

::::bracket{#dragonbreaker-b-04-20 stage=early levels="4–20"}
- **Attributes:** Strength 16 and Dexterity 10 first: that wields the Zweihander in both hands. Then Vitality 18, Endurance 21.
- **Gear check:** a roll that isn't slow, with the weapon in hand.
::::

::::bracket{#dragonbreaker-b-21-45 stage=early levels="21–45"}
- **Attributes:** Strength 24, Endurance 30, Vitality 26.
- **Gear check:** the Zweihander at +5 or better, then the Elite Knight set without its helmet. The whole set makes you roll slowly for now.
::::

::::bracket{#dragonbreaker-b-46-62 stage=mid levels="46–62"}
- **Attributes:** Strength **34** for the greataxe, Endurance 34, Vitality 29.
- **Gear check:** under half your carry weight **with** the greataxe. It weighs 24, so wear only the chest piece of the Elite Knight set. The whole set fits once you have the Ring of the Rock.
::::

::::bracket{#dragonbreaker-b-63-85 stage=mid levels="63–85"}
- **Attributes:** Faith **25**, which costs you 15 levels. Then Vitality 34, Endurance 37.
- **Gear check:** the Ring of the Rock on, and the greataxe at +4.
::::

::::bracket{#dragonbreaker-b-86-120 stage=late levels="86 and up"}
- **Attributes:** Strength 40, Endurance 50, Vitality 50. The Black Iron set and the painted axe need that Endurance and the Ring of the Rock.
- **Gear check:** 76 poise or more and still a normal roll.
::::

::::loot{#dragonbreaker-loot-1 from=00-setup to=07-undercrypt}
- **Look for:** Titanite Shards. Keep them for the Zweihander.
- **Equip if found:** [Hellkite Sword](db:rare-weapons/rare-211000). It carries you to the grove.
- **Swap when:** you own the Zweihander and it's at +5.
::::

::::loot{#dragonbreaker-loot-2 from=08-grove to=13-darkroot-sif}
- **Look for:** Large Titanite Shards.
- **Equip if found:** the Elite Knight set (Cloister). The Reinforced Club (grove) is a handy light striking weapon.
- **Swap when:** new armour gives more poise and you still roll normally.
::::

::::loot{#dragonbreaker-loot-3 from=14-first-bell to=20-anor-londo-1}
- **Look for:** **Dragon Scales**. Never trade one. The greataxe needs 5 for +4 and 8 for +5.
- **Equip if found:** [Lithic Bond](db:rings/ring-105) (Parish), [Corroded King Greataxe](db:rare-weapons/rare-752000) (the tail in the Sluiceworks), Black Iron set (painting hall).
- **Swap when:** you have **34** Strength for the greataxe.
::::

::::loot{#dragonbreaker-loot-4 from=21-ornstein-smough to=29-four-kings}
- **Look for:** carry weight.
- **Equip if found:** [Ring of the Rock](db:rings/ring-100) and Havel's Set (Ash Lake): 121 poise, but **50** weight. It's for very high Endurance.
- **Swap when:** the ring is on. The Black Iron set then fits with the Zweihander. With the corroded greataxe you need about 52 Endurance.
::::

::::loot{#dragonbreaker-loot-5 from=30-oolacile-township to=41-wolf-knight}
- **Look for:** Titanite Chunks for the Zweihander.
- **Equip if found:** [Wolf Ring](db:rings/ring-146) (Chasm).
- **Swap when:** the total passes 76 poise. More than that does little.
::::

::::loot{#dragonbreaker-loot-6 from=42-r2-start to=63-r4-forge}
- **Look for:** new Dragon Scales for the painted axe.
- **Equip if found:** Painted King Greataxe (the memory), [Dragon Tooth](db:rare-weapons/rare-854000) (Havel).
- **Swap when:** you have the painted axe. It starts 50 points stronger than the corroded one, lasts twice as long and weighs 4 less.
::::

:::step{#dragonbreaker-zweihander-early kind=collect priority=recommended est=12m after=05-sens-1 before=06-bone-chimney grants="Your main weapon three parts early" ifSkipped="You pass it in Part 8 anyway"}
### Fetch the Zweihander early
You have already lit the grove's lower bonfire. This is a short trip from there.

1. Go into the **Moonlight Grove**. Plants rise from the ground and swing at you.
2. Past the walking tree below the ruined tower, climb to the ledge at the top. A golem stands on the way: run past it or fight it alone.
3. A small lizard waits before the end. Take the **Zweihander** from the body.
4. Go to **Andre** and put your Titanite Shards into it.

Done when: you have the **Zweihander**.
:::

:::step{#dragonbreaker-scales kind=prep priority=recommended est=5m after=24-new-londo-dreaming before=26-siege grants="A much stronger greataxe for the siege" ifSkipped="It still hits hard without levels"}
### Raise the Corroded King Greataxe
1. Count your **Dragon Scales**. The route has shown you about five to seven: the Cloister, both hydras, the poison pit, Siegmeyer and the ravine.
2. Bring them to the **Giant Blacksmith** or Andre. The levels take 1, 1, 1, 2 and then 3.
3. Five scales make **+4**. Each level also costs **10,000 souls**, so spend here before armour.

Done when: the greataxe is at **+3** or better.
:::
