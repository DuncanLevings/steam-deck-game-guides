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

::::bracket{#lightning-cleric-b-14-20 stage=early levels="14–20" after=05-heide}
- **Attributes:** Strength **12** for the Mace in one hand. Then Adaptability 8 (Agility 88), Vigor 11.
- **Gear check:** the Mace at +2 or better, a shield, the Life Ring.
::::

::::bracket{#lightning-cleric-b-21-30 stage=early levels="21–30" after=09-pursuer}
- **Attributes:** Intelligence **8** at the Wharf. Everybody needs it there for one talk. Then Vigor 17.
- **Gear check:** Mace +4, Ring of Binding, Clear Bluestone Ring.
::::

::::bracket{#lightning-cleric-b-31-48 stage=early levels="31–48" after=13-sinners-rise}
- **Attributes:** Vigor 20, Adaptability 13 (Agility 92), Endurance 12, Strength 13.
- **Gear check:** Mace **+6** without buying a stone, and the Southern Ritual Band for a second spell.
::::

::::bracket{#lightning-cleric-b-49-65 stage=mid levels="49–65" after=20-iron-keep-2}
- **Attributes:** Faith **22** first, that is ten levels in a row. Then Attunement 13, Endurance 16.
- **Spells:** Lightning Spear and Med Heal. The third slot from the band takes the second Lightning Spear.
- **Gear check:** a **lightning** Mace at +7, and a plain Mace in the bag.
::::

::::bracket{#lightning-cleric-b-66-89 stage=mid levels="66–89" after=30-black-gulch}
- **Attributes:** Faith **30**, Attunement 16, Vigor 25, Adaptability 16 (Agility 96), Strength 16, Faith 32.
- **Spells:** two Lightning Spears, Great Heal, and Fireball or Med Heal.
- **Gear check:** Mace **+10** by the end of Tseldora, the Idol's Chime, Southern Ritual Band+1.
::::

::::bracket{#lightning-cleric-b-90-104 stage=late levels="90–104" after=35-crypt}
- **Attributes:** Faith **42**, then Attunement 20, Vigor 26.
- **Spells:** Great Lightning Spear as soon as you have the Faith, and Sunlight Blade after the Shrine of Amana.
- **Gear check:** the plain Mace at +8, the lightning Mace at +10.
::::

::::bracket{#lightning-cleric-b-105-120 stage=late levels="105–120" after=41-dark-chasm}
- **Attributes:** Vigor **35**. You have been thin for a long time. Then Strength 20, Vitality 11.
- **Spells:** a second Great Lightning Spear. A hidden chest in the [Undead Crypt](step:35-crypt-corridor) has one, for a Pharros' Lockstone. Or Straid sells it for 13,000 once that place's boss is dead.
- **Gear check:** the Third Dragon Ring.
::::

::::bracket{#lightning-cleric-b-121-136 stage=late levels="121–136" after=50-eleum-souls}
- **Attributes:** Faith **50**, Attunement 25, Vitality 14.
- **Spells:** two Great Lightning Spears, Sunlight Blade, Great Heal, and Lightning Spears in what is left.
- **Gear check:** the **Dragon Chime**, now that you can use it.
::::

::::bracket{#lightning-cleric-b-137-150 stage=late levels="137–150" after=57-smithing}
- **Attributes:** Vigor 40, Endurance 20, Vitality 18, Adaptability 17 (Agility 99). All together: Vigor 40, Endurance 20, Vitality 18, Attunement 25, Strength 20, Dexterity 5, Adaptability 17, Intelligence 8, Faith 50.
- **Spells:** try the Splintering Lightning Spear from Eleum Loyce against big bosses.
- **Gear check:** the chime at +5, the lightning Mace +10.
::::

::::bracket{#lightning-cleric-b-151-160 stage=late levels="151–160" after=72-r2-throne}
- **Attributes:** Adaptability **25** (Agility 105), Vigor 42.
- **Gear check:** [Clear Bluestone Ring+2](db:rings/ring-clear-bluestone-ring-plus-2) and [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) from the second playthrough.
::::

::::bracket{#lightning-cleric-b-161-170 stage=late levels="161–170" after=80-r3-medals-1}
- **Attributes:** Faith **55** before the medals are handed in, then Attunement 30.
- **Spells:** Sunlight Spear takes **2** slots and has 2 casts. It comes at the very end, see the last loot block.
- **Gear check:** nothing new.
::::

::::loot{#lightning-cleric-loot-1 from=00-setup to=09-pursuer}
- **Look for:** Titanite Shards. All of them go into the Mace.
- **Equip if found:** the first light shield, the [Drangleic mail and leggings](step:09-pursuer-armour), [Life Ring](step:03-forest-1-ballista), [Chloranthy Ring](step:03-forest-1-ballista), [Ring of Binding](step:05-heide-binding), [Clear Bluestone Ring](step:08-town-1-carhillion).
- **Swap when:** the Drangleic Shield. It needs 16 Strength, so it waits.
- **Keep:** both **Titanite Slabs** you find before Tseldora. The [Pyromancy Flame](step:06-wharf-ship) too: it is for one boss.
::::

::::loot{#lightning-cleric-loot-2 from=10-bastille-1 to=16-skeleton-lords}
- **Look for:** the free Mace in the necromancers' caves. It becomes your plain one.
- **Equip if found:** [Southern Ritual Band](step:12-belfry-luna-band) (Belfry Luna).
- **Swap when:** you have 22 Faith. Heal leaves its slot for Lightning Spear.
- **Leave:** the Craftsman's Hammer in the bag. It needs 10 Dexterity, and the plain Mace does its work.
::::

::::loot{#lightning-cleric-loot-3 from=17-harvest-valley to=31-exiles}
- **Look for:** **Titanite Chunks**. The first six go into the lightning Mace, the next ones, from the spider's lair on, into the plain Mace.
- **Equip if found:** [Sun Seal](step:17-harvest-valley-altar) (Harvest Valley), the second [Lightning Spear](step:18-earthen-peak-spells), [Clear Bluestone Ring+1](step:23-shaded-ruins-rings) and [Chloranthy Ring+1](step:23-shaded-ruins-rings) (Shaded Woods), [Southern Ritual Band+1](step:26-tseldora-1-ritual) (Tseldora), [Great Heal](step:28-grave-of-saints-dust) (Grave of Saints), [Great Lightning Spear](step:31-exiles-talon).
- **Swap when:** you hold the Idol's Chime. It replaces your first one.
- **Keep:** the spare **Boltstone** from the lizard in the Shaded Ruins, for your chime.
::::

::::loot{#lightning-cleric-loot-4 from=32-castle-1 to=42-borrowed-stats}
- **Look for:** Twinkling Titanite for the chime.
- **Equip if found:** [Sunlight Blade](step:34-amana-shard) (Shrine of Amana), [Third Dragon Ring](step:38-dragon-shrine-ring) (Dragon Shrine), [Great Magic Barrier](step:37-aldias-keep-mirrors) (Aldia's Keep, 28 Faith) against casters.
- **Swap when:** you reach 42 Faith. Great Lightning Spear goes into the first slot.
- **Keep:** the **Dragon Chime** from the dark chasms, even though you can't use it yet.
::::

::::loot{#lightning-cleric-loot-5 from=43-shulva-1 to=59-before-ng}
- **Look for:** a few more Twinkling Titanite for the chime. Shulva has plenty.
- **Equip if found:** [Lightning Clutch Ring](step:43-shulva-sanctum-door), [Splintering Lightning Spear](step:49-eleum-1-spear) (50 Faith). The ring means more lightning, but physical hits hurt more. Take it off where you die a lot.
- **Swap when:** you want a bigger weapon. The [Defender Greatsword](db:boss-weapons/boss-defender-greatsword) from the throne guards has lightning of its own, but needs **12** Dexterity: seven more levels.
- **Keep:** [Soothing Sunlight](db:spells/spell-soothing-sunlight). It needs 52 Faith, so not before the third playthrough.
::::

::::loot{#lightning-cleric-loot-6 from=60-r2-start to=79-r3-castle}
- **Look for:** every Sunlight Medal the Falconers leave. You need **30**, and they stay with you between playthroughs.
- **Equip if found:** [Clear Bluestone Ring+2](step:63-r2-copse-lords), [Southern Ritual Band+2](step:66-r2-woods-najka). The [Chime of Want](db:boss-weapons/boss-chime-of-want) needs 15 Intelligence, so leave it in the bag.
- **Swap when:** the second ring band gives you three extra slots. Fill them with a third Lightning Spear or Sacred Oath.
- **Skip:** [Blinding Bolt](db:spells/spell-blinding-bolt) asks for **65** Faith. Own it for the collection, don't build for it.
- **Good to know:** [Wrath of the Gods](db:spells/spell-wrath-of-the-gods) (30 Faith), sold only in the third playthrough, clears a crowd around you.
::::

::::loot{#lightning-cleric-loot-7 from=80-r3-medals-1 to=85-dragon-scales}
- **Look for:** Sunlight Medals up to 30, the longest farm of the route.
- **Equip if found:** [Sunlight Spear](step:81-r3-medals-2-offer) (55 Faith, 2 slots). It is the strongest throw you can get.
- **Be honest with yourself:** it arrives when nearly every boss is behind you. Only optional fights are left for it. The build never counts on it.
- **Swap when:** you farm. Item discovery gear goes on, spell rings off.
::::

::::note{#lightning-cleric-note-betwixt-character for=01-betwixt-character}
Choose **Cleric**, with the **Healing Wares**.
::::

::::note{#lightning-cleric-note-forest-2-smith for=04-forest-2-smith}
Your **Mace** is the weapon to upgrade. All Titanite Shards go into it.
::::

::::note{#lightning-cleric-note-heide-boss for=05-heide-boss}
Your **Mace** is right for him: he is weak to blunt hits.
::::

::::note{#lightning-cleric-note-wharf-ship for=06-wharf-ship}
Keep the **Pyromancy Flame**. You use it, with Fireball, on one boss that shrugs off everything else you have.
::::

::::note{#lightning-cleric-note-town-1-upgrade for=08-town-1-upgrade}
All stones go into the **Mace**: +3, then +4 with your Large Titanite Shards.
::::

::::note{#lightning-cleric-note-town-1-carhillion for=08-town-1-carhillion}
Buy the [Clear Bluestone Ring](db:rings/ring-clear-bluestone-ring) first. The sorceries are only for the checklist.
::::

::::note{#lightning-cleric-note-pursuer-boss for=09-pursuer-boss}
Your **Mace** is right for him: he is weak to blunt hits.

:::plan
Block less than usual. He empties your short green bar in one string.
:::
::::

::::note{#lightning-cleric-note-pursuer-armour for=09-pursuer-armour}
Wear the mail and leggings, if your load stays under 70%. The shield is for you too, but it needs **16** Strength, so it waits.
::::

::::note{#lightning-cleric-note-bastille-1-barrel for=10-bastille-1-barrel}
Keep the **Gold Pine Resin** for the boss of the next part.
::::

::::note{#lightning-cleric-note-bastille-1-mcduff for=10-bastille-1-mcduff}
Large Titanite Shards go into the **Mace**, up to +6. Leave the hammer in the bag. Keep the **Twinkling Titanite** for a later chime.
::::

::::note{#lightning-cleric-note-bastille-2-sentinels for=11-bastille-2-sentinels}
The **Mace** with your **Gold Pine Resin**. It hits both their weaknesses.
::::

::::note{#lightning-cleric-note-belfry-luna-gargoyles for=12-belfry-luna-gargoyles}
The **Mace**. Blunt hits do a third more here.
::::

::::note{#lightning-cleric-note-belfry-luna-band for=12-belfry-luna-band}
Wear it at once. It gives you a second spell.
::::

::::note{#lightning-cleric-note-copse-1-token for=14-copse-1-token}
You need this **Token** at the end of this part. It gets you the stone that puts lightning on your Mace.
::::

::::note{#lightning-cleric-note-copse-1-caves for=14-copse-1-caves}
The **Mace** in this cave becomes your second one. Keep it plain, without an element.
::::

::::note{#lightning-cleric-note-purgatory-chariot for=15-purgatory-chariot}
Lightning does more here, blunt hits a little less.

:::plan
Throw [Lightning Spear](db:spells/spell-lightning-spear) at the horse, if you have it set, and use the Mace after each breath.
:::
::::

::::note{#lightning-cleric-note-skeleton-lords-boss for=16-skeleton-lords-boss}
Your lightning **Mace**. Blunt hits do half as much again. The plain one isn't upgraded yet.
::::

::::note{#lightning-cleric-note-harvest-valley-giants for=17-harvest-valley-giants}
The two **Titanite Chunks** are for the lightning **Mace**. The first makes it +7.
::::

::::note{#lightning-cleric-note-earthen-peak-covetous for=18-earthen-peak-covetous}
Your worst fight: blunt hits and lightning both do little. Set [Fireball](db:spells/spell-fireball), which needs no stats, and use the **Pyromancy Flame**.

:::plan
Hit the tail with the lightning Mace between throws.
:::
::::

::::note{#lightning-cleric-note-earthen-peak-spells for=18-earthen-peak-spells}
A second [Lightning Spear](db:spells/spell-lightning-spear) means three more throws. Set both.
::::

::::note{#lightning-cleric-note-earthen-peak-mytha for=18-earthen-peak-mytha}
The lightning **Mace** and [Fireball](db:spells/spell-fireball). Don't throw lightning: she resists it.
::::

::::note{#lightning-cleric-note-iron-keep-1-smelter for=19-iron-keep-1-smelter}
The **Mace** does a little more than usual. Fireball does nothing here.

:::plan
Throw lightning while it stands with its sword in the floor.
:::
::::

::::note{#lightning-cleric-note-iron-keep-2-king for=20-iron-keep-2-king}
Set both [Lightning Spears](db:spells/spell-lightning-spear). He is weak to lightning and to your **Mace**.

:::plan
Hit the resting hand. Throw while he pulls himself back up.
:::
::::

::::note{#lightning-cleric-note-shaded-ruins-pots for=23-shaded-ruins-pots}
Your Mace already has lightning? Then keep this **Boltstone** for a better chime. Otherwise it goes into the Mace.
::::

::::note{#lightning-cleric-note-tseldora-1-congregation for=26-tseldora-1-congregation}
Set both [Lightning Spears](db:spells/spell-lightning-spear) for the casters. The **Mace** is enough for the crowd.
::::

::::note{#lightning-cleric-note-tseldora-2-crystals for=27-tseldora-2-crystals}
The **Slab** is for the lightning **Mace**, at +9. Chunks you have left over go into the plain Mace.
::::

::::note{#lightning-cleric-note-tseldora-2-freja for=27-tseldora-2-freja}
The lightning **Mace** on a head, with [Fireball](db:spells/spell-fireball) and healing set. Don't throw lightning.
::::

::::note{#lightning-cleric-note-grave-of-saints-dust for=28-grave-of-saints-dust}
[Great Heal](db:spells/spell-great-heal) replaces Med Heal, at 28 Faith.
::::

::::note{#lightning-cleric-note-black-gulch-rotten for=30-black-gulch-rotten}
Throw lightning. The **Mace** does little here, because blunt hits are weak.

:::plan
Save the throws for after the slow chop.
:::
::::

::::note{#lightning-cleric-note-castle-1-riders for=32-castle-1-riders}
Both are weak to lightning and to your **Mace**.

:::plan
Throw [Lightning Spear](db:spells/spell-lightning-spear) at the archer first, then hold the other one off with your shield.
:::
::::

::::note{#lightning-cleric-note-castle-2-prep for=33-castle-2-prep}
The plain **Mace** at **+8** is the weapon for this. Leave the lightning one.
::::

::::note{#lightning-cleric-note-castle-2-mirror for=33-castle-2-mirror}
The plain **Mace**, and only healing in your slots. Lightning does almost nothing, and the shield can throw spells back.
::::

::::note{#lightning-cleric-note-amana-song for=34-amana-song}
Lightning does normal damage.

:::plan
Throw at the open face from just outside the reach of the hands.
:::
::::

::::note{#lightning-cleric-note-crypt-corridor for=35-crypt-corridor}
Spend a **Lockstone** on the hidden wall. The miracle there is a second [Great Lightning Spear](db:spells/spell-great-lightning-spear).
::::

::::note{#lightning-cleric-note-crypt-velstadt for=35-crypt-velstadt}
[Great Lightning Spear](db:spells/spell-great-lightning-spear) at 42 Faith, and the lightning **Mace**. He is weak to both.

:::plan
Keep your throws for the moment he kneels.
:::
::::

::::note{#lightning-cleric-note-crypt-return for=35-crypt-return}
[Sacred Oath](db:spells/spell-sacred-oath) takes four slots. Below 25 Attunement, two spears are better.
::::

::::note{#lightning-cleric-note-throne-guards-boss for=39-throne-guards-boss}
Lightning for both. Cast [Sunlight Blade](db:spells/spell-sunlight-blade) on the **Mace** outside the fog.

:::plan
Keep two throws for the last one, so no revival gets through.
:::
::::

::::note{#lightning-cleric-note-dark-chasm-boss for=41-dark-chasm-boss}
Set every lightning spear you have. It is the only weak point.

:::plan
Throw them before it splits.
:::
::::

::::note{#lightning-cleric-note-dark-chasm-rank for=41-dark-chasm-rank}
Keep the **Dragon Chime**. It is your best casting tool, from **50** Faith.
::::

::::note{#lightning-cleric-note-borrowed-stats-second for=42-borrowed-stats-second}
Change back to the numbers you wrote down. At level 120 that means **42** Faith and **20** Attunement.
::::

::::note{#lightning-cleric-note-shulva-2-sinh for=44-shulva-2-sinh}
[Great Lightning Spear](db:spells/spell-great-lightning-spear) and the lightning **Mace**. Bring the plain Mace as a spare: weapons wear out fast here.

:::plan
Use your throws first. They spare your weapon.
:::
::::

::::note{#lightning-cleric-note-shulva-3-boss for=45-shulva-3-boss}
Spears for the first two, the plain **Mace** for the armoured one.
::::

::::note{#lightning-cleric-note-brume-2-fume for=47-brume-2-fume}
He takes a little less from lightning. Fill your slots with healing as well as spears.

:::plan
Throw only when he is far off after a missed charge. Otherwise use the Mace.
:::
::::

::::note{#lightning-cleric-note-brume-3-demon for=48-brume-3-demon}
[Great Lightning Spear](db:spells/spell-great-lightning-spear) and the lightning **Mace**.
::::

::::note{#lightning-cleric-note-brume-3-alonne for=48-brume-3-alonne}
Nothing you have gets extra damage.

:::plan
One throw or two Mace hits after his slide.
:::
::::

::::note{#lightning-cleric-note-eleum-3-king for=51-eleum-3-king}
Save the big spears for the king. The **Mace** is enough for his knights.

:::plan
Throw after his leap or a missed rush.
:::
::::

::::note{#lightning-cleric-note-dragon-and-king-dragon for=55-dragon-and-king-dragon}
A long fight. Your throws run out, so bring a repaired **Mace**.

:::plan
Throw at his head from one side, after each breath.
:::
::::

::::note{#lightning-cleric-note-smithing-stones for=57-smithing-stones}
Pick the plain **Mace** if your lightning one is already at +10.
::::

::::note{#lightning-cleric-note-throne-nashandra for=58-throne-nashandra}
[Sunlight Blade](db:spells/spell-sunlight-blade) on the lightning **Mace**. Keep some throws for the second fight.
::::

::::note{#lightning-cleric-note-throne-aldia for=58-throne-aldia}
Throw lightning. The **Mace** does little here.

:::plan
Throw when the coat of fire goes out.
:::
::::

::::note{#lightning-cleric-note-before-ng-fume for=59-before-ng-fume}
The same answer as last time: Mace, healing, and a throw only after a missed charge.
::::

::::note{#lightning-cleric-note-r2-start-pursuer for=60-r2-start-pursuer}
The lightning **Mace** and your spears. He is weak to both.
::::

::::note{#lightning-cleric-note-r2-start-dragonrider for=60-r2-start-dragonrider}
The lightning **Mace** and your spears.
::::

::::note{#lightning-cleric-note-r2-wharf-gargoyles for=61-r2-wharf-gargoyles}
The **Mace**, either one.
::::

::::note{#lightning-cleric-note-r2-copse-chariot for=63-r2-copse-chariot}
Throw lightning at the horse.
::::

::::note{#lightning-cleric-note-r2-copse-lords for=63-r2-copse-lords}
Either **Mace**. The ring they drop is for you: wear it at once.
::::

::::note{#lightning-cleric-note-r2-peak-covetous for=64-r2-peak-covetous}
[Fireball](db:spells/spell-fireball) again. Lightning and blunt hits both do little.
::::

::::note{#lightning-cleric-note-r2-peak-mytha for=64-r2-peak-mytha}
The **Mace** and [Fireball](db:spells/spell-fireball). No lightning throws.
::::

::::note{#lightning-cleric-note-r2-keep-smelter for=65-r2-keep-smelter}
The **Mace**. No fire.
::::

::::note{#lightning-cleric-note-r2-keep-king for=65-r2-keep-king}
Lightning spears and the lightning **Mace**.
::::

::::note{#lightning-cleric-note-r2-woods-najka for=66-r2-woods-najka}
Her ring gives you three spell slots. Lightning and blunt hits do normal damage.
::::

::::note{#lightning-cleric-note-r2-woods-congregation for=66-r2-woods-congregation}
Lightning spears for the casters.
::::

::::note{#lightning-cleric-note-r2-woods-freja for=66-r2-woods-freja}
The **Mace** and [Fireball](db:spells/spell-fireball). No lightning throws.
::::

::::note{#lightning-cleric-note-r2-gutter-rotten for=67-r2-gutter-rotten}
Throw lightning. The **Mace** does little.
::::

::::note{#lightning-cleric-note-r2-castle-pursuers for=68-r2-castle-pursuers}
[Sunlight Blade](db:spells/spell-sunlight-blade) on the lightning **Mace** before you walk in.

:::plan
Throw at them from the head of the stairs while they come.
:::
::::

::::note{#lightning-cleric-note-r2-castle-riders for=68-r2-castle-riders}
Lightning spears for the archer first.
::::

::::note{#lightning-cleric-note-r2-castle-mirror for=68-r2-castle-mirror}
The plain **Mace** and healing only.
::::

::::note{#lightning-cleric-note-r2-crypt-velstadt for=69-r2-crypt-velstadt}
Lightning **Mace**, and every spear while he kneels.
::::

::::note{#lightning-cleric-note-r2-tower-depths-fume for=71-r2-tower-depths-fume}
**Mace** and healing.

:::plan
Throw only after a missed charge.
:::
::::

::::note{#lightning-cleric-note-r2-throne-guards for=72-r2-throne-guards}
Lightning for both.
::::

::::note{#lightning-cleric-note-r2-throne-nashandra for=72-r2-throne-nashandra}
Lightning **Mace** with [Sunlight Blade](db:spells/spell-sunlight-blade). Keep throws for the second fight.
::::

::::note{#lightning-cleric-note-r2-throne-aldia for=72-r2-throne-aldia}
Throw lightning. The **Mace** does little.
::::

::::note{#lightning-cleric-note-r3-coast-dragonrider for=73-r3-coast-dragonrider}
The lightning **Mace** and your spears.
::::

::::note{#lightning-cleric-note-r3-keep-1-lords for=75-r3-keep-1-lords}
Either **Mace**.
::::

::::note{#lightning-cleric-note-r3-keep-1-covetous for=75-r3-keep-1-covetous}
[Fireball](db:spells/spell-fireball). Lightning and blunt hits both do little.
::::

::::note{#lightning-cleric-note-r3-keep-1-mytha for=75-r3-keep-1-mytha}
The **Mace** and [Fireball](db:spells/spell-fireball).
::::

::::note{#lightning-cleric-note-r3-keep-2-king for=76-r3-keep-2-king}
Lightning spears and the lightning **Mace**.
::::

::::note{#lightning-cleric-note-r3-woods-chapel for=77-r3-woods-chapel}
Lightning spears for the casters.
::::

::::note{#lightning-cleric-note-r3-woods-freja for=77-r3-woods-freja}
The **Mace** and [Fireball](db:spells/spell-fireball).
::::

::::note{#lightning-cleric-note-r3-gutter-rotten for=78-r3-gutter-rotten}
Throw lightning. The **Mace** does little.
::::

::::note{#lightning-cleric-note-r3-medals-2-offer for=81-r3-medals-2-offer}
[Sunlight Spear](db:spells/spell-sunlight-spear) needs **55** Faith and two slots. It is your strongest throw.
::::

::::note{#lightning-cleric-note-r3-king-road-riders for=82-r3-king-road-riders}
Lightning spears for the archer first.
::::

::::note{#lightning-cleric-note-r3-king-road-mirror for=82-r3-king-road-mirror}
The plain **Mace** and healing only.
::::

::::note{#lightning-cleric-note-r3-king-velstadt for=82-r3-king-velstadt}
Lightning **Mace**, and every spear while he kneels.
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
