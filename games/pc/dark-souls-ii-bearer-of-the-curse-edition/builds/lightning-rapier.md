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
      - { stage: late, item: "**Craftsman's Hammer +5**", via: "Twinkling Titanite from the [shrine](step:37-amana-casters) and the [Crypt](step:38-crypt-1-statues)", fallback: "The hammer at +4" }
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
- **Second playthrough:** hammer for :spoiler[Mytha, Freja, the Mirror Knight, Velstadt and the Throne Defender]. Sword for the rest, even for :spoiler[the Covetous Demon], who resists lightning but blunt hits still more.
- **Watch out for:** later playthroughs last longer. The bosses gain health, while your weapon can't grow any more.
::::

::::bracket{#lightning-rapier-b-13-17 stage=early levels="13–17"}
- **Attributes:** Dexterity **12**, and nothing else.
- **Gear check:** the Dark Sting at +2, held in both hands.
::::

::::bracket{#lightning-rapier-b-18-26 stage=early levels="18–26"}
- **Attributes:** Intelligence **8** before the Wharf. Everybody needs it there for one talk. Then Vigor 16.
- **Gear check:** Dark Sting +3 or better, First Dragon Ring and Life Ring on.
::::

::::bracket{#lightning-rapier-b-27-40 stage=early levels="27–40"}
- **Attributes:** Vigor **22**, Endurance 14.
- **Gear check:** Dark Sting +4, then **+6** at McDuff. Craftsman's Hammer +1.
::::

::::bracket{#lightning-rapier-b-41-55 stage=early levels="41–55"}
- **Attributes:** Vigor **28**, Endurance 19, Vitality 11.
- **Gear check:** Dark Sting +6, hammer +1, Ring of Blades on.
::::

::::bracket{#lightning-rapier-b-56-70 stage=early levels="56–70"}
- **Attributes:** Attunement **10** for your first slot, Faith **12**, Vigor 31.
- **Spells:** [Heal](db:spells/spell-heal), from Heide.
- **Gear check:** Dark Sting +8 after the valley, hammer **+2** before the top of the windmill.
::::

::::bracket{#lightning-rapier-b-71-87 stage=mid levels="71–87"}
- **Attributes:** Faith **28**, Endurance 20.
- **Spells:** Heal, then [Med Heal](db:spells/spell-med-heal) at 18 Faith.
- **Gear check:** a **lightning** Dark Sting +9, hammer +3, the Drangleic pieces.
::::

::::bracket{#lightning-rapier-b-88-107 stage=mid levels="88–107"}
- **Attributes:** Faith **36**, Attunement 13 for a second slot, Vigor 40. If spices bring Sunlight Blade within reach, stop Faith earlier and put the rest into Vigor.
- **Spells:** [Great Heal](db:spells/spell-great-heal) at 28 Faith, then [Sunlight Blade](db:spells/spell-sunlight-blade) after the Shrine of Amana.
- **Gear check:** Dark Sting **+10**, and the hammer +4 before :spoiler[the Mirror Knight].
::::

::::bracket{#lightning-rapier-b-108-121 stage=late levels="108–121"}
- **Attributes:** Vigor **50**, then Adaptability 13.
- **Spells:** Sunlight Blade and Great Heal.
- **Gear check:** the Third Dragon Ring, hammer +5.
- **Stat reset:** the [borrowed stats](step:lightning-rapier-reset) have their own numbers.
::::

::::bracket{#lightning-rapier-b-122-145 stage=late levels="122–145"}
- **Attributes:** Attunement **20** for four slots, Faith 40, Adaptability 24 for full drinking speed, Endurance 22.
- **Spells:** Sunlight Blade, Great Heal, Med Heal. Or Sacred Oath alone.
- **Gear check:** [Flynn's Ring](db:rings/ring-flynns-ring) on. It likes a **low** load limit, so your small Vitality helps.
::::

::::bracket{#lightning-rapier-b-146-157 stage=late levels="146–157"}
- **Attributes:** Attunement **30** for six slots, Endurance 24.
- **Spells:** Sacred Oath, Sunlight Blade and Great Heal at the same time.
- **Gear check:** Chloranthy Ring+2, both weapons finished.
::::

::::bracket{#lightning-rapier-b-158-172 stage=late levels="158–172"}
- **Attributes:** Faith 50, Vitality 16. Faith adds only a little damage now. If you die often, more Endurance is just as good.
- **Gear check:** nothing new. The set is finished.
::::

::::bracket{#lightning-rapier-b-173-205 stage=late levels="173–205"}
- **Attributes:** Strength **20**, so you can hold the hammer in one hand with a shield. Dexterity 20, Endurance 30, Vitality 20, Adaptability 30.
- **Gear check:** [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2) from the second playthrough.
::::

::::loot{#lightning-rapier-loot-1 from=00-setup to=05-forest-2}
- **Look for:** Titanite Shards. You find four before the smith, enough for **+2**.
- **Equip if found:** **Dark Sting**, [First Dragon Ring](db:rings/ring-first-dragon-ring), [Ring of Binding](db:rings/ring-ring-of-binding).
- **Swap when:** you have 12 Dexterity and the mansion's chest is open. The Broadsword stays in the bag.
- **Keep:** the **Cleric's Sacred Chime** from the well, and every **Skeptic's Spice**. The spices are for one spell only.
::::

::::loot{#lightning-rapier-loot-2 from=06-heide to=09-pursuer}
- **Look for:** Titanite Shards and Large Titanite Shards, all for the sword.
- **Equip if found:** [Life Ring](db:rings/ring-life-ring), [Ring of Blades](db:rings/ring-ring-of-blades).
- **Swap when:** nothing new. No weapon from the Wharf suits you.
- **Keep:** the **Drangleic** pieces for later, and the miracle Heal.
::::

::::loot{#lightning-rapier-loot-3 from=10-bastille-1 to=14-cathedral}
- **Look for:** Large Titanite Shards: six make the sword +6. **Twinkling Titanite** for the hammer. Each fighter in this prison who looks like the boss from the Forest roof drops one.
- **Equip if found:** **Craftsman's Hammer** (McDuff's chest). [Old Leo Ring](db:rings/ring-old-leo-ring) in place of the Ring of Binding: it makes stabs stronger when you catch an enemy in the middle of its attack.
- **Swap when:** an enemy is made of stone or wears heavy plate. That is hammer work.
- **Keep:** the Gold Pine Resin.
::::

::::loot{#lightning-rapier-loot-4 from=15-copse-1 to=24-shaded-woods}
- **Look for:** **Titanite Chunks**: one in the Copse, two in the valley, two in Iron Keep. With them the sword is +8 and close to +9. Five more Twinkling Titanite make the hammer +3.
- **Equip if found:** [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1).
- **Swap when:** the enemy is a skeleton. Thrusts pass between the bones.
- **Keep:** about five Gold Pine Resins from the head in the fog.
::::

::::loot{#lightning-rapier-loot-5 from=25-shaded-ruins to=31-rat-tails}
- **Look for:** the **Boltstone** and a Titanite Chunk from the small crystal lizard by the house in the ruins. That Chunk is the sixth and makes the sword **+9**.
- **Equip if found:** [Chloranthy Ring](db:rings/ring-chloranthy-ring), and from 11 Vitality on the Drangleic pieces.
- **Swap when:** a boss resists lightning. [The boss list](db:bosses) tells you.
- **Keep:** [Great Heal](db:spells/spell-great-heal) from the Grave of Saints, for 28 Faith.
::::

::::loot{#lightning-rapier-loot-6 from=32-gutter to=39-crypt-2}
- **Look for:** the first **Titanite Slab**, in the [castle](step:35-castle-1-golem), for the sword's last level, and Twinkling Titanite: four for the hammer's +4, then five for +5.
- **Equip if found:** [Second Dragon Ring](db:rings/ring-second-dragon-ring).
- **Swap when:** you have it. The First Dragon Ring comes off.
- **Keep:** :spoiler[Velstadt's] soul until the route trades it for Sacred Oath.
::::

::::loot{#lightning-rapier-loot-7 from=40-captive to=47-borrowed-stats}
- **Look for:** the last Twinkling Titanite for the hammer, if it isn't +5 yet.
- **Equip if found:** [Third Dragon Ring](db:rings/ring-third-dragon-ring), Idol's Chime.
- **Swap when:** you have 25 Faith again after the stat reset. Then the Idol's Chime replaces the old one.
- **Keep:** the second Boltstone from the Dragon Aerie, for the smith's achievement.
::::

::::loot{#lightning-rapier-loot-8 from=48-shulva-1 to=67-before-ng}
- **Look for:** rings, not weapons.
- **Equip if found:** Flynn's Ring and [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2). The [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) adds lightning damage but makes physical hits hurt more. Only for fights you know well.
- **Swap when:** :spoiler[the Fume Knight] outlasts you. The hammer at **+5** is a fair second try.
- **Leave:** the Ice Rapier. By our estimate it is no better than your finished sword, so don't farm it.
- **Keep:** the finished lightning sword. It carries over, stone and all.
::::

::::loot{#lightning-rapier-loot-9 from=68-r2-start to=87-r3-king}
- **Look for:** the +2 rings the route collects from bosses.
- **Equip if found:** [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2).
- **Swap when:** you farm. Item discovery rings go on for that, and off before a boss.
- **Good to know:** McDuff can't infuse in a new playthrough until you bring him the Dull Ember again. You don't need him to.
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
