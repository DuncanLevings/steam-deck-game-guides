---
id: heavy-strength
title: "Heavy strength"
summary: "A tree-sized club in both hands: wait, one huge blow, roll away. No spells, no elements, few rules. Strong from the third area to the end, but slow, and every wasted swing costs you."
online: "About level 32, with the Heavy Great Club from the woods"
sources:
  - { title: "Efficient Strength by KingAmbrose, Fextralife (idea and end stats; no patch given)", url: "https://darksouls3.wiki.fextralife.com/Efficient_Strength_Build" }
  - { title: "Great Club, Fextralife. The plan itself is ours, calculated from game data and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Great+Club" }
stages:
  - { id: early, title: "Axe and borrowed club", from: "level 7" }
  - { id: mid, title: "The Great Club", from: "level 32" }
  - { id: late, title: "Two giants", from: "level 73" }
goals:
  - id: heavy-strength-club-ready
    kind: other
    target: "Strength 24"
    by: "13-sage-errands"
    unlocks: "The Great Club in both hands. It needs 28 in one hand, but 19 is enough in two"
    steps: [heavy-strength-great-club]
  - id: heavy-strength-club-goal
    kind: item
    target: "**Great Club**, Heavy, +3"
    by: "14-cathedral-1"
    unlocks: "The build itself"
    steps: [heavy-strength-great-club]
  - id: heavy-strength-str-40
    kind: other
    target: "Strength 40"
    by: "42-castle-2-trade"
    unlocks: "Most of the damage your stats can give, and the Dragonslayer Greataxe"
  - id: heavy-strength-plus-10
    kind: item
    target: "**Great Club**, Heavy, +10"
    by: "42-castle-2-boss"
    unlocks: "Its last upgrade, with Siegward's slab"
  - id: heavy-strength-greataxe-goal
    kind: item
    target: "[Dragonslayer Greataxe](db:boss-weapons/boss-dragonslayer-greataxe) +5"
    by: "51-ariandel-1"
    unlocks: "The biggest single blow in this plan, with lightning in it"
    steps: [heavy-strength-greataxe]
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Battle Axe** with the Fire Gem, +1. Then the **Large Club** in both hands", via: "step:08-settlement-3-roof", fallback: "The axe alone" }
      - { stage: mid, item: "**Great Club**, Heavy, +3 to +10", via: "step:heavy-strength-great-club", fallback: "The Large Club, Heavy, with the same upgrades" }
      - { stage: late, item: "**Great Club**, Heavy, +10", via: "step:47-peak-2-shop", fallback: "The same club at +9" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "The **Club** from the High Wall, left plain, for enemies that fire doesn't hurt", via: "step:03-high-wall-1-claymore", fallback: "Large Club" }
      - { stage: mid, item: "**Greatsword**, Heavy, in your bag. It reaches further", via: "step:18-farron-1-flame1", fallback: "None. The Great Club can do everything" }
      - { stage: late, item: "[Dragonslayer Greataxe](db:boss-weapons/boss-dragonslayer-greataxe) +5", via: "step:42-castle-2-trade", fallback: "Greatsword, Heavy, +10" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "**Throwing Knives** and Firebombs from Greirat", via: "step:04-high-wall-2-greirat", fallback: "Walk close and back off again" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **northern** armour you start in, 22 weight", via: "You wear it", fallback: "Anything under 70% load" }
      - { stage: mid, item: "Northern armour. With the Greatsword in hand, leave off its helmet, and until level 57 the trousers too", via: "You start with it", fallback: "**Nameless Knight Set**, 21.5 weight" }
      - { stage: late, item: "**Dragonslayer** armour, 31.6 weight, from about level 120", via: "step:47-peak-2-hoard", fallback: "Northern armour" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), and the [Blue Tearstone Ring](db:rings/ring-blue-tearstone-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring), then the [Ring of Favor](db:rings/ring-ring-of-favor)", via: "step:14-cathedral-1-balcony", fallback: "[Lloyd's Shield Ring](db:rings/ring-lloyds-shield-ring) in any free place" }
      - { stage: late, item: "[Havel's Ring+3](db:rings/ring-havels-ring-plus-3), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Prisoner's Chain](db:rings/ring-prisoners-chain)", via: "step:59-ringed-2-havel", fallback: "The plain version of each ring, and [Life Ring](db:rings/ring-life-ring) for Havel's" }
---

::::play{#heavy-strength-play}
- **The idea:** one blow at a time, but each one counts. You watch, step in after a miss, land a single swing with both hands and roll out. Many enemies fall over before they can answer.
- **Start:** choose the class **Warrior** and the burial gift **Fire Gem**. At the [smith](step:02-firelink-smith), put the gem on your **Battle Axe**.
- **Both hands:** **tap Y** before every fight. It counts your Strength one and a half times. That is why a club for 28 Strength works with 19.
- **Skill:** hold the club in both hands and press **LT** for a war cry. It raises your attack for a while and changes your strong attacks. Use it before you enter a boss room. It costs focus, so keep **one** Ashen flask.
- **Load:** the weapons are heavy, so check the **70%** after every change. Carry **one** big weapon in your hands and leave the other in your bag until level 107. A bag weighs nothing.
- **Honest warning:** nobody has played this plan. Quick bosses with short pauses are its weak side, and small fast enemies slip under slow swings. It also can't cast any of the spells you collect.
::::

::::play{#heavy-strength-play-early stage=early}
- **Hotbar:** Battle Axe in the right hand, your shield in the left. From Part 8 the **Large Club** alone, in both hands. Put the axe and the shield in the bag then, because all three together take you over **70%**. Estus, Firebombs and Throwing Knives below.
- **In a fight:** the axe is quick, so swing twice, then stop. With the Large Club, swing **once**. Learn that rhythm now, because it lasts the whole game.
- **Positioning and defence:** while you use the axe, block small enemies with the shield. Against anything big, hold the weapon in both hands and roll.
- **Bosses:** :spoiler[Iudex Gundyr] takes the axe well. :spoiler[Vordt] shrugs off blades, so use the **Club** in both hands and a Gold Pine Resin. On :spoiler[the Greatwood] the burning axe is ideal.
- **No fire here:** the demon in the settlement hardly feels it. Take the plain Club, and let your companion do the work. The Large Club lies in the same courtyard.
- **Watch out for:** spending shards. The axe gets **2** and nothing else does. All others wait for the Great Club.
::::

::::play{#heavy-strength-play-mid stage=mid}
- **Hotbar:** Great Club in the first right slot. Nothing else of weight.
- **In a fight:** let the enemy finish. Step in, **one** blow, roll out. **RB** is the safe choice. Keep **RT** for enemies that are stunned, stuck or slow to turn.
- **Trading blows:** while your club swings, you are harder to interrupt. That lets you hit through a **small** hit. Never try it against a boss combo.
- **Positioning and defence:** stand at the end of your reach. Keep stamina for a roll after **every** swing. Fight with open space around you, because walls stop a wide swing.
- **Groups:** walk back to a doorway. One sweep can catch two or three there.
- **Bosses:** crushing weapons suit :spoiler[High Lord Wolnir] best of all: aim at the bracelets. :spoiler[The Deacons and the Crystal Sage] fall to a few hits once you reach them.
- **The hard ones:** :spoiler[Pontiff Sulyvahn and the Dancer] leave short gaps. Hit only after the long overhead swing or from behind, and call the helper where the step names one.
- **Greatsword or club?** They hit about equally hard. The Greatsword reaches further but weighs 8 more. The club is better on :spoiler[Wolnir, Vordt and the Dragonslayer Armour].
- **Watch out for:** a second swing. If the first one didn't stagger the enemy, the second gets you hit.
::::

::::play{#heavy-strength-play-late stage=late}
- **Hotbar:** Great Club in the first slot. Until level 107, change to the greataxe in the menu. After that both fit into your slots.
- **In a fight:** the same as before. You now have the health for one mistake, but still not for two.
- **Greataxe:** about a fifth of its attack is lightning. Take it to :spoiler[the Twin Princes, the first half of the Nameless King, Halflight and Friede]. Its skill smashes lightning into the ground, but it is slow. Use it only on a stunned enemy.
- **Club instead:** lightning is nearly wasted on :spoiler[the Dragonslayer Armour and the second half of the Nameless King].
- **Fire resin on the club:** buy **Charcoal Pine Resin** for :spoiler[the great wolf of the Gravetender]. A plain or Heavy club takes resins, the greataxe doesn't.
- **Bosses where you are held back:** :spoiler[Darkeater Midir's] body halves your damage and :spoiler[Gael] takes off a third. Hit :spoiler[Midir] only on the head, where blows do about double. No other weapon would do clearly better, so bring patience, not a new plan.
- **:spoiler[Sister Friede]:** the last part is this build's worst fight. One swing after a long combo, then distance. Press hard in the second part instead, when the giant stands still.
- **Two at once:** against :spoiler[the two demons], stay with one and use one blow each time it pauses.
- **Later playthroughs:** early bosses have about three times the health in the second one, but your club is finished. [Vordt's Great Hammer](db:boss-weapons/boss-vordts-great-hammer) and Ledo's Great Hammer (60 Strength) are changes of style, not of strength.
- **Watch out for:** more load than you think. The second weapon in a slot counts even when you never use it.
::::

::::bracket{#heavy-strength-b-7-20 stage=early levels="7–20"}
- **Attributes:** Vigor **22**, Endurance **15**, Strength **18**. Take Vigor first, then Strength.
- **Gear check:** Battle Axe with fire at **+1**. All other shards in your bag. Everything you wear and hold under **35** weight.
::::

::::bracket{#heavy-strength-b-21-32 stage=early levels="21–32"}
- **Attributes:** Strength **24**, Vigor **24**, Endurance **17**, Vitality **13**.
- **Gear check:** Large Club in both hands from Part 8, with the demon's Fire Gem. Then the **Great Club** at +3. With it and your rings, armour may weigh **22**.
::::

::::bracket{#heavy-strength-b-33-43 stage=mid levels="33–43"}
- **Attributes:** Vigor **27**, Strength **28**, Endurance **19**, Vitality **14**, Dexterity **10** for the Greatsword.
- **Gear check:** Great Club **+4** before the first Lord and **+6** at the lake. Armour up to **23** with the club, only **15** with the Greatsword.
::::

::::bracket{#heavy-strength-b-44-57 stage=mid levels="44–57"}
- **Attributes:** Strength **34**, Vigor **29**, Endurance **21**, Vitality **18**.
- **Gear check:** Great Club **+7**, Greatsword **+6**. Armour up to **25** with the club. With the Greatsword a little over **17**, so only the helmet stays off.
::::

::::bracket{#heavy-strength-b-58-72 stage=mid levels="58–72"}
- **Attributes:** Strength **40**, Vigor **32**, Endurance **24**, Vitality **21**.
- **Gear check:** [Ring of Favor](db:rings/ring-ring-of-favor) and [Prisoner's Chain](db:rings/ring-prisoners-chain) on. Great Club **+8**, then +10 in the castle. Armour up to **24** even with a weapon of 20.
::::

::::bracket{#heavy-strength-b-73-87 stage=late levels="73–87"}
- **Attributes:** Vigor **36**, Endurance **28**, Strength **43**, Vitality **25**. Your damage is nearly done, so health comes first.
- **Gear check:** Great Club **+10** and greataxe **+5**, one in your hands and one in the bag. Armour up to **27**.
::::

::::bracket{#heavy-strength-b-88-107 stage=late levels="88–107"}
- **Attributes:** Vigor **40**, Strength **50**, Endurance **33**, Vitality **29**.
- **Gear check:** [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), then [Havel's Ring+3](db:rings/ring-havels-ring-plus-3). With 29 Vitality and all four rings, both weapons fit with **30** weight of armour.
::::

::::bracket{#heavy-strength-b-108-122 stage=late levels="108–122"}
- **Attributes:** Vigor **43**, Endurance **37**, Strength **55**, Vitality **32**.
- **Gear check:** the full Dragonslayer armour fits beside both weapons now. Armour up to **32**.
::::

::::bracket{#heavy-strength-b-123-137 stage=late levels="123–137"}
- **Attributes:** Vigor **46**, Endurance **40**, Strength **60**, Vitality **36**.
- **Gear check:** the same four rings. Armour up to **36**.
::::

::::bracket{#heavy-strength-b-138-152 stage=late levels="138–152"}
- **Attributes:** Vigor **50**, Strength **66**, Vitality **41**. In both hands, 66 counts as 99, so more Strength does nothing.
- **Gear check:** the same weapons. Armour up to **40**, which fits nearly any set.
::::

::::loot{#heavy-strength-loot-1 from=00-setup to=07-settlement-2}
- **Look for:** **Titanite Shards**. Use two for the axe and keep the rest.
- **Equip if found:** the plain **Club** in your second slot for the first gate boss.
- **Swap when:** nothing yet. The Claymore is a good sword, but it would cost you the club's shards.
- **Keep:** the **Heavy Gem** from the lizard [outside the settlement's tunnel](step:07-settlement-2-tunnel). It is for the Great Club.
::::

::::loot{#heavy-strength-loot-2 from=08-settlement-3 to=13-sage}
- **Look for:** the demon's **Fire Gem**. Your burial gift was the first, so this one is spare.
- **Equip if found:** the **Large Club** from [the same courtyard](step:08-settlement-3-roof), then the [Chloranthy Ring](db:rings/ring-chloranthy-ring).
- **Swap when:** you own the [Great Club](step:12-woods-guards) and Andre has the coal.
- **Keep:** the tree's sword is for the collection only.
::::

::::loot{#heavy-strength-loot-3 from=14-cathedral-1 to=21-before-catacombs}
- **Look for:** Large Titanite Shards for the Great Club, then the **Greatsword** [in the swamp](step:18-farron-1-flame1).
- **Equip if found:** [Lloyd's Sword Ring](db:rings/ring-lloyds-sword-ring) and [Life Ring](db:rings/ring-life-ring).
- **Swap when:** your load allows it: the Greatsword wants lighter armour. Put your second Heavy Gem on it, from Hawkwood or the lizard [near the dead dragon](step:19-farron-2-dragon).
- **Keep:** Twinkling Titanite and scales. Your clubs don't take them, but the greataxe needs 15 scales.
::::

::::loot{#heavy-strength-loot-4 from=22-catacombs to=33-yhorm}
- **Look for:** Large Titanite Shards and the first chunks.
- **Equip if found:** nothing beats what you wear.
- **Swap when:** nothing. The **Fume Ultra Greatsword** needs 34 Strength in both hands and 25.5 weight, and it isn't stronger. The [Great Machete](db:boss-weapons/boss-yhorms-great-machete) is a good weapon, but it would eat the greataxe's scales.
- **Keep:** Siegward's **Titanite Slab** for the Great Club.
::::

::::loot{#heavy-strength-loot-5 from=34-anor-londo-1 to=50-spells-1}
- **Look for:** Titanite Chunks for the club and scales for the greataxe.
- **Equip if found:** [Ring of Favor](step:34-anor-londo-1-beasts), then the [Prisoner's Chain](step:40-untended-trade) in place of Lloyd's Sword Ring.
- **Swap when:** you hold the [Dragonslayer Greataxe](step:42-castle-2-trade). It takes the Greatsword's place as your second weapon.
- **Knight's Ring:** 5 Strength is worth little to you after 40. Leave it off.
- **Keep:** the [dark knight's great hammer](step:48-dragon-duel-knight), for the collection. It weighs 24, asks for 30 Faith on top of 50 Strength, and is no stronger than your club.
::::

::::loot{#heavy-strength-loot-6 from=51-ariandel-1 to=69-before-ng}
- **Look for:** the +3 rings of the last expansion.
- **Equip if found:** [Ring of Favor+3](step:56-dreg-2-favor), [Havel's Ring+3](step:59-ringed-2-havel) in place of the Life Ring, and [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** a boss kills you with weapon hits. Then the [Ring of Steel Protection+3](db:rings/ring-ring-of-steel-protection-plus-3) can take the Prisoner's Chain's place. Check your load after that.
::::

::::loot{#heavy-strength-loot-7 from=70-r2-start to=90-r2-kiln}
- **Look for:** nothing you must have. You carry the best rings already.
- **Equip if found:** [Vordt's Great Hammer](step:72-r2-settlement-trade), if you want a new toy. It takes scales.
- **Swap when:** only for fun. The plain [Havel's Ring](db:rings/ring-havels-ring) of this playthrough is weaker than yours.
::::

::::loot{#heavy-strength-loot-8 from=91-r3-start to=100-r3-kiln}
- **Look for:** nothing new for this build.
- **Equip if found:** [Life Ring+3](step:96-r3-castle-life), when your load leaves Havel's place free.
- **Swap when:** nothing. The rings of this playthrough are for the collection.
::::

:::step{#heavy-strength-great-club kind=prep priority=required est=5m after=13-sage-errands before=14-cathedral-1 at="Andre, Firelink Shrine" learn="hb:06-infusions#which-infusion-suits-which-stats,hb:03-stats#equipment-load" grants="Your weapon for the rest of the game"}
### Turn the Great Club into your weapon
**Andre** has the Farron Coal now, so he can make Heavy weapons.

1. Raise **Strength** to **24** if it isn't there yet.
2. Reinforce the **Great Club** with every Titanite Shard you kept. It takes 2, 4 and 6, so twelve make **+3**.
3. Infuse it with the **Heavy Gem** from the settlement's lizard. No gem? Hawkwood gives one, today or after the swamp. The club is good without it.
4. Equip it alone, take the Battle Axe and the Large Club off, and check your load: under **70%**.
5. **Tap Y** to hold it in both hands. No red number should be left.
6. Press **LT** once for its war cry, then **RB** and **RT** in an empty corner, away from people.

In both hands its attack is more than half again that of the burning axe.

Done when: you hold the **Great Club** in both hands without a red number.
:::

:::step{#heavy-strength-greataxe kind=prep priority=recommended est=5m after=43-archives-1-lever2 before=44-archives-2 at="Andre, Firelink Shrine" learn="hb:05-upgrades#slabs" grants="A second giant weapon with lightning in it" ifSkipped="You fight on with the Great Club alone, which is enough for every boss"}
### Finish the Dragonslayer Greataxe
Siegward's slab belongs to the Great Club. The one from the Archives is for the axe.

1. Travel to the shrine. Check that you have **40 Strength** of your own. In both hands 27 is enough.
2. Bring the [Dragonslayer Greataxe](db:boss-weapons/boss-dragonslayer-greataxe) to **+4** with **15 Titanite Scales**: 1, 2, 4 and 8.
3. Use the **Titanite Slab** for **+5**.
4. Scales short? Stop where you are. More lie on the Archives' roof and on the mountain after that.
5. Leave the axe in your bag and take it out for the bosses that lightning suits.

Done when: the greataxe is **+5**, or you've used all the scales you have.
:::
