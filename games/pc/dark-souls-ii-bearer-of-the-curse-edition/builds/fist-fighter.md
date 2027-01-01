---
id: fist-fighter
title: "Fist fighter"
summary: "Spiked gloves on both hands and heavy armour, because the gloves weigh nothing. Great against the armoured bosses of the first third. Later the fists fade, and a golden axe from the same chest takes over the bosses."
online: "Level 12, with the Crimson Caestus from the mansion in Majula. The axe joins in the Lost Bastille"
sources:
  - { title: "Bearer of the Curse Edition mod page. The plan itself is ours, calculated from the mod's 1.5.1 data and not play-tested", url: "https://www.nexusmods.com/darksouls2/mods/1328" }
stages:
  - { id: early, title: "Two fists",         from: "level 12" }
  - { id: mid,   title: "Fists and an axe",  from: "level 48" }
  - { id: late,  title: "The axe leads",     from: "level 88" }
goals:
  - id: fist-fighter-pair
    kind: item
    target: "**Crimson Caestus** and an ordinary **Caestus**"
    by: "05-forest-2-boss"
    unlocks: "Both fists at once"
    steps: [fist-fighter-second-fist, fist-fighter-gloves]
  - id: fist-fighter-str-16
    kind: other
    target: "Strength 16"
    by: "12-belfry-luna"
    unlocks: "The Golden Greataxe in both hands"
  - id: fist-fighter-axe-3
    kind: item
    target: "**Golden Greataxe** at +3"
    by: "13-sinners-rise-boss"
    unlocks: "A real answer to bosses that don't mind your fists"
    steps: [fist-fighter-axe]
  - id: fist-fighter-axe-10
    kind: item
    target: "**Golden Greataxe** at +10"
    by: "26-rosabeth"
    unlocks: "Enough damage for the whole second half"
    steps: [fist-fighter-axe-plus-8, fist-fighter-axe-limit]
gear:
  - slot: Fists
    tiers:
      - { stage: early, item: "**Crimson Caestus** right, ordinary **Caestus** left (together 15 Strength, 11 Dexterity)", via: "step:fist-fighter-gloves", fallback: "The Crimson Caestus alone, with **Y** for both hands" }
      - { stage: mid, item: "Crimson Caestus +6. The left one stays at +3", via: "Shards from the Forest and the Bastille", fallback: "Crimson Caestus +3" }
      - { stage: late, item: "Crimson Caestus +10, for the road and for fun", via: "Chunks from Tseldora, a Slab from the castle", fallback: "Crimson Caestus +6" }
  - slot: Heavy weapon
    tiers:
      - { stage: early, item: "The **Battle Axe** you start with", via: "You start with it", fallback: "Your fists" }
      - { stage: mid, item: "**Golden Greataxe** in both hands (16 Strength, 10 Dexterity), +3, then +6 and +8", via: "step:fist-fighter-axe", fallback: "The **Stained Great Club** in both hands (14 Strength). Same chest" }
      - { stage: late, item: "**Golden Greataxe** +10", via: "step:fist-fighter-axe-limit", fallback: "The same axe at +9" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "Throwing knives. The Short Bow needs 12 Dexterity and you have 11", via: "The first areas", fallback: "Nothing: walk up and lure them" }
  - slot: Armour
    tiers:
      - { stage: early, item: "**Faraam** set (30 weight)", via: "step:03-forest-1-ballista", fallback: "The Brigand clothes you start in" }
      - { stage: mid, item: "**Drangleic** mail, gauntlets and leggings (28.3) with the fists. Lighter pieces when you wield the axe", via: "step:09-pursuer-armour", fallback: "Faraam set" }
      - { stage: late, item: "The Drangleic pieces, with the axe on your back as well", via: "You have them since the Forest", fallback: "The heaviest pieces that keep you under 70% load" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), [Ring of Giants](db:rings/ring-ring-of-giants), [Ring of Blades](db:rings/ring-ring-of-blades)", via: "step:05-forest-2-dragon-ring", fallback: "[Ring of Binding](db:rings/ring-ring-of-binding)" }
      - { stage: mid, item: "First Dragon Ring, [Life Ring+1](db:rings/ring-life-ring-plus-1), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Stone Ring](db:rings/ring-stone-ring), then [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:21-iron-keep-1-pursuer", fallback: "[Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring), when the axe makes you too heavy" }
      - { stage: late, item: "[Third Dragon Ring](db:rings/ring-third-dragon-ring), [Life Ring+3](db:rings/ring-life-ring-plus-3), Ring of Blades+1, [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2)", via: "step:45-memories-helm", fallback: "The weaker version of each ring" }
---

::::play{#fist-fighter-play}
- **The idea:** you punch knights in plate armour. A pair of gloves weighs 1 in all, so nearly your whole load goes into armour. You stand close, hit in quick bursts and use little stamina.
- **What's new here:** the **Crimson Caestus** exists only in this overhaul. It uses a rarer weapon's moves, with double hits, and in both hands a slow, very heavy last punch.
- **Start:** choose the class **Warrior** and the gift **Estus Flask Shard**. His 15 Strength and 11 Dexterity are exactly what two Caestus ask for as a pair.
- **How to pair:** a glove in each hand, then hold **Y** until your stance changes. **LB** strikes with both, **LT** is the heavy version. **RB** still punches with the right.
- **One glove, both hands:** tap **Y** instead. That gives you the Crimson Caestus' own moves, which the numbers here are based on. Try both and keep what feels better.
- **Positioning and defence:** you have the shortest reach of all. You must stand right at the enemy. Load under **70%** always: heavy armour helps you survive a mistake, not a whole combo.
- **Honest warning:** this is a build for fun, not the strongest. Nobody has played it, and the numbers are calculated. The fists are good for about a third of the game. From then on bosses take about twice as many rounds as with a big weapon. That's why the axe is part of the plan from the start.
::::

::::play{#fist-fighter-play-early stage=early}
- **Hotbar:** Crimson Caestus in the right hand, Caestus in the left. The Battle Axe stays in your bag, because it would make you too heavy for the big armour.
- **In a fight:** block nothing. Let the swing miss, step in, one or two bursts, roll out to the side. Your punches cost little stamina, so there is always enough for the roll.
- **Heavy punch:** in both hands, **RT** twice. The second is the big one, but it is very slow. Use it only on an enemy that is stunned or stuck.
- **Groups:** your weak spot. Punches hit one enemy. Back into a doorway and take them one by one.
- **Bosses:** your best stretch. :spoiler[The Dragonrider and the Pursuer] take a fifth more from blunt hits, and so do your fists. :spoiler[The Ruin Sentinels and the Belfry Gargoyles] take a third more.
- **Slower ones:** :spoiler[the Last Giant and the Flexile Sentry] need 10 to 13 rounds on paper. If that feels too long, take the helm off and use the Battle Axe.
- **Parrying:** this overhaul lets you [parry some bosses](hb:02-combat#backstabs-and-parries). In the unpaired stance the left glove parries with **LT**. Never rely on it.
- **Watch out for:** archers and casters. Run at them round corners, never straight.
::::

::::play{#fist-fighter-play-mid stage=mid}
- **Hotbar:** Crimson Caestus first, **Golden Greataxe** second, both in the right hand. The Caestus in the left. With the axe, tap **Y** for both hands.
- **In a fight:** fists on the road, where enemies are single and small. The axe for groups and anything huge: its swing covers what your fists can't.
- **Bosses for the fists:** :spoiler[the Skeleton Lords] take half as much again from them. Two or three rounds each.
- **Bosses for the axe:** :spoiler[the Lost Sinner, Old Dragonslayer, the Executioner's Chariot, Mytha, the Smelter Demon, the Old Iron King, Najka and Freja]. Even at +3 it needs about a third fewer rounds than fists at +6.
- **Either one:** :spoiler[both rat bosses and the Prowling Magus]. The axe is quicker, the fists are handier among small enemies.
- **Never with fists:** :spoiler[the Covetous Demon] takes almost a third less from them, and a tenth more from the axe.
- **Axe loop:** one swing, two at most, then roll. **RB, RB** in both hands. It starts slower than your fists, so begin after the enemy's last swing, not during it.
- **Watch out for:** your load. The axe weighs 15. Take off armour pieces before a boss where you use it.
::::

::::play{#fist-fighter-play-late stage=late}
- **Hotbar:** the axe first, fists second. From 32 Strength you can hold the axe in one hand, but two hands do more.
- **In a fight:** fists for single small enemies. For everything else, the axe.
- **Bosses:** the axe for all of them. Nothing resists it by more than 7%. :spoiler[The Mirror Knight, Velstadt, the Guardian Dragon, the Giant Lord, Sinh, the Fume Knight, Sir Alonne and the Burnt Ivory King] take 11 to 13 pairs of swings on paper. With fists at +10 it would be 17 to 25.
- **Fists still work:** :spoiler[the twin Dragonriders and the Mirror Knight] take a fifth more from them. That's the best place for a proud fist fight.
- **Never with fists:** :spoiler[the Rotten and Aldia]. :spoiler[Aldia] is the worst of all: about 29 rounds against 10.
- **:spoiler[The two tigers]:** bring the axe. Fists take 7% less there, and two enemies at once are your weak spot.
- **Later playthrough:** bosses gain one to four pairs of axe swings, and up to eight rounds for the fists. Keep the fists for the road and the easy ones: :spoiler[the Pursuer, the Dragonriders, the gargoyles and the Skeleton Lords].
- **Watch out for:** pride. If a boss has beaten you three times with fists, take the axe.
::::

::::bracket{#fist-fighter-b-12-17 stage=early levels="12–17" after=04-mansion}
- **Attributes:** Vigor **11**, Endurance **7**. Your weapons ask for nothing you don't have.
- **Gear check:** both gloves on, Faraam set, load under 33.
::::

::::bracket{#fist-fighter-b-18-26 stage=early levels="18–26" after=06-heide}
- **Attributes:** Strength **16**, enough for the axe in both hands. Intelligence **8**, which every character needs at the Wharf. Vigor **15**, Endurance **8**.
- **Gear check:** Crimson Caestus +3, [First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring).
::::

::::bracket{#fist-fighter-b-27-40 stage=early levels="27–40" after=09-pursuer}
- **Attributes:** Vigor **20**, Strength **20**, Endurance **11**, Vitality **8**.
- **Gear check:** Crimson Caestus +4, [Ring of Blades](db:rings/ring-ring-of-blades). With 8 Vitality, stay under 35 weight: that fits the Drangleic mail, gauntlets and leggings with the gloves.
::::

::::bracket{#fist-fighter-b-41-55 stage=mid levels="41–55" after=13-sinners-rise}
- **Attributes:** Strength **28**, Endurance **14**, Vitality **12**.
- **Gear check:** Crimson Caestus **+6**, Golden Greataxe **+3**. Under 39 weight.
::::

::::bracket{#fist-fighter-b-56-70 stage=mid levels="56–70" after=19-earthen-peak-1}
- **Attributes:** Strength **34**, Vigor **25**, Endurance **16**, Vitality **14**.
- **Gear check:** every Large Titanite Shard now goes into the axe. Two gloves, the axe and light armour, under 41 weight.
::::

::::bracket{#fist-fighter-b-71-87 stage=mid levels="71–87" after=29-tseldora-2}
- **Attributes:** Strength **40**, Vigor **30**, Endurance **18**, Vitality **18**.
- **Gear check:** Golden Greataxe **+8**, then **+10** after the Shaded Ruins. [Life Ring+1](db:rings/ring-life-ring-plus-1), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring](db:rings/ring-chloranthy-ring).
::::

::::bracket{#fist-fighter-b-88-107 stage=late levels="88–107" after=39-crypt-2}
- **Attributes:** Vigor **40**, Endurance **20**, Vitality **22**, Dexterity **15**.
- **Gear check:** the Drangleic mail, gauntlets and leggings fit with the axe now, under 50 weight. Crimson Caestus +9 from the chunks in Tseldora.
::::

::::bracket{#fist-fighter-b-108-121 stage=late levels="108–121" after=49-shulva-sanctum}
- **Attributes:** Vitality **26**, Adaptability **15**.
- **Borrowed stats:** you need level **67** for it. While your points are away, the Crimson Caestus still works, because you keep your 15 Strength and 11 Dexterity. At level 121, change back to exactly this: Vigor **40**, Endurance **20**, Vitality **26**, Attunement 5, Strength **40**, Dexterity **15**, Adaptability **15**, Intelligence 8, Faith 5. For each level you're below that, take one point off Adaptability first, then off Vitality.
- **Gear check:** [Third Dragon Ring](db:rings/ring-third-dragon-ring), both weapons at +10.
::::

::::bracket{#fist-fighter-b-122-145 stage=late levels="122–145" after=59-eleum-souls}
- **Attributes:** Vigor **50**, Strength **50**, Adaptability **19**.
- **Gear check:** [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2) from the first DLC, [Life Ring+3](db:rings/ring-life-ring-plus-3) from the second.
::::

::::bracket{#fist-fighter-b-146-157 stage=late levels="146–157" after=66-throne}
- **Attributes:** Dexterity **20**, Vitality **29**, Adaptability **23** for quicker drinking.
- **Gear check:** the same weapons and rings. The full Drangleic set fits under 57 weight.
::::

::::bracket{#fist-fighter-b-158-172 stage=late levels="158–172" after=74-r2-woods}
- **Attributes:** Endurance **28**, Vitality **36**.
- **Gear check:** the heaviest armour that keeps you under 62 weight.
::::

::::bracket{#fist-fighter-b-173-205 stage=late levels="173–205" after=83-r2-throne}
- **Attributes:** Dexterity **30**, Endurance **35**, Adaptability **32**, Vitality **40**, Vigor **53**. All small gains, in any order.
- **Gear check:** [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2) when the castle gives it to you.
::::

::::loot{#fist-fighter-loot-1 from=00-setup to=03-forest-1}
- **Look for:** Titanite Shards. Keep them all for the gloves.
- **Equip if found:** [Ring of Binding](step:01-betwixt-ring), the **Faraam** armour in the [ballista cellar](step:03-forest-1-ballista).
- **Swap when:** you have the Faraam set. It's far heavier than your clothes, and you can carry it as soon as the gloves replace the Battle Axe. Until then, leave the helm off.
::::

::::loot{#fist-fighter-loot-2 from=04-mansion to=09-pursuer}
- **Look for:** two Large Titanite Shards in the Forest, for the gloves.
- **Equip if found:** [Crimson Caestus](step:04-mansion-cellar), [First Dragon Ring](step:05-forest-2-dragon-ring), [Life Ring](step:06-heide-life-ring), [Ring of Giants](step:07-wharf-gavlan), [Ring of Blades](step:09-pursuer-boss).
- **Swap when:** you have the Drangleic pieces. They're a little lighter than the Faraam set, so try which shows the higher defence.
- **Keep:** all seven weapons from the chest, above all the **Golden Greataxe**.
::::

::::loot{#fist-fighter-loot-3 from=10-bastille-1 to=14-cathedral}
- **Look for:** Large Titanite Shards. The first six bring the Crimson Caestus to +6. The next ones are the axe's.
- **Equip if found:** the **Golden Greataxe** from your bag, once it is +3.
- **Swap when:** a boss resists you. From here on, choosing the right weapon for each boss is half the fight.
- **Keep:** the Craftsman's Hammer. You have no use for a second blunt weapon.
::::

::::loot{#fist-fighter-loot-4 from=15-copse-1 to=20-earthen-peak-2}
- **Look for:** six Large Titanite Shards and three Titanite Chunks, all for the axe. The Copse, Harvest Valley and the windmill's entrance have them.
- **Equip if found:** [Stone Ring](step:16-purgatory-ring). Light punches then stagger more easily. It takes the place of the Ring of Giants.
- **Swap when:** nothing. The free Mace in the Copse does the same job as your fists.
::::

::::loot{#fist-fighter-loot-5 from=21-iron-keep-1 to=25-shaded-ruins}
- **Look for:** three more chunks: two in Iron Keep, one from the small lizard in the Shaded Ruins. They bring the axe to +9.
- **Equip if found:** [Life Ring+1](step:21-iron-keep-1-life-ring), [Ring of Blades+1](step:21-iron-keep-1-pursuer), [Chloranthy Ring](step:25-shaded-ruins-rings).
- **Swap when:** you own the Chloranthy Ring. Use it in place of the Stone Ring whenever you wield the axe.
::::

::::loot{#fist-fighter-loot-6 from=26-rosabeth to=34-exiles}
- **Look for:** Titanite Chunks. One in the Doors of Pharros and five in Tseldora bring the Crimson Caestus to **+9**.
- **Equip if found:** [Second Dragon Ring](step:34-exiles-ring), from Saulden once the town is full.
- **Swap when:** your Vitality reaches 22. Then the Drangleic pieces and the axe fit together.
::::

::::loot{#fist-fighter-loot-7 from=35-castle-1 to=47-borrowed-stats}
- **Look for:** the **Titanite Slab** in the [castle](step:35-castle-1-golem). It finishes the Crimson Caestus.
- **Equip if found:** [Life Ring+2](step:37-amana-ogre-ring), [Third Dragon Ring](step:45-memories-helm).
- **Swap when:** you get the Third Dragon Ring. It replaces the Second.
::::

::::loot{#fist-fighter-loot-8 from=48-shulva-1 to=67-before-ng}
- **Look for:** nothing you must have.
- **Equip if found:** [Chloranthy Ring+2](step:48-shulva-1-ghosts), [Life Ring+3](step:53-brume-idols-life). [Caestus+5](step:52-brume-1-upper) in the Tower in Ash, which replaces your left glove.
- **Swap when:** you own that Caestus. The **Bone Fist** in Eleum Loyce has the same style of moves, but needs 30 Dexterity and is weaker than your Crimson Caestus. Keep it for the look.
::::

::::loot{#fist-fighter-loot-9 from=68-r2-start to=87-r3-king}
- **Look for:** the +2 rings the route collects anyway.
- **Equip if found:** [Ring of Blades+2](step:77-r2-castle-pursuers). A second **Crimson Caestus** lies in the mansion again. Two of them make the real pair.
- **Swap when:** you have the second one. Raise it with your spare stones and put it in your left hand.
::::

::::note{#fist-fighter-note-class for=01-betwixt-character}
Choose the class **Warrior** and the gift **Estus Flask Shard**.
::::

::::note{#fist-fighter-note-chest for=04-mansion-cellar}
Two of the seven are yours: the **Crimson Caestus** now, and the **Golden Greataxe** from the Lost Bastille on.
::::

::::note{#fist-fighter-note-last-giant for=05-forest-2-boss}
Your fists work, but it's slow: about 13 rounds on paper. Too long? Take the helm off and use the **Battle Axe**.
::::

::::note{#fist-fighter-note-dragonrider for=06-heide-boss}
Blunt hits do a fifth more, so your fists are the right weapon.
::::

::::note{#fist-fighter-note-sentry for=07-wharf-boss}
Fists or **Battle Axe**, both need about 13 or 14 rounds. For the axe, take armour off until you're under 70%.
::::

::::note{#fist-fighter-note-shards for=08-town-1-upgrade}
The **Large Titanite Shards** go into the **Crimson Caestus**. The first six bring it to +6. Nothing for the left glove above +3.
::::

::::note{#fist-fighter-note-pursuer for=09-pursuer-boss}
Fists. He takes a fifth more from blunt hits.
::::

::::note{#fist-fighter-note-plus-6 for=10-bastille-1-mcduff}
Bring the **Crimson Caestus** to **+6**. Keep the five ordinary **Titanite Shards** for the **Golden Greataxe**: it needs six soon.
::::

::::note{#fist-fighter-note-sentinels for=11-bastille-2-sentinels}
Fists at +6. All three take a third more from them, so you don't need the hammer.
::::

::::note{#fist-fighter-note-gargoyles for=12-belfry-luna-gargoyles}
Fists again: a third more damage, about three rounds each.
::::

::::note{#fist-fighter-note-sinner for=13-sinners-rise-boss}
Use the **Golden Greataxe** in both hands. At +3 it needs about a third fewer rounds than your fists.

:::plan
**One** swing after her whole chain, then roll. The axe starts slowly, so never swing during it.
:::
::::

::::note{#fist-fighter-note-dragonslayer for=14-cathedral-dragonslayer}
The **Golden Greataxe**. Your fists would need half as many rounds again.
::::

::::note{#fist-fighter-note-mace for=15-copse-1-caves}
Your fists are blunt, so they're good here. You don't need the **Mace**.
::::

::::note{#fist-fighter-note-chunk-1 for=15-copse-1-shard}
The **Titanite Chunk** and the **Large Titanite Shard** are for the **Golden Greataxe**.
::::

::::note{#fist-fighter-note-chariot for=16-purgatory-chariot}
The **Golden Greataxe**. Blunt hits do less here.
::::

::::note{#fist-fighter-note-lords for=17-skeleton-lords-boss}
Fists for the lords, two or three rounds each. Change to the axe for the crowd each one leaves.
::::

::::note{#fist-fighter-note-chunks-2 for=18-harvest-valley-giants}
Both **Titanite Chunks** are for the axe: with the one from the Copse they make +7 and +8.
::::

::::note{#fist-fighter-note-poison-stone for=18-harvest-valley-overseer}
All **Large Titanite Shards** go into the axe now. Keep the **Poison Stone** for a weapon you never use.
::::

::::note{#fist-fighter-note-covetous for=19-earthen-peak-1-covetous}
**Never with fists.** They do almost a third less here. The axe does a tenth more.
::::

::::note{#fist-fighter-note-mytha for=20-earthen-peak-2-mytha}
The **Golden Greataxe**. She takes more from fists than most, but the axe at +3 still beats them.
::::

::::note{#fist-fighter-note-smelter for=21-iron-keep-1-smelter}
The axe at **+8**. Its armour is too thick for your fists.
::::

::::note{#fist-fighter-note-arena for=21-iron-keep-1-pursuer}
Fists get their bonus here too, but the axe at +8 now does nearly twice as much.
::::

::::note{#fist-fighter-note-chunks-3 for=21-iron-keep-1-gold-ring}
Both **Titanite Chunks** are for the axe. With one more from the next region they make **+9**.
::::

::::note{#fist-fighter-note-iron-king for=22-iron-keep-2-king}
The axe. Fists at +6 would need twice as many rounds.

:::plan
When a fist lies on the floor, one swing at the hand is enough. Then move.
:::
::::

::::note{#fist-fighter-note-boltstone for=25-shaded-ruins-house}
The **Titanite Chunk** is the last one for the axe's **+9**. Keep the **Boltstone** for a weapon you never use. The axe and the gloves stay plain.
::::

::::note{#fist-fighter-note-najka for=25-shaded-ruins-najka}
The axe at **+8**. No bonus for your fists here.
::::

::::note{#fist-fighter-note-gloves-chunk for=27-pharros-ordeal}
From here on, every **Titanite Chunk** goes into the **Crimson Caestus**. The axe needs no more.
::::

::::note{#fist-fighter-note-rat-authority for=27-pharros-boss}
:::plan
Fists for the four small rats: you hit sooner. Then the axe for the giant.
:::
::::

::::note{#fist-fighter-note-congregation for=28-tseldora-1-congregation}
The axe. Your fists hit one enemy at a time, and this is a crowd.
::::

::::note{#fist-fighter-note-gloves-plus-9 for=29-tseldora-2-crystals}
These three **Titanite Chunks** bring the **Crimson Caestus** close to **+9**. It takes six in all from +6.
::::

::::note{#fist-fighter-note-freja for=29-tseldora-2-freja}
Blunt hits get a bonus on her heads, but the axe at +10 still does far more than your fists. Use the axe.
::::

::::note{#fist-fighter-note-vanguard for=30-grave-of-saints-vanguard}
The axe, for its wide swing. Your fists hit one rat at a time.
::::

::::note{#fist-fighter-note-rotten for=33-black-gulch-rotten}
**Never with fists.** Blunt hits do little. The axe does a tenth more.
::::

::::note{#fist-fighter-note-riders for=35-castle-1-riders}
A place for your fists if you like: they do a fifth more here. The axe is still quicker.

:::plan
You have nothing to shoot the archer with. Wear the walker down to half, and the archer jumps down to you.
:::
::::

::::note{#fist-fighter-note-slab for=35-castle-1-golem}
The **Titanite Slab** finishes the **Crimson Caestus**: +10. The axe still at +9? Then the axe gets it.
::::

::::note{#fist-fighter-note-mirror for=36-castle-2-mirror}
The best place for a proud fist fight: they do a fifth more. The axe is still quicker, about 11 rounds against 17.
::::

::::note{#fist-fighter-note-demon for=37-amana-song}
The axe. Your fists would need almost twice as many rounds.
::::

::::note{#fist-fighter-note-velstadt for=39-crypt-2-velstadt}
The axe, though he takes more from blunt hits. His armour is too thick for your gloves: 12 rounds against 20.
::::

::::note{#fist-fighter-note-dragon for=42-aldias-keep-2-boss}
The axe, about 11 rounds. Fists would take twice as long.
::::

::::note{#fist-fighter-note-throne-guards for=44-throne-guards-boss}
The axe. You need both to be low at the same time, and your fists are too slow for that.
::::

::::note{#fist-fighter-note-giant-lord for=45-memories-boss}
The axe. A plain cut is right for him, and a quick win keeps your partner alive.
::::

::::note{#fist-fighter-note-darklurker for=46-dark-chasm-boss}
The axe, plain as it is. It halves the number of rounds.
::::

::::note{#fist-fighter-note-borrow for=47-borrowed-stats-first}
Your 15 Strength and 11 Dexterity stay, so the **Crimson Caestus** still works. One more point, **16 Strength**, and you can hold the axe in both hands too.
::::

::::note{#fist-fighter-note-change-back for=47-borrowed-stats-second}
At level **121**: Vigor **40**, Endurance **20**, Vitality **26**, Attunement 5, Strength **40**, Dexterity **15**, Adaptability **15**, Intelligence 8, Faith 5. For each level below that, take one point off Adaptability first, then off Vitality.
::::

::::note{#fist-fighter-note-elana for=50-shulva-2-elana}
The axe. It also clears her skeletons better than your fists.
::::

::::note{#fist-fighter-note-sinh for=50-shulva-2-sinh}
You have the two weapons it takes. Start with the axe and change to the **Crimson Caestus** when the axe is nearly worn out.
::::

::::note{#fist-fighter-note-explorers for=51-shulva-3-boss}
The axe. The heavy one takes less than half as much from your fists.
::::

::::note{#fist-fighter-note-fume for=54-brume-2-fume}
The axe: 12 rounds on paper, against 25 with fists.

:::plan
One swing at a time. Start it after the greatsword has passed, not before.
:::
::::

::::note{#fist-fighter-note-blue-demon for=55-iron-passage-demon}
The axe. This one's armour is even thicker than the first one's, so fists need twice as many rounds.
::::

::::note{#fist-fighter-note-alonne for=56-old-memory-alonne}
The axe.

:::plan
Start your swing just after you roll through his slide. One swing, then out.
:::
::::

::::note{#fist-fighter-note-aava for=57-eleum-1-aava}
The axe: four pairs of swings on paper. Blunt hits do a little less here.
::::

::::note{#fist-fighter-note-ivory-king for=60-eleum-3-king}
The axe, in both halves: its swing covers the knights, and plain damage is right for the king.
::::

::::note{#fist-fighter-note-two-beasts for=61-frigid-boss}
The axe. Fists do 7% less, and two enemies at once are their weak spot.
::::

::::note{#fist-fighter-note-ancient-dragon for=63-dragon-and-king-dragon}
The axe, about 20 pairs of swings. With fists it would be 40.
::::

::::note{#fist-fighter-note-vendrick for=63-dragon-and-king-vendrick}
The axe, one swing at a time. It starts slowly, so begin right after his chop.
::::

::::note{#fist-fighter-note-nashandra for=66-throne-nashandra}
She is weak to blunt hits, but the axe is still quicker: 10 rounds against 18. You also need it for what follows.
::::

::::note{#fist-fighter-note-aldia for=66-throne-aldia}
**Never with fists.** It's their worst fight of all: about 29 rounds, against 10 with the axe.
::::

::::note{#fist-fighter-note-fume-again for=67-before-ng-fume}
The axe again. He has more health, so allow about 14 rounds.
::::

::::note{#fist-fighter-note-r2-pursuer for=68-r2-start-pursuer}
Your fists at +10 are good enough again. He takes a fifth more from them.
::::

::::note{#fist-fighter-note-r2-gargoyles for=69-r2-wharf-gargoyles}
A good fist fight: a third more damage.
::::

::::note{#fist-fighter-note-r2-chariot for=71-r2-copse-chariot}
The axe. Blunt hits do less here.
::::

::::note{#fist-fighter-note-r2-lords for=71-r2-copse-lords}
Fists for the lords, the axe for the crowds.
::::

::::note{#fist-fighter-note-r2-covetous for=72-r2-peak-covetous}
The axe. **Never with fists.**
::::

::::note{#fist-fighter-note-r2-freja for=74-r2-woods-freja}
The axe, at the heads.
::::

::::note{#fist-fighter-note-r2-rotten for=76-r2-gutter-rotten}
The axe. **Never with fists.**
::::

::::note{#fist-fighter-note-r2-riders for=77-r2-castle-riders}
Fists do a fifth more here, if you'd like a proud fight. The axe is quicker.
::::

::::note{#fist-fighter-note-r2-velstadt for=78-r2-crypt-velstadt}
The axe. His armour is too thick for your gloves.
::::

::::note{#fist-fighter-note-r2-second-glove for=81-r2-tower-key}
Open the metal chest in the cellar too. It holds a second **Crimson Caestus** for your left hand.
::::

::::note{#fist-fighter-note-r2-aldia for=83-r2-throne-aldia}
The axe. **Never with fists.**
::::

::::note{#fist-fighter-note-r3-velstadt for=87-r3-king-velstadt}
The axe, as before.
::::

:::step{#fist-fighter-second-fist kind=prep priority=recommended est=2m after=03-forest-1-melentia before=03-forest-1-shard at="Melentia, Cardinal Tower bonfire" grants="The left glove of your pair" ifSkipped="You use the Crimson Caestus alone. She sells the glove later too"}
### Buy a Caestus from Melentia
1. Buy **Lenigrast's Key** first.
2. Then buy one **Caestus** for **1,000** souls.
3. Keep fighting with the **Battle Axe** for now. The glove is the left half of a pair, and the right half waits in Majula.

Done when: you own a **Caestus**, or you're short of souls and will buy it on your next visit.
:::

:::step{#fist-fighter-gloves kind=prep priority=required est=7m after=04-mansion-cale before=04-mansion-upgrade at="Majula, then the pigs or the river" learn="hb:02-combat#two-weapons-at-once,hb:03-stats#equipment-load" grants="Your fists"}
### Put on both gloves
1. **Crimson Caestus** in the right hand, **Caestus** in the left. Take the Battle Axe out of its slot.
2. Wear the **Faraam** set and check your load: under **70%**.
3. **Hold Y** until your stance changes. Your 15 Strength and 11 Dexterity are just enough.
4. Try **LB** and **LT**. Then leave the stance and tap **Y** with the Crimson Caestus alone. Compare the two styles on the pigs.
5. In [the next step](step:04-mansion-upgrade) your **Titanite Shards** go into the **Crimson Caestus**. Upgrades for it are cheap: about 950 souls and six shards for +3.

Don't use the **Golden Greataxe** yet. It needs 16 Strength in both hands and shards you don't have.

Done when: you fight with the **Crimson Caestus**, paired or alone.
:::

:::step{#fist-fighter-axe kind=prep priority=required est=6m after=12-belfry-luna-bident before=13-sinners-rise at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#what-to-upgrade-first" grants="The weapon for every boss your fists can't handle"}
### Wake the golden axe
The next boss has no weakness to blunt hits, and your fists would need far too long.

1. You need **16 Strength** and 10 Dexterity.
2. Take the **Golden Greataxe** to **McDuff** and raise it to **+3**. That's six Titanite Shards and about 2,100 souls. He gave you five shards in his chests, and Lenigrast sells more for 800.
3. Put it in the second right-hand slot. **Tap Y** to hold it in both hands.
4. It weighs **15**. Take off gauntlets, helm or more until you're under 70% again.
5. Practise in the yard by the workshop: **RB, RB**, roll. It hits several enemies at once.

Let McDuff do **all** the axe's upgrades. After 14,000 souls of work he gives you a Titanite Slab.

Done when: the **Golden Greataxe** is **+3** and you can roll normally with it.
:::

:::step{#fist-fighter-axe-plus-8 kind=prep priority=recommended est=5m after=20-earthen-peak-2-blade before=20-earthen-peak-2-upgrade at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#materials" grants="About a third more damage with the axe than at +3" ifSkipped="The next castle's bosses take clearly longer"}
### Raise the axe to +8
You're in the Bastille already.

1. Travel to **McDuff's Workshop**.
2. Use **six Large Titanite Shards** for **+6**. The Copse, Harvest Valley and the windmill gave you about that many. He sells the rest for 4,000 each.
3. Use **1 Titanite Chunk** for +7 and **2** for +8.
4. All together it costs about **7,300 souls** besides the stones.
5. Go on to Majula for the rest of [the shared step](step:20-earthen-peak-2-upgrade).

Done when: the **Golden Greataxe** is **+8**, or you've used every stone you have.
:::

:::step{#fist-fighter-axe-limit kind=prep priority=recommended est=8m after=25-shaded-ruins-straid before=26-rosabeth at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="The axe's last upgrade, and an early start on two achievements" ifSkipped="The axe gets its Slab from the castle instead"}
### Finish the golden axe
You're in the Bastille again. Bring about **9,000 souls**.

1. **+9** takes **3 Titanite Chunks**: two from Iron Keep, one from the lizard in the Shaded Ruins. Chloanne in Majula sells a missing one for 12,000.
2. Infuse a weapon you never use with the **Boltstone** from the same lizard, for 2,000. With the **Poison Stone** from the mines, do another. Leave the axe and the gloves plain.
3. Talk to McDuff. No gift yet? Pay for a little more work, such as raising a spare weapon to +3.
4. When he hands you the **Titanite Slab**, bring the axe to **+10**.

This does most of [two shared steps](step:65-smithing-mcduff) early. Tick them when you get there.

Done when: the **Golden Greataxe** is **+10**, or **+9** if you'd rather wait for the next Slab.
:::
