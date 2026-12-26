---
id: runeblade
title: "Runeblade"
summary: "Sword in one hand, sorcery in the other, and a rune that makes every cut magic. Only this version has it."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://dark-souls-1-daughters-of-ash.fandom.com/wiki/Dark_Souls:_Daughters_of_Ash_Wiki" }
stages:
  - { id: early, title: "Sword and arrows",  from: "level 3" }
  - { id: mid,   title: "Moonlight",         from: "level 45" }
  - { id: late,  title: "The runic blade",   from: "level 65" }
goals:
  - id: runeblade-ember
    kind: item
    target: "Runic Ember"
    by: "16-ash-lake"
    unlocks: "Half of what a Runic weapon needs"
  - id: runeblade-moonlight
    kind: item
    target: "[Moonlight Greatsword](db:rare-weapons/rare-309000)"
    by: "23-crystal-cave"
    unlocks: "A sword that is all magic, until your own is ready"
  - id: runeblade-weapon
    kind: item
    target: "Runic Broadsword"
    by: "31-kalameet"
    unlocks: "Runes"
    steps: [runeblade-forge]
  - id: runeblade-faith
    kind: other
    target: "Faith 25"
    by: "36-sunlight"
    unlocks: "The Warriors of Sunlight, which the shared route asks of everybody"
gear:
  - slot: Right hand
    tiers:
      - { stage: early, item: "[Hellkite Sword](db:rare-weapons/rare-211000) in both hands, and a Broadsword for Magic Weapon", via: "step:runeblade-broadsword", fallback: "Hellkite Sword" }
      - { stage: mid, item: "[Moonlight Greatsword](db:rare-weapons/rare-309000) in both hands: 11 Strength, 10 Dexterity, 28 Intelligence", via: "step:23-crystal-cave-seath", fallback: "Broadsword +5 with Magic Weapon" }
      - { stage: late, item: "Runic Broadsword (10 Strength, 10 Dexterity)", via: "step:runeblade-forge", fallback: "Moonlight Greatsword" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Sorcerer's Catalyst, and your buckler", via: "You start with both", fallback: "Griggs sells a catalyst for 500 souls" }
      - { stage: late, item: "Logan's Catalyst (24 Intelligence)", via: "step:32-archives-2-talk", fallback: "Sorcerer's Catalyst" }
  - slot: Rune
    tiers:
      - { stage: late, item: "[Sable Rune](db:runes/runes-sable-rune) while Anor Londo is dark, [Lustrous Rune](db:runes/runes-lustrous-rune) while the sun shines, both only [in some areas](hb:08-runes#where-sable-and-lustrous-work). [Pale White Rune](db:runes/runes-pale-white-rune) works everywhere", via: "step:10-sluiceworks-sable", fallback: "Any rune that works where you are" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your starting clothes", via: "You start in them", fallback: "Anything light" }
      - { stage: mid, item: "Elite Knight set, as many pieces as keep you under half your carry weight", via: "step:11-cloister-1-bonfire", fallback: "Starting clothes" }
  - slot: Rings
    tiers:
      - { stage: mid, item: "[Bellowing Dragoncrest Ring](db:rings/ring-115) and [Allfather's Ring](db:rings/ring-114)", via: "step:11-cloister-1-dragon", fallback: "Allfather's Ring" }
      - { stage: late, item: "Bellowing Dragoncrest Ring and [Ring of the Embraced](db:rings/ring-143), never taken off", via: "step:25-darkmoon-lautrec", fallback: "The same two as before" }
---

::::play{#runeblade-play}
- **The idea:** fight in the front line with a light sword and fill the gaps with sorcery. Start as a **Sorcerer** with the **Sunlight Elixir**.
- **Hotbar:** sword on the right, catalyst and shield on the left. The rune goes on your quick items once you own a Runic weapon.
- **Positioning and defence:** a normal roll and a shield. You have more health than a pure caster, but don't stand and trade.
- **Watch out for:** this is the **slowest** build to come together. The blade itself is ready only in Part 30. Until then you're a swordsman with arrows.
::::

::::play{#runeblade-play-early stage=early}
- **Hotbar:** Hellkite Sword, Soul Arrow, then [Great Heavy Soul Arrow](db:spells/spell-3030) at 16 Intelligence and [Magic Weapon](db:spells/spell-3100).
- **In a fight:** one arrow as they come, then the sword.
- **Bosses:** cast Magic Weapon on the **Broadsword** just before the fog, unless the boss resists magic. It doesn't work on the Hellkite Sword.
- **Watch out for:** you begin with 8 Vitality. Most early points go there.
::::

::::play{#runeblade-play-mid stage=mid}
- **Hotbar:** Moonlight Greatsword, Great Heavy Soul Arrow, [Homing Soulmass](db:spells/spell-3040).
- **In a fight:** cast Homing Soulmass, walk in behind it, and swing as the orbs hit.
- **Bosses:** the Dark Sun, Jareel and the white dragon resist magic. Take the Hellkite Sword or a resin on the plain Broadsword.
- **Watch out for:** in the third part of the game more things resist magic than before. Check [the boss list](db:bosses) first.
::::

::::play{#runeblade-play-late stage=late}
- **Hotbar:** Runic Broadsword and one rune. [Soul Spear](db:spells/spell-3060) and [Homing Crystal Soulmass](db:spells/spell-3050) for the gaps.
- **In a fight:** use the rune once after each rest. **Sable** then adds magic damage for 10 seconds with every hit, so keep hitting: many quick cuts beat few big ones.
- **Bosses:** Sable wherever [it works](hb:08-runes#where-sable-and-lustrous-work), unless the boss resists magic. It does **nothing** in the Undercrypt, the Sanctum of Chaos or the last area. Use Scintilla there for homing orbs, or Pale White: a hit can make your next sorcery much stronger.
- **Watch out for:** a rune ends when you rest, die or use a Homeward Bone. Only one works at a time.
::::

::::bracket{#runeblade-b-03-20 stage=early levels="3–20"}
- **Attributes:** Strength 11 for the Hellkite Sword in both hands, Intelligence 16. Then Vitality 17, Endurance 13.
- **Gear check:** a sword you can swing and three spells.
::::

::::bracket{#runeblade-b-21-45 stage=early levels="21–45"}
- **Attributes:** Vitality 24, Endurance 24, Intelligence 23.
- **Gear check:** the Broadsword at +5, and the Bellowing Dragoncrest Ring.
::::

::::bracket{#runeblade-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Intelligence **28** for the Moonlight Greatsword, then 30. Vitality 30, Endurance 28. Then start on Faith: 16.
- **Gear check:** at least 6 Blue Titanite Chunks saved.
::::

::::bracket{#runeblade-b-71-95 stage=late levels="71–95"}
- **Attributes:** Faith **25**. Then Intelligence 40, Vitality 36.
- **Gear check:** the Runic Broadsword at +2 or better, and a rune in your quick items.
::::

::::bracket{#runeblade-b-96-120 stage=late levels="96 and up"}
- **Attributes:** Intelligence 44, Vitality 45, Endurance 40.
- **Gear check:** the Runic Broadsword at +4.
::::

::::loot{#runeblade-loot-1 from=00-setup to=09-gravestalkers}
- **Look for:** Titanite Shards for the Broadsword.
- **Equip if found:** [Hellkite Sword](db:rare-weapons/rare-211000), [Allfather's Ring](db:rings/ring-114) (Undercrypt), Grass Crest Shield (grove).
- **Swap when:** the boss doesn't resist magic. The Broadsword with Magic Weapon is then worth trying.
::::

::::loot{#runeblade-loot-2 from=10-sluiceworks to=16-ash-lake}
- **Look for:** runes. You can't use them yet, but you need the choice later.
- **Equip if found:** [Bellowing Dragoncrest Ring](db:rings/ring-115) and Elite Knight set (Cloister).
- **Swap when:** nothing new. Keep every **Blue Titanite Chunk** and **Green Titanite Shard** from here on.
::::

::::loot{#runeblade-loot-3 from=17-cascades to=24-new-londo}
- **Look for:** Blue Titanite Chunks. The Archives and the Crystal Cave have several.
- **Equip if found:** [Moonlight Greatsword](db:rare-weapons/rare-309000) (Crystal Cave).
- **Swap when:** you have **28** Intelligence.
::::

::::loot{#runeblade-loot-4 from=25-darkmoon to=30-oolacile-township}
- **Look for:** the Oolacile Ember.
- **Equip if found:** [Ring of the Embraced](db:rings/ring-143) (Lautrec).
- **Swap when:** Rickert has both embers. Make your blade at once.
::::

::::loot{#runeblade-loot-5 from=31-kalameet to=41-wolf-knight}
- **Look for:** Logan's catalyst, and more blue chunks from the knights on the ash plain.
- **Equip if found:** Logan's Catalyst.
- **Swap when:** your Runic sword is ready. On paper it already beats an unraised Moonlight Greatsword, and Sable adds to that.
::::

::::loot{#runeblade-loot-6 from=42-r2-start to=63-r4-forge}
- **Look for:** the second Blue Titanite Slab.
- **Equip if found:** [Wraith Rune](db:runes/runes-wraith-rune) and [Ransacker's Rune](db:runes/runes-ransackers-rune), if you like them. Runes stay with you.
- **Swap when:** the sun shines again. Use **Lustrous** until Anor Londo goes dark, then Sable. In this run's Oolacile, Lustrous works even then.
::::

:::step{#runeblade-broadsword kind=collect priority=recommended est=3m after=04-parish-andre before=05-sens-1 grants="The sword that becomes your runic blade" ifSkipped="Buy it any time before Part 30"}
### Buy a Broadsword from Andre
1. Buy a **Broadsword** from **Andre** for **1,000 souls**. It needs only 10 Strength and 10 Dexterity.
2. Raise it with your Titanite Shards, up to **+5**.

**Stop at +5.** The change to magic is made from there, and anything above it is wasted.

Done when: you have the **Broadsword** at +3 or better.
:::

:::step{#runeblade-forge kind=prep priority=recommended est=8m after=30-oolacile-township-embers before=31-kalameet grants="A Runic Broadsword, and with it all your runes" ifSkipped="You make one for the achievement in the second playthrough"}
### Make your Runic Broadsword
Rickert now has the **Oolacile Ember** and the **Runic Ember**.

1. Bring your **Broadsword +5**, 9 **Green Titanite Shards** and up to 6 **Blue Titanite Chunks**.
2. Let **Rickert** turn it into a **Magic** Broadsword and raise that to **+5**. This takes the 9 green shards.
3. Turn it into a **Runic** one. That takes 1 blue chunk.
4. Raise it as far as your chunks go. **+4** takes 5 more. The level makes the **rune** stronger, not the blade.
5. **Don't use the Blue Titanite Slab.** The Magic path needs it in Part 38.
6. Put the **Sable Rune** on your quick items, hold the sword in your right hand and use it.

You also need 5 blue chunks for that Magic weapon. If you run short, the shared farm in [Part 37](step:37-smithing-1-chunks) gives one a lap.

Done when: a rune glows on your **Runic Broadsword**.
:::

:::step{#runeblade-finish kind=prep priority=recommended est=3m after=53-r2-smithing-shards before=54-r2-kiln grants="Your own blade at +5, and one Longsword less to raise" ifSkipped="Use a spare Longsword as the shared step says"}
### Finish your own blade instead of a Longsword
The next shared step makes a Runic weapon for the achievement. **Yours counts.**

1. Give **Rickert** the Oolacile and Runic Embers of this playthrough, as the shared step says.
2. Your blade is at +4? Go straight to the last point of [that step](step:53-r2-smithing-runic).
3. Give it the **Blue Titanite Slab** of this playthrough.

Done when: your **Runic Broadsword** is at **+5**.
:::
