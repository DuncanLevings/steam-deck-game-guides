---
id: abyss-knight
title: "Abyss Knight"
summary: "A sword and a few sorceries at first, then the Kings' dark greatsword, a ring that heals you and spells from the Abyss."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://www.nexusmods.com/darksouls/mods/1372" }
stages:
  - { id: early, title: "Borrowed sword",    from: "level 1" }
  - { id: mid,   title: "The Kings' sword",  from: "goal:abyss-knight-reaver" }
  - { id: late,  title: "Knight of the dark", from: "goal:abyss-knight-weight" }
goals:
  - id: abyss-knight-stats
    kind: other
    target: "Strength 14, Dexterity 20 and Intelligence 10 or more"
    by: "27-new-londo"
    unlocks: "Everything the New Londo Reaver asks for"
  - id: abyss-knight-covenant-ring
    kind: item
    target: "[Covenant of Artorias](db:rings/ring-138)"
    by: "26-sif"
    unlocks: "Walking in the Kings' darkness"
  - id: abyss-knight-reaver
    kind: item
    target: "New Londo Reaver and the stronger [Onyx Abyss Ring](db:rings/ring-159)"
    by: "29-four-kings"
    unlocks: "Your main weapon and your lasting ring"
    steps: [abyss-knight-reaver-up, abyss-knight-lasting-rings]
  - id: abyss-knight-weight
    kind: item
    target: "[Weight of the Void](db:spells/spell-5990) and [Poverty](db:spells/spell-3710)"
    by: "34-township"
    unlocks: "Your dark sorceries"
    steps: [abyss-knight-dark-spells]
  - id: abyss-knight-forty
    kind: other
    target: "Dexterity 40 and Intelligence 40"
    by: "49-gwyn"
    unlocks: "The sword at its best, and King's Wrath in the second run"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "Claymore (16 Strength, or 11 in both hands, and 10 Dexterity) with Magic Weapon", via: "step:04-parish-black-knight", fallback: "A Broadsword from Andre for 1,000 souls (10 Strength, 10 Dexterity)" }
      - { stage: mid, item: "New Londo Reaver (14 Strength, 20 Dexterity, 10 Intelligence)", via: "step:29-four-kings-visit", fallback: "Claymore with Great Magic Weapon. Without the Reaver this stays your sword until the next run" }
      - { stage: late, item: "New Londo Reaver +5", via: "step:abyss-knight-reaver-up", fallback: "The Reaver at any level" }
  - slot: Second weapon
    tiers:
      - { stage: early, item: "[Drake Sword](db:rare-weapons/rare-211000) (10 Strength, 16 Dexterity), until the Claymore is at +5", via: "step:04-parish-drake", fallback: "Mail Breaker and Soul Arrow" }
      - { stage: mid, item: "Claymore +10, for bosses that resist magic", via: "step:20-anor-londo-2-smith", fallback: "Claymore at any level, with a resin" }
      - { stage: late, item: "Claymore +15", via: "step:46-smithing-1-strongest", fallback: "Claymore +10" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Small Leather Shield and Sorcerer's Catalyst", via: "You find both in the Asylum as a Sorcerer", fallback: "The Heater Shield from the Burg merchant, 1,000 souls" }
      - { stage: mid, item: "Oolacile Ivory Catalyst (12 Intelligence), beside the Grass Crest Shield", via: "step:26-sif-sif", fallback: "Sorcerer's Catalyst" }
      - { stage: late, item: "Sorcerer's Catalyst again, from 30 Intelligence. It grows with your Intelligence, the ivory one doesn't", via: "Take it out of your bag", fallback: "Ivory Catalyst" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Hard Leather or Black Leather set", via: "step:07-lower-burg-knight-1", fallback: "What you wear, as long as you roll fast" }
      - { stage: mid, item: "Elite Knight set, or only its body and legs, under half of your carry limit", via: "step:18-sens-2-merchant", fallback: "The same set lies free in the valley of the [Catacombs](step:30-catacombs-valley)" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Red-Blossom Ring](db:rings/ring-151) and [Cloranthy Ring](db:rings/ring-104)", via: "The first is your starting gift, the second lies by the [Darkroot bonfire](step:06-darkroot-bonfire)", fallback: "Any ring you find" }
      - { stage: mid, item: "[Onyx Abyss Ring](db:rings/ring-159) and [Ring of Favor and Protection](db:rings/ring-143)", via: "step:abyss-knight-lasting-rings", fallback: "Onyx Abyss Ring and Cloranthy Ring" }
      - { stage: late, item: "For the Kings only, the [Covenant of Artorias](db:rings/ring-138) takes the Onyx ring's place", via: "step:61-r2-kings-way", fallback: "Cloranthy Ring in the second slot" }
---

::::play{#abyss-knight-play}
- **The idea:** you fight with one good sword in both hands and use a few sorceries. In the middle of the first run a questline gives you the **New Londo Reaver**, which grows with both Dexterity and Intelligence. Start as a **Sorcerer** and take the **Red-Blossom Ring** as your gift.
- **Hotbar:** sword in the right hand, catalyst and shield in the left. Estus first in the items.
- **Positioning and defence:** stay under half of your carry limit, so that you roll fast. Roll big attacks. Raise the shield for small ones.
- **Watch out for:** the Reaver needs its questline in the right order. Follow the route's steps in New Londo exactly, and never kill the Kings before the sword is in your bag.
::::

::::play{#abyss-knight-play-early stage=early}
- **Hotbar:** Mail Breaker and [Soul Arrow](db:spells/spell-3000) first. Then the Claymore, held in both hands, with [Heavy Soul Arrow](db:spells/spell-3020) and [Magic Weapon](db:spells/spell-3100).
- **In a fight:** one or two arrows while the enemy walks up. Then two swings, and step away.
- **Bosses:** cast [Magic Weapon](db:spells/spell-3100) just inside the fog, put the catalyst away and hold the sword with **Y**. Where a boss resists magic, use a resin or nothing.
- **Watch out for:** Magic Weapon doesn't work on the Drake Sword. Put your shards into the Claymore, because it takes every buff and serves you to the end.
::::

::::play{#abyss-knight-play-mid stage=mid}
- **Hotbar:** New Londo Reaver, and the Claymore in the second right-hand slot when your weight allows it. Heavy or Great Soul Arrow, and [Homing Soulmass](db:spells/spell-3040) from 18 Intelligence. The Dark Estus Flask next to the normal one.
- **In a fight:** the Reaver in both hands. Every hit now gives health back through the stronger Onyx ring.
- **Bosses:** the Reaver does about three fifths physical damage and two fifths magic. :spoiler[Artorias, Manus, Kalameet, Seath, the Sanctuary Guardian and Gwyndolin] resist the magic part. Take the Claymore for them. [The boss list](db:bosses) shows the rest.
- **Watch out for:** the Reaver takes **no** resin and no Magic Weapon. The Dark Estus Flask costs 1 from your Humanity number for each sip, so use it after the normal flask is empty. How much a sip heals isn't known yet.
::::

::::play{#abyss-knight-play-late stage=late}
- **Hotbar:** Reaver, [Weight of the Void](db:spells/spell-5990) (30 Intelligence), [Poverty](db:spells/spell-3710) (20) and one arrow or soulmass. From the second run, [King's Wrath](db:spells/spell-6120) (38).
- **In a fight:** the sword for nearly everything. Poverty costs 1,000 souls a cast, so keep it for enemies you don't want near you.
- **Bosses:** Weight of the Void throws five **physical** blasts, so it also suits bosses that resist magic. Cast it after a big attack, when you have time. Each cast takes about 8% of your health.
- **Watch out for:** you have only 3 casts of Weight of the Void between rests. King's Wrath is a slow wave: send it first, then walk in behind it.
::::

::::bracket{#abyss-knight-b-01-20 stage=early levels="1–20" after=06-darkroot}
- **Attributes:** Strength **11**, for the Claymore in both hands. Dexterity 16, for the Drake Sword. Then Vitality 14, Endurance 14, Intelligence 16.
- **Gear check:** a sword that is better than your Mail Breaker, and a fast roll.
::::

::::bracket{#abyss-knight-b-21-45 stage=early levels="21–45" after=18-sens-2}
- **Attributes:** Vitality 22 and Endurance 20 first. Then Strength **14** and Dexterity **20**, before you visit the Kings. Intelligence 20.
- **Gear check:** the Claymore at +5 or better, and Magic Weapon set.
::::

::::bracket{#abyss-knight-b-46-70 stage=mid levels="46–70" after=32-oolacile}
- **Attributes:** Dexterity 25 and Intelligence 25. Then Intelligence **30** before the southern town, Vitality 28, Endurance 24.
- **Gear check:** the Reaver at +2 or +3. The two lasting rings are on.
::::

::::bracket{#abyss-knight-b-71-95 stage=late levels="71–95" after=45-kiln-farm}
- **Attributes:** Intelligence 38 and Dexterity 36. Vitality 34.
- **Gear check:** Weight of the Void set, the Reaver at +4 or +5, the Claymore at +10 or better.
::::

::::bracket{#abyss-knight-b-96-120 stage=late levels="96 and up" after=61-r2-kings}
- **Attributes:** Dexterity **40** and Intelligence **40**. Then Vitality 42 and Endurance 35. After 120, Vitality to 50.
- **Gear check:** the Reaver at +5. King's Wrath in the second run.
::::

::::loot{#abyss-knight-loot-1 from=00-setup to=07-lower-burg}
- **Look for:** Titanite Shards. All nine of the first ones go into the Claymore.
- **Equip if found:** Broadsword (Andre), [Drake Sword](db:rare-weapons/rare-211000), Claymore, [Cloranthy Ring](db:rings/ring-104), [Grass Crest Shield](step:06-darkroot-tower) (10 Strength).
- **Swap when:** the Claymore is at +5 and you have Magic Weapon. The Drake Sword starts high but takes no buff, and it needs Dragon Scales to grow.
::::

::::loot{#abyss-knight-loot-2 from=08-depths to=18-sens-2}
- **Look for:** Large Titanite Shards. In Sen's Fortress, start saving **Demon Titanite**: the four demons in the [tar pit](step:17-sens-1-below) give one each.
- **Equip if found:** [Great Magic Weapon](step:17-sens-1-hush) (Sen's Fortress), and the Elite Knight body and legs if you can spare 20,000 souls.
- **Swap when:** you have Great Magic Weapon. It replaces Magic Weapon in the same slot.
::::

::::loot{#abyss-knight-loot-3 from=19-anor-londo to=28-dark-sun}
- **Look for:** Demon Titanite, 3 of it in the [chest by the first bonfire](step:19-anor-londo-arrive).
- **Equip if found:** Oolacile Ivory Catalyst (the shallow pond in Darkroot), [Covenant of Artorias](step:26-sif-sif) (after the great wolf), [Onyx Abyss Ring](step:27-new-londo-ring) (New Londo). Wear these two rings together **only** for the visits to the Kings.
- **Swap when:** the visit is over. Until the ring is made stronger, it drains you, and every hit you land costs you 2 health. Leave the [Ring of Favor and Protection](db:rings/ring-143) in your bag for now, because taking it off breaks it.
::::

::::loot{#abyss-knight-loot-4 from=29-four-kings to=36-kalameet}
- **Look for:** 30 Intelligence, and the two spell chests in the southern town.
- **Equip if found:** New Londo Reaver, [Weight of the Void](step:34-township-weight), [Poverty](step:34-township-poverty).
- **Swap when:** a boss resists magic. Then the Claymore goes back into your hands, with Weight of the Void beside it.
::::

::::loot{#abyss-knight-loot-5 from=37-dream-manus to=50-dream-gwyn}
- **Look for:** the last Demon Titanite, two more of it in Lost Izalith.
- **Equip if found:** nothing new. Logan's Catalyst only beats the Sorcerer's Catalyst above 40 Intelligence, and you stop there.
- **Swap when:** the Claymore can go to +15. Let it be the weapon for that achievement.
::::

::::loot{#abyss-knight-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** the spell the Kings leave behind.
- **Equip if found:** [King's Wrath](step:61-r2-kings-boss) (38 Intelligence), and the first +1 and +2 rings you like, but never in place of the Ring of Favor and Protection.
- **Swap when:** you go down to the Kings: Covenant of Artorias on, Onyx Abyss Ring off. Look at the ring's effect again at the start of this run. If it drains you, wear the [Cloranthy Ring](db:rings/ring-104) instead.
::::

::::note{#abyss-knight-note-01-asylum-class for=01-asylum-class}
Pick the **Sorcerer** and the **Red-Blossom Ring**.
::::

::::note{#abyss-knight-note-01-asylum-demon for=01-asylum-demon}
Use [Soul Arrow](db:spells/spell-3000) from a distance. It has no resistance to magic.

:::plan
Cast one arrow after each slam, then move. When the casts are gone, get behind it with the Mail Breaker.
:::
::::

::::note{#abyss-knight-note-02-firelink-level for=02-firelink-level}
First Strength **11** and Dexterity **16**, for your first two real swords. Then Vitality.
::::

::::note{#abyss-knight-note-03-upper-burg-taurus for=03-upper-burg-taurus}
One **Gold Pine Resin** on the Mail Breaker is enough. Keep the others for the Claymore.

:::plan
Use the plain Mail Breaker on the knight. Once he fights on your side, finish the demon with arrows, but only while he isn't in the line of fire.
:::
::::

::::note{#abyss-knight-note-04-parish-black-knight for=04-parish-black-knight}
The **Claymore** behind him is your sword until late in the first run. You can hold it in both hands with 11 Strength.

:::plan
Shoot [Soul Arrow](db:spells/spell-3000) from the far end of the corridor until he charges.
:::
::::

::::note{#abyss-knight-note-04-parish-andre for=04-parish-andre}
Put every **Titanite Shard** into the **Claymore**, none into the Mail Breaker.
::::

::::note{#abyss-knight-note-05-first-bell-gargoyles for=05-first-bell-gargoyles}
Use the [Drake Sword](db:rare-weapons/rare-211000) in both hands. If your Claymore is at +3 or more, take it with one of the two **Charcoal Pine Resins** from the Burg. Fire hurts these most.
::::

::::note{#abyss-knight-note-06-darkroot-butterfly for=06-darkroot-butterfly}
Leave your arrows alone: it resists magic. Use the Claymore with your second **Charcoal Pine Resin**, or the [Drake Sword](db:rare-weapons/rare-211000).
::::

::::note{#abyss-knight-note-06-darkroot-tower for=06-darkroot-tower}
Wear the **Grass Crest Shield** from now on. It needs 10 Strength.
::::

::::note{#abyss-knight-note-06-darkroot-andre for=06-darkroot-andre}
**Claymore to +5**. It takes nine shards in all.
::::

::::note{#abyss-knight-note-07-lower-burg-capra for=07-lower-burg-capra}
Claymore in both hands with one **Gold Pine Resin**. You don't own a magic buff yet.

:::plan
While it is still out in the street, start with a few soul arrows.
:::
::::

::::note{#abyss-knight-note-07-lower-burg-stock for=07-lower-burg-stock}
Buy only [Magic Weapon](db:spells/spell-3100) and [Heavy Soul Arrow](db:spells/spell-3020) now. [Homing Soulmass](db:spells/spell-3040) can wait until you have 18 Intelligence.
::::

::::note{#abyss-knight-note-08-depths-embers for=08-depths-embers}
All Large Titanite Shards go into the **Claymore**. At the aqueduct merchant, also buy about 5 **Charcoal Pine Resins**, 500 each. They are for bosses that fear fire but resist magic.
::::

::::note{#abyss-knight-note-12-quelaag-boss for=12-quelaag-boss}
**Gold Pine Resin** on the Claymore, not Magic Weapon. Bring two if you have them.

:::plan
Save the second resin for the moment her sister appears. The sister has no defence against lightning.
:::
::::

::::note{#abyss-knight-note-13-ceaseless-boss for=13-ceaseless-boss}
Magic is what hurts it most. Put [Magic Weapon](db:spells/spell-3100) on the Claymore and bring [Heavy Soul Arrow](db:spells/spell-3020).

:::plan
Send arrows between the slams. Use the sword on the arm that lies on the ledge.
:::
::::

::::note{#abyss-knight-note-14-gaping-dragon-boss for=14-gaping-dragon-boss}
**Gold Pine Resin** on the Claymore. Your sorceries do about a third less here.
::::

::::note{#abyss-knight-note-14-gaping-dragon-havel for=14-gaping-dragon-havel}
[Magic Weapon](db:spells/spell-3100) on the Claymore. Magic goes through heavy armour better than steel.
::::

::::note{#abyss-knight-note-15-valley-undead-dragon for=15-valley-undead-dragon}
Your arrows reach it from across the gap. Finish it with those and rest in between if you run out.
::::

::::note{#abyss-knight-note-16-asylum-return-stray for=16-asylum-return-stray}
**Gold Pine Resin** on the Claymore, in both hands.
::::

::::note{#abyss-knight-note-17-sens-1-below for=17-sens-1-below}
Worth it for you. Each demon drops a **Demon Titanite**, and your later sword needs ten. Save every one from now on.
::::

::::note{#abyss-knight-note-17-sens-1-hush for=17-sens-1-hush}
Set [Great Magic Weapon](db:spells/spell-3110) in the place of Magic Weapon. It needs 15 Intelligence.
::::

::::note{#abyss-knight-note-18-sens-2-golem for=18-sens-2-golem}
[Great Magic Weapon](db:spells/spell-3110) on the Claymore. Magic and lightning both work.
::::

::::note{#abyss-knight-note-19-anor-londo-arrive for=19-anor-londo-arrive}
Take the three **Demon Titanite** from the chest and keep them for your later sword.
::::

::::note{#abyss-knight-note-22-cathedral-pair for=22-cathedral-pair}
[Great Magic Weapon](db:spells/spell-3110) on the Claymore. Both of them take full magic damage, so you can leave resins out.

:::plan
Cast behind a pillar, once at the start and again when the big one is alone.
:::
::::

::::note{#abyss-knight-note-24-painted-world-2-priscilla for=24-painted-world-2-priscilla}
**Charcoal Pine Resin** on the Claymore. Fire hurts her most.
::::

::::note{#abyss-knight-note-24-painted-world-2-dream for=24-painted-world-2-dream}
**Charcoal Pine Resin** on the Claymore again.
::::

::::note{#abyss-knight-note-25-darkmoon-lautrec for=25-darkmoon-lautrec}
His ring is one of your two lasting ones. Leave it in the bag until the Kings are dead.
::::

::::note{#abyss-knight-note-26-sif-sif for=26-sif-sif}
**Charcoal Pine Resin** on the Claymore. Leave your sorceries out once Oscar is there. The **Oolacile Ivory Catalyst** from the pond is better than yours until about 30 Intelligence.
::::

::::note{#abyss-knight-note-27-new-londo-flask for=27-new-londo-flask}
This is for you. Put it next to the normal flask. Each sip takes 1 from your Humanity number, so drink it second.
::::

::::note{#abyss-knight-note-27-new-londo-ring for=27-new-londo-ring}
Never wear this ring outside the visits for now. It drains you, and every hit you land costs 2 health. Later it becomes one of your best.
::::

::::note{#abyss-knight-note-27-new-londo-visit for=27-new-londo-visit}
This visit starts the way to your main sword. Use the time until the second one to reach **14** Strength and **20** Dexterity.
::::

::::note{#abyss-knight-note-28-dark-sun-trio for=28-dark-sun-trio}
[Great Magic Weapon](db:spells/spell-3110) on the Claymore.

:::plan
Don't throw arrows into the crowd. Two of the three can't be hurt at any moment, and you only waste casts.
:::
::::

::::note{#abyss-knight-note-28-dark-sun-gwyndolin for=28-dark-sun-gwyndolin}
He resists magic and lightning. **Charcoal Pine Resin** on the Claymore, no arrows.
::::

::::note{#abyss-knight-note-28-dark-sun-prince for=28-dark-sun-prince}
Same as the fight before: **Charcoal Pine Resin** on the Claymore.
::::

::::note{#abyss-knight-note-29-four-kings-prep for=29-four-kings-prep}
Fight with the **Claymore**: the Reaver is still at +0. Wear the [Cloranthy Ring](db:rings/ring-104) in the second slot. The [Ring of Favor and Protection](db:rings/ring-143) waits until you are out of here.
::::

::::note{#abyss-knight-note-29-four-kings-boss for=29-four-kings-boss}
Claymore with **Gold Pine Resin**. When it runs out, cast [Great Magic Weapon](db:spells/spell-3110).

:::plan
Use single swings and no homing orbs, so that you don't wake the others.
:::
::::

::::note{#abyss-knight-note-30-catacombs-titanite-demon for=30-catacombs-titanite-demon}
Don't skip it. Its **Demon Titanite** goes into the Reaver.
::::

::::note{#abyss-knight-note-30-catacombs-valley for=30-catacombs-valley}
This is the free **Elite Knight** set. Wear it if you didn't buy yours, under half of your carry limit.
::::

::::note{#abyss-knight-note-30-catacombs-pinwheel for=30-catacombs-pinwheel}
The **New Londo Reaver** works well here, on the boss and on the wheels.
::::

::::note{#abyss-knight-note-32-oolacile-golem for=32-oolacile-golem}
Magic hardly touches it. Use the **Claymore** with a Gold Pine Resin, not the Reaver.
::::

::::note{#abyss-knight-note-32-oolacile-guardian for=32-oolacile-guardian}
Take the plain **Claymore**. Magic does little, so the Reaver loses two fifths of its damage.
::::

::::note{#abyss-knight-note-32-oolacile-elizabeth for=32-oolacile-elizabeth}
She also sells six **Gold Pine Resins**, 1,000 each. Buy them for the Claymore.
::::

::::note{#abyss-knight-note-33-artorias-boss for=33-artorias-boss}
**Claymore**, plain. He resists magic and also slashing blades such as the Reaver.
::::

::::note{#abyss-knight-note-35-manus-ring for=35-manus-ring}
You don't need this ring. Your stronger [Onyx Abyss Ring](db:rings/ring-159) protects you as well. If you swap rings anyway, never take off the [Ring of Favor and Protection](db:rings/ring-143): it breaks.
::::

::::note{#abyss-knight-note-35-manus-boss for=35-manus-boss}
Plain **Claymore** and [Weight of the Void](db:spells/spell-5990). Its blasts are physical, so his resistance to magic doesn't matter.

:::plan
Cast it after a long chain. You have 3 casts, and each costs about 8% of your health.
:::
::::

::::note{#abyss-knight-note-36-kalameet-boss for=36-kalameet-boss}
Plain **Claymore** and [Weight of the Void](db:spells/spell-5990). The Reaver loses its magic part here.

:::plan
Cast it when he has just landed or bitten, never while you are marked.
:::
::::

::::note{#abyss-knight-note-37-dream-manus-fight for=37-dream-manus-fight}
Plain **Claymore** for both. Keep the 3 casts of [Weight of the Void](db:spells/spell-5990) for the one with more health at the end.
::::

::::note{#abyss-knight-note-40-seath-boss for=40-seath-boss}
He resists magic. **Claymore** with Gold or Charcoal Pine Resin. [Weight of the Void](db:spells/spell-5990) works too, once the crystal is broken.
::::

::::note{#abyss-knight-note-41-nito-logan-shop for=41-nito-logan-shop}
[Crystal Magic Weapon](db:spells/spell-3120) (25 Intelligence) is the strongest buff for your Claymore. The Reaver can't take it.
::::

::::note{#abyss-knight-note-41-nito-boss for=41-nito-boss}
**Charcoal Pine Resin** on the Claymore for him.
::::

::::note{#abyss-knight-note-42-demon-ruins-humanity for=42-demon-ruins-humanity}
Take off the [Onyx Abyss Ring](db:rings/ring-159) before you use Humanity items. With it on, each one costs half of your health. Put it back on afterwards.
::::

::::note{#abyss-knight-note-42-demon-ruins-firesage for=42-demon-ruins-firesage}
**New Londo Reaver**. It slashes, and that is this demon's weak side.
::::

::::note{#abyss-knight-note-42-demon-ruins-centipede for=42-demon-ruins-centipede}
**New Londo Reaver**: magic hurts it most. For the lava ring, take off the [Onyx Abyss Ring](db:rings/ring-159), never the [Ring of Favor and Protection](db:rings/ring-143).
::::

::::note{#abyss-knight-note-43-izalith-bed for=43-izalith-bed}
**New Londo Reaver**. Magic hurts it most, and every hit heals you.
::::

::::note{#abyss-knight-note-44-ash-lake-2-havel for=44-ash-lake-2-havel}
**New Londo Reaver**. Its magic part goes through his armour better than steel.
::::

::::note{#abyss-knight-note-45-kiln-farm-knights for=45-kiln-farm-knights}
Put the Gold Serpent Ring in the place of the [Onyx Abyss Ring](db:rings/ring-159). Take the Onyx ring off **before** you use Humanity, or each one costs half of your health.
::::

::::note{#abyss-knight-note-46-smithing-1-clubs for=46-smithing-1-clubs}
Pass the female merchant in the aqueduct on the way. Buy about 5 **Charcoal Pine Resins** for the last fights of this run.
::::

::::note{#abyss-knight-note-49-gwyn-prepare for=49-gwyn-prepare}
**New Londo Reaver** in the first slot, **Claymore** in the second. Carry a Gold Pine Resin for the second fight.
::::

::::note{#abyss-knight-note-49-gwyn-boss for=49-gwyn-boss}
**New Londo Reaver**. He has no resistance to magic, and your hits give health back.
::::

::::note{#abyss-knight-note-49-gwyn-oscar for=49-gwyn-oscar}
Switch to the **Claymore** with Gold Pine Resin. He resists magic, and lightning hurts him most.
::::

::::note{#abyss-knight-note-50-dream-gwyn-boss for=50-dream-gwyn-boss}
**New Londo Reaver** in all four stages. Every hit heals a little, which saves flasks.
::::

::::note{#abyss-knight-note-50-dream-gwyn-trinket for=50-dream-gwyn-trinket}
Before you use it, buy about 10 **Charcoal Pine Resins** from the female merchant. You can't reach her at the start of the next run.
::::

::::note{#abyss-knight-note-51-r2-bell-asylum-demon for=51-r2-bell-asylum-demon}
**New Londo Reaver**. First read the [Onyx Abyss Ring](db:rings/ring-159). If its effect is weak again, wear the [Cloranthy Ring](db:rings/ring-104) instead.
::::

::::note{#abyss-knight-note-51-r2-bell-stray for=51-r2-bell-stray}
**New Londo Reaver**. It slashes, which is what this one can't take.
::::

::::note{#abyss-knight-note-52-r2-darkroot-butterfly for=52-r2-darkroot-butterfly}
It resists magic. **Claymore** with Charcoal Pine Resin.
::::

::::note{#abyss-knight-note-53-r2-depths-quelaag for=53-r2-depths-quelaag}
**Claymore** with Gold Pine Resin. Save one for the sister.
::::

::::note{#abyss-knight-note-54-r2-fire-ceaseless for=54-r2-fire-ceaseless}
**New Londo Reaver**. Magic hurts him most.
::::

::::note{#abyss-knight-note-55-r2-sens-golem for=55-r2-sens-golem}
Not the Reaver: his armour shrugs off slashes. **Claymore** with [Great Magic Weapon](db:spells/spell-3110) or a Gold Pine Resin.
::::

::::note{#abyss-knight-note-56-r2-anor-londo-pair for=56-r2-anor-londo-pair}
**New Londo Reaver** for both. Magic is right for the one who grows at the end.
::::

::::note{#abyss-knight-note-58-r2-oolacile-1-golem for=58-r2-oolacile-1-golem}
**Claymore**, plain or with Gold Pine Resin. Magic does nothing.
::::

::::note{#abyss-knight-note-58-r2-oolacile-1-guardians for=58-r2-oolacile-1-guardians}
Plain **Claymore**. [Weight of the Void](db:spells/spell-5990) is good against the first one.
::::

::::note{#abyss-knight-note-58-r2-oolacile-1-artorias for=58-r2-oolacile-1-artorias}
Plain **Claymore** and [Weight of the Void](db:spells/spell-5990), not the Reaver.

:::plan
The blasts are a good way to stop him while he gathers light.
:::
::::

::::note{#abyss-knight-note-59-r2-oolacile-2-kalameet for=59-r2-oolacile-2-kalameet}
Plain **Claymore** and [Weight of the Void](db:spells/spell-5990).
::::

::::note{#abyss-knight-note-59-r2-oolacile-2-manus for=59-r2-oolacile-2-manus}
Plain **Claymore** and [Weight of the Void](db:spells/spell-5990).
::::

::::note{#abyss-knight-note-60-r2-tomb-pinwheel for=60-r2-tomb-pinwheel}
**New Londo Reaver**, in both hands.
::::

::::note{#abyss-knight-note-61-r2-kings-gwyndolin for=61-r2-kings-gwyndolin}
**Claymore** with Charcoal Pine Resin. Put the Darkmoon Seance Ring where the [Onyx Abyss Ring](db:rings/ring-159) is, not in the place of the [Ring of Favor and Protection](db:rings/ring-143).
::::

::::note{#abyss-knight-note-61-r2-kings-boss for=61-r2-kings-boss}
**New Londo Reaver**. You win [King's Wrath](db:spells/spell-6120) here. It needs 38 Intelligence and is worth a slot.
::::

::::note{#abyss-knight-note-62-r2-seath-boss for=62-r2-seath-boss}
**Claymore** with Gold or Charcoal Pine Resin.
::::

::::note{#abyss-knight-note-63-r2-izalith-firesage for=63-r2-izalith-firesage}
**New Londo Reaver**: this demon is weak to slashes.
::::

::::note{#abyss-knight-note-63-r2-izalith-sisters for=63-r2-izalith-sisters}
**New Londo Reaver**. They are weak to slashes too.

:::plan
Send [King's Wrath](db:spells/spell-6120) at the first one as she walks up, then follow behind it.
:::
::::

::::note{#abyss-knight-note-63-r2-izalith-bed for=63-r2-izalith-bed}
**New Londo Reaver**.
::::

::::note{#abyss-knight-note-65-r2-end-gwyn for=65-r2-end-gwyn}
**New Londo Reaver** first. Then the **Claymore** with Gold Pine Resin for the second fight.
::::

::::note{#abyss-knight-note-65-r2-end-trinket for=65-r2-end-trinket}
Buy **Charcoal Pine Resins** and keep a few Gold ones for the Claymore.
::::

::::note{#abyss-knight-note-66-r3-bell-stray for=66-r3-bell-stray}
**New Londo Reaver**. It slashes.
::::

::::note{#abyss-knight-note-68-r3-sens-golem for=68-r3-sens-golem}
**Claymore** with [Great Magic Weapon](db:spells/spell-3110) or Gold Pine Resin, not the Reaver.
::::

::::note{#abyss-knight-note-69-r3-dark-city-gwyndolin for=69-r3-dark-city-gwyndolin}
**Claymore** with Charcoal Pine Resin. The Seance Ring goes where the [Onyx Abyss Ring](db:rings/ring-159) is.
::::

::::note{#abyss-knight-note-69-r3-dark-city-smough for=69-r3-dark-city-smough}
**New Londo Reaver** and [King's Wrath](db:spells/spell-6120). Magic works here.
::::

::::note{#abyss-knight-note-71-r3-oolacile-guardian for=71-r3-oolacile-guardian}
Plain **Claymore** and [Weight of the Void](db:spells/spell-5990).
::::

::::note{#abyss-knight-note-71-r3-oolacile-artorias for=71-r3-oolacile-artorias}
Plain **Claymore** and [Weight of the Void](db:spells/spell-5990). Leave the Reaver in the bag.
::::

::::note{#abyss-knight-note-72-r3-archives-quelaag for=72-r3-archives-quelaag}
**Claymore** with Gold Pine Resin.
::::

::::note{#abyss-knight-note-73-r3-lords-1-seath for=73-r3-lords-1-seath}
**Claymore** with Gold or Charcoal Pine Resin.
::::

::::note{#abyss-knight-note-73-r3-lords-1-abyss for=73-r3-lords-1-abyss}
Take the **Abyss Greatsword** in the left hand. Then you can keep the [Ring of Favor and Protection](db:rings/ring-143) on and have a free slot for the [Cloranthy Ring](db:rings/ring-104).
::::

::::note{#abyss-knight-note-73-r3-lords-1-kings for=73-r3-lords-1-kings}
**New Londo Reaver** in the right hand.
::::

::::note{#abyss-knight-note-75-r3-lords-3-ceaseless for=75-r3-lords-3-ceaseless}
**New Londo Reaver**.
::::

::::note{#abyss-knight-note-75-r3-lords-3-firesage for=75-r3-lords-3-firesage}
**New Londo Reaver**.
::::

::::note{#abyss-knight-note-75-r3-lords-3-twins for=75-r3-lords-3-twins}
**New Londo Reaver**.
::::

::::note{#abyss-knight-note-76-r3-gwyn-gwyn for=76-r3-gwyn-gwyn}
**New Londo Reaver**.
::::

::::note{#abyss-knight-note-76-r3-gwyn-oscar for=76-r3-gwyn-oscar}
**Claymore** with Gold Pine Resin.
::::

:::step{#abyss-knight-magic kind=prep priority=recommended est=4m after=07-lower-burg-stock before=08-depths grants="Magic damage on your sword for every boss fight" ifSkipped="Your sword does its plain damage. Resins fill the gap"}
### Buy Magic Weapon and a better arrow
1. **Griggs** is at Firelink now. Buy [Magic Weapon](db:spells/spell-3100) for 3,000 souls.
2. Buy [Heavy Soul Arrow](db:spells/spell-3020) for 2,000.
3. At a bonfire, set both, and Soul Arrow, under **Attune Magic**. You have 3 slots.
4. Leave the dearer spells for later. Your levels and your sword come first.

Done when: **Magic Weapon** is set.
:::

:::step{#abyss-knight-lasting-rings kind=prep priority=recommended est=2m after=29-four-kings-leave before=30-catacombs grants="More health, slow healing, and health back for every hit" ifSkipped="You keep the rings you had"}
### Put on your two lasting rings
You are out of the dark now, so the Covenant of Artorias can come off.

1. Put on the [Onyx Abyss Ring](db:rings/ring-159). The Kings have changed it: a tenth more health, a little healing every 5 seconds, and 2 health back for each hit.
2. Put on the [Ring of Favor and Protection](db:rings/ring-143). From now on it **stays on**: it breaks for good when you take it off.
3. Need another ring for a while, for a farm or for lava? Swap the **Onyx** ring.
4. Take the Onyx ring off before you use a **Humanity** item. With it on, that costs you half of your health.

The Onyx ring also protects you in the Chasm later, so you don't need Artorias's ring there.

Done when: both rings are on.
:::

:::step{#abyss-knight-reaver-up kind=prep priority=recommended est=8m after=abyss-knight-lasting-rings before=30-catacombs grants="A much stronger main weapon" ifSkipped="Use the Claymore, and raise the Reaver later"}
### Raise the New Londo Reaver
1. Ride the church lift up from Firelink and go down to **Andre**.
2. Count your **Demon Titanite**. The Reaver takes 1, 1, 2, 2 and then 4: **10** for +5.
3. Give it all you have. With 6 stones it reaches **+4**.
4. Short? The [tar pit in Sen's Fortress](step:17-sens-1-below) has four, the [first building of Anor Londo](step:19-anor-londo-arrive) three, and the [demon in the Catacombs](step:30-catacombs-titanite-demon) one. Lost Izalith has two more.

On paper, before the enemy's defence, the Reaver +5 does about **460** with 25 Dexterity and 25 Intelligence, and about **520** with 40 of each. A Claymore +15 does about 490 with 40 Strength and 40 Dexterity.

Done when: every **Demon Titanite** you had is in the Reaver.
:::

:::step{#abyss-knight-dark-spells kind=prep priority=recommended est=3m after=34-township-weight before=35-manus grants="A strong spell that magic resistance doesn't stop" ifSkipped="You go on with the arrows"}
### Set the spells of the Abyss
1. Go back to the town bonfire and rest.
2. Set [Weight of the Void](db:spells/spell-5990). It needs **30** Intelligence. Not there yet? Spend your next levels on it.
3. Set [Poverty](db:spells/spell-3710), which needs 20. Every cast takes **1,000 souls** from you.
4. Fill the third slot with Homing Soulmass or Great Soul Arrow.

Done when: both dark spells are set, or you know how many levels are missing.
:::
