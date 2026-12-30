---
id: twin-blades
title: "Twin blades"
summary: "Two light swords swung together, and no shield. Quick to start: the first pair comes together in the Forest. This overhaul cut paired hits, so it is the weaker choice against bosses. Pick it for its speed."
online: "About level 60, with two lightning Scimitars"
sources:
  - { title: "Seeker of Fire 2: the mod page. No published build was found for this pair, so the plan is worked out from the game's files", url: "https://www.nexusmods.com/darksouls2/mods/978" }
  - { title: "Power Stance: the rule for two weapons and which ones pair. Unmodded game", url: "https://darksouls2.wiki.fextralife.com/Power_Stance" }
stages:
  - { id: early, title: "Two Uchigatanas", from: "level 5" }
  - { id: mid,   title: "Two Scimitars",   from: "level 45" }
  - { id: late,  title: "Twin lightning",  from: "level 66" }
goals:
  - id: twin-blades-str-14
    kind: other
    target: "Strength 14 and Dexterity 18"
    by: "05-forest-3"
    steps: [twin-blades-katanas]
    unlocks: "Two **Uchigatanas** together"
  - id: twin-blades-dex-24
    kind: other
    target: "Dexterity 24"
    by: "12-bastille-1"
    steps: [twin-blades-scimitars]
    unlocks: "Two **Scimitars** together, your pair for the whole game"
  - id: twin-blades-hammer-3
    kind: item
    target: "**Craftsman's Hammer +3**"
    by: "14-belfry-luna"
    steps: [twin-blades-hammer]
    unlocks: "An answer to bosses that shrug off blades or lightning"
  - id: twin-blades-boltstones
    kind: item
    target: "**2 Boltstones**"
    by: "25-rosabeth"
    steps: [twin-blades-boltstone, twin-blades-lightning]
    unlocks: "Lightning on both Scimitars"
gear:
  - slot: Main pair
    tiers:
      - { stage: early, item: "Two **Uchigatanas** (together 14 Strength, 18 Dexterity)", via: "You start with one. The other lies in the [Forest](step:04-forest-2-locked-wing), in the wing behind the mist", fallback: "Your one Uchigatana in both hands" }
      - { stage: mid, item: "Two **Scimitars** (together 11 Strength, 24 Dexterity)", via: "McDuff sells them for [1,200 each](step:twin-blades-scimitars)", fallback: "The two Uchigatanas" }
      - { stage: late, item: "Two lightning **Scimitars**, +7 to +10", via: "step:twin-blades-lightning", fallback: "One with lightning and one plain" }
  - slot: Blunt weapon
    tiers:
      - { stage: early, item: "None needed", via: "No trip needed", fallback: "A Mace from Lenigrast, 1,200 souls (12 Strength)" }
      - { stage: mid, item: "**Craftsman's Hammer +3** in both hands (20 Strength, or 10 in both hands; 10 Dexterity)", via: "step:twin-blades-hammer", fallback: "The hammer at +2" }
      - { stage: late, item: "**Craftsman's Hammer +4**, then +5", via: "step:twin-blades-ten", fallback: "The hammer at +3" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "**Short Bow** (7 Strength, 12 Dexterity)", via: "step:02-majula-loot", fallback: "Throwing knives and firebombs" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The Foot Soldier armour and shoes you start in (9.4 weight)", via: "You start in it", fallback: "Nothing else fits yet" }
      - { stage: mid, item: "**Faraam** body and boots (19.3 weight), once you have 12 Vitality", via: "step:01-betwixt-cave-2", fallback: "Your starting armour" }
      - { stage: late, item: "The whole **Faraam** set (30.2 weight)", via: "step:01-betwixt-cave-2", fallback: "Body and boots only" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Ring of Binding](db:rings/ring-ring-of-binding) and [Covetous Silver Serpent Ring](db:rings/ring-covetous-silver-serpent-ring)", via: "step:01-betwixt-coffin", fallback: "Any ring you find" }
      - { stage: mid, item: "[Ring of Blades](db:rings/ring-ring-of-blades), [Havel's Ring](db:rings/ring-havels-ring), [Life Ring](db:rings/ring-life-ring), and the silver serpent for more souls", via: "[Bastille](step:12-bastille-1-yard) and [Majula](step:23-shaded-woods-life-ring)", fallback: "Ring of Binding" }
      - { stage: late, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring) first, then its +1, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Ring of Favor](db:rings/ring-ring-of-favor), [Life Ring+1](db:rings/ring-life-ring-plus-1)", via: "The route collects all of them", fallback: "[Havel's Ring](db:rings/ring-havels-ring) in any empty place" }
---

::::play{#twin-blades-play}
- **The idea:** a blade in each hand, both swung with one button. Start as a **Swordsman** and take the **Silvercat Ring** as your gift. It saves you 6,700 souls.
- **Hotbar:** the pair in the first place of each hand. The hammer second on the right, the Short Bow second on the left. Estus first in the items.
- **How to pair:** hold **Y** until your stance changes. Then **LB** swings both, **LT** is the heavy version, and **RB** still uses the right blade alone.
- **The rule:** you need **1.5 times** what the weapons ask for, in real Strength and Dexterity.
- **Positioning and defence:** you can't block in this stance. Roll late, to the side. Stay near **half** load: the roll goes further and stamina returns faster.
- **Watch out for:** stamina. Two double swings, then stop.
- **Honest warning:** this overhaul cut paired hits by about a fifth. On paper a double swing now does only about **a fifth more** than one of the blades held in both hands. In the original it was about half more. One big weapon hits about half again as hard per swing, and more on bosses that hate blunt hits. Nobody has played this exact plan, and the figures are our estimates.
- **Later playthroughs:** the same pair. Health and rolling matter more than damage.
::::

::::play{#twin-blades-play-early stage=early}
- **Hotbar:** Uchigatana right, held in both hands. Once you have the second one, one in each hand.
- **In a fight:** pull one enemy at a time. Let it miss, strike once or twice, roll away.
- **Bosses:** one clean double swing after each miss. If you run dry, tap **Y** and use one blade in both hands: it's cheaper and nearly as strong. The blades also make things bleed, but [the Pursuer](db:bosses/boss-fight-the-pursuer) is immune to that.
- **Watch out for:** groups. Without a shield, a corridor is your only wall.
::::

::::play{#twin-blades-play-mid stage=mid}
- **Hotbar:** Scimitars as the pair, hammer second.
- **In a fight:** step in behind the enemy's swing, two double swings at most, out again. Use **RB** alone to finish weak enemies.
- **Bosses for the blades:** [the big one in the Bastille](db:bosses/boss-fight-covetous-demon) is weak to them. :spoiler[The Lost Sinner, the Executioner's Chariot and Najka] take them well enough.
- **Bosses for the hammer:** [the Gargoyles](db:bosses/boss-fight-belfry-gargoyles) and :spoiler[the Skeleton Lords]. On the Gargoyles, in both hands, it does over half as much again as the pair on paper. :spoiler[Mytha] takes a little more from it too.
- **Either works:** :spoiler[Ornstein] resists lightning, so meet him before you infuse, as the route does.
- **Watch out for:** curse and poison areas, where you want one free hand for a torch. Tap **Y** to leave the stance first.
::::

::::play{#twin-blades-play-late stage=late}
- **Hotbar:** lightning Scimitars, hammer second.
- **In a fight:** two double swings, roll, breathe. With 24 Endurance and up you can afford a third on a staggered enemy.
- **Bosses for lightning:** :spoiler[the Rotten, the Song Demon, Darklurker, and one of the two Dragonriders]. Lightning also works, only not specially, on :spoiler[the Crystal Stallion, the Old Iron King, Sinh, the Burnt Ivory King, the Smelter Demon and Nashandra].
- **Bosses for the hammer:** :spoiler[the Ruin Sentinels] hate blunt hits, even more than lightning. :spoiler[The Mirror Knight] nearly ignores lightning. :spoiler[Freja and Velstadt] halve it. Hit :spoiler[Freja's] heads.
- **Close to equal:** :spoiler[the Prince of Alken and the Fume Knight] resist about half your lightning. Use whichever you time better, one swing at a time.
- **Keep the hammer away from:** :spoiler[Aldia]. He resists blunt hits. On paper your blades do over half as much again.
- **Watch out for:** fast bosses like :spoiler[Sir Alonne], who leave short gaps. Use one double swing, never two.
- **Later playthroughs:** your weapons now have lightning from the start. Take the hammer to :spoiler[Mytha, Ornstein, Freja and the Mirror Knight].
::::

::::bracket{#twin-blades-b-05-15 stage=early levels="5–15"}
- **Attributes:** Strength **14** and Dexterity **18**, for two Uchigatanas.
- **Gear check:** one Uchigatana at +1 or +2, load under 70%.
::::

::::bracket{#twin-blades-b-16-28 stage=early levels="16–28"}
- **Attributes:** Vigor **14**, and Intelligence **8**. Every character needs that at the Wharf.
- **Gear check:** two Uchigatanas in the stance, one of them +3.
::::

::::bracket{#twin-blades-b-29-44 stage=early levels="29–44"}
- **Attributes:** Vigor 20, Dexterity **24**, Endurance 12, Vitality 7.
- **Gear check:** one Uchigatana +3. Save every other shard.
::::

::::bracket{#twin-blades-b-45-55 stage=mid levels="45–55"}
- **Attributes:** Vigor **25**, Endurance 16, Vitality 9.
- **Gear check:** two Scimitars +3, then +6. Hammer +3.
::::

::::bracket{#twin-blades-b-56-65 stage=mid levels="56–65"}
- **Attributes:** Vigor **30**, Endurance 20, Vitality 10.
- **Gear check:** both Scimitars +6.
::::

::::bracket{#twin-blades-b-66-87 stage=late levels="66–87"}
- **Attributes:** Vigor **35**, Dexterity 33, Endurance 24, Vitality 14.
- **Gear check:** lightning on both Scimitars, both +7 or better. Hammer +4.
::::

::::bracket{#twin-blades-b-88-106 stage=late levels="88–106"}
- **Attributes:** Dexterity **40**, Vigor 40, Endurance 27, Vitality 18.
- **Gear check:** both Scimitars +9 or better, Chloranthy Ring and Ring of Blades+1.
::::

::::bracket{#twin-blades-b-107-125 stage=late levels="107–125"}
- **Attributes:** Endurance **32**, Vigor 44, Vitality 24, Strength 18.
- **Gear check:** both Scimitars +10, hammer +5, Ring of Favor.
- **Borrowed stats:** if you are level 125 there, change back to Vigor 44, Endurance 32, Vitality 24, Attunement 5, Strength 18, Dexterity 40, Adaptability 4, Intelligence 8, Faith 3.
::::

::::bracket{#twin-blades-b-126-142 stage=late levels="126–142"}
- **Attributes:** Faith **15** for a little more lightning, Strength 20 for the hammer in one hand, Vigor 47.
- **Gear check:** the whole Faraam set at about half load.
- **Borrowed stats:** at level 142, change back to Vigor 47, Endurance 32, Vitality 24, Attunement 5, Strength 20, Dexterity 40, Adaptability 4, Intelligence 8, Faith 15. In between, take the missing points from Faith first, then Vigor. During the trip, use the hammer in both hands: your starting stats are enough for it.
::::

::::bracket{#twin-blades-b-143-167 stage=late levels="143–167"}
- **Attributes:** Adaptability **20**, only to drink faster. Endurance 36, Vigor 50, Vitality 26.
- **Gear check:** all four late rings.
::::

::::bracket{#twin-blades-b-168-187 stage=late levels="168–187"}
- **Attributes:** Faith 25, Endurance 40, Vitality 30, Vigor 52.
- **Gear check:** nothing new.
::::

::::bracket{#twin-blades-b-188-208 stage=late levels="188 and up"}
- **Attributes:** Vigor 58, Dexterity 45, Vitality 35, Faith 30.
- **Gear check:** nothing new. You are finished.
::::

::::loot{#twin-blades-loot-1 from=00-setup to=06-town-1}
- **Look for:** Titanite Shards. Put **six** into one Uchigatana at most (+3).
- **Equip if found:** the second **Uchigatana**, the Short Bow, the Ring of Binding and the silver serpent.
- **Swap when:** you have 14 Strength and 18 Dexterity. Then try the pair at once.
::::

::::loot{#twin-blades-loot-2 from=07-pursuer to=11-town-2}
- **Look for:** Titanite Shards. Keep all of them. The new pair takes twelve.
- **Equip if found:** nothing new. The **Drangleic** armour is too heavy.
- **Swap when:** nothing yet.
::::

::::loot{#twin-blades-loot-3 from=12-bastille-1 to=18-skeleton-lords}
- **Look for:** Twinkling Titanite for the hammer, and **12 Large Titanite Shards** for the pair.
- **Equip if found:** two **Scimitars**, the **Craftsman's Hammer**, [Ring of Blades](db:rings/ring-ring-of-blades), [Havel's Ring](db:rings/ring-havels-ring).
- **Swap when:** both Scimitars are +3. Then the Uchigatanas go into the bag.
::::

::::loot{#twin-blades-loot-4 from=19-harvest-valley to=23-shaded-woods}
- **Look for:** Titanite Chunks. You need **12 Chunks and 2 Slabs** for the pair.
- **Equip if found:** [Life Ring](db:rings/ring-life-ring).
- **Swap when:** nothing. The **Melu Scimitar** is a single copy and needs a partner. Leave it.
::::

::::loot{#twin-blades-loot-5 from=24-shaded-ruins to=33-exiles}
- **Look for:** the second **Boltstone**, from the crystal lizard.
- **Equip if found:** nothing new. The **Moonlight Greatsword** needs Intelligence.
- **Swap when:** a boss shrugs off lightning. That is what the hammer is for.
::::

::::loot{#twin-blades-loot-6 from=34-amana-1 to=48-memories}
- **Look for:** the last Chunks, and five more Twinkling Titanite for the hammer. Brume Tower has plenty.
- **Equip if found:** [Chloranthy Ring](db:rings/ring-chloranthy-ring) at once, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1), [Ring of Favor](db:rings/ring-ring-of-favor).
- **Swap when:** the load reads under 70% with more Faraam pieces on. Half load is better still. The [Dexterity Ring](db:rings/ring-dexterity-ring) isn't worth a place.
::::

::::loot{#twin-blades-loot-7 from=49-shulva-1 to=67-before-ng}
- **Look for:** nothing you must have.
- **Equip if found:** [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1). The [Stone Ring](db:rings/ring-stone-ring) helps light blades stagger enemies, if a knight won't flinch.
- **Swap when:** nothing. A pair of **Berserker Blades** would need 27 Strength and 30 Stones. Skip it.
::::

::::loot{#twin-blades-loot-8 from=68-r2-start to=85-champion-seal}
- **Look for:** boss souls for the route, not gear.
- **Equip if found:** nothing new.
- **Swap when:** the boss card says it resists lightning: hammer.
::::

:::step{#twin-blades-katanas kind=prep priority=recommended est=5m after=04-forest-2-locked-wing before=05-forest-3 at="Majula" learn="hb:02-combat#two-weapons-at-once" grants="The two-weapon stance from the first area" ifSkipped="You fight with one Uchigatana in both hands, which is nearly as strong"}
### Pair your two Uchigatanas
1. You own **two Uchigatanas**: the one you started with and the one from the wing behind the mist.
2. Raise **Strength to 14** and **Dexterity to 18** with the Emerald Herald.
3. Put one in each hand and **hold Y** until your stance changes.
4. Practise on the first hollows: **LB** once, step back, let the green bar fill.
5. Give shards to **one** of them only. You replace both in the Lost Bastille.

**Didn't find the second?** Go on with one in both hands. McDuff sells it for 5,000, but by then you want Scimitars.

Done when: **LB** swings both, or you've decided to use one for now.
:::

:::step{#twin-blades-scimitars kind=prep priority=required est=8m after=12-bastille-1-mcduff before=12-bastille-1-yard at="McDuff's Workshop" learn="hb:05-upgrades#materials" grants="Your pair for the rest of the game"}
### Buy and raise two Scimitars
1. Raise **Dexterity to 24**. Your 14 Strength is more than enough.
2. Buy **two Scimitars** from McDuff, **1,200 souls** each. A metal chest close to the workshop holds one as well. Found it? Buy only one.
3. Bring both to **+3**: 12 Titanite Shards. The route has left you about ten, and McDuff sells ten more. It costs about 1,800 souls of work for each blade.
4. Put one in each hand and hold **Y**.

**Why not keep the Uchigatanas?** You can. On paper they hit about 7% harder and make enemies bleed. The Scimitars weigh **7** less as a pair, so you roll further and tire less. If you prefer the Uchigatanas, skip the purchase and follow every later step with them.

Done when: **LB** swings both blades and both are **+3** or close to it.
:::

:::step{#twin-blades-hammer kind=prep priority=required est=4m after=12-bastille-1-shard before=13-bastille-2 at="McDuff's Workshop" learn="hb:05-upgrades#materials" grants="A strong answer to bosses that resist your blades"}
### Raise the Craftsman's Hammer
1. The hammer came from McDuff's own chests. In **both hands** it needs 10 Strength and 10 Dexterity, so you can use it now.
2. Give it your **Twinkling Titanite**: 1, then 2, then 3. Your blades never need that stone.
3. You have five or six by now. With five, stop at **+2** and finish it before the bell tower.
4. Hold it with **Y** and learn the swing. It is quick for a hammer and weighs only 3.
5. The boss of the next part resists blunt hits. Use your blades there.

Done when: the hammer is **+2** or **+3**.
:::

:::step{#twin-blades-six kind=prep priority=recommended est=5m after=19-harvest-valley-rest before=20-earthen-peak at="Lenigrast, in Majula" learn="hb:05-upgrades#materials" ifSkipped="Your damage falls behind, and two weak blades suffer more than one"}
### Bring both Scimitars to +6
1. The pair takes **12 Large Titanite Shards**. The route has given you up to twelve.
2. Short of some? **Chloanne** sells them for 2,500 each.
3. Raise both evenly, not one far ahead. An enemy's armour counts against each blade separately, so a weak one wastes your swing.

Done when: both Scimitars are **+6**, or as high as your stones allow.
:::

:::step{#twin-blades-boltstone kind=prep priority=recommended est=2m after=22-cathedral-targray before=22-cathedral-leave at="Targray, Cathedral of Blue" grants="The first of two Boltstones" ifSkipped="You must join him again later to buy it, or pay Chloanne 7,000"}
### Buy Targray's Boltstone
Do this while you are still a Blue Sentinel. He sells only to members.

1. Once you've joined, talk to **Targray** again and open his shop.
2. Buy the **Boltstone** for **4,000 souls**. He has only one.
3. Don't use it yet. The next one comes two parts later, and then you do both blades together.

Done when: you own one **Boltstone**.
:::

:::step{#twin-blades-lightning kind=prep priority=required est=10m after=24-shaded-ruins-straid before=25-rosabeth at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="About a quarter more on the status page. On an ordinary boss that is a tenth or less, on one weak to lightning about a fifth"}
### Put lightning on both Scimitars
1. You have one **Boltstone** from the [crystal lizard](step:24-shaded-ruins-pots) and one from [Targray](step:twin-blades-boltstone).
2. Didn't buy his? Warp to **The Blue Cathedral**. He trades only with members, but takes a former one back without a second token. Join, talk again and buy it for **4,000 souls**. You keep your ranks elsewhere.
3. Warp to **McDuff's Workshop**. Infuse both Scimitars, **2,000 souls** each.
4. Give each blade one **Titanite Chunk**: +7. You have about two.
5. Give the hammer four more **Twinkling Titanite** if you have them: +4. **Leave it plain.**

**The lizard got away?** Rest at **Shaded Ruins** and look again. If it's gone, infuse one blade now. Chloanne sells more for 7,000 after :spoiler[the Old Iron King].

Done when: both Scimitars do lightning damage, or one does and you know where the other stone comes from.
:::

:::step{#twin-blades-ten kind=prep priority=required est=8m after=44-captive-smith before=44-captive-levels at="McDuff's Workshop, Lost Bastille" learn="hb:05-upgrades#materials"}
### Finish both Scimitars and the hammer
1. The pair takes **12 Chunks** in all: 1, 2 and 3 for each blade. The route has given you up to fourteen. Chloanne sells more for 6,000. Did you raise them on the way? All the better.
2. Each blade takes a **Titanite Slab** for +10. You have one from Tseldora, one from the captive and one from a [chest in the castle](step:42-castle-2-moonlight). **Chloanne** sells another for 10,000.
3. Give the hammer its last **5 Twinkling Titanite**: **+5**. On paper one swing then does about four fifths of a double swing on ordinary bosses, and more than the pair wherever lightning is resisted.

Done when: both Scimitars are **+10** and the hammer is **+5**, or as high as your stones allow.
:::
