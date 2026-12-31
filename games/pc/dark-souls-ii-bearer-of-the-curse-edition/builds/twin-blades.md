---
id: twin-blades
title: "Twin blades"
summary: "Two light swords and no shield. You fight with a blade in each hand from the first hour. The real pair comes together in the Lost Bastille and gains lightning in the middle of the game."
online: "About level 36 with two Scimitars, in the Lost Bastille"
sources:
  - { title: "Sir Tiedemann: the finished stat target. Edition not stated, adapted to this overhaul", url: "https://darksouls2.wiki.fextralife.com/Sir+Tiedemann" }
  - { title: "Power Stance: the rule for swinging two weapons together", url: "https://darksouls2.wiki.fextralife.com/Power_Stance" }
stages:
  - { id: early, title: "Uchigatana and Scimitar", from: "level 12" }
  - { id: mid,   title: "Two Scimitars",           from: "level 36" }
  - { id: late,  title: "Twin lightning",          from: "level 88" }
goals:
  - id: twin-blades-dex-24
    kind: other
    target: "Strength 11 and Dexterity 24"
    by: "10-bastille-1"
    steps: [twin-blades-scimitars]
    unlocks: "Two Scimitars together, your pair for the whole game"
  - id: twin-blades-both-six
    kind: item
    target: "Both **Scimitars +6**"
    by: "19-earthen-peak-1"
    unlocks: "A pair that is equally strong in both hands"
  - id: twin-blades-str-18
    kind: other
    target: "Strength 18"
    by: "23-town-2"
    steps: [twin-blades-maces]
    unlocks: "Two Maces together, for bosses that resist lightning"
  - id: twin-blades-boltstones
    kind: item
    target: "**2 Boltstones**"
    by: "35-castle-1"
    steps: [twin-blades-lightning-one, twin-blades-lightning-two]
    unlocks: "Lightning on both Scimitars"
gear:
  - slot: Main pair
    tiers:
      - { stage: early, item: "**Uchigatana** (10 Strength, 16 Dexterity) right and **Scimitar** (7 Strength, 16 Dexterity) left", via: "You start with both", fallback: "The Scimitar in both hands" }
      - { stage: mid, item: "Two **Scimitars** (together 11 Strength, 24 Dexterity)", via: "You start with one. The other is under the [Bastille's lift](step:10-bastille-1-ship)", fallback: "McDuff sells Scimitars for 1,200 souls" }
      - { stage: late, item: "Two lightning **Scimitars**, +9 or +10", via: "step:twin-blades-lightning-two", fallback: "One with lightning and one plain" }
  - slot: Blunt weapon
    tiers:
      - { stage: early, item: "**Mace** in both hands (12 Strength, or 6 in both hands)", via: "Lenigrast sells it for 1,200", fallback: "The Scimitar" }
      - { stage: mid, item: "Two **Maces** (together 18 Strength, 8 Dexterity), without an element", via: "step:15-copse-1-caves", fallback: "One Mace in both hands" }
      - { stage: late, item: "Two **Maces**, +6 and then +10", via: "step:twin-blades-maces", fallback: "Two Maces +3" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "**Short Bow** (7 Strength, 12 Dexterity)", via: "step:04-mansion-smith", fallback: "Throwing knives" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The Falconer pieces you start in (16.7 weight)", via: "You start in them", fallback: "Hard Leather pieces from Maughlin" }
      - { stage: late, item: "**Drangleic** mail, gauntlets and leggings (28.3 weight)", via: "step:09-pursuer-armour", fallback: "The mail with light gloves and boots" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), [Ring of Binding](db:rings/ring-ring-of-binding), and the [Strength Ring](db:rings/ring-strength-ring) you start with until you have 10 Strength", via: "step:05-forest-2-dragon-ring", fallback: "Any ring you find" }
      - { stage: mid, item: "[Ring of Blades](db:rings/ring-ring-of-blades), later +1, [Chloranthy Ring](db:rings/ring-chloranthy-ring), First Dragon Ring, Life Ring", via: "[The Pursuer](step:09-pursuer-boss) and [the fog](step:25-shaded-ruins-rings)", fallback: "Ring of Binding until you have the Chloranthy Ring" }
      - { stage: late, item: "[Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Third Dragon Ring](db:rings/ring-third-dragon-ring), [Royal Soldier's Ring+1](db:rings/ring-royal-soldiers-ring-plus-1)", via: "[Drummond](step:45-memories-helm), [Shulva](step:48-shulva-1-ghosts) and [the castle](step:35-castle-1-statue-hall)", fallback: "[Second Dragon Ring](db:rings/ring-second-dragon-ring) and the plain Chloranthy Ring" }
---

::::play{#twin-blades-play}
- **The idea:** a blade in each hand and no shield. Start as a **Swordsman** with the **Estus Flask Shard**.
- **Hotbar:** the main pair in the first place of each hand. The Mace, later the pair of Maces, in the second. Estus first in the items.
- **Alternating:** press **RB, LB, RB, LB**. The swings follow each other faster than with one blade. You only need the normal Strength and Dexterity for each weapon.
- **The stance:** hold **Y** until your stance changes. Then **LB** swings both at once and **LT** is the heavy version. **RB** still uses the right blade alone.
- **The rule for the stance:** you need **1.5 times** what the weapons ask for, in real Strength and Dexterity. Holding one in both hands doesn't count.
- **Positioning and defence:** you can't block. Roll late, to the side. Your blades weigh 1.5 each, so stay near **half** load: the roll goes further and stamina returns faster.
- **Watch out for:** stamina. A double swing costs about twice as much as one blade. Two, then stop.
- **Honest warning:** this is one of the harder plans to learn. It is fragile early, and two weapons need twice the stones. Strength and Dexterity add little to these blades, so most levels go into staying alive. Nobody has played this exact plan. The figures are our estimates.
- **Later playthroughs:** the same pair and the +2 rings.
::::

::::play{#twin-blades-play-early stage=early}
- **Hotbar:** Uchigatana right, Scimitar left. The **Scimitar** gets your shards, because it stays with you. Hold it in both hands when you want one safe, stronger hit.
- **In a fight:** pull one enemy at a time. Let it miss, press **RB, LB**, roll away.
- **Bosses:** two alternating cuts after each miss. If you run dry, go back to one blade. :spoiler[The Pursuer and the Dragonrider] take a fifth more from blunt hits, so a plain **Mace** in both hands is as good there.
- **Watch out for:** groups. Without a shield, a corridor is your only wall.
- **Repairs:** the Uchigatana is thin and wears out first. Rest often.
::::

::::play{#twin-blades-play-mid stage=mid}
- **Hotbar:** Scimitars as the pair, Mace in both hands as the second choice, two Maces from Strength 18.
- **In a fight:** step in behind the enemy's swing, two double swings at most, out again. Use **RB** alone to finish weak enemies.
- **Bosses for the blades:** :spoiler[the Old Dragonslayer, the Lost Sinner, the Executioner's Chariot, the Covetous Demon, who is weak to blades, and Najka].
- **Bosses for the Mace:** :spoiler[the Ruin Sentinels, the Belfry Gargoyles and the Skeleton Lords] take a third to a half more from it. One Mace **+3** in both hands then does nearly as much as the pair, for less stamina.
- **Either works:** :spoiler[Mytha, the Smelter Demon, the Old Iron King, the rats and the Congregation].
- **Once a blade has lightning:** :spoiler[Freja] resists it. Bring the two Maces and hit her heads.
- **Watch out for:** curse and poison areas, where you want one free hand for a torch. Tap **Y** to leave the stance first.
::::

::::play{#twin-blades-play-late stage=late}
- **Hotbar:** lightning Scimitars, Maces second.
- **In a fight:** two double swings, roll, breathe. With 28 Endurance you can afford a third on a staggered enemy.
- **Bosses for the blades:** :spoiler[the Rotten, the twin Dragonriders, the Throne Watcher, the blue Smelter Demon, Nashandra and Aldia]. They are weak to lightning or to cuts, or resist blunt hits.
- **Bosses for the Maces:** :spoiler[the Mirror Knight] nearly ignores lightning: two Maces +6 do about half as much again. Use them on :spoiler[Velstadt], too.
- **Nearly equal at first:** :spoiler[the Throne Defender, the Giant Lord, the Fume Knight, the Burnt Ivory King and Varg, the armoured explorer,] resist lightning. With the Maces at +10, take the Maces.
- **No weakness:** :spoiler[the Demon of Song, the Guardian Dragon, Darklurker, Elana, Sinh, Sir Alonne, Vendrick, the Ancient Dragon, Aava and the two beasts of the Frigid Outskirts]. Use what you time better. :spoiler[Alonne and the Fume Knight] leave short gaps: one double swing, never two.
- **Second playthrough:** Maces for :spoiler[Mytha, Freja, the Mirror Knight, Velstadt and the Throne Defender]. Scimitars for :spoiler[the Chariot, the Covetous Demon, the Rotten and Aldia].
- **Honest note:** once the Maces are +10 they hit harder than the lightning Scimitars on most bosses. They also weigh and tire more, so it stays a matter of taste.
- **Watch out for:** a greedy third swing with an empty bar.
::::

::::bracket{#twin-blades-b-12-17 stage=early levels="12–17"}
- **Attributes:** Strength **10** first, for the Uchigatana in one hand. Then Vigor 8.
- **Gear check:** a blade in each hand, Scimitar +2.
::::

::::bracket{#twin-blades-b-18-26 stage=early levels="18–26"}
- **Attributes:** Intelligence **8**, which every character needs at the Wharf. Then Vigor **15** and Strength 11.
- **Gear check:** Scimitar +3 or better, First Dragon Ring and Life Ring on.
::::

::::bracket{#twin-blades-b-27-40 stage=mid levels="27–40"}
- **Attributes:** Dexterity **24** before the Bastille, at level 34. Then Vigor 18, Endurance 11.
- **Gear check:** two Scimitars in the stance, one +6 and one +3, and a Mace.
::::

::::bracket{#twin-blades-b-41-55 stage=mid levels="41–55"}
- **Attributes:** Endurance **18**, Vigor 22, Vitality 8.
- **Gear check:** second Scimitar +4 or better, Ring of Blades on.
::::

::::bracket{#twin-blades-b-56-70 stage=mid levels="56–70"}
- **Attributes:** Strength **18** for two Maces. Vigor 26, Endurance 20, Vitality 10.
- **Gear check:** both Scimitars +6.
::::

::::bracket{#twin-blades-b-71-87 stage=mid levels="71–87"}
- **Attributes:** Vigor **33**, Endurance 24, Vitality 16.
- **Gear check:** both Scimitars +8 or better, one with lightning. Two Maces +3 or better.
::::

::::bracket{#twin-blades-b-88-107 stage=late levels="88–107"}
- **Attributes:** Vigor **42**, Endurance 28, Vitality 20, Dexterity 27.
- **Gear check:** lightning on both Scimitars, both +9, then +10. Two Maces +6 and the Drangleic pieces.
::::

::::bracket{#twin-blades-b-108-121 stage=late levels="108–121"}
- **Attributes:** Vigor **50**, Vitality 23, Adaptability 9.
- **Gear check:** both Scimitars +10, Third Dragon Ring.
- **Borrowed stats, level 110:** change back to exactly this: Vigor 45, Endurance 28, Vitality 20, Attunement 6, Strength 18, Dexterity 27, Adaptability 6, Intelligence 8, Faith 5.
- **Borrowed stats, level 118:** the same, but Vigor 50 and Vitality 23. In between, raise Vigor first. Never go below 18 Strength and 24 Dexterity.
::::

::::bracket{#twin-blades-b-122-145 stage=late levels="122–145"}
- **Attributes:** Strength **27** for more damage with the Maces, Endurance 32, Adaptability 20 to drink faster.
- **Gear check:** Chloranthy Ring+2, Maces +9 or +10.
::::

::::bracket{#twin-blades-b-146-157 stage=late levels="146–157"}
- **Attributes:** Strength 35, Adaptability 24 for full drinking speed.
- **Gear check:** all four weapons and the Drangleic pieces, under 70% load.
::::

::::bracket{#twin-blades-b-158-172 stage=late levels="158–172"}
- **Attributes:** Strength **40**, Vitality 33.
- **Gear check:** both pairs +10.
::::

::::bracket{#twin-blades-b-173-205 stage=late levels="173–205"}
- **Attributes:** Endurance 40, Vitality 43, Faith 20 for a little more lightning.
- **Gear check:** Ring of Blades+2 and Royal Soldier's Ring+2 from the second playthrough.
::::

::::loot{#twin-blades-loot-1 from=00-setup to=05-forest-2}
- **Look for:** Titanite Shards. **Only the Scimitar** gets them. The Uchigatana stays as it is.
- **Equip if found:** [First Dragon Ring](db:rings/ring-first-dragon-ring), [Ring of Binding](db:rings/ring-ring-of-binding), Short Bow.
- **Swap when:** nothing yet. The mansion's Kurotetsu Katana asks for 14 Strength and 25 Dexterity, and the other weapons there are no partner for a Scimitar.
- **Keep:** the seven weapons from the mansion, for the collection.
::::

::::loot{#twin-blades-loot-2 from=06-heide to=09-pursuer}
- **Look for:** Titanite Shards. Once the Scimitar is +3, keep every one for its twin. The Large ones go into the first Scimitar.
- **Equip if found:** [Life Ring](db:rings/ring-life-ring), [Ring of Blades](db:rings/ring-ring-of-blades).
- **Swap when:** the [Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring) only if your load needs it. It shouldn't yet.
- **Keep:** the **Drangleic** pieces for later. Leave the Bandit Axe and the Zweihander.
::::

::::loot{#twin-blades-loot-3 from=10-bastille-1 to=14-cathedral}
- **Look for:** the second **Scimitar**, then Large Titanite Shards. About eight have turned up by now: six for the first blade, two for the second.
- **Equip if found:** the Scimitar under the lift.
- **Swap when:** you have 24 Dexterity and both Scimitars. Drop the Uchigatana then.
- **Keep:** every Large Titanite Shard after that, for the second blade.
::::

::::loot{#twin-blades-loot-4 from=15-copse-1 to=22-iron-keep-2}
- **Look for:** four more Large Titanite Shards, which bring the second blade to +6. Then **Titanite Chunks**: one in the Copse, two in the valley, two in Iron Keep. Share them: one for each blade's +7 first.
- **Equip if found:** the **Mace** in the Copse caves, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1).
- **Swap when:** the enemy is a skeleton. Take the Mace.
- **Leave:** the Melu Scimitar and other single curved swords. Your pair is already upgraded.
::::

::::loot{#twin-blades-loot-5 from=23-town-2 to=31-rat-tails}
- **Look for:** the **Boltstone** in the ruins, and seven more Chunks up to the end of Tseldora. The pair needs **twelve** in all, and the route names twelve.
- **Equip if found:** [Chloranthy Ring](db:rings/ring-chloranthy-ring). It does more for you than for anyone else.
- **Swap when:** a boss resists lightning. That is what the Maces are for.
- **Keep:** Large Titanite Shards for the Maces.
::::

::::loot{#twin-blades-loot-6 from=32-gutter to=39-crypt-2}
- **Look for:** two **Titanite Slabs**, one for each Scimitar: in the [castle](step:35-castle-1-golem) and in the [shrine](step:37-amana-old-room). Every Chunk you find now goes into the Maces.
- **Equip if found:** [Second Dragon Ring](db:rings/ring-second-dragon-ring), [Royal Soldier's Ring+1](db:rings/ring-royal-soldiers-ring-plus-1).
- **Swap when:** your Vitality reaches 16. The Drangleic pieces then fit under 70%.
- **Keep:** the second Boltstone, from Targray, for the second blade only.
::::

::::loot{#twin-blades-loot-7 from=40-captive to=47-borrowed-stats}
- **Look for:** Slabs and Chunks for the Maces. One Slab lies in the Dragon Shrine.
- **Equip if found:** [Third Dragon Ring](db:rings/ring-third-dragon-ring).
- **Swap when:** you have it. The Second Dragon Ring comes off.
- **Keep:** the spare Boltstone from the Dragon Aerie for the smith's achievement.
::::

::::loot{#twin-blades-loot-8 from=48-shulva-1 to=67-before-ng}
- **Look for:** the last stones for the Maces. The DLC hands out Slabs and Chunks.
- **Equip if found:** [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2). The [Stone Ring](db:rings/ring-stone-ring) from Undead Purgatory helps light blades stagger enemies. It can replace the Royal Soldier's Ring if your load allows it.
- **Swap when:** a DLC knight won't flinch. Use the Maces or the Stone Ring.
- **Keep:** both pairs. They carry over, lightning and all.
::::

::::loot{#twin-blades-loot-9 from=68-r2-start to=87-r3-king}
- **Look for:** the +2 rings the route collects.
- **Equip if found:** [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2), [Royal Soldier's Ring+2](db:rings/ring-royal-soldiers-ring-plus-2).
- **Swap when:** each ring replaces its older version. For a farm, put item discovery gear on, and your own set back on before a boss.
::::

:::step{#twin-blades-alternate kind=prep priority=recommended est=4m after=02-majula-level before=02-majula-well at="Majula" learn="hb:02-combat#two-weapons-at-once" grants="Two blades at once from the first hour" ifSkipped="You fight with one Scimitar until the Lost Bastille"}
### Fight with a blade in each hand
1. Hold the **Uchigatana** in the right hand and the **Scimitar** in the left. You start with both.
2. The Uchigatana asks for 10 Strength and you have 9. Wear the **Strength Ring** you start with, or raise **Strength to 10**.
3. Press **RB, LB, RB, LB** in turn. The swings flow into each other.
4. Practise on the pigs or in the Forest: two cuts, step back, let the green bar fill.
5. All shards go into the **Scimitar**, not the Uchigatana. You keep the Scimitar to the end.

Done when: neither weapon shows a red number, and you've tried the alternating swings.
:::

:::step{#twin-blades-scimitars kind=prep priority=required est=8m after=10-bastille-1-ship before=10-bastille-1-yard at="McDuff's Workshop" learn="hb:05-upgrades#materials,hb:02-combat#two-weapons-at-once" grants="Your pair for the rest of the game"}
### Pair two Scimitars
1. Travel to **Majula** and raise **Dexterity to 24** and **Strength to 11**. Then travel to **McDuff's Workshop**.
2. Take the **Scimitar** from under the lift, or buy one from McDuff for **1,200** souls.
3. Bring the new one to **+3** with six Titanite Shards. The workshop chest gave you five. Lenigrast sells more for 800 each.
4. The first Scimitar goes to **+6** and takes six Large Titanite Shards. If you've found eight, give one of the others to the second blade: **+4**.
5. The shops don't sell Large Titanite Shards yet, so don't wait for more. The second blade catches up in the valley.
6. **Hold Y** until your stance changes. **LB** swings both.
7. Travel back to **Exile Holding Cells** for the next step.

Done when: **LB** swings both Scimitars and both are **+3** or better.
:::

:::step{#twin-blades-maces kind=prep priority=recommended est=6m after=23-town-2-maughlin before=23-town-2-upgrade at="Lenigrast, in Majula" learn="hb:05-upgrades#what-to-upgrade-first" grants="A blunt pair for the bosses that resist lightning" ifSkipped="The Scimitars still work on those bosses, only slower"}
### Raise a pair of Maces
1. One **Mace** lay in the Copse caves. Lenigrast sells the second for **1,200**, or both if you passed the cave.
2. Raise **Strength to 18**. Your Dexterity is enough. Below 18, use one Mace in both hands.
3. Take both to **+3**: 12 Titanite Shards. Use those from the Copse and the valley, and buy the rest. **Chloanne** has ten at 400 each, Lenigrast any number at 800.
4. **+6** needs 12 Large Titanite Shards more. Use what you find in the next regions. Buying them all would cost 48,000 souls, so don't.
5. Leave them **without an element**.

Done when: both Maces are **+3**, or one is and you hold it in both hands.
:::

:::step{#twin-blades-lightning-one kind=prep priority=recommended est=5m after=25-shaded-ruins-straid before=26-rosabeth at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="About a quarter more on one blade's status page, a little under a tenth more on a boss without a weakness" ifSkipped="Both blades wait until you join Targray"}
### Put lightning on the first Scimitar
1. You are in the Bastille already. Bring **McDuff** the **Boltstone** from the crystal lizard and 2,000 souls.
2. Infuse one Scimitar. The two still pair.
3. Share your **Titanite Chunks**. The route has named six: three for each blade makes both **+8**.
4. The lizard got away? Rest at **Shaded Ruins** and look again. Otherwise buy two stones when you join Targray, some parts from now.

Done when: one Scimitar does lightning damage.
:::

:::step{#twin-blades-lightning-two kind=prep priority=recommended est=6m after=34-exiles-sentinels before=34-exiles-old-souls at="Targray, then McDuff's Workshop bonfire" learn="hb:05-upgrades#infusions" grants="Lightning on both blades" ifSkipped="One blade stays plain. On most bosses you lose only a few hits in a hundred"}
### Put lightning on the second Scimitar
1. You belong to **Targray's** covenant now, so his shop is open. Buy a **Boltstone** for **7,000** souls. Buy two if you have none.
2. Travel to **McDuff's Workshop** and infuse the second Scimitar: 2,000 souls.
3. Spend your **Titanite Chunks**: both blades to **+9**. That takes twelve in all from +6. Missing one? Chloanne sells them for 12,000.
4. The last level of each takes a **Titanite Slab**. McDuff gives you one once you've paid him 14,000 souls for work, so let him do it all. You find two more in the king's castle and in the shrine behind it.

Done when: both Scimitars do lightning damage and have taken your Chunks.
:::
