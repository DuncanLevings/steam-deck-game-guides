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
    by: "35-smithing-1"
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

::::bracket{#crystal-sorcerer-b-01-20 stage=early levels="1–20"}
- **Attributes:** Dexterity 10 and Intelligence 12 for the catalyst. Then Strength 16, Dexterity 12, Vitality 15.
- **Gear check:** the catalyst, a 100% shield, and a weapon you can swing.
::::

::::bracket{#crystal-sorcerer-b-21-45 stage=early levels="21–45"}
- **Attributes:** Intelligence 18, Attunement 14, Vitality 20, Dexterity 14.
- **Gear check:** the [Bellowing Dragoncrest Ring](db:rings/ring-115), and a melee weapon at +5 or better.
::::

::::bracket{#crystal-sorcerer-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Intelligence 36, Attunement 16, Vitality 25, Endurance 20.
- **Gear check:** Uchigatana +10 or better, Crown of Dusk, and Great Magic Weapon learned.
::::

::::bracket{#crystal-sorcerer-b-71-95 stage=late levels="71–95"}
- **Attributes:** Faith 25 first: the shared route needs it for one covenant. Then Intelligence 44, then Vitality 30.
- **Gear check:** Crystal Soul Spear and Logan's Catalyst.
::::

::::bracket{#crystal-sorcerer-b-96-120 stage=late levels="96 and up"}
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
