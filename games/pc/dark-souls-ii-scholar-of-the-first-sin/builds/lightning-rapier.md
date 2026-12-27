---
id: lightning-rapier
title: "Lightning rapier knight"
summary: "Quick stabs with both hands, then away. Good from the first smith, and many bosses fear lightning. Planned from the numbers, not yet played."
online: "Level 49, when the Rapier turns to lightning"
sources:
  - { title: "DrummerBoy, Full Walkthrough, Optimized Build, All NPC Quests (Scholar). Stat plan adapted to this route, not play-tested", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3131766994" }
stages:
  - { id: early, title: "Plain steel",     from: "level 13" }
  - { id: mid,   title: "Lightning point", from: "level 49" }
  - { id: late,  title: "Sunlight blade",  from: "level 86" }
goals:
  - id: lightning-rapier-own
    kind: item
    target: "Rapier (5 Strength, 12 Dexterity), 1,000 souls"
    by: "04-forest-2"
    unlocks: "Your main weapon for the whole game"
    steps: [lightning-rapier-buy]
  - id: lightning-rapier-lightning
    kind: item
    target: "A lightning Rapier, 9,000 souls in all"
    by: "15-purgatory"
    unlocks: "On paper, nearly half as much damage again"
    steps: [lightning-rapier-infuse]
  - id: lightning-rapier-ten
    kind: item
    target: "Rapier +10"
    by: "28-grave-of-saints"
    unlocks: "Your weapon is finished. Every level after this is for you"
  - id: lightning-rapier-hammer
    kind: item
    target: "Craftsman's Hammer +4"
    by: "33-castle-2"
    unlocks: "An answer to the boss that shrugs off lightning most"
  - id: lightning-rapier-faith-36
    kind: other
    target: "Faith 36, or less with Skeptic's Spices"
    by: "35-crypt"
    unlocks: "[Sunlight Blade](db:spells/spell-sunlight-blade)"
    steps: [lightning-rapier-blade]
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Rapier in both hands, +6 by the Bastille", via: "step:lightning-rapier-buy", fallback: "Your Broadsword" }
      - { stage: mid, item: "Lightning Rapier, +10 in Tseldora", via: "step:lightning-rapier-infuse", fallback: "The plain Rapier with Gold Pine Resin, until the free Boltstone in the [Shaded Ruins](step:23-shaded-ruins-pots)" }
      - { stage: late, item: "Lightning Rapier +10 with Sunlight Blade", via: "step:lightning-rapier-blade", fallback: "The same Rapier with Gold Pine Resin" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "Craftsman's Hammer in both hands (that takes 10 Strength and 10 Dexterity). Never infuse it", via: "step:10-bastille-1-mcduff", fallback: "Mace from Lenigrast, 1,200 (6 Strength in both hands)" }
      - { stage: mid, item: "Craftsman's Hammer +3 before the spider in Tseldora", via: "Twinkling Titanite from the route", fallback: "The hammer at any level" }
      - { stage: late, item: "Craftsman's Hammer +4, then +5", via: "Twinkling Titanite from the Gutter and the castle", fallback: "+3" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Silver Eagle Kite Shield (10 Strength, light), for the walks between bosses", via: "Maughlin in Majula, 1,500", fallback: "Iron Parma, also his, 1,200" }
  - slot: Casting tool
    tiers:
      - { stage: mid, item: "Cleric's Sacred Chime (10 Faith)", via: "Licia, 1,400", fallback: "Priest's Chime (18 Faith) from the [bell tower door](step:12-belfry-luna-door)" }
      - { stage: late, item: "Idol's Chime (25 Faith)", via: "step:42-borrowed-stats-majula", fallback: "Cleric's Sacred Chime" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your Falconer set. Then the Drangleic mail and leggings, with light gloves", via: "step:09-pursuer-armour", fallback: "Falconer set" }
      - { stage: late, item: "Whatever keeps you under 70% load with both weapons on", via: "Third Dragon Ring and Vitality 10 give you more room", fallback: "Drangleic mail and leggings" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Chloranthy Ring](db:rings/ring-chloranthy-ring), [Life Ring](db:rings/ring-life-ring), [Ring of Binding](db:rings/ring-ring-of-binding), then [Ring of Blades](db:rings/ring-ring-of-blades)", via: "The first two from the [Forest](step:03-forest-1-ballista), the last from the [Pursuer](step:09-pursuer-boss)", fallback: "[Blue Seal](db:rings/ring-blue-seal) in an empty slot" }
      - { stage: mid, item: "[Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Second Dragon Ring](db:rings/ring-second-dragon-ring), [Life Ring+1](db:rings/ring-life-ring-plus-1)", via: "step:23-shaded-ruins-rings", fallback: "The plain versions" }
      - { stage: late, item: "[Third Dragon Ring](db:rings/ring-third-dragon-ring), Ring of Blades+1, Chloranthy Ring+1, and [Flynn's Ring](db:rings/ring-flynns-ring) from the first DLC", via: "step:38-dragon-shrine-ring", fallback: "Second Dragon Ring and Life Ring+2" }
---

::::play{#lightning-rapier-play}
- **The idea:** one thin sword, held in both hands. It asks for very few points, so your levels go into health and rolling. Start as a **Knight** and take the **Healing Wares** as your gift: a Life Ring lies in the first big area anyway.
- **Hotbar:** Rapier in the right hand, Craftsman's Hammer in the second right slot. Shield in the left hand, a chime in the second left slot once you have a spell. **Y** puts both hands on the weapon.
- **In a fight:** let the attack finish, step in, two or three quick **RB** stabs, step out. Leave enough stamina for one roll, always.
- **Watch out for:** the Rapier only stabs. It has no wide swing, misses things low on the ground, and wears out fairly quickly. Rest often, and fight groups in doorways.
- **When it is weak:** crowds, and four bosses that resist lightning. Only two of those four, plus the skeleton trio, really need the hammer.
::::

::::play{#lightning-rapier-play-early stage=early}
- **Hotbar:** Rapier and shield, Lifegems and Estus on the items. No spells yet.
- **In a fight:** guard with the shield up to a group, then switch to both hands for a single enemy.
- **Bosses:** two stabs after each big swing. Greed kills you here, not low damage. Use a [Gold Pine Resin](step:10-bastille-1-barrel) on the :spoiler[Ruin Sentinels]. They hate lightning.
- **Watch out for:** you begin with 6 Endurance. Four stabs and a roll empty the bar.
- **Smith:** every shard goes into the Rapier. The Craftsman's Hammer uses Twinkling Titanite, so the two never compete.
::::

::::play{#lightning-rapier-play-mid stage=mid}
- **Hotbar:** lightning Rapier, Craftsman's Hammer, shield, chime. Resins next to the Estus.
- **In a fight:** the same two or three stabs. Swap to the hammer **before** the fog, not in the middle of a fight.
- **Bosses:** the lightning Rapier is at its best against the :spoiler[Executioner's Chariot, Old Iron King, Congregation and the Rotten].
- **:spoiler[Skeleton Lords]:** Craftsman's Hammer in both hands. They resist thrusts.
- **:spoiler[Covetous Demon and Mytha]:** both resist lightning, but thrusts hurt them more than usual. The Rapier still wins. Don't waste a resin.
- **:spoiler[Najka]:** the Rapier. Thrusts hurt her a third more than normal.
- **:spoiler[The Duke's Dear Freja]:** she resists thrusts **and** lightning. Take the hammer, at **+3**.
- **Resin:** the head in the fog of the Shaded Woods sells [Gold Pine Resin](step:22-shaded-woods-vengarl) for 1,500. Buy about five before you finish his story. It adds to the lightning you already have.
::::

::::play{#lightning-rapier-play-late stage=late}
- **Hotbar:** [Sunlight Blade](db:spells/spell-sunlight-blade) in the first slot. You get **one** cast for each rest, so use it just outside the fog. [Great Heal](db:spells/spell-great-heal) (28 Faith) in the second. With 20 Attunement you may set [Sacred Oath](db:spells/spell-sacred-oath) instead, which takes **four** slots. At 30 Attunement all three fit.
- **In a fight:** cast, hold the Rapier in both hands, and use the glow while it lasts. Stab only when you are sure.
- **:spoiler[Looking Glass Knight]:** lightning does almost nothing. Craftsman's Hammer **+4**, both hands, and no Sunlight Blade.
- **:spoiler[Varg, the armoured one of the three explorers]:** he resists every element. Kill the other two with the Rapier, then change to the hammer.
- **Bosses:** Sunlight Blade shines against :spoiler[Velstadt, the throne guards, Darklurker, Sinh, the blue Smelter Demon, the Burnt Ivory King, Nashandra and Aldia].
- **No help from lightning:** the :spoiler[Fume Knight, Sir Alonne, Vendrick and the Ancient Dragon] just take longer. Hit once, not three times.
- **Later playthroughs:** the bosses have more health and hit harder, while your weapon can't grow any more. Your gains are now rings and Agility 105.
::::

::::bracket{#lightning-rapier-b-13-20 stage=early levels="13–20"}
- **Attributes:** Dexterity **12** first, for the Rapier. Then Adaptability 10, Vigor 14.
- **Gear check:** a Rapier at +2 or better, the Life Ring and the Chloranthy Ring.
::::

::::bracket{#lightning-rapier-b-21-30 stage=early levels="21–30"}
- **Attributes:** Intelligence **8** at the Wharf. Everybody needs it there for one talk. Then Adaptability **15** (Agility 92).
- **Gear check:** Rapier +4 and the Ring of Binding.
::::

::::bracket{#lightning-rapier-b-31-48 stage=early levels="31–48"}
- **Attributes:** Vigor 20, Adaptability **20** (Agility 96), Endurance 13.
- **Gear check:** Rapier **+6** without buying a stone, the Ring of Blades, and the Craftsman's Hammer +1.
::::

::::bracket{#lightning-rapier-b-49-65 stage=mid levels="49–65"}
- **Attributes:** Vigor 30, then Endurance 20.
- **Gear check:** a **lightning** Rapier at +7, and the hammer at +2 by the end of Iron Keep.
::::

::::bracket{#lightning-rapier-b-66-85 stage=mid levels="66–85"}
- **Attributes:** Attunement 10 for your first slot, then Faith 20.
- **Spells:** [Heal](db:spells/spell-heal) at 12 Faith, [Med Heal](db:spells/spell-med-heal) at 18.
- **Gear check:** Rapier **+10** by the end of Tseldora, hammer +3, the Second Dragon Ring.
::::

::::bracket{#lightning-rapier-b-86-101 stage=late levels="86–101"}
- **Attributes:** Faith **36**. If you use spices on Sunlight Blade, stop earlier and put the rest into Vigor.
- **Spells:** [Great Heal](db:spells/spell-great-heal) at 28 Faith, then [Sunlight Blade](db:spells/spell-sunlight-blade) after the Shrine of Amana.
- **Gear check:** hammer +4 before the mirror knight.
::::

::::bracket{#lightning-rapier-b-102-120 stage=late levels="102–120"}
- **Attributes:** Attunement 13 for a second slot, then Vigor 46.
- **Spells:** Sunlight Blade and Great Heal.
- **Gear check:** the Third Dragon Ring.
- **Stat reset:** the [borrowed stats](step:lightning-rapier-reset) give you a chance to move three points.
::::

::::bracket{#lightning-rapier-b-121-136 stage=late levels="121–136"}
- **Attributes:** from the numbers after your reset: Vigor 50, Faith 40, Attunement 20 for four slots, Dexterity 15.
- **Spells:** Sunlight Blade, Great Heal, Med Heal. Or Sacred Oath alone.
- **Gear check:** [Flynn's Ring](db:rings/ring-flynns-ring) on. It likes a **low** load limit, so your small Vitality helps.
::::

::::bracket{#lightning-rapier-b-137-150 stage=late levels="137–150"}
- **Attributes:** Attunement **30** for six slots, Strength 13, Vitality 10. All together: Vigor 50, Endurance 20, Vitality 10, Attunement 30, Strength 13, Dexterity 15, Adaptability 17, Intelligence 8, Faith 40.
- **Spells:** Sacred Oath, Sunlight Blade and Great Heal at the same time.
- **Gear check:** hammer +5, the two dragon and blade rings.
::::

::::bracket{#lightning-rapier-b-151-160 stage=late levels="151–160"}
- **Attributes:** Adaptability **24** (Agility 105), Vitality 13.
- **Gear check:** [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2) and [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2) from the second playthrough.
::::

::::bracket{#lightning-rapier-b-161-170 stage=late levels="161–170"}
- **Attributes:** Faith 50. It adds only a little damage now. If you die often, Vitality for heavier armour is just as good.
- **Gear check:** nothing new. Enjoy it.
::::

::::loot{#lightning-rapier-loot-1 from=00-setup to=09-pursuer}
- **Look for:** Titanite Shards. By the Wharf you have found enough for **+3**, and two Large Shards for +4.
- **Equip if found:** [Old Leo Ring](db:rings/ring-old-leo-ring) from the Cathedral of Blue. It makes stabs stronger when you catch an enemy in the middle of its attack.
- **Swap when:** you own the Rapier. The Broadsword stays in the bag.
- **Keep:** both **Titanite Slabs** you find before Tseldora, and every Twinkling Titanite.
::::

::::loot{#lightning-rapier-loot-2 from=10-bastille-1 to=20-iron-keep-2}
- **Look for:** **Titanite Chunks**. Two lie in Harvest Valley. The first makes the Rapier +7.
- **Equip if found:** Craftsman's Hammer (McDuff's chest) and Ring of Blades+1 (Iron Keep).
- **Swap when:** an enemy is made of bones or stone. That is hammer work.
- **Keep:** each **Skeptic's Spice**. Four lie in Belfry Luna and Sinners' Rise alone. They are for one spell only.
::::

::::loot{#lightning-rapier-loot-3 from=21-town-2 to=31-exiles}
- **Look for:** four more Chunks: two in the Shaded Ruins, one in the Doors of Pharros, one in Tseldora's den. Together with a Slab they finish the Rapier.
- **Equip if found:** Chloranthy Ring+1, Second Dragon Ring.
- **Swap when:** you hold Life Ring+1 and a dragon ring. Then the Ring of Binding can go.
- **Keep:** the **Boltstone** from the lizard in the Shaded Ruins if you skipped the one from Targray. It turns your Rapier to lightning for 2,000.
::::

::::loot{#lightning-rapier-loot-4 from=32-castle-1 to=42-borrowed-stats}
- **Look for:** three Twinkling Titanite in the first castle part. They make the hammer +4.
- **Equip if found:** Third Dragon Ring (Dragon Shrine).
- **Swap when:** a boss resists lightning. [The boss list](db:bosses) tells you.
- **Keep:** :spoiler[Velstadt's] soul until the route trades it for Sacred Oath.
::::

::::loot{#lightning-rapier-loot-5 from=43-shulva-1 to=59-before-ng}
- **Look for:** Twinkling Titanite for the hammer's last level. Shulva has plenty.
- **Equip if found:** Flynn's Ring. The [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) adds lightning damage but makes physical hits hurt more. Only for fights you know well.
- **Swap when:** the :spoiler[Fume Knight] outlasts you. He resists lightning a little, so the hammer at **+5** is a fair second try.
- **Optional:** the **Ice Rapier** (13 Strength, 15 Dexterity) drops in Eleum Loyce at 2% from the soldiers with rapiers. By our estimate it is **no better** than your Rapier +10, so don't farm it.
- **Keep:** the finished lightning Rapier. It carries over, stone and all.
::::

::::loot{#lightning-rapier-loot-6 from=60-r2-start to=85-dragon-scales}
- **Look for:** the +2 rings the route collects from bosses.
- **Equip if found:** Chloranthy Ring+2 and Ring of Blades+2.
- **Swap when:** you farm. Item discovery rings go on for that, and off before a boss.
- **Good to know:** McDuff can't infuse in a new playthrough until you bring him the Dull Ember again. You don't need him to.
::::

:::step{#lightning-rapier-buy kind=prep priority=required est=3m after=03-forest-1-loop before=04-forest-2-boss grants="The weapon you use to the end of the game"}
### Buy the Rapier before you upgrade anything
Lenigrast's shop opens in the next steps. Don't let him touch your Broadsword.

1. Raise **Dexterity to 12** with the Emerald Herald. That is 4 levels.
2. When you unlock the smith's shop, buy the **Rapier** for **1,000** souls. Its Strength need is only 5.
3. Give **all** Titanite Shards to the Rapier. He sells more for 800 each.
4. Put it in your right hand and press **Y** to hold it with both.

Done when: the **Rapier** is in your hand at **+1** or better.
:::

:::step{#lightning-rapier-infuse kind=prep priority=recommended est=8m after=14-copse-1-shard before=15-purgatory-chariot grants="A lightning Rapier. On paper it goes from about 220 to 320 at +6" ifSkipped="Use the free Boltstone from the Shaded Ruins, about eight parts later. Then you only pay McDuff"}
### Turn the Rapier to lightning
You need the **Token of Fidelity** from the pillar in the Copse and **9,000** souls. If you left the Token for the broken bridge, get it there first and come back to this step before the boss.

1. Warp to **The Blue Cathedral** and go up to **Targray**. With the Token he lets you join the Blue Sentinels, and then he trades. Joining this early costs you nothing. A later step brings you back for his gesture and a miracle.
2. Buy one **Boltstone** for **7,000** souls.
3. Warp to **McDuff's Workshop**. He already has the Dull Ember from you. Choose to infuse the Rapier with the stone, for **2,000** souls.
4. The Rapier keeps its level. You go on upgrading it as before.

The next boss is weak to lightning, so it pays off at once.

Done when: the Rapier's name says **Lightning**.
:::

:::step{#lightning-rapier-blade kind=prep priority=recommended est=6m after=34-amana-gate before=35-crypt-velstadt grants="A lot more lightning for one boss fight per rest" ifSkipped="Use Gold Pine Resin instead"}
### Learn to cast Sunlight Blade
The route has just given you [Sunlight Blade](db:spells/spell-sunlight-blade). It asks for **36** Faith.

1. Not there yet? Use your **Skeptic's Spices** on this spell. Each one lowers its Faith need a little, for good. Look at the new number after each.
2. If that isn't enough, buy the missing levels in Faith.
3. You need a chime. Licia sells the **Cleric's Sacred Chime** for 1,400.
4. Rest, open **Attune Spells** and set the miracle.
5. Before a boss: chime out, cast outside the fog, then both hands on the Rapier.

Done when: you've cast it once and the Rapier glows.
:::

:::step{#lightning-rapier-reset kind=prep priority=required est=5m after=42-borrowed-stats-check before=42-borrowed-stats-first grants="Both sets of numbers for the stat reset"}
### Write down both sets of numbers
One Soul Vessel changes you, a second one changes you back. These are for **level 120**.

**While you borrow:** Intelligence **30**, Faith **35**, and Dexterity **12** so that you can still use the Rapier. You need level 73 for these three. Put the rest into Vigor.

**When you change back:**

- Vigor **48**, Endurance **20**, Vitality **8**
- Attunement **13**, Strength **11**, Dexterity **12**
- Adaptability **17**, Intelligence **8**, Faith **36**

Below level 120, take one point off Vigor for each level. Above it, add one until 50, then raise Faith to 40.

Adaptability goes from 20 to 17 on purpose. Your Attunement now makes up for it, and Agility stays at 96. If spices lowered Sunlight Blade, you can leave Faith at the number it now asks for.

Done when: you've noted both sets.
:::
