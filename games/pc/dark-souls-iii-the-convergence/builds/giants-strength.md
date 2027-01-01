---
id: giants-strength
title: "Giant's strength"
summary: "One huge club, both hands, one blow. You put everything into Strength and carry the heaviest hammer you can lift, from a borrowed frost hammer to the executioner's own. No magic, no tricks, the biggest numbers on paper."
online: "About level 18, when you first swing Vordt's Great Hammer with both hands. At full strength from about level 56, with Smough's Great Hammer"
sources:
  - { title: "The Convergence wiki (weapons and covenants). The plan itself is ours, calculated from the 2.2.1 game data and not play-tested", url: "https://the-convergence-mod.wikidot.com/" }
  - { title: "Efficient Strength by KingAmbrose, Fextralife (idea; for the game without the mod)", url: "https://darksouls3.wiki.fextralife.com/Efficient_Strength_Build" }
stages:
  - { id: early, title: "Axe and frost hammer", from: "level 14" }
  - { id: mid, title: "The Great Club", from: "level 43" }
  - { id: late, title: "The executioner", from: "level 57" }
goals:
  - id: giants-strength-vordt-hammer
    kind: item
    target: "[Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer)"
    by: "06-settlement-1"
    unlocks: "Your first great hammer, in both hands from 20 Strength"
  - id: giants-strength-manacles
    kind: currency
    target: "15 **Broken Manacles**"
    by: "40-shrine-3"
    unlocks: "Smough's Great Hammer and the Ring of Valor"
  - id: giants-strength-twinkling
    kind: currency
    target: "14 **Twinkling Titanite** and the maze's **Titanite Slab**"
    by: "40-shrine-3"
    unlocks: "Smough's Great Hammer at +5 on its first day"
  - id: giants-strength-str-45
    kind: other
    target: "Strength 45"
    by: "46-archdragon-1"
    unlocks: "Smough's Great Hammer in one hand. In both hands 30 is enough"
  - id: giants-strength-plus-10
    kind: other
    target: "Smough's Great Hammer **+10**"
    by: "51-shrine-4"
    unlocks: "Over 1,000 attack in both hands, and the achievement for a +10 weapon"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "[Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer) in both hands, +1 to +3", via: "step:05-vordt-trade", fallback: "Your Heavy Battle Axe" }
      - { stage: mid, item: "**Great Club**, Heavy, +3 to +6", via: "step:22-farron-3-exiles", fallback: "The **Large Club** from the settlement, Heavy" }
      - { stage: late, item: "[Smough's Great Hammer](db:weapons/weapon-smoughs-great-hammer), +5 to +10", via: "step:40-shrine-3-altar-giants", fallback: "The Heavy Great Club" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Your **Heavy Battle Axe** +2, with the shield", via: "You start with it", fallback: "The **Club** from the High Wall" }
      - { stage: mid, item: "[Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer) +3, for frost and dark", via: "step:05-vordt-trade", fallback: "Nothing. Resin does part of its work" }
      - { stage: late, item: "Empty, to save weight. Vordt's Great Hammer waits in the bag", via: "Take it off", fallback: "The Battle Axe, if you miss a fast weapon" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "**Round Shield**, only with the axe", via: "You start with it", fallback: "Nothing" }
      - { stage: mid, item: "Nothing. Both hands are on the club", via: "Take the shield off", fallback: "The Round Shield against archers" }
  - slot: Armour
    tiers:
      - { stage: early, item: "**Northern** set, 22 weight. Leave off gloves and helmet while you carry the big hammer", via: "You wear it", fallback: "Anything under 70% load" }
      - { stage: mid, item: "**Northern** set with one weapon in the slots", via: "You wear it", fallback: "The **Brigand** set, 14 weight" }
      - { stage: late, item: "**Nameless Knight** set, 28 weight, once you wear Havel's Ring", via: "step:22-farron-3-exiles", fallback: "The Northern set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "Your **Ring of Manipulation** for the axe, then the [Ring of Favor](db:rings/ring-ring-of-favor) and the [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:06-settlement-1-blind-room", fallback: "Any ring you find" }
      - { stage: mid, item: "[Ring of Favor](db:rings/ring-ring-of-favor), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Telekinetic Band](db:rings/ring-telekinetic-band), [Ring of Valor](db:rings/ring-ring-of-valor)", via: "step:22-farron-3-band", fallback: "Your Ring of Manipulation" }
      - { stage: late, item: "[Havel's Ring](db:rings/ring-havels-ring), Chloranthy Ring, [Battlemage Band](db:rings/ring-battlemage-band), [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus)", via: "step:44-castle-2-trade", fallback: "The Ring of Favor for Havel's Ring, with lighter armour" }
---

::::play{#giants-strength-play}
- **The idea:** Strength counts **one and a half times** when you hold a weapon in both hands. So a Strength build swings two-handed, always, and lets one blow do the work of three.
- **Start:** choose the class **Warrior** and the gift **Alchemy Reagents** or **Firebombs**. Your Battle Axe already carries the Heavy infusion.
- **No spells at all.** Put every flask into plain Estus. All the **Remains** in the game go into your weapon, because you have no casting tool to feed.
- **Two hands:** tap **Y**. It also lowers what you need: a hammer for 45 Strength works with 30. That is the rule of the normal game. To be confirmed while playing, so try it with Vordt's Great Hammer first.
- **Load:** stay under **70%**. That is your real limit. Until [Havel's Ring](db:rings/ring-havels-ring) in the castle, carry **one** big weapon in your slots and the rest in the bag. The armour weights in this plan are calculated. The percentage in the equipment menu decides.
- **Infusion:** **Heavy** is right for you at every level we calculated. Raw never catches up with your Strength.
- **Resins:** your weapons have no element of their own, apart from Vordt's. By the game's data they all take resin. Keep two or three of each kind.
- **Honest warning:** this plan is calculated, not played. You are slow. Every miss leaves you open, and quick human-sized bosses will punish every impatient swing.
::::

::::play{#giants-strength-play-early stage=early}
- **Hotbar:** Heavy Battle Axe and Round Shield in the first slots. From Part 5, [Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer) instead, in both hands. Estus, Firebombs and resin below.
- **In a fight:** let the enemy swing first. Roll **past** the blow, hit once, step away. Two hits only when he is on the ground.
- **Axe or hammer?** The axe for narrow stairs, dogs and archers. The hammer for everything that stands still or has armour.
- **Perseverance:** the hammer's skill plants it in the ground, lifts your poise and cuts damage. Use it to stand through one big blow.
- **Positioning and defence:** fight with room around you. Great hammers stop at walls.
- **Bosses:** always an **Ember**, and hit only after the last blow of a string. :spoiler[Caimar] and :spoiler[the Crystal Sage] have no answer to frost and dark.
- **Watch out for:** an empty green bar. Keep enough for one roll, always.
::::

::::play{#giants-strength-play-mid stage=mid}
- **Hotbar:** Heavy **Great Club**, nothing in the left hand. Vordt's hammer in the bag for bosses that hate dark.
- **In a fight:** the club's **Warcry** lifts your attack for a while. Use it before the fight, not in it. Then one **RT** to open, one **RB** to end.
- **Breaking stance:** heavy blows wear an enemy's balance down. When he sinks to his knees, step in front of him and press **RB**.
- **Groups:** the wide swing hits two or three. Back into a doorway, so they come one behind the other.
- **Positioning and defence:** at big bosses stay at the legs or the resting hand.
- **Bosses:** resin before the fog. Fire for :spoiler[the wyvern] of Anor Londo, dark for :spoiler[Yhorm].
- **Watch out for:** :spoiler[the Pontiff's knights] in the city. They are faster than your swing. Fight them alone, or use the axe.
::::

::::play{#giants-strength-play-late stage=late}
- **Hotbar:** [Smough's Great Hammer](db:weapons/weapon-smoughs-great-hammer), both hands. The second slot stays empty.
- **In a fight:** the same plan with the heaviest weapon you own. By its description it also **gives back health** while you hit, so it rewards landing a blow more than waiting.
- **Skill:** Perseverance again. Plant it when a big blow is sure to come, and answer at once.
- **Positioning and defence:** you have the health of a knight now, but no shield. Roll into swings, not away.
- **Bosses:** :spoiler[the Dragonslayer Armour] and :spoiler[Midir] cut a strike by 40%. Use magic resin on the first, and hit only the **head** of the second.
- **Quick bosses:** at :spoiler[Friede], :spoiler[the Pontiff] and :spoiler[Gael] take one blow per opening. One of yours is worth three of theirs.
- **Later playthroughs:** the hammer is finished, and early bosses have about three times the health. You still need the fewest blows of anyone.
- **Something new:** the [Giant Berserker's Clubs](db:weapons/weapon-giant-berserkers-clubs) in the second playthrough need 55 Strength. They weigh 15 less and come as a pair.
- **Watch out for:** pride. A dead hero does no damage.
::::

::::bracket{#giants-strength-b-14-24 stage=early levels="14–24" after=09-shrine-1}
- **Attributes:** Strength **20**, then Vigor **18**, then Strength **24**.
- **Spells:** none, ever. All flasks into Estus.
- **Gear check:** [Vordt's Great Hammer](db:weapons/weapon-vordts-great-hammer) **+2** in both hands, about 360 attack. Battle Axe **+2**, no higher. [Ring of Favor](db:rings/ring-ring-of-favor) on.
::::

::::bracket{#giants-strength-b-25-35 stage=early levels="25–35" after=16-caimar}
- **Attributes:** Strength **28**, Vigor **20**, Endurance **15**, Vitality **16**.
- **Spells:** none.
- **Gear check:** with the big hammer and the [Ring of Favor](db:rings/ring-ring-of-favor) the whole Northern set fits now. [Chloranthy Ring](db:rings/ring-chloranthy-ring) on.
::::

::::bracket{#giants-strength-b-36-43 stage=early levels="36–43" after=24-shrine-2}
- **Attributes:** Strength **34**, Vigor **22**.
- **Spells:** none.
- **Gear check:** **Great Club**, Heavy, at least **+3**. Vordt's Great Hammer **+3** in the bag.
::::

::::bracket{#giants-strength-b-44-56 stage=mid levels="44–56" after=40-shrine-3}
- **Attributes:** Strength **40**, Vitality **20**, Vigor **24**, Endurance **16**.
- **Spells:** none.
- **Gear check:** [Smough's Great Hammer](db:weapons/weapon-smoughs-great-hammer) **+5**, about 720 attack in both hands. Armour up to **16** with the Ring of Favor: take off helmet and gloves.
::::

::::bracket{#giants-strength-b-57-70 stage=late levels="57–70" after=46-archdragon-1}
- **Attributes:** Strength **46**, Vitality **22**, Vigor **27**, Endurance **19**.
- **Spells:** none.
- **Gear check:** [Havel's Ring](db:rings/ring-havels-ring) on. Armour up to **31** beside the hammer: the Nameless Knight set fits.
::::

::::bracket{#giants-strength-b-71-79 stage=late levels="71–79" after=58-dreg-1}
- **Attributes:** Strength **51**, Vigor **30**, Endurance **20**.
- **Spells:** none.
- **Gear check:** the hammer at **+10**, over 1,000 attack in both hands. [Shell of Asmodeus](db:rings/ring-shell-of-asmodeus) on.
::::

::::bracket{#giants-strength-b-80-92 stage=late levels="80–92" after=66-statues-1}
- **Attributes:** Strength **56**, Vigor **33**, Endurance **23**, Vitality **24**.
- **Spells:** none.
- **Gear check:** [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3). Armour up to **36**.
::::

::::bracket{#giants-strength-b-93-105 stage=late levels="93–105" after=71-ending-1}
- **Attributes:** Strength **61**, Vigor **37**, Endurance **25**, Vitality **26**.
- **Spells:** none.
- **Gear check:** nothing new. The gear you wear is what you finish with.
::::

::::bracket{#giants-strength-b-106-115 stage=late levels="106–115" after=86-r2-kiln}
- **Attributes:** Strength **66**, Vigor **40**, Vitality **27**, Endurance **26**.
- **Spells:** none.
- **Gear check:** hammer **+10**, about 960 attack in one hand, 1,280 in both. Armour up to **39**.
::::

::::bracket{#giants-strength-b-116-121 stage=late levels="116–121" after=92-r3-kiln}
- **Attributes:** Vigor **44**, Endurance **28**. Strength stays at **66**.
- **Spells:** none.
- **Gear check:** nothing to change. In both hands Strength counts up to 99, and 66 already gives you that.
::::

::::loot{#giants-strength-loot-1 from=00-setup to=09-shrine-1}
- **Look for:** **Titanite Scales**. They all go into the frost hammer.
- **Equip if found:** [Vordt's Great Hammer](step:05-vordt-trade) and the [Ring of Favor](step:06-settlement-1-blind-room).
- **Swap when:** you have 20 Strength. That is enough for the hammer in both hands.
- **Keep:** **Titanite Shards** once the axe is **+2**, and every **Twinkling Titanite**. Both wait for better clubs.
- **Large Club:** it [lies in the settlement](step:08-settlement-3-courtyard). Take it, but don't feed it: Vordt's hammer hits harder.
::::

::::loot{#giants-strength-loot-2 from=10-road to=23-watchers}
- **Look for:** **Broken Manacles**. They drop only while you wear the giants' badge, about one from ten kills.
- **Equip if found:** the [Clan of Giants](step:10-road-clan) badge, the [Chloranthy Ring](step:11-woods-flooded), the **Great Club** [on the far hill](step:22-farron-3-exiles) and the [Telekinetic Band](step:22-farron-3-band).
- **Swap when:** you hold the Great Club and 28 Strength.
- **Keep:** the **Nameless Knight** set from the same hill. You can carry it after the castle.
::::

::::loot{#giants-strength-loot-3 from=24-shrine-2 to=40-shrine-3}
- **Look for:** **Large Titanite Shards** for the club, and a **Titanite Slab** in the maze.
- **Equip if found:** the [Stone Clutch Ring](step:35-capital-clutch), 15% more physical damage but 10% less protection, for bosses you know. Then the [Ring of Valor](step:40-shrine-3-altar-giants) with its 7.5%.
- **Swap when:** you have 10 Manacles and 15,000 souls for Smough's Great Hammer.
- **Keep:** **Titanite Chunks**. The club stops at +6, and the hammer doesn't eat them.
::::

::::loot{#giants-strength-loot-4 from=41-dancer to=57-friede}
- **Look for:** **Remains** of every size. The one Champion's you need [waits on the dark shrine's roof](step:45-untended-roof).
- **Equip if found:** the [Battlemage Band](step:44-castle-2-altar), [Havel's Ring](step:44-castle-2-trade) and the [Shell of Asmodeus](step:51-shrine-4-shells).
- **Swap when:** you wear Havel's Ring: put on the whole Nameless Knight set.
- **[Knight's Ring](db:rings/ring-knights-ring):** more Strength, from [the castle barracks](step:43-castle-1-barracks). Useful only until you have 45 by yourself.
::::

::::loot{#giants-strength-loot-5 from=58-dreg-1 to=71-ending-1}
- **Look for:** nothing for the weapon. It is finished.
- **Equip if found:** the [Chloranthy Ring+3](step:62-midir-chloranthy).
- **Swap when:** a boss kills you in one blow. Then wear a [Life Ring](step:65-shrine-5-handmaid) in place of the Battlemage Band.
- **Keep:** 15 new **Broken Manacles** for the paired clubs.
::::

::::loot{#giants-strength-loot-6 from=72-r2-start to=86-r2-kiln}
- **Look for:** Twinkling Titanite, if you want the paired clubs. They need the same 14 and a slab.
- **Equip if found:** the [Life Ring+1](step:72-r2-start-ring) and the [Giant Berserker's Clubs](step:85-r2-farm-3-giants).
- **Swap when:** you have 55 Strength **and** the clubs at +5 or more. Until then the old hammer wins easily.
::::

::::loot{#giants-strength-loot-7 from=87-r3-start to=92-r3-kiln}
- **Look for:** the way to the last boss.
- **Equip if found:** nothing new. Your gear is final.
- **Swap when:** a boss cuts strikes. Then change the resin, not the hammer.
::::

::::note{#giants-strength-note-01-cemetery-character for=01-cemetery-character}
Choose the **Warrior** and the gift **Alchemy Reagents** or **Firebombs**. Your axe starts with the **Heavy** infusion.
::::

::::note{#giants-strength-note-01-cemetery-boss for=01-cemetery-boss}
**Heavy Battle Axe**, held in both hands. Every plain blow loses a tenth here.

:::plan
Stay close at its side. Hit once or twice after the heavy slam with both paws, and go round to the side when it breathes in for the fire.
:::
::::

::::note{#giants-strength-note-02-firelink-badges for=02-firelink-badges}
Keep **Unkindled Warriors** on, your class's badge: 5% more physical damage, and it collects titanite.
::::

::::note{#giants-strength-note-02-firelink-smith for=02-firelink-smith}
Axe to **+1**, later to **+2**, and no further. The other shards wait for the **Great Club** in Part 22.
::::

::::note{#giants-strength-note-02-firelink-spells for=02-firelink-spells}
None of these helps you. They are only for the list, so pay them when souls are spare.
::::

::::note{#giants-strength-note-05-vordt-boss for=05-vordt-boss}
**Gold Pine Resin** on the axe, held in both hands.
::::

::::note{#giants-strength-note-05-vordt-trade for=05-vordt-trade}
Do this **at once**. With 20 Strength you can use the hammer in **both hands**, and it hits far harder than the axe.
::::

::::note{#giants-strength-note-05-vordt-spend for=05-vordt-spend}
- Strength **20** first, then Vigor. **2 Titanite Scales** make the hammer **+1**.
- Too heavy? Take off helmet and gloves until you wear the Ring of Favor and have 16 Vitality.
::::

::::note{#giants-strength-note-09-shrine-1-weapon for=09-shrine-1-weapon}
The **Scales** go into Vordt's Great Hammer: 5 in all for **+2**. Keep **all** Titanite Shards and Twinkling Titanite for now.
::::

::::note{#giants-strength-note-09-shrine-1-infuse for=09-shrine-1-infuse}
Your axe is Heavy already, and Vordt's hammer takes no gem. Buy the **Heavy Gem** in Part 24, for the Great Club.
::::

::::note{#giants-strength-note-09-shrine-1-tool for=09-shrine-1-tool}
No casting tool. Tick this and go on. You never need the tool stones yourself.
::::

::::note{#giants-strength-note-10-road-clan for=10-road-clan}
Your badge from now on. It adds the same 5%, and every **Manacle** it collects brings you closer to **Smough's Great Hammer**. You need 10 for it and 5 for a ring.
::::

::::note{#giants-strength-note-12-sage-boss for=12-sage-boss}
**Vordt's Great Hammer**. Dark isn't cut here. Your flask suffers most, so bring **Blue Bug Pellets** if you own any.

:::plan
Run to him in a curve, hit once, and look where he appears next. Hit the real one only.
:::
::::

::::note{#giants-strength-note-13-yoel-kit for=13-yoel-kit}
Vordt's Great Hammer breaks the skeletons below. You need no second weapon.
::::

::::note{#giants-strength-note-15-wolnir-boss for=15-wolnir-boss}
**Vordt's Great Hammer**. Its dark isn't cut, while most plain blows lose a fifth.

:::plan
You are slower than he is. Hit **once** after a string, never twice.
:::
::::

::::note{#giants-strength-note-16-caimar-boss for=16-caimar-boss}
**Vordt's Great Hammer**: he takes 15% more from dark. Wear what protects against **magic**.

:::plan
Hit when he circles after a string, not when he jumps back. Never during his stomp.
:::
::::

::::note{#giants-strength-note-19-deacons-boss for=19-deacons-boss}
**Vordt's Great Hammer**, with **Charcoal Pine Resin** if you have it. Dark loses a fifth, fire gains one.

:::plan
One wide blow hits several. Finish a wounded deacon or ignore him: they heal.
:::
::::

::::note{#giants-strength-note-21-farron-2-knight for=21-farron-2-knight}
Dark loses a third, so the frost hammer is no better than your **Battle Axe** with **Charcoal Pine Resin**. The axe is quicker.

:::plan
Keep stamina for two rolls: his dark hand takes half your health. One or two cuts per opening.
:::
::::

::::note{#giants-strength-note-22-farron-3-exiles for=22-farron-3-exiles}
One of them drops your next weapon, the **Great Club**. You need **28 Strength**, or 19 in both hands.
::::

::::note{#giants-strength-note-22-farron-3-demon for=22-farron-3-demon}
**Vordt's Great Hammer**: dark loses a quarter, a strike a fifth, other plain blows 40%.
::::

::::note{#giants-strength-note-23-watchers-boss for=23-watchers-boss}
**Great Club**, plain, with your saved Titanite Shards in it: 12 make it **+3**. They take only half of the dark.
::::

::::note{#giants-strength-note-23-watchers-trade for=23-watchers-trade}
Not for you. Leave this step open and keep the 10,000 souls for the club.
::::

::::note{#giants-strength-note-24-shrine-2-infuse for=24-shrine-2-infuse}
- Your first purchase here: **Heavy Gem** 2,500 and **Farron Coal** 1,000, for the **Great Club**.
- It counts for the list of infusions in Part 51, so you need no second Heavy Gem.
::::

::::note{#giants-strength-note-24-shrine-2-weapon for=24-shrine-2-weapon}
All shards into the **Great Club**: +3, then Large Shards to **+6**. Vordt's Great Hammer stops at **+3**.
::::

::::note{#giants-strength-note-24-shrine-2-tool for=24-shrine-2-tool}
No tool. Tick this, and keep every **Remains** you find from now on for your weapon.
::::

::::note{#giants-strength-note-26-lake-1-demon for=26-lake-1-demon}
**Great Club**, Heavy by now: a strike isn't cut, and your physical rings help it. Wear fire protection.

:::plan
Hit the legs from behind. Run out at the slow, high wind-up, and come back after the blast.
:::
::::

::::note{#giants-strength-note-28-lake-3-boss for=28-lake-3-boss}
**Great Club**. A strike loses a tenth, dark a fifth, fire nearly everything.
::::

::::note{#giants-strength-note-28-lake-3-trade-2 for=28-lake-3-trade-2}
It needs 10 Intelligence and 10 Faith, three levels away from you. Buy it for the list and leave it at +0.
::::

::::note{#giants-strength-note-32-irithyll-4-handin for=32-irithyll-4-handin}
**Large Titanite Shards** never run out now. Take the Great Club to **+6**.
::::

::::note{#giants-strength-note-36-labyrinth-maze for=36-labyrinth-maze}
Keep this **Titanite Slab**. It makes **Smough's Great Hammer** +5 in Part 40.
::::

::::note{#giants-strength-note-37-yhorm-boss for=37-yhorm-boss}
**Great Club** with **Human Pine Resin**: dark does 20% more, and a strike loses nothing.

:::plan
Hit the resting hand with both hands on the club, then the head when he sinks. One Storm Ruler hit after he has lost a fifth of his health also brings him down. Leave the head early, because fire bursts there.
:::
::::

::::note{#giants-strength-note-37-yhorm-trade for=37-yhorm-trade}
It fits your stats, but the hammer you buy in Part 40 is much stronger. Take the machete for the list and leave it at +0.
::::

::::note{#giants-strength-note-38-anor-londo-wyvern for=38-anor-londo-wyvern}
**Great Club** with **Charcoal Pine Resin**. Aim at the head. Its legs hardly feel you.
::::

::::note{#giants-strength-note-39-aldrich-boss for=39-aldrich-boss}
**Great Club** with **Gold Pine Resin**: lightning does 15% more. No dark, no magic.

:::plan
Stay within a few steps of his front, so he doesn't cast. Never stand behind him. When he sinks, keep running.
:::
::::

::::note{#giants-strength-note-40-shrine-3-plan for=40-shrine-3-plan}
Your order: **Smough's Great Hammer**, its upgrade, the Ring of Valor, then levels. Nothing else here makes you stronger.
::::

::::note{#giants-strength-note-40-shrine-3-altar-giants for=40-shrine-3-altar-giants}
- The altar also sells [Smough's Great Hammer](db:weapons/weapon-smoughs-great-hammer): **10 Manacles and 15,000 souls**. Buy it **now**, then the Ring of Valor.
- The curved greatsword waits for Part 68. Short of Manacles? They cost 1,000 souls and 3 Titanite Shards each.
::::

::::note{#giants-strength-note-40-shrine-3-weapon for=40-shrine-3-weapon}
**Smough's Great Hammer** takes the 14 **Twinkling Titanite** you saved, then the maze's **Slab**: **+5**. Leave the Great Club where it is.
::::

::::note{#giants-strength-note-40-shrine-3-tool for=40-shrine-3-tool}
No tool. Keep your **Remains**: the hammer needs them in Part 51.
::::

::::note{#giants-strength-note-41-dancer-boss for=41-dancer-boss}
**Smough's Great Hammer**, in both hands. She takes 10% more from a strike. **Human Pine Resin** adds 20% on its part.

:::plan
One blow at her back, then wait. Her strings run on longer than they look.
:::
::::

::::note{#giants-strength-note-42-garden-boss for=42-garden-boss}
**Smough's Great Hammer**. He cuts every plain blow by a fifth, and dark by 40%.

:::plan
One blow after a string is enough. The heavy slam of his second part is the only opening long enough for two.
:::
::::

::::note{#giants-strength-note-44-castle-2-boss for=44-castle-2-boss}
**Smough's Great Hammer** with **Human Pine Resin**. Plain blows lose a part, and more of it in the second half.
::::

::::note{#giants-strength-note-44-castle-2-trade for=44-castle-2-trade}
A great day for you: **Havel's Ring** lets you wear real armour beside the hammer. It takes the Ring of Favor's place.
::::

::::note{#giants-strength-note-45-untended-boss for=45-untended-boss}
**Smough's Great Hammer**. No dark at all here: both shrug it off.

:::plan
First one: stay behind the legs and leave at the long wind-up. Second one: stay close and hit once after her two cuts.
:::
::::

::::note{#giants-strength-note-46-archdragon-1-boss for=46-archdragon-1-boss}
Your hardest match so far: he cuts a strike by 40%. **Pale Pine Resin** helps, because magic does 15% more.
:::plan
One hit per opening, not two.
:::
::::

::::note{#giants-strength-note-47-archdragon-2-boss for=47-archdragon-2-boss}
**Smough's Great Hammer**. Neither cuts a strike. **Human Pine Resin** is for the second one.

:::plan
Hit only the head of the flying one. At about 60% of the rider's health step well back before the storm.
:::
::::

::::note{#giants-strength-note-50-princes-boss for=50-princes-boss}
**Smough's Great Hammer** with **Gold Pine Resin**. The elder cuts a strike by a tenth, and lightning does 15% more.
::::

::::note{#giants-strength-note-51-shrine-4-ten for=51-shrine-4-ten}
- This is **Smough's Great Hammer**. After +5 it takes Metallic stones: 3 Shards, 3 Large Shards, 2 Chunks and 1 Slab.
- **Greirat** sells them all for **69,000** souls and your saved Remains. Use the loose stones you found first.
::::

::::note{#giants-strength-note-51-shrine-4-gems for=51-shrine-4-gems}
You have made the **Heavy** infusion already, so you need only 14 gems.
::::

::::note{#giants-strength-note-51-shrine-4-shells for=51-shrine-4-shells}
**Asmodeus** first: 12% more weapon damage, cheaper swings and 12% more load.
::::

::::note{#giants-strength-note-53-pontiff-boss for=53-pontiff-boss}
**Smough's Great Hammer** with **Charcoal** or **Gold Pine Resin**. A strike loses a fifth.

:::plan
One blow per opening. Keep **half your flasks** for the third part, when he heals to full and takes up the spear. Don't hit while he heals.
:::
::::

::::note{#giants-strength-note-56-ariandel-3-boss for=56-ariandel-3-boss}
**Smough's Great Hammer** with **Charcoal Pine Resin**. A strike loses 30% on the man, but fire does a tenth more.

:::plan
Go slowly until the man has about a quarter left. Then land your biggest blows: the wolf comes only near his end, and then you fight it alone.
:::
::::

::::note{#giants-strength-note-57-friede-boss for=57-friede-boss}
**Smough's Great Hammer**. In her middle part a strike does 20% more. **Human Pine Resin** is for the first and last.

:::plan
Never chase her. Hit once when a string ends, or when she lands beside you.
:::
::::

::::note{#giants-strength-note-57-friede-hammer for=57-friede-hammer}
It fits your hands, but Smough's is stronger for you. Take it for the list.
::::

::::note{#giants-strength-note-59-dreg-2-boss for=59-dreg-2-boss}
**Smough's Great Hammer**. A strike is cut least of all plain blows.

:::plan
Let your helper hold one demon. Stand in front of the other and hit the head when it comes down.
:::
::::

::::note{#giants-strength-note-62-midir-boss for=62-midir-boss}
Hammer, no resin of dark. A strike loses 40%, except on the **head**, where blows do about double.
::::

::::note{#giants-strength-note-63-euclus-boss for=63-euclus-boss}
Hammer and lightning protection. He cuts everything by about a third.

:::plan
Stay in front and a little to one side. At his flank he **grabs** you. Two patient blows per minute beat him too.
:::
::::

::::note{#giants-strength-note-64-gael-boss for=64-gael-boss}
A strike loses 35%, a slash 45%, so the hammer is the better kind of weapon.

:::plan
Hit once when his sword sticks in the ground. In the second part wait for the cape before you swing.
:::
::::

::::note{#giants-strength-note-65-shrine-5-plan for=65-shrine-5-plan}
You need none of the spells. Life Ring first, then levels. Close the spell steps with what the rematches pay.
::::

::::note{#giants-strength-note-65-shrine-5-weapon for=65-shrine-5-weapon}
**Smough's Great Hammer** is at **+10** already? Then tick this and put the souls into levels.
::::

::::note{#giants-strength-note-65-shrine-5-tool for=65-shrine-5-tool}
No tool. Skip this.
::::

::::note{#giants-strength-note-66-statues-1-vordt for=66-statues-1-vordt}
The hammer. He is weak to strikes.
::::

::::note{#giants-strength-note-66-statues-1-watchers-1 for=66-statues-1-watchers-1}
The hammer with **Pale Pine Resin**. Magic does 20% more.
::::

::::note{#giants-strength-note-67-statues-2-armour for=67-statues-2-armour}
**Pale Pine Resin** on the hammer again, or leave this one until your levels are higher.
::::

::::note{#giants-strength-note-67-statues-2-yhorm-1 for=67-statues-2-yhorm-1}
The hammer with **Human** or **Gold Pine Resin** on the hand, then the head.
::::

::::note{#giants-strength-note-68-farm-1-giants for=68-farm-1-giants}
You own Smough's Great Hammer since Part 40. Buy the **Axe of Rust** here, and go back for the curved greatsword if it is still open.
::::

::::note{#giants-strength-note-69-kiln-boss for=69-kiln-boss}
The hammer with **Gold Pine** or **Human Pine Resin**. No fire.

:::plan
One blow after each string. When he begins to **heal** himself, run in and hit with both hands.
:::
::::

::::note{#giants-strength-note-70-rekindled-watcher for=70-rekindled-watcher}
The hammer with **Pale Pine Resin**, and the best fire protection you own.
:::plan
One hit per opening, never two.
:::
::::

::::note{#giants-strength-note-70-rekindled-yhorm for=70-rekindled-yhorm}
The hammer with **Human** or **Gold Pine Resin**. Don't count on the Storm Ruler.

:::plan
Stay at his feet and hit the resting hand. At 40% of his health run far out for a few seconds.
:::
::::

::::note{#giants-strength-note-72-r2-start-kept for=72-r2-start-kept}
Hammer, rings and badges all stay. You need nothing new to be strong here.
::::

::::note{#giants-strength-note-72-r2-start-guardian for=72-r2-start-guardian}
Your Battle Axe fought this beast in the first hour. Now bring the finished hammer: it has more than three times the health.
::::

::::note{#giants-strength-note-72-r2-start-sword for=72-r2-start-sword}
Only for the list. It needs 10 Intelligence and 10 Faith.
::::

::::note{#giants-strength-note-73-r2-settlement-demon for=73-r2-settlement-demon}
The hammer with **Pale Pine Resin**. He cuts a fifth of a strike and a quarter of magic, so expect a long fight.
::::

::::note{#giants-strength-note-74-r2-catacombs-boss for=74-r2-catacombs-boss}
The hammer: a strike does 20% more. Your best match of this playthrough.
::::

::::note{#giants-strength-note-75-r2-cathedral-boss for=75-r2-cathedral-boss}
**Charcoal** or **Gold Pine Resin** on the hammer, and wide swings into the crowd.
::::

::::note{#giants-strength-note-76-r2-graves-boss for=76-r2-graves-boss}
The hammer without dark resin. Both shrug dark off.
::::

::::note{#giants-strength-note-77-r2-farron-boss for=77-r2-farron-boss}
The hammer with **Pale Pine Resin**.
::::

::::note{#giants-strength-note-78-r2-irithyll-wyvern for=78-r2-irithyll-wyvern}
**Charcoal Pine Resin**, and only the head or the belly.
::::

::::note{#giants-strength-note-79-r2-aldrich-boss for=79-r2-aldrich-boss}
The hammer with **Gold Pine Resin**. Stay close in front of him, so he doesn't cast.
::::

::::note{#giants-strength-note-80-r2-dungeon-boss for=80-r2-dungeon-boss}
The hammer with **Gold** or **Human Pine Resin**. A strike loses nothing, slashes and thrusts lose 40%.
::::

::::note{#giants-strength-note-81-r2-castle-dancer for=81-r2-castle-dancer}
**Human Pine Resin** on the hammer. One blow, then wait for the late cut.
::::

::::note{#giants-strength-note-82-r2-archives-knight for=82-r2-archives-knight}
**Human Pine Resin**, all flasks as Estus, and time.
::::

::::note{#giants-strength-note-82-r2-archives-princes for=82-r2-archives-princes}
**Gold Pine Resin** for the elder.
::::

::::note{#giants-strength-note-83-r2-moonlight-boss for=83-r2-moonlight-boss}
**Charcoal** or **Gold Pine Resin**. Half your flasks belong to the part with the spear.
::::

::::note{#giants-strength-note-84-r2-farm-2-buy for=84-r2-farm-2-buy}
Keep **Titanite Shards** for 15 more **Manacles**, if you want the paired clubs.
::::

::::note{#giants-strength-note-85-r2-farm-3-giants for=85-r2-farm-3-giants}
The last weapon for you: [Giant Berserker's Clubs](db:weapons/weapon-giant-berserkers-clubs), **55 Strength**. Buy them first. They take 14 Twinkling Titanite and a slab before they can rival your hammer.
::::

::::note{#giants-strength-note-86-r2-kiln-boss for=86-r2-kiln-boss}
Same as the first time: **Gold** or **Human Pine Resin**, one blow after each string.
::::

::::note{#giants-strength-note-87-r3-start-guardian for=87-r3-start-guardian}
Nothing has changed but the numbers. Side, slam, one blow.
::::

::::note{#giants-strength-note-87-r3-start-vordt for=87-r3-start-vordt}
The hammer. He is as weak to strikes as on the first day.
::::

::::note{#giants-strength-note-87-r3-start-wolnir for=87-r3-start-wolnir}
The hammer once more: 20% extra.
::::

::::note{#giants-strength-note-88-r3-lords-1-knight for=88-r3-lords-1-knight}
The hammer without dark resin. He cuts a third of it.
::::

::::note{#giants-strength-note-88-r3-lords-1-watchers for=88-r3-lords-1-watchers}
**Pale Pine Resin** and fire protection.
::::

::::note{#giants-strength-note-89-r3-lords-2-giant for=89-r3-lords-2-giant}
**Gold** or **Human Pine Resin**, hand first, then the head.
::::

::::note{#giants-strength-note-90-r3-castle-knight for=90-r3-castle-knight}
**Human Pine Resin**. One of your longest fights, so go in with full flasks.
::::

::::note{#giants-strength-note-91-r3-moonlight-boss for=91-r3-moonlight-boss}
**Charcoal** or **Gold Pine Resin**, and half the flasks for the last part.
::::

::::note{#giants-strength-note-92-r3-kiln-boss for=92-r3-kiln-boss}
The last blow of the build. **Gold Pine Resin**, both hands, no hurry.
::::
