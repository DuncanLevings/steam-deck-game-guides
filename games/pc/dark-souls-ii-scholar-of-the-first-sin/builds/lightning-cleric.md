---
id: lightning-cleric
title: "Lightning cleric"
summary: "Mace and shield up close, thrown lightning from afar, and your own healing. Slow to start, strong from the windmill on. Planned from the numbers, not yet played."
online: "Level 58, with Lightning Spear and a lightning Mace"
sources:
  - { title: "SlashPwnt, Lightning Blade build. End state only, edition not stated. Stages are ours, not play-tested", url: "https://darksouls2.wiki.fextralife.com/Subcontent:PvE_Builds_64_Lightning_Blade_Build" }
  - { title: "Jimbos with Caldorien, The Strength Cleric starting guide (Scholar). Used for the opening", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=510006833" }
stages:
  - { id: early, title: "Mace and shield",  from: "level 14" }
  - { id: mid,   title: "First lightning",  from: "level 49" }
  - { id: late,  title: "Great lightning",  from: "level 90" }
goals:
  - id: lightning-cleric-faith-22
    kind: other
    target: "Faith 22"
    by: "15-purgatory"
    unlocks: "Casting [Lightning Spear](db:spells/spell-lightning-spear)"
    steps: [lightning-cleric-infuse]
  - id: lightning-cleric-mace
    kind: item
    target: "A lightning Mace, 9,000 souls in all"
    by: "15-purgatory"
    unlocks: "On paper, nearly half as much damage again"
    steps: [lightning-cleric-infuse]
  - id: lightning-cleric-chime
    kind: item
    target: "Idol's Chime (25 Faith to use, 30 Faith to be given it)"
    by: "26-tseldora-1"
    unlocks: "A stronger casting tool"
    steps: [lightning-cleric-idol]
  - id: lightning-cleric-second-mace
    kind: item
    target: "A second Mace, plain, at +8"
    by: "33-castle-2"
    unlocks: "An answer to the boss that shrugs off lightning most"
    steps: [lightning-cleric-plain]
  - id: lightning-cleric-faith-42
    kind: other
    target: "Faith 42"
    by: "35-crypt"
    unlocks: "Casting [Great Lightning Spear](db:spells/spell-great-lightning-spear)"
  - id: lightning-cleric-faith-50
    kind: other
    target: "Faith 50"
    by: "58-throne"
    unlocks: "The Dragon Chime and [Splintering Lightning Spear](db:spells/spell-splintering-lightning-spear)"
  - id: lightning-cleric-faith-55
    kind: other
    target: "Faith 55"
    by: "81-r3-medals-2"
    unlocks: "Casting [Sunlight Spear](db:spells/spell-sunlight-spear), once 30 medals have earned it"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Mace (12 Strength, 5 Dexterity), +6 in the Bastille", via: "You start with it as a Cleric", fallback: "Lenigrast sells another for 1,200" }
      - { stage: mid, item: "Lightning Mace, +10 in Tseldora", via: "step:lightning-cleric-infuse", fallback: "The plain Mace with Gold Pine Resin, until the free Boltstone in the [Shaded Ruins](step:23-shaded-ruins-pots)" }
      - { stage: late, item: "Lightning Mace +10 with [Sunlight Blade](db:spells/spell-sunlight-blade) (36 Faith)", via: "step:34-amana-shard", fallback: "The same Mace without the spell" }
  - slot: Second weapon
    tiers:
      - { stage: mid, item: "A plain Mace. Never infuse it", via: "step:14-copse-1-caves", fallback: "One from Lenigrast, 1,200" }
      - { stage: late, item: "The plain Mace at +8 or better", via: "step:lightning-cleric-plain", fallback: "+6, with stones from McDuff" }
  - slot: Casting tool
    tiers:
      - { stage: early, item: "Cleric's Sacred Chime (10 Faith)", via: "You start with it as a Cleric", fallback: "Licia sells another for 1,400" }
      - { stage: mid, item: "Idol's Chime (25 Faith), raised with Twinkling Titanite", via: "step:lightning-cleric-idol", fallback: "Cleric's Sacred Chime with a few shards in it" }
      - { stage: late, item: "Dragon Chime (50 Faith)", via: "step:41-dark-chasm-rank", fallback: "Idol's Chime" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Silver Eagle Kite Shield (10 Strength, light)", via: "Maughlin in Majula, 1,500", fallback: "Iron Parma, also his, 1,200" }
      - { stage: mid, item: "Drangleic Shield (16 Strength). It blocks all physical damage", via: "step:09-pursuer-armour", fallback: "Silver Eagle Kite Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your robes, then the Drangleic mail and leggings", via: "step:09-pursuer-armour", fallback: "Hard Leather pieces from Maughlin" }
      - { stage: late, item: "The heaviest you can wear under 70% load", via: "Vitality 14 and more, and the Third Dragon Ring", fallback: "Drangleic mail and leggings" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Life Ring](db:rings/ring-life-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Ring of Binding](db:rings/ring-ring-of-binding), [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring)", via: "The first two from the [Forest](step:03-forest-1-ballista), the last from [Carhillion](step:08-town-1-carhillion), 2,000", fallback: "[Blue Seal](db:rings/ring-blue-seal) in an empty slot" }
      - { stage: mid, item: "[Southern Ritual Band](db:rings/ring-southern-ritual-band), [Clear Bluestone Ring+1](db:rings/ring-clear-bluestone-ring-plus-1), [Sun Seal](db:rings/ring-sun-seal), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1)", via: "step:12-belfry-luna-band", fallback: "The plain versions" }
      - { stage: late, item: "[Third Dragon Ring](db:rings/ring-third-dragon-ring), [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), Clear Bluestone Ring+1, and [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring) from the first DLC or the Sun Seal", via: "step:38-dragon-shrine-ring", fallback: "[Second Dragon Ring](db:rings/ring-second-dragon-ring) and Sun Seal" }
---

::::play{#lightning-cleric-play}
- **The idea:** throw lightning when a boss gives you distance, hit with the Mace when it doesn't, and heal yourself between fights. Start as a **Cleric** with the **Healing Wares**.
- **Hotbar:** Mace in the right hand, plain Mace in the second right slot. Shield in the left hand, chime in the second left slot. Spells on the D-pad.
- **In a fight:** block or roll the attack, one or two Mace hits, back off. If the enemy steps away too, change to the chime and throw.
- **Watch out for:** a throw takes about as long as a drink. Never cast while something is swinging at you. Your miracles come back only at a bonfire.
- **When it is weak:** the first ten hours, before any lightning. After that, four bosses resist it. The build also has to feed Faith, health and slots, so all three grow slowly.
::::

::::play{#lightning-cleric-play-early stage=early}
- **Hotbar:** [Heal](db:spells/spell-heal), in your only spell slot. Use it on the road and keep the Estus for bosses.
- **In a fight:** shield up, wait, one hit, shield up. The Mace is slow but staggers well.
- **Bosses:** the Mace does **strike** damage, which most early bosses dislike: the :spoiler[Dragonrider, Pursuer, Ruin Sentinels and Belfry Gargoyles]. This is your best tool until lightning arrives.
- **Watch out for:** you begin with 3 Endurance and 4 Adaptability. You run out of breath fast and roll badly. Block more than you roll.
::::

::::play{#lightning-cleric-play-mid stage=mid}
- **Hotbar:** [Lightning Spear](db:spells/spell-lightning-spear) (22 Faith), **3** casts for each copy. Licia sells one and the windmill holds another, so you can set **two**. Then [Med Heal](db:spells/spell-med-heal) (18), and [Great Heal](db:spells/spell-great-heal) (28) after the Grave of Saints.
- **In a fight:** open with a throw while the enemy walks up, then shield and Mace. Throw again only when it backs off.
- **Bosses:** throw at :spoiler[the Chariot's horse, the Old Iron King, the Congregation and the Rotten]. All are weak to lightning.
- **Don't throw at:** :spoiler[the Covetous Demon, Mytha and Freja]. Set healing instead.
- **:spoiler[Covetous Demon]:** it shrugs off strikes too, your worst fight. Set [Fireball](db:spells/spell-fireball), which needs no stats, and use the Pyromancy Flame from the [ship](step:06-wharf-ship). Hit the tail with the lightning Mace between throws.
- **:spoiler[Mytha and Freja]:** strikes hurt both. The lightning Mace still does more than the plain one. Fireball helps here as well.
- **:spoiler[Skeleton Lords]:** Mace, any kind. Bones hate it.
::::

::::play{#lightning-cleric-play-late stage=late}
- **Hotbar:** [Great Lightning Spear](db:spells/spell-great-lightning-spear) (42 Faith), Lightning Spear, [Sunlight Blade](db:spells/spell-sunlight-blade) (36) for the Mace, Great Heal.
- **In a fight:** normal enemies get the Mace. Save the throws for casters and for the boss.
- **Bosses:** cast Sunlight Blade outside the fog. Throw the great spears first, at long range, then finish with the Mace.
- **:spoiler[Looking Glass Knight]:** the plain Mace, at **+8**, and only healing in your slots. His shield can throw spells back.
- **:spoiler[Varg, the armoured one of the three explorers]:** resists every element. Spears for his two friends, the plain Mace for him.
- **Weak to lightning:** :spoiler[Velstadt, the throne guards, Darklurker, Sinh, the blue Smelter Demon, the Burnt Ivory King, Nashandra and Aldia]. For the last of them, throw rather than strike: the Mace does little to him.
- **[Sacred Oath](db:spells/spell-sacred-oath)** takes four slots. It pays with 25 Attunement or more. Below that, two spears are better.
- **Later playthroughs:** more boss health, the same number of casts. Expect to finish more fights with the Mace.
::::

::::bracket{#lightning-cleric-b-14-20 stage=early levels="14–20"}
- **Attributes:** Strength **12** for the Mace in one hand. Then Adaptability 8 (Agility 88), Vigor 11.
- **Gear check:** the Mace at +2 or better, a shield, the Life Ring.
::::

::::bracket{#lightning-cleric-b-21-30 stage=early levels="21–30"}
- **Attributes:** Intelligence **8** at the Wharf. Everybody needs it there for one talk. Then Vigor 17.
- **Gear check:** Mace +4, Ring of Binding, Clear Bluestone Ring.
::::

::::bracket{#lightning-cleric-b-31-48 stage=early levels="31–48"}
- **Attributes:** Vigor 20, Adaptability 13 (Agility 92), Endurance 12, Strength 13.
- **Gear check:** Mace **+6** without buying a stone, and the Southern Ritual Band for a second spell.
::::

::::bracket{#lightning-cleric-b-49-65 stage=mid levels="49–65"}
- **Attributes:** Faith **22** first, that is ten levels in a row. Then Attunement 13, Endurance 16.
- **Spells:** Lightning Spear and Med Heal. The third slot from the band takes the second Lightning Spear.
- **Gear check:** a **lightning** Mace at +7, and a plain Mace in the bag.
::::

::::bracket{#lightning-cleric-b-66-89 stage=mid levels="66–89"}
- **Attributes:** Faith **30**, Attunement 16, Vigor 25, Adaptability 16 (Agility 96), Strength 16, Faith 32.
- **Spells:** two Lightning Spears, Great Heal, and Fireball or Med Heal.
- **Gear check:** Mace **+10** by the end of Tseldora, the Idol's Chime, Southern Ritual Band+1.
::::

::::bracket{#lightning-cleric-b-90-104 stage=late levels="90–104"}
- **Attributes:** Faith **42**, then Attunement 20, Vigor 26.
- **Spells:** Great Lightning Spear as soon as you have the Faith, and Sunlight Blade after the Shrine of Amana.
- **Gear check:** the plain Mace at +8 before the mirror knight.
::::

::::bracket{#lightning-cleric-b-105-120 stage=late levels="105–120"}
- **Attributes:** Vigor **35**. You have been thin for a long time. Then Strength 20, Vitality 11.
- **Spells:** a second Great Lightning Spear. A hidden chest in the [Undead Crypt](step:35-crypt-corridor) has one, for a Pharros' Lockstone. Or Straid sells it for 13,000 once that place's boss is dead.
- **Gear check:** the Third Dragon Ring.
::::

::::bracket{#lightning-cleric-b-121-136 stage=late levels="121–136"}
- **Attributes:** Faith **50**, Attunement 25, Vitality 14.
- **Spells:** two Great Lightning Spears, Sunlight Blade, Great Heal, and Lightning Spears in what is left.
- **Gear check:** the **Dragon Chime**, now that you can use it.
::::

::::bracket{#lightning-cleric-b-137-150 stage=late levels="137–150"}
- **Attributes:** Vigor 40, Endurance 20, Vitality 18, Adaptability 17 (Agility 99). All together: Vigor 40, Endurance 20, Vitality 18, Attunement 25, Strength 20, Dexterity 5, Adaptability 17, Intelligence 8, Faith 50.
- **Spells:** try the Splintering Lightning Spear from Eleum Loyce against big bosses.
- **Gear check:** the chime at +5, the lightning Mace +10.
::::

::::bracket{#lightning-cleric-b-151-160 stage=late levels="151–160"}
- **Attributes:** Adaptability **25** (Agility 105), Vigor 42.
- **Gear check:** [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2) and [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) from the second playthrough.
::::

::::bracket{#lightning-cleric-b-161-170 stage=late levels="161–170"}
- **Attributes:** Faith **55** before the medals are handed in, then Attunement 30.
- **Spells:** Sunlight Spear takes **2** slots and has 2 casts. It comes at the very end, see the last loot block.
- **Gear check:** nothing new.
::::

::::loot{#lightning-cleric-loot-1 from=00-setup to=09-pursuer}
- **Look for:** Titanite Shards. All of them go into the Mace.
- **Equip if found:** the first light shield, Clear Bluestone Ring.
- **Swap when:** the Drangleic Shield. It needs 16 Strength, so it waits.
- **Keep:** both **Titanite Slabs** you find before Tseldora. The [Pyromancy Flame](step:06-wharf-ship) too: it is for one boss.
::::

::::loot{#lightning-cleric-loot-2 from=10-bastille-1 to=16-skeleton-lords}
- **Look for:** the free Mace in the necromancers' caves. It becomes your plain one.
- **Equip if found:** [Southern Ritual Band](db:rings/ring-southern-ritual-band) (Belfry Luna).
- **Swap when:** you have 22 Faith. Heal leaves its slot for Lightning Spear.
- **Leave:** the Craftsman's Hammer in the bag. It needs 10 Dexterity, and the plain Mace does its work.
::::

::::loot{#lightning-cleric-loot-3 from=17-harvest-valley to=31-exiles}
- **Look for:** **Titanite Chunks**. The first six go into the lightning Mace, the next ones, from the spider's lair on, into the plain Mace.
- **Equip if found:** [Sun Seal](db:rings/ring-sun-seal) (Harvest Valley), the second [Lightning Spear](step:18-earthen-peak-spells), Southern Ritual Band+1 (Tseldora), [Great Lightning Spear](step:31-exiles-talon).
- **Swap when:** you hold the Idol's Chime. It replaces your first one.
- **Keep:** the spare **Boltstone** from the lizard in the Shaded Ruins, for your chime.
::::

::::loot{#lightning-cleric-loot-4 from=32-castle-1 to=42-borrowed-stats}
- **Look for:** Twinkling Titanite for the chime.
- **Equip if found:** Third Dragon Ring (Dragon Shrine), [Great Magic Barrier](db:spells/spell-great-magic-barrier) (Aldia's Keep, 28 Faith) against casters.
- **Swap when:** you reach 42 Faith. Great Lightning Spear goes into the first slot.
- **Keep:** the **Dragon Chime** from the dark chasms, even though you can't use it yet.
::::

::::loot{#lightning-cleric-loot-5 from=43-shulva-1 to=59-before-ng}
- **Look for:** a few more Twinkling Titanite for the chime. Shulva has plenty.
- **Equip if found:** [Lightning Clutch Ring](db:rings/ring-lightning-clutch-ring). More lightning, but physical hits hurt more. Take it off where you die a lot.
- **Swap when:** you want a bigger weapon. The [Defender Greatsword](db:boss-weapons/boss-defender-greatsword) from the throne guards has lightning of its own, but needs **12** Dexterity: seven more levels.
- **Keep:** [Soothing Sunlight](db:spells/spell-soothing-sunlight). It needs 52 Faith, so not before the third playthrough.
::::

::::loot{#lightning-cleric-loot-6 from=60-r2-start to=79-r3-castle}
- **Look for:** every Sunlight Medal the Falconers leave. You need **30**, and they stay with you between playthroughs.
- **Equip if found:** Clear Bluestone Ring+2, Southern Ritual Band+2. The [Chime of Want](db:boss-weapons/boss-chime-of-want) needs 15 Intelligence, so leave it in the bag.
- **Swap when:** the second ring band gives you three extra slots. Fill them with a third Lightning Spear or Sacred Oath.
- **Skip:** [Blinding Bolt](db:spells/spell-blinding-bolt) asks for **65** Faith. Own it for the collection, don't build for it.
- **Good to know:** [Wrath of the Gods](db:spells/spell-wrath-of-the-gods) (30 Faith), sold only in the third playthrough, clears a crowd around you.
::::

::::loot{#lightning-cleric-loot-7 from=80-r3-medals-1 to=85-dragon-scales}
- **Look for:** Sunlight Medals up to 30, the longest farm of the route.
- **Equip if found:** [Sunlight Spear](db:spells/spell-sunlight-spear) (55 Faith, 2 slots). It is the strongest throw you can get.
- **Be honest with yourself:** it arrives when nearly every boss is behind you. Only optional fights are left for it. The build never counts on it.
- **Swap when:** you farm. Item discovery gear goes on, spell rings off.
::::

:::step{#lightning-cleric-infuse kind=prep priority=recommended est=10m after=14-copse-1-shard before=15-purgatory-chariot grants="A lightning Mace, from about 250 to 370 on paper at +6, and your first thrown lightning" ifSkipped="Use the free Boltstone from the Shaded Ruins and the free Lightning Spear from the windmill. Until then you are a plain Mace fighter"}
### Turn to lightning
You need the **Token of Fidelity** from the pillar in the Copse and **9,000** souls, plus 6,000 for the spell. If you left the Token for the broken bridge, get it there first and come back to this step before the boss.

1. Warp to **The Blue Cathedral** and go up to **Targray**. With the Token he lets you join the Blue Sentinels, and then he trades. Joining this early costs you nothing. A later step brings you back for his gesture and a miracle.
2. Buy one **Boltstone** for **7,000** souls.
3. Warp to **McDuff's Workshop**. He already has the Dull Ember from you. Choose to infuse the Mace with the stone, for **2,000** souls. It keeps its level.
4. In Majula, raise **Faith to 22** and buy [Lightning Spear](db:spells/spell-lightning-spear) from Licia for **6,000** souls. Set it at the bonfire.
5. Not enough souls for everything? The Mace first. A second copy of the spell is free in the windmill.

The next boss is weak to lightning, so it pays off at once.

Done when: the Mace's name says **Lightning**, and Lightning Spear is set or waits for the windmill.
:::

:::step{#lightning-cleric-idol kind=prep priority=recommended est=7m after=24-rosabeth-herald before=26-tseldora-1-congregation grants="A stronger chime, long before the rest of the route visits her for it" ifSkipped="You get it later, with the borrowed stats, and throw weaker lightning until then"}
### Earn the Idol's Chime from Licia
1. Raise **Faith to 30** with levels. Rings don't count for this.
2. Go down to the round room under Majula and talk to **Licia** until she repeats herself. She gives you the **Idol's Chime** and a set of holy clothes.
3. Raise it with **Twinkling Titanite**: +1 takes one, +2 two, +3 three. No other weapon of yours needs that stone.
4. **Optional:** you hold a spare **Boltstone** from the Shaded Ruins. Let McDuff infuse the chime with it for 2,000 souls. Your lightning then does about a tenth more, by our estimate.

Done when: the **Idol's Chime** is in your second left slot.
:::

:::step{#lightning-cleric-plain kind=prep priority=recommended est=5m after=30-black-gulch-hexes before=33-castle-2-mirror grants="A weapon that ignores lightning resistance" ifSkipped="The mirror knight takes much longer"}
### Raise the plain Mace
One boss in the castle shrugs off almost all lightning. A plain Mace is as good there as your lightning one from about **+8**, and better above that.

1. Take the second **Mace**, the one from the necromancers' caves. Don't infuse it.
2. It needs 6 Titanite Shards for +3 and 6 Large Titanite Shards for +6. Chloanne in Majula sells what you lack, and McDuff sells the large ones without limit.
3. The spider's lair in Tseldora gave you **four Titanite Chunks** more than the first Mace needed. Three of them take this one to **+8**.

Done when: the plain Mace is at **+8**, or at +6 if your Chunks are gone.
:::

:::step{#lightning-cleric-reset kind=prep priority=required est=5m after=42-borrowed-stats-check before=42-borrowed-stats-first grants="Both sets of numbers for the stat reset"}
### Write down both sets of numbers
You have more than 35 Faith already. Only the Intelligence is missing. One Soul Vessel changes you, a second one changes you back. These are for **level 120**.

**While you borrow:** Intelligence **30**, Faith **42**, Attunement **20**, Strength **12**. You can still cast and swing. You need level 81 for these. Put the rest into Vigor.

**When you change back:**

- Vigor **35**, Endurance **16**, Vitality **11**
- Attunement **20**, Strength **20**, Dexterity **5**
- Adaptability **16**, Intelligence **8**, Faith **42**

Below level 120, take one point off Vigor for each level. Above it, add one to Faith for each level until 50.

You may have the Idol's Chime from Licia already. Then skip her on this trip.

Done when: you've noted both sets.
:::
