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
      - { stage: mid, item: "Oolacile Ivory Catalyst (12 Intelligence) and Grass Crest Shield (10 Strength)", via: "step:26-sif-sif", fallback: "Sorcerer's Catalyst" }
      - { stage: late, item: "Sorcerer's Catalyst again, from 30 Intelligence. It grows with your Intelligence, the ivory one doesn't", via: "Take it out of your bag", fallback: "Ivory Catalyst" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Hard Leather or Black Leather set", via: "step:07-lower-burg-knight-1", fallback: "What you wear, as long as you roll fast" }
      - { stage: mid, item: "Elite Knight set, or only its body and legs, under half of your carry limit", via: "step:18-sens-2-merchant", fallback: "The same set lies free in the valley of the [Catacombs](step:30-catacombs-valley)" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Red-Blossom Ring](db:rings/ring-151) and [Cloranthy Ring](db:rings/ring-104)", via: "The first is your starting gift, the second lies by the [Darkroot bonfire](step:06-darkroot-bonfire)", fallback: "Any ring you find" }
      - { stage: mid, item: "[Onyx Abyss Ring](db:rings/ring-159) and [Ring of Favor and Protection](db:rings/ring-143)", via: "step:abyss-knight-lasting-rings", fallback: "Onyx Abyss Ring and Cloranthy Ring" }
      - { stage: late, item: "The same two. For the Kings, the [Covenant of Artorias](db:rings/ring-138) takes the Onyx ring's place", via: "step:61-r2-kings-way", fallback: "Cloranthy Ring in the second slot" }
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

::::bracket{#abyss-knight-b-01-20 stage=early levels="1–20"}
- **Attributes:** Strength **11**, for the Claymore in both hands. Dexterity 16, for the Drake Sword. Then Vitality 14, Endurance 14, Intelligence 16.
- **Gear check:** a sword that is better than your Mail Breaker, and a fast roll.
::::

::::bracket{#abyss-knight-b-21-45 stage=early levels="21–45"}
- **Attributes:** Vitality 22 and Endurance 20 first. Then Strength **14** and Dexterity **20**, before you visit the Kings. Intelligence 20.
- **Gear check:** the Claymore at +5 or better, and Magic Weapon set.
::::

::::bracket{#abyss-knight-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Dexterity 25 and Intelligence 25. Then Intelligence **30** before the southern town, Vitality 28, Endurance 24.
- **Gear check:** the Reaver at +2 or +3. The two lasting rings are on.
::::

::::bracket{#abyss-knight-b-71-95 stage=late levels="71–95"}
- **Attributes:** Intelligence 38 and Dexterity 36. Vitality 34.
- **Gear check:** Weight of the Void set, the Reaver at +4 or +5, the Claymore at +10 or better.
::::

::::bracket{#abyss-knight-b-96-120 stage=late levels="96 and up"}
- **Attributes:** Dexterity **40** and Intelligence **40**. Then Vitality 42 and Endurance 35. After 120, Vitality to 50.
- **Gear check:** the Reaver at +5. King's Wrath in the second run.
::::

::::loot{#abyss-knight-loot-1 from=00-setup to=07-lower-burg}
- **Look for:** Titanite Shards. All nine of the first ones go into the Claymore.
- **Equip if found:** Broadsword (Andre), [Drake Sword](db:rare-weapons/rare-211000), Claymore, [Cloranthy Ring](db:rings/ring-104), Grass Crest Shield (the tower in Darkroot).
- **Swap when:** the Claymore is at +5 and you have Magic Weapon. The Drake Sword starts high but takes no buff, and it needs Dragon Scales to grow.
::::

::::loot{#abyss-knight-loot-2 from=08-depths to=18-sens-2}
- **Look for:** Large Titanite Shards. In Sen's Fortress, start saving **Demon Titanite**: the four demons in the [tar pit](step:17-sens-1-below) give one each.
- **Equip if found:** [Great Magic Weapon](db:spells/spell-3110) (Sen's Fortress), and the Elite Knight body and legs if you can spare 20,000 souls.
- **Swap when:** you have Great Magic Weapon. It replaces Magic Weapon in the same slot.
::::

::::loot{#abyss-knight-loot-3 from=19-anor-londo to=28-dark-sun}
- **Look for:** Demon Titanite, 3 of it in the [chest by the first bonfire](step:19-anor-londo-arrive).
- **Equip if found:** Oolacile Ivory Catalyst (the shallow pond in Darkroot), [Covenant of Artorias](db:rings/ring-138) (after the great wolf), [Onyx Abyss Ring](db:rings/ring-159) (New Londo). Wear these two rings together **only** for the visits to the Kings.
- **Swap when:** the visit is over. Until the ring is made stronger, it drains you, and every hit you land costs you 2 health. Leave the [Ring of Favor and Protection](db:rings/ring-143) in your bag for now, because taking it off breaks it.
::::

::::loot{#abyss-knight-loot-4 from=29-four-kings to=36-kalameet}
- **Look for:** 30 Intelligence, and the two spell chests in the southern town.
- **Equip if found:** New Londo Reaver, [Weight of the Void](db:spells/spell-5990), [Poverty](db:spells/spell-3710).
- **Swap when:** a boss resists magic. Then the Claymore goes back into your hands, with Weight of the Void beside it.
::::

::::loot{#abyss-knight-loot-5 from=37-dream-manus to=50-dream-gwyn}
- **Look for:** the last Demon Titanite, two more of it in Lost Izalith.
- **Equip if found:** nothing new. Logan's Catalyst only beats the Sorcerer's Catalyst above 40 Intelligence, and you stop there.
- **Swap when:** the Claymore can go to +15. Let it be the weapon for that achievement.
::::

::::loot{#abyss-knight-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** [King's Wrath](db:spells/spell-6120) from the Kings.
- **Equip if found:** the first +1 and +2 rings you like, but never in place of the Ring of Favor and Protection.
- **Swap when:** you go down to the Kings: Covenant of Artorias on, Onyx Abyss Ring off. Look at the ring's effect again at the start of this run. If it drains you, wear the [Cloranthy Ring](db:rings/ring-104) instead.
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
