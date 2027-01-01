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
      - { stage: early, item: "[Hellkite Sword](db:rare-weapons/rare-211000) in both hands, and a Broadsword for Magic Weapon", via: "[Under the dragon's bridge](step:03-outskirts-hellkite), then [Andre](step:runeblade-broadsword)", fallback: "Hellkite Sword" }
      - { stage: mid, item: "[Moonlight Greatsword](db:rare-weapons/rare-309000) in both hands: 11 Strength, 10 Dexterity, 28 Intelligence", via: "step:23-crystal-cave-seath", fallback: "Broadsword +5 with Magic Weapon" }
      - { stage: late, item: "Runic Broadsword (10 Strength, 10 Dexterity)", via: "step:runeblade-forge", fallback: "Moonlight Greatsword" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Sorcerer's Catalyst, and your buckler", via: "You start with both", fallback: "Griggs sells a catalyst for 500 souls" }
      - { stage: late, item: "Logan's Catalyst (24 Intelligence)", via: "step:32-archives-2-talk", fallback: "Sorcerer's Catalyst" }
  - slot: Rune
    tiers:
      - { stage: late, item: "[Sable Rune](db:runes/runes-sable-rune) :spoiler[while Anor Londo is dark], [Lustrous Rune](db:runes/runes-lustrous-rune) :spoiler[while the sun shines], both only [in some areas](hb:08-runes#where-sable-and-lustrous-work). [Pale White Rune](db:runes/runes-pale-white-rune) works everywhere", via: "[Sable](step:10-sluiceworks-sable), [Lustrous](step:20-anor-londo-1-rune) and [Pale White](step:22-archives-1-rune)", fallback: "Any rune that works where you are" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your starting clothes", via: "You start in them", fallback: "Anything light" }
      - { stage: mid, item: "Elite Knight set, as many pieces as keep you under half your carry weight", via: "step:11-cloister-1-bonfire", fallback: "Starting clothes" }
  - slot: Rings
    tiers:
      - { stage: mid, item: "[Bellowing Dragoncrest Ring](db:rings/ring-115) and [Allfather's Ring](db:rings/ring-114)", via: "[The Cloister](step:11-cloister-1-dragon) and [the Undercrypt](step:07-undercrypt-allfather)", fallback: "Allfather's Ring" }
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

::::bracket{#runeblade-b-03-20 stage=early levels="3–20" after=06-bone-chimney}
- **Attributes:** Strength 11 for the Hellkite Sword in both hands, Intelligence 16. Then Vitality 17, Endurance 13.
- **Gear check:** a sword you can swing and three spells.
::::

::::bracket{#runeblade-b-21-45 stage=early levels="21–45" after=17-cascades}
- **Attributes:** Vitality 24, Endurance 24, Intelligence 23.
- **Gear check:** the Broadsword at +5, and the Bellowing Dragoncrest Ring.
::::

::::bracket{#runeblade-b-46-70 stage=mid levels="46–70" after=29-four-kings}
- **Attributes:** Intelligence **28** for the Moonlight Greatsword, then 30. Vitality 30, Endurance 28. Then start on Faith: 16.
- **Gear check:** at least 6 Blue Titanite Chunks saved.
::::

::::bracket{#runeblade-b-71-95 stage=late levels="71–95" after=39-black-knights}
- **Attributes:** Faith **25**. Then Intelligence 40, Vitality 36.
- **Gear check:** the Runic Broadsword at +2 or better, and a rune in your quick items.
::::

::::bracket{#runeblade-b-96-120 stage=late levels="96 and up" after=54-r2-kiln}
- **Attributes:** Intelligence 44, Vitality 45, Endurance 40.
- **Gear check:** the Runic Broadsword at +4.
::::

::::loot{#runeblade-loot-1 from=00-setup to=09-gravestalkers}
- **Look for:** Titanite Shards for the Broadsword.
- **Equip if found:** [Hellkite Sword](step:03-outskirts-hellkite), [Allfather's Ring](step:07-undercrypt-allfather) (Undercrypt), [Grass Crest Shield](step:08-grove-dusk) (grove).
- **Swap when:** the boss doesn't resist magic. The Broadsword with Magic Weapon is then worth trying.
::::

::::loot{#runeblade-loot-2 from=10-sluiceworks to=16-ash-lake}
- **Look for:** runes. You can't use them yet, but you need the choice later.
- **Equip if found:** [Bellowing Dragoncrest Ring](step:11-cloister-1-dragon) and Elite Knight set (Cloister). For later, the [Sable Rune](step:10-sluiceworks-sable) (Sluiceworks).
- **Swap when:** nothing new. Keep every **Blue Titanite Chunk** and **Green Titanite Shard** from here on.
::::

::::loot{#runeblade-loot-3 from=17-cascades to=24-new-londo}
- **Look for:** Blue Titanite Chunks. The Archives and the Crystal Cave have several.
- **Equip if found:** [Moonlight Greatsword](db:rare-weapons/rare-309000) (Crystal Cave). For later, the [Lustrous Rune](step:20-anor-londo-1-rune) (Anor Londo) and the [Pale White Rune](step:22-archives-1-rune) (Archives).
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

::::note{#runeblade-note-griggs for=03-outskirts-griggs-shop}
Buy [Magic Weapon](db:spells/spell-3100) first (3,000), then Great Heavy Soul Arrow (8,000, 16 Intelligence). Skip the arrows in between.
::::

::::note{#runeblade-note-semblance for=04-parish-semblance}
Your blade is poor here and your arrows are good. For melee, use the **Morning Star**.
::::

::::note{#runeblade-note-pinwheel for=06-bone-chimney-pinwheel}
**Broadsword** with **Magic Weapon**. Cast it just before the fog.
::::

::::note{#runeblade-note-butterfly for=08-grove-butterfly}
No Magic Weapon here: one of the two barely feels magic. Hellkite Sword in both hands, and firebombs.
::::

::::note{#runeblade-note-cats for=09-gravestalkers-boss}
They have little against magic. **Magic Weapon** on the Broadsword.
::::

::::note{#runeblade-note-tyrant for=09-gravestalkers-tyrant}
Magic Weapon on the Broadsword. It does here what a resin does for others.
::::

::::note{#runeblade-note-thrall for=10-sluiceworks-thrall}
**Magic Weapon** works on both halves. Cast it again before the second.
::::

::::note{#runeblade-note-sable for=10-sluiceworks-sable}
Your most important rune, but it sleeps until you own a Runic weapon in Part 30. Keep it.
::::

::::note{#runeblade-note-firesage for=11-cloister-1-firesage}
Broadsword with **Magic Weapon**, no resin needed.
::::

::::note{#runeblade-note-manus for=12-oolacile-manus-boss}
No spells and no Magic Weapon. **Hellkite Sword** in both hands.
::::

::::note{#runeblade-note-sif for=13-darkroot-sif-boss}
Magic is wasted on all three. **Charcoal Pine Resin** on the Broadsword for the wolf, then the **Hellkite Sword**.
::::

::::note{#runeblade-note-guardian for=13-darkroot-sif-guardian}
Hellkite Sword. No Magic Weapon.
::::

::::note{#runeblade-note-gargoyles for=14-first-bell-gargoyles}
Magic Weapon does about as much as Charcoal Pine Resin here. Save the resin.
::::

::::note{#runeblade-note-quelaag for=15-slagmire-quelaag}
**Magic Weapon** on the Broadsword.
::::

::::note{#runeblade-note-ember for=16-ash-lake-ember}
This ember makes your blade. Its partner comes in Part 30.
::::

::::note{#runeblade-note-ceaseless for=17-cascades-ceaseless}
Magic Weapon on the Broadsword. Nothing hurts him more than magic.
::::

::::note{#runeblade-note-centipede for=17-cascades-centipede}
Magic Weapon on the Broadsword. Magic is its weak spot.
::::

::::note{#runeblade-note-flame for=17-cascades-flame}
Useful for you as well. At **+10**, [Great Combustion](db:spells/spell-4110) covers the bosses that resist magic.
::::

::::note{#runeblade-note-scintilla for=18-jeremiah-rune}
Keep this one. It's your rune for places where Sable and Lustrous don't work.
::::

::::note{#runeblade-note-bane for=19-cloister-2-bane}
It resists magic. **Gold Pine Resin** on the Broadsword instead.
::::

::::note{#runeblade-note-golem for=21-ornstein-smough-golem}
Magic gets through where a blade doesn't: arrows, and Magic Weapon on the Broadsword.
::::

::::note{#runeblade-note-smough for=21-ornstein-smough-boss}
Magic Weapon works on both. Cast it again when only one is left.
::::

::::note{#runeblade-note-chunks for=22-archives-1-library}
The **Blue Titanite Chunks** in these halls are for your blade. You want 6 by Part 30, so spend none.
::::

::::note{#runeblade-note-slab for=22-archives-1-slab}
Not for your own blade. Yours gets the slab of the second playthrough.
::::

::::note{#runeblade-note-seath for=23-crystal-cave-seath}
No Magic Weapon. Cut the tail with the **Hellkite Sword**. What it leaves is your main weapon at **28** Intelligence.
::::

::::note{#runeblade-note-lautrec for=25-darkmoon-lautrec}
The ring you win takes the Allfather's Ring's place. That costs you 2 slots, so set your spells again.
::::

::::note{#runeblade-note-gwyndolin for=26-siege-gwyndolin}
Leave the Moonlight Greatsword. **Charcoal Pine Resin** on the Broadsword, and **Great Combustion**.
::::

::::note{#runeblade-note-jareel for=26-siege-jareel}
Magic is poor again. Charcoal Pine Resin on the Broadsword, or the Hellkite Sword.
::::

::::note{#runeblade-note-scourge for=27-dark-bosses-1-scourge}
The Moonlight Greatsword does well here. No resin needed, and it takes none.
::::

::::note{#runeblade-note-specter for=27-dark-bosses-1-specter}
Moonlight Greatsword. Magic is much better than plain steel here.
::::

::::note{#runeblade-note-pair for=27-dark-bosses-1-pair}
Moonlight Greatsword. Magic is nearly as good as fire.
::::

::::note{#runeblade-note-mournwing for=28-dark-bosses-2-mournwing}
Not the Moonlight Greatsword. **Charcoal Pine Resin** on the Broadsword, and your flame.
::::

::::note{#runeblade-note-heart for=28-dark-bosses-2-quelaag}
Moonlight Greatsword, no fire.
::::

::::note{#runeblade-note-dark-pair for=28-dark-bosses-2-pair}
The Moonlight Greatsword works on both.
::::

::::note{#runeblade-note-kings for=29-four-kings-boss}
Moonlight Greatsword, in both hands.
::::

::::note{#runeblade-note-kalameet for=31-kalameet-boss}
Both your magic swords fail here. **Hellkite Sword** and Repair Powder.
::::

::::note{#runeblade-note-logan-shop for=32-archives-2-crystal}
Buy [Homing Crystal Soulmass](db:spells/spell-3050) first. You can cast it at 24 Intelligence, and it flies while you swing.
::::

::::note{#runeblade-note-nito for=34-nito-boss}
Your Runic sword works, but Sable and Lustrous are dead down here. Use **Scintilla** or **Pale White**.
::::

::::note{#runeblade-note-faith for=36-sunlight-faith}
Stop at exactly **25**. After that, back to Intelligence.
::::

::::note{#runeblade-note-chunk-farm for=37-smithing-1-chunks}
Stay for extra blue chunks. Your blade takes 6 on its way to +4, and the Magic weapon wants 5 more.
::::

::::note{#runeblade-note-standard for=37-smithing-1-standard}
Make it a real sword, such as a second **Broadsword**. It's what you use when a boss resists magic.
::::

::::note{#runeblade-note-magic for=38-smithing-2-magic}
Use a Club, **not** your Runic Broadsword. Both the slab and these 5 chunks go into the Club.
::::

::::note{#runeblade-note-cinder for=40-kiln-cinder}
Magic works on him. Runic Broadsword with **Scintilla** or **Pale White**. Sable does nothing here.
::::

::::note{#runeblade-note-sunlight for=40-kiln-sunlight}
**Sable** works in this hall, and he doesn't resist magic. Use the rune while a knight holds him.

:::plan
It lasts 10 seconds. Get in as many quick cuts as you safely can.
:::
::::

::::note{#runeblade-note-wolf for=41-wolf-knight-boss}
He resists magic. Plain **+15** sword, no rune.
::::

::::note{#runeblade-note-r2-stray for=43-r2-lordran-stray}
**Lustrous** works here now, and lightning is its weak spot.
::::

::::note{#runeblade-note-r2-thrall for=43-r2-lordran-thrall}
Lustrous on your Runic Broadsword for both halves.
::::

::::note{#runeblade-note-r2-bane for=44-r2-memory-bane}
Your runes don't work down here. Plain **+15** sword with **Gold Pine Resin**.
::::

::::note{#runeblade-note-r2-quelaag for=45-r2-blighttown-quelaag}
**Lustrous** works in her swamp, and lightning is what she fears.
::::

::::note{#runeblade-note-r2-golem for=46-r2-anor-londo-golem}
Runic Broadsword with Lustrous. Both its magic and the lightning beat a plain blade.
::::

::::note{#runeblade-note-r2-pair for=46-r2-anor-londo-pair}
Lustrous for Smough. Ornstein is immune to it, so go on with **Pale White** and your sorceries.
::::

::::note{#runeblade-note-r2-seath for=47-r2-seath-seath}
He resists your blade, but not the lightning of **Lustrous**. If that's too slow, use the plain **+15** sword with a resin.
::::

::::note{#runeblade-note-r2-slab for=47-r2-seath-slab}
This one is for **your own** blade, in Part 53.
::::

::::note{#runeblade-note-r2-jareel for=48-r2-siege-jareel}
Plain **+15** sword with **Charcoal Pine Resin**. No Sable: he resists magic.
::::

::::note{#runeblade-note-r2-dark-pair for=48-r2-siege-dark-pair}
The city is dark, so **Sable** works again. It's good on both.
::::

::::note{#runeblade-note-r2-guardian for=49-r2-oolacile-1-guardian}
No runes here: it resists magic and lightning alike. Plain **+15** sword.
::::

::::note{#runeblade-note-r2-artorias for=49-r2-oolacile-1-artorias}
Plain **+15** sword, no rune.
::::

::::note{#runeblade-note-r2-manus for=50-r2-oolacile-2-manus}
Plain **+15** sword, no rune.
::::

::::note{#runeblade-note-r2-kalameet for=50-r2-oolacile-2-kalameet}
Plain **+15** sword, no rune.
::::

::::note{#runeblade-note-r2-kings for=52-r2-lords-kings}
Magic works on them. Use **Scintilla** or **Pale White**, since Sable and Lustrous don't work down there.
::::

::::note{#runeblade-note-r2-gwyn for=54-r2-kiln-gwyn}
Runic Broadsword with Scintilla or Pale White.
::::

::::note{#runeblade-note-r3-sif for=56-r3-sif-sif}
No runes and no magic. Plain **+15** sword.
::::

::::note{#runeblade-note-r3-thrall for=57-r3-anor-londo-spark}
**Lustrous** works in this street until the city goes dark.
::::

::::note{#runeblade-note-r3-jareel for=58-r3-siege-jareel}
Plain **+15** sword with **Charcoal Pine Resin** again.
::::

::::note{#runeblade-note-r4-sif for=62-r4-sif-sif}
Plain **+15** sword once more. Leave the runes.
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
