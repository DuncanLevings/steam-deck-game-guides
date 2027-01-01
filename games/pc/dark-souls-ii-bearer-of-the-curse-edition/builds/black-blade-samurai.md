---
id: black-blade-samurai
title: "Black blade samurai"
summary: "One long black curved sword in both hands, no shield and no spells. Quick, long-reaching cuts, from the second or third hour on. It hits hard all game, but you have to dodge instead of block."
online: "About level 17, with the Kuro Murakumo from the mansion in Majula"
sources:
  - { title: "Bearer of the Curse Edition mod page. The plan itself is ours, calculated from the mod's 1.5.1 data and not play-tested", url: "https://www.nexusmods.com/darksouls2/mods/1328" }
stages:
  - { id: early, title: "The quick katana",  from: "level 12" }
  - { id: mid,   title: "The black blade",   from: "level 17" }
  - { id: late,  title: "Master of the blade", from: "level 108" }
goals:
  - id: black-blade-samurai-ready
    kind: other
    target: "Strength 10, Dexterity 20"
    by: "04-mansion-upgrade"
    unlocks: "Holding the Kuro Murakumo in both hands on the day you find it"
    steps: [black-blade-samurai-blade]
  - id: black-blade-samurai-sword
    kind: item
    target: "**Kuro Murakumo** at +3"
    by: "05-forest-2-boss"
    unlocks: "The build itself"
    steps: [black-blade-samurai-blade]
  - id: black-blade-samurai-plus-6
    kind: item
    target: "**Kuro Murakumo** at +6"
    by: "11-bastille-2-sentinels"
    unlocks: "About a quarter more damage than at +3"
  - id: black-blade-samurai-plus-10
    kind: item
    target: "**Kuro Murakumo** at +10"
    by: "26-rosabeth"
    unlocks: "Its last upgrade, some ten parts earlier than you'd find a Slab"
    steps: [black-blade-samurai-plus-8, black-blade-samurai-limit]
  - id: black-blade-samurai-dex-40
    kind: other
    target: "Dexterity 40"
    by: "30-grave-of-saints"
    unlocks: "Nearly all the damage your stats can give this sword. Health comes next"
gear:
  - slot: Main weapon
    tiers:
      - { stage: early, item: "**Uchigatana** (10 Strength, 16 Dexterity)", via: "You start with it", fallback: "Your Scimitar" }
      - { stage: mid, item: "**Kuro Murakumo** in both hands (10 Strength, 20 Dexterity), +3, +6, then +10. No infusion", via: "step:04-mansion-cellar", fallback: "Uchigatana with the same upgrades, until you have 20 Dexterity" }
      - { stage: late, item: "**Kuro Murakumo** +10", via: "step:black-blade-samurai-limit", fallback: "The same sword at +9" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "None", via: "You don't need one yet", fallback: "Scimitar" }
      - { stage: mid, item: "**Uchigatana**, +3 when shards are cheap, for corridors and bosses that bleed", via: "You start with it", fallback: "Another one from McDuff, 5,000 souls" }
      - { stage: late, item: "**Uchigatana** +3 or more. If you like pairs, an ordinary **Murakumo** in the left hand", via: "step:black-blade-samurai-pair", fallback: "Only the black blade. You lose nothing you need" }
  - slot: Ranged
    tiers:
      - { stage: early, item: "Throwing knives, if you find any", via: "The first areas", fallback: "Nothing" }
      - { stage: mid, item: "**Short Bow**, only to pull enemies and hit switches", via: "step:04-mansion-smith", fallback: "Throwing knives" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The **Falconer** clothes you start in", via: "You wear them", fallback: "Anything light" }
      - { stage: mid, item: "The **Drangleic** mail, gauntlets and leggings, once you have 20 Vitality. Falconer clothes until then", via: "step:09-pursuer-armour", fallback: "The heaviest pieces that keep you under 70% load" }
      - { stage: late, item: "The Drangleic pieces, or a lighter swordsman's armour for the look", via: "step:black-blade-samurai-armour", fallback: "What you wore before" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Ring of Binding](db:rings/ring-ring-of-binding) and the [Strength Ring](db:rings/ring-strength-ring) you start with", via: "step:01-betwixt-ring", fallback: "Any ring you find" }
      - { stage: mid, item: "[First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), [Ring of Blades](db:rings/ring-ring-of-blades), then [Chloranthy Ring](db:rings/ring-chloranthy-ring)", via: "step:05-forest-2-dragon-ring", fallback: "[Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring) until you have the Chloranthy Ring" }
      - { stage: late, item: "[Third Dragon Ring](db:rings/ring-third-dragon-ring), [Life Ring+3](db:rings/ring-life-ring-plus-3), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2)", via: "step:45-memories-helm", fallback: "The weaker version of each ring" }
---

::::play{#black-blade-samurai-play}
- **The idea:** one great sword, held in both hands, and nothing else to manage. No shield, no spell slots, no element. You read the enemy, step past its swing and answer with two quick cuts.
- **Why it's fun:** the blade is long and curved, and swords this big usually start slowly. This overhaul gave the black one its own moves: in both hands its light attacks start clearly faster than the ordinary version's. The first cut is the slanting chop of an axe, so it isn't a wide sweep. For width you have the second **RT**, a spin with the whole blade.
- **Why it suits a first run:** your damage needs only one stat, Dexterity. Everything else can go into health. And you own the sword within your first few hours, not near the end.
- **Start:** choose the class **Swordsman** and the gift **Estus Flask Shard**. You begin with an **Uchigatana**, a Scimitar, light Falconer clothes and a [Strength Ring](db:rings/ring-strength-ring).
- **Both hands:** the black blade asks for 20 Strength in one hand, but only **10** in both. **Tap Y** to grip it in both. Look at your character before each fight: in one hand it does poor damage until you have 20 Strength.
- **Load:** the sword weighs 12 and you start weak. With 4 Vitality, stay under **31** weight, rings and spare weapons included. That means the black blade **or** the Uchigatana, not both, until about level 40.
- **No infusion:** leave the sword plain. By our numbers lightning adds only about a twentieth on the average boss, and makes three of the hardest ones tougher.
- **Honest warning:** nobody has played this plan. All its numbers are calculated. You have no shield, so the first ten hours forgive little. The Stained Great Club from the same chest hits harder still, but slower.
::::

::::play{#black-blade-samurai-play-early stage=early}
- **Hotbar:** Uchigatana in the right hand, nothing in the left. **Tap Y** and use both hands. Estus and Lifegems on the item slots.
- **In a fight:** let the enemy swing and miss. Cut twice with **RB**, then step back and let the green bar refill.
- **Positioning and defence:** pull one enemy at a time. Roll **past** a swing, not away from it. Practise that here, because it is your whole defence later.
- **Bosses:** none in this stretch. You'll hold the black blade before the first one.
- **Watch out for:** upgrading the Uchigatana. Keep every **Titanite Shard** for the sword in the mansion.
::::

::::play{#black-blade-samurai-play-mid stage=mid}
- **Hotbar:** Kuro Murakumo in the first right-hand slot. Uchigatana in the second once your load allows it. Short Bow in a left-hand slot.
- **Your swings, in both hands:** **RB, RB** is your bread and butter. The first cut starts fast, and by our numbers the second costs less than half its stamina, so nearly always take both. **RT** hits about a quarter harder but, by the same numbers, costs more than twice as much stamina. The second RT is weak, but it spins round you: keep it for groups. Against one enemy, go on with RB after the first RT.
- **In a fight:** wait for the miss, step in, **RB, RB**, roll out. When an enemy is stunned or stuck, open with one **RT** and follow with RB.
- **Groups:** back up until they come at you one behind the other, and chop the first. If several stand close round you and you have stamina to spare, **RT, RT** ends in a spin. Unlock the camera first, so you can aim yourself.
- **Positioning and defence:** you can't block well. Keep enough stamina for **one roll**, always. Fight at the tip of the blade, not chest to chest.
- **Narrow places:** the long arc can catch on walls and pillars. In corridors and on stairs, switch to the Uchigatana or lure the enemy out.
- **Bosses:** the same loop, slower. Dodge the whole string, two cuts, out. The steps say where the openings are. **No boss shrugs this blade off:** the worst takes 7% less from it than from another weapon.
- **No surprises:** :spoiler[the Last Giant, the Flexile Sentry, the Lost Sinner, Najka, both rat bosses, the Demon of Song, the Guardian Dragon, the Giant Lord and Darklurker] take your cuts in full. :spoiler[Mytha] takes the 7% less.
- **Quick work:** :spoiler[the Pursuer, the three Ruin Sentinels, the Belfry Gargoyles, the Skeleton Lords]. Blunt weapons are the usual advice there, and your blade still does about as much as a Mace with the same upgrades.
- **Even better:** :spoiler[the Covetous Demon and the Rotten] take a tenth more from blades.
- **Long fights:** :spoiler[Old Dragonslayer, the Old Iron King, the Mirror Knight and Velstadt] need 10 to 13 good pairs of cuts on paper. Don't rush them. :spoiler[The Smelter Demon, Velstadt and Freja] have thick armour: wear the Ring of Blades, and against :spoiler[Freja] hit only the heads.
- **Resin:** a [Gold Pine Resin](step:10-bastille-1-barrel) lies in the Bastille. It adds lightning for one fight. Save it for :spoiler[the Old Iron King]. Four more lie [in Tseldora](step:28-tseldora-1-hall), for :spoiler[the twin Dragonriders, the blue Smelter Demon and Nashandra]. Don't waste it on :spoiler[the Mirror Knight or Velstadt].
- **Watch out for:** swinging a third time. The third cut is the one that gets you killed.
::::

::::play{#black-blade-samurai-play-late stage=late}
- **Hotbar:** the same. From 20 Strength the black blade also works in one hand, which helps when you need a torch. Two hands stay better for fighting.
- **In a fight:** nothing new to learn. You have the health for a mistake now, and the stamina for a third cut on a staggered enemy.
- **Bosses:** :spoiler[the Fume Knight, Sir Alonne, the Burnt Ivory King and Sinh] take 13 or 14 pairs of cuts on paper. Only :spoiler[the Ancient Dragon] is longer, about 22. They leave short gaps: often **one** cut is right. Plain damage is the right kind for all of them.
- **Two at once:** against :spoiler[the throne guards and the two tigers], put both in front of you. The spin of the second **RT** can reach them together.
- **:spoiler[Aldia] is a good match:** blades do a tenth more there, while clubs do badly. Swing only while the fire is out.
- **Bleeding:** the black blade doesn't cause it. The Uchigatana does. It works best on :spoiler[Vendrick and Aava], but even there its cuts do little more than a third of the black blade's damage.
- **For fun, a pair:** with 30 Strength you can hold the black blade and an ordinary Murakumo together. See [the step](step:black-blade-samurai-pair). It is showy, heavy and tiring. You never need it.
- **Later playthrough:** bosses need one to four pairs of cuts more than the first time. Play the same way. More health, the +2 rings and better armour matter more now than another point of damage.
- **Watch out for:** boredom with dodging. Long fights are lost in the last tenth, when you get greedy.
::::

::::bracket{#black-blade-samurai-b-12-17 stage=early levels="12–17" after=04-mansion-cale}
- **Attributes:** Strength **10** and Dexterity **20**. Nothing else yet: that's exactly five levels.
- **Gear check:** Uchigatana in both hands, [Ring of Binding](db:rings/ring-ring-of-binding) on. All Titanite Shards still in your bag.
::::

::::bracket{#black-blade-samurai-b-18-26 stage=mid levels="18–26" after=06-heide}
- **Attributes:** Vigor **12**, and Intelligence **8**, which every character needs at the Wharf. You start with very little health, so take Vigor first.
- **Gear check:** Kuro Murakumo +3 in both hands, [First Dragon Ring](db:rings/ring-first-dragon-ring), Falconer clothes, load under 70%.
::::

::::bracket{#black-blade-samurai-b-27-40 stage=mid levels="27–40" after=09-pursuer}
- **Attributes:** Vigor **18**, Vitality **8**, Endurance **10**, Dexterity **22**.
- **Gear check:** Kuro Murakumo +4, [Life Ring](db:rings/ring-life-ring), [Ring of Blades](db:rings/ring-ring-of-blades). With 8 Vitality and the [Royal Soldier's Ring](db:rings/ring-royal-soldiers-ring) you can carry the Uchigatana too. Leave the bow in your bag if it gets tight.
::::

::::bracket{#black-blade-samurai-b-41-55 stage=mid levels="41–55" after=13-sinners-rise}
- **Attributes:** Vigor **20**, Vitality **12**, Endurance **13**, Dexterity **28**.
- **Gear check:** Kuro Murakumo **+6** before the three guards in the Bastille. With 12 Vitality, stay under 39 weight.
::::

::::bracket{#black-blade-samurai-b-56-70 stage=mid levels="56–70" after=19-earthen-peak-1}
- **Attributes:** Dexterity **34**, Vigor **25**, Endurance **15**, Vitality **14**.
- **Gear check:** the three **Titanite Chunks** up to Harvest Valley are for the black blade. Nothing else gets one.
::::

::::bracket{#black-blade-samurai-b-71-87 stage=mid levels="71–87" after=29-tseldora-2}
- **Attributes:** Dexterity **40**, Vigor **30**, Endurance **17**, Vitality **16**, Adaptability **8**.
- **Gear check:** Kuro Murakumo **+8**, then **+10** after the Shaded Ruins. [Life Ring+1](db:rings/ring-life-ring-plus-1), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring](db:rings/ring-chloranthy-ring), First Dragon Ring.
::::

::::bracket{#black-blade-samurai-b-88-107 stage=mid levels="88–107" after=39-crypt-2}
- **Attributes:** Vigor **38**, Endurance **20**, Vitality **20**, Adaptability **13**. Your damage is done, so all of this keeps you alive.
- **Gear check:** the Drangleic mail, gauntlets and leggings fit now, under 48 weight in all. If you're over 70%, put the Uchigatana in your bag. [Second Dragon Ring](db:rings/ring-second-dragon-ring) in place of the First.
::::

::::bracket{#black-blade-samurai-b-108-121 stage=late levels="108–121" after=49-shulva-sanctum}
- **Attributes:** Vigor **40**, Vitality **24**, Adaptability **21** for quicker drinking.
- **Borrowed stats:** you need level **65** for it. While your points are away, still keep **10 Strength and 20 Dexterity**, so the sword works: from level 70 that fits. At level 121, change back to exactly this: Vigor **40**, Endurance **20**, Vitality **24**, Attunement 6, Strength **10**, Dexterity **40**, Adaptability **21**, Intelligence 8, Faith 5. For each level you're below that, take one point off Adaptability.
- **Gear check:** Kuro Murakumo +10, [Third Dragon Ring](db:rings/ring-third-dragon-ring).
::::

::::bracket{#black-blade-samurai-b-122-145 stage=late levels="122–145" after=59-eleum-souls}
- **Attributes:** Vigor **50**, Strength **20**, so one hand is enough. Adaptability **24**, Endurance **21**.
- **Gear check:** [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2) from the first DLC, [Life Ring+3](db:rings/ring-life-ring-plus-3) from the second.
::::

::::bracket{#black-blade-samurai-b-146-157 stage=late levels="146–157" after=66-throne}
- **Attributes:** Strength **30** if you want the pair of blades, and Endurance **23**. **No interest in the pair?** Leave Strength at 20 and take Vitality **30** and Endurance **27** instead. If you change your mind later, ten levels bring it back.
- **Gear check:** the same sword and rings. Best armour under 70% load.
::::

::::bracket{#black-blade-samurai-b-158-172 stage=late levels="158–172" after=74-r2-woods}
- **Attributes:** Vitality **33**, Endurance **25**, Adaptability **28**. Took the other road? Put these fifteen points into Vitality 36, Endurance 32 and Adaptability 28.
- **Gear check:** load under 60 weight with 33 Vitality, both big blades included.
::::

::::bracket{#black-blade-samurai-b-173-205 stage=late levels="173–205" after=83-r2-throne}
- **Attributes:** Vigor **55**, Endurance **32**, Dexterity **50**, Vitality **40**, Adaptability **32**. These are small gains, so take them in any order. Without the pair you have ten points over: put them where you like.
- **Gear check:** [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2) when the castle gives it to you.
::::

::::loot{#black-blade-samurai-loot-1 from=00-setup to=03-forest-1}
- **Look for:** Titanite Shards. You find four on the way and a fifth on the dangerous roof. All of them wait in your bag.
- **Equip if found:** [Ring of Binding](step:01-betwixt-ring).
- **Swap when:** nothing. The burning Longsword from the Forest cave is a detour you don't need. The mansion is an hour away.
::::

::::loot{#black-blade-samurai-loot-2 from=04-mansion to=09-pursuer}
- **Look for:** the first two **Large Titanite Shards**, both in the Forest, for +4.
- **Equip if found:** **Kuro Murakumo**, [First Dragon Ring](step:05-forest-2-dragon-ring), [Life Ring](step:06-heide-life-ring), [Royal Soldier's Ring](step:07-wharf-branch). Then [Ring of Blades](step:09-pursuer-boss) in place of the Ring of Binding.
- **Swap when:** you have 20 Dexterity. The black blade takes over for good, and the Uchigatana goes into your bag until level 40.
- **Keep:** all seven weapons from the chest, and the **Drangleic** armour for later. Things in your bag weigh nothing.
::::

::::loot{#black-blade-samurai-loot-3 from=10-bastille-1 to=14-cathedral}
- **Look for:** Large Titanite Shards. The Forest and the Bastille give at least seven, and the black blade takes six.
- **Equip if found:** nothing beats what you wear. Use the [Ring of Steel Protection](db:rings/ring-ring-of-steel-protection) in place of the Royal Soldier's Ring for a boss that hits hard.
- **Swap when:** nothing. Leave the Heavy Crossbow and the second Scimitar.
- **Keep:** the **Craftsman's Hammer**. It is a fair blunt weapon, but the black blade beats it, so don't spend Twinkling Titanite on it.
::::

::::loot{#black-blade-samurai-loot-4 from=15-copse-1 to=20-earthen-peak-2}
- **Look for:** three **Titanite Chunks**: one from the lizard before the lever in the Copse, two in the first poison pools of Harvest Valley.
- **Equip if found:** [Stone Ring](step:16-purgatory-ring), if big enemies keep swinging through your cuts. It takes the Royal Soldier's place.
- **Swap when:** nothing. The **Washing Pole** below Pate's room is a longer katana, but clearly weaker than your sword. Keep the **Poison Stone** from the mines.
::::

::::loot{#black-blade-samurai-loot-5 from=21-iron-keep-1 to=25-shaded-ruins}
- **Look for:** three more chunks: two in Iron Keep, one from the small lizard in the Shaded Ruins. That is exactly enough for +9.
- **Equip if found:** [Life Ring+1](step:21-iron-keep-1-life-ring), [Ring of Blades+1](step:21-iron-keep-1-pursuer), [Chloranthy Ring](step:25-shaded-ruins-rings).
- **Swap when:** you own the Chloranthy Ring. It replaces the Royal Soldier's Ring. More stamina means more swings.
- **Gold Pine Resin:** the Head of Vengarl sells it for 1,500, but Tseldora has four for free. Buy it only if you want more.
::::

::::loot{#black-blade-samurai-loot-6 from=26-rosabeth to=34-exiles}
- **Look for:** nothing you must have. The sword is finished, so spend souls on levels and the checklist.
- **Equip if found:** [Second Dragon Ring](step:34-exiles-ring), from Saulden once the town is full.
- **Swap when:** your Vitality reaches 20. Then put on the Drangleic mail, gauntlets and leggings, and check the 70%.
::::

::::loot{#black-blade-samurai-loot-7 from=35-castle-1 to=47-borrowed-stats}
- **Look for:** spare chunks and Slabs. Keep one Slab if you like the idea of a second great blade.
- **Equip if found:** [Life Ring+2](step:37-amana-ogre-ring), [Royal Soldier's Ring+1](step:35-castle-1-statue-hall) if your load is tight, [Third Dragon Ring](step:45-memories-helm).
- **Swap when:** you get the Third Dragon Ring. It replaces the Second.
::::

::::loot{#black-blade-samurai-loot-8 from=48-shulva-1 to=67-before-ng}
- **Look for:** Titanite Chunks in the Tower in Ash. They pay for a second blade.
- **Equip if found:** [Chloranthy Ring+2](step:48-shulva-1-ghosts), [Life Ring+3](step:53-brume-idols-life). The [Dexterity Ring](db:rings/ring-dexterity-ring) isn't worth a slot at 40 Dexterity.
- **Swap when:** you own them. These two stay on to the end.
- **Strength Ring:** you've had one since the start. Do the shared step for it anyway: its lever opens the way to the bottom of the tower.
- **:spoiler[Bewitched Alonne Sword] and Chaos Blade:** both are for the collection. They bleed, but do a quarter to a third less than your blade.
::::

::::loot{#black-blade-samurai-loot-9 from=68-r2-start to=87-r3-king}
- **Look for:** the +2 rings the route collects anyway.
- **Equip if found:** [Ring of Blades+2](step:77-r2-castle-pursuers). A second Kuro Murakumo lies in the mansion again, if you open it.
- **Swap when:** the castle's ring is yours. The Chloranthy Ring+1 from this playthrough is weaker than the one you wear.
::::

::::note{#black-blade-samurai-note-class for=01-betwixt-character}
Choose the class **Swordsman** and the gift **Estus Flask Shard**.
::::

::::note{#black-blade-samurai-note-last-giant for=05-forest-2-boss}
Your first boss with the **Kuro Murakumo**. At +3 it needs about seven pairs of cuts on paper.

:::plan
Both hands, **RB, RB** at an ankle, then out before the foot comes down.
:::
::::

::::note{#black-blade-samurai-note-dragonrider for=06-heide-boss}
You don't need a blunt weapon. The black blade at +3 does at least as much as a Mace at +3.
::::

::::note{#black-blade-samurai-note-shards for=08-town-1-upgrade}
Every **Large Titanite Shard** goes into the **Kuro Murakumo**. It takes six up to **+6**.
::::

::::note{#black-blade-samurai-note-pursuer for=09-pursuer-boss}
Stay with the black blade. Blunt weapons get a bonus here, but yours still hits as hard as a Mace with the same upgrades.
::::

::::note{#black-blade-samurai-note-first-resin for=10-bastille-1-barrel}
Keep the **Gold Pine Resin**. One boss in the burning castle is worth it, and a note there tells you when.
::::

::::note{#black-blade-samurai-note-plus-6 for=10-bastille-1-mcduff}
Bring the **Kuro Murakumo** to **+6** now. It's worth about a quarter more damage than +3. Leave the **Craftsman's Hammer** as it is.
::::

::::note{#black-blade-samurai-note-sentinels for=11-bastille-2-sentinels}
The black blade at **+6** is enough. You don't need the hammer: three or four pairs of cuts each, on paper.
::::

::::note{#black-blade-samurai-note-gargoyles for=12-belfry-luna-gargoyles}
Blades do a little less here, but yours still fells one in two or three pairs of cuts. No need to switch.
::::

::::note{#black-blade-samurai-note-dragonslayer for=14-cathedral-dragonslayer}
A long one: about ten pairs of cuts at +6. Leave the resin in your bag.
::::

::::note{#black-blade-samurai-note-chunk-1 for=15-copse-1-shard}
The lizard's **Titanite Chunk** is for the black blade's +7. Nothing else gets one.
::::

::::note{#black-blade-samurai-note-lords for=17-skeleton-lords-boss}
No Mace needed. Two pairs of cuts kill each lord.

:::plan
Against the crowds, unlock the camera and use **RT, RT**. The second swing spins round you.
:::
::::

::::note{#black-blade-samurai-note-chunks-2 for=18-harvest-valley-giants}
Both **Titanite Chunks** are for the black blade: with the one from the Copse they make **+8**. Let **McDuff** do it after the windmill.
::::

::::note{#black-blade-samurai-note-poison-stone for=18-harvest-valley-overseer}
Keep the **Poison Stone** for a spare weapon at McDuff's later. **Never** put it on the black blade.
::::

::::note{#black-blade-samurai-note-covetous for=19-earthen-peak-1-covetous}
A good match: blades do a tenth more here. Keep the black blade out.
::::

::::note{#black-blade-samurai-note-mytha for=20-earthen-peak-2-mytha}
She takes 7% less from blades. The **Kuro Murakumo** is still your best weapon, so don't switch.
::::

::::note{#black-blade-samurai-note-smelter for=21-iron-keep-1-smelter}
Thick armour. Wear the [Ring of Blades](db:rings/ring-ring-of-blades) and use the black blade at **+8**. It beats any blunt spare you have.
::::

::::note{#black-blade-samurai-note-chunks-3 for=21-iron-keep-1-gold-ring}
Take both **Titanite Chunks**. With one more from the next region they make the black blade **+9**.
::::

::::note{#black-blade-samurai-note-iron-king for=22-iron-keep-2-king}
Put the **Gold Pine Resin** from the Bastille on the black blade just before the fog.
::::

::::note{#black-blade-samurai-note-vengarl for=24-shaded-woods-vengarl}
He sells **Gold Pine Resin** for 1,500. You can save the money: you find four for free a few parts from now.
::::

::::note{#black-blade-samurai-note-boltstone for=25-shaded-ruins-house}
The **Titanite Chunk** is the last one for **+9**. The **Boltstone** goes on the Uchigatana. Keep the black blade plain.
::::

::::note{#black-blade-samurai-note-rat-authority for=27-pharros-boss}
:::plan
For the four small rats, unlock the camera and use **RT, RT**. The spin hits them together. For the giant, go back to **RB, RB**.
:::
::::

::::note{#black-blade-samurai-note-congregation for=28-tseldora-1-congregation}
Save your resin. The magus falls to one or two pairs of cuts anyway.

:::plan
Let the crowd close in, then **RT, RT** for the spin.
:::
::::

::::note{#black-blade-samurai-note-four-resins for=28-tseldora-1-hall}
Behind the bench are **four Gold Pine Resins**. Keep them for three later bosses. Notes there tell you which.
::::

::::note{#black-blade-samurai-note-freja for=29-tseldora-2-freja}
Thick hide. Wear the [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1). The black blade at +10 needs no blunt spare. No resin: lightning is weak here.
::::

::::note{#black-blade-samurai-note-vanguard for=30-grave-of-saints-vanguard}
:::plan
Unlock the camera and use **RT, RT** on the crowd. The leader needs only two pairs of cuts.
:::
::::

::::note{#black-blade-samurai-note-rotten for=33-black-gulch-rotten}
Blades do a tenth more here. The black blade is one of the best weapons for this fight.
::::

::::note{#black-blade-samurai-note-riders for=35-castle-1-riders}
Lightning is good here. Use one **Gold Pine Resin** on the black blade.

:::plan
Your bow is too weak for the archer. Wear the walker down to half instead, and the archer jumps down to you.
:::
::::

::::note{#black-blade-samurai-note-slab for=35-castle-1-golem}
The **Titanite Slab** is for the black blade if it's still **+9**. Already +10? Keep it for a second great blade.
::::

::::note{#black-blade-samurai-note-mirror for=36-castle-2-mirror}
**No resin.** Lightning does next to nothing. The plain black blade needs about 12 pairs of cuts.
::::

::::note{#black-blade-samurai-note-velstadt for=39-crypt-2-velstadt}
**No resin.** He resists lightning. Wear the [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1) and plan for about 13 pairs of cuts.
::::

::::note{#black-blade-samurai-note-throne-guards for=44-throne-guards-boss}
Plain cuts work on both. Leave the resin in your bag.

:::plan
Get both in front of you. The spin of the second **RT** can hit them together. Unlock the camera first.
:::
::::

::::note{#black-blade-samurai-note-giant-lord for=45-memories-boss}
The plain black blade is just right. No resin here: he resists lightning.
::::

::::note{#black-blade-samurai-note-borrow for=47-borrowed-stats-first}
Keep **10 Strength** and **20 Dexterity**, so the black blade still works. From level **70** that fits beside the borrowed points.
::::

::::note{#black-blade-samurai-note-change-back for=47-borrowed-stats-second}
At level **121**: Vigor **40**, Endurance **20**, Vitality **24**, Attunement 6, Strength **10**, Dexterity **40**, Adaptability **21**, Intelligence 8, Faith 5. For each level below that, take one point off Adaptability.
::::

::::note{#black-blade-samurai-note-sinh for=50-shulva-2-sinh}
Bring the **Uchigatana** as your second weapon, but repair the black blade first: it does most of the work.
::::

::::note{#black-blade-samurai-note-explorers for=51-shulva-3-boss}
No resin: the heavy one shrugs off every element. The plain black blade is right for all three.
::::

::::note{#black-blade-samurai-note-fume for=54-brume-2-fume}
Plain black blade, no resin. About 13 pairs of cuts on paper, but he rarely leaves time for a pair.

:::plan
Take **one** cut after the greatsword. Use both only after the overhead blow or the charge.
:::
::::

::::note{#black-blade-samurai-note-blue-demon for=55-iron-passage-demon}
Lightning hurts it most. Use a **Gold Pine Resin** on the black blade.
::::

::::note{#black-blade-samurai-note-alonne for=56-old-memory-alonne}
:::plan
After a slide he stands still long enough for **RB, RB**. After a chain of three, one cut only.
:::
::::

::::note{#black-blade-samurai-note-aava for=57-eleum-1-aava}
Stay with the black blade. The Uchigatana makes this beast bleed, but its cuts do little more than a third as much.
::::

::::note{#black-blade-samurai-note-ivory-king for=60-eleum-3-king}
Plain cuts are right for him. No resin.

:::plan
In the first half, **RT, RT** clears knights who stand close together.
:::
::::

::::note{#black-blade-samurai-note-two-beasts for=61-frigid-boss}
The black blade, about 12 pairs of cuts for each.

:::plan
With both in front of you, the spin of the second **RT** can reach them together. Unlock the camera first.
:::
::::

::::note{#black-blade-samurai-note-ancient-dragon for=63-dragon-and-king-dragon}
Your longest fight: about 22 pairs of cuts. Repair the black blade at the last bonfire.
::::

::::note{#black-blade-samurai-note-vendrick for=63-dragon-and-king-vendrick}
Stay with the black blade. The Uchigatana makes him bleed, but its cuts do little more than a third as much.
::::

::::note{#black-blade-samurai-note-nashandra for=66-throne-nashandra}
Lightning is good here. Put your last **Gold Pine Resin** on the black blade before the fog.
::::

::::note{#black-blade-samurai-note-aldia for=66-throne-aldia}
Blades do a tenth more here, so you hold the right weapon. No resin needed.
::::

::::note{#black-blade-samurai-note-fume-again for=67-before-ng-fume}
Same as before: plain black blade, no resin. He takes about 16 pairs of cuts now.
::::

::::note{#black-blade-samurai-note-r2-pursuer for=68-r2-start-pursuer}
Still the black blade. At +10 it needs about seven pairs of cuts.
::::

::::note{#black-blade-samurai-note-r2-iron-king for=73-r2-keep-king}
Any **Gold Pine Resin** left? This is the place for it.
::::

::::note{#black-blade-samurai-note-r2-freja for=74-r2-woods-freja}
Plain black blade with your best Ring of Blades. No resin.
::::

::::note{#black-blade-samurai-note-r2-mirror for=77-r2-castle-mirror}
**No resin.** The plain black blade needs about 14 pairs of cuts.
::::

::::note{#black-blade-samurai-note-r2-velstadt for=78-r2-crypt-velstadt}
**No resin.** Plain cuts, about 14 pairs.
::::

::::note{#black-blade-samurai-note-r2-second-blade for=81-r2-tower-key}
The metal chest in the cellar holds a second **Kuro Murakumo**. Two of them pair like the blade from Ornifex: 30 Strength, 30 Dexterity.
::::

::::note{#black-blade-samurai-note-r2-fume for=82-r2-tower-depths-fume}
Plain black blade, no resin. At this health he takes about 17 pairs of cuts.
::::

::::note{#black-blade-samurai-note-r2-aldia for=83-r2-throne-aldia}
The black blade again. Blades do a tenth more here.
::::

:::step{#black-blade-samurai-blade kind=prep priority=required est=8m after=04-mansion-cale before=04-mansion-upgrade at="Emerald Herald in Majula, then the pigs or the river" learn="hb:02-combat#stamina,hb:03-stats#equipment-load" grants="Your sword for the rest of the game"}
### Take up the black blade
1. Raise **Strength to 10** and **Dexterity to 20** with the Emerald Herald. That makes level **17** in all. Use up small soul items if you're short.
2. Put the **Kuro Murakumo** in your right hand. Take the **Uchigatana**, the **Scimitar** in your left hand and the **Strength Ring** off: together they are too heavy for now.
3. Check your load: under **70%**. If it's higher, take off the gloves too.
4. **Tap Y** to hold the sword in both hands. No red number should be left.
5. Try it on the pigs in Majula: **RB, RB**, then **RT, RT**. The first is quick and aimed at one enemy. The last one spins round you.
6. In [the next step](step:04-mansion-upgrade) all your **Titanite Shards** go into this sword. It takes six for **+3**. Buy the missing ones from Lenigrast at 800.

Still short of levels? Fight on with the Uchigatana and come back after your next souls. Don't upgrade it.

Done when: you swing the **Kuro Murakumo** in both hands without a red number, or you've noted which level is missing.
:::

:::step{#black-blade-samurai-plus-8 kind=prep priority=recommended est=5m after=20-earthen-peak-2-blade before=20-earthen-peak-2-upgrade at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#the-smiths" grants="About a seventh more damage before the burning castle" ifSkipped="Lenigrast can do the same work, but it won't count towards McDuff's gift"}
### Let McDuff bring the blade to +8
You're in the Bastille already. From now on, let **McDuff** do all your smithing. He gives a **Titanite Slab** once you've paid him 14,000 souls for work, and the Slab is your sword's last stone.

1. Travel to **McDuff's Workshop**.
2. Is the sword below **+6**? Finish that first. He sells Large Titanite Shards for 4,000 now.
3. Use **1 Titanite Chunk** for +7 and **2** for +8. You found one in the Copse and two in Harvest Valley. It costs about 3,500 souls.
4. A chunk missing? Stop at +7. More lie ahead.
5. Go on to Majula for the rest of [the shared step](step:20-earthen-peak-2-upgrade).

Done when: the **Kuro Murakumo** is **+8**, or you have no chunks left.
:::

:::step{#black-blade-samurai-limit kind=prep priority=recommended est=9m after=25-shaded-ruins-straid before=26-rosabeth at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="The sword's last upgrade, and an early start on two achievements" ifSkipped="You reach +10 later, with a Slab from the castle or Amana"}
### Finish the black blade
You're in the Bastille again. Bring about **12,000 souls**. None of it is wasted: an achievement asks for these 14,000 souls of work anyway.

1. Bring the **Kuro Murakumo** to **+9** with **3 Titanite Chunks**: two from Iron Keep, one from the lizard in the Shaded Ruins. Chloanne in Majula sells a missing one for 12,000.
2. Raise the **Uchigatana** to **+3** with six Titanite Shards.
3. Infuse the Uchigatana with the **Boltstone** from the same lizard, for 2,000 souls. Even without Faith its attack number rises by about an eighth.
4. Infuse a weapon you never use with the **Poison Stone** from the mines, another 2,000. **Never the black blade.**
5. Talk to McDuff. No gift yet? Pay for a little more: any spare weapon to +3 costs him about 2,000 to 3,000 souls of work.
6. When he hands you the **Titanite Slab**, bring the black blade to **+10**.

This does most of [two shared steps](step:65-smithing-mcduff) early. Tick them when you get there.

Done when: the **Kuro Murakumo** is **+10**. If the Slab costs too much today, stop at **+9** and go on: the route brings another one later.
:::

:::step{#black-blade-samurai-armour kind=collect priority=optional est=4m after=56-old-memory-trade before=57-eleum-1 at="Magerold of Lanafir, Iron Keep" grants="A light swordsman's armour that fits the build's look" ifSkipped="You keep your heavier armour, which protects you better"}
### Optional: Dress like a sword master
After :spoiler[Sir Alonne], **Magerold** sells his armour.

1. Travel to **Threshold Bridge** and visit him in the corridor off the entry room.
2. Prices: helm **14,400**, armour **24,000**, gauntlets **16,800**, leggings **19,200**. All four come to **74,400**, about three levels.
3. The set weighs 21.5, seven less than the three Drangleic pieces. That keeps you quicker on your feet.

Pure style. Only do it if you like it.

Done when: you wear the pieces you want.
:::

:::step{#black-blade-samurai-pair kind=prep priority=optional est=12m after=67-before-ng-checks before=68-r2-start at="Ornifex's shop, Brightstone Cove Tseldora" learn="hb:02-combat#two-weapons-at-once" grants="A paired stance with two great curved swords" ifSkipped="Nothing. One blade in both hands is enough for the rest of the game"}
### Optional: Pair two great blades
1. You need **30 Strength and 30 Dexterity**, of your own.
2. Buy a **Murakumo** from **Ornifex** for **5,800** souls. It is the ordinary version of your sword.
3. Bring it to **+6** or higher with your spare stones. A smith can do it at any time.
4. Put it in your **left** hand, the black blade in your right. Together they weigh **24**, so check your load.
5. **Hold Y** until your stance changes. **LB** swings both, **LT** is the heavy version. You can't block.
6. Try it on weak enemies first. A paired swing costs a lot of stamina: one, then out.

The game's own pairing table allows these two swords. If your stance doesn't change, your stats are short: use one blade in both hands.

Done when: **LB** swings both swords, or you've decided for the single blade.
:::
