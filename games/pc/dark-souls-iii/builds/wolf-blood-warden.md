---
id: wolf-blood-warden
title: "Wolf-blood warden"
summary: "A huge sword in one hand, a dagger in the other. You fight low and fast like a wolf, parry with the dagger and answer with one deadly stab. The most unusual melee style here, and the one with the most to learn."
online: "About level 40, when you trade a Lord's soul for the sword. Full strength from about level 72"
sources:
  - { title: "Artorias of the Abyss, Fextralife (idea; written for fights between players at level 152)", url: "https://darksouls3.wiki.fextralife.com/Artorias+of+the+Abyss" }
  - { title: "Kishin Ashura, Fextralife (the same sword against the game's enemies, level 195)", url: "https://darksouls3.wiki.fextralife.com/Kishin+Ashura" }
  - { title: "Farron Greatsword in PvE, Steam discussion, December 2017 (mixed opinions). The plan itself is ours, calculated from game data and not play-tested", url: "https://steamcommunity.com/app/374320/discussions/0/1499000547487266475" }
  - { title: "Farron Greatsword, Fextralife (no two-handed bonus, reach, parry delay)", url: "https://darksouls3.wiki.fextralife.com/Farron+Greatsword" }
stages:
  - { id: early, title: "Two hired blades", from: "level 8" }
  - { id: mid, title: "Sword and dagger", from: "level 40" }
  - { id: late, title: "The full pack", from: "level 73" }
goals:
  - id: wolf-blood-warden-str-18
    kind: other
    target: "Strength 18"
    by: "21-before-catacombs-trade"
    unlocks: "The Farron Greatsword. It needs 18 Strength and 20 Dexterity"
    steps: [wolf-blood-warden-sword]
  - id: wolf-blood-warden-scales
    kind: currency
    target: "15 **Titanite Scales** for the sword"
    by: "42-castle-2"
    unlocks: "The sword at +4, ready for its slab"
    steps: [wolf-blood-warden-finish]
  - id: wolf-blood-warden-dex-40
    kind: other
    target: "Dexterity 40"
    by: "41-castle-1"
    unlocks: "Most of the damage your stats can give"
  - id: wolf-blood-warden-sword-goal
    kind: item
    target: "[Farron Greatsword](db:boss-weapons/boss-farron-greatsword) +5"
    by: "42-castle-2-boss"
    unlocks: "The sword's last upgrade"
    steps: [wolf-blood-warden-finish]
  - id: wolf-blood-warden-second-sword
    kind: item
    target: "[Wolf Knight's Greatsword](db:boss-weapons/boss-wolf-knights-greatsword)"
    by: "76-r2-tongues"
    unlocks: "The other wolf's sword, with a leaping stance"
    steps: [wolf-blood-warden-stance]
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Sellsword Twinblades** with the Fire Gem, +1 to +4", via: "You start with them. The gem is your burial gift", fallback: "The same blades without the gem" }
      - { stage: mid, item: "[Farron Greatsword](db:boss-weapons/boss-farron-greatsword), +2 to +5", via: "step:wolf-blood-warden-sword", fallback: "The twinblades, until your stats fit" }
      - { stage: late, item: "[Farron Greatsword](db:boss-weapons/boss-farron-greatsword) +5", via: "step:wolf-blood-warden-finish", fallback: "The same sword at +4" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "The **Club** from the High Wall, plain, for enemies that fire doesn't hurt", via: "step:03-high-wall-1-claymore", fallback: "None" }
      - { stage: mid, item: "**Sellsword Twinblades**, Sharp, in the bag. They take resins, the big sword doesn't", via: "step:wolf-blood-warden-sword", fallback: "The burning twinblades" }
      - { stage: late, item: "Sharp twinblades. From the second playthrough the [Wolf Knight's Greatsword](db:boss-weapons/boss-wolf-knights-greatsword)", via: "step:75-r2-farron-trade", fallback: "**Old Wolf Curved Sword**, from Dexterity 25" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Your **Wooden Shield**, only for arrows", via: "You start with it", fallback: "Nothing" }
      - { stage: mid, item: "Nothing. The dagger comes with the sword", via: "Take the shield off", fallback: "A small shield, if you can't get used to the dagger" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Sellsword** clothes you start in, 18.7 weight", via: "You wear them", fallback: "Anything under 70% load" }
      - { stage: mid, item: "**Undead Legion** armour, 18.6 weight, from the Handmaid after the Lord's fight", via: "step:21-before-catacombs-trade", fallback: "The Sellsword clothes" }
      - { stage: late, item: "**Wolf Knight** armour, 21.4 weight, from the Handmaid in the dark shrine", via: "step:40-untended-shrine", fallback: "Undead Legion armour" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), then the [Life Ring](db:rings/ring-life-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring), then the [Ring of Favor](db:rings/ring-ring-of-favor)", via: "step:34-anor-londo-1-beasts", fallback: "[Pontiff's Right Eye](db:rings/ring-pontiffs-right-eye) for long strings" }
      - { stage: late, item: "[Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Prisoner's Chain](db:rings/ring-prisoners-chain), [Hornet Ring](db:rings/ring-hornet-ring)", via: "step:40-untended-outside", fallback: "[Life Ring](db:rings/ring-life-ring) for the Hornet Ring at bosses you can't parry" }
---

::::play{#wolf-blood-warden-play}
- **The idea:** you copy the swordsmen who guard the wolf's grave. Low, wide sweeps, always moving, and a dagger that knocks weapons aside.
- **Two halves:** until level 40 you fight with the **Sellsword Twinblades** you start with. Then a boss gives you the real sword. Expect the change to feel slower for a few hours.
- **Start:** choose the class **Mercenary** and the burial gift **Fire Gem**. [At the smith](step:02-firelink-smith), put the gem on the twinblades.
- **No shield:** in the style's own stance you can't block. Rolls and parries are your whole defence.
- **Parry:** the dagger's **LT** throws a human-sized enemy's weapon aside. Then step in front and press **RB**. Nothing in your hands does more damage.
- **The parry is a bonus.** You can win every fight by rolling. Learn it on slow knights, one at a time.
- **Load:** stay under **70%**. Your Vitality is low, so keep only **one** weapon in your slots until level 72.
- **Honest warning:** this plan is calculated, not played, and players disagree about the sword. Against giants and dragons you can't parry, and then it is just a decent big sword. It takes no resin and no infusion.
::::

::::play{#wolf-blood-warden-play-early stage=early}
- **Hotbar:** Sellsword Twinblades in the right slot, Wooden Shield in the left. Estus, Firebombs and Throwing Knives below.
- **In a fight:** **tap Y** to draw both blades. **LB** cuts with both. Two or three cuts, then roll away. Never empty the green bar.
- **Practise the later style:** move sideways around the enemy and strike from the flank. That is how you'll fight with the big sword too.
- **Positioning and defence:** you are close all the time, so fight **one** enemy at once. Use the shield only against archers.
- **Bosses:** the burning blades suit :spoiler[the Greatwood] and :spoiler[Vordt's] back legs. Both bosses are big and slow to turn.
- **No fire here:** the demon in the settlement hardly feels it. Use the plain Club in both hands and let your companion do the work.
- **The turning point:** :spoiler[the Abyss Watchers] are the men you want to copy. Watch their dagger and their low sweep. A small shield can parry them.
- **Watch out for:** greed. Fast blades tempt you to stay for one cut more.
::::

::::play{#wolf-blood-warden-play-mid stage=mid}
- **Hotbar:** Farron Greatsword right, nothing left. **Tap Y** and you hold the dagger as well.
- **In a fight:** come in from the side with a low **RB** sweep, one more, then roll **past** the enemy and turn. Try **LB** in a safe place: it reaches further than **RB**. Too close, and only the weak dagger hits.
- **No bonus for two hands:** drawing the dagger changes your moves, not your power. Your Strength isn't raised, as it is with other weapons in both hands.
- **Groups:** this is where the sword shines. Sweep through the whole group, roll out on the far side, turn, sweep again.
- **Parry drill:** the dagger needs a moment before it catches a blow. Press **LT** as the weapon starts to come **down**, not when the arm goes up and not as the blow lands. A miss means you take the hit, so practise with full health.
- **Who can be parried:** :spoiler[silver knights, Black Knights, Pontiff Sulyvahn's first lunge and Champion Gundyr's halberd].
- **Who can't:** beasts, giants, demons and anything much taller than you.
- **Positioning and defence:** keep room around you. The sweep is wide and stops at walls.
- **Bosses:** :spoiler[High Lord Wolnir's] bracelets resist blades, so take more swings. At :spoiler[Pontiff Sulyvahn], one parry at the start is worth a flask of damage. With :spoiler[the Dancer], stay behind her and never strike twice in her spin.
- **Watch out for:** resin. The sword refuses it. If a boss has a clear weak element, take out the Sharp twinblades.
::::

::::play{#wolf-blood-warden-play-late stage=late}
- **Hotbar:** Farron Greatsword in the first slot, twinblades or the second wolf sword in the next.
- **In a fight:** sweep, roll through, sweep. Against single knights, wait for the parry. The [Hornet Ring](db:rings/ring-hornet-ring) makes that stab much stronger.
- **Best fight of all:** :spoiler[Champion Gundyr], in every playthrough. A few clean parries win his first half.
- **Resin on the twinblades:** lightning for :spoiler[Oceiros, the King of the Storm and Father Ariandel], fire for :spoiler[the great wolf of the Gravetender].
- **Bosses:** many can't be parried: :spoiler[the two demons, the King of the Storm, Midir and Ariandel]. Change the Hornet Ring for the Life Ring and fight like a normal swordsman. In all the later duels, trust the roll. :spoiler[Halflight] can parry **you**, so hit him only after his strings.
- **Held back:** :spoiler[the Dragonslayer Armour] and :spoiler[Gael] take off about a third, :spoiler[Darkeater Midir] half. Hit :spoiler[Midir] only on the head, where blows do about double. The twinblades would do worse on all three.
- **:spoiler[Sister Friede]:** your sweeps still find her when she turns invisible, but only close to where she lands. Go there at once.
- **Later playthroughs:** early bosses have about three times the health, and your sword is already finished. The [Wolf Knight's Greatsword](db:boss-weapons/boss-wolf-knights-greatsword) adds a stance: hold **LT**, then **RB** for a low spin or **RT** for a leaping blow.
- **Which sword?** The first one hits a little harder and can parry. The second one is better when nothing can be parried and you have room to leap.
- **Watch out for:** the leap. It carries you far, so never use it near an edge.
::::

::::bracket{#wolf-blood-warden-b-8-20 stage=early levels="8–20" after=04-high-wall-2}
- **Attributes:** Vigor **17**, Dexterity **20**, Endurance **13**.
- **Gear check:** burning twinblades at **+1**, soon **+2**. The Sellsword clothes fit easily.
::::

::::bracket{#wolf-blood-warden-b-21-32 stage=early levels="21–32" after=13-sage}
- **Attributes:** Dexterity **26**, Vigor **20**, Endurance **15**, Strength **11**.
- **Gear check:** twinblades **+3**. [Chloranthy Ring](db:rings/ring-chloranthy-ring) on. Put every **Titanite Scale** aside.
::::

::::bracket{#wolf-blood-warden-b-33-43 stage=mid levels="33–43" after=24-irithyll-gate}
- **Attributes:** Strength **18** by level 40, then Vigor **23** and Endurance **16**.
- **Gear check:** the [Farron Greatsword](db:boss-weapons/boss-farron-greatsword) at **+2**. Armour up to **19** with the sword alone.
::::

::::bracket{#wolf-blood-warden-b-44-57 stage=mid levels="44–57" after=33-yhorm}
- **Attributes:** Dexterity **34**, Vigor **26**, Endurance **18**, Vitality **11**.
- **Gear check:** the sword at **+3**. Armour up to **20**, with the twinblades in the bag.
::::

::::bracket{#wolf-blood-warden-b-58-72 stage=mid levels="58–72" after=41-castle-1}
- **Attributes:** Dexterity **40**, Vigor **29**, Endurance **22**, Vitality **13**.
- **Gear check:** the sword at **+4**, [Ring of Favor](db:rings/ring-ring-of-favor), [Prisoner's Chain](db:rings/ring-prisoners-chain) and [Hornet Ring](db:rings/ring-hornet-ring). Armour up to **26** with the sword alone.
::::

::::bracket{#wolf-blood-warden-b-73-87 stage=late levels="73–87" after=47-peak-2}
- **Attributes:** Vigor **33**, Endurance **26**, Strength **22**, Vitality **16**.
- **Gear check:** the sword at **+5**. Armour up to **28**, or **22** with the twinblades in a slot too.
::::

::::bracket{#wolf-blood-warden-b-88-107 stage=late levels="88–107" after=68-kiln}
- **Attributes:** Vigor **38**, Endurance **32**, Strength **30**, Vitality **17**.
- **Gear check:** [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3) and [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3). Armour up to **30**, or **24** with the twinblades.
::::

::::bracket{#wolf-blood-warden-b-108-122 stage=late levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Strength **38**, Vigor **41**, Endurance **35**, Vitality **18**.
- **Gear check:** the second wolf sword arrives here. With both big swords in your slots, armour up to **19**, so better keep one in the bag.
::::

::::bracket{#wolf-blood-warden-b-123-137 stage=late levels="123–137" after=90-r2-kiln}
- **Attributes:** Vigor **45**, Endurance **40**, Strength **40**, Vitality **22**.
- **Gear check:** with both big swords, armour up to **22**. The Wolf Knight armour fits.
::::

::::bracket{#wolf-blood-warden-b-138-152 stage=late levels="138–152" after=100-r3-kiln}
- **Attributes:** Vigor **50**, Dexterity **44**, Vitality **28**.
- **Gear check:** with both big swords, armour up to **27**.
::::

::::loot{#wolf-blood-warden-loot-1 from=00-setup to=07-settlement-2}
- **Look for:** **Titanite Shards** for the twinblades. They have no rival until level 40.
- **Equip if found:** the plain **Club** in your second slot, for the settlement's demon.
- **Swap when:** nothing.
- **Keep:** the lizard's **Sharp Gem** [in the settlement](step:06-settlement-1-bridge), and every **Titanite Scale**.
::::

::::loot{#wolf-blood-warden-loot-2 from=08-settlement-3 to=20-watchers}
- **Look for:** **Titanite Scales**. Three make your sword +2 on its first day.
- **Equip if found:** [Chloranthy Ring](step:08-settlement-3-chloranthy), [Lloyd's Sword Ring](step:14-cathedral-1-balcony) and the [Life Ring](step:18-farron-1-shop).
- **Swap when:** nothing yet.
- **Keep:** the [soul you win from the Lord](step:20-watchers-boss). Don't crush it.
::::

::::loot{#wolf-blood-warden-loot-3 from=21-before-catacombs to=33-yhorm}
- **Look for:** more scales. The sword needs 4 for +3 and 8 for +4. Large Titanite Shards and chunks go to the **twinblades**, because the sword doesn't use them.
- **Equip if found:** the [Farron Greatsword](step:21-before-catacombs-trade), and the **Undead Legion** armour from the Handmaid. The chest piece costs 10,000 souls, so buy it only when a level matters less.
- **Swap when:** you have 18 Strength.
- **Keep:** Siegward's **Titanite Slab** for the sword.
::::

::::loot{#wolf-blood-warden-loot-4 from=34-anor-londo-1 to=50-spells-1}
- **Look for:** the last scales before the castle's great armour.
- **Equip if found:** [Ring of Favor](step:34-anor-londo-1-beasts), then the [Hornet Ring](step:40-untended-outside) and the [Prisoner's Chain](step:40-untended-trade).
- **Swap when:** you visit [the dark shrine](step:40-untended-shrine). Its Handmaid sells the **Wolf Knight** armour. The chest piece costs 16,000 souls.
- **Hunter's Ring:** 5 Dexterity is worth little to you after 40. Leave it off.
::::

::::loot{#wolf-blood-warden-loot-5 from=51-ariandel-1 to=69-before-ng}
- **Look for:** 15 more scales for a second sword, and wolf's blood swordgrass on [the ghrus' field](step:66-farm-ghrus-grass).
- **Equip if found:** [Ring of Favor+3](step:56-dreg-2-favor) and [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Wolf Ring+3:** it [steadies you in the middle of a swing](step:59-ringed-2-alva). Try it in the Hornet Ring's place at bosses you can't parry.
- **Swap when:** you want something new: the [Old Wolf Curved Sword](step:66-farm-ghrus-grass-offer) needs 19 Strength and 25 Dexterity.
::::

::::loot{#wolf-blood-warden-loot-6 from=70-r2-start to=90-r2-kiln}
- **Look for:** the same Lord's soul once more.
- **Equip if found:** the [Wolf Knight's Greatsword](step:75-r2-farron-trade). It costs 10,000 souls.
- **Swap when:** you've brought it to [the same level](step:wolf-blood-warden-stance) as your first sword.
- **Wolf Knight's Greatshield:** it [comes with the plain Wolf Ring](step:89-r2-farm-ghrus-offer) and completes the look. It needs 30 Strength, but behind it you can't use the dagger.
::::

::::loot{#wolf-blood-warden-loot-7 from=91-r3-start to=100-r3-kiln}
- **Look for:** nothing new for this build.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life), for bosses you can't parry.
- **Swap when:** nothing. Both swords are finished.
::::

::::note{#wolf-blood-warden-note-both-blades for=01-cemetery-boss}
**Tap Y** to draw both twinblades before you go in. **LB** cuts with both.
::::

::::note{#wolf-blood-warden-note-gate for=05-vordt-boss}
Your blades burn, so they take no resin. Keep the Gold Pine Resin for later.
::::

::::note{#wolf-blood-warden-note-sharp-gem for=06-settlement-1-bridge}
Keep the lizard's **Sharp Gem**. It goes on the twinblades once you own your big sword.
::::

::::note{#wolf-blood-warden-note-demon for=08-settlement-3-demon}
Your burning blades do little here. Take the plain **Club** in both hands and let your partner do the work.
::::

::::note{#wolf-blood-warden-note-tree for=09-greatwood-boss}
The burning twinblades are ideal here. No resin.
::::

::::note{#wolf-blood-warden-note-shards for=10-shrine-1-andre}
All shards go into the **twinblades**. Your later sword takes scales instead, so nothing is wasted.
::::

::::note{#wolf-blood-warden-note-stray for=19-farron-2-demon}
Only half of your burning blades counts here. Take the plain **Club** in both hands, or a bow from the stairs.
::::

::::note{#wolf-blood-warden-note-watchers for=20-watchers-boss}
Win this and you can trade for your real weapon. **Don't crush the soul you get.**

:::plan
Watch the low sweep and the dagger. That is how you'll fight from now on.
:::
::::

::::note{#wolf-blood-warden-note-wolnir for=23-wolnir-boss}
Blades lose a third here. Take the big sword and expect to need more swings.
::::

::::note{#wolf-blood-warden-note-beast for=24-irithyll-gate-beast}
You can't parry this one. If you want fire, put **Charcoal Pine Resin** on the **Sharp twinblades**.
::::

::::note{#wolf-blood-warden-note-demon-king for=26-lake-2-boss}
Nothing to parry here. Use the big sword and trust the roll.
::::

::::note{#wolf-blood-warden-note-rival for=27-irithyll-1-rival}
Good practice for the dagger: his single swings can be parried.
::::

::::note{#wolf-blood-warden-note-pontiff for=29-pontiff-boss}
You need no shield for the parry. Your dagger does it.

:::plan
Parry his first lunge with **LT** as the sword comes down, then press **RB**.
:::
::::

::::note{#wolf-blood-warden-note-chunks for=30-dungeon-1-giant}
The **Titanite Chunks** go into the twinblades. Your sword doesn't use them.
::::

::::note{#wolf-blood-warden-note-gold for=31-dungeon-2-dusk}
Give the **Xanthous Ashes** to the Shrine Handmaid on your next visit. She then sells **Gold Pine Resin** for the twinblades without limit, for 1,000 souls.

The mimic's **2 Titanite Scales** are for your sword.
::::

::::note{#wolf-blood-warden-note-slab for=31-dungeon-2-siegward}
This **Titanite Slab** is for the [Farron Greatsword](db:boss-weapons/boss-farron-greatsword), once it is at +4.
::::

::::note{#wolf-blood-warden-note-machete for=33-yhorm-trade}
Give the machete no **Titanite Scales**. All of them are for your own sword.
::::

::::note{#wolf-blood-warden-note-aldrich for=36-aldrich-boss}
Your sword does normal damage here. For fire, put **Charcoal Pine Resin** on the Sharp twinblades.
::::

::::note{#wolf-blood-warden-note-dancer for=37-dancer-boss}
Use the big sword, or the Sharp twinblades with **Human Pine Resin**. She is weak to dark.

:::plan
Stay behind her, and never strike twice in her spin.
:::
::::

::::note{#wolf-blood-warden-note-garden for=39-garden-boss}
Take the **Sharp twinblades** with **Gold Pine Resin**. Lightning hurts him most, and your sword takes no resin.
::::

::::note{#wolf-blood-warden-note-champion for=40-untended-boss}
This is your best fight. Sword and dagger, no twinblades.

:::plan
Parry the halberd with **LT** as it comes down, then press **RB**. A few clean parries win his first half.
:::
::::

::::note{#wolf-blood-warden-note-armour for=42-castle-2-boss}
He takes off about a third, and the twinblades would do worse. Stay with the big sword.
::::

::::note{#wolf-blood-warden-note-princes for=45-princes-boss}
Use the big sword. The younger brother is soft to any plain blade.
::::

::::note{#wolf-blood-warden-note-storm for=47-peak-2-boss}
Twinblades with **Gold Pine Resin** for the first half, then change to the big sword.

:::plan
Don't count on the parry here. Roll late and hit once.
:::
::::

::::note{#wolf-blood-warden-note-hawkwood for=48-dragon-duel-fight}
He fights in your own style. Wear the [Life Ring](db:rings/ring-life-ring) if his strings kill you before you learn them.
::::

::::note{#wolf-blood-warden-note-cold for=51-ariandel-1-ready}
The Bundles work on the Sharp twinblades, not on your sword.
::::

::::note{#wolf-blood-warden-note-gravetender for=53-gravetender-boss}
Big sword for the man, **Sharp twinblades** with **Charcoal Pine Resin** for the second enemy.
::::

::::note{#wolf-blood-warden-note-friede for=54-friede-boss}
Big sword for her. For the giant in the second part, the twinblades with **Gold Pine Resin** do well too.

:::plan
When she turns invisible, run to where she lands and sweep there at once.
:::
::::

::::note{#wolf-blood-warden-note-demons for=57-demon-prince-boss}
Nothing to parry. Change the [Hornet Ring](db:rings/ring-hornet-ring) for the [Life Ring](db:rings/ring-life-ring). Leave Charcoal at home.
::::

::::note{#wolf-blood-warden-note-midir for=60-midir-boss}
You can't parry him, and his body halves your damage. Big sword, and the Life Ring in place of the Hornet Ring.

:::plan
Sweep only at the head.
:::
::::

::::note{#wolf-blood-warden-note-halflight for=61-halflight-boss}
This time **he** can parry **you**.

:::plan
Hit only after his strings.
:::
::::

::::note{#wolf-blood-warden-note-gael for=62-gael-boss}
He takes off about a third. The twinblades would do worse, so stay with the big sword and the roll.
::::

::::note{#wolf-blood-warden-note-swordgrass for=66-farm-ghrus-grass-offer}
The **Old Wolf Curved Sword** needs 19 Strength and 25 Dexterity, so you can use it at once.
::::

::::note{#wolf-blood-warden-note-resins for=69-before-ng-check}
Buy some **Gold Pine Resin** and **Charcoal Pine Resin** for the twinblades. The Handmaid loses her stock when the next journey starts. Keep **15 Titanite Scales** and a **Titanite Slab** for a second sword.
::::

::::note{#wolf-blood-warden-note-r2-darkwraith for=71-r2-high-wall-darkwraith}
A good target for the dagger. Put the [Hornet Ring](db:rings/ring-hornet-ring) on: the stab after a parry gets much stronger.
::::

::::note{#wolf-blood-warden-note-r2-tree for=72-r2-settlement-boss}
Take the **Sharp twinblades** with **Charcoal Pine Resin**. They don't burn by themselves any more.
::::

::::note{#wolf-blood-warden-note-r2-watchers for=75-r2-farron-boss}
You now hold their own weapon. Your dagger can parry them. **Keep the soul** for the second sword.
::::

::::note{#wolf-blood-warden-note-r2-horace for=77-r2-catacombs-horace}
He is slow and can be parried. Use the dagger.
::::

::::note{#wolf-blood-warden-note-r2-goblet for=77-r2-catacombs-boss}
Blades still lose a third here. Expect to need more swings.
::::

::::note{#wolf-blood-warden-note-r2-city for=78-r2-irithyll-boss}
Dagger ready for the first lunge, as last time.
::::

::::note{#wolf-blood-warden-note-r2-king for=81-r2-castle-king}
**Sharp twinblades** with **Gold Pine Resin**.
::::

::::note{#wolf-blood-warden-note-r2-champion for=81-r2-castle-champion}
Your best fight again. Use the [Farron Greatsword](db:boss-weapons/boss-farron-greatsword): the second sword can't parry.
::::

::::note{#wolf-blood-warden-note-r2-armour for=81-r2-castle-armour}
Big sword again. He takes off about a third, and the twinblades would do worse.
::::

::::note{#wolf-blood-warden-note-r2-storm for=82-r2-archives-storm}
Twinblades with **Gold Pine Resin** for the mount, big sword for the rider.
::::

::::note{#wolf-blood-warden-note-r2-sister for=83-r2-ariandel-boss}
Big sword for her. Twinblades with **Gold Pine Resin** for the giant in part two, if you like.
::::

::::note{#wolf-blood-warden-note-r2-dragon for=85-r2-ringed-dragon}
Nothing to parry. Life Ring in place of the Hornet Ring.
::::

::::note{#wolf-blood-warden-note-r3-tree for=92-r3-settlement-tree}
**Sharp twinblades** with **Charcoal Pine Resin**.
::::

::::note{#wolf-blood-warden-note-r3-watchers for=93-r3-cathedral-watchers}
Your dagger can parry them.
::::

::::note{#wolf-blood-warden-note-r3-city for=95-r3-irithyll-pontiff}
Parry the first strike with the dagger, then stab.
::::

::::note{#wolf-blood-warden-note-r3-king for=96-r3-castle-oceiros}
**Sharp twinblades** with **Gold Pine Resin**.
::::

::::note{#wolf-blood-warden-note-r3-champion for=96-r3-castle-champion}
Take the [Farron Greatsword](db:boss-weapons/boss-farron-greatsword) for its dagger. The parry is the quickest way.
::::

::::note{#wolf-blood-warden-note-r3-storm for=97-r3-peak-king}
Twinblades with **Gold Pine Resin** first, then a big sword for the rider.
::::

:::step{#wolf-blood-warden-sword kind=prep priority=required est=7m after=21-before-catacombs-trade before=21-before-catacombs-spells at="Andre, Firelink Shrine" learn="hb:02-combat#parries-and-backstabs,hb:09-boss-souls#first-playthrough" grants="The sword and dagger this build is about"}
### Take up the wolf's sword and dagger
1. Raise **Strength** to **18**. You have the **20 Dexterity** already.
2. Bring the [Farron Greatsword](db:boss-weapons/boss-farron-greatsword) to **+2** with **3 Titanite Scales**: 1, then 2. Fewer? Do what you can.
3. Put your **Sharp Gem** on the **Sellsword Twinblades**. They become your second weapon and take resins again.
4. Equip only the big sword. Take off the twinblades and the shield, and check your load: under **70%**.
5. **Tap Y** to draw the dagger. In the graveyard outside, try **RB**, **RT** and **LB**.
6. Let a single hollow strike at you and press **LT** as its weapon comes down. When it drops to its knees, press **RB**. Try it ten times.

Done when: you hold sword and dagger without a red number, and you have landed **one** parry.
:::

:::step{#wolf-blood-warden-finish kind=prep priority=recommended est=5m after=41-castle-1-knights-ring before=42-castle-2-altar at="Andre, Firelink Shrine" learn="hb:05-upgrades#slabs" grants="Your sword at its limit before the castle's hardest fight" ifSkipped="You meet the next boss with a weaker sword. Do it later, when you have the stones"}
### Finish the wolf's sword
1. Count your **Titanite Scales**. From +2 the sword needs **4** for +3 and **8** for +4.
2. Reinforce it as far as they go.
3. At **+4**, give it Siegward's **Titanite Slab** for **+5**.
4. A few scales short? More lie in the Archives, straight after this castle. Don't buy any yet.

Done when: the sword is **+5**, or you've used all your scales.
:::

:::step{#wolf-blood-warden-stance kind=prep priority=recommended est=8m after=75-r2-farron-trade before=76-r2-tongues at="Andre, then the graveyard outside" learn="hb:02-combat#weapon-skills-and-focus" grants="A second sword with a leaping stance" ifSkipped="You stay with sword and dagger, which are a little stronger anyway"}
### Learn the Wolf Knight's stance
1. Check your stats: [this sword](db:boss-weapons/boss-wolf-knights-greatsword) needs **24 Strength** and **18 Dexterity**.
2. Bring it to **+4** with **15 Titanite Scales** and to **+5** with a **Titanite Slab**, if you have them to spare.
3. Hold it in both hands and hold **LT**. You crouch into the stance, which costs focus when you strike.
4. From the stance, press **RB** for a low spin. Press **RT** for a leaping blow from above.
5. Try both away from any edge. Then choose the sword you like better for the next boss.

Done when: you have used both moves on an enemy.
:::
