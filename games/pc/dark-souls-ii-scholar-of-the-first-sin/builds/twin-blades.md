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

::::bracket{#twin-blades-b-12-24 stage=early levels="12–24"}
- **Attributes:** Strength **11** first, for two Shortswords. Then Vigor 10, Adaptability 10.
- **Gear check:** two Shortswords in the stance, Scimitar +2 or +3.
::::

::::bracket{#twin-blades-b-25-38 stage=early levels="25–38"}
- **Attributes:** Vigor **15**, Intelligence 8 (every character needs it at the Wharf), then Dexterity **24**.
- **Gear check:** Scimitar +3 and the Chloranthy Ring.
::::

::::bracket{#twin-blades-b-39-50 stage=mid levels="39–50"}
- **Attributes:** Adaptability **14** (Agility 92), Vigor 18, Endurance 10, Vitality 7.
- **Gear check:** two Scimitars, both +3 or better, and a Mace.
::::

::::bracket{#twin-blades-b-51-70 stage=mid levels="51–70"}
- **Attributes:** Adaptability **20** (Agility 96), Vigor 25, Endurance 16, Vitality 8.
- **Gear check:** both Scimitars +6.
::::

::::bracket{#twin-blades-b-71-84 stage=mid levels="71–84"}
- **Attributes:** Strength **18** for two Maces. Endurance 20, Vitality 11.
- **Gear check:** both Scimitars +8 or better, one with lightning. Two Maces +3.
::::

::::bracket{#twin-blades-b-85-110 stage=late levels="85–110"}
- **Attributes:** Vigor **35**, Adaptability 24 (Agility 99), Endurance 24, Vitality 16, Dexterity 27.
- **Gear check:** lightning on both Scimitars, one of them +10. Two Maces +6.
- **Borrowed stats:** at level 110, change back to exactly this: Vigor 35, Endurance 24, Vitality 16, Attunement 6, Strength 18, Dexterity 27, Adaptability 24, Intelligence 8, Faith 5.
::::

::::bracket{#twin-blades-b-111-135 stage=late levels="111–135"}
- **Attributes:** Vigor 40, Endurance **28**, Vitality 22, Strength 22, Dexterity 33.
- **Gear check:** both Scimitars +10, Third Dragon Ring.
- **Borrowed stats:** at level 135, change back to Vigor 40, Endurance 28, Vitality 22, Attunement 6, Strength 22, Dexterity 33, Adaptability 24, Intelligence 8, Faith 5. In between, never go below 18 Strength and 24 Dexterity.
::::

::::bracket{#twin-blades-b-136-150 stage=late levels="136–150"}
- **Attributes:** Vigor 48, Dexterity **40**.
- **Gear check:** the Drangleic pieces and all weapons, under 70% load.
::::

::::bracket{#twin-blades-b-151-170 stage=late levels="151 and up"}
- **Attributes:** Adaptability **32** (Agility 105), Faith 15 for a little more lightning, Vigor 50.
- **Gear check:** the +2 rings from the second playthrough: Chloranthy, Royal Soldier's and Blades.
::::

::::loot{#twin-blades-loot-1 from=00-setup to=05-heide}
- **Look for:** Titanite Shards. **Only the Scimitar** gets them. The Shortswords stay as they are.
- **Equip if found:** the second **Shortsword**, [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), Short Bow.
- **Swap when:** you have 11 Strength. Then try the pair at once.
::::

::::loot{#twin-blades-loot-2 from=06-wharf to=09-pursuer}
- **Look for:** Titanite Shards. Keep every one for the second Scimitar.
- **Equip if found:** [Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring), [Ring of Blades](db:rings/ring-ring-of-blades). Keep the **Drangleic** gear for later.
- **Swap when:** nothing yet. Leave the Bandit Axe and the Greatsword.
::::

::::loot{#twin-blades-loot-3 from=10-bastille-1 to=16-skeleton-lords}
- **Look for:** the second **Scimitar**, then Large Titanite Shards: **12** for the pair.
- **Equip if found:** the Scimitar under the lift, the **Mace** in the Copse caves.
- **Swap when:** you have 24 Dexterity and both Scimitars. Drop the Shortswords then.
::::

::::loot{#twin-blades-loot-4 from=17-harvest-valley to=22-shaded-woods}
- **Look for:** Titanite Chunks and Slabs. You need **12 chunks and 2 slabs** for the pair.
- **Equip if found:** [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1).
- **Swap when:** nothing. The Melu Scimitar is a single copy and needs a partner. Leave it.
::::

::::loot{#twin-blades-loot-5 from=23-shaded-ruins to=31-exiles}
- **Look for:** **Boltstones**. One comes from a crystal lizard, the second from a shop.
- **Equip if found:** [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Second Dragon Ring](db:rings/ring-second-dragon-ring).
- **Swap when:** a boss resists lightning. That is what the Maces are for.
::::

::::loot{#twin-blades-loot-6 from=32-castle-1 to=41-dark-chasm}
- **Look for:** the last chunk for the second Scimitar. Chloanne sells them after :spoiler[Velstadt].
- **Equip if found:** [Royal Soldier's Ring+1](db:rings/ring-royal-soldiers-ring-plus-1), [Third Dragon Ring](db:rings/ring-third-dragon-ring).
- **Swap when:** your Vitality reaches 16. The Drangleic pieces then fit under 70%.
::::

::::loot{#twin-blades-loot-7 from=42-borrowed-stats to=59-before-ng}
- **Look for:** nothing you must have. The DLC hands out more slabs and chunks for the Maces.
- **Equip if found:** [Stone Ring](db:rings/ring-stone-ring). It helps light blades stagger enemies. It replaces the Royal Soldier's Ring if your load allows it.
- **Swap when:** a DLC knight won't flinch. Use the Maces or the Stone Ring.
::::

::::loot{#twin-blades-loot-8 from=60-r2-start to=72-r2-throne}
- **Look for:** the +2 rings the route collects.
- **Equip if found:** [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2), [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2), [Royal Soldier's Ring+2](db:rings/ring-royal-soldiers-ring-plus-2).
- **Swap when:** each ring replaces its older version. The first one does the most for you.
::::

::::loot{#twin-blades-loot-9 from=73-r3-coast to=85-dragon-scales}
- **Look for:** Sunlight Medals and Awestones for the route, not gear.
- **Equip if found:** nothing new. Your weapons and rings are finished.
- **Swap when:** a farm asks for item discovery gear. Put your own set back on for the bosses.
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
