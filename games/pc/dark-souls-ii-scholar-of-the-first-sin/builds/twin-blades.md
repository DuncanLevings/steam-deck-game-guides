---
id: twin-blades
title: "Twin blades"
summary: "Two light swords swung together, and no shield. Fast and tiring. The real pair comes together in the Lost Bastille and gains lightning in the middle of the game."
online: "Level 38 with two Scimitars, in the Lost Bastille"
sources:
  - { title: "Sir Tiedemann: the level 135 target. Edition not stated", url: "https://darksouls2.wiki.fextralife.com/Sir+Tiedemann" }
  - { title: "Power Stance: the rule and which weapons pair", url: "https://darksouls2.wiki.fextralife.com/Power_Stance" }
stages:
  - { id: early, title: "Two shortswords",  from: "level 12" }
  - { id: mid,   title: "Two scimitars",    from: "level 38" }
  - { id: late,  title: "Twin lightning",   from: "level 85" }
goals:
  - id: twin-blades-str-11
    kind: other
    target: "Strength 11 (you already have 16 Dexterity)"
    by: "04-forest-2"
    steps: [twin-blades-shortswords]
    unlocks: "Two Shortswords together"
  - id: twin-blades-dex-24
    kind: other
    target: "Dexterity 24"
    by: "11-bastille-2"
    steps: [twin-blades-scimitars]
    unlocks: "Two Scimitars together, your pair for the whole game"
  - id: twin-blades-str-18
    kind: other
    target: "Strength 18"
    by: "27-tseldora-2"
    steps: [twin-blades-maces]
    unlocks: "Two Maces together, for bosses that resist lightning"
  - id: twin-blades-boltstones
    kind: item
    target: "**2 Boltstones**"
    by: "32-castle-1"
    steps: [twin-blades-lightning-one, twin-blades-lightning-two]
    unlocks: "Lightning on both Scimitars"
gear:
  - slot: Main pair
    tiers:
      - { stage: early, item: "Two **Shortswords** (together 11 Strength, 15 Dexterity)", via: "You start with one. The other lies in the [Forest](step:03-forest-1-river)", fallback: "Your Scimitar in both hands" }
      - { stage: mid, item: "Two **Scimitars** (together 11 Strength, 24 Dexterity)", via: "You start with one. The other is under the [Bastille's lift](step:10-bastille-1-ship)", fallback: "Two Falchions from Lenigrast, 1,200 souls each (together 14 Strength, 20 Dexterity)" }
      - { stage: late, item: "Two lightning **Scimitars**, +9 or +10", via: "step:twin-blades-lightning-two", fallback: "One with lightning and one plain" }
  - slot: Blunt weapon
    tiers:
      - { stage: early, item: "**Mace** in both hands (12 Strength, or 6 in both hands)", via: "Lenigrast sells it for 1,200", fallback: "Club from Melentia, 800" }
      - { stage: mid, item: "Two **Maces** (together 18 Strength, 8 Dexterity)", via: "step:14-copse-1-caves", fallback: "One Mace in both hands" }
      - { stage: late, item: "Two **Maces +6**, without an element", via: "step:twin-blades-maces", fallback: "Two Maces +3" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "**Short Bow** (7 Strength, 12 Dexterity)", via: "step:04-forest-2-smith", fallback: "Throwing knives" }
  - slot: Armour
    tiers:
      - { stage: early, item: "What you start in", via: "You start in it", fallback: "Hard Leather pieces from Maughlin" }
      - { stage: mid, item: "Light pieces. Keep the load near half", via: "Maughlin, in Majula", fallback: "What you start in" }
      - { stage: late, item: "**Drangleic** mail, gauntlets and leggings (28.3 weight)", via: "step:09-pursuer-armour", fallback: "Body armour only" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring) and [Ring of Binding](db:rings/ring-ring-of-binding)", via: "step:03-forest-1-ballista", fallback: "Any ring you find" }
      - { stage: mid, item: "Chloranthy Ring, [Ring of Blades](db:rings/ring-ring-of-blades), Life Ring, [Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring)", via: "step:09-pursuer-boss", fallback: "Ring of Binding" }
      - { stage: late, item: "[Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Third Dragon Ring](db:rings/ring-third-dragon-ring), [Royal Soldier's Ring+1](db:rings/ring-royal-soldiers-ring-plus-1)", via: "step:38-dragon-shrine-ring", fallback: "[Second Dragon Ring](db:rings/ring-second-dragon-ring)" }
---

::::play{#twin-blades-play}
- **The idea:** a blade in each hand, both swung with one button. Start as a **Swordsman** with the **Healing Wares**.
- **Hotbar:** the main pair in the first place of each hand. The Mace, later the pair of Maces, in the second. Estus first in the items.
- **How to pair:** hold **Y** until your stance changes. Then **LB** swings both, **LT** is the heavy version, and **RB** still uses the right blade alone.
- **The rule:** you need **1.5 times** what the weapons ask for, in real Strength and Dexterity. Holding one in both hands doesn't count.
- **Positioning and defence:** you can't block. Roll late, to the side. The Scimitars weigh 1.5 each, so stay near **half** load: the roll goes further and stamina returns faster.
- **Watch out for:** stamina. A double swing costs about twice as much as one blade. Two, then stop.
- **Honest warning:** this is one of the harder plans to learn. It is fragile early, and two weapons need twice the stones. Nobody has played this exact plan. The damage figures are our estimates.
- **Later playthroughs:** the same pair and the +2 rings. Health and rolling matter more than damage.
::::

::::play{#twin-blades-play-early stage=early}
- **Hotbar:** Shortswords as the pair. The **Scimitar** gets your first shards; hold it in both hands for bosses.
- **In a fight:** pull one enemy at a time. Let it miss, **LB** once or twice, roll away.
- **Bosses:** one clean double swing after each miss. If you run dry, go back to one blade and its cheaper hits. [The Dragonrider](db:bosses/fight-dragonrider) and [the Pursuer](db:bosses/fight-the-pursuer) take more from a Mace.
- **Watch out for:** groups. Without a shield, a corridor is your only wall.
::::

::::play{#twin-blades-play-mid stage=mid}
- **Hotbar:** Scimitars as the pair, Mace in both hands as the second choice.
- **In a fight:** step in behind the enemy's swing, two double swings at most, out again. Use **RB** alone to finish weak enemies.
- **Bosses:** armoured ones take slightly less from blades. :spoiler[The Ruin Sentinels, the Gargoyles and the Skeleton Lords] take a third to a half more from the **Mace**. Use it when the pair drains you.
- **Bosses, blades only:** :spoiler[the Executioner's Chariot, the Covetous Demon and the Rotten] resist blunt weapons. The Covetous Demon is weak to blades.
- **From the first infusion on:** :spoiler[Freja] resists lightning. Bring the Maces and hit her heads.
- **Watch out for:** curse and poison areas, where you want one free hand for a torch. Tap **Y** to leave the stance first.
::::

::::play{#twin-blades-play-late stage=late}
- **Hotbar:** lightning Scimitars, Maces second.
- **In a fight:** two double swings, roll, breathe. With 24 Endurance and up you can afford a third on a staggered enemy.
- **Bosses:** lightning is the best element here. It shines on :spoiler[the Dragonriders, Velstadt, the throne guards, Darklurker, Sinh, the Burnt Ivory King, Nashandra and Aldia].
- **Bosses for the Maces:** :spoiler[the Looking Glass Knight] nearly ignores lightning, and :spoiler[Varg in the Cave of the Dead] resists every element.
- **One hit at a time:** :spoiler[the Fume Knight and Sir Alonne] leave short gaps. Use one double swing, never two.
- **Watch out for:** later playthroughs. :spoiler[Mytha and Freja] then want the Maces. :spoiler[The Covetous Demon] resists lightning and blunt hits, so stay with the Scimitars.
::::

::::bracket{#twin-blades-b-12-24 stage=early levels="12–24" after=05-heide}
- **Attributes:** Strength **11** first, for two Shortswords. Then Vigor 10, Adaptability 10.
- **Gear check:** two Shortswords in the stance, Scimitar +2 or +3.
::::

::::bracket{#twin-blades-b-25-38 stage=early levels="25–38" after=10-bastille-1}
- **Attributes:** Vigor **15**, Intelligence 8 (every character needs it at the Wharf), then Dexterity **24**.
- **Gear check:** Scimitar +3 and the Chloranthy Ring.
::::

::::bracket{#twin-blades-b-39-50 stage=mid levels="39–50" after=13-sinners-rise}
- **Attributes:** Adaptability **14** (Agility 92), Vigor 18, Endurance 10, Vitality 7.
- **Gear check:** two Scimitars, both +3 or better, and a Mace.
::::

::::bracket{#twin-blades-b-51-70 stage=mid levels="51–70" after=21-town-2}
- **Attributes:** Adaptability **20** (Agility 96), Vigor 25, Endurance 16, Vitality 8.
- **Gear check:** both Scimitars +6.
::::

::::bracket{#twin-blades-b-71-84 stage=mid levels="71–84" after=28-grave-of-saints}
- **Attributes:** Strength **18** for two Maces. Endurance 20, Vitality 11.
- **Gear check:** both Scimitars +8 or better, one with lightning. Two Maces +3.
::::

::::bracket{#twin-blades-b-85-110 stage=late levels="85–110" after=39-throne-guards}
- **Attributes:** Vigor **35**, Adaptability 24 (Agility 99), Endurance 24, Vitality 16, Dexterity 27.
- **Gear check:** lightning on both Scimitars, one of them +10. Two Maces +6.
- **Borrowed stats:** at level 110, change back to exactly this: Vigor 35, Endurance 24, Vitality 16, Attunement 6, Strength 18, Dexterity 27, Adaptability 24, Intelligence 8, Faith 5.
::::

::::bracket{#twin-blades-b-111-135 stage=late levels="111–135" after=50-eleum-souls}
- **Attributes:** Vigor 40, Endurance **28**, Vitality 22, Strength 22, Dexterity 33.
- **Gear check:** both Scimitars +10, Third Dragon Ring.
- **Borrowed stats:** at level 135, change back to Vigor 40, Endurance 28, Vitality 22, Attunement 6, Strength 22, Dexterity 33, Adaptability 24, Intelligence 8, Faith 5. In between, never go below 18 Strength and 24 Dexterity.
::::

::::bracket{#twin-blades-b-136-150 stage=late levels="136–150" after=57-smithing}
- **Attributes:** Vigor 48, Dexterity **40**.
- **Gear check:** the Drangleic pieces and all weapons, under 70% load.
::::

::::bracket{#twin-blades-b-151-170 stage=late levels="151 and up" after=81-r3-medals-2}
- **Attributes:** Adaptability **32** (Agility 105), Faith 15 for a little more lightning, Vigor 50.
- **Gear check:** the +2 rings from the second playthrough: Chloranthy, Royal Soldier's and Blades.
::::

::::loot{#twin-blades-loot-1 from=00-setup to=05-heide}
- **Look for:** Titanite Shards. **Only the Scimitar** gets them. The Shortswords stay as they are.
- **Equip if found:** the second [Shortsword](step:03-forest-1-river), [Chloranthy Ring](step:03-forest-1-ballista), [Life Ring](step:03-forest-1-ballista), [Ring of Binding](step:05-heide-binding), Short Bow.
- **Swap when:** you have 11 Strength. Then try the pair at once.
::::

::::loot{#twin-blades-loot-2 from=06-wharf to=09-pursuer}
- **Look for:** Titanite Shards. Keep every one for the second Scimitar.
- **Equip if found:** [Royal Soldier's Ring](step:06-wharf-branch), [Ring of Blades](step:09-pursuer-boss). Keep the **Drangleic** gear for later.
- **Swap when:** nothing yet. Leave the Bandit Axe and the Greatsword.
::::

::::loot{#twin-blades-loot-3 from=10-bastille-1 to=16-skeleton-lords}
- **Look for:** the second **Scimitar**, then Large Titanite Shards: **12** for the pair.
- **Equip if found:** the [Scimitar](step:10-bastille-1-ship) under the lift, the [Mace](step:14-copse-1-caves) in the Copse caves.
- **Swap when:** you have 24 Dexterity and both Scimitars. Drop the Shortswords then.
::::

::::loot{#twin-blades-loot-4 from=17-harvest-valley to=22-shaded-woods}
- **Look for:** Titanite Chunks and Slabs. You need **12 chunks and 2 slabs** for the pair.
- **Equip if found:** [Ring of Blades+1](step:19-iron-keep-1-pursuer), [Life Ring+1](step:19-iron-keep-1-life-ring).
- **Swap when:** nothing. The Melu Scimitar is a single copy and needs a partner. Leave it.
::::

::::loot{#twin-blades-loot-5 from=23-shaded-ruins to=31-exiles}
- **Look for:** **Boltstones**. One comes from a crystal lizard, the second from a shop.
- **Equip if found:** [Chloranthy Ring+1](step:23-shaded-ruins-rings), [Second Dragon Ring](step:27-tseldora-2-tark).
- **Swap when:** a boss resists lightning. That is what the Maces are for.
::::

::::loot{#twin-blades-loot-6 from=32-castle-1 to=41-dark-chasm}
- **Look for:** the last chunk for the second Scimitar. Chloanne sells them after :spoiler[Velstadt].
- **Equip if found:** [Royal Soldier's Ring+1](step:32-castle-1-statue-hall), [Third Dragon Ring](step:38-dragon-shrine-ring).
- **Swap when:** your Vitality reaches 16. The Drangleic pieces then fit under 70%.
::::

::::loot{#twin-blades-loot-7 from=42-borrowed-stats to=59-before-ng}
- **Look for:** nothing you must have. The DLC hands out more slabs and chunks for the Maces.
- **Equip if found:** [Stone Ring](step:59-before-ng-stone). It helps light blades stagger enemies. It replaces the Royal Soldier's Ring if your load allows it.
- **Swap when:** a DLC knight won't flinch. Use the Maces or the Stone Ring.
::::

::::loot{#twin-blades-loot-8 from=60-r2-start to=72-r2-throne}
- **Look for:** the +2 rings the route collects.
- **Equip if found:** [Chloranthy Ring+2](step:63-r2-copse-chariot), [Ring of Blades+2](step:68-r2-castle-pursuers), [Royal Soldier's Ring+2](step:69-r2-crypt-velstadt).
- **Swap when:** each ring replaces its older version. The first one does the most for you.
::::

::::loot{#twin-blades-loot-9 from=73-r3-coast to=85-dragon-scales}
- **Look for:** Sunlight Medals and Awestones for the route, not gear.
- **Equip if found:** nothing new. Your weapons and rings are finished.
- **Swap when:** a farm asks for item discovery gear. Put your own set back on for the bosses.
::::

::::note{#twin-blades-note-betwixt-character for=01-betwixt-character}
Choose **Swordsman**, with the **Healing Wares**.
::::

::::note{#twin-blades-note-forest-1-river for=03-forest-1-river}
Don't miss the **Shortsword** on the wall. It pairs with the one you started with.
::::

::::note{#twin-blades-note-forest-2-smith for=04-forest-2-smith}
All shards go into the **Scimitar**, none into the Shortswords. Buy a **Mace** for 1,200 when you can: some bosses here fear blunt hits.
::::

::::note{#twin-blades-note-heide-boss for=05-heide-boss}
Bought the **Mace**? Hold it in both hands. He takes more from blunt hits than from your blades.
::::

::::note{#twin-blades-note-town-1-upgrade for=08-town-1-upgrade}
Take the **Scimitar** to +3, then stop. Keep every other shard for a second one.
::::

::::note{#twin-blades-note-pursuer-boss for=09-pursuer-boss}
Use the **Mace** in both hands.

:::plan
Without a shield, roll past his shield side. Hit once after the last swing, or use the ballista.
:::
::::

::::note{#twin-blades-note-pursuer-armour for=09-pursuer-armour}
Take the set, but keep your light clothes on. It fits at 16 Vitality.
::::

::::note{#twin-blades-note-bastille-1-mcduff for=10-bastille-1-mcduff}
Large Titanite Shards go into both **Scimitars**, one level each in turn. Leave the hammer: a Mace does its work.
::::

::::note{#twin-blades-note-bastille-1-ship for=10-bastille-1-ship}
Don't skip this. The **Scimitar** in the cave completes your pair for the rest of the game.
::::

::::note{#twin-blades-note-bastille-2-sentinels for=11-bastille-2-sentinels}
The **Mace** in both hands, with the **Gold Pine Resin**. It hits both their weaknesses.
::::

::::note{#twin-blades-note-belfry-luna-gargoyles for=12-belfry-luna-gargoyles}
The **Mace** in both hands. Blades do less here.
::::

::::note{#twin-blades-note-copse-1-caves for=14-copse-1-caves}
Take the **Mace**. Later you use two of them together.
::::

::::note{#twin-blades-note-purgatory-chariot for=15-purgatory-chariot}
The **Scimitars**. Blunt hits do less here.

:::plan
One double swing after each breath or charge.
:::
::::

::::note{#twin-blades-note-skeleton-lords-boss for=16-skeleton-lords-boss}
The **Mace** in both hands. Blunt hits do half as much again.
::::

::::note{#twin-blades-note-harvest-valley-giants for=17-harvest-valley-giants}
One **Titanite Chunk** for each **Scimitar**: both to +7, if they are at +6.
::::

::::note{#twin-blades-note-earthen-peak-covetous for=18-earthen-peak-covetous}
The **Scimitars**. It is weak to blades, and blunt hits do little.
::::

::::note{#twin-blades-note-earthen-peak-mytha for=18-earthen-peak-mytha}
The **Mace** does a little more than your blades here. The Scimitars also work.
::::

::::note{#twin-blades-note-iron-keep-1-smelter for=19-iron-keep-1-smelter}
Blades do a little less than usual here, the **Mace** a little more. Take it if the pair drains you.
::::

::::note{#twin-blades-note-iron-keep-2-king for=20-iron-keep-2-king}
The **Mace** does more than your blades here.

:::plan
Hit the resting hand twice, then move.
:::
::::

::::note{#twin-blades-note-town-2-gilligan for=21-town-2-gilligan}
Leave the **Melu Scimitar** in the bag. There is only one, and it needs a partner.
::::

::::note{#twin-blades-note-shaded-ruins-pots for=23-shaded-ruins-pots}
The **Boltstone** is yours: lightning for the first **Scimitar** at the end of this part.
::::

::::note{#twin-blades-note-rosabeth-vengarl for=24-rosabeth-vengarl}
Missed the Scimitar under the lift? He sells one for 7,500.
::::

::::note{#twin-blades-note-tseldora-1-congregation for=26-tseldora-1-congregation}
Your **Scimitars**. The lightning one is right for the casters.
::::

::::note{#twin-blades-note-tseldora-2-crystals for=27-tseldora-2-crystals}
Share the three chunks between the **Scimitars**. Keep the **Slab** for the first one that reaches +9.
::::

::::note{#twin-blades-note-tseldora-2-freja for=27-tseldora-2-freja}
The two **Maces**. Lightning is weak here.

:::plan
One double swing on the head after each bite.
:::
::::

::::note{#twin-blades-note-black-gulch-rotten for=30-black-gulch-rotten}
The **Scimitars**. Slashes and lightning both do more, blunt hits less.
::::

::::note{#twin-blades-note-castle-1-riders for=32-castle-1-riders}
The lightning **Scimitars**. It is a real weakness here.

:::plan
Hurt the walking one until the archer jumps down.
:::
::::

::::note{#twin-blades-note-castle-2-prep for=33-castle-2-prep}
Bring the two **Maces**, not the lightning blades.
::::

::::note{#twin-blades-note-castle-2-mirror for=33-castle-2-mirror}
The two **Maces**. Lightning does almost nothing.

:::plan
The planted shield is your longest opening. Swing until your stamina is nearly gone.
:::
::::

::::note{#twin-blades-note-crypt-velstadt for=35-crypt-velstadt}
The lightning **Scimitars**.

:::plan
Spend your whole green bar while he kneels.
:::
::::

::::note{#twin-blades-note-crypt-return for=35-crypt-return}
Buy the last chunk from Chloanne for 6,000. It finishes the second **Scimitar**, with a Slab.
::::

::::note{#twin-blades-note-throne-guards-boss for=39-throne-guards-boss}
The lightning **Scimitars** for both.
::::

::::note{#twin-blades-note-dark-chasm-boss for=41-dark-chasm-boss}
The lightning **Scimitars**. It is the only weak point.
::::

::::note{#twin-blades-note-borrowed-stats-second for=42-borrowed-stats-second}
At level 110, change back to Vigor **35**, Endurance **24**, Vitality **16**, Attunement 6, Strength **18**, Dexterity **27**, Adaptability **24**, Intelligence 8, Faith 5. Never go below 18 Strength and 24 Dexterity, or your pairs fall apart.
::::

::::note{#twin-blades-note-shulva-2-sinh for=44-shulva-2-sinh}
The lightning **Scimitars**, with the **Maces** as your second set when they wear down.
::::

::::note{#twin-blades-note-shulva-3-boss for=45-shulva-3-boss}
The **Maces** for the armoured one, who shrugs off lightning. The Scimitars for the other two.
::::

::::note{#twin-blades-note-brume-2-fume for=47-brume-2-fume}
Your pair is fine, but your gaps are short.

:::plan
One double swing, never two.
:::
::::

::::note{#twin-blades-note-brume-3-demon for=48-brume-3-demon}
The lightning **Scimitars**. It is a real weakness here.
::::

::::note{#twin-blades-note-brume-3-alonne for=48-brume-3-alonne}
Your pair is fine.

:::plan
One double swing after the slide, never two.
:::
::::

::::note{#twin-blades-note-eleum-3-king for=51-eleum-3-king}
The lightning **Scimitars**. You don't need a resin.
::::

::::note{#twin-blades-note-smithing-stones for=57-smithing-stones}
Pick a **Scimitar** that isn't at +10 yet. If both are, take a Mace.
::::

::::note{#twin-blades-note-throne-nashandra for=58-throne-nashandra}
The lightning **Scimitars**. They are right for both fights here.
::::

::::note{#twin-blades-note-throne-aldia for=58-throne-aldia}
The lightning **Scimitars**: slashes and lightning are both weaknesses.

:::plan
One double swing as soon as the coat of fire goes out.
:::
::::

::::note{#twin-blades-note-before-ng-fume for=59-before-ng-fume}
The same answer as last time: the pair, one double swing for each opening.
::::

::::note{#twin-blades-note-r2-start-pursuer for=60-r2-start-pursuer}
The lightning **Scimitars** now, not the Mace.
::::

::::note{#twin-blades-note-r2-start-dragonrider for=60-r2-start-dragonrider}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r2-wharf-gargoyles for=61-r2-wharf-gargoyles}
The two **Maces**.
::::

::::note{#twin-blades-note-r2-copse-chariot for=63-r2-copse-chariot}
The lightning **Scimitars**, not the Maces. The ring it drops goes on at once.
::::

::::note{#twin-blades-note-r2-copse-lords for=63-r2-copse-lords}
The two **Maces**.
::::

::::note{#twin-blades-note-r2-peak-covetous for=64-r2-peak-covetous}
The **Scimitars**. He resists their lightning, but blades still beat the Maces.
::::

::::note{#twin-blades-note-r2-peak-mytha for=64-r2-peak-mytha}
The two **Maces**. She resists the lightning your blades have now.
::::

::::note{#twin-blades-note-r2-keep-smelter for=65-r2-keep-smelter}
The two **Maces**.
::::

::::note{#twin-blades-note-r2-keep-king for=65-r2-keep-king}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r2-woods-congregation for=66-r2-woods-congregation}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r2-woods-freja for=66-r2-woods-freja}
The two **Maces** on the heads.
::::

::::note{#twin-blades-note-r2-gutter-rotten for=67-r2-gutter-rotten}
The lightning **Scimitars**, not the Maces.
::::

::::note{#twin-blades-note-r2-castle-pursuers for=68-r2-castle-pursuers}
The lightning **Scimitars**.

:::plan
One double swing at the nearer one, then move. A second swing leaves no stamina for the other.
:::
::::

::::note{#twin-blades-note-r2-castle-riders for=68-r2-castle-riders}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r2-castle-mirror for=68-r2-castle-mirror}
The two **Maces**. Lightning is wasted.
::::

::::note{#twin-blades-note-r2-crypt-velstadt for=69-r2-crypt-velstadt}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r2-tower-depths-fume for=71-r2-tower-depths-fume}
One double swing for each opening.
::::

::::note{#twin-blades-note-r2-throne-guards for=72-r2-throne-guards}
The lightning **Scimitars** for both.
::::

::::note{#twin-blades-note-r2-throne-nashandra for=72-r2-throne-nashandra}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r2-throne-aldia for=72-r2-throne-aldia}
The lightning **Scimitars**, never the Maces.
::::

::::note{#twin-blades-note-r3-coast-dragonrider for=73-r3-coast-dragonrider}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r3-keep-1-lords for=75-r3-keep-1-lords}
The two **Maces**.
::::

::::note{#twin-blades-note-r3-keep-1-covetous for=75-r3-keep-1-covetous}
The **Scimitars**, not the Maces.
::::

::::note{#twin-blades-note-r3-keep-1-mytha for=75-r3-keep-1-mytha}
The two **Maces**.
::::

::::note{#twin-blades-note-r3-keep-2-king for=76-r3-keep-2-king}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r3-woods-chapel for=77-r3-woods-chapel}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r3-woods-freja for=77-r3-woods-freja}
The two **Maces** on the heads.
::::

::::note{#twin-blades-note-r3-gutter-rotten for=78-r3-gutter-rotten}
The lightning **Scimitars**, not the Maces.
::::

::::note{#twin-blades-note-r3-king-road-riders for=82-r3-king-road-riders}
The lightning **Scimitars**.
::::

::::note{#twin-blades-note-r3-king-road-mirror for=82-r3-king-road-mirror}
The two **Maces**.
::::

::::note{#twin-blades-note-r3-king-velstadt for=82-r3-king-velstadt}
The lightning **Scimitars**.
::::

:::step{#twin-blades-shortswords kind=prep priority=recommended est=4m after=03-forest-1-river before=04-forest-2 at="Cardinal Tower bonfire" learn="hb:02-combat#two-weapons-at-once" grants="The two-weapon stance from the first area" ifSkipped="You fight with one Scimitar until the Lost Bastille"}
### Pair your two Shortswords
1. You now own **two Shortswords**: the one you started with and the one from the tower's upper wall.
2. At your next visit to the Emerald Herald, raise **Strength to 11**. Your 16 Dexterity is already enough.
3. Put one in each hand and **hold Y** until your stance changes.
4. Practise on the first hollows: **LB** once, step back, let the green bar fill.
5. Don't upgrade them. All shards go into the **Scimitar**.

Done when: **LB** swings both Shortswords.
:::

:::step{#twin-blades-scimitars kind=prep priority=required est=8m after=10-bastille-1-ship before=11-bastille-2 at="McDuff's Workshop" learn="hb:05-upgrades#materials" grants="Your pair for the rest of the game"}
### Raise two Scimitars together
You need the **Scimitar from under the lift**, so don't skip that step.

1. Raise **Dexterity to 24**. Strength 11 is enough.
2. Bring the new Scimitar to **+3**. The pair takes 12 Titanite Shards in all, and the route has given you exactly twelve. Lenigrast sells more for 800 each.
3. Then both to **+6**: 12 Large Titanite Shards. You find seven up to the end of this phase. The other five cost **12,500** from McDuff. Raise both step by step, not one far ahead.
4. **Skipped the second Scimitar?** Buy two **Falchions** from Lenigrast for 1,200 each. They need 14 Strength and 20 Dexterity together. Never infuse those: on paper it adds nothing to a Falchion.

Done when: **LB** swings both Scimitars and both are **+3** or better.
:::

:::step{#twin-blades-lightning-one kind=prep priority=recommended est=5m after=23-shaded-ruins-straid before=26-tseldora-1 at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="About 40% more damage on one blade, on paper" ifSkipped="Both blades wait until your next visit to Targray"}
### Put lightning on the first Scimitar
1. You are in the Bastille already. Bring the **Boltstone** from the crystal lizard and 2,000 souls to **McDuff**.
2. Infuse one Scimitar. The two still pair.
3. Share your **Titanite Chunks**: one for +7, two for +8, three for +9. You have about four, so take one blade to +8 and the other to +7.

The lizard got away, or you have **9,000 souls** to spare for the second blade? **Targray** in the Blue Cathedral sells the stone for **7,000** once you join him with the **Token of Fidelity** from [Huntsman's Copse](step:14-copse-1-token). Joining now costs you nothing. Otherwise you buy it later.

Done when: one Scimitar does lightning damage.
:::

:::step{#twin-blades-maces kind=prep priority=recommended est=6m after=26-tseldora-1 before=27-tseldora-2-freja at="Lenigrast, in Majula" learn="hb:05-upgrades#what-to-upgrade-first" grants="A blunt pair for the bosses that resist lightning" ifSkipped="The Scimitars still work on those bosses, only slower"}
### Raise a pair of Maces
1. One **Mace** lay in the Copse caves. Lenigrast sells the second for **1,200** (or both, if you passed the cave).
2. Raise **Strength to 18**. Your Dexterity is enough. Below 18, use one Mace in both hands.
3. Take both to **+3**: 12 Titanite Shards. Use what you found in the Copse and Harvest Valley, and buy the rest from Chloanne at 1,000.
4. **+6** needs 12 Large Titanite Shards more. Use the ones you've found, and buy the rest at 2,500 when you can spare it.
5. Leave them **without an element**.

Done when: both Maces are **+3**, or one is and you hold it in both hands.
:::

:::step{#twin-blades-lightning-two kind=prep priority=required est=8m after=31-exiles-sentinels before=32-castle-1 at="Targray, then McDuff's Workshop bonfire" learn="hb:05-upgrades#infusions" grants="Lightning on both blades"}
### Put lightning on the second Scimitar
1. You belong to **Targray's** covenant now, so his shop is open. Buy a **Boltstone** for **7,000** souls. Buy two if you have none.
2. Travel to **McDuff's Workshop** and infuse the second Scimitar: 2,000 souls.
3. Spend the chunks. Up to here the route has given about **eleven**, and the pair needs **twelve**: take one to +9 and the other to +8.
4. Use a **Titanite Slab** on the first one: **+10**. You own four by now, so the second blade's is safe.
5. After :spoiler[Velstadt], buy the missing chunk from Chloanne for 6,000 and finish the second.

Done when: both Scimitars do lightning damage and one is **+10**, or as high as your chunks allow.
:::
