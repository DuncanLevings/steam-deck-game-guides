---
id: greatshield-guardian
title: "Greatshield guardian"
summary: "A wall with a mace. You stand still behind a greatshield, let blows ring off it and hit back over the rim. The easiest start for a nervous player, but the lowest damage of the melee builds, and some bosses must be rolled."
online: "About level 43, with the Black Iron Greatshield from the lake"
sources:
  - { title: "Elite Fallen Knight by Rocrus, Fextralife (idea and end stats; no patch given)", url: "https://darksouls3.wiki.fextralife.com/Elite+Fallen+Knight" }
  - { title: "Freight Train, Fextralife (second opinion on Vitality and Strength). The plan itself is ours, calculated from game data and not play-tested", url: "https://darksouls3.wiki.fextralife.com/Freight+Train" }
stages:
  - { id: early, title: "The knight", from: "level 9" }
  - { id: mid, title: "The iron wall", from: "level 43" }
  - { id: late, title: "The stone wall", from: "level 85" }
goals:
  - id: greatshield-guardian-str-32
    kind: other
    target: "Strength 32"
    by: "26-lake-2"
    unlocks: "The Black Iron Greatshield on the day you win it. A shield is held in one hand, so the full number counts"
    steps: [greatshield-guardian-black-iron]
  - id: greatshield-guardian-mace-heavy
    kind: item
    target: "**Mace**, Heavy, +4"
    by: "23-wolnir-boss"
    unlocks: "Plain crushing damage for the giant in the catacombs, and resins"
    steps: [greatshield-guardian-heavy-mace]
  - id: greatshield-guardian-str-40
    kind: other
    target: "Strength 40"
    by: "37-dancer"
    unlocks: "The Greatshield of Glory, and later Havel's Greatshield"
  - id: greatshield-guardian-plus-10
    kind: item
    target: "**Mace**, Heavy, +10"
    by: "42-castle-2-boss"
    unlocks: "All the damage one hand can give you"
  - id: greatshield-guardian-havel-goal
    kind: item
    target: "**Havel's Greatshield** +5"
    by: "51-ariandel-1"
    unlocks: "The best all-round shield: it stops all weapon damage and more than four fifths of every element"
    steps: [greatshield-guardian-havel]
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Mace** with the Fire Gem, +1 to +4", via: "step:greatshield-guardian-mace", fallback: "Your **Long Sword** with the gem" }
      - { stage: mid, item: "**Mace**, Heavy, +4 to +10", via: "step:greatshield-guardian-heavy-mace", fallback: "The Mace on fire. Only the lake's enemies ignore it" }
      - { stage: late, item: "**Mace**, Heavy, +10", via: "step:47-peak-2-shop", fallback: "The same mace at +9" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Your **Long Sword**, plain, in the bag", via: "You start with it", fallback: "None" }
      - { stage: mid, item: "**Great Club**, Heavy, in the bag. For bosses you can't block", via: "step:12-woods-guards", fallback: "The Mace in both hands" }
      - { stage: late, item: "**Great Club**, Heavy, +10", via: "step:47-peak-2-shop", fallback: "The Mace in both hands" }
  - slot: Shield
    tiers:
      - { stage: early, item: "**Knight Shield**, then the **Stone Parma** (17 Strength)", via: "step:18-farron-1-estus", fallback: "The Knight Shield. It stops all weapon damage too" }
      - { stage: mid, item: "**Black Iron Greatshield** (32 Strength), then the **Greatshield of Glory** (40)", via: "step:26-lake-2-swordsman", fallback: "**Curse Ward Greatshield** (34 Strength)" }
      - { stage: late, item: "**Havel's Greatshield** (40 Strength), +5", via: "step:46-peak-1-havel", fallback: "The Greatshield of Glory, 9.5 lighter" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Knight** armour you start in, 25.8 weight", via: "You wear it", fallback: "Without the helmet, if you're over 70%" }
      - { stage: mid, item: "Knight armour without its chest piece, or with only the chest and gloves", via: "Your own set, split for weight", fallback: "**Nameless Knight** pieces, which are lighter" }
      - { stage: late, item: "From level 107 the **Dragonslayer** armour, then **Havel's**", via: "step:47-peak-2-hoard", fallback: "The Knight armour, whole" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), [Lloyd's Shield Ring](db:rings/ring-lloyds-shield-ring)", via: "step:08-settlement-3-chloranthy", fallback: "Any ring you find" }
      - { stage: mid, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Ring of Favor](db:rings/ring-ring-of-favor), [Prisoner's Chain](db:rings/ring-prisoners-chain), and one ring against the boss's element", via: "step:34-anor-londo-1-beasts", fallback: "[Speckled Stoneplate Ring](db:rings/ring-speckled-stoneplate-ring) when you don't know the element" }
      - { stage: late, item: "[Havel's Ring+3](db:rings/ring-havels-ring-plus-3), [Ring of Favor+3](db:rings/ring-ring-of-favor-plus-3), [Chloranthy Ring+3](db:rings/ring-chloranthy-ring-plus-3), [Prisoner's Chain](db:rings/ring-prisoners-chain)", via: "step:59-ringed-2-havel", fallback: "The plain version of each ring, and lighter armour without Havel's" }
---

::::play{#greatshield-guardian-play}
- **The idea:** you don't dodge the enemy, you wear it out. Hold **LB**, take the blow on the shield, hit once with **RB**, and raise the shield again.
- **Your real health bar is the green one.** A blocked weapon blow costs stamina and no health. With an empty bar the guard breaks, and then the next blow hits you in full.
- **Breathe:** stamina comes back slowly while the shield is up. Lower it after **every** enemy string, even for one second.
- **Start:** choose the class **Knight** and the burial gift **Fire Gem**. Keep the gem in your bag until you [buy a Mace](step:greatshield-guardian-mace).
- **Elements leak:** every shield here stops all weapon damage. Fire, magic, lightning and dark get partly through, so watch your health there.
- **Load:** shields are your weight. Give up armour before you go over **70%**. You still need the normal roll for some fights.
- **Never block a grab.** When something reaches with an open hand or rushes to seize you, roll to the side. The shield does nothing.
- **Honest warning:** this plan is calculated, not played. Fights take long, because one hand hits only about three quarters as hard as a big club in two. And a wall teaches habits that both expansions punish. Practise the roll on weak enemies too.
::::

::::play{#greatshield-guardian-play-early stage=early}
- **Hotbar:** Mace in the right hand, Knight Shield in the left. Estus, Firebombs and Throwing Knives below.
- **In a fight:** shield up, walk in, let the enemy strike. As its weapon bounces off or the string ends, one or two hits with **RB**. Shield up again, step back, lower it, breathe.
- **Positioning and defence:** put a wall or a doorway at your side, so nobody gets behind you. A shield only covers the front.
- **Shielded enemies:** walk close and kick, stick forward with **RB**. Then hit at once.
- **Bosses:** you can block the weapons of :spoiler[Iudex Gundyr, Vordt and the Abyss Watchers], one or two blows at a time. Don't block the ice breath of :spoiler[Vordt]: frost fills your bar through the shield. Stay behind him.
- **Don't stand and block:** :spoiler[the Greatwood] when it falls on its belly, or its grabbing arm. :spoiler[The Crystal Sage's] magic goes half through this shield, so rush and hit. The fog of :spoiler[the Deacons] curses you behind any shield.
- **Watch out for:** holding **LB** all the time. That is how a guardian dies.
::::

::::play{#greatshield-guardian-play-mid stage=mid}
- **Hotbar:** Mace right, greatshield left. Your Great Club stays in the bag.
- **In a fight:** the same dance, but now most enemies bounce off you. Walk right up to them. That robs them of their long swings.
- **Shield Bash:** with the Black Iron or the Glory shield, **LT** strikes with the shield while your guard stays up. It staggers small and middle-sized enemies. Follow with **RB**.
- **Which shield:** the **Black Iron** stops 83% of fire, 69% of magic and dark, 53% of lightning. The **Greatshield of Glory** holds out longer against heavy blows, but it stops only 65% of fire, and your stamina returns more slowly while you carry it.
- **Bosses you can wall up against:** :spoiler[the Old Demon King], with the Flame Stoneplate Ring, and the axe swings of :spoiler[the Dragonslayer Armour]. Stay in the middle of the bridge, because its shield bash pushes you.
- **Block one blow, then roll:** :spoiler[Pontiff Sulyvahn]. Both his swords are elements and his strings empty your bar. :spoiler[The Dancer] too: one swing is fine, her spin never.
- **Don't trust the shield here, move away.** The slam and the kick beat any guard. The rest is grabs, curses or damage that leaks through:
  - :spoiler[Wolnir's] black fog
  - The two-handed slam of :spoiler[Yhorm]. Use the sword by his throne
  - The rain of arrows of :spoiler[Aldrich]. Run from it
  - The grab of :spoiler[the Dancer]
  - The curse mist of :spoiler[Oceiros]
  - The kick of :spoiler[Champion Gundyr], which opens any guard
- **Watch out for:** a boss with no clear pause. Then put the shield away in your mind, roll, and hit from behind.
::::

::::play{#greatshield-guardian-play-late stage=late}
- **Hotbar:** Mace right, Havel's Greatshield left.
- **In a fight:** Havel's stops about 83% of every element, so even burning and freezing swords are blows you can take. Hit after the second or third one.
- **Stone Flesh:** **LT** on this shield hardens your body for a while. Use it before a hit you can't avoid, never to run or roll. For about 20 seconds physical blows take **40% less**, but **lightning takes 60% more**, so never use it against :spoiler[the Nameless King].
- **Dragonslayer Greatshield:** from the second playthrough. It stops 95% of lightning, so take it to :spoiler[the Nameless King].
- **Bosses you can wall up against:** :spoiler[Lorian's] sword on its own, the man in :spoiler[the Gravetender] fight, single swings of :spoiler[Halflight and Soul of Cinder].
- **Don't trust the shield here, move away.** Grabs and long lunges go past any guard. Fire, beams and blasts leak through or empty your bar:
  - The fire that :spoiler[the Nameless King's] dragon breathes over you, and his spear thrust that lifts you
  - The grabs of :spoiler[Sister Friede], in the first and the third part, and her bursting ice
  - The poison clouds and the sweeping laser of :spoiler[the two demons]
  - The bite, the beams and the fire under :spoiler[Midir]
  - The red-glowing grab and the long flying thrust of :spoiler[Gael], and the lightning on his skulls
  - The five-hit chain of :spoiler[Soul of Cinder], which breaks your guard before its blast, and his grab
- **Leave the shield at home for two of them:** against :spoiler[Midir and Gael], unequip it and take the **Great Club** in both hands. Its attack is over a third higher than the Mace's, and you're lighter for the rolls. They halve your damage or cut it by a third, so with the Mace these fights drag on.
- **Bad for blocking, good for hitting:** the big giant in the second part of :spoiler[Friede's] fight. Club, both hands, no pause.
- **Later playthroughs:** early bosses hit much harder than you remember. Block fewer blows in a row until you know the new cost.
- **A lighter wall:** at 50 Strength, about level 137, the **Moaning Shield** from [Irina's old cell](step:48-dragon-duel-knight) is open to you. It weighs 6.5 less than Havel's and is about as steady, but it lets more fire and dark through and has no blow of its own. Its **LT** only draws enemies to you.
- **Watch out for:** blocking with your back to a wall. If the guard breaks there, you have no way out.
::::

::::bracket{#greatshield-guardian-b-9-20 stage=early levels="9–20" after=04-high-wall-2}
- **Attributes:** Vigor **17**, Strength **17**, Endurance **13**.
- **Gear check:** Mace with fire at **+1**, Knight Shield, the whole Knight armour. Everything together under **38** weight.
::::

::::bracket{#greatshield-guardian-b-21-32 stage=early levels="21–32" after=13-sage}
- **Attributes:** Strength **24**, Vigor **19**, Endurance **16**.
- **Gear check:** Mace **+3**, still on fire. [Chloranthy Ring](db:rings/ring-chloranthy-ring) on. Armour up to **26**, so the Knight set just fits.
::::

::::bracket{#greatshield-guardian-b-33-43 stage=early levels="33–43" after=24-irithyll-gate}
- **Attributes:** Strength **32**, Vigor **20**, Vitality **17**. Strength first: the lake's shield waits for it.
- **Gear check:** Stone Parma from the swamp, Mace **Heavy** before the catacombs. With the parma armour up to **23**, so leave off the gloves. With the greatshield only **17**.
::::

::::bracket{#greatshield-guardian-b-44-57 stage=mid levels="44–57" after=33-yhorm}
- **Attributes:** Vigor **24**, Endurance **20**, Strength **34**, Vitality **21**.
- **Gear check:** Black Iron Greatshield **+3**, Mace **+7**. Armour up to **20**.
::::

::::bracket{#greatshield-guardian-b-58-65 stage=mid levels="58–65" after=39-garden}
- **Attributes:** Strength **40**, Vigor **25**, Endurance **21**.
- **Gear check:** Greatshield of Glory and [Ring of Favor](db:rings/ring-ring-of-favor). Armour only up to **16** for now. If that worries you, keep the Black Iron Greatshield and wear **20**.
::::

::::bracket{#greatshield-guardian-b-66-87 stage=mid levels="66–87" after=47-peak-2}
- **Attributes:** Vitality **31**, Vigor **30**, Endurance **28**. Vitality first.
- **Gear check:** [Prisoner's Chain](db:rings/ring-prisoners-chain) on, Mace **+10**. Havel's Greatshield at the end, with armour up to **19**.
::::

::::bracket{#greatshield-guardian-b-88-107 stage=late levels="88–107" after=68-kiln}
- **Attributes:** Vitality **39** first, then Vigor **36** and Endurance **34**.
- **Gear check:** Havel's Greatshield **+5**. Until you own [Havel's Ring+3](db:rings/ring-havels-ring-plus-3), armour up to **25**. With it, **38**: the whole Dragonslayer set.
::::

::::bracket{#greatshield-guardian-b-108-122 stage=late levels="108–122" after=80-r2-anor-londo}
- **Attributes:** Vigor **40**, Endurance **38**, Vitality **44**, Strength **42**.
- **Gear check:** any set up to **42** weight. The four rings of the last expansion.
::::

::::bracket{#greatshield-guardian-b-123-137 stage=late levels="123–137" after=90-r2-kiln}
- **Attributes:** Vigor **44**, Endurance **40**, Strength **50**, Vitality **45**. The Strength is for the Moaning Shield. If you don't want it, put those points into Vitality.
- **Gear check:** armour up to **43** with Havel's Greatshield, or **49** with the Moaning Shield.
::::

::::bracket{#greatshield-guardian-b-138-152 stage=late levels="138–152" after=100-r3-kiln}
- **Attributes:** Vigor **50**, Strength **52**, Vitality **52**.
- **Gear check:** armour up to **49** with Havel's Greatshield, or **56** with the Moaning Shield. Havel's whole set weighs 56.9, so one piece stays off.
::::

::::loot{#greatshield-guardian-loot-1 from=00-setup to=07-settlement-2}
- **Look for:** **Titanite Shards**, all for the Mace.
- **Equip if found:** the [Blue Tearstone Ring](step:04-high-wall-2-greirat). It helps when a block goes wrong.
- **Swap when:** you [own the Mace](step:greatshield-guardian-mace). The Long Sword goes into the bag.
- **Keep:** the **Heavy Gem** from the lizard [outside the tunnel](step:07-settlement-2-tunnel).
::::

::::loot{#greatshield-guardian-loot-2 from=08-settlement-3 to=17-shrine-tower}
- **Look for:** more shards, then Large Titanite Shards.
- **Equip if found:** [Chloranthy Ring](step:08-settlement-3-chloranthy) and [Lloyd's Shield Ring](step:14-cathedral-1-shop).
- **Swap when:** nothing. The **Curse Ward Greatshield** from the Cathedral needs 34 Strength. Keep it as your fallback.
- **Keep:** the **Great Club** from [the two guards](step:12-woods-guards).
::::

::::loot{#greatshield-guardian-loot-3 from=18-farron-1 to=24-irithyll-gate}
- **Look for:** a second **Heavy Gem**, from Hawkwood or the lizard [near the dead dragon](step:19-farron-2-dragon). It is for the Great Club.
- **Equip if found:** [Stone Parma](step:18-farron-1-estus) in place of the Knight Shield, and the [Life Ring](step:18-farron-1-shop).
- **Swap when:** you have 17 Strength for the parma. You do.
- **Keep:** Twinkling Titanite. All of it is for a shield on a mountain, much later.
::::

::::loot{#greatshield-guardian-loot-4 from=25-lake-1 to=33-yhorm}
- **Look for:** Large Titanite Shards and chunks for the Mace.
- **Equip if found:** [Black Iron Greatshield](step:26-lake-2-swordsman) from the swordsman by the lava, and at 40 Strength the [Greatshield of Glory](step:32-capital-chests).
- **Swap when:** you have 32 Strength. The Greatshield of Glory waits in your bag until 40.
- **Knight Slayer's Ring:** it only helps against enemies who block. Leave it off.
::::

::::loot{#greatshield-guardian-loot-5 from=34-anor-londo-1 to=45-princes}
- **Look for:** Titanite Chunks. The Mace gets Siegward's slab.
- **Equip if found:** [Ring of Favor](step:34-anor-londo-1-beasts), then the [Prisoner's Chain](step:40-untended-trade).
- **Swap when:** you reach 40 Strength. Then the Greatshield of Glory takes over, as long as your armour allows it. It slows your stamina, so stay with the Black Iron if you run dry.
- **Keep:** the stoneplate rings. One free ring place for the right element is worth more to you than to anyone else.
::::

::::loot{#greatshield-guardian-loot-6 from=46-peak-1 to=62-gael}
- **Look for:** Twinkling Titanite until Havel's Greatshield is +5.
- **Equip if found:** [Havel's Greatshield](step:46-peak-1-havel), [Ring of Favor+3](step:56-dreg-2-favor), [Havel's Ring+3](step:59-ringed-2-havel), [Chloranthy Ring+3](step:60-midir-chloranthy).
- **Swap when:** each of them is in your bag. Havel's own armour lies on the bridge above Farron Keep, but it is too heavy before level 123.
- **Keep:** the [Moaning Shield](step:48-dragon-duel-knight). It needs 50 Strength, so it waits for your second playthrough.
::::

::::loot{#greatshield-guardian-loot-7 from=63-farm-knights to=90-r2-kiln}
- **Look for:** scales, if you want the lightning shield at +5.
- **Equip if found:** [Dragonslayer Greatshield](step:81-r2-castle-trade), 26 weight, before you climb the mountain again.
- **Swap when:** the enemy uses lightning. Otherwise Havel's stays.
- **Wolf Knight's Greatshield:** it [comes with a ring](step:89-r2-farm-ghrus-offer) and weighs only 11. Good for anyone who wants to roll more.
::::

::::loot{#greatshield-guardian-loot-8 from=91-r3-start to=100-r3-kiln}
- **Look for:** nothing new for this build.
- **Equip if found:** the +2 stoneplate rings, for single bosses.
- **Swap when:** nothing. Your shield and rings are the best you can have.
::::

::::note{#greatshield-guardian-note-smith for=02-firelink-smith}
Keep the **Fire Gem** in your bag. It goes on a **Mace** you can buy after the High Wall.
::::

::::note{#greatshield-guardian-note-gate for=05-vordt-boss}
Your **Mace** is the right weapon, but it burns and takes no resin. Keep the Gold Pine Resin.

:::plan
Block his weapon one or two blows at a time, never the ice breath. Frost fills your bar through the shield.
:::
::::

::::note{#greatshield-guardian-note-heavy-gem for=07-settlement-2-tunnel}
The lizard's **Heavy Gem** is for your Mace, a few parts from now. Don't use it for anything else.
::::

::::note{#greatshield-guardian-note-demon for=08-settlement-3-demon}
Only half of your burning Mace counts here. Hold the shield and let your partner do the work.
::::

::::note{#greatshield-guardian-note-resin for=08-settlement-3-roof}
Save the **4 Human Pine Resin**. Your Mace can take it later, and one boss is weak to dark.
::::

::::note{#greatshield-guardian-note-tree for=09-greatwood-boss}
The burning Mace is ready as it is. No resin.

:::plan
Don't block the falling body or the white arm. Get out of the way.
:::
::::

::::note{#greatshield-guardian-note-shards for=10-shrine-1-andre}
All shards go into the **Mace**. It keeps its fire for now.
::::

::::note{#greatshield-guardian-note-great-club for=12-woods-guards}
Keep the **Great Club**. It is your weapon for bosses that a shield can't stop. No titanite for it yet.
::::

::::note{#greatshield-guardian-note-sage for=13-sage-boss}
About half of its magic goes through the Knight Shield. Don't hide behind it.

:::plan
Lower the shield, run in and hit.
:::
::::

::::note{#greatshield-guardian-note-crowd for=16-deacons-boss}
No shield stops the **curse** in the second half.

:::plan
Block the crowd in front of you, but leave the fog at once.
:::
::::

::::note{#greatshield-guardian-note-stray for=19-farron-2-demon}
Fire does little here. Put the Mace and shield away and take the **Great Club** in both hands.
::::

::::note{#greatshield-guardian-note-second-gem for=19-farron-2-dragon}
This **Heavy Gem** goes on the **Great Club**. If Hawkwood already gave you one, this one is spare.
::::

::::note{#greatshield-guardian-note-watchers for=20-watchers-boss}
Your shield holds against his weapons. In the second half part of the fire comes through it.

:::plan
Block one or two blows, hit once, step back and breathe.
:::
::::

::::note{#greatshield-guardian-note-wolnir for=23-wolnir-boss}
The **Heavy Mace** is right here: crushing blows work best. Your shield does nothing against the black fog.
::::

::::note{#greatshield-guardian-note-beast for=24-irithyll-gate-beast}
Put **Charcoal Pine Resin** on the Mace.

:::plan
Roll the long charge. It ends in a grab, and no shield stops that.
:::
::::

::::note{#greatshield-guardian-note-demon-king for=26-lake-2-boss}
The **Black Iron Greatshield** stops 83% of his fire. Mace with **Gold Pine Resin** if you have one, never Charcoal.

:::plan
You can stand and block the hammer here.
:::
::::

::::note{#greatshield-guardian-note-pontiff for=29-pontiff-boss}
Both his swords are elements, so each blocked blow still costs you health.

:::plan
Block one blow, then roll. A whole string empties your bar.
:::
::::

::::note{#greatshield-guardian-note-chunks for=30-dungeon-1-giant}
Both **Titanite Chunks** from this room go into the Mace. They make **+7**.
::::

::::note{#greatshield-guardian-note-gold for=31-dungeon-2-dusk}
Give the **Xanthous Ashes** to the Shrine Handmaid on your next visit. She then sells **Gold Pine Resin** without limit, for 1,000 souls.
::::

::::note{#greatshield-guardian-note-slab for=31-dungeon-2-siegward}
This **Titanite Slab** is for the **Mace**, once it is at +9.
::::

::::note{#greatshield-guardian-note-yhorm for=33-yhorm-boss}
The sword you need here takes both hands, so your shield is no use. Lighten your load for good rolls.
::::

::::note{#greatshield-guardian-note-aldrich for=36-aldrich-boss}
Mace with **Charcoal Pine Resin**. Your shield lets about a third of his magic through.

:::plan
Run from the rain of arrows. Don't try to stand it out.
:::
::::

::::note{#greatshield-guardian-note-dancer for=37-dancer-boss}
Put **Human Pine Resin** on the Mace. This is what you saved it for.

:::plan
One blocked swing is fine. Never block the spin, and roll away from the empty hand.
:::
::::

::::note{#greatshield-guardian-note-dark-resin for=39-garden-pool}
Save the **Human Pine Resin** you find here. A later boss is weak to dark in its second half.
::::

::::note{#greatshield-guardian-note-garden for=39-garden-boss}
Mace with **Gold Pine Resin**. No shield stops the curse in his mist.
::::

::::note{#greatshield-guardian-note-champion for=40-untended-boss}
Mace with **Gold Pine Resin**.

:::plan
His kick opens any guard. Block a single swing, then roll.
:::
::::

::::note{#greatshield-guardian-note-armour for=42-castle-2-boss}
Mace with **Charcoal Pine Resin**. Lightning gets about half through your shield.

:::plan
Block the axe swings in the **middle** of the bridge. The shield bash pushes you back.
:::
::::

::::note{#greatshield-guardian-note-princes for=45-princes-boss}
Take the **Black Iron Greatshield** for this one. It stops 83% of fire, the Greatshield of Glory only 65%. Mace with **Gold Pine Resin** for the elder.
::::

::::note{#greatshield-guardian-note-storm for=47-peak-2-boss}
Havel's Greatshield and the Mace: **Gold Pine Resin** for the first half, **Human Pine Resin** for the second. **Never use Stone Flesh here**. It makes lightning hurt 60% more.

:::plan
Move out of the dragon's fire, and roll the spear thrust that lifts you.
:::
::::

::::note{#greatshield-guardian-note-moaning for=48-dragon-duel-knight}
Keep the **Moaning Shield**. It is a lighter wall for you at **50 Strength**, in the next journey.
::::

::::note{#greatshield-guardian-note-cold for=51-ariandel-1-ready}
The Bundles work on your Heavy Mace.
::::

::::note{#greatshield-guardian-note-library for=52-ariandel-2-library}
Havel's Greatshield stops his steel and about 83% of the black flame.

:::plan
Block the sword, roll the dark hand. It is a grab.
:::
::::

::::note{#greatshield-guardian-note-roots for=52-ariandel-2-roots}
Havel's Greatshield stops about 82% of her fire, so you can walk up to her behind it.
::::

::::note{#greatshield-guardian-note-gravetender for=53-gravetender-boss}
Mace with **Charcoal Pine Resin**.

:::plan
Wall up against the man, but lower the shield for his roar. Roll the second enemy's dashes.
:::
::::

::::note{#greatshield-guardian-note-friede for=54-friede-boss}
Mace with **Gold Pine Resin**. Have the **Great Club** ready in your bag for the second part.

:::plan
Roll every grab and step off the ice. In the second part, take the club in both hands and hit the giant without a pause.
:::
::::

::::note{#greatshield-guardian-note-demons for=57-demon-prince-boss}
Havel's Greatshield stops 82% of the fire. Leave Charcoal at home.

:::plan
Walk out of the poison clouds and run from the laser. The shield is no answer to either.
:::
::::

::::note{#greatshield-guardian-note-ledo for=59-ringed-2-ledo}
Your wall doesn't help here: one blocked blow takes nearly all your stamina. Roll instead.
::::

::::note{#greatshield-guardian-note-path for=59-ringed-2-moaning}
Don't block the knight at the end either. Put weight away before you go, so you can run and roll.
::::

::::note{#greatshield-guardian-note-midir for=60-midir-boss}
Leave the shield behind. Take the **Great Club** in both hands and enjoy the lighter load.

:::plan
Hit only the head. His bite, beams and ground fire all go past a shield.
:::
::::

::::note{#greatshield-guardian-note-halflight for=61-halflight-boss}
Mace with **Gold Pine Resin**.

:::plan
Block single swings only. Quick Mace hits are safer than slow ones, because he parries.
:::
::::

::::note{#greatshield-guardian-note-gael for=62-gael-boss}
Leave the shield behind and take the **Great Club** in both hands. With the Mace this fight drags on.
::::

::::note{#greatshield-guardian-note-kiln for=68-kiln-boss}
Havel's Greatshield and the Mace. No Charcoal: fire works worst here.

:::plan
Block single swings. The five-hit chain breaks your guard before its blast, so roll away from it.
:::
::::

::::note{#greatshield-guardian-note-resins for=69-before-ng-check}
Stock up on resins for the Mace: about ten **Charcoal Pine Resin**, some **Gold Pine Resin** and a few **Human Pine Resin** (**Patches**, 1,500 souls). The Handmaid loses her stock when the next journey starts.
::::

::::note{#greatshield-guardian-note-r2-start for=70-r2-start-boss}
Mace with **Gold Pine Resin**. He hits almost twice as hard as before, so block fewer blows in a row until you know the cost.
::::

::::note{#greatshield-guardian-note-r2-gate for=71-r2-high-wall-boss}
Mace with **Human Pine Resin**. Frost still comes through your shield.
::::

::::note{#greatshield-guardian-note-r2-tree for=72-r2-settlement-boss}
The Mace doesn't burn any more. Put **Charcoal Pine Resin** on it.
::::

::::note{#greatshield-guardian-note-r2-caster for=73-r2-road-boss}
Havel's Greatshield stops 83% of its magic, so this time you can walk in behind it.
::::

::::note{#greatshield-guardian-note-r2-crowd for=74-r2-cathedral-boss}
The curse still goes past every shield. Leave the fog when the bar passes half.
::::

::::note{#greatshield-guardian-note-r2-watchers for=75-r2-farron-boss}
Mace with **Gold Pine Resin**. Havel's Greatshield stops most of the fire in the second part.
::::

::::note{#greatshield-guardian-note-r2-old-king for=77-r2-catacombs-king}
Havel's Greatshield again. No Charcoal on the Mace.
::::

::::note{#greatshield-guardian-note-r2-city for=78-r2-irithyll-boss}
Havel's Greatshield stops about 83% of both his swords. Far better than last time, but his strings still empty your bar.
::::

::::note{#greatshield-guardian-note-r2-lord for=80-r2-anor-londo-boss}
Mace with **Charcoal Pine Resin**.
::::

::::note{#greatshield-guardian-note-r2-dancer for=81-r2-castle-dancer}
Mace with **Human Pine Resin**, if you have one left.
::::

::::note{#greatshield-guardian-note-r2-king for=81-r2-castle-king}
Mace with **Gold Pine Resin**. The mist still curses you behind the shield.
::::

::::note{#greatshield-guardian-note-r2-champion for=81-r2-castle-champion}
Mace with **Gold Pine Resin**. Watch for the kick that opens your guard.
::::

::::note{#greatshield-guardian-note-r2-armour for=81-r2-castle-armour}
Mace with **Charcoal Pine Resin**. Havel's Greatshield stops 82% of the lightning.
::::

::::note{#greatshield-guardian-note-r2-princes for=82-r2-archives-boss}
Havel's Greatshield stops 83% of fire and magic alike. Mace with **Gold Pine Resin** for the elder.
::::

::::note{#greatshield-guardian-note-r2-storm for=82-r2-archives-storm}
Take the [Dragonslayer Greatshield](db:boss-weapons/boss-dragonslayer-greatshield). It stops **95%** of lightning. **Gold Pine Resin** for the mount, **Human Pine Resin** for the rider.
::::

::::note{#greatshield-guardian-note-r2-sister for=83-r2-ariandel-boss}
Mace with **Gold Pine Resin**, and the **Great Club** in both hands for the giant in part two.
::::

::::note{#greatshield-guardian-note-r2-dragon for=85-r2-ringed-dragon}
**Great Club** in both hands, no shield, as last time.
::::

::::note{#greatshield-guardian-note-r2-knight for=85-r2-ringed-knight}
**Great Club** in both hands, no shield, as last time.
::::

::::note{#greatshield-guardian-note-r3-start for=91-r3-start-gundyr}
Mace with **Gold Pine Resin**.
::::

::::note{#greatshield-guardian-note-r3-tree for=92-r3-settlement-tree}
Mace with **Charcoal Pine Resin**.
::::

::::note{#greatshield-guardian-note-r3-watchers for=93-r3-cathedral-watchers}
Mace with **Gold Pine Resin**.
::::

::::note{#greatshield-guardian-note-r3-goblet for=94-r3-lake-wolnir}
The plain Mace is right here. Your shield still does nothing against the fog.
::::

::::note{#greatshield-guardian-note-r3-lord for=95-r3-irithyll-aldrich}
Mace with **Charcoal Pine Resin**.
::::

::::note{#greatshield-guardian-note-r3-king for=96-r3-castle-oceiros}
Mace with **Gold Pine Resin**.
::::

::::note{#greatshield-guardian-note-r3-armour for=96-r3-castle-armour}
The [Dragonslayer Greatshield](db:boss-weapons/boss-dragonslayer-greatshield) stops 95% of the lightning. Mace with **Charcoal Pine Resin**.
::::

::::note{#greatshield-guardian-note-r3-storm for=97-r3-peak-king}
The [Dragonslayer Greatshield](db:boss-weapons/boss-dragonslayer-greatshield) again, not Havel's.
::::

:::step{#greatshield-guardian-mace kind=prep priority=required est=4m after=04-high-wall-2-andre before=04-high-wall-2-ring at="Greirat and Andre, Firelink Shrine" learn="hb:06-infusions#which-infusion-suits-which-stats,hb:02-combat#blocking-and-rolling" grants="A burning mace that carries you to the catacombs"}
### Buy your Mace
1. **Greirat** has just opened his shop. Buy a **Mace** from him for **600 souls**.
2. Have **Andre** put your **Fire Gem** on it. Its attack is then about half again your Long Sword's with the same upgrade.
3. Spend your **2 Titanite Shards** on it for **+1**. Did they go into the Long Sword already? Then the Mace gets the next two.
4. Equip the Mace in the right hand and the **Knight Shield** in the left. Check your load: under **70%**.
5. Go to the graveyard by the arena and try the rhythm on a hollow. Hold **LB**, let it strike, press **RB**, lower the shield.

Done when: the burning **Mace** is in your right hand.
:::

:::step{#greatshield-guardian-heavy-mace kind=prep priority=recommended est=4m after=21-before-catacombs-trade before=21-before-catacombs-spells at="Andre, Firelink Shrine" learn="hb:06-infusions#buffs-and-resins" grants="A mace that takes resins and hurts the next two bosses more" ifSkipped="Your mace keeps burning. Demons in the lake then barely feel half of its damage"}
### Trade fire for weight
In the catacombs and at the lake wait enemies that don't mind fire.

1. Your **Strength** should be about **28** now. Below that, do this step a little later, but before the lake.
2. Have **Andre** put a **Heavy Gem** on the **Mace**. The upgrades stay.
3. The number on the screen **falls** a little in one hand. That is fine: it is one kind of damage now, so only one defence takes something off. And resins work again.
4. A second Heavy Gem goes on the **Great Club**. Give the club no titanite before the Mace has what it needs.

Done when: the **Mace** is Heavy, or you've decided to wait for more Strength.
:::

:::step{#greatshield-guardian-black-iron kind=prep priority=required est=5m after=26-lake-2-swordsman before=26-lake-2-lava-2 at="Firelink Shrine, then back to Demon Ruins" learn="hb:03-stats#equipment-load,hb:02-combat#stamina" grants="The first shield that really is a wall"}
### Raise the iron wall
1. You need **32 Strength**, one-handed. Missing a point or two? Travel to the shrine and level up.
2. Equip the **Black Iron Greatshield**. It weighs **14.5**, so take off your chest piece or the helmet and leggings until you're under **70%**.
3. If you have spare shards, bring it to **+3** at Andre. It makes you a bit steadier. Large shards belong to the Mace.
4. Go back and try it on the first enemies past the bonfire. Block three blows and look at the green bar. That is your limit until you breathe.
5. Press **LT** for the shield's own blow, then **RB**.

Your next boss burns, and this shield stops 83% of fire. It fits.

Done when: you carry the greatshield under **70%** load.
:::

:::step{#greatshield-guardian-havel kind=prep priority=required est=6m after=47-peak-2-shop before=47-peak-2-bell at="Andre, Firelink Shrine" learn="hb:05-upgrades#slabs" grants="The shield you keep to the end"}
### Shoulder Havel's Greatshield
1. It needs **40 Strength** and weighs **28**. With the Mace, the Ring of Favor and the Prisoner's Chain, your armour may weigh about **19**.
2. Take off your chest piece first and check the **70%**.
3. Bring the shield to **+4** with your **15 Twinkling Titanite**: 1, 2, 4 and 8.
4. Give it a **Titanite Slab** for **+5**. The Mace should have had the first one, and one more goes to the Great Club.
5. Too heavy for you? Stay with the **Greatshield of Glory**. It is 9.5 lighter and holds out against weapons just as long. It lets more of the elements through and slows your stamina.

The next boss uses fire and lightning, and this is the right wall for both.

Done when: the shield is on your arm and you're under **70%**.
:::
