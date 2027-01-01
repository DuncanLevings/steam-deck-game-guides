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
      - { stage: early, item: "Battle Axe, then the [Hellkite Sword](db:rare-weapons/rare-211000), then the Zweihander (24 Strength, 16 in both hands)", via: "[Under the dragon's bridge](step:03-outskirts-hellkite), then [the grove](step:dragonbreaker-zweihander-early)", fallback: "Hellkite Sword in both hands" }
      - { stage: mid, item: "[Corroded King Greataxe](db:rare-weapons/rare-752000) (50 Strength, 34 in both hands)", via: "step:19-cloister-2-bane", fallback: "Zweihander +10" }
      - { stage: late, item: "Painted King Greataxe (40 Strength, 27 in both hands) or the [Dragon Tooth](db:rare-weapons/rare-854000) (the same)", via: "[The memory](step:44-r2-memory-memory), or [Havel's cell](step:47-r2-seath-havel)", fallback: "Corroded King Greataxe" }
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

::::bracket{#dragonbreaker-b-04-20 stage=early levels="4–20" after=06-bone-chimney}
- **Attributes:** Strength 16 and Dexterity 10 first: that wields the Zweihander in both hands. Then Vitality 18, Endurance 21.
- **Gear check:** a roll that isn't slow, with the weapon in hand.
::::

::::bracket{#dragonbreaker-b-21-45 stage=early levels="21–45" after=17-cascades}
- **Attributes:** Strength 24, Endurance 30, Vitality 26.
- **Gear check:** the Zweihander at +5 or better, then the Elite Knight set without its helmet. The whole set makes you roll slowly for now.
::::

::::bracket{#dragonbreaker-b-46-62 stage=mid levels="46–62" after=26-siege}
- **Attributes:** Strength **34** for the greataxe, Endurance 34, Vitality 29.
- **Gear check:** under half your carry weight **with** the greataxe. It weighs 24, so wear only the chest piece of the Elite Knight set. The whole set fits once you have the Ring of the Rock.
::::

::::bracket{#dragonbreaker-b-63-85 stage=mid levels="63–85" after=39-black-knights}
- **Attributes:** Faith **25**, which costs you 15 levels. Then Vitality 34, Endurance 37.
- **Gear check:** the Ring of the Rock on, and the greataxe at +4.
::::

::::bracket{#dragonbreaker-b-86-120 stage=late levels="86 and up" after=54-r2-kiln}
- **Attributes:** Strength 40, Endurance 50, Vitality 50. The Black Iron set and the painted axe need that Endurance and the Ring of the Rock.
- **Gear check:** 76 poise or more and still a normal roll.
::::

::::loot{#dragonbreaker-loot-1 from=00-setup to=07-undercrypt}
- **Look for:** Titanite Shards. Keep them for the Zweihander.
- **Equip if found:** [Hellkite Sword](step:03-outskirts-hellkite). It carries you to the grove.
- **Swap when:** you own the Zweihander and it's at +5.
::::

::::loot{#dragonbreaker-loot-2 from=08-grove to=13-darkroot-sif}
- **Look for:** Large Titanite Shards.
- **Equip if found:** the [Elite Knight set](step:11-cloister-1-bonfire) (Cloister). The [Reinforced Club](step:08-grove-sweep) (grove) is a handy light striking weapon.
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
- **Equip if found:** [Painted King Greataxe](step:44-r2-memory-memory) (the memory), [Dragon Tooth](step:47-r2-seath-havel) (Havel).
- **Swap when:** you have the painted axe. It starts 50 points stronger than the corroded one, lasts twice as long and weighs 4 less.
::::

::::note{#dragonbreaker-note-hellkite for=03-outskirts-hellkite}
Raise Dexterity to **10** first. You start with 9.
::::

::::note{#dragonbreaker-note-semblance for=04-parish-semblance}
Your axe doesn't strike. Hold the **Morning Star** from the Firelink chest in both hands instead.
::::

::::note{#dragonbreaker-note-shards for=04-parish-andre}
Keep your Titanite Shards. None go into the Battle Axe or the Hellkite Sword. The **Zweihander** comes after the next part.
::::

::::note{#dragonbreaker-note-club for=08-grove-sweep}
Keep the **Reinforced Club**. It strikes, and one boss later barely feels a blade.
::::

::::note{#dragonbreaker-note-tyrant for=09-gravestalkers-tyrant}
Use the **Zweihander**, not the club.
::::

::::note{#dragonbreaker-note-resin for=10-sluiceworks-domhnall}
Buy all three. The Zweihander takes a resin, and the Hellkite Sword doesn't.
::::

::::note{#dragonbreaker-note-thrall for=10-sluiceworks-thrall}
Put the **Gold Pine Resin** on the Zweihander, once for each half.

:::plan
Swing as he lands from a jump. That's your slow weapon's best opening.
:::
::::

::::note{#dragonbreaker-note-elite for=11-cloister-1-bonfire}
Take the whole set, but leave the **helmet** off for now. With it you roll slowly until your Endurance grows.
::::

::::note{#dragonbreaker-note-firesage for=11-cloister-1-firesage}
Zweihander again. A club does less here.
::::

::::note{#dragonbreaker-note-manus for=12-oolacile-manus-boss}
The plain Zweihander is the right weapon. No resin.
::::

::::note{#dragonbreaker-note-sif for=13-darkroot-sif-boss}
Coat the **Zweihander** with **Charcoal Pine Resin** just before you go in. It only helps against the wolf, so don't renew it.
::::

::::note{#dragonbreaker-note-guardian for=13-darkroot-sif-guardian}
Zweihander, plain. Keep every resin.
::::

::::note{#dragonbreaker-note-gargoyles for=14-first-bell-gargoyles}
**Charcoal Pine Resin** on the Zweihander.
::::

::::note{#dragonbreaker-note-quelaag for=15-slagmire-quelaag}
**Gold Pine Resin** on the Zweihander.
::::

::::note{#dragonbreaker-note-hydra for=16-ash-lake-hydra}
Do this one. The 2 **Dragon Scales** go straight into your greataxe, and later levels need two and three at a time.
::::

::::note{#dragonbreaker-note-centipede for=17-cascades-centipede}
**Gold Pine Resin** on the Zweihander. The talking mushroom Elizabeth sells six.
::::

::::note{#dragonbreaker-note-bane for=19-cloister-2-bane}
The tail is your main weapon for the rest of this playthrough, so don't leave without it. Put **Gold Pine Resin** on the Zweihander. You wield the axe in both hands at **34** Strength.
::::

::::note{#dragonbreaker-note-onyx for=20-anor-londo-1-onyx}
Keep the **Black Iron set** in the bag. At 40 weight it has to wait for the Ring of the Rock.
::::

::::note{#dragonbreaker-note-golem for=21-ornstein-smough-golem}
Leave the greataxe in the bag. Use the **Reinforced Club**, raised as far as you can spare.
::::

::::note{#dragonbreaker-note-smough for=21-ornstein-smough-boss}
**Charcoal Pine Resin** on the greataxe works on both. No lightning.
::::

::::note{#dragonbreaker-note-seath for=23-crystal-cave-seath}
Your greataxe can kill him by accident. Cut the tail with the **Zweihander** and never swing at his body.
::::

::::note{#dragonbreaker-note-rock for=23-crystal-cave-rock}
Put it on now. The whole **Elite Knight set** then fits beside the greataxe.
::::

::::note{#dragonbreaker-note-lautrec for=25-darkmoon-lautrec}
Think before you put the ring on. It fills a slot for good, next to the **Ring of the Rock**. Want the Wolf Ring's 40 poise later? Then leave this one in the bag.
::::

::::note{#dragonbreaker-note-gwyndolin for=26-siege-gwyndolin}
The greataxe is slow for this. Take the **Zweihander** with **Charcoal Pine Resin**.
::::

::::note{#dragonbreaker-note-jareel for=26-siege-jareel}
**Charcoal Pine Resin** on the greataxe.

:::plan
One hit after his last swing, never two.
:::
::::

::::note{#dragonbreaker-note-scourge for=27-dark-bosses-1-scourge}
**Gold Pine Resin** on the greataxe.
::::

::::note{#dragonbreaker-note-specter for=27-dark-bosses-1-specter}
Plain damage is the worst choice here. Put a resin on the greataxe: Gold Pine is best, Charcoal is close.
::::

::::note{#dragonbreaker-note-pair for=27-dark-bosses-1-pair}
**Charcoal Pine Resin** on the greataxe.
::::

::::note{#dragonbreaker-note-mournwing for=28-dark-bosses-2-mournwing}
**Charcoal Pine Resin** on the greataxe. Buy firebombs for the long waits.
::::

::::note{#dragonbreaker-note-heart for=28-dark-bosses-2-quelaag}
**Gold Pine Resin**. No Charcoal here.
::::

::::note{#dragonbreaker-note-dark-pair for=28-dark-bosses-2-pair}
**Charcoal Pine Resin** works on both, so one kind is enough.
::::

::::note{#dragonbreaker-note-kings for=29-four-kings-boss}
**Gold Pine Resin** on the greataxe. Repair it first: this is a long fight.
::::

::::note{#dragonbreaker-note-kalameet for=31-kalameet-boss}
This is what the greataxe is for. No resin: it resists every element. Repair the axe first and carry **Repair Powder**.
::::

::::note{#dragonbreaker-note-vagrant for=33-vagrant-boss}
Use **Charcoal Pine Resin** for the boss.

:::plan
Your axe needs a head start. Be behind the phantom as it fades, and swing as the boss appears.
:::
::::

::::note{#dragonbreaker-note-nito for=34-nito-boss}
**Charcoal Pine Resin** on the greataxe.
::::

::::note{#dragonbreaker-note-bed for=35-bed-of-chaos-boss}
Carry a shield for once. Your weapon hardly matters here, blocking does.
::::

::::note{#dragonbreaker-note-faith for=36-sunlight-faith}
Stop at exactly **25**. After that, back to Vitality and Endurance.
::::

::::note{#dragonbreaker-note-standard for=37-smithing-1-standard}
Use your **Zweihander**. Don't raise a Club.
::::

::::note{#dragonbreaker-note-cinder for=40-kiln-cinder}
**Charcoal Pine Resin** on the greataxe. Gold Pine is useless here.
::::

::::note{#dragonbreaker-note-sunlight for=40-kiln-sunlight}
**Charcoal Pine Resin** again. If the greataxe spoils your roll, take the Zweihander **+15**.
::::

::::note{#dragonbreaker-note-wolf for=41-wolf-knight-boss}
Plain weapon, no resin. He resists all of them.
::::

::::note{#dragonbreaker-note-r2-stray for=43-r2-lordran-stray}
**Gold Pine Resin** on the greataxe, not a club.
::::

::::note{#dragonbreaker-note-r2-gargoyles for=43-r2-lordran-gargoyles}
Your axe can kill the wrong one before the second lands. Block with a shield until then.
::::

::::note{#dragonbreaker-note-r2-bane for=44-r2-memory-bane}
**Gold Pine Resin** on the greataxe.
::::

::::note{#dragonbreaker-note-r2-memory for=44-r2-memory-memory}
The tail gives your last main weapon. From here every **Dragon Scale** goes into the **Painted King Greataxe**.
::::

::::note{#dragonbreaker-note-r2-golem for=46-r2-anor-londo-golem}
Bring the **Reinforced Club** again. The greataxes barely scratch it.
::::

::::note{#dragonbreaker-note-r2-pair for=46-r2-anor-londo-pair}
**Charcoal Pine Resin** on the axe works on both.
::::

::::note{#dragonbreaker-note-r2-havel for=47-r2-seath-havel}
The [Dragon Tooth](db:rare-weapons/rare-854000) **strikes** and takes a resin. Wield it in both hands at 27 Strength. Your scales only raise one weapon, so choose between this and the painted axe.
::::

::::note{#dragonbreaker-note-r2-seath for=47-r2-seath-seath}
Now you may hit his body as hard as you like. **Charcoal** or **Gold Pine Resin** on the axe.
::::

::::note{#dragonbreaker-note-r2-jareel for=48-r2-siege-jareel}
**Charcoal Pine Resin** again.
::::

::::note{#dragonbreaker-note-r2-artorias for=49-r2-oolacile-1-artorias}
Use the **Dragon Tooth** here if you took it: blunt hits him hardest. No resin.
::::

::::note{#dragonbreaker-note-r2-kalameet for=50-r2-oolacile-2-kalameet}
The **Dragon Tooth** is your best weapon against it. No resin.
::::

::::note{#dragonbreaker-note-r2-kings for=52-r2-lords-kings}
**Gold Pine Resin** on the axe.
::::

::::note{#dragonbreaker-note-r2-gwyn for=54-r2-kiln-gwyn}
**Charcoal Pine Resin** on the axe.
::::

::::note{#dragonbreaker-note-r3-sif for=56-r3-sif-sif}
Charcoal Pine Resin for the wolf only. Then hit plain, with the **Dragon Tooth** if you have it.
::::

::::note{#dragonbreaker-note-r3-seath for=59-r3-souls-seath}
Keep your main weapon off him. A normal kill breaks this step, and yours hits hard enough.
::::

::::note{#dragonbreaker-note-r4-sif for=62-r4-sif-sif}
Same plan as last time: Charcoal for the wolf, plain and blunt for the rest.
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
