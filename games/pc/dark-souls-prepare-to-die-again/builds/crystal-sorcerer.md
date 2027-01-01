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
      - { stage: late, item: "Black Leather set, if you want more under your limit", via: "step:07-lower-burg-knight-1", fallback: "Sorcerer robes" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[White Seance Ring](db:rings/ring-114) and [Bellowing Dragoncrest Ring](db:rings/ring-115)", via: "The first is your starting gift. [Griggs](step:07-lower-burg-stock) sells the second for 20,000", fallback: "White Seance Ring and any other" }
      - { stage: mid, item: "Bellowing Dragoncrest Ring and [Darkmoon Seance Ring](db:rings/ring-149), which gives 2 slots", via: "step:17-sens-1-seance", fallback: "Bellowing and White Seance Ring" }
      - { stage: late, item: "[Ring of Favor and Protection](db:rings/ring-143) for good, once Attunement gives you enough slots", via: "step:25-darkmoon-lautrec", fallback: "Darkmoon Seance Ring" }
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

::::bracket{#crystal-sorcerer-b-01-20 stage=early levels="1–20" after=06-darkroot}
- **Attributes:** Strength **11**, for the Claymore in both hands. Attunement 16 for a fourth slot. Vitality 15, Endurance 12, Intelligence 20.
- **Gear check:** a heavy arrow set, and a sword you can swing.
::::

::::bracket{#crystal-sorcerer-b-21-45 stage=early levels="21–45" after=20-anor-londo-2}
- **Attributes:** Vitality 22 first. Then Intelligence **30**, Attunement 19, Endurance 17.
- **Gear check:** the [Bellowing Dragoncrest Ring](db:rings/ring-115), and the Claymore at +5.
::::

::::bracket{#crystal-sorcerer-b-46-70 stage=mid levels="46–70" after=40-seath}
- **Attributes:** Vitality 30, Intelligence **38**, Attunement 23, Endurance 22.
- **Gear check:** Soul Spear learned. 100,000 souls in sight for Logan's best three.
::::

::::bracket{#crystal-sorcerer-b-71-95 stage=late levels="71–95" after=45-kiln-farm}
- **Attributes:** Intelligence 40, Vitality 35, Endurance 30, Dexterity 22 for faster casting.
- **Gear check:** Crystal Soul Spear and Homing Crystal Soulmass.
::::

::::bracket{#crystal-sorcerer-b-96-120 stage=late levels="96 and up" after=61-r2-kings}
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
- **Equip if found:** [Darkmoon Seance Ring](db:rings/ring-149) and [Great Magic Weapon](step:17-sens-1-hush) (Sen's Fortress).
- **Swap when:** never take the Bellowing ring off while you cast sorceries.
::::

::::loot{#crystal-sorcerer-loot-3 from=19-anor-londo to=29-four-kings}
- **Look for:** the 40,000 souls for Soul Spear.
- **Equip if found:** nothing new for the left hand. The Oolacile Ivory Catalyst from the shallow pond in Darkroot is only better below about 27 Intelligence, and you should be past that.
- **Swap when:** you own Soul Spear. It takes the place of your weakest arrow.
::::

::::loot{#crystal-sorcerer-loot-4 from=30-catacombs to=38-swamp-return}
- **Look for:** dark sorceries in the southern town.
- **Equip if found:** [Dark Bead](step:34-township-mimic), [Weight of the Void](step:34-township-weight), [Pursuers](step:35-manus-boss).
- **Swap when:** [the boss list](db:bosses) says that the boss resists magic. Set Weight of the Void and take the Claymore.
::::

::::loot{#crystal-sorcerer-loot-5 from=39-archives to=50-dream-gwyn}
- **Look for:** Logan's crystal spells, and Dragon Scales for the Moonlight Greatsword.
- **Equip if found:** [Moonlight Greatsword](db:rare-weapons/rare-309000), Logan's Catalyst (a chest in his old book room), Tin Crystallization Catalyst.
- **Swap when:** you wear the [Fragile Crystal Ring](db:rings/ring-153) for a sword fight. Put your spell ring back on afterwards.
::::

::::loot{#crystal-sorcerer-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** the sorceries that exist only now: [Moonlight Cascade](db:spells/spell-6100) (28), [Endless Arrow](db:spells/spell-6200) (30, 2 slots), [King's Wrath](db:spells/spell-6120) (38), [Moonlight Soulmass](db:spells/spell-6230) (42).
- **Equip if found:** the [White Seance Ring+1](step:60-r2-tomb-ring), [Endless Arrow](step:55-r2-sens-arrow) and [King's Wrath](step:61-r2-kings-boss).
- **Swap when:** you own Endless Arrow. It has no limit on its casts, so it replaces all smaller arrows.
::::

::::note{#crystal-sorcerer-note-01-asylum-class for=01-asylum-class}
Pick the **Sorcerer** and the **White Seance Ring**.
::::

::::note{#crystal-sorcerer-note-01-asylum-demon for=01-asylum-demon}
[Soul Arrow](db:spells/spell-3000) does most of the work. It has no resistance to magic.

:::plan
Stay at mid distance, cast once after each slam and move on. Fight by hand only when the casts are gone.
:::
::::

::::note{#crystal-sorcerer-note-02-firelink-level for=02-firelink-level}
First Strength **11**, for a sword later. Then Vitality: you have only 9.
::::

::::note{#crystal-sorcerer-note-03-upper-burg-taurus for=03-upper-burg-taurus}
Attune [Soul Arrow](db:spells/spell-3000) and rest just before you go up.

:::plan
Never shoot while the knight is in the line. Once he fights on your side, send arrows at the demon from behind him.
:::
::::

::::note{#crystal-sorcerer-note-04-parish-black-knight for=04-parish-black-knight}
Take the **Claymore** behind him. It is your sword for everything that resists magic.

:::plan
Shoot from the far end of the corridor. He charges at you, so keep the doorway free and use up your casts.
:::
::::

::::note{#crystal-sorcerer-note-04-parish-andre for=04-parish-andre}
Put your shards into the **Claymore**. Later you meet many enemies that arrows don't hurt.
::::

::::note{#crystal-sorcerer-note-05-first-bell-gargoyles for=05-first-bell-gargoyles}
Arrows from the first second. Keep the sword for when they are gone.

:::plan
All casts into the first one, as fast as you can.
:::
::::

::::note{#crystal-sorcerer-note-06-darkroot-butterfly for=06-darkroot-butterfly}
It resists magic. Bring **Firebombs** and the Claymore with a **Charcoal Pine Resin** from the Burg.
::::

::::note{#crystal-sorcerer-note-06-darkroot-tower for=06-darkroot-tower}
The **Grass Crest Shield** goes into your second left-hand slot. It needs 10 Strength.
::::

::::note{#crystal-sorcerer-note-07-lower-burg-capra for=07-lower-burg-capra}
Rest first, so that every arrow is there.

:::plan
Shoot it in the street until it goes in. Keep half of your casts for the ledge inside.
:::
::::

::::note{#crystal-sorcerer-note-08-depths-giant-rat for=08-depths-giant-rat}
Your best kind of fight: arrows from the ledge, and it can't answer.
::::

::::note{#crystal-sorcerer-note-08-depths-embers for=08-depths-embers}
Souls first go to Griggs, then to the smith. But bring the **Claymore** to +5. The aqueduct merchant also sells **Charcoal Pine Resin** for 500: take 3 for bosses that fear fire and resist magic.
::::

::::note{#crystal-sorcerer-note-12-quelaag-boss for=12-quelaag-boss}
[Great Heavy Soul Arrow](db:spells/spell-3030) and your other arrows. She doesn't resist magic.

:::plan
Cast when she spits lava. Keep a third of your casts for the sister, or finish the sister with a **Gold Pine Resin** on the Claymore: she has no defence against lightning.
:::
::::

::::note{#crystal-sorcerer-note-13-ceaseless-boss for=13-ceaseless-boss}
Magic hurts it most, and you can cast from cover.

:::plan
Stand at middle range and send a heavy arrow after each slam.
:::
::::

::::note{#crystal-sorcerer-note-14-gaping-dragon-boss for=14-gaping-dragon-boss}
Magic does about a third less. Cut the tail with the **Claymore** and a Gold Pine Resin, then help with your arrows.
::::

::::note{#crystal-sorcerer-note-14-gaping-dragon-havel for=14-gaping-dragon-havel}
You don't have to go near him.

:::plan
Shoot down the stairs, back off while he climbs, and shoot again. Magic goes through his armour better than steel.
:::
::::

::::note{#crystal-sorcerer-note-15-valley-soul-stake for=15-valley-soul-stake}
You can use this one: 20 Intelligence and 2 slots, at close range only. Your arrows are the better use of the slots.
::::

::::note{#crystal-sorcerer-note-15-valley-undead-dragon for=15-valley-undead-dragon}
Shoot it from across the gap. Nothing it does reaches you there.
::::

::::note{#crystal-sorcerer-note-16-asylum-return-knights for=16-asylum-return-knights}
Use the whole length of the corridor for [Great Heavy Soul Arrow](db:spells/spell-3030). Rest between the two.
::::

::::note{#crystal-sorcerer-note-16-asylum-return-stray for=16-asylum-return-stray}
All arrows after its explosions, from behind. Your robes keep you quick enough.
::::

::::note{#crystal-sorcerer-note-17-sens-1-hush for=17-sens-1-hush}
[Great Magic Weapon](db:spells/spell-3110) is for the Claymore. Leave it in the bag until you meet something you want to fight by hand.
::::

::::note{#crystal-sorcerer-note-18-sens-2-logan for=18-sens-2-logan}
He sells [Soul Spear](db:spells/spell-3060) too, but only later. **Griggs** already has it, and your own step sends you there soon.
::::

::::note{#crystal-sorcerer-note-18-sens-2-golem for=18-sens-2-golem}
Magic is one of its two weak sides.

:::plan
Get past the first wave of air. Then cast from close behind its leg, not from far away.
:::
::::

::::note{#crystal-sorcerer-note-22-cathedral-pair for=22-cathedral-pair}
[Soul Spear](db:spells/spell-3060) and [Great Heavy Soul Arrow](db:spells/spell-3030) on both. Magic works on either.

:::plan
The spear goes **through** its target. Don't cast it at the thin one while the big one stands behind him. Keep at least two spears for the second half.
:::
::::

::::note{#crystal-sorcerer-note-23-painted-world-1-dragon for=23-painted-world-1-dragon}
Shoot it from far back on the bridge, while it breathes.
::::

::::note{#crystal-sorcerer-note-24-painted-world-2-priscilla for=24-painted-world-2-priscilla}
Use the **Claymore** for the tail. After that, spears.

:::plan
When she vanishes, stop casting and look for footprints. One hit with the sword is enough to find her.
:::
::::

::::note{#crystal-sorcerer-note-24-painted-world-2-dream for=24-painted-world-2-dream}
All casts for this one, so rest before you go in. Keep a **Charcoal Pine Resin** for the Claymore.
::::

::::note{#crystal-sorcerer-note-25-darkmoon-lautrec for=25-darkmoon-lautrec}
Kill the far helper with a spear first if you can see him. Leave the [Ring of Favor and Protection](db:rings/ring-143) in the bag until the Kings are dead.
::::

::::note{#crystal-sorcerer-note-26-sif-sif for=26-sif-sif}
Single arrows and spears only, and never [Homing Soulmass](db:spells/spell-3040): a stray orb can hit Oscar. Take the **Oolacile Ivory Catalyst** only if you are below 27 Intelligence.
::::

::::note{#crystal-sorcerer-note-28-dark-sun-trio for=28-dark-sun-trio}
Magic works on two of the three.

:::plan
Look at the name on the health bar, then send one spear at that one. Homing orbs are wasted here.
:::
::::

::::note{#crystal-sorcerer-note-28-dark-sun-gwyndolin for=28-dark-sun-gwyndolin}
Magic hardly hurts him. **Claymore** with Charcoal Pine Resin.
::::

::::note{#crystal-sorcerer-note-28-dark-sun-prince for=28-dark-sun-prince}
He resists magic like the one before. **Claymore** with Charcoal Pine Resin.

:::plan
A copy is gone after one hit. Your cheapest arrow does for that.
:::
::::

::::note{#crystal-sorcerer-note-29-four-kings-prep for=29-four-kings-prep}
Wear the [Bellowing Dragoncrest Ring](db:rings/ring-115) in the second slot. Leave the [Ring of Favor and Protection](db:rings/ring-143) in the bag until you are out.
::::

::::note{#crystal-sorcerer-note-29-four-kings-boss for=29-four-kings-boss}
[Soul Spear](db:spells/spell-3060) first, then heavy arrows. They have no resistance to magic.

:::plan
No homing orbs, and never cast with a sleeping King behind your target: the spear goes through and wakes them all.
:::
::::

::::note{#crystal-sorcerer-note-30-catacombs-pinwheel for=30-catacombs-pinwheel}
Spears and heavy arrows on the boss. Use the Claymore on the wheels.
::::

::::note{#crystal-sorcerer-note-32-oolacile-golem for=32-oolacile-golem}
Magic does almost nothing. **Claymore** with a Gold Pine Resin.
::::

::::note{#crystal-sorcerer-note-32-oolacile-guardian for=32-oolacile-guardian}
Leave the spells. Plain **Claymore**, in both hands.
::::

::::note{#crystal-sorcerer-note-32-oolacile-elizabeth for=32-oolacile-elizabeth}
She also sells six **Gold Pine Resins**, 1,000 each. From here on you need the Claymore often.
::::

::::note{#crystal-sorcerer-note-33-artorias-boss for=33-artorias-boss}
He resists magic, fire and lightning. Plain **Claymore**, as high as you can raise it. This is your hardest fight, so spend souls on Vitality first.
::::

::::note{#crystal-sorcerer-note-34-township-weight for=34-township-weight}
Set [Weight of the Void](db:spells/spell-5990) (30 Intelligence) now. Its blasts are physical, so it hurts the bosses of this land.
::::

::::note{#crystal-sorcerer-note-34-township-mimic for=34-township-mimic}
[Dark Bead](db:spells/spell-3720) needs 24 Intelligence. It is strong at close range, but each cast costs about 8% of your health.
::::

::::note{#crystal-sorcerer-note-35-manus-ring for=35-manus-ring}
If you wear the [Ring of Favor and Protection](db:rings/ring-143) already, put this one in the **other** slot.
::::

::::note{#crystal-sorcerer-note-35-manus-boss for=35-manus-boss}
[Weight of the Void](db:spells/spell-5990) and the plain **Claymore**. He gives you [Pursuers](db:spells/spell-3740), which needs 32 Intelligence and is worth a slot.

:::plan
Let young Sif keep him busy, cast from his right side, then finish by hand.
:::
::::

::::note{#crystal-sorcerer-note-36-kalameet-boss for=36-kalameet-boss}
[Weight of the Void](db:spells/spell-5990) and the plain **Claymore**. Other sorceries do little.

:::plan
Cast right after he lands. Don't cast while you are marked.
:::
::::

::::note{#crystal-sorcerer-note-37-dream-manus-fight for=37-dream-manus-fight}
[Weight of the Void](db:spells/spell-5990) three times, then the plain **Claymore**. Both of them resist your other spells.
::::

::::note{#crystal-sorcerer-note-40-seath-boss for=40-seath-boss}
Magic does little. **Claymore** with Gold or Charcoal Pine Resin, and [Weight of the Void](db:spells/spell-5990). The sword from his tail is for you, but it is useless against him.
::::

::::note{#crystal-sorcerer-note-41-nito-logan-shop for=41-nito-logan-shop}
[Crystal Magic Weapon](db:spells/spell-3120) is for the Claymore, not for the [Moonlight Greatsword](db:rare-weapons/rare-309000). That sword takes no buff.
::::

::::note{#crystal-sorcerer-note-41-nito-boss for=41-nito-boss}
[Crystal Soul Spear](db:spells/spell-3070) and [Soul Spear](db:spells/spell-3060) both work on him.

:::plan
He takes no damage until all three small skeletons are down. Save your spears for that moment, and use arrows or the sword on the small ones.
:::
::::

::::note{#crystal-sorcerer-note-42-demon-ruins-firesage for=42-demon-ruins-firesage}
Spears. Magic works, fire does nothing.

:::plan
Cast from behind, right after the blast.
:::
::::

::::note{#crystal-sorcerer-note-42-demon-ruins-centipede for=42-demon-ruins-centipede}
Magic hurts it most. Cut the limb with the **Claymore** first, then use [Crystal Soul Spear](db:spells/spell-3070).
::::

::::note{#crystal-sorcerer-note-43-izalith-pit for=43-izalith-pit}
You need no bow. Arrows and spears reach the pit from up here.
::::

::::note{#crystal-sorcerer-note-43-izalith-bed for=43-izalith-bed}
[Crystal Soul Spear](db:spells/spell-3070) into the bug. Magic hurts it most, and it has almost no defence.

:::plan
Run to a place where no root stands between you, and empty your spears at once. It heals if you wait.
:::
::::

::::note{#crystal-sorcerer-note-44-ash-lake-2-havel for=44-ash-lake-2-havel}
Magic goes through his armour. Shoot from the ledge and step back when he comes.
::::

::::note{#crystal-sorcerer-note-45-kiln-farm-knights for=45-kiln-farm-knights}
One spear and one heavy arrow for each knight. Put your ring for item discovery in the place of the [Darkmoon Seance Ring](db:rings/ring-149), never in the place of the [Ring of Favor and Protection](db:rings/ring-143) if you wear it.
::::

::::note{#crystal-sorcerer-note-46-smithing-1-strongest for=46-smithing-1-strongest}
Use the **Claymore**. It stays your weapon against everything that resists magic.
::::

::::note{#crystal-sorcerer-note-49-gwyn-boss for=49-gwyn-boss}
Spears work. Cast only after the last slash of a chain.

:::plan
Put a big rock between you before you cast. Keep the Claymore in your hand for the times he sticks to you.
:::
::::

::::note{#crystal-sorcerer-note-49-gwyn-oscar for=49-gwyn-oscar}
He resists magic. **Claymore** with a Gold Pine Resin: lightning hurts him most.
::::

::::note{#crystal-sorcerer-note-50-dream-gwyn-boss for=50-dream-gwyn-boss}
Four fights on one set of casts. Plan on **a quarter of your spears** for each, and carry a Charcoal Pine Resin for the end.
::::

::::note{#crystal-sorcerer-note-50-dream-gwyn-trinket for=50-dream-gwyn-trinket}
Before you use it, buy some **Charcoal Pine Resins** from the female merchant. You can't reach her at the start of the next run.
::::

::::note{#crystal-sorcerer-note-51-r2-bell-asylum-demon for=51-r2-bell-asylum-demon}
Spears from the start. Nothing here resists magic.
::::

::::note{#crystal-sorcerer-note-51-r2-bell-gargoyles for=51-r2-bell-gargoyles}
One [Crystal Soul Spear](db:spells/spell-3070) through both when they stand in a line.
::::

::::note{#crystal-sorcerer-note-52-r2-darkroot-butterfly for=52-r2-darkroot-butterfly}
**Claymore** with Charcoal Pine Resin. Your prize is [Moonlight Cascade](db:spells/spell-6100) (28 Intelligence).
::::

::::note{#crystal-sorcerer-note-53-r2-depths-quelaag for=53-r2-depths-quelaag}
Spears for the spider. Keep one for her sister.
::::

::::note{#crystal-sorcerer-note-54-r2-fire-ceaseless for=54-r2-fire-ceaseless}
Your easiest boss of this run. Magic hurts him most.
::::

::::note{#crystal-sorcerer-note-55-r2-sens-arrow for=55-r2-sens-arrow}
Take this. With 30 Intelligence and 2 slots you never run out of arrows again. Drop your small arrows for it.
::::

::::note{#crystal-sorcerer-note-55-r2-sens-golem for=55-r2-sens-golem}
Spears from close behind him.
::::

::::note{#crystal-sorcerer-note-56-r2-anor-londo-pair for=56-r2-anor-londo-pair}
Spears on the big one first. Magic is also right for the other, who grows.

:::plan
Watch what stands behind your target: a spear that passes through him can take the thin one too low.
:::
::::

::::note{#crystal-sorcerer-note-58-r2-oolacile-1-golem for=58-r2-oolacile-1-golem}
Magic does nothing here. **Claymore**.
::::

::::note{#crystal-sorcerer-note-58-r2-oolacile-1-guardians for=58-r2-oolacile-1-guardians}
**Claymore** and [Weight of the Void](db:spells/spell-5990). Your other spells do little.
::::

::::note{#crystal-sorcerer-note-58-r2-oolacile-1-artorias for=58-r2-oolacile-1-artorias}
[Weight of the Void](db:spells/spell-5990) and the plain **Claymore**.

:::plan
Cast it when he gathers light. The five blasts can stop him.
:::
::::

::::note{#crystal-sorcerer-note-59-r2-oolacile-2-kalameet for=59-r2-oolacile-2-kalameet}
[Weight of the Void](db:spells/spell-5990) and the plain **Claymore**.
::::

::::note{#crystal-sorcerer-note-59-r2-oolacile-2-manus for=59-r2-oolacile-2-manus}
[Weight of the Void](db:spells/spell-5990) and the plain **Claymore**.
::::

::::note{#crystal-sorcerer-note-60-r2-tomb-ring for=60-r2-tomb-ring}
This is yours: **two** more slots. It gives as many as the [Darkmoon Seance Ring](db:rings/ring-149). Wear both if you want four.
::::

::::note{#crystal-sorcerer-note-60-r2-tomb-pinwheel for=60-r2-tomb-pinwheel}
[Crystal Soul Spear](db:spells/spell-3070) at once, before the wheels come.
::::

::::note{#crystal-sorcerer-note-61-r2-kings-gwyndolin for=61-r2-kings-gwyndolin}
**Claymore** with Charcoal Pine Resin. He leaves [Moonlight Soulmass](db:spells/spell-6230), which needs 42 Intelligence.
::::

::::note{#crystal-sorcerer-note-61-r2-kings-boss for=61-r2-kings-boss}
Spears, one King at a time. You win [King's Wrath](db:spells/spell-6120) (38 Intelligence).

:::plan
Don't cast through one King at another.
:::
::::

::::note{#crystal-sorcerer-note-62-r2-seath-boss for=62-r2-seath-boss}
**Claymore** with Gold or Charcoal Pine Resin, and [Weight of the Void](db:spells/spell-5990). Your prize, [Crystalline Outburst](db:spells/spell-6190), needs 40 Intelligence.
::::

::::note{#crystal-sorcerer-note-63-r2-izalith-firesage for=63-r2-izalith-firesage}
[Crystal Soul Spear](db:spells/spell-3070) from behind, after each blast.
::::

::::note{#crystal-sorcerer-note-63-r2-izalith-sisters for=63-r2-izalith-sisters}
Spears. Magic isn't their weak side, but they don't resist it.

:::plan
Shoot the first from far away, near the entrance. The second sleeps on.
:::
::::

::::note{#crystal-sorcerer-note-63-r2-izalith-bed for=63-r2-izalith-bed}
All spears into the bug.
::::

::::note{#crystal-sorcerer-note-64-r2-nito-boss for=64-r2-nito-boss}
Spears for him, once the small skeletons are down.
::::

::::note{#crystal-sorcerer-note-65-r2-end-gwyn for=65-r2-end-gwyn}
Spears for the first fight. Then the **Claymore** with Gold Pine Resin: the second enemy resists magic.
::::

::::note{#crystal-sorcerer-note-66-r3-bell-asylum for=66-r3-bell-asylum}
[Crystal Soul Spear](db:spells/spell-3070), two or three times.
::::

::::note{#crystal-sorcerer-note-68-r3-sens-golem for=68-r3-sens-golem}
Spears from close behind it.
::::

::::note{#crystal-sorcerer-note-69-r3-dark-city-gwyndolin for=69-r3-dark-city-gwyndolin}
**Claymore** with Charcoal Pine Resin.
::::

::::note{#crystal-sorcerer-note-69-r3-dark-city-smough for=69-r3-dark-city-smough}
[Crystal Soul Spear](db:spells/spell-3070). Magic works, and he is slow enough to give you time.
::::

::::note{#crystal-sorcerer-note-71-r3-oolacile-guardian for=71-r3-oolacile-guardian}
**Claymore** and [Weight of the Void](db:spells/spell-5990).
::::

::::note{#crystal-sorcerer-note-71-r3-oolacile-artorias for=71-r3-oolacile-artorias}
[Weight of the Void](db:spells/spell-5990) and the plain **Claymore**.
::::

::::note{#crystal-sorcerer-note-72-r3-archives-quelaag for=72-r3-archives-quelaag}
Spears.
::::

::::note{#crystal-sorcerer-note-72-r3-archives-ring for=72-r3-archives-ring}
This one gives **three** slots. Wear it instead of the [White Seance Ring+1](db:rings/ring-179).
::::

::::note{#crystal-sorcerer-note-73-r3-lords-1-seath for=73-r3-lords-1-seath}
**Claymore** with Gold or Charcoal Pine Resin.
::::

::::note{#crystal-sorcerer-note-73-r3-lords-1-abyss for=73-r3-lords-1-abyss}
The **Abyss Greatsword** fills one hand, so you can't carry the catalyst and the Claymore together. That is fine here: you fight with spears.
::::

::::note{#crystal-sorcerer-note-73-r3-lords-1-kings for=73-r3-lords-1-kings}
Spears, with no sleeping King behind your target.
::::

::::note{#crystal-sorcerer-note-75-r3-lords-3-ceaseless for=75-r3-lords-3-ceaseless}
Spears and [Endless Arrow](db:spells/spell-6200). Magic hurts him most.
::::

::::note{#crystal-sorcerer-note-75-r3-lords-3-twins for=75-r3-lords-3-twins}
Spears, from near the entrance.
::::

::::note{#crystal-sorcerer-note-75-r3-lords-3-bed for=75-r3-lords-3-bed}
Spears into the bug.
::::

::::note{#crystal-sorcerer-note-76-r3-gwyn-oscar for=76-r3-gwyn-oscar}
**Claymore** with Gold Pine Resin. He resists magic.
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
