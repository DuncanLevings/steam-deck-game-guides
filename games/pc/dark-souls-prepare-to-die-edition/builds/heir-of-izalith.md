---
id: heir-of-izalith
title: "Heir of Izalith"
summary: "Fire from your hand and a burning sword. Neither asks for high stats, so your levels go into health."
sources:
  - { title: "Own design from the game's data. Not a published build and not play-tested", url: "https://store.steampowered.com/app/211420/" }
stages:
  - { id: early, title: "First flame",         from: "level 1" }
  - { id: mid,   title: "Chaos and lightning", from: "level 46" }
  - { id: late,  title: "Great and black fire", from: "level 71" }
goals:
  - id: heir-of-izalith-flame-10
    kind: other
    target: "Pyromancy Flame +10, 53,500 souls in all"
    by: "22-ash-lake"
    unlocks: "Far stronger fire, and later the best teacher's lessons"
  - id: heir-of-izalith-sword
    kind: item
    target: "[Quelaag's Furysword](db:rare-weapons/rare-406000)"
    by: "15-painted-world"
    unlocks: "A melee weapon that is nearly all fire"
    steps: [heir-of-izalith-furysword]
  - id: heir-of-izalith-faith
    kind: other
    target: "Faith 25"
    by: "27-demon-ruins"
    unlocks: "[Lightning Spear](db:spells/spell-5500), against everything that shrugs off fire"
    steps: [heir-of-izalith-sunlight]
gear:
  - slot: Spell tools
    tiers:
      - { stage: early, item: "Pyromancy Flame, raised as fast as you can pay", via: "You start with it as a Pyromancer", fallback: "There is no other tool for fire" }
      - { stage: mid, item: "Pyromancy Flame +10, and a Talisman for lightning", via: "step:02-firelink-loot", fallback: "The flame alone" }
      - { stage: late, item: "Pyromancy Flame +15, another 96,000 souls", via: "A pyromancy teacher, such as Laurentius", fallback: "Flame +10" }
  - slot: Fire weapon
    tiers:
      - { stage: early, item: "Your starting Hand Axe, then the Estoc below", via: "You start with it as a Pyromancer", fallback: "[Drake Sword](step:03-undead-burg-drake), held in both hands" }
      - { stage: mid, item: "[Quelaag's Furysword](db:rare-weapons/rare-406000) (11 Strength, 13 Dexterity)", via: "step:heir-of-izalith-furysword", fallback: "Lightning Estoc" }
      - { stage: late, item: "Quelaag's Furysword +5, with 10 Humanity in the number", via: "10 Demon Titanite", fallback: "The Furysword as it is" }
  - slot: Weapon against fire-proof enemies
    tiers:
      - { stage: early, item: "Estoc (10 Strength, 12 Dexterity) with Gold Pine Resin", via: "step:02-firelink-newlondo", fallback: "Your Hand Axe with resin" }
      - { stage: mid, item: "Lightning Estoc", via: "step:heir-of-izalith-lightning", fallback: "Estoc +10 with resin" }
      - { stage: late, item: "Lightning Estoc +5", via: "step:35-smithing-1-lightning", fallback: "Lightning Estoc at any level" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Heater Shield", via: "step:03-undead-burg-merchant", fallback: "Any shield that blocks 100% physical" }
      - { stage: mid, item: "Dragon Crest Shield: 100% physical, 85% fire. The flame takes the other left slot", via: "step:10-quelaag-nest", fallback: "Heater Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Elite Knight set, as many pieces as keep you under half your carry weight", via: "step:05-darkroot-garden-clearing", fallback: "Your starting clothes" }
      - { stage: late, item: "Gold-Hemmed set: light, and the best fire defence here", via: "step:27-demon-ruins-ceaseless", fallback: "Keep your armour" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Wolf Ring](db:rings/ring-146) and [Havel's Ring](db:rings/ring-100)", via: "step:05-darkroot-garden-wolf", fallback: "[Blue Tearstone Ring](db:rings/ring-147)" }
      - { stage: mid, item: "[Ring of Favor and Protection](db:rings/ring-143), never taken off, and the Wolf Ring", via: "step:16-ornstein-smough-lautrec", fallback: "Keep your two rings" }
      - { stage: late, item: "[Darkmoon Seance Ring](db:rings/ring-149) in the second place, for a slot more", via: "step:19-catacombs-ring", fallback: "Wolf Ring" }
---

::::play{#heir-of-izalith-play}
- **The idea:** fire grows with the **flame's level**, which you buy with souls. No stat helps it. Start as a **Pyromancer** with the **Master Key**.
- **Hotbar:** sword and spare weapon in the right hand, flame and shield in the left. Spells change with the up button.
- **Positioning and defence:** throw from a few steps away, block, and burst up close. Your levels are in Vitality, so one mistake won't end you.
- **Watch out for:** casts come back only when you rest. Stop raising the flame at +15. Ascending it after that starts its level again and costs 25,000 souls and more for each step. Nothing here needs it.
::::

::::play{#heir-of-izalith-play-early stage=early}
- **Hotbar:** Fireball, then [Combustion](db:spells/spell-4100) after the Depths. [Great Chaos Fireball](db:spells/spell-4500) joins them after the second bell and takes 2 slots.
- **In a fight:** one fireball as it walks up, shield, then Combustion right after its swing. Finish weak enemies by hand to save casts.
- **Bosses:** throw everything, then fight with the Estoc. The boss before the second bell is **immune to fire**: bring the Estoc and Gold Pine Resin, and leave the flame alone.
::::

::::play{#heir-of-izalith-play-mid stage=mid}
- **Hotbar:** Great Chaos Fireball, Combustion, Fireball, and [Lightning Spear](db:spells/spell-5500) once your Faith is 25. That fills 5 slots. To throw the spear you need the Talisman in a hand: put it in the spare weapon's slot.
- **In a fight:** open with the chaos fireball and make enemies walk through the lava. Then use the Furysword, two or three quick cuts at a time.
- **Bosses:** look up what they resist in [the boss list](db:bosses). Resists lightning: burn it. Resists fire or is immune: Lightning Estoc and Lightning Spear.
- **Watch out for:** the Furysword grows with the Humanity **number** at the top left, up to 10. You drop it when you die.
::::

::::play{#heir-of-izalith-play-late stage=late}
- **Hotbar:** Great Chaos Fireball, [Great Combustion](db:spells/spell-4110), [Great Fireball](db:spells/spell-4020), [Black Flame](db:spells/spell-4530) and Lightning Spear. That's 6 slots.
- **In a fight:** Great Combustion after a swing. Black Flame against raised shields, because it knocks them aside.
- **Bosses:** Great Chaos Fireball from afar, Great Combustion in every pause. In the fire ruins, two bosses are immune to fire: Lightning Spear and the Lightning Estoc.
- **Watch out for:** the DLC's great bosses resist every element. Black Flame does best there, because part of it is plain physical damage. Until you own it, swing the Lightning Estoc in both hands.
::::

::::bracket{#heir-of-izalith-b-01-20 stage=early levels="1–20"}
- **Attributes:** Dexterity **13**, for the bow, the Estoc and later the Furysword. Then Attunement 14 for a third slot, Vitality 16, Endurance 18. Your Strength of 12 is enough for good.
- **Gear check:** the Estoc at +3 or better, a 100% shield, and Fireball on the flame.
::::

::::bracket{#heir-of-izalith-b-21-45 stage=early levels="21–45"}
- **Attributes:** Attunement 16 before the second bell, for 4 slots. Then Vitality 28, Endurance 26, Attunement 19.
- **Gear check:** Pyromancy Flame at +5 or better, Estoc at +5 or better, and Great Chaos Fireball set.
::::

::::bracket{#heir-of-izalith-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Faith **25** first. It costs 17 levels, the shared route needs it anyway, and it gives you lightning. Then Vitality 33, Endurance 29.
- **Gear check:** flame +10, Furysword made, and a Lightning Estoc beside it.
::::

::::bracket{#heir-of-izalith-b-71-90 stage=late levels="71–90"}
- **Attributes:** Vitality 40, Attunement 23 for a sixth slot, Endurance 34, Dexterity 17.
- **Gear check:** all of Quelana's spells, the Furysword at +3 or better, and Black Flame by the end of the DLC.
::::

::::bracket{#heir-of-izalith-b-91-120 stage=late levels="91 and up"}
- **Attributes:** Endurance 40, Dexterity 28. Then more Dexterity. It makes you cast faster, up to 45, and helps the sword a little. You only get to 45 past level 120.
- **Gear check:** flame +15, Furysword +5, Lightning Estoc +5.
::::

::::loot{#heir-of-izalith-loot-1 from=00-setup to=04-undead-parish}
- **Look for:** souls and Titanite Shards. The shards go into the Estoc.
- **Equip if found:** Estoc (New Londo, by the sitting hollows), Heater Shield (merchant).
- **Swap when:** you have 12 Dexterity for the Estoc. The Drake Sword hits harder for now, but it takes no resin and never grows.
::::

::::loot{#heir-of-izalith-loot-2 from=05-darkroot-garden to=10-quelaag}
- **Look for:** Gold Pine Resin, and souls for the flame.
- **Equip if found:** Elite Knight set and [Wolf Ring](db:rings/ring-146) (Darkroot), [Havel's Ring](db:rings/ring-100) (Undead Burg), Dragon Crest Shield (dragon's nest).
- **Swap when:** a new spell does more in the same slots. Great Chaos Fireball is worth its two.
::::

::::loot{#heir-of-izalith-loot-3 from=11-forest-hunt to=14-anor-londo-2}
- **Look for:** Demon Titanite for the Furysword; Anor Londo has several. Keep one Titanite Chunk for the Estoc.
- **Equip if found:** nothing new. The flame and your shield fill both left slots, so the Grass Crest Shield stays in the bag.
- **Swap when:** the Furysword is made. Hold it first and the Estoc second.
::::

::::loot{#heir-of-izalith-loot-4 from=15-painted-world to=22-ash-lake}
- **Look for:** Humanity, to keep 10 in the number.
- **Equip if found:** [Ring of Favor and Protection](db:rings/ring-143) (Lautrec), [Darkmoon Seance Ring](db:rings/ring-149) (Catacombs), [Fire Surge](db:spells/spell-4050) (Painted World).
- **Swap when:** an enemy hardly minds the Furysword. Go to the Lightning Estoc at once.
::::

::::loot{#heir-of-izalith-loot-5 from=23-souvenirs-1 to=29-spell-shopping}
- **Look for:** Quelana's spells and more Humanity. Save 30 for the Chaos Servants before you fill your own number.
- **Equip if found:** Gold-Hemmed set (first fire boss), [Great Combustion](db:spells/spell-4110) and [Great Fireball](db:spells/spell-4020) (Quelana), [Chaos Storm](db:spells/spell-4510) (pale woman).
- **Swap when:** you have the great version of a spell. It takes over the slot of the small one.
::::

::::loot{#heir-of-izalith-loot-6 from=30-royal-wood to=38-gwyn-1}
- **Look for:** the last Demon Titanite, and souls for the flame.
- **Equip if found:** [Black Flame](db:spells/spell-4530) (deep in the DLC's last area).
- **Swap when:** an enemy hides behind a shield or resists fire. Set Black Flame instead of Great Combustion.
::::

::::loot{#heir-of-izalith-loot-7 from=39-ng1-bells to=51-the-dark-soul}
- **Look for:** nothing new. Enemies resist the same things as before and only have more health.
- **Equip if found:** nothing. Boss weapons go into your bag for the achievement.
- **Swap when:** you'd like a change. Keep the red slab of the second playthrough for the Fire weapon.
::::

:::step{#heir-of-izalith-flame-5 kind=prep priority=recommended est=8m after=07-depths-upgrade before=08-asylum-return grants="Much stronger fire before Blighttown" ifSkipped="Your casts run dry sooner, and you fight more by hand"}
### Raise the flame to +5 first
From now on, souls go into the flame before they go into levels.

1. Talk to **Laurentius** at Firelink and raise your **Pyromancy Flame**. From +0 to +5 costs 10,500 souls in all.
2. Use the soul items in your bag, but no soul with a boss's name.
3. Rest and set **Fireball** and **Combustion**. Put **Flash Sweat** in the third slot when something breathes fire.
4. Each time you pass him, buy the next level. +10 costs another 43,000.

Done when: your flame is **+5**.
:::

:::step{#heir-of-izalith-furysword kind=collect priority=recommended est=25m after=14-anor-londo-2-knights before=15-painted-world grants="Quelaag's Furysword, long before the shared route makes it" ifSkipped="You make it in the shared forging step, and fight with the Estoc until then"}
### Forge the Furysword early
You only move this forging forward. The soul makes the same sword later in this playthrough.

1. Buy a **Scimitar** from the male Undead Merchant for 600 souls.
2. Raise it to **+10**: 9 Titanite Shards and 9 Large ones, about 41,000 souls if you buy them all. **Andre** does the step from +5 to +6. You can't warp yet: the winged creature where you arrived in Anor Londo flies you down to Sen's Fortress, and the cage lift there goes to the entrance, close to Andre. Go back the same way.
3. Take it to the **Giant Blacksmith**. Use the **Soul of Quelaag** with the Scimitar.
4. Read the name before you confirm. It must be **Quelaag's Furysword**, not the Chaos Blade.
5. Give it your **Demon Titanite**. It takes 10 to reach +5.
6. Use Humanity until the number at the top left is as high as you dare. 10 is the most that helps.

At [the shared forging step](step:37-boss-weapons-1-forge) this one is already done, so you need one plain weapon fewer.

Done when: you have **Quelaag's Furysword**.
:::

:::step{#heir-of-izalith-lightning kind=prep priority=recommended est=8m after=heir-of-izalith-furysword before=15-painted-world grants="A weapon for enemies that fire can't hurt" ifSkipped="Keep the Estoc plain and use Gold Pine Resin"}
### Turn the Estoc to Lightning
1. The Estoc must be at **+10**. It's the main weapon you raised for the shared route.
2. Have the **Giant Blacksmith** turn it into a **Lightning** weapon. That takes a Titanite Chunk; the early Black Knights and Snuggly gave you some.
3. It no longer takes resins, and it no longer cares about your stats.

After the painting you fight two bosses at once. The thin one shrugs off lightning, and so does the big one once he's alone. Burn them both.

Raised to +5 later, it also earns the **Lightning Weapon** achievement. Don't spend a slab on it before that step.

Done when: you hold a **Lightning Estoc**.
:::

:::step{#heir-of-izalith-sunlight kind=prep priority=recommended est=15m after=26-souvenirs-2 before=27-demon-ruins grants="Lightning Spear, before two bosses that fire can't touch" ifSkipped="You join later with the shared route, and fight those bosses with the Estoc alone"}
### Learn Lightning Spear before the fire ruins
1. Raise **Faith to 25**.
2. Go to the Sunlight Altar below the drake's bridge, pray and **join**. Keep your Medals.
3. At a bonfire, set **Miracle: Lightning Spear**. Hold the **Talisman** from Firelink to cast it.

With this much Faith it isn't strong. It's there for enemies you can't burn and don't want to walk up to.

This does the [later shared step](step:29-spell-shopping-sunlight). Tick it off when you get there.

Done when: you can cast **Lightning Spear**.
:::
