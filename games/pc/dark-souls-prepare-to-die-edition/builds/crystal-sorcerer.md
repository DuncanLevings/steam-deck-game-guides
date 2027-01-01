---
id: crystal-sorcerer
title: "Crystal Sorcerer"
summary: "Weak at first, then the hardest-hitting spells in the game from a safe distance."
sources:
  - { title: "Survival Builds, Build 04: The Sorcerer (Lord Sniff)", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=275529536" }
  - { title: "Sage Freke, Fextralife wiki", url: "https://darksouls.wiki.fextralife.com/Sage+Freke+Build" }
stages:
  - { id: early, title: "Fire and first spells", from: "level 1" }
  - { id: mid,   title: "Magic weapon",          from: "level 45" }
  - { id: late,  title: "Crystal spells",        from: "level 70" }
goals:
  - id: crystal-sorcerer-catalyst
    kind: item
    target: "Tin Banishment Catalyst"
    by: "05-darkroot-garden"
    unlocks: "A better casting tool from the start"
  - id: crystal-sorcerer-bellowing
    kind: item
    target: "[Bellowing Dragoncrest Ring](db:rings/ring-115), 20,000 souls"
    by: "13-anor-londo-1"
    unlocks: "Much stronger sorceries"
  - id: crystal-sorcerer-int-44
    kind: other
    target: "Intelligence 44"
    by: "41-ng1-swamp"
    unlocks: "[Crystal Soul Spear](db:spells/spell-3070)"
gear:
  - slot: Catalyst
    tiers:
      - { stage: early, item: "Tin Banishment Catalyst (10 Strength, 10 Dexterity, 12 Intelligence)", via: "step:crystal-sorcerer-valley", fallback: "Sorcerer's Catalyst from Griggs, 500 souls" }
      - { stage: mid, item: "Oolacile Ivory Catalyst", via: "Dusk sells it for 1,000 ([her step](step:11-forest-hunt-spells))", fallback: "Keep the Tin Banishment Catalyst" }
      - { stage: late, item: "Logan's Catalyst, and the Tin Crystallization Catalyst for single heavy hits", via: "step:25-seath-logan", fallback: "Your best catalyst so far" }
  - slot: Melee weapon
    tiers:
      - { stage: early, item: "[Drake Sword](db:rare-weapons/rare-211000)", via: "step:03-undead-burg-drake", fallback: "Your starting Hand Axe" }
      - { stage: mid, item: "Uchigatana (14 Strength, 14 Dexterity) with a Magic Weapon spell", via: "Shiva, 5,000 souls, once you're a Forest Hunter", fallback: "Any light weapon at +10" }
      - { stage: late, item: "Enchanted Claymore or Bastard Sword +5", via: "step:36-smithing-2-enchanted", fallback: "[Moonlight Greatsword](step:25-seath-boss) with 28 Intelligence" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Heater Shield", via: "step:03-undead-burg-merchant", fallback: "Any shield that blocks 100% physical" }
      - { stage: mid, item: "Grass Crest Shield", via: "step:11-forest-hunt-basin", fallback: "Heater Shield" }
  - slot: Head
    tiers:
      - { stage: mid, item: "Crown of Dusk: stronger spells, but you take more magic damage", via: "step:11-forest-hunt-spells", fallback: "Any light helmet" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Crimson set", via: "step:crystal-sorcerer-valley", fallback: "Your starting clothes" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Bellowing Dragoncrest Ring](db:rings/ring-115)", via: "step:06-lower-burg-griggs-shop", fallback: "[Blue Tearstone Ring](db:rings/ring-147)" }
      - { stage: mid, item: "[Dusk Crown Ring](db:rings/ring-116) for bosses: more casts, half your health", via: "step:11-forest-hunt-hydra", fallback: "[Ring of Favor and Protection](db:rings/ring-143)" }
---

::::play{#crystal-sorcerer-play}
- **The idea:** kill from a distance. Start as a **Pyromancer** with the **Master Key**: fire carries you until the sorceries grow strong.
- **Hotbar:** catalyst in the right hand next to your weapon, shield in the left. Spells change with the up button.
- **Positioning and defence:** keep space and roll sideways. Your armour is light and you can't take many hits.
- **Watch out for:** spells don't come back until you rest. Always carry a weapon you've upgraded.
::::

::::play{#crystal-sorcerer-play-early stage=early}
- **Hotbar:** Fireball on the flame and [Soul Arrow](db:spells/spell-3000), then [Great Heavy Soul Arrow](db:spells/spell-3030) at 16 Intelligence.
- **In a fight:** one or two spells as they come, then shield and weapon. Save casts for archers and hard enemies.
- **Bosses:** all fireballs first, then arrows, then finish by hand. Use resin on your weapon.
::::

::::play{#crystal-sorcerer-play-mid stage=mid}
- **Hotbar:** Great Heavy Soul Arrow, [Homing Soulmass](db:spells/spell-3040) at 18 Intelligence, and [Great Magic Weapon](db:spells/spell-3110) from Anor Londo.
- **In a fight:** cast Homing Soulmass before a door, walk in, and let it fly.
- **Bosses:** Great Magic Weapon on the Uchigatana, just before the fog. It doesn't last long. Use arrows whenever you have to keep away.
::::

::::play{#crystal-sorcerer-play-late stage=late}
- **Hotbar:** [Soul Spear](db:spells/spell-3060), [Crystal Soul Spear](db:spells/spell-3070) and [Homing Crystal Soulmass](db:spells/spell-3050).
- **In a fight:** Soul Spears in a line, so that one goes through several enemies.
- **Bosses:** open with soulmass, then spears after each of the boss's attacks. The white dragon and the pale god shrug off magic: use fire or a plain weapon there.
::::

::::bracket{#crystal-sorcerer-b-01-20 stage=early levels="1–20" after=04-undead-parish}
- **Attributes:** Dexterity 10 and Intelligence 12 for the catalyst. Then Strength 16, Dexterity 12, Vitality 15.
- **Gear check:** the catalyst, a 100% shield, and a weapon you can swing.
::::

::::bracket{#crystal-sorcerer-b-21-45 stage=early levels="21–45" after=11-forest-hunt}
- **Attributes:** Intelligence 18, Attunement 14, Vitality 20, Dexterity 14.
- **Gear check:** the [Bellowing Dragoncrest Ring](db:rings/ring-115), and a melee weapon at +5 or better.
::::

::::bracket{#crystal-sorcerer-b-46-70 stage=mid levels="46–70" after=23-souvenirs-1}
- **Attributes:** Intelligence 36, Attunement 16, Vitality 25, Endurance 20.
- **Gear check:** Uchigatana +10 or better, Crown of Dusk, and Great Magic Weapon learned.
::::

::::bracket{#crystal-sorcerer-b-71-95 stage=late levels="71–95" after=41-ng1-swamp}
- **Attributes:** Faith 25 first: the shared route needs it for one covenant. Then Intelligence 44, then Vitality 30.
- **Gear check:** Crystal Soul Spear and Logan's Catalyst.
::::

::::bracket{#crystal-sorcerer-b-96-120 stage=late levels="96 and up" after=47-gwyn-2}
- **Attributes:** Vitality 35, Endurance 30, Intelligence 50.
- **Gear check:** four or more spell slots filled and an Enchanted weapon.
::::

::::loot{#crystal-sorcerer-loot-1 from=00-setup to=04-undead-parish}
- **Look for:** souls, and something to hit with.
- **Equip if found:** Tin Banishment Catalyst and Crimson set (upper Blighttown), Heater Shield (merchant), Drake Sword.
- **Swap when:** never trade the catalyst for a weaker one. Change armour only if you still roll quickly.
::::

::::loot{#crystal-sorcerer-loot-2 from=05-darkroot-garden to=10-quelaag}
- **Look for:** 20,000 souls for the ring.
- **Equip if found:** [Bellowing Dragoncrest Ring](db:rings/ring-115) (Griggs), Grass Crest Shield (basin, a short detour).
- **Swap when:** you reach the Intelligence for the next spell. Replace Soul Arrow first.
::::

::::loot{#crystal-sorcerer-loot-3 from=11-forest-hunt to=18-four-kings}
- **Look for:** anything that raises sorcery damage.
- **Equip if found:** Crown of Dusk and [Dusk Crown Ring](db:rings/ring-116) (basin), Uchigatana (Shiva), [Great Magic Weapon](db:spells/spell-3110) (Anor Londo rafters).
- **Swap when:** the magic-boosted Uchigatana beats the Drake Sword. It does so quickly.
::::

::::loot{#crystal-sorcerer-loot-4 from=19-catacombs to=26-souvenirs-2}
- **Look for:** spell slots and catalysts.
- **Equip if found:** [Darkmoon Seance Ring](db:rings/ring-149) (Catacombs) and [White Seance Ring](db:rings/ring-114) (Archives) for a slot each, Logan's two catalysts, Moonlight Greatsword.
- **Swap when:** you have 24 Intelligence for Logan's Catalyst.
::::

::::loot{#crystal-sorcerer-loot-5 from=27-demon-ruins to=38-gwyn-1}
- **Look for:** dark sorceries in the DLC.
- **Equip if found:** [Dark Bead](db:spells/spell-3720) and [Pursuers](db:spells/spell-3740), both very strong against single bosses.
- **Swap when:** a boss resists magic. The dark ones still hurt many of them.
::::

::::loot{#crystal-sorcerer-loot-6 from=39-ng1-bells to=51-the-dark-soul}
- **Look for:** nothing new. This is where the build is at its best.
- **Equip if found:** the Tin Darkmoon Catalyst grows with Faith, not Intelligence. Keep it for the achievement only.
- **Swap when:** you'd like a change.
::::

::::note{#crystal-sorcerer-note-taurus for=03-undead-burg-taurus}
Throw **Fireball** until it runs out, then **Soul Arrow**. Put the **Gold Pine Resin** on your Hand Axe for the rest.
::::

::::note{#crystal-sorcerer-note-shards for=04-undead-parish-andre}
Save your **Titanite Shards** for the Uchigatana you buy after the forest hunt. The Drake Sword can't use them. You can tick this step off without upgrading.
::::

::::note{#crystal-sorcerer-note-gargoyles for=04-undead-parish-gargoyles}
**Fireball** first: fire is their weak side. Then Soul Arrows. The Drake Sword takes no resin, so keep yours.
::::

::::note{#crystal-sorcerer-note-butterfly for=05-darkroot-garden-butterfly}
It resists magic. Leave the sorceries and use **Fireball**.

:::plan
Fireballs hit it in the air. Throw them while it hovers near the bridge.
:::
::::

::::note{#crystal-sorcerer-note-large-shards for=07-depths-upgrade}
Set **Combustion** at once. Hold on to your **Large Titanite Shards**: they belong to the Uchigatana.
::::

::::note{#crystal-sorcerer-note-quelaag for=10-quelaag-boss}
Fire does nothing here, so take it off your slots. Use your heaviest soul arrows, then the Drake Sword, or the Hand Axe with **Gold Pine Resin**.
::::

::::note{#crystal-sorcerer-note-chaos-fireball for=10-quelaag-covenant}
[Great Chaos Fireball](db:spells/spell-4500) is your answer to anything that resists magic. It takes **2** slots.
::::

::::note{#crystal-sorcerer-note-cast-light for=11-forest-hunt-spells}
Keep [Cast Light](db:spells/spell-3500). It lights your way through the dark tomb later.
::::

::::note{#crystal-sorcerer-note-sif for=11-forest-hunt-sif}
Fire beats magic here. Set **Great Chaos Fireball** and Combustion, or put **Charcoal Pine Resin** on a plain weapon.
::::

::::note{#crystal-sorcerer-note-logan for=12-sens-fortress-logan}
He goes to Firelink and sells to you from 15 Intelligence. Buy [Homing Soulmass](db:spells/spell-3040) (20,000) once you have **18**. After he moves on, Griggs sells it.
::::

::::note{#crystal-sorcerer-note-golem for=12-sens-fortress-golem}
Lightning is his weak side. If you have a **Gold Pine Resin** left, put it on the Uchigatana and leave Magic Weapon off.
::::

::::note{#crystal-sorcerer-note-great-magic-weapon for=13-anor-londo-1-hall}
Set [Great Magic Weapon](db:spells/spell-3110) at the next bonfire. It replaces Magic Weapon.
::::

::::note{#crystal-sorcerer-note-smith for=14-anor-londo-2-smith}
Your main weapon is the **Uchigatana**. Bring it to +10.
::::

::::note{#crystal-sorcerer-note-priscilla for=15-painted-world-priscilla}
Cut the tail with the Uchigatana. Fire hurts her more than magic: **Great Chaos Fireball** and Combustion.
::::

::::note{#crystal-sorcerer-note-pair for=16-ornstein-smough-boss}
The thin one is weak to magic: arrows, and **Great Magic Weapon** on the Uchigatana. The big one, once he's alone, is weak to **fire**.
::::

::::note{#crystal-sorcerer-note-kings for=18-four-kings-boss}
They don't resist magic. Bring the Uchigatana with **Great Magic Weapon**. The Covenant ring takes the place of your Dusk Crown Ring.

:::plan
Cast it on the Uchigatana just before you step off the edge.
:::
::::

::::note{#crystal-sorcerer-note-chunks for=19-catacombs-divine}
Plain **Titanite Chunks** go into the Uchigatana.
::::

::::note{#crystal-sorcerer-note-tomb-light for=20-tomb-of-giants-light}
Set **Cast Light** before you climb up. You don't need the lantern.
::::

::::note{#crystal-sorcerer-note-nito for=21-nito-boss}
Fire does the most to him. Set **Great Chaos Fireball** and Combustion, and hold the divine weapon for the skeletons.
::::

::::note{#crystal-sorcerer-note-seance for=24-dukes-archives-prison}
The [White Seance Ring](db:rings/ring-114) is for you: one more spell slot while you wear it.
::::

::::note{#crystal-sorcerer-note-crystal-spells for=24-dukes-archives-logan}
Short of souls? Buy [Homing Crystal Soulmass](db:spells/spell-3050) first: it needs only 24 Intelligence. **Crystal Soul Spear** needs 44. Until then, buy plain [Soul Spear](db:spells/spell-3060) (36).
::::

::::note{#crystal-sorcerer-note-seath for=25-seath-boss}
He shrugs off magic. Set **Great Chaos Fireball** and Combustion, or use the Uchigatana with a resin. Take off the **Crown of Dusk**.
::::

::::note{#crystal-sorcerer-note-gwyndolin for=26-souvenirs-2-gwyndolin}
Another one who resists magic. Bring **fire** and the plain Uchigatana, and take off the **Crown of Dusk**: everything he throws is magic.
::::

::::note{#crystal-sorcerer-note-quelana for=27-demon-ruins-quelana}
Buy **Great Combustion** (5,000) and **Great Fireball** (20,000) first. They replace your small fire spells.
::::

::::note{#crystal-sorcerer-note-ceaseless for=27-demon-ruins-ceaseless}
Magic is his weak side. Set your **spears** and soulmass, and no fire.
::::

::::note{#crystal-sorcerer-note-centipede for=27-demon-ruins-centipede}
Magic is its weak side. Leave every fire spell at the bonfire.
::::

::::note{#crystal-sorcerer-note-spare-katana for=29-spell-shopping-shiva}
This **Uchigatana** is a spare for the forge. Don't mix it up with the one you've upgraded.
::::

::::note{#crystal-sorcerer-note-guardian for=30-royal-wood-guardian}
It resists magic, and plain steel does better. Use the **Uchigatana**: this one bleeds easily.
::::

::::note{#crystal-sorcerer-note-artorias for=30-royal-wood-artorias}
Every element is weak against him. Bring your heaviest **spears** and spend them all.

:::plan
Cast after the last slam, and when he stands to gather light.
:::
::::

::::note{#crystal-sorcerer-note-dark-orb for=31-township-orb}
Set [Dark Orb](db:spells/spell-3710). It does mostly physical damage, so it hurts what resists magic.
::::

::::note{#crystal-sorcerer-note-dark-bead for=32-manus-bead}
Set [Dark Bead](db:spells/spell-3720) for the boss below. It works at close range.
::::

::::note{#crystal-sorcerer-note-manus for=32-manus-boss}
He resists magic. Use **Dark Bead** and Dark Orb instead of spears, and take off the **Crown of Dusk**.

:::plan
Step in after a slam, cast Dark Bead, and step out.
:::
::::

::::note{#crystal-sorcerer-note-pursuers for=32-manus-pursuers}
[Pursuers](db:spells/spell-3740) is one of your best boss spells. It needs **32** Intelligence and 2 slots.
::::

::::note{#crystal-sorcerer-note-kalameet for=33-kalameet-boss}
He resists magic more than anything so far. Use **Pursuers**, Dark Bead and Dark Orb. Take off the **Crown of Dusk**: his breath is magic.
::::

::::note{#crystal-sorcerer-note-black-shield for=34-kiln-knights-farm}
Wear the **Black Knight Shield** when it drops. It blocks 95% of fire, and you have the 16 Strength for it.
::::

::::note{#crystal-sorcerer-note-clubs for=35-smithing-1-buy}
Buy only **7** Clubs. A Claymore or Bastard Sword becomes your Enchanted weapon.
::::

::::note{#crystal-sorcerer-note-strongest for=35-smithing-1-strongest}
Use your **Uchigatana**. Keep it plain so that your weapon spells still work on it.
::::

::::note{#crystal-sorcerer-note-enchanted for=36-smithing-2-enchanted}
Don't use a Club. The **Claymore** lies on the drake's bridge in the Undead Burg.
::::

::::note{#crystal-sorcerer-note-gwyn for=38-gwyn-1-boss}
Neither magic nor fire is wasted on him, only lightning. Hold the **Black Knight Shield**.

:::plan
Cast **Homing Crystal Soulmass** before the fog. Then keep a rock between you and send a spear whenever he comes round it.
:::
::::

::::note{#crystal-sorcerer-note-ng1-gargoyles for=39-ng1-bells-gargoyles}
Your spears go through targets, so one cast can hit both.
::::

::::note{#crystal-sorcerer-note-ng1-butterfly for=40-ng1-forest-butterfly}
It resists magic. Set **Great Fireball**.
::::

::::note{#crystal-sorcerer-note-ng1-quelaag for=41-ng1-swamp-quelaag}
No fire. **Crystal Soul Spear** and Pursuers.
::::

::::note{#crystal-sorcerer-note-ng1-pair for=42-ng1-anor-londo-pair}
Burn the big one. Save your **spears** for the giant at the end: magic is his weak side.
::::

::::note{#crystal-sorcerer-note-ng1-gwyndolin for=42-ng1-anor-londo-gwyndolin}
Fire or a plain weapon again. No Crown of Dusk.
::::

::::note{#crystal-sorcerer-note-ng1-seath for=44-ng1-kings-seath-seath}
Leave the spears. **Great Fireball**, Great Combustion and the dark sorceries.
::::

::::note{#crystal-sorcerer-note-ng1-ceaseless for=45-ng1-izalith-ceaseless}
Spears and soulmass. No fire.
::::

::::note{#crystal-sorcerer-note-ng1-forge for=46-boss-weapons-2-forge}
Hand over the **spare** Uchigatana at +10, not your own.
::::

::::note{#crystal-sorcerer-note-ng1-gwyn for=47-gwyn-2-boss}
The same setup as last time: soulmass before the fog, spears, **Black Knight Shield**.
::::

:::step{#crystal-sorcerer-valley kind=collect priority=recommended est=25m after=02-firelink-estus before=03-undead-burg grants="The Tin Banishment Catalyst, the Crimson set and Sorcery: Remedy, hours early" ifSkipped="Buy the Sorcerer's Catalyst from Griggs instead"}
### Fetch the catalyst from Blighttown
You only run here. Spend your souls first: Dexterity 10, then Intelligence 12.

1. Take the lift below Firelink. Go down the broken stairs on the **right** along the wall to a locked door. The **Master Key** opens it.
2. Cross the narrow bridge in the **Valley of Drakes** and go into the cave ahead.
3. Three fat brutes with clubs stand on the platforms behind it. Run past. Don't stop to fight.
4. At the end of the platform go down the ladders. Take the first right and walk over the thick branch to the next platform.
5. A fire spider blocks the way. Roll past its side. At the end are the **Tin Banishment Catalyst**, the **Crimson set** and **Remedy**.
6. Use a Homeward Bone, or just die.

Darts here cause toxic. It doesn't matter: you keep what you pick up.

Done when: you have the **Tin Banishment Catalyst**.
:::

:::step{#crystal-sorcerer-rickert kind=prep priority=recommended est=6m after=crystal-sorcerer-valley before=03-undead-burg grants="Your first sorcery, before Griggs is free" ifSkipped="Griggs sells it for half the price a few phases later"}
### Learn Soul Arrow from Rickert
1. In New Londo, go right at the first open hall and down the broken stairs. **Rickert** sits behind bars on the left.
2. Buy **Sorcery: Soul Arrow** for 2,000 souls. Use soul items.
3. Set it at a bonfire.

Done when: you can cast **Soul Arrow**.
:::

:::step{#crystal-sorcerer-griggs kind=prep priority=recommended est=8m after=06-lower-burg-griggs before=07-depths grants="The arrows that carry you to the middle of the game" ifSkipped="You rely on fire and your weapon for longer"}
### Buy your first set from Griggs
1. At Firelink, buy **Great Heavy Soul Arrow** (8,000) once you have 16 Intelligence. Until then, **Heavy Soul Arrow** (2,000).
2. Buy **Magic Weapon** (3,000).
3. Then save **20,000** for the **Bellowing Dragoncrest Ring**. It's the best thing you can buy before Anor Londo.

Leave at least one of his things for later. When he's sold out, he goes away.

Done when: you have a heavy arrow spell and are saving for the ring.
:::

:::step{#crystal-sorcerer-uchigatana kind=collect priority=recommended est=12m after=11-forest-hunt-guard before=12-sens-fortress grants="A fast katana for Great Magic Weapon" ifSkipped="Keep your old weapon and upgrade it"}
### Buy the Uchigatana from Shiva
1. You must belong to the **Forest Hunters** and have talked to Shiva in the forest.
2. Go through the New Londo door and the valley to the great wheel, and ride down. **Shiva** stands near it in the swamp.
3. Buy the **Uchigatana** for 5,000 souls. Buy the **East Wood Grain Ring** (10,000) as well if you can: the shared route wants it later.

Done when: you have the **Uchigatana**.
:::
