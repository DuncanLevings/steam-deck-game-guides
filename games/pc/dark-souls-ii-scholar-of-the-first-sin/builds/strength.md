---
id: strength
title: "Strength"
summary: "One huge sword, one heavy hit at a time. Simple to learn and slow to swing. It starts at No-man's Wharf and is at its best after the Gutter."
online: "Level 21 with the Greatsword from No-man's Wharf"
sources:
  - { title: "Mugenjura's Strength is Stronk: the level 150 target. Edition not stated", url: "https://darksouls2.wiki.fextralife.com/Mugenjura's_Strength_is_Stronk_Build" }
  - { title: "The Strength Cleric starting guide: ideas for the opening. Scholar edition", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=510006833" }
  - { title: "Power Stance: the rule and which weapons pair", url: "https://darksouls2.wiki.fextralife.com/Power_Stance" }
stages:
  - { id: early, title: "Learning the big sword", from: "level 13" }
  - { id: mid,   title: "Sword of lightning",     from: "level 51" }
  - { id: late,  title: "Two giants at once",     from: "level 116" }
goals:
  - id: strength-str-14
    kind: other
    target: "Strength 14 and Dexterity 10"
    by: "06-wharf"
    unlocks: "Swinging the **Greatsword** with both hands"
  - id: strength-greatsword-6
    kind: item
    target: "**Greatsword +6**"
    by: "11-bastille-2"
    steps: [strength-first-greatsword, strength-bastille]
    unlocks: "A weapon that carries you to the Gutter"
  - id: strength-str-28
    kind: other
    target: "Strength 28"
    by: "32-castle-1"
    unlocks: "Holding the Greatsword or the **Great Club** in one hand"
  - id: strength-great-club
    kind: item
    target: "**Great Club +8** or better"
    by: "33-castle-2"
    steps: [strength-club]
    unlocks: "A strong answer to bosses that shrug off lightning"
  - id: strength-str-42
    kind: other
    target: "Strength 42 and Dexterity 15"
    by: "53-bell-watch-1"
    unlocks: "Swinging the Greatsword and the Great Club together"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "Fire **Longsword** (10 Strength, 9 Dexterity), then the **Greatsword** (28 Strength, or 14 in both hands; 10 Dexterity)", via: "The Longsword is in the [burning cave](step:03-forest-1-sword), the Greatsword [above the harbour](step:06-wharf-emit-force)", fallback: "Your starting Broadsword" }
      - { stage: mid, item: "**Greatsword** with lightning, +6 to +10", via: "step:strength-lightning", fallback: "The Greatsword without lightning" }
      - { stage: late, item: "Lightning **Greatsword +10**", via: "step:strength-lightning", fallback: "The same sword at +9" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "**Craftsman's Hammer** (20 Strength, or 10 in both hands; 10 Dexterity)", via: "step:10-bastille-1-mcduff", fallback: "Large Club (26 Strength, or 13 in both hands), from [Belfry Luna](step:12-belfry-luna-door)" }
      - { stage: mid, item: "**Great Club** (28 Strength, or 14 in both hands), without an element", via: "step:29-gutter-bottom", fallback: "Craftsman's Hammer +2 or better" }
      - { stage: late, item: "**Great Club +10**", via: "step:strength-club", fallback: "Great Club +8" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "**Light Crossbow** (13 Strength, 4 Dexterity)", via: "McDuff sells one for 1,500 souls", fallback: "Throwing knives and firebombs" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Crimson Parma (6 Strength, 1 weight)", via: "step:05-heide-way-down", fallback: "No shield. Your weapon needs both hands" }
      - { stage: mid, item: "**Drangleic Shield** (16 Strength), only while your load allows it", via: "step:09-pursuer-armour", fallback: "No shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The Falconer body and boots you start in. Take the rest off", via: "You start in it", fallback: "Whatever keeps you under 70% load" }
      - { stage: mid, item: "Falconer set, as much of it as fits under 70%", via: "You start in it", fallback: "Body armour only" }
      - { stage: late, item: "**Drangleic** mail, gauntlets and leggings (28.3 weight)", via: "step:09-pursuer-armour", fallback: "Falconer set (21.2 weight)" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring) and [Ring of Blades](db:rings/ring-ring-of-blades)", via: "step:06-wharf-branch", fallback: "[Ring of Binding](db:rings/ring-ring-of-binding) in any empty place" }
      - { stage: mid, item: "The same four in their +1 versions. The [Second Dragon Ring](db:rings/ring-second-dragon-ring) replaces the Life Ring", via: "step:27-tseldora-2-tark", fallback: "The plain rings" }
      - { stage: late, item: "[Third Dragon Ring](db:rings/ring-third-dragon-ring), [Royal Soldier's Ring+1](db:rings/ring-royal-soldiers-ring-plus-1), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1)", via: "step:38-dragon-shrine-ring", fallback: "Second Dragon Ring" }
---

::::play{#strength-play}
- **The idea:** wait, hit once very hard, step away. Start as a **Knight** with the **Healing Wares**. Nothing needs luck or magic.
- **Hotbar:** big sword in the right hand, crossbow in the left. Estus first in the items. **Y** puts both hands on the sword.
- **Both hands:** this halves the Strength a weapon asks for. It does **not** raise your damage and does not count for swinging two weapons together.
- **Positioning and defence:** you roll, you don't block. Stay **under 70%** load, or the roll turns slow and short. The Greatsword alone weighs **22**, so look at the load every time you change gear.
- **Watch out for:** an empty green bar. Swing once, and keep enough for a roll.
- **Honest warning:** fast bosses are hard work, and the first five phases are plain. Nobody has played this exact plan. The damage figures here are our estimates, before the enemy's defence.
- **Later playthroughs:** nothing changes but the rings. Heavy armoured enemies are where this plan is strongest.
::::

::::play{#strength-play-early stage=early}
- **Hotbar:** fire Longsword and Crimson Parma until the Wharf. Then the **Greatsword** in both hands, and the **Craftsman's Hammer** in the second right-hand place.
- **In a fight:** let the enemy finish its swings. One light attack (**RB**), then roll. Strong attacks (**RT**) are for enemies that are down or have their back to you.
- **Bosses:** [the Dragonrider](db:bosses/fight-dragonrider) and [Flexile Sentry](db:bosses/fight-flexile-sentry) are weak to **fire**: keep the Longsword out. For [the Ruin Sentinels](db:bosses/fight-ruin-sentinels) and [the Gargoyles](db:bosses/fight-belfry-gargoyles), use the hammer. Its swing is quicker, and blunt hits do a third more there. The Greatsword hits about as hard for more stamina.
- **Watch out for:** narrow corridors. A wide swing bounces off the wall. Use the hammer there.
::::

::::play{#strength-play-mid stage=mid}
- **Hotbar:** Greatsword in both hands. Hammer second, from the Gutter on the **Great Club**. Crossbow left.
- **In a fight:** the same single hit. From Strength 28 you can hold the sword in one hand and a shield in the other, if the load allows it.
- **Bosses, blunt:** :spoiler[the Skeleton Lords] take half as much again from the hammer. :spoiler[Both Smelter Demons, the Old Iron King and Velstadt] take a little more from blunt weapons too.
- **Bosses, never blunt:** use the Greatsword on :spoiler[the Executioner's Chariot, the Covetous Demon and the Rotten]. They resist hammers and clubs.
- **Bosses that resist lightning:** :spoiler[Mytha comes before the infusion, so the plain sword is fine. Freja comes before the club: stay with the Greatsword and hit her heads. For the Looking Glass Knight], take the **Great Club +8**.
- **Watch out for:** a boss that keeps swinging. Count its string first and don't answer in the middle.
::::

::::play{#strength-play-late stage=late}
- **Hotbar:** Greatsword right, Great Club left. **Hold Y** to swing both together, tap it to use the right one in both hands.
- **In a fight:** two weapons only after a long miss or a stagger: one **LB**, then away. It costs about twice the stamina. For everything else, one sword in both hands.
- **Bosses:** lightning Greatsword for :spoiler[the throne guards, Sinh, the Burnt Ivory King, Darklurker and Nashandra]. For :spoiler[Aldia] keep the club away: he resists blunt weapons and is weak to blades and lightning.
- **No clear weakness:** :spoiler[the Fume Knight, Sir Alonne, Vendrick and the Ancient Dragon] have none you can use. Swing whichever weapon you time best, once per opening.
- **One armoured fighter shrugs off every element:** :spoiler[Varg in the Cave of the Dead]. Use the plain Great Club.
- **Watch out for:** [the boss cards](db:bosses) again in later playthroughs. :spoiler[Mytha, Freja and the Looking Glass Knight] now want the Great Club, and :spoiler[the Covetous Demon] resists both lightning and blunt hits. Use the Greatsword on him.
::::

::::bracket{#strength-b-13-21 stage=early levels="13–21"}
- **Attributes:** Dexterity **10** first, then Strength **14** and Vigor 15.
- **Why:** 9 Dexterity for the Longsword, 14 and 10 for the Greatsword in both hands.
- **Gear check:** the fire Longsword, or your Broadsword at +2.
::::

::::bracket{#strength-b-22-34 stage=early levels="22–34"}
- **Attributes:** Intelligence **8**, which every character needs at the Wharf. Vitality **10**, Endurance 8, Adaptability 12.
- **Gear check:** Greatsword +3, Royal Soldier's Ring on, load under 70%.
::::

::::bracket{#strength-b-35-50 stage=early levels="35–50"}
- **Attributes:** Adaptability **15** (Agility 92), Vigor 20, Strength 18, Vitality 12, Endurance 10.
- **Gear check:** Greatsword +6, Craftsman's Hammer +1. With 12 Vitality and the Royal Soldier's Ring, 70% is about 43 weight.
::::

::::bracket{#strength-b-51-70 stage=mid levels="51–70"}
- **Attributes:** Adaptability **20** (Agility 96), Strength 26, Vitality 16, Endurance 13.
- **Gear check:** Greatsword +7 once you have a Titanite Chunk.
::::

::::bracket{#strength-b-71-94 stage=mid levels="71–94"}
- **Attributes:** Strength **30**, so one hand is enough. Vigor 30, Vitality 21, Endurance 18.
- **Gear check:** lightning Greatsword +9 or +10. 70% is about 54 weight.
::::

::::bracket{#strength-b-95-115 stage=mid levels="95–115"}
- **Attributes:** Adaptability **24** (Agility 99), Strength 36, Vigor 35, Vitality 25, Endurance 20.
- **Gear check:** Greatsword +10, Great Club +8 or better, Royal Soldier's Ring+1.
- **Borrowed stats:** change back to exactly this if you are level 115: Vigor 35, Endurance 20, Vitality 25, Attunement 4, Strength 36, Dexterity 10, Adaptability 24, Intelligence 8, Faith 6.
::::

::::bracket{#strength-b-116-133 stage=late levels="116–133"}
- **Attributes:** Strength **42** and Dexterity **15** for two weapons together. Vigor 40, Vitality 27.
- **Gear check:** Great Club +10, Third Dragon Ring. With it and the Royal Soldier's Ring+1, 70% is about 70 weight: both weapons (37) and nearly all of the Drangleic set.
- **Borrowed stats:** at level 133 change back to Vigor 40, Endurance 20, Vitality 27, Attunement 4, Strength 42, Dexterity 15, Adaptability 24, Intelligence 8, Faith 6. In between, raise Strength last.
::::

::::bracket{#strength-b-134-150 stage=late levels="134–150"}
- **Attributes:** Vigor **50**, Vitality 32, Endurance 22.
- **Gear check:** both weapons at +10 and at least three pieces of the Drangleic set.
::::

::::bracket{#strength-b-151-170 stage=late levels="151 and up"}
- **Attributes:** Adaptability **32** (Agility 105), Strength 50, Vitality 36.
- **Gear check:** the +2 rings from the second playthrough: Chloranthy, Royal Soldier's and Blades.
::::

::::loot{#strength-loot-1 from=00-setup to=05-heide}
- **Look for:** Titanite Shards. Put **three** into the Longsword at most (+2) and keep the rest.
- **Equip if found:** fire Longsword, [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), Crimson Parma.
- **Swap when:** you have the Longsword and 9 Dexterity. Without upgrades it already beats a Broadsword +3 on paper.
::::

::::loot{#strength-loot-2 from=06-wharf to=09-pursuer}
- **Look for:** Titanite Shards, all for the Greatsword now.
- **Equip if found:** the **Greatsword** above the harbour, [Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring), [Ring of Blades](db:rings/ring-ring-of-blades). Keep the **Drangleic** gear for much later. It is too heavy now.
- **Swap when:** you have 14 Strength and the load reads under 70%. Take off the helmet and gloves if it doesn't.
::::

::::loot{#strength-loot-3 from=10-bastille-1 to=16-skeleton-lords}
- **Look for:** Large Titanite Shards for the Greatsword, Twinkling Titanite for the hammer (1, then 2, then 3).
- **Equip if found:** Craftsman's Hammer. The **Large Club** is a spare for its place, not a third weapon to upgrade.
- **Swap when:** the enemy is blunt-weak or the room is tight.
::::

::::loot{#strength-loot-4 from=17-harvest-valley to=22-shaded-woods}
- **Look for:** Titanite Chunks, and the second **Titanite Slab** of the run. Keep both slabs.
- **Equip if found:** [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1).
- **Swap when:** nothing new. The Red Rust Sword, the Black Knight Greatsword and the head's second Greatsword aren't needed.
::::

::::loot{#strength-loot-5 from=23-shaded-ruins to=28-grave-of-saints}
- **Look for:** the **Boltstone** in the ruins, and six Titanite Chunks in all by the end of Tseldora's upper village.
- **Equip if found:** [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Second Dragon Ring](db:rings/ring-second-dragon-ring).
- **Swap when:** the sword has lightning. From then on, only a boss that resists it calls for something else.
::::

::::loot{#strength-loot-6 from=29-gutter to=41-dark-chasm}
- **Look for:** Titanite Chunks for the Great Club.
- **Equip if found:** **Great Club**, [Royal Soldier's Ring+1](db:rings/ring-royal-soldiers-ring-plus-1), [Third Dragon Ring](db:rings/ring-third-dragon-ring).
- **Swap when:** the club is +6 or better. Leave the **Old Knight Hammer** in the bag: it gains nothing from Strength and breaks after few hits. Havel's set is too heavy for this plan.
::::

::::loot{#strength-loot-7 from=42-borrowed-stats to=59-before-ng}
- **Look for:** nothing you must have. Slabs and chunks are plentiful in the DLC.
- **Equip if found:** [Strength Ring](db:rings/ring-strength-ring), if it lets you use both weapons a few levels early. [Stone Ring](db:rings/ring-stone-ring) for the Ring of Blades, if you like to stagger enemies.
- **Swap when:** you reach 42 Strength and 15 Dexterity, then try both weapons. The Fume Ultra Greatsword needs 40 Strength and 30 Dexterity: leave it.
::::

::::loot{#strength-loot-8 from=60-r2-start to=72-r2-throne}
- **Look for:** the +2 rings the route collects.
- **Equip if found:** [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2), [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2), [Royal Soldier's Ring+2](db:rings/ring-royal-soldiers-ring-plus-2).
- **Swap when:** each ring replaces its older version at once.
::::

::::loot{#strength-loot-9 from=73-r3-coast to=85-dragon-scales}
- **Look for:** Sunlight Medals and Awestones for the route, not gear.
- **Equip if found:** nothing new. Your weapons and rings are finished.
- **Swap when:** a farm asks for item discovery gear. Put your own set back on for the bosses.
::::

:::step{#strength-first-greatsword kind=prep priority=required est=4m after=08-town-1-upgrade before=09-pursuer at="Lenigrast, in Majula" learn="hb:03-stats#equipment-load"}
### Make the Greatsword your weapon
1. Raise **Strength to 14** and **Dexterity to 10**. That is enough for both hands.
2. Give the Greatsword **6 Titanite Shards**: +3. The route has given you seven so far. If the Longsword ate three, buy two here for 800 each.
3. Put on the [Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring). Take off armour until the load is **under 70%**.
4. Hold it with **Y** and practise on the hollows below. Learn how long one swing takes.

Done when: the Greatsword is **+3** and your load is under 70%.
:::

:::step{#strength-bastille kind=prep priority=required est=5m after=10-bastille-1-mcduff before=11-bastille-2 at="McDuff's Workshop" learn="hb:05-upgrades#materials"}
### Bring the Greatsword to +6
1. The Greatsword takes **6 Large Titanite Shards** from +3 to +6. The route has given you six by now. If you skipped some, McDuff sells them for 2,500 each.
2. Give one **Twinkling Titanite** to the **Craftsman's Hammer**: +1. It is quick, weighs only 3 and hits blunt.
3. Buy the **Light Crossbow** (1,500) and some bolts from McDuff. It pulls single enemies.

Done when: the Greatsword is **+6** and the hammer is **+1**.
:::

:::step{#strength-lightning kind=prep priority=required est=6m after=23-shaded-ruins-straid before=26-tseldora-1 at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="About 40% more damage on paper"}
### Put lightning on the Greatsword
1. You are in the Bastille already. Go to **McDuff** with the **Boltstone** from the crystal lizard and 2,000 souls. Infuse the **Greatsword**.
2. No stone, because the lizard got away? Rest at **Shaded Ruins** and look again. If it's gone, **Targray** in the Blue Cathedral sells one for **7,000** once you join him. All he asks is the **Token of Fidelity** from [Huntsman's Copse](step:14-copse-1-token), so you can go now. Your ranks elsewhere are kept.
3. Upgrade the sword with your **Titanite Chunks**: one for +7, two for +8, three for +9. You have about four now, and six before the end of the next town.
4. At +9, use a **Titanite Slab** for +10. You own two by now, and two more follow in the next town.

You have only 6 to 8 Faith. It still pays, because most of the gain comes from the stone itself.

Done when: the Greatsword does lightning damage and has taken all your chunks.
:::

:::step{#strength-club kind=prep priority=required est=6m after=29-gutter-gulch before=33-castle-2 at="Lenigrast, in Majula" learn="hb:05-upgrades#materials" grants="A second weapon for bosses that resist lightning"}
### Raise the Great Club
1. The club needs its own 6 shards, 6 large shards, 6 chunks and a slab. Chloanne sells shards for 1,000 each. Use the large shards you've found since the Bastille and buy the rest from McDuff at 2,500.
2. You should own about **five Titanite Chunks** now: enough for **+8**. The step to +9 takes three more, so it waits.
3. After :spoiler[Velstadt], Chloanne sells chunks at 6,000. Then make it **+10** with a slab.
4. **Don't infuse it.** Its job is the enemies that shrug off lightning.
5. Both weapons together weigh **37**. If you go over 70%, leave the one you don't need in the bag.

Done when: the Great Club is **+6** or better. +8 is the aim.
:::

:::step{#strength-two-weapons kind=prep priority=optional est=5m after=42-borrowed-stats-second before=59-before-ng at="Majula, open ground" learn="hb:02-combat#two-weapons-at-once" grants="The heaviest hit this plan has" ifSkipped="You keep one weapon in both hands, which is safer and enough for everything"}
### Try both giants at once
1. You need real **Strength 42** and **Dexterity 15**: one and a half times what the two ask for. Below that, come back after a few levels. You reach it at about level 133.
2. Greatsword in the right hand, Great Club in the left. **Hold Y** until your stance changes.
3. **LB** swings both. Watch the green bar: two swings nearly empty it.
4. If holding Y does nothing, look at both numbers again. They must be your own, not halved by holding a weapon in both hands.

Done when: you've swung both together, or decided to stay with one.
:::
