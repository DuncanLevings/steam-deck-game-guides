---
id: lightning-rapier
title: "Lightning rapier knight"
summary: "Quick stabs with both hands, then away. Plain steel at first, lightning from the Shaded Ruins, and a hammer for bosses that shrug lightning off. Planned from the numbers, not yet played."
online: "About level 80, when the Dark Sting turns to lightning"
sources:
  - { title: "DrummerBoy, Full Walkthrough, Optimized Build, All NPC Quests (Scholar). Stat plan adapted to this overhaul and this route, not play-tested", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3131766994" }
stages:
  - { id: early, title: "Plain steel",     from: "level 13" }
  - { id: mid,   title: "Lightning point", from: "level 80" }
  - { id: late,  title: "Sunlight blade",  from: "level 108" }
goals:
  - id: lightning-rapier-own
    kind: item
    target: "**Dark Sting** (5 Strength, 12 Dexterity)"
    by: "04-mansion"
    unlocks: "Your main weapon for the whole game"
    steps: [lightning-rapier-sting]
  - id: lightning-rapier-hammer-three
    kind: item
    target: "**Craftsman's Hammer +3**"
    by: "29-tseldora-2"
    unlocks: "Your answer to bones, stone and everything that resists lightning"
    steps: [lightning-rapier-hammer]
  - id: lightning-rapier-lightning
    kind: item
    target: "A lightning **Dark Sting**"
    by: "26-rosabeth"
    unlocks: "On the status page, about a third more damage"
    steps: [lightning-rapier-infuse]
  - id: lightning-rapier-ten
    kind: item
    target: "**Dark Sting +10**"
    by: "38-crypt-1"
    steps: [lightning-rapier-mirror]
    unlocks: "Your weapon is finished. Every level after this is for you"
  - id: lightning-rapier-faith-36
    kind: other
    target: "Faith 36, or less with Skeptic's Spices"
    by: "44-throne-guards"
    unlocks: "[Sunlight Blade](db:spells/spell-sunlight-blade)"
    steps: [lightning-rapier-blade]
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "**Dark Sting** in both hands, +6 by the Bastille", via: "step:04-mansion-cellar", fallback: "A Rapier from Lenigrast, 1,000 souls. It does the same damage" }
      - { stage: mid, item: "**Lightning Dark Sting**, +9 and then +10", via: "step:lightning-rapier-infuse", fallback: "The plain Dark Sting with Gold Pine Resin" }
      - { stage: late, item: "Lightning **Dark Sting +10** with Sunlight Blade", via: "step:lightning-rapier-blade", fallback: "The same weapon with Gold Pine Resin" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "**Craftsman's Hammer** in both hands (that takes 10 Strength and 10 Dexterity). Never infuse it", via: "step:10-bastille-1-mcduff", fallback: "Mace from Lenigrast, 1,200 (6 Strength in both hands)" }
      - { stage: mid, item: "**Craftsman's Hammer +3**, then +4", via: "step:lightning-rapier-hammer", fallback: "The hammer at any level" }
      - { stage: late, item: "**Craftsman's Hammer +5**", via: "Twinkling Titanite from the shrine behind the castle and from the Crypt", fallback: "The hammer at +4" }
  - slot: Shield
    tiers:
      - { stage: early, item: "The Silver Eagle Kite Shield you start with (3 weight), for the walks between bosses", via: "You start with it", fallback: "Maughlin sells one for 1,500" }
  - slot: Casting tool
    tiers:
      - { stage: mid, item: "Cleric's Sacred Chime (10 Faith)", via: "step:02-majula-well", fallback: "Licia sells one for 1,400" }
      - { stage: late, item: "Idol's Chime (25 Faith)", via: "step:47-borrowed-stats-majula", fallback: "Cleric's Sacred Chime" }
  - slot: Armour
    tiers:
      - { stage: early, item: "The Alva set you start in (20.6 weight)", via: "You start in it", fallback: "Whatever keeps you under 70% load" }
      - { stage: mid, item: "**Drangleic** mail, gauntlets and leggings (28.3 weight)", via: "step:09-pursuer-armour", fallback: "Alva set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), [Ring of Binding](db:rings/ring-ring-of-binding), then [Ring of Blades](db:rings/ring-ring-of-blades)", via: "step:05-forest-2-dragon-ring", fallback: "[Blue Seal](db:rings/ring-blue-seal) in an empty place" }
      - { stage: mid, item: "[Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring+1](db:rings/ring-life-ring-plus-1), and the [Second Dragon Ring](db:rings/ring-second-dragon-ring) in place of the First", via: "[Iron Keep](step:21-iron-keep-1-pursuer), [the fog](step:25-shaded-ruins-rings) and [Saulden](step:34-exiles-ring)", fallback: "The plain versions" }
      - { stage: late, item: "[Third Dragon Ring](db:rings/ring-third-dragon-ring), Ring of Blades+1, [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2) and [Flynn's Ring](db:rings/ring-flynns-ring)", via: "[Drummond](step:45-memories-helm) and [Shulva](step:49-shulva-sanctum-flynn)", fallback: "Second Dragon Ring and Life Ring+1" }
---

::::play{#lightning-rapier-play}
- **The idea:** one thin sword, held in both hands. It asks for very few points, so your levels go into health. Start as a **Knight** with the **Estus Flask Shard**.
- **Hotbar:** thin sword in the right hand, Craftsman's Hammer in the second right place. Shield in the left hand, a chime in the second left place once you have a spell. **Y** puts both hands on the weapon.
- **In a fight:** let the attack finish, step in, two or three quick **RB** stabs, step out. Keep enough stamina for one roll, always.
- **Strong attack:** on the **Dark Sting**, **RT** is a flurry of small stabs that ends in a big one. It holds you in place, so save it for enemies that are down or staggered.
- **Watch out for:** a thin sword only stabs. It has no wide swing, misses things low on the ground, and wears out fairly quickly. Rest often, and fight groups in doorways.
- **When it is weak:** crowds, and the bosses that resist lightning. This overhaul has about nine of those, more than the original.
- **Honest warning:** on paper the plain hammer matches the lightning sword against bosses with no weakness, and beats it almost everywhere lightning is resisted. The sword's pluses are speed, resins and Sunlight Blade. Nobody has played this exact plan.
::::

::::play{#lightning-rapier-play-early stage=early}
- **Hotbar:** Dark Sting and shield, Lifegems and Estus on the items. No spells yet. The hammer joins in the Bastille.
- **In a fight:** guard with the shield up to a group, then switch to both hands for a single enemy.
- **Bosses for the sword:** the first five have no trick to them, so stab twice after each big swing. Later :spoiler[the Old Dragonslayer, the Executioner's Chariot, the Covetous Demon and Najka]. The last two take a third more from thrusts.
- **Bosses for the hammer:** [the Ruin Sentinels](db:bosses/fight-ruin-sentinels), [the Gargoyles](db:bosses/fight-belfry-gargoyles), :spoiler[the Skeleton Lords, who also resist thrusts, the Smelter Demon and the Old Iron King]. On the first two it hits about half as hard again as the plain sword, on the last two about a fifth harder.
- **Either works:** :spoiler[the Lost Sinner and Mytha].
- **Resin:** a [Gold Pine Resin](step:10-bastille-1-barrel) lies in the Bastille. Keep it for :spoiler[the Executioner's Chariot], who is weak to lightning.
- **Watch out for:** you begin with 6 Endurance. Three stabs and a roll nearly empty the bar.
- **Smith:** every shard goes into the sword. The hammer uses Twinkling Titanite, so the two never compete.
::::

::::play{#lightning-rapier-play-mid stage=mid}
- **Hotbar:** lightning Dark Sting, Craftsman's Hammer, shield, chime. Resins next to the Estus.
- **In a fight:** the same two or three stabs. Swap to the hammer **before** the fog, not in the middle of a fight.
- **Bosses for lightning:** :spoiler[the Congregation, the twin Dragonriders, both rat bosses, the Rotten and the Demon of Song]. Thrusts hurt :spoiler[the Rotten] a third more as well.
- **Bosses for the hammer:** :spoiler[The Duke's Dear Freja] resists thrusts **and** lightning. **:spoiler[The Mirror Knight]** nearly ignores lightning: on paper the hammer does about half as much again. Bring it at **+4**. :spoiler[Velstadt] resists lightning strongly too.
- **Resin:** the head in the fog of the Shaded Woods sells [Gold Pine Resin](step:24-shaded-woods-vengarl) for 1,500. Buy about five before you finish his story. It adds to the lightning you already have.
- **Watch out for:** putting a resin on against a boss that resists lightning. It's wasted. [The boss list](db:bosses) tells you.
::::

::::play{#lightning-rapier-play-late stage=late}
- **Hotbar:** [Sunlight Blade](db:spells/spell-sunlight-blade) in the first slot. At this Attunement it has only **one** cast for each rest, so use it just outside the fog. [Great Heal](db:spells/spell-great-heal) (28 Faith) in the second. [Sacred Oath](db:spells/spell-sacred-oath) takes **four** slots: with 30 Attunement all three fit.
- **In a fight:** cast, hold the sword in both hands, and use the glow while it lasts. Stab only when you are sure.
- **Bosses for lightning and Sunlight Blade:** :spoiler[the Throne Watcher, Nashandra, the blue Smelter Demon] are its best targets. It's also the better choice on :spoiler[Aldia, Sinh, Elana, Vendrick, the Ancient Dragon, the Guardian Dragon, Sir Alonne, Aava and the two beasts of the Frigid Outskirts].
- **Bosses for the hammer:** :spoiler[the Throne Defender, the Giant Lord, and Varg, the armoured one of the three explorers]. For :spoiler[the two throne guards], kill the Watcher with the sword first, then change.
- **Nearly equal:** :spoiler[the Fume Knight, the Burnt Ivory King and Darklurker] resist lightning a little. Take the weapon you time better. Without Sunlight Blade, that is the hammer.
- **Second playthrough:** hammer for :spoiler[the Belfry Gargoyles, the Skeleton Lords, Mytha, Freja, the Mirror Knight, Velstadt, the Giant Lord and the Throne Defender]. :spoiler[The Smelter Demon] is nearly equal. Sword for the rest, even for :spoiler[the Covetous Demon], who resists lightning but blunt hits still more.
- **Watch out for:** later playthroughs last longer. The bosses gain health, while your weapon can't grow any more.
::::

::::bracket{#lightning-rapier-b-13-17 stage=early levels="13–17" after=04-mansion}
- **Attributes:** Dexterity **12**, and nothing else.
- **Gear check:** the Dark Sting at +2, held in both hands.
::::

::::bracket{#lightning-rapier-b-18-26 stage=early levels="18–26" after=06-heide}
- **Attributes:** Intelligence **8** before the Wharf. Everybody needs it there for one talk. Then Vigor 16.
- **Gear check:** Dark Sting +3 or better, First Dragon Ring and Life Ring on.
::::

::::bracket{#lightning-rapier-b-27-40 stage=early levels="27–40" after=10-bastille-1}
- **Attributes:** Vigor **22**, Endurance 14.
- **Gear check:** Dark Sting +4, then **+6** at McDuff. Craftsman's Hammer +1.
::::

::::bracket{#lightning-rapier-b-41-55 stage=early levels="41–55" after=14-cathedral}
- **Attributes:** Vigor **28**, Endurance 19, Vitality 11.
- **Gear check:** Dark Sting +6, hammer +1, Ring of Blades on.
::::

::::bracket{#lightning-rapier-b-56-70 stage=early levels="56–70" after=19-earthen-peak-1}
- **Attributes:** Attunement **10** for your first slot, Faith **12**, Vigor 31.
- **Spells:** [Heal](db:spells/spell-heal), from Heide.
- **Gear check:** Dark Sting +8 after the valley, hammer **+2** before the top of the windmill.
::::

::::bracket{#lightning-rapier-b-71-87 stage=mid levels="71–87" after=29-tseldora-2}
- **Attributes:** Faith **28**, Endurance 20.
- **Spells:** Heal, then [Med Heal](db:spells/spell-med-heal) at 18 Faith.
- **Gear check:** a **lightning** Dark Sting +9, hammer +3, the Drangleic pieces.
::::

::::bracket{#lightning-rapier-b-88-107 stage=mid levels="88–107" after=39-crypt-2}
- **Attributes:** Faith **36**, Attunement 13 for a second slot, Vigor 40. If spices bring Sunlight Blade within reach, stop Faith earlier and put the rest into Vigor.
- **Spells:** [Great Heal](db:spells/spell-great-heal) at 28 Faith, then [Sunlight Blade](db:spells/spell-sunlight-blade) after the Shrine of Amana.
- **Gear check:** Dark Sting **+10**, and the hammer +4 before :spoiler[the Mirror Knight].
::::

::::bracket{#lightning-rapier-b-108-121 stage=late levels="108–121" after=49-shulva-sanctum}
- **Attributes:** Vigor **50**, then Adaptability 13.
- **Spells:** Sunlight Blade and Great Heal.
- **Gear check:** the Third Dragon Ring, hammer +5.
- **Stat reset:** the [borrowed stats](step:lightning-rapier-reset) have their own numbers.
::::

::::bracket{#lightning-rapier-b-122-145 stage=late levels="122–145" after=59-eleum-souls}
- **Attributes:** Attunement **20** for four slots, Faith 40, Adaptability 24 for full drinking speed, Endurance 22.
- **Spells:** Sunlight Blade, Great Heal, Med Heal. Or Sacred Oath alone.
- **Gear check:** [Flynn's Ring](db:rings/ring-flynns-ring) on. It likes a **low** load limit, so your small Vitality helps.
::::

::::bracket{#lightning-rapier-b-146-157 stage=late levels="146–157" after=66-throne}
- **Attributes:** Attunement **30** for six slots, Endurance 24.
- **Spells:** Sacred Oath, Sunlight Blade and Great Heal at the same time.
- **Gear check:** Chloranthy Ring+2, both weapons finished.
::::

::::bracket{#lightning-rapier-b-158-172 stage=late levels="158–172" after=74-r2-woods}
- **Attributes:** Faith 50, Vitality 16. Faith adds only a little damage now. If you die often, more Endurance is just as good.
- **Gear check:** nothing new. The set is finished.
::::

::::bracket{#lightning-rapier-b-173-205 stage=late levels="173–205" after=83-r2-throne}
- **Attributes:** Strength **20**, so you can hold the hammer in one hand with a shield. Dexterity 20, Endurance 30, Vitality 20, Adaptability 30.
- **Gear check:** [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2) from the second playthrough.
::::

::::loot{#lightning-rapier-loot-1 from=00-setup to=05-forest-2}
- **Look for:** Titanite Shards. You find four before the smith, enough for **+2**.
- **Equip if found:** **Dark Sting**, [First Dragon Ring](step:05-forest-2-dragon-ring), [Ring of Binding](step:01-betwixt-ring).
- **Swap when:** you have 12 Dexterity and the mansion's chest is open. The Broadsword stays in the bag.
- **Keep:** the **Cleric's Sacred Chime** from the well, and every **Skeptic's Spice**. The spices are for one spell only.
::::

::::loot{#lightning-rapier-loot-2 from=06-heide to=09-pursuer}
- **Look for:** Titanite Shards and Large Titanite Shards, all for the sword.
- **Equip if found:** [Life Ring](step:06-heide-life-ring), [Ring of Blades](step:09-pursuer-boss).
- **Swap when:** nothing new. No weapon from the Wharf suits you.
- **Keep:** the **Drangleic** pieces for later, and the miracle Heal.
::::

::::loot{#lightning-rapier-loot-3 from=10-bastille-1 to=14-cathedral}
- **Look for:** Large Titanite Shards: six make the sword +6. **Twinkling Titanite** for the hammer. Each fighter in this prison who looks like the boss from the Forest roof drops one.
- **Equip if found:** **Craftsman's Hammer** (McDuff's chest). [Old Leo Ring](step:14-cathedral-dragonslayer) in place of the Ring of Binding: it makes stabs stronger when you catch an enemy in the middle of its attack.
- **Swap when:** an enemy is made of stone or wears heavy plate. That is hammer work.
- **Keep:** the Gold Pine Resin.
::::

::::loot{#lightning-rapier-loot-4 from=15-copse-1 to=24-shaded-woods}
- **Look for:** **Titanite Chunks**: one in the Copse, two in the valley, two in Iron Keep. With them the sword is +8 and close to +9. Five more Twinkling Titanite make the hammer +3.
- **Equip if found:** [Ring of Blades+1](step:21-iron-keep-1-pursuer), [Life Ring+1](step:21-iron-keep-1-life-ring).
- **Swap when:** the enemy is a skeleton. Thrusts pass between the bones.
- **Keep:** about five Gold Pine Resins from the head in the fog.
::::

::::loot{#lightning-rapier-loot-5 from=25-shaded-ruins to=31-rat-tails}
- **Look for:** the **Boltstone** and a Titanite Chunk from the small crystal lizard by the house in the ruins. That Chunk is the sixth and makes the sword **+9**.
- **Equip if found:** [Chloranthy Ring](step:25-shaded-ruins-rings), and from 11 Vitality on the Drangleic pieces.
- **Swap when:** a boss resists lightning. [The boss list](db:bosses) tells you.
- **Keep:** [Great Heal](db:spells/spell-great-heal) from the Grave of Saints, for 28 Faith.
::::

::::loot{#lightning-rapier-loot-6 from=32-gutter to=39-crypt-2}
- **Look for:** the first **Titanite Slab**, in the [castle](step:35-castle-1-golem), for the sword's last level, and Twinkling Titanite: four for the hammer's +4, then five for +5.
- **Equip if found:** [Second Dragon Ring](step:34-exiles-ring).
- **Swap when:** you have it. The First Dragon Ring comes off.
- **Keep:** :spoiler[Velstadt's] soul until the route trades it for Sacred Oath.
::::

::::loot{#lightning-rapier-loot-7 from=40-captive to=47-borrowed-stats}
- **Look for:** the last Twinkling Titanite for the hammer, if it isn't +5 yet.
- **Equip if found:** [Third Dragon Ring](step:45-memories-helm), Idol's Chime.
- **Swap when:** you have 25 Faith again after the stat reset. Then the Idol's Chime replaces the old one.
- **Keep:** the second Boltstone from the Dragon Aerie, for the smith's achievement.
::::

::::loot{#lightning-rapier-loot-8 from=48-shulva-1 to=67-before-ng}
- **Look for:** rings, not weapons.
- **Equip if found:** [Flynn's Ring](step:49-shulva-sanctum-flynn) and [Chloranthy Ring+2](step:48-shulva-1-ghosts). The [Lightning Clutch Ring](step:49-shulva-sanctum-door) adds lightning damage but makes physical hits hurt more. Only for fights you know well.
- **Swap when:** :spoiler[the Fume Knight] outlasts you. The hammer at **+5** is a fair second try.
- **Leave:** the Ice Rapier. By our estimate it is no better than your finished sword, so don't farm it.
- **Keep:** the finished lightning sword. It carries over, stone and all.
::::

::::loot{#lightning-rapier-loot-9 from=68-r2-start to=87-r3-king}
- **Look for:** the +2 rings the route collects from bosses.
- **Equip if found:** [Ring of Blades+2](step:77-r2-castle-pursuers).
- **Swap when:** you farm. Item discovery rings go on for that, and off before a boss.
- **Good to know:** McDuff can't infuse in a new playthrough until you bring him the Dull Ember again. You don't need him to.
::::

::::note{#lightning-rapier-note-start for=01-betwixt-character}
Choose **Knight**, and the **Estus Flask Shard** as your gift.
::::

::::note{#lightning-rapier-note-first-shards for=04-mansion-upgrade}
Every shard goes into the **Dark Sting**: your first three make it **+2**.
::::

::::note{#lightning-rapier-note-second-shards for=08-town-1-upgrade}
Only the **Dark Sting** gets stones. Two Large Titanite Shards from the Forest cover **+4**. Keep the other for +5.
::::

::::note{#lightning-rapier-note-hunter for=09-pursuer-boss}
Thrusts do a little less on him, and your hammer comes only after this fight. Hold the **Dark Sting** in both hands.

:::plan
The ballistas are worth more to you than to a heavy hitter. Go for that shot.
:::
::::

::::note{#lightning-rapier-note-drangleic for=09-pursuer-armour}
Keep the pieces in your bag. You wear them from **11 Vitality** on, if you stay under 70% load.
::::

::::note{#lightning-rapier-note-resin for=10-bastille-1-barrel}
Don't use the **Gold Pine Resin** yet. It is for :spoiler[the Executioner's Chariot], who is weak to lightning.
::::

::::note{#lightning-rapier-note-smith for=10-bastille-1-mcduff}
All Large Titanite Shards go into the **Dark Sting**: **+6**. The free Twinkling Titanite makes the hammer **+1**. Never infuse the hammer.
::::

::::note{#lightning-rapier-note-sentinels for=11-bastille-2-sentinels}
Use the **Craftsman's Hammer** in both hands. It hits about half as hard again as your sword here.
::::

::::note{#lightning-rapier-note-gargoyles for=12-belfry-luna-gargoyles}
**Craftsman's Hammer** in both hands again. It does half as much again as your sword.
::::

::::note{#lightning-rapier-note-sinner for=13-sinners-rise-boss}
Sword and hammer do about the same here, so take the quicker **Dark Sting**. Save the resin.
::::

::::note{#lightning-rapier-note-spice for=13-sinners-rise-vessel}
Keep every **Skeptic's Spice** you find. They are all for [Sunlight Blade](db:spells/spell-sunlight-blade), much later.
::::

::::note{#lightning-rapier-note-dragonslayer for=14-cathedral-dragonslayer}
**Dark Sting**. The hammer gains nothing here. Afterwards, wear the [Old Leo Ring](db:rings/ring-old-leo-ring) instead of the Ring of Binding.
::::

::::note{#lightning-rapier-note-caves for=15-copse-1-caves}
Bring the **Craftsman's Hammer**. Thrusts slip between the bones.
::::

::::note{#lightning-rapier-note-chariot for=16-purgatory-chariot}
**Hammer** for the skeletons, **Dark Sting** for the boss. This is the fight you saved the **Gold Pine Resin** for.

:::plan
Put the resin on once the chariot has crashed and the horse is alone.
:::
::::

::::note{#lightning-rapier-note-lords for=17-skeleton-lords-boss}
**Craftsman's Hammer** in both hands from start to finish. This is the worst fight for your sword.
::::

::::note{#lightning-rapier-note-chunks for=18-harvest-valley-rest}
Three **Titanite Chunks**, one from the Copse and two from the valley, make the **Dark Sting +8**. Two more **Twinkling Titanite** make the hammer **+2**.
::::

::::note{#lightning-rapier-note-covetous for=19-earthen-peak-1-covetous}
**Dark Sting**: thrusts do a third more here. No resin, because lightning is halved.
::::

::::note{#lightning-rapier-note-mytha for=20-earthen-peak-2-mytha}
**Dark Sting**, a little ahead of the hammer. No resin: she halves lightning.
::::

::::note{#lightning-rapier-note-smelter for=21-iron-keep-1-smelter}
**Craftsman's Hammer**. It hits about a fifth harder than the sword.
::::

::::note{#lightning-rapier-note-iron-pursuer for=21-iron-keep-1-pursuer}
You have the hammer this time. Use it: it does nearly a third more than your sword on him.
::::

::::note{#lightning-rapier-note-iron-king for=22-iron-keep-2-king}
**Craftsman's Hammer**. It is about a fifth ahead of the plain sword.
::::

::::note{#lightning-rapier-note-hold-chunks for=23-town-2-upgrade}
Don't buy a Chunk. Two wait in your bag, and the third one for **+9** lies in the Shaded Ruins.
::::

::::note{#lightning-rapier-note-twinkling for=24-shaded-woods-falconers}
Don't skip this. The hammer needs both pieces for **+3**.
::::

::::note{#lightning-rapier-note-resin-shop for=24-shaded-woods-vengarl}
Buy about **five Gold Pine Resins** from him, 1,500 each. Do it before you finish his story.
::::

::::note{#lightning-rapier-note-boltstone for=25-shaded-ruins-house}
The **Boltstone** turns your sword to lightning, and the **Chunk** is the last one for **+9**. Don't let the lizard get away.
::::

::::note{#lightning-rapier-note-najka for=25-shaded-ruins-najka}
One of your best fights: thrusts do a third more. **Dark Sting** with a **Gold Pine Resin**.
::::

::::note{#lightning-rapier-note-rats for=27-pharros-boss}
The **lightning Dark Sting** is right for the giant. It has no wide swing for the small rats.

:::plan
Put your back to a wall for the first seconds, so the small ones come from the front only.
:::
::::

::::note{#lightning-rapier-note-congregation for=28-tseldora-1-congregation}
Your lightning is the weakness of this fight. The sword is poor against a crowd, so spend it on the casters.
::::

::::note{#lightning-rapier-note-crystals for=29-tseldora-2-crystals}
You want the **Twinkling Titanite**, for the hammer. Your sword needs no more Chunks.
::::

::::note{#lightning-rapier-note-freja for=29-tseldora-2-freja}
**Craftsman's Hammer +3** in both hands. The sword is at its worst: both thrusts and lightning are resisted.
::::

::::note{#lightning-rapier-note-great-heal for=30-grave-of-saints-dust}
[Great Heal](db:spells/spell-great-heal) is for you, at **28 Faith**.
::::

::::note{#lightning-rapier-note-rotten for=33-black-gulch-rotten}
Your best target of all. Thrusts do a third more, and lightning works too.
::::

::::note{#lightning-rapier-note-riders for=35-castle-1-riders}
**Lightning Dark Sting**, with a **Gold Pine Resin** on top. You have no ranged attack, so use the way without one.
::::

::::note{#lightning-rapier-note-slab for=35-castle-1-golem}
This **Titanite Slab** is for the **Dark Sting**: +10.
::::

::::note{#lightning-rapier-note-mirror for=36-castle-2-mirror}
**Craftsman's Hammer** in both hands, with no resin and no lightning. It does over half as much again as your sword.
::::

::::note{#lightning-rapier-note-amana-stones for=37-amana-casters}
The **Twinkling Titanite** here goes into the hammer. **+5** takes five pieces.
::::

::::note{#lightning-rapier-note-song for=37-amana-song}
**Lightning Dark Sting**. It does a little more than the hammer.
::::

::::note{#lightning-rapier-note-crypt-stones for=38-crypt-1-statues}
These three **Twinkling Titanite** bring the hammer to **+5**, or close to it.
::::

::::note{#lightning-rapier-note-velstadt for=39-crypt-2-velstadt}
**Craftsman's Hammer** again. Leave [Sunlight Blade](db:spells/spell-sunlight-blade) and the resins alone.
::::

::::note{#lightning-rapier-note-oath for=39-crypt-2-oath}
[Sacred Oath](db:spells/spell-sacred-oath) is for you, but it fills **four** slots. Set it from 20 Attunement on.
::::

::::note{#lightning-rapier-note-guardian for=42-aldias-keep-2-boss}
Your **lightning sword** still does more than the plain hammer. Cast [Sunlight Blade](db:spells/spell-sunlight-blade) outside the fog.
::::

::::note{#lightning-rapier-note-guards for=44-throne-guards-boss}
**Lightning sword** and [Sunlight Blade](db:spells/spell-sunlight-blade) for the quick one: that is her weakness. On the heavy one, the hammer is only a little better.
::::

::::note{#lightning-rapier-note-giant-lord for=45-memories-boss}
**Craftsman's Hammer**. He halves your lightning.
::::

::::note{#lightning-rapier-note-darklurker for=46-dark-chasm-boss}
Sword and hammer are nearly equal here. With [Sunlight Blade](db:spells/spell-sunlight-blade) on it, take the sword.
::::

::::note{#lightning-rapier-note-elana for=50-shulva-2-elana}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade). Rest at Sanctum Nadir afterwards, so you have the cast again.
::::

::::note{#lightning-rapier-note-sinh for=50-shulva-2-sinh}
**Lightning sword** first, with [Sunlight Blade](db:spells/spell-sunlight-blade). It wears out fast on his hide, so the **hammer** is your second weapon.
::::

::::note{#lightning-rapier-note-explorers for=51-shulva-3-boss}
**Lightning sword** for the archer and the lighter one. **Hammer** for the armoured one.
::::

::::note{#lightning-rapier-note-fume for=54-brume-2-fume}
The **lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade). If he outlasts you, try the **hammer +5**: plain, it does nearly the same.
::::

::::note{#lightning-rapier-note-blue-demon for=55-iron-passage-demon}
Weak to lightning. **Lightning sword** and [Sunlight Blade](db:spells/spell-sunlight-blade), not the hammer.
::::

::::note{#lightning-rapier-note-alonne for=56-old-memory-alonne}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-rapier-note-aava for=57-eleum-1-aava}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade). Thrusts do a little more here.
::::

::::note{#lightning-rapier-note-ivory for=60-eleum-3-king}
Sword and hammer are about equal: he halves lightning. Take the one you time better.
::::

::::note{#lightning-rapier-note-frigid for=61-frigid-boss}
**Lightning sword**: thrusts and lightning both work. Cast [Sunlight Blade](db:spells/spell-sunlight-blade) as you enter.
::::

::::note{#lightning-rapier-note-ancient for=63-dragon-and-king-dragon}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade). The glow won't last the fight, so carry **Gold Pine Resin** too.
::::

::::note{#lightning-rapier-note-vendrick for=63-dragon-and-king-vendrick}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade).

:::plan
One stab per opening, not your usual two or three.
:::
::::

::::note{#lightning-rapier-note-mcduff for=65-smithing-mcduff}
Infuse a **spare** weapon for his count. The hammer stays plain.
::::

::::note{#lightning-rapier-note-nashandra for=66-throne-nashandra}
She is weak to lightning: use your one cast of [Sunlight Blade](db:spells/spell-sunlight-blade) here. No rest comes before the next fight, so keep a **Gold Pine Resin**.
::::

::::note{#lightning-rapier-note-aldia for=66-throne-aldia}
Stay with the **lightning sword** and put a **Gold Pine Resin** on it. The hammer is poor here.
::::

::::note{#lightning-rapier-note-fume-again for=67-before-ng-fume}
As before: **lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade), or the hammer +5.
::::

::::note{#lightning-rapier-note-r2-begin for=68-r2-start-begin}
Both weapons are finished, lightning included. You need no stones in this run, and no Dull Ember.
::::

::::note{#lightning-rapier-note-r2-pursuer for=68-r2-start-pursuer}
Your sword is lightning now, and that is his weakness. Cast [Sunlight Blade](db:spells/spell-sunlight-blade) first.
::::

::::note{#lightning-rapier-note-r2-rider for=68-r2-start-dragonrider}
**Lightning sword** this time. It is as good as the hammer here, and quicker.
::::

::::note{#lightning-rapier-note-r2-gargoyles for=69-r2-wharf-gargoyles}
Still a fight for the **hammer**, even with your finished sword.
::::

::::note{#lightning-rapier-note-r2-sinner for=70-r2-sinner-boss}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-rapier-note-r2-chariot for=71-r2-copse-chariot}
**Hammer** for the skeletons, **lightning sword** for the horse. No resin needed this time.
::::

::::note{#lightning-rapier-note-r2-lords for=71-r2-copse-lords}
**Hammer** again.
::::

::::note{#lightning-rapier-note-r2-covetous for=72-r2-peak-covetous}
Stay with the **sword**. He halves the lightning, but thrusts more than make up for it.
::::

::::note{#lightning-rapier-note-r2-mytha for=72-r2-peak-mytha}
Take the **hammer** this time. She halves your sword's lightning.
::::

::::note{#lightning-rapier-note-r2-smelter for=73-r2-keep-smelter}
The **hammer** is still a little ahead.
::::

::::note{#lightning-rapier-note-r2-king for=73-r2-keep-king}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade) this time: lightning is his weakness.
::::

::::note{#lightning-rapier-note-r2-najka for=74-r2-woods-najka}
**Lightning sword**. Thrusts do a third more.
::::

::::note{#lightning-rapier-note-r2-congregation for=74-r2-woods-congregation}
**Lightning sword**, for the casters first.
::::

::::note{#lightning-rapier-note-r2-freja for=74-r2-woods-freja}
**Hammer**. Your sword is at its worst here.
::::

::::note{#lightning-rapier-note-r2-rotten for=76-r2-gutter-rotten}
**Lightning sword**. Thrusts do a third more.
::::

::::note{#lightning-rapier-note-r2-throne-pursuer for=77-r2-castle-pursuers}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade). Wear the [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2) from then on.
::::

::::note{#lightning-rapier-note-r2-riders for=77-r2-castle-riders}
**Lightning sword**: both are weak to it.
::::

::::note{#lightning-rapier-note-r2-mirror for=77-r2-castle-mirror}
Put the **hammer** in your hand before the fog. No lightning at all.
::::

::::note{#lightning-rapier-note-r2-song for=78-r2-crypt-demon}
**Lightning sword**.
::::

::::note{#lightning-rapier-note-r2-velstadt for=78-r2-crypt-velstadt}
**Hammer**, without [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-rapier-note-r2-vendrick for=78-r2-crypt-vendrick}
Back to the **lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-rapier-note-r2-guardian for=79-r2-aldia-dragon}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-rapier-note-r2-giant-lord for=80-r2-giant-lord-boss}
**Hammer**. He halves lightning.
::::

::::note{#lightning-rapier-note-r2-fume for=82-r2-tower-depths-fume}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade), or the hammer +5.
::::

::::note{#lightning-rapier-note-r2-alonne for=82-r2-tower-depths-alonne}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade). It does more than the plain hammer.
::::

::::note{#lightning-rapier-note-r2-guards for=83-r2-throne-guards}
**Lightning sword** for the Watcher, **hammer** for the Defender if you have time to change.
::::

::::note{#lightning-rapier-note-r2-nashandra for=83-r2-throne-nashandra}
**Lightning sword**, and your one [Sunlight Blade](db:spells/spell-sunlight-blade) here. Keep a **Gold Pine Resin** for the fight after.
::::

::::note{#lightning-rapier-note-r2-aldia for=83-r2-throne-aldia}
**Lightning sword** with a **Gold Pine Resin**. Not the hammer.
::::

::::note{#lightning-rapier-note-r3-riders for=85-r3-road-riders}
**Lightning sword**: both are weak to it.
::::

::::note{#lightning-rapier-note-r3-mirror for=86-r3-king-road-mirror}
**Hammer**, as always here.
::::

::::note{#lightning-rapier-note-r3-song for=86-r3-king-road-demon}
**Lightning sword**.
::::

::::note{#lightning-rapier-note-r3-velstadt for=87-r3-king-velstadt}
**Hammer**, without [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-rapier-note-r3-vendrick for=87-r3-king-vendrick}
**Lightning sword** with [Sunlight Blade](db:spells/spell-sunlight-blade).
::::

::::note{#lightning-rapier-note-r3-najka for=87-r3-king-najka}
**Lightning sword**. Thrusts do a third more.
::::

::::note{#lightning-rapier-note-r3-town for=87-r3-king-town}
**Lightning sword**, for the casters first.
::::

:::step{#lightning-rapier-buy kind=prep priority=optional est=2m after=04-mansion-smith before=04-mansion-library at="Lenigrast's shop, Majula" grants="A thin sword for the walk through the mansion, and a spare for the whole game" ifSkipped="Your Broadsword does the job. The better thin sword lies in the mansion's cellar"}
### Optional: Buy a Rapier to practise with
The mansion you open next holds the **Dark Sting**, which does the same damage and has better moves. So buy this one only if you'd like to try the style first.

1. Raise **Dexterity to 12** with the Emerald Herald. That is four levels, and you need them anyway. The Strength you have is plenty.
2. Buy the **Rapier** from **Lenigrast** for **1,000** souls.
3. Give it **no** Titanite Shards.

Done when: you own a Rapier, or you've decided to save the souls.
:::

:::step{#lightning-rapier-sting kind=prep priority=required est=4m after=04-mansion-cale before=04-mansion-upgrade at="Emerald Herald, in Majula" learn="hb:16-differences#new-weapons" grants="The weapon you use to the end of the game"}
### Make the Dark Sting your weapon
1. Raise **Dexterity to 12** if you haven't.
2. Put the **Dark Sting** from the cellar in your right hand. Press **Y** to hold it with both.
3. Try **RB** twice, then **RT** once on the pigs or by the river. RT is a long flurry, so learn how long it keeps you busy.
4. In the next step, **all** your Titanite Shards go into it.

Done when: the **Dark Sting** is in both hands, without a red number in its needs.
:::

:::step{#lightning-rapier-infuse kind=prep priority=required est=5m after=25-shaded-ruins-straid before=26-rosabeth at="McDuff's Workshop bonfire, Lost Bastille" learn="hb:05-upgrades#infusions" grants="A lightning weapon: about a third more on the status page, about a sixth more on a boss without a weakness"}
### Turn the Dark Sting to lightning
You are in the Bastille already.

1. Use your **Titanite Chunks** first. With the one from the ruins you should have found six: **+9**.
2. Give **McDuff** the **Boltstone** from the crystal lizard and **2,000** souls. Choose the Dark Sting. It keeps its level.
3. The lizard got away? Rest at **Shaded Ruins** and look again. If it's gone, **Targray** in the Blue Cathedral sells a stone for **7,000** to members. A **Token of Fidelity** gets you in, and joining now costs you nothing.
4. Never do this to the hammer. Its job is the bosses that shrug off lightning.

Done when: the weapon's name says **Lightning**.
:::

:::step{#lightning-rapier-hammer kind=prep priority=required est=3m after=lightning-rapier-infuse before=26-rosabeth at="McDuff's Workshop" learn="hb:05-upgrades#what-to-upgrade-first" grants="A second weapon that keeps up"}
### Bring the Craftsman's Hammer to +3
1. The hammer takes **Twinkling Titanite**: one, two and three pieces for +1, +2 and +3. The route has named **seven** by now.
2. Short of some? The fighters in this prison who look like the boss from the Forest roof drop one each. One is close to the [gate beside the workshop](step:10-bastille-1-yard).
3. Hold it in both hands and try it on the way out. That needs only 10 Strength.
4. McDuff gives you a **Titanite Slab** after 14,000 souls of paid work. If he did your upgrades from +4 on, the infusion and the hammer bring you close, and a spare weapon to +3 does the rest. Then the Dark Sting can be **+10** already now.

The next two regions each have a boss that wants it.

Done when: the hammer is **+3**, or has taken all your Twinkling Titanite.
:::

:::step{#lightning-rapier-mirror kind=prep priority=required est=4m after=36-castle-2-prep before=36-castle-2-passage at="Lenigrast, in Majula" learn="hb:05-upgrades#materials" grants="The right weapon for a boss that nearly ignores lightning"}
### Get the hammer ready for the next boss
The next boss resists lightning more than any other. Fight it with the hammer in both hands.

1. Bring the **Craftsman's Hammer to +4**: four **Twinkling Titanite** on top of the six you've used.
2. You should have three, and a tenth piece lies in the passage before the boss. Take it and come back, or beat one more of the roof boss's doubles in the Lost Bastille.
3. Give the **Titanite Slab** from the stone giant's room to the **Dark Sting**: **+10**. It needs to be +9 first. Already +10? Keep the Slab.
4. Put the hammer in your first right-hand place, so you don't start the fight with the wrong weapon. No resin.

Can't reach +4? At +3 the hammer is still well ahead of the lightning sword here.

Done when: the hammer is **+4**, or +3 with no stones left, and in your hand.
:::

:::step{#lightning-rapier-blade kind=prep priority=recommended est=6m after=37-amana-whip before=38-crypt-1 at="Any bonfire" learn="hb:06-magic#slots-and-casts" grants="A lot more lightning for one boss fight per rest" ifSkipped="Use Gold Pine Resin instead"}
### Learn to cast Sunlight Blade
The shrine gave you [Sunlight Blade](db:spells/spell-sunlight-blade). It asks for **36** Faith.

1. Not there yet? Use your **Skeptic's Spices** on this spell. Each one lowers its Faith need a little, for good. Look at the new number after each.
2. If that isn't enough, buy the missing levels in Faith.
3. Hold the **Cleric's Sacred Chime** you found in Majula's well. You need 10 Faith for it.
4. Rest, open **Attune Spells** and set the miracle.
5. Before a boss: chime out, cast outside the fog, then both hands on the sword.

**Save it for later.** The boss at the bottom of the Crypt resists lightning: that is hammer work again.

Done when: you've cast it once and the sword glows.
:::

:::step{#lightning-rapier-reset kind=prep priority=required est=5m after=47-borrowed-stats-check before=47-borrowed-stats-first at="Majula" grants="Both sets of numbers for the stat reset"}
### Write down both sets of numbers
One Soul Vessel changes you, a second one changes you back.

**While you borrow:** Intelligence **30**, Faith **35**, and Dexterity **12** so that you can still use your sword. You need level 73 for these three. Put the rest into Vigor.

**When you change back, at level 118:**

- Vigor **50**, Endurance **20**, Vitality **11**
- Attunement **13**, Strength **11**, Dexterity **12**
- Adaptability **10**, Intelligence **8**, Faith **36**

**At level 110:** the same, but Vigor 43 and Adaptability 9. In between, add one Vigor for each level up to 50. Above 118, go on with Adaptability.

If spices lowered Sunlight Blade, you can leave Faith at the number it now asks for.

Done when: you've noted both sets.
:::
