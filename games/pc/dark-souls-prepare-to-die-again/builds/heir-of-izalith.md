---
id: heir-of-izalith
title: "Heir of Izalith"
summary: "Fire in the left hand, steel in the right. Slow to start, because fire now needs two stats, and very strong at the end."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://www.nexusmods.com/darksouls/mods/1372" }
stages:
  - { id: early, title: "Sword and Fireball",  from: "level 1" }
  - { id: mid,   title: "Quelana's pupil",     from: "level 21" }
  - { id: late,  title: "Heir of the witches", from: "level 71" }
goals:
  - id: heir-of-izalith-flame
    kind: item
    target: "The five pyromancies of Laurentius"
    by: "08-depths"
    unlocks: "Fire Orb and Combustion, and somebody who strengthens your flame"
  - id: heir-of-izalith-quelana
    kind: item
    target: "[Great Combustion](db:spells/spell-4110) (14 and 14) and [Great Fireball](db:spells/spell-4020) (12 and 12)"
    by: "13-ceaseless"
    unlocks: "The spells you use for most of the run"
    steps: [heir-of-izalith-pupil]
  - id: heir-of-izalith-eighteen
    kind: other
    target: "Intelligence 18 and Faith 18"
    by: "33-artorias"
    unlocks: "[Black Flame](db:spells/spell-4530)"
  - id: heir-of-izalith-forty
    kind: other
    target: "Intelligence 40 and Faith 40"
    by: "50-dream-gwyn"
    unlocks: "Nearly all the damage your stats can add to fire"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "[Drake Sword](db:rare-weapons/rare-211000) (10 Strength, 16 Dexterity)", via: "step:04-parish-drake", fallback: "A Broadsword from Andre, 1,000 souls (10 Strength, 10 Dexterity)" }
      - { stage: mid, item: "Claymore in both hands (11 Strength, 10 Dexterity). Your answer to everything that doesn't burn", via: "step:04-parish-black-knight", fallback: "Broadsword at the same level" }
      - { stage: late, item: "[Quelaag's Furysword](db:rare-weapons/rare-406000). From a Shotel it asks for 11 Strength and 13 Dexterity", via: "step:20-anor-londo-2-forge", fallback: "Claymore with Quelaag's Fury" }
  - slot: Second weapon
    tiers:
      - { stage: mid, item: "Claymore +10 with Gold Pine Resin", via: "step:20-anor-londo-2-smith", fallback: "Claymore +5" }
      - { stage: late, item: "Claymore +15", via: "step:46-smithing-1-strongest", fallback: "Claymore +10" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Pyromancy Flame and Cracked Round Shield", via: "You find both in the Asylum as a Pyromancer", fallback: "Laurentius gives a flame to anyone" }
      - { stage: mid, item: "Pyromancy Flame, raised at every visit, beside the Grass Crest Shield", via: "step:13-ceaseless-quelana", fallback: "Laurentius raises it too" }
      - { stage: late, item: "The same flame. The Demon's Catalyst (16 Intelligence, 26 Faith) casts pyromancy too and hits with fire", via: "step:42-demon-ruins-firesage", fallback: "Pyromancy Flame" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your Pyromancer clothes, or the Hard Leather set", via: "You start in them", fallback: "Any set that keeps your fast roll" }
      - { stage: mid, item: "Gold-Hemmed Black set. The cloak keeps the heat off", via: "step:13-ceaseless-boss", fallback: "Hard Leather set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[White Seance Ring](db:rings/ring-114) and [Cloranthy Ring](db:rings/ring-104)", via: "The first is your starting gift, the second lies by the [Darkroot bonfire](step:06-darkroot-bonfire)", fallback: "White Seance Ring and any other" }
      - { stage: mid, item: "[Darkmoon Seance Ring](db:rings/ring-149), which gives 2 slots, and Cloranthy Ring", via: "step:17-sens-1-seance", fallback: "White Seance Ring" }
      - { stage: late, item: "Darkmoon Seance Ring and [Ring of Favor and Protection](db:rings/ring-143), never taken off", via: "step:25-darkmoon-lautrec", fallback: "Darkmoon Seance and Cloranthy Ring" }
---

::::play{#heir-of-izalith-play}
- **The idea:** throw fire from a few steps away, burst it up close, and finish with the sword. In this version fire grows with the **flame's level** and with **Intelligence and Faith** together. Start as a **Pyromancer** with the **White Seance Ring** as your gift.
- **Hotbar:** sword in the right hand, flame and shield in the left. Spells change with the D-pad, up.
- **Positioning and defence:** step out of an attack, then answer with a burst. Stay under half of your carry limit.
- **Watch out for:** five bosses are **immune** to fire: :spoiler[Quelaag, Ceaseless Discharge, the Demon Firesage, the Centipede Demon, and Salaman and Carmina]. Always carry a good plain weapon.
::::

::::play{#heir-of-izalith-play-early stage=early}
- **Hotbar:** [Fireball](db:spells/spell-4000) (6 and 6) and the Drake Sword. Your Whip is weak, so buy a Broadsword if you have no Drake Sword yet.
- **In a fight:** one fireball as the enemy walks up, then the sword. Your casts have to last until the next bonfire.
- **Bosses:** throw everything, then finish by hand. The gargoyles and the butterfly hate fire.
- **Watch out for:** your fire is weak now. For the first third you're mostly a swordsman, and that is as planned.
::::

::::play{#heir-of-izalith-play-mid stage=mid}
- **Hotbar:** [Great Combustion](db:spells/spell-4110), [Great Fireball](db:spells/spell-4020), and [Fire Orb](db:spells/spell-4010) (8 and 8) if a slot is free. The Claymore for steel.
- **In a fight:** Great Fireball from afar, then a Great Combustion right after the enemy's swing. It bursts from your hand, so stand close.
- **Bosses:** the fire-proof ones get the Claymore with Gold Pine Resin. For others that don't resist fire, cast [Quelaag's Fury](db:spells/spell-6140) (12 and 12) on the Claymore: 60 seconds of strong fire.
- **Watch out for:** pull enemies one at a time. A big burst leaves you open for a moment.
::::

::::play{#heir-of-izalith-play-late stage=late}
- **Hotbar:** Great Combustion, Great Fireball, [Black Flame](db:spells/spell-4530) (18 and 18, 2 slots), and [Chaos Storm](db:spells/spell-4510), which asks for no stats.
- **In a fight:** the Furysword in quick cuts of two or three, a burst when something big opens up.
- **Bosses:** :spoiler[Sif, Priscilla, Seath, Nito, Gwyndolin and Gwyn] are weak to fire. This is where the build shines. In Oolacile most bosses resist it, so take the Claymore there.
- **Watch out for:** Chaos Storm keeps you standing still. Use it only when the enemy is slow or busy.
::::

::::bracket{#heir-of-izalith-b-01-20 stage=early levels="1–20" after=06-darkroot}
- **Attributes:** Dexterity 16 for the Drake Sword. Vitality 15, Endurance 14. Then Attunement 12 for a second slot, Intelligence 12, Faith 12.
- **Gear check:** a sword that isn't a whip, and a flame that Laurentius has raised once or twice.
::::

::::bracket{#heir-of-izalith-b-21-45 stage=mid levels="21–45" after=20-anor-londo-2}
- **Attributes:** Intelligence 14 and Faith 14, for Quelana. Vitality 21, Endurance 19, Attunement 14. Then Intelligence **18** and Faith **18**.
- **Gear check:** Great Combustion set, the Claymore at +5 or better.
::::

::::bracket{#heir-of-izalith-b-46-70 stage=mid levels="46–70" after=32-oolacile}
- **Attributes:** Intelligence 30, Faith 25, Vitality 27.
- **Gear check:** the flame is the best thing your souls can buy. The Claymore at +10.
::::

::::bracket{#heir-of-izalith-b-71-95 stage=late levels="71–95" after=45-kiln-farm}
- **Attributes:** Intelligence **40**, Faith 35, Vitality 30, Attunement 16. The step from 30 to 40 gives more than any other.
- **Gear check:** the Furysword at +3 or better.
::::

::::bracket{#heir-of-izalith-b-96-120 stage=late levels="96 and up" after=61-r2-kings}
- **Attributes:** Faith **40**, Vitality 42, Endurance 27.
- **Gear check:** the flame as high as it goes.
::::

::::loot{#heir-of-izalith-loot-1 from=00-setup to=07-lower-burg}
- **Look for:** Firebombs. They do for you what the flame can't yet.
- **Equip if found:** [Drake Sword](db:rare-weapons/rare-211000), Claymore, [Grass Crest Shield](step:06-darkroot-tower) (10 Strength).
- **Swap when:** the Claymore is at +5. It takes resins, the Drake Sword doesn't.
::::

::::loot{#heir-of-izalith-loot-2 from=08-depths to=18-sens-2}
- **Look for:** souls for the flame and for your teachers. Gold Pine Resin for the fire-proof bosses at the bottom of the swamp.
- **Equip if found:** [Great Chaos Fireball](step:12-quelaag-join), which asks for no stats but takes 2 slots. [Quelaag's Fury](step:12-quelaag-boss), Gold-Hemmed Black set, [Darkmoon Seance Ring](db:rings/ring-149).
- **Swap when:** you own Great Combustion. It replaces Combustion.
::::

::::loot{#heir-of-izalith-loot-3 from=19-anor-londo to=29-four-kings}
- **Look for:** Demon Titanite for the Furysword.
- **Equip if found:** [Quelaag's Furysword](db:rare-weapons/rare-406000). Forge it from the Shotel in the painting hall. The one made from a Painting Guardian Sword asks for 21 Dexterity.
- **Swap when:** the Kings are dead. Then put the [Ring of Favor and Protection](db:rings/ring-143) on for good. Before that, both ring slots have a job in the dark.
::::

::::loot{#heir-of-izalith-loot-4 from=30-catacombs to=41-nito}
- **Look for:** a slot or two for Black Flame.
- **Equip if found:** [Black Flame](step:33-artorias-pool) (the pool in the southern wood).
- **Swap when:** a boss resists fire. That is most of Oolacile.
::::

::::loot{#heir-of-izalith-loot-5 from=42-demon-ruins to=50-dream-gwyn}
- **Look for:** the last pyromancies of the ruins and of Lost Izalith.
- **Equip if found:** [Chaos Storm](step:42-demon-ruins-humanity), [Chaos Fire Whip](step:43-izalith-whip), [Fire Tempest](step:44-ash-lake-2-quelana) (24 Intelligence), Demon's Catalyst.
- **Swap when:** you enter the ruins. Almost everything there shrugs off fire, so the Claymore leads.
::::

::::loot{#heir-of-izalith-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** [Endless Fireball](db:spells/spell-6210) (15 and 15) at Quelana, 10,000 souls. It never runs out.
- **Equip if found:** [Endless Fireball](step:54-r2-fire-quelana) (15 Intelligence, 15 Faith), and [Chaos Combustion](step:54-r2-fire-ceaseless), which asks for no stats.
- **Swap when:** you own Endless Fireball. It frees you from counting casts for small enemies.
::::

::::note{#heir-of-izalith-note-01-asylum-class for=01-asylum-class}
Pick the **Pyromancer** and the **White Seance Ring**.
::::

::::note{#heir-of-izalith-note-01-asylum-demon for=01-asylum-demon}
Your fireballs help here.

:::plan
Throw one after each slam and move on. Then finish it from behind.
:::
::::

::::note{#heir-of-izalith-note-02-firelink-level for=02-firelink-level}
First Dexterity **16** and Strength 10 for a strong early sword. Then Vitality.
::::

::::note{#heir-of-izalith-note-03-upper-burg-taurus for=03-upper-burg-taurus}
Fireballs work on the demon.

:::plan
Don't throw while the knight stands near it: the burst hits him too.
:::
::::

::::note{#heir-of-izalith-note-04-parish-drake for=04-parish-drake}
This sword matters more to you than to anyone else: your Whip is weak, and it carries you until the Claymore is at +5.
::::

::::note{#heir-of-izalith-note-04-parish-black-knight for=04-parish-black-knight}
The **Claymore** behind him becomes your weapon for everything that doesn't burn. You can hold it in both hands with 11 Strength.
::::

::::note{#heir-of-izalith-note-04-parish-andre for=04-parish-andre}
Shards go into the **Claymore**. Short of a good weapon? A Broadsword costs 1,000.
::::

::::note{#heir-of-izalith-note-05-first-bell-gargoyles for=05-first-bell-gargoyles}
Fire is their weak side, so rest before you go up and bring all your fireballs.

:::plan
Throw everything at the first one until it falls. Finish the other with the [Drake Sword](db:rare-weapons/rare-211000).
:::
::::

::::note{#heir-of-izalith-note-06-darkroot-butterfly for=06-darkroot-butterfly}
Fire hurts it most, and your fireballs reach it in the air.
::::

::::note{#heir-of-izalith-note-06-darkroot-tower for=06-darkroot-tower}
Wear the **Grass Crest Shield** from now on. It needs 10 Strength.
::::

::::note{#heir-of-izalith-note-06-darkroot-andre for=06-darkroot-andre}
**Claymore to +5**. Several bosses ahead are immune to fire.
::::

::::note{#heir-of-izalith-note-07-lower-burg-capra for=07-lower-burg-capra}
Throw fireballs while it is out in the street. Inside, use the Claymore with a **Gold Pine Resin**.
::::

::::note{#heir-of-izalith-note-08-depths-pyromancy for=08-depths-pyromancy}
This is your first teacher. [Combustion](db:spells/spell-4100) and [Fire Orb](db:spells/spell-4010) are the ones you use. Then let him raise your **flame**, as often as you can pay.
::::

::::note{#heir-of-izalith-note-12-quelaag-boss for=12-quelaag-boss}
Immune to fire. **Claymore** with Gold Pine Resin.

:::plan
Her sister hardly burns either, but she has no defence against lightning. Put the second resin on when she appears.
:::
::::

::::note{#heir-of-izalith-note-12-quelaag-join for=12-quelaag-join}
[Great Chaos Fireball](db:spells/spell-4500) asks for no stats, but takes 2 slots. Set it when you have them free.
::::

::::note{#heir-of-izalith-note-12-quelaag-eingyi for=12-quelaag-eingyi}
Save every soul now. Your best teacher is close, and her two best spells cost 25,000.
::::

::::note{#heir-of-izalith-note-13-ceaseless-boss for=13-ceaseless-boss}
Immune to fire. **Claymore** in both hands, on the arm that lies on the ledge.
::::

::::note{#heir-of-izalith-note-14-gaping-dragon-boss for=14-gaping-dragon-boss}
Fire does half damage. **Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-14-gaping-dragon-havel for=14-gaping-dragon-havel}
[Great Combustion](db:spells/spell-4110) after each missed swing. Fire goes through his armour better than steel.
::::

::::note{#heir-of-izalith-note-15-valley-undead-dragon for=15-valley-undead-dragon}
Fire is one of its weak sides. Throw [Great Fireball](db:spells/spell-4020) from across the gap.
::::

::::note{#heir-of-izalith-note-16-asylum-return-knights for=16-asylum-return-knights}
[Great Fireball](db:spells/spell-4020) from the far end of the corridor, [Great Combustion](db:spells/spell-4110) when he stands in front of you.
::::

::::note{#heir-of-izalith-note-16-asylum-return-stray for=16-asylum-return-stray}
**Claymore** with Gold Pine Resin, and [Great Combustion](db:spells/spell-4110) from behind.
::::

::::note{#heir-of-izalith-note-17-sens-1-below for=17-sens-1-below}
Take the **Demon Titanite** here. Your later sword needs it.
::::

::::note{#heir-of-izalith-note-18-sens-2-golem for=18-sens-2-golem}
Leave the fire. **Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-19-anor-londo-arrive for=19-anor-londo-arrive}
Three **Demon Titanite** in the chest. Keep them for your next sword.
::::

::::note{#heir-of-izalith-note-19-anor-londo-rafters for=19-anor-londo-rafters}
Keep the **Shotel** from the chest behind the lift at +0. Your own fire sword is made from it soon.
::::

::::note{#heir-of-izalith-note-20-anor-londo-2-forge for=20-anor-londo-2-forge}
Forge the [Quelaag's Furysword](db:rare-weapons/rare-406000) first, from the **Shotel**. The other base would ask for 21 Dexterity. Give it all your **Demon Titanite**.
::::

::::note{#heir-of-izalith-note-22-cathedral-pair for=22-cathedral-pair}
Fire is right for the big one, above all at the end. For the thin one, use the plain **Claymore** and [Great Combustion](db:spells/spell-4110).

:::plan
[Great Fireball](db:spells/spell-4020) bursts wide. Throw it only when the big one is far off, or he goes down first by mistake. Keep at least half of your casts for him.
:::
::::

::::note{#heir-of-izalith-note-24-painted-world-2-twins for=24-painted-world-2-twins}
Clear the slimes with fire: [Great Combustion](db:spells/spell-4110) from behind takes several at once.
::::

::::note{#heir-of-izalith-note-24-painted-world-2-priscilla for=24-painted-world-2-priscilla}
Fire is her weak side. [Great Combustion](db:spells/spell-4110) and the [Quelaag's Furysword](db:rare-weapons/rare-406000).

:::plan
Cut the tail with the Claymore first. When she vanishes, a burst just above the footprints finds her.
:::
::::

::::note{#heir-of-izalith-note-24-painted-world-2-dream for=24-painted-world-2-dream}
Same weak side: [Great Combustion](db:spells/spell-4110) right after each swing. Rest first, so that you have every cast.
::::

::::note{#heir-of-izalith-note-25-darkmoon-lautrec for=25-darkmoon-lautrec}
[Great Fireball](db:spells/spell-4020) on the helpers as they come together. Leave the [Ring of Favor and Protection](db:rings/ring-143) in the bag until the Kings are dead.
::::

::::note{#heir-of-izalith-note-26-sif-sif for=26-sif-sif}
Fire hurts it most, but only until Oscar comes.

:::plan
Throw everything you have into the first fifth of its health. Then put the flame away and use the [Quelaag's Furysword](db:rare-weapons/rare-406000) in short cuts.
:::
::::

::::note{#heir-of-izalith-note-28-dark-sun-trio for=28-dark-sun-trio}
Single [Great Fireball](db:spells/spell-4020) at the one whose name shows on the bar. A big burst on the wrong one is wasted.
::::

::::note{#heir-of-izalith-note-28-dark-sun-gwyndolin for=28-dark-sun-gwyndolin}
Fire is his weak side: [Great Combustion](db:spells/spell-4110) in his face, then a few cuts with the [Quelaag's Furysword](db:rare-weapons/rare-406000).
::::

::::note{#heir-of-izalith-note-28-dark-sun-prince for=28-dark-sun-prince}
Fire again. [Great Combustion](db:spells/spell-4110) also clears copies near you.
::::

::::note{#heir-of-izalith-note-29-four-kings-prep for=29-four-kings-prep}
Second slot: the [Darkmoon Seance Ring](db:rings/ring-149) for more casts. The [Ring of Favor and Protection](db:rings/ring-143) waits until you are out of here.
::::

::::note{#heir-of-izalith-note-29-four-kings-boss for=29-four-kings-boss}
[Great Combustion](db:spells/spell-4110) while you stand against him, and the **Claymore** with Gold Pine Resin.

:::plan
No big fireballs near the sleeping ones: the burst wakes them all.
:::
::::

::::note{#heir-of-izalith-note-29-four-kings-leave for=29-four-kings-leave}
You are out of the dark. Wear the [Darkmoon Seance Ring](db:rings/ring-149) and the [Ring of Favor and Protection](db:rings/ring-143) from now on, and never take the second one off.
::::

::::note{#heir-of-izalith-note-30-catacombs-pinwheel for=30-catacombs-pinwheel}
[Great Combustion](db:spells/spell-4110) at close range. The Claymore takes care of the wheels.
::::

::::note{#heir-of-izalith-note-32-oolacile-golem for=32-oolacile-golem}
**Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-32-oolacile-guardian for=32-oolacile-guardian}
Plain **Claymore**. It resists fire, like most things in this land.
::::

::::note{#heir-of-izalith-note-32-oolacile-elizabeth for=32-oolacile-elizabeth}
She also sells six **Gold Pine Resins**, 1,000 each. Buy them: you need the Claymore more often from here on.
::::

::::note{#heir-of-izalith-note-33-artorias-pool for=33-artorias-pool}
[Black Flame](db:spells/spell-4530) is for you: 18 Intelligence, 18 Faith and 2 slots.
::::

::::note{#heir-of-izalith-note-33-artorias-boss for=33-artorias-boss}
He resists fire. Plain **Claymore**, as high as you can raise it, and no resin.
::::

::::note{#heir-of-izalith-note-35-manus-ring for=35-manus-ring}
If you wear the [Ring of Favor and Protection](db:rings/ring-143), this ring goes in the **other** slot, instead of the Seance Ring. You lose 2 spell slots down here.
::::

::::note{#heir-of-izalith-note-35-manus-boss for=35-manus-boss}
Plain **Claymore**. Fire is the best of the elements against him, but he still resists most of it.
::::

::::note{#heir-of-izalith-note-36-kalameet-boss for=36-kalameet-boss}
Plain **Claymore**. Fire does little.
::::

::::note{#heir-of-izalith-note-37-dream-manus-fight for=37-dream-manus-fight}
Plain **Claymore**. Use leftover fire on the bigger one only.
::::

::::note{#heir-of-izalith-note-40-seath-boss for=40-seath-boss}
Fire is his weak side. [Great Combustion](db:spells/spell-4110) at his front, and the [Quelaag's Furysword](db:rare-weapons/rare-406000).

:::plan
For the tail, use the Claymore: it reaches farther. After that, stay close and burst between his breaths.
:::
::::

::::note{#heir-of-izalith-note-41-nito-boss for=41-nito-boss}
Fire is his weak side. [Great Combustion](db:spells/spell-4110) behind his cloak.

:::plan
Throw [Great Fireball](db:spells/spell-4020) at the small skeletons when they stand together, then turn to him while they are down.
:::
::::

::::note{#heir-of-izalith-note-42-demon-ruins-humanity for=42-demon-ruins-humanity}
[Chaos Storm](db:spells/spell-4510) asks for no stats and takes 2 slots. It is worth the Humanity for you.
::::

::::note{#heir-of-izalith-note-42-demon-ruins-enter for=42-demon-ruins-enter}
Almost everything down here shrugs off fire. The **Claymore** leads until you leave these ruins.
::::

::::note{#heir-of-izalith-note-42-demon-ruins-firesage for=42-demon-ruins-firesage}
Immune to fire. **Claymore** with Gold Pine Resin. The **Demon's Catalyst** it leaves also casts pyromancy, at 16 Intelligence and 26 Faith.
::::

::::note{#heir-of-izalith-note-42-demon-ruins-centipede for=42-demon-ruins-centipede}
Immune to fire. **Claymore**. The ring from this place goes in the slot of the [Darkmoon Seance Ring](db:rings/ring-149), never in the place of the [Ring of Favor and Protection](db:rings/ring-143).
::::

::::note{#heir-of-izalith-note-43-izalith-city for=43-izalith-city}
[Bursting Fire](db:spells/spell-6010) needs 18 Intelligence and 12 Faith. It is worth trying in a free slot.
::::

::::note{#heir-of-izalith-note-43-izalith-bed for=43-izalith-bed}
It resists fire. **Claymore** with Gold Pine Resin.

:::plan
[Meltdown](db:spells/spell-6060), on the corpse at the end, needs 25 and 25. Take it on your way out.
:::
::::

::::note{#heir-of-izalith-note-44-ash-lake-2-quelana for=44-ash-lake-2-quelana}
You can use [Fire Tempest](db:spells/spell-4040): 24 Intelligence, no Faith.
::::

::::note{#heir-of-izalith-note-44-ash-lake-2-havel for=44-ash-lake-2-havel}
[Great Combustion](db:spells/spell-4110) and [Black Flame](db:spells/spell-4530). Fire goes through his armour, and one burst after each of his swings is safe.
::::

::::note{#heir-of-izalith-note-45-kiln-farm-knights for=45-kiln-farm-knights}
[Great Combustion](db:spells/spell-4110) after each swing. The Gold Serpent Ring goes in the slot of the [Darkmoon Seance Ring](db:rings/ring-149).
::::

::::note{#heir-of-izalith-note-46-smithing-1-strongest for=46-smithing-1-strongest}
Use the **Claymore**. It is your weapon for everything that doesn't burn.
::::

::::note{#heir-of-izalith-note-49-gwyn-boss for=49-gwyn-boss}
Fire is his weak side. [Great Combustion](db:spells/spell-4110) after the last slash of a chain.

:::plan
He sticks to you, so a burst from the hand is easier to land than a fireball.
:::
::::

::::note{#heir-of-izalith-note-49-gwyn-oscar for=49-gwyn-oscar}
**Claymore** with Gold Pine Resin: lightning hurts him most. Fire comes second.
::::

::::note{#heir-of-izalith-note-50-dream-gwyn-ready for=50-dream-gwyn-ready}
Set your best close bursts: [Great Combustion](db:spells/spell-4110), and [Meltdown](db:spells/spell-6060) if you have 25 and 25. Leave the slow storms out.
::::

::::note{#heir-of-izalith-note-50-dream-gwyn-boss for=50-dream-gwyn-boss}
Fire in all four stages. You can't rest in between, so keep a quarter of your casts for each.
::::

::::note{#heir-of-izalith-note-51-r2-bell-asylum-demon for=51-r2-bell-asylum-demon}
[Great Combustion](db:spells/spell-4110) from behind. He doesn't resist fire.
::::

::::note{#heir-of-izalith-note-51-r2-bell-gargoyles for=51-r2-bell-gargoyles}
Fire is their weak side. All bursts into the first one.
::::

::::note{#heir-of-izalith-note-52-r2-darkroot-butterfly for=52-r2-darkroot-butterfly}
[Great Fireball](db:spells/spell-4020) in the air, [Great Combustion](db:spells/spell-4110) when it lands.
::::

::::note{#heir-of-izalith-note-52-r2-darkroot-sif for=52-r2-darkroot-sif}
All your fire before Oscar joins, then the [Quelaag's Furysword](db:rare-weapons/rare-406000) in short cuts.
::::

::::note{#heir-of-izalith-note-53-r2-depths-quelaag for=53-r2-depths-quelaag}
Immune to fire. **Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-54-r2-fire-ceaseless for=54-r2-fire-ceaseless}
Immune to fire. **Claymore**. He leaves [Chaos Combustion](db:spells/spell-6150) for you: no stats, 2 slots.
::::

::::note{#heir-of-izalith-note-54-r2-fire-quelana for=54-r2-fire-quelana}
[Endless Fireball](db:spells/spell-6210) (15 and 15) is for you. It never runs out, so your other casts are free for bosses.
::::

::::note{#heir-of-izalith-note-55-r2-sens-golem for=55-r2-sens-golem}
**Claymore** with Gold Pine Resin. Fire does little.
::::

::::note{#heir-of-izalith-note-56-r2-anor-londo-pair for=56-r2-anor-londo-pair}
[Great Combustion](db:spells/spell-4110) on both. Neither resists fire.

:::plan
Start with the big one. When a fireball could catch the thin one too, don't throw it.
:::
::::

::::note{#heir-of-izalith-note-57-r2-painted-priscilla for=57-r2-painted-priscilla}
Fire is her weak side. Open with your strongest burst from behind.
::::

::::note{#heir-of-izalith-note-58-r2-oolacile-1-guardians for=58-r2-oolacile-1-guardians}
Plain **Claymore**. They resist fire.
::::

::::note{#heir-of-izalith-note-58-r2-oolacile-1-artorias for=58-r2-oolacile-1-artorias}
Plain **Claymore**, no fire.
::::

::::note{#heir-of-izalith-note-59-r2-oolacile-2-kalameet for=59-r2-oolacile-2-kalameet}
Plain **Claymore**. The prize, [Black Dragon's Tempest](db:spells/spell-6180), needs 25 and 25. It does physical and magic damage, so it helps where fire doesn't.
::::

::::note{#heir-of-izalith-note-59-r2-oolacile-2-manus for=59-r2-oolacile-2-manus}
Plain **Claymore**.
::::

::::note{#heir-of-izalith-note-60-r2-tomb-pinwheel for=60-r2-tomb-pinwheel}
[Great Combustion](db:spells/spell-4110) at once, before the wheels come.
::::

::::note{#heir-of-izalith-note-61-r2-kings-gwyndolin for=61-r2-kings-gwyndolin}
Fire is his weak side. You wear the [Darkmoon Seance Ring](db:rings/ring-149) anyway, so nothing changes.
::::

::::note{#heir-of-izalith-note-61-r2-kings-way for=61-r2-kings-way}
The ring against the dark goes in the slot of the [Darkmoon Seance Ring](db:rings/ring-149). The [Ring of Favor and Protection](db:rings/ring-143) stays on.
::::

::::note{#heir-of-izalith-note-61-r2-kings-boss for=61-r2-kings-boss}
[Great Combustion](db:spells/spell-4110) at close range, and the **Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-62-r2-seath-boss for=62-r2-seath-boss}
Fire is his weak side. [Great Combustion](db:spells/spell-4110) between his breaths.
::::

::::note{#heir-of-izalith-note-63-r2-izalith-firesage for=63-r2-izalith-firesage}
Immune to fire. **Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-63-r2-izalith-sisters for=63-r2-izalith-sisters}
Both are immune to fire. **Claymore** with Gold Pine Resin, one for each.
::::

::::note{#heir-of-izalith-note-63-r2-izalith-bed for=63-r2-izalith-bed}
**Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-64-r2-nito-boss for=64-r2-nito-boss}
Fire is his weak side. [Great Combustion](db:spells/spell-4110) behind his cloak.
::::

::::note{#heir-of-izalith-note-65-r2-end-gwyn for=65-r2-end-gwyn}
Fire for the first fight. The **Claymore** with Gold Pine Resin for the second.
::::

::::note{#heir-of-izalith-note-66-r3-bell-gargoyles for=66-r3-bell-gargoyles}
Fire is their weak side.
::::

::::note{#heir-of-izalith-note-68-r3-sens-golem for=68-r3-sens-golem}
**Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-69-r3-dark-city-gwyndolin for=69-r3-dark-city-gwyndolin}
Fire is his weak side: [Great Combustion](db:spells/spell-4110) each time you reach him.
::::

::::note{#heir-of-izalith-note-69-r3-dark-city-smough for=69-r3-dark-city-smough}
This version is weak to fire. [Great Combustion](db:spells/spell-4110) and [Black Flame](db:spells/spell-4530) from behind.
::::

::::note{#heir-of-izalith-note-71-r3-oolacile-guardian for=71-r3-oolacile-guardian}
Plain **Claymore**.
::::

::::note{#heir-of-izalith-note-71-r3-oolacile-artorias for=71-r3-oolacile-artorias}
Plain **Claymore**.
::::

::::note{#heir-of-izalith-note-72-r3-archives-quelaag for=72-r3-archives-quelaag}
Immune to fire. **Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-73-r3-lords-1-seath for=73-r3-lords-1-seath}
[Great Combustion](db:spells/spell-4110). Fire is his weak side.
::::

::::note{#heir-of-izalith-note-74-r3-lords-2-nito for=74-r3-lords-2-nito}
[Great Combustion](db:spells/spell-4110) behind his cloak.
::::

::::note{#heir-of-izalith-note-75-r3-lords-3-ceaseless for=75-r3-lords-3-ceaseless}
Immune to fire. **Claymore**.
::::

::::note{#heir-of-izalith-note-75-r3-lords-3-firesage for=75-r3-lords-3-firesage}
Immune to fire. **Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-75-r3-lords-3-twins for=75-r3-lords-3-twins}
Immune to fire. **Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-75-r3-lords-3-bed for=75-r3-lords-3-bed}
**Claymore**. It resists fire.
::::

::::note{#heir-of-izalith-note-76-r3-gwyn-gwyn for=76-r3-gwyn-gwyn}
[Great Combustion](db:spells/spell-4110). Fire is his weak side.
::::

::::note{#heir-of-izalith-note-76-r3-gwyn-oscar for=76-r3-gwyn-oscar}
**Claymore** with Gold Pine Resin.
::::

::::note{#heir-of-izalith-note-77-r4-rings-gargoyles for=77-r4-rings-gargoyles}
Fire again: [Great Combustion](db:spells/spell-4110).
::::

:::step{#heir-of-izalith-pupil kind=prep priority=recommended est=5m after=13-ceaseless-quelana before=14-gaping-dragon grants="The fire that carries the middle of the game" ifSkipped="You stay with Fire Orb and Combustion for longer"}
### Set Quelana's fire
1. Can't pay for all five yet? Buy [Great Combustion](db:spells/spell-4110) (5,000) first, then [Great Fireball](db:spells/spell-4020) (20,000).
2. Great Combustion needs **14** Intelligence and **14** Faith, Great Fireball 12 and 12.
3. Spend what is left on your **flame**. She raises it, and so does Laurentius.
4. Rest at the web bonfire and set your new spells.

The other three have to be bought in this run too, for an achievement. The route reminds you.

Done when: **Great Combustion** is set.
:::

:::step{#heir-of-izalith-torch kind=info priority=optional est=3m after=42-demon-ruins-soulfire before=43-izalith grants="A burning club that feeds on your two stats, for fun" ifSkipped="Nothing. The Furysword and the Claymore are stronger"}
### Optional: Try the burning club
This is a toy, not an upgrade. On paper the **Oil Stick** +5 does about 180, before the enemy's defence. The Furysword +5 does nearly twice that.

1. The **Oil Stick** from New Londo needs 12 Strength (8 in both hands), 8 Intelligence and 8 Faith. Hold it in both hands. It takes no resin.
2. The [Soulfire Ring](db:rings/ring-157) adds 50 fire and 50 magic to the weapon in your right hand. It also **halves the souls** you earn.
3. The [Eye of Madness](db:rings/ring-158) makes magic, fire and lightning half as strong again. You also **take half as much damage again** from everything.
4. Never wear the Eye against a boss you haven't beaten yet. Take both rings off afterwards.
5. If you wear the Ring of Favor and Protection, try only one of them, in the other slot.

Done when: you've tried it, or you don't care to.
:::
