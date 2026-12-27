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
      - { stage: mid, item: "Pyromancy Flame, raised at every visit, and the Grass Crest Shield (10 Strength)", via: "step:13-ceaseless-quelana", fallback: "Laurentius raises it too" }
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

::::bracket{#heir-of-izalith-b-01-20 stage=early levels="1–20"}
- **Attributes:** Dexterity 16 for the Drake Sword. Vitality 15, Endurance 14. Then Attunement 12 for a second slot, Intelligence 12, Faith 12.
- **Gear check:** a sword that isn't a whip, and a flame that Laurentius has raised once or twice.
::::

::::bracket{#heir-of-izalith-b-21-45 stage=mid levels="21–45"}
- **Attributes:** Intelligence 14 and Faith 14, for Quelana. Vitality 21, Endurance 19, Attunement 14. Then Intelligence **18** and Faith **18**.
- **Gear check:** Great Combustion set, the Claymore at +5 or better.
::::

::::bracket{#heir-of-izalith-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Intelligence 30, Faith 25, Vitality 27.
- **Gear check:** the flame is the best thing your souls can buy. The Claymore at +10.
::::

::::bracket{#heir-of-izalith-b-71-95 stage=late levels="71–95"}
- **Attributes:** Intelligence **40**, Faith 35, Vitality 30, Attunement 16. The step from 30 to 40 gives more than any other.
- **Gear check:** the Furysword at +3 or better.
::::

::::bracket{#heir-of-izalith-b-96-120 stage=late levels="96 and up"}
- **Attributes:** Faith **40**, Vitality 42, Endurance 27.
- **Gear check:** the flame as high as it goes.
::::

::::loot{#heir-of-izalith-loot-1 from=00-setup to=07-lower-burg}
- **Look for:** Firebombs. They do for you what the flame can't yet.
- **Equip if found:** [Drake Sword](db:rare-weapons/rare-211000), Claymore, Grass Crest Shield.
- **Swap when:** the Claymore is at +5. It takes resins, the Drake Sword doesn't.
::::

::::loot{#heir-of-izalith-loot-2 from=08-depths to=18-sens-2}
- **Look for:** souls for the flame and for your teachers. Gold Pine Resin for the fire-proof bosses at the bottom of the swamp.
- **Equip if found:** [Great Chaos Fireball](db:spells/spell-4500), which asks for no stats but takes 2 slots. [Quelaag's Fury](db:spells/spell-6140), Gold-Hemmed Black set, [Darkmoon Seance Ring](db:rings/ring-149).
- **Swap when:** you own Great Combustion. It replaces Combustion.
::::

::::loot{#heir-of-izalith-loot-3 from=19-anor-londo to=29-four-kings}
- **Look for:** Demon Titanite for the Furysword.
- **Equip if found:** [Quelaag's Furysword](db:rare-weapons/rare-406000). Forge it from the Shotel in the painting hall. The one made from a Painting Guardian Sword asks for 21 Dexterity.
- **Swap when:** the Kings are dead. Then put the [Ring of Favor and Protection](db:rings/ring-143) on for good. Before that, both ring slots have a job in the dark.
::::

::::loot{#heir-of-izalith-loot-4 from=30-catacombs to=41-nito}
- **Look for:** a slot or two for Black Flame.
- **Equip if found:** [Black Flame](db:spells/spell-4530) (the pool in the southern wood).
- **Swap when:** a boss resists fire. That is most of Oolacile.
::::

::::loot{#heir-of-izalith-loot-5 from=42-demon-ruins to=50-dream-gwyn}
- **Look for:** the last pyromancies of the ruins and of Lost Izalith.
- **Equip if found:** [Chaos Storm](db:spells/spell-4510), [Chaos Fire Whip](db:spells/spell-4520), [Fire Tempest](db:spells/spell-4040) (24 Intelligence), Demon's Catalyst.
- **Swap when:** you enter the ruins. Almost everything there shrugs off fire, so the Claymore leads.
::::

::::loot{#heir-of-izalith-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** [Endless Fireball](db:spells/spell-6210) (15 and 15) at Quelana, 10,000 souls. It never runs out.
- **Equip if found:** [Chaos Combustion](db:spells/spell-6150), which asks for no stats.
- **Swap when:** you own Endless Fireball. It frees you from counting casts for small enemies.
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
