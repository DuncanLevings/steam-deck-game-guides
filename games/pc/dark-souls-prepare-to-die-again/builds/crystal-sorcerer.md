---
id: crystal-sorcerer
title: "Crystal Sorcerer"
summary: "Kills from far away. Homing arrows at first, crystal spears in the end, and a sword for whatever resists magic."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://www.nexusmods.com/darksouls/mods/1372" }
stages:
  - { id: early, title: "Soul arrows",    from: "level 1" }
  - { id: mid,   title: "Soul Spear",     from: "level 46" }
  - { id: late,  title: "Crystal spells", from: "level 71" }
goals:
  - id: crystal-sorcerer-arrows
    kind: item
    target: "[Great Heavy Soul Arrow](db:spells/spell-3030) (16 Intelligence)"
    by: "08-depths"
    unlocks: "Enough damage for the next bosses"
    steps: [crystal-sorcerer-griggs]
  - id: crystal-sorcerer-bellowing
    kind: item
    target: "[Bellowing Dragoncrest Ring](db:rings/ring-115), 20,000 souls"
    by: "15-valley"
    unlocks: "Stronger sorceries for the whole game"
  - id: crystal-sorcerer-int-30
    kind: other
    target: "Intelligence 30"
    by: "20-anor-londo-2"
    unlocks: "[Soul Spear](db:spells/spell-3060)"
    steps: [crystal-sorcerer-spear]
  - id: crystal-sorcerer-int-38
    kind: other
    target: "Intelligence 38"
    by: "41-nito"
    unlocks: "[Crystal Soul Spear](db:spells/spell-3070)"
gear:
  - slot: Catalyst
    tiers:
      - { stage: early, item: "Sorcerer's Catalyst", via: "You find it in the Asylum as a Sorcerer", fallback: "Griggs sells another for 500 souls" }
      - { stage: mid, item: "Still the Sorcerer's Catalyst. It grows with your Intelligence", via: "You have it from the start", fallback: "Oolacile Ivory Catalyst, if you are still below 27 Intelligence at the [pond in Darkroot](step:26-sif-sif)" }
      - { stage: late, item: "Tin Crystallization Catalyst (32 Intelligence) for a few heavy casts. Logan's Catalyst (24) once you are well past 40 Intelligence", via: "step:48-collections-logan-end", fallback: "Sorcerer's Catalyst" }
  - slot: Weapon
    tiers:
      - { stage: early, item: "Claymore in both hands (11 Strength, 10 Dexterity)", via: "step:04-parish-black-knight", fallback: "Mail Breaker (5 Strength, 12 Dexterity)" }
      - { stage: mid, item: "Claymore at +5 or better, with a resin against magic-proof bosses", via: "step:06-darkroot-andre", fallback: "Claymore at any level" }
      - { stage: late, item: "[Moonlight Greatsword](db:rare-weapons/rare-309000) (16 Strength, or 11 in both hands, 10 Dexterity, 28 Intelligence)", via: "step:40-seath-boss", fallback: "Claymore +10" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Small Leather Shield, then the Grass Crest Shield (10 Strength)", via: "step:06-darkroot-tower", fallback: "Any light shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your Sorcerer robes. Light, and your fast roll does the rest", via: "You start in them", fallback: "Hard Leather set" }
      - { stage: late, item: "Black Leather or Eastern set, if you want more under your limit", via: "step:07-lower-burg-knight-1", fallback: "Sorcerer robes" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[White Seance Ring](db:rings/ring-114) and [Bellowing Dragoncrest Ring](db:rings/ring-115)", via: "The first is your starting gift. [Griggs](step:07-lower-burg-stock) sells the second for 20,000", fallback: "White Seance Ring and any other" }
      - { stage: mid, item: "Bellowing Dragoncrest Ring and [Darkmoon Seance Ring](db:rings/ring-149), which gives 2 slots", via: "step:17-sens-1-seance", fallback: "Bellowing and White Seance Ring" }
      - { stage: late, item: "The same. Once Attunement gives you enough slots, [Ring of Favor and Protection](db:rings/ring-143) for good", via: "step:25-darkmoon-lautrec", fallback: "Darkmoon Seance Ring" }
---

::::play{#crystal-sorcerer-play}
- **The idea:** hurt it before it reaches you. Each spell has a fixed number of casts, and a rest at a bonfire brings them back. Start as a **Sorcerer** with the **White Seance Ring** as your gift: one more spell from the first hour.
- **Hotbar:** sword in the right hand, catalyst in the left. The shield in the second left-hand slot.
- **Positioning and defence:** keep your distance and a pillar in between. Cast when the enemy recovers, never while it swings.
- **Watch out for:** quite a few bosses resist magic, and half of Oolacile does. Never leave your sword at +0.
::::

::::play{#crystal-sorcerer-play-early stage=early}
- **Hotbar:** [Soul Arrow](db:spells/spell-3000), then [Heavy](db:spells/spell-3020), [Great](db:spells/spell-3010) and [Great Heavy Soul Arrow](db:spells/spell-3030) as you can pay for them.
- **In a fight:** one or two arrows as they come, then the sword. Save casts for archers and hard enemies.
- **Bosses:** cast right after an attack, from as far as the room allows. When you run out, finish by hand.
- **Watch out for:** you start with 9 Vitality. Many things kill you in two hits.
::::

::::play{#crystal-sorcerer-play-mid stage=mid}
- **Hotbar:** [Soul Spear](db:spells/spell-3060) (30 Intelligence), Great Heavy Soul Arrow, [Homing Soulmass](db:spells/spell-3040) (18), and [Dark Bead](db:spells/spell-3720) (24) from the southern town.
- **In a fight:** cast Homing Soulmass before a door, walk in, and let it fly. Arrows for small enemies.
- **Bosses:** soulmass, then a spear after each big attack. Against :spoiler[Artorias, Manus and Kalameet], use the Claymore, and [Weight of the Void](db:spells/spell-5990) (30), whose blasts are physical.
- **Watch out for:** Soul Spear has only 4 casts. Dark sorceries cost about 8% of your health each time.
::::

::::play{#crystal-sorcerer-play-late stage=late}
- **Hotbar:** [Crystal Soul Spear](db:spells/spell-3070) (38), Soul Spear, [Homing Crystal Soulmass](db:spells/spell-3050) (24), and [Pursuers](db:spells/spell-3740) (32).
- **In a fight:** wait until two enemies stand in a line. One spear goes through both.
- **Bosses:** open with crystal soulmass or Pursuers, then the spears after each attack. The heavy tin catalyst makes them stronger, but in the original it halves your casts, so look at the number when you put it in your hand.
- **Watch out for:** the Moonlight Greatsword does **only** magic damage. Keep the Claymore for whatever resists it.
::::

::::bracket{#crystal-sorcerer-b-01-20 stage=early levels="1–20"}
- **Attributes:** Strength **11**, for the Claymore in both hands. Attunement 16 for a fourth slot. Vitality 15, Endurance 12, Intelligence 20.
- **Gear check:** a heavy arrow set, and a sword you can swing.
::::

::::bracket{#crystal-sorcerer-b-21-45 stage=early levels="21–45"}
- **Attributes:** Vitality 22 first. Then Intelligence **30**, Attunement 19, Endurance 17.
- **Gear check:** the [Bellowing Dragoncrest Ring](db:rings/ring-115), and the Claymore at +5.
::::

::::bracket{#crystal-sorcerer-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Vitality 30, Intelligence **38**, Attunement 23, Endurance 22.
- **Gear check:** Soul Spear learned. 100,000 souls in sight for Logan's best three.
::::

::::bracket{#crystal-sorcerer-b-71-95 stage=late levels="71–95"}
- **Attributes:** Intelligence 40, Vitality 35, Endurance 30, Dexterity 22 for faster casting.
- **Gear check:** Crystal Soul Spear and Homing Crystal Soulmass.
::::

::::bracket{#crystal-sorcerer-b-96-120 stage=late levels="96 and up"}
- **Attributes:** Intelligence 50, Vitality 42, Endurance 33, Dexterity 27. It pays off slowly now, so take Vitality first if you die a lot.
- **Gear check:** Logan's Catalyst, and every slot filled.
::::

::::loot{#crystal-sorcerer-loot-1 from=00-setup to=07-lower-burg}
- **Look for:** souls for Griggs. His arrows are your upgrades.
- **Equip if found:** Claymore, Grass Crest Shield.
- **Swap when:** you have the Intelligence for the next arrow. Replace Soul Arrow first.
::::

::::loot{#crystal-sorcerer-loot-2 from=08-depths to=18-sens-2}
- **Look for:** Large Titanite Shards for the Claymore, and the souls for the Bellowing ring.
- **Equip if found:** [Darkmoon Seance Ring](db:rings/ring-149) and [Great Magic Weapon](db:spells/spell-3110) (Sen's Fortress).
- **Swap when:** never take the Bellowing ring off while you cast sorceries.
::::

::::loot{#crystal-sorcerer-loot-3 from=19-anor-londo to=29-four-kings}
- **Look for:** the 40,000 souls for Soul Spear.
- **Equip if found:** nothing new for the left hand. The Oolacile Ivory Catalyst from the shallow pond in Darkroot is only better below about 27 Intelligence, and you should be past that.
- **Swap when:** you own Soul Spear. It takes the place of your weakest arrow.
::::

::::loot{#crystal-sorcerer-loot-4 from=30-catacombs to=38-swamp-return}
- **Look for:** dark sorceries in the southern town.
- **Equip if found:** [Dark Bead](db:spells/spell-3720), [Weight of the Void](db:spells/spell-5990), [Pursuers](db:spells/spell-3740).
- **Swap when:** [the boss list](db:bosses) says that the boss resists magic. Set Weight of the Void and take the Claymore.
::::

::::loot{#crystal-sorcerer-loot-5 from=39-archives to=50-dream-gwyn}
- **Look for:** Logan's crystal spells, and Dragon Scales for the Moonlight Greatsword.
- **Equip if found:** [Moonlight Greatsword](db:rare-weapons/rare-309000), Logan's Catalyst (a chest in his old book room), Tin Crystallization Catalyst.
- **Swap when:** you wear the [Fragile Crystal Ring](db:rings/ring-153) for a sword fight. Put your spell ring back on afterwards.
::::

::::loot{#crystal-sorcerer-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** the sorceries that exist only now: [Moonlight Cascade](db:spells/spell-6100) (28), [Endless Arrow](db:spells/spell-6200) (30, 2 slots), [King's Wrath](db:spells/spell-6120) (38), [Moonlight Soulmass](db:spells/spell-6230) (42).
- **Equip if found:** the [White Seance Ring+1](db:rings/ring-179).
- **Swap when:** you own Endless Arrow. It has no limit on its casts, so it replaces all smaller arrows.
::::

:::step{#crystal-sorcerer-griggs kind=prep priority=recommended est=5m after=07-lower-burg-stock before=08-depths grants="Arrows that carry you to the middle of the game" ifSkipped="You rely on Soul Arrow and your sword for longer"}
### Buy your first set from Griggs
You already know Soul Arrow. Buy the rest in this order, and use soul items to get there:

1. [Heavy Soul Arrow](db:spells/spell-3020), 2,000 souls.
2. [Great Soul Arrow](db:spells/spell-3010), 6,000.
3. [Great Heavy Soul Arrow](db:spells/spell-3030), 8,000.
4. Set them at a bonfire under **Attune Magic**.
5. Save for the [Bellowing Dragoncrest Ring](db:rings/ring-115) next, 20,000. It makes every sorcery stronger.

Done when: you've set **Great Soul Arrow** or a heavy arrow.
:::

:::step{#crystal-sorcerer-spear kind=prep priority=recommended est=6m after=21-silver-knights-spend before=22-cathedral grants="Your first really heavy spell" ifSkipped="You stay with Great Heavy Soul Arrow until Logan's shop"}
### Buy Soul Spear from Griggs
The round of the Silver Knights just paid for it.

1. Take the coffin beside the Giant Blacksmith to Darkroot, climb past Andre to the church and ride its lift down to Firelink. Buy [Soul Spear](db:spells/spell-3060) from Griggs for **40,000** souls. It needs **30** Intelligence.
2. If 30 is still a few levels away, buy the levels first.
3. Go back the same way to Anor Londo before the big fight there. Magic works on both of the pair.

Is the way back too long for you? **Logan** sells the same spell in the Archives much later.

Done when: **Soul Spear** is set, or you've decided to wait.
:::

:::step{#crystal-sorcerer-crystal kind=prep priority=recommended est=5m after=41-nito-logan-shop before=42-demon-ruins grants="The strongest sorceries of the first run" ifSkipped="You go on with Soul Spear"}
### Set Logan's crystal spells
1. If you can't pay for everything on his list, buy [Crystal Soul Spear](db:spells/spell-3070) (50,000) first and [Homing Crystal Soulmass](db:spells/spell-3050) (30,000) next.
2. The first needs **38** Intelligence, the second 24.
3. Set both. Keep Soul Spear in a slot too: the two spears have 4 casts each.

The rest of his list still has to be bought in this run, for the achievement.

Done when: the crystal spells you own are set.
:::
