---
id: knight-of-astora
title: "Knight of Astora"
summary: "Sword, shield, fire and lightning. An answer to every enemy, and it joins the hardest covenant on the way."
sources:
  - { title: "Knight of Astora, Fextralife wiki", url: "https://darksouls.wiki.fextralife.com/Knight+of+Astora" }
stages:
  - { id: early, title: "Holy sword",       from: "level 1" }
  - { id: mid,   title: "Lightning",        from: "level 50" }
  - { id: late,  title: "Faith and flame",  from: "level 70" }
goals:
  - id: knight-of-astora-sword
    kind: item
    target: "Astora's Straight Sword"
    by: "03-undead-burg"
    unlocks: "A strong holy sword from the first hour"
  - id: knight-of-astora-faith
    kind: other
    target: "Faith 25"
    by: "12-sens-fortress"
    unlocks: "The Warriors of Sunlight and [Lightning Spear](db:spells/spell-5500)"
  - id: knight-of-astora-flame
    kind: other
    target: "Pyromancy Flame +10"
    by: "28-lost-izalith"
    unlocks: "The strongest fire spells"
gear:
  - slot: Right hand
    tiers:
      - { stage: early, item: "Astora's Straight Sword (10 Strength, 10 Dexterity, 14 Faith)", via: "step:knight-of-astora-valley", fallback: "Your starting Hand Axe, then the [Drake Sword](step:03-undead-burg-drake)" }
      - { stage: mid, item: "Lightning Claymore", via: "[The Claymore](step:knight-of-astora-claymore), turned by the Giant Blacksmith", fallback: "Any +10 weapon you like, made Lightning" }
      - { stage: late, item: "Lightning Claymore +5. Or a second Claymore made Divine, if that shows a higher number", via: "step:35-smithing-1-lightning", fallback: "Your best +15 weapon" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Heater Shield, then the [Grass Crest Shield](step:11-forest-hunt-basin) on your back", via: "step:03-undead-burg-merchant", fallback: "Any shield that blocks 100% physical" }
      - { stage: mid, item: "Silver Knight Shield or the Heater Shield, upgraded", via: "step:14-anor-londo-2-knights", fallback: "Keep your shield" }
  - slot: Spell tools
    tiers:
      - { stage: early, item: "Pyromancy Flame, and a Talisman from Firelink", via: "step:02-firelink-loot", fallback: "The flame alone" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Elite Knight set, as many pieces as keep you under half your carry weight", via: "step:05-darkroot-garden-clearing", fallback: "Your lightest set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Havel's Ring](db:rings/ring-100) and [Wolf Ring](db:rings/ring-146)", via: "step:06-lower-burg-havel", fallback: "[Blue Tearstone Ring](db:rings/ring-147)" }
      - { stage: mid, item: "[Ring of Favor and Protection](db:rings/ring-143), never taken off, and [Dark Wood Grain Ring](db:rings/ring-128)", via: "step:16-ornstein-smough-lautrec", fallback: "Keep Havel's Ring" }
---

::::play{#knight-of-astora-play}
- **The idea:** a sword-and-shield fighter who picks the right element for each enemy: fire, lightning or plain steel. Start as a **Pyromancer** with the **Master Key**.
- **Hotbar:** weapon and Pyromancy Flame in the right hand, shield and talisman in the left. Estus first in the items.
- **Positioning and defence:** shield up, roll the big hits. Stay under half your carry weight.
- **Watch out for:** the source build has very little health. This one raises Vitality much more. Keep it that way.
::::

::::play{#knight-of-astora-play-early stage=early}
- **Hotbar:** Fireball on the flame. Combustion joins it after the Depths.
- **In a fight:** throw one or two fireballs as the enemy walks up, then block and use the sword.
- **Bosses:** fire first, sword when the casts are gone. For the one immune to fire, use the Claymore and resin.
::::

::::play{#knight-of-astora-play-mid stage=mid}
- **Hotbar:** [Lightning Spear](db:spells/spell-5500), [Combustion](db:spells/spell-4100) and [Great Chaos Fireball](db:spells/spell-4500).
- **In a fight:** Lightning Spear at range, Combustion right after an enemy's swing, sword for the rest.
- **Bosses:** look up the weak element in [the boss list](db:bosses). Use fire against anything that resists lightning.
::::

::::play{#knight-of-astora-play-late stage=late}
- **Hotbar:** [Great Fireball](db:spells/spell-4020), [Great Combustion](db:spells/spell-4110), Lightning Spear and [Wrath of the Gods](db:spells/spell-5310), which needs 28 Faith.
- **In a fight:** Wrath of the Gods when you're surrounded. Great Combustion after a swing.
- **Bosses:** Great Combustion up close and Lightning Spear from afar. Against bosses that resist both, use a plain +15 weapon once you have one.
::::

::::bracket{#knight-of-astora-b-01-25 stage=early levels="1–25" after=05-darkroot-garden}
- **Attributes:** Faith 14 and Dexterity 10 first, for the sword. Dexterity 12 before the dragon's tail, for the bow. Then Vitality 16, Endurance 16, Strength 16. Leave Attunement at 12: that's 2 slots.
- **Gear check:** Astora's Straight Sword, a 100% shield, and a roll that isn't slow.
::::

::::bracket{#knight-of-astora-b-26-50 stage=early levels="26–50" after=12-sens-fortress}
- **Attributes:** Faith **25** before Sen's Fortress. Then Vitality 20, Endurance 25.
- **Gear check:** a Claymore at +5 or better, Pyromancy Flame +5, two rings on.
::::

::::bracket{#knight-of-astora-b-51-70 stage=mid levels="51–70" after=23-souvenirs-1}
- **Attributes:** Vitality 30, Attunement 14 for a third slot, Endurance 28.
- **Gear check:** the Claymore at +10 and turned to Lightning.
::::

::::bracket{#knight-of-astora-b-71-90 stage=late levels="71–90" after=33-kalameet}
- **Attributes:** Faith 30, Vitality 35, Attunement 16, Endurance 35.
- **Gear check:** flame +10, and about half your health left after any single hit.
::::

::::bracket{#knight-of-astora-b-91-120 stage=late levels="91 and up" after=47-gwyn-2}
- **Attributes:** Vitality 40, Endurance 40, Faith 40. Then Strength for heavier swords.
- **Gear check:** one weapon at the end of its path, flame +15 if you like fire.
::::

::::loot{#knight-of-astora-loot-1 from=00-setup to=03-undead-burg}
- **Look for:** Faith weapons, and souls for the first levels.
- **Equip if found:** Astora's Straight Sword, the Claymore on the drake's bridge, and the Heater Shield from the merchant.
- **Swap when:** the new weapon's number is higher and you meet its stats. The Drake Sword hits harder at first but never grows with you.
::::

::::loot{#knight-of-astora-loot-2 from=04-undead-parish to=08-asylum-return}
- **Look for:** armour you can roll in.
- **Equip if found:** Elite Knight set (Darkroot clearing), [Wolf Ring](db:rings/ring-146), [Havel's Ring](db:rings/ring-100).
- **Swap when:** a set gives more defence and you stay under half your carry weight.
::::

::::loot{#knight-of-astora-loot-3 from=09-blighttown to=14-anor-londo-2}
- **Look for:** Large Titanite Shards for the Claymore.
- **Equip if found:** Grass Crest Shield (basin), [Dark Wood Grain Ring](db:rings/ring-128) (Shiva's guard), Silver Knight Shield.
- **Swap when:** the Claymore at +5 beats Astora's sword. That's usually before Blighttown.
::::

::::loot{#knight-of-astora-loot-4 from=15-painted-world to=22-ash-lake}
- **Look for:** Titanite Chunks and miracles.
- **Equip if found:** [Ring of Favor and Protection](db:rings/ring-143) (Lautrec), [Cloranthy Ring](db:rings/ring-104) (Ash Lake), Paladin armour (Tomb of the Giants).
- **Swap when:** a shield blocks more lightning or fire for the next boss. Change it for that fight only.
::::

::::loot{#knight-of-astora-loot-5 from=23-souvenirs-1 to=38-gwyn-1}
- **Look for:** slabs and the last chunks.
- **Equip if found:** the [Darkmoon Blade](db:spells/spell-5910) and [Sunlight Blade](db:spells/spell-5900) miracles, which strengthen a plain weapon. Both need 30 Faith.
- **Swap when:** a plain +15 weapon with one of those miracles beats your Lightning one.
::::

::::loot{#knight-of-astora-loot-6 from=39-ng1-bells to=51-the-dark-soul}
- **Look for:** nothing new. Boss weapons go into your bag for the achievement.
- **Equip if found:** [Sunlight Spear](db:spells/spell-5520), if you reach 50 Faith.
- **Swap when:** you'd like a change. Your gear is strong enough for both later playthroughs.
::::

::::note{#knight-of-astora-note-taurus for=03-undead-burg-taurus}
Throw your **Fireballs** first. Astora's Straight Sword takes no resin, so keep the **Gold Pine Resin** for the Claymore.
::::

::::note{#knight-of-astora-note-shards for=04-undead-parish-andre}
Your shards go into the **Claymore**. Astora's Straight Sword can't use them.
::::

::::note{#knight-of-astora-note-gargoyles for=04-undead-parish-gargoyles}
Fire is their weak side: spend all your **Fireballs**, then use the sword.
::::

::::note{#knight-of-astora-note-butterfly for=05-darkroot-garden-butterfly}
It resists the magic in Astora's Straight Sword. Use **Fireball**, then the Claymore.
::::

::::note{#knight-of-astora-note-capra for=06-lower-burg-capra}
Take the **Claymore** for this one, so that the resin works.
::::

::::note{#knight-of-astora-note-resin for=07-depths-domhnall}
Keep at least **one** for the next boss after this one. Fire can't hurt it.
::::

::::note{#knight-of-astora-note-large-shards for=07-depths-upgrade}
Large shards go into the **Claymore**. Set **Combustion** next to Fireball.
::::

::::note{#knight-of-astora-note-quelaag for=10-quelaag-boss}
No fire. Use the **Claymore** with **Gold Pine Resin**.
::::

::::note{#knight-of-astora-note-chaos-fireball for=10-quelaag-covenant}
[Great Chaos Fireball](db:spells/spell-4500) fills both of your slots for now. Set it for bosses that fire hurts.
::::

::::note{#knight-of-astora-note-sif for=11-forest-hunt-sif}
Set **Great Chaos Fireball**. Fire is the weak side here.
::::

::::note{#knight-of-astora-note-golem for=12-sens-fortress-golem}
**Lightning Spear** hits his weak side. Set it instead of fire.
::::

::::note{#knight-of-astora-note-smith for=14-anor-londo-2-smith}
Your main weapon is the **Claymore**. It must be +10 before he can turn it to Lightning.
::::

::::note{#knight-of-astora-note-priscilla for=15-painted-world-priscilla}
Fire and lightning both hurt her. Use the **Lightning Claymore** for the tail too.
::::

::::note{#knight-of-astora-note-pair for=16-ornstein-smough-boss}
Set **fire**. Lightning does next to nothing to the thin one, and little to the big one once he's alone. Against the thin one, Astora's Straight Sword is worth a try: magic is his weak side.
::::

::::note{#knight-of-astora-note-kings for=18-four-kings-boss}
**Lightning Claymore** in both hands. Your Ring of Favor and Protection stays on; the Covenant ring takes the other place.
::::

::::note{#knight-of-astora-note-chunks for=19-catacombs-divine}
Plain **Titanite Chunks** go into the Lightning Claymore. The Giant Blacksmith puts them in, not Andre.
::::

::::note{#knight-of-astora-note-nito for=21-nito-boss}
Fire is his weak side. Hold the divine weapon for the skeletons and use **Combustion** on him.
::::

::::note{#knight-of-astora-note-seath for=25-seath-boss}
Fire and lightning both work. The **Lightning Claymore** reaches the tail.
::::

::::note{#knight-of-astora-note-darkmoon-blade for=26-souvenirs-2-blade}
[Darkmoon Blade](db:spells/spell-5910) needs 30 Faith and a **plain** weapon. It won't go on the Lightning Claymore.
::::

::::note{#knight-of-astora-note-gwyndolin for=26-souvenirs-2-gwyndolin}
He resists lightning and magic. Use **Combustion** and Great Chaos Fireball.
::::

::::note{#knight-of-astora-note-quelana for=27-demon-ruins-quelana}
Buy **Great Combustion** (5,000) and **Great Fireball** (20,000) first.
::::

::::note{#knight-of-astora-note-ceaseless for=27-demon-ruins-ceaseless}
No fire. **Lightning Spear** and the Lightning Claymore.
::::

::::note{#knight-of-astora-note-firesage for=27-demon-ruins-firesage}
**Lightning Claymore**, and Lightning Spear when it steps away.
::::

::::note{#knight-of-astora-note-centipede for=27-demon-ruins-centipede}
Immune to fire. Set **Lightning Spear** and leave the fire at the bonfire.
::::

::::note{#knight-of-astora-note-sunlight for=29-spell-shopping-sunlight}
You joined before Sen's Fortress. Tick this off.
::::

::::note{#knight-of-astora-note-guardian for=30-royal-wood-guardian}
No lightning here. **Great Combustion** does the most.
::::

::::note{#knight-of-astora-note-artorias for=30-royal-wood-artorias}
He resists fire and lightning alike. Hold the **Lightning Claymore** in both hands for its plain damage.
::::

::::note{#knight-of-astora-note-manus for=32-manus-boss}
Fire hurts him most, though not much: **Great Combustion** after a slam. Then the Claymore.
::::

::::note{#knight-of-astora-note-kalameet for=33-kalameet-boss}
**Lightning Claymore**. Fire does even less than lightning.
::::

::::note{#knight-of-astora-note-stray for=34-kiln-knights-stray}
**Lightning Claymore** and Lightning Spear.
::::

::::note{#knight-of-astora-note-black-shield for=34-kiln-knights-farm}
Wear the **Black Knight Shield** when it drops. It blocks 95% of fire, and you have the 16 Strength for it.
::::

::::note{#knight-of-astora-note-strongest for=35-smithing-1-strongest}
Your Claymore counts for Lightning. Use another weapon you'd like to fight with instead of a Club: at +15 it can carry **Darkmoon Blade** or **Sunlight Blade**.
::::

::::note{#knight-of-astora-note-lightning for=35-smithing-1-lightning}
Your **Claymore** is already Lightning. It only needs the rest of the chunks and the slab.
::::

::::note{#knight-of-astora-note-gwyn for=38-gwyn-1-boss}
Leave the Lightning Claymore. Use **Great Combustion** and your plain **+15** weapon, and hold the **Black Knight Shield**.
::::

::::note{#knight-of-astora-note-ng1-gargoyles for=39-ng1-bells-gargoyles}
**Great Fireball** and Great Combustion. Fire is their weak side.
::::

::::note{#knight-of-astora-note-ng1-quelaag for=41-ng1-swamp-quelaag}
No fire. **Lightning Claymore** and Lightning Spear.
::::

::::note{#knight-of-astora-note-ng1-pair for=42-ng1-anor-londo-pair}
**Lightning Claymore** on the big one. Then change to fire, or put **Darkmoon Blade** on your plain weapon: the giant resists lightning and is weak to magic.
::::

::::note{#knight-of-astora-note-ng1-gwyndolin for=42-ng1-anor-londo-gwyndolin}
**Great Combustion**. No lightning.
::::

::::note{#knight-of-astora-note-ng1-kings for=44-ng1-kings-seath-kings}
**Lightning Claymore** in both hands. It takes no resin or blade miracle.
::::

::::note{#knight-of-astora-note-ng1-ceaseless for=45-ng1-izalith-ceaseless}
Lightning only. No fire.
::::

::::note{#knight-of-astora-note-ng1-firesage for=45-ng1-izalith-firesage}
**Lightning Claymore** and Lightning Spear.
::::

::::note{#knight-of-astora-note-ng1-gwyn for=47-gwyn-2-boss}
Great Combustion, your plain **+15** weapon and the **Black Knight Shield**. No lightning.
::::

:::step{#knight-of-astora-valley kind=collect priority=recommended est=20m after=02-firelink-estus before=03-undead-burg grants="Astora's Straight Sword and the Dragon Crest Shield, hours early" ifSkipped="You fight with your axe until the Drake Sword, and fetch the sword in the shared route"}
### Fetch Astora's Straight Sword
You run past enemies that kill you in one hit. Spend your souls first; dying costs nothing then.

1. Take the lift below Firelink. Don't cross the bridge to the ghosts. Go down the broken stairs on the **right** along the wall to a locked door. The **Master Key** opens it.
2. You're in the **Valley of Drakes**. Walk slowly over the narrow bridge and turn towards the big dead dragon at the far end. Keep away from the blue drakes.
3. Run in between its arms, take the **sword** and the **shield**, and run back out. If it gets you, you keep both.
4. Use a Homeward Bone.

You can also tick off [this step](step:10-quelaag-nest) when you reach it.

Done when: you have **Astora's Straight Sword**.
:::

:::step{#knight-of-astora-claymore kind=collect priority=recommended est=5m after=03-undead-burg-solaire before=04-undead-parish grants="A Claymore, your main weapon from the middle of the game on" ifSkipped="Use any other sword that needs 16 Strength or less"}
### Take the Claymore from the dragon bridge
1. Let the dragon burn the bridge once and run back.
2. Run out again. A body lies on the bridge itself, on the first half. Take the **Claymore**.
3. Go on to the stairs in the middle, on the right, before the next fire.

You can die here and keep the sword. Spend your souls first.

Done when: you have the **Claymore**.
:::

:::step{#knight-of-astora-faith-25 kind=prep priority=recommended est=20m after=11-forest-hunt before=12-sens-fortress grants="Lightning Spear for all of Sen's Fortress and Anor Londo" ifSkipped="You join later, when the shared route sends you there"}
### Join the Warriors of Sunlight early
1. Raise **Faith to 25**. If you're short, the soul items in your bag usually close the gap.
2. Go to the Sunlight Altar below the drake's bridge, pray and **join**.
3. Set **Miracle: Lightning Spear** at a bonfire and hold a talisman.

This does the [later shared step](step:29-spell-shopping-sunlight). Tick it off when you get there.

Done when: you can cast **Lightning Spear**.
:::

:::step{#knight-of-astora-lightning kind=prep priority=recommended est=10m after=14-anor-londo-2 before=16-ornstein-smough grants="A Lightning Claymore, which doesn't depend on your stats" ifSkipped="Keep the Claymore on the normal path and use resin"}
### Turn the Claymore to Lightning
1. Raise the Claymore to **+10** with Large Titanite Shards from the Giant Blacksmith. **Andre** has to do the step from +5 to +6.
2. Have him turn it into a **Lightning** weapon. That takes a Titanite Chunk. The Black Knights you beat early left some.
3. One of the next two bosses resists lightning. Use fire for him.

Raised to +5 later, this sword also earns the **Lightning Weapon** achievement.

Done when: you hold a **Lightning Claymore**.
:::
