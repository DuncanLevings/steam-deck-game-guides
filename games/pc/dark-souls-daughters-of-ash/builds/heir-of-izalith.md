---
id: heir-of-izalith
title: "Heir of Izalith"
summary: "Fire from your hand and a burning sword. Neither asks for high stats, so your levels go into health."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://dark-souls-1-daughters-of-ash.fandom.com/wiki/Dark_Souls:_Daughters_of_Ash_Wiki" }
stages:
  - { id: early, title: "First flame",   from: "level 1" }
  - { id: mid,   title: "Real fire",     from: "level 40" }
  - { id: late,  title: "Burning sword", from: "level 60" }
goals:
  - id: heir-of-izalith-black-flame
    kind: item
    target: "[Black Flame](db:spells/spell-4530)"
    by: "11-cloister-1"
    unlocks: "A burst that also works on enemies who shrug off fire"
  - id: heir-of-izalith-flame-10
    kind: other
    target: "Pyromancy Flame +10, 53,500 souls in all"
    by: "17-cascades"
    unlocks: "Far stronger fire, and the best teacher"
  - id: heir-of-izalith-sword
    kind: item
    target: "[Quelaag's Furysword](db:rare-weapons/rare-406000)"
    by: "20-anor-londo-1"
    unlocks: "A melee weapon that is nearly all fire"
    steps: [heir-of-izalith-furysword]
  - id: heir-of-izalith-faith
    kind: other
    target: "Faith 25"
    by: "36-sunlight"
    unlocks: "The Warriors of Sunlight, which the shared route asks of everybody"
gear:
  - slot: Flame
    tiers:
      - { stage: early, item: "Pyromancy Flame, as it is. Nobody can raise it before Part 15", via: "You start with it as a Pyromancer", fallback: "There is no other tool for fire" }
      - { stage: mid, item: "Pyromancy Flame +10", via: "step:17-cascades-flame", fallback: "The highest level you can pay for" }
      - { stage: late, item: "Pyromancy Flame +15", via: "Any pyromancy teacher, for souls alone", fallback: "Flame +10" }
  - slot: Sword
    tiers:
      - { stage: early, item: "[Hellkite Sword](db:rare-weapons/rare-211000) in both hands (11 Strength, 10 Dexterity)", via: "step:03-outskirts-hellkite", fallback: "Your starting Hand Axe" }
      - { stage: mid, item: "[Quelaag's Furysword](db:rare-weapons/rare-406000) (11 Strength, 13 Dexterity)", via: "step:heir-of-izalith-furysword", fallback: "Hellkite Sword" }
      - { stage: late, item: "Quelaag's Furysword +5, or the Stormfire Saber (7 Strength, 29 Dexterity)", via: "step:heir-of-izalith-saber", fallback: "The Furysword as it is" }
  - slot: Weapon against fire-proof enemies
    tiers:
      - { stage: early, item: "Hellkite Sword", via: "step:03-outskirts-hellkite", fallback: "Hand Axe with Gold Pine Resin" }
      - { stage: mid, item: "Claymore with Gold Pine Resin, held in both hands", via: "Beside the ladder you kick down in [this step](step:03-outskirts-shortcut)", fallback: "Hellkite Sword" }
      - { stage: late, item: "Any plain weapon at +10 or better", via: "step:37-smithing-1-standard", fallback: "Claymore" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Cracked Buckler, then the Dragon Crest Shield", via: "step:07-undercrypt-bonfire", fallback: "Any shield you have the Strength for" }
      - { stage: mid, item: "Grass Crest Shield", via: "step:08-grove-dusk", fallback: "Dragon Crest Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your starting clothes", via: "You start in them", fallback: "Anything light" }
      - { stage: mid, item: "Elite Knight set, as many pieces as keep you under half your carry weight", via: "step:11-cloister-1-bonfire", fallback: "Starting clothes" }
      - { stage: late, item: "Elite Knight set, or the light Gold-Hemmed Black set against fire", via: "step:17-cascades-ceaseless", fallback: "Elite Knight set" }
  - slot: Rings
    tiers:
      - { stage: mid, item: "[Allfather's Ring](db:rings/ring-114) for 2 more slots, and any ring you like", via: "step:07-undercrypt-allfather", fallback: "None" }
      - { stage: late, item: "[Ring of the Embraced](db:rings/ring-143), never taken off, and the Allfather's Ring", via: "step:25-darkmoon-lautrec", fallback: "Allfather's Ring" }
---

::::play{#heir-of-izalith-play}
- **The idea:** fire grows with the **flame's level**, which you buy with souls. No stat helps it. Start as a **Pyromancer** with the **Sunlight Elixir**.
- **Hotbar:** sword in the right hand, flame and shield in the left. Spells change with the D-pad, up.
- **Positioning and defence:** throw from a few steps away, block, and burst up close. Your levels are in Vitality, so one mistake won't end you.
- **Watch out for:** three bosses are **immune** to fire, and many demons resist it. Always carry a good plain weapon.
::::

::::play{#heir-of-izalith-play-early stage=early}
- **Hotbar:** Fireball and the Hellkite Sword. From the Cloister on, Black Flame too.
- **In a fight:** one fireball as the enemy walks up, then the sword. Eight casts have to last until the next bonfire.
- **Bosses:** throw everything, then finish by hand. The great cats and the butterfly hate fire.
- **Watch out for:** your fire stays weak until someone can raise the flame. For the first third you're mostly a swordsman.
::::

::::play{#heir-of-izalith-play-mid stage=mid}
- **Hotbar:** [Great Fireball](db:spells/spell-4020), [Great Combustion](db:spells/spell-4110), Black Flame and [Fire Orb](db:spells/spell-4010).
- **In a fight:** Great Fireball from afar, then a Great Combustion right after the enemy's swing. It bursts from your hand, so stand close.
- **Bosses:** the spider, the burning giant and the centipede take nothing from fire. Use the plain weapon with resin.
- **Watch out for:** pull enemies one at a time. A big burst leaves you open for a moment.
::::

::::play{#heir-of-izalith-play-late stage=late}
- **Hotbar:** Great Combustion, Great Fireball, Black Flame, and [Chaos Storm](db:spells/spell-4510) once you own it (2 slots).
- **In a fight:** the Furysword in quick cuts of two or three, a burst when something big opens up.
- **Bosses:** the lord of the dead, the Dark Sun, Jareel and the last boss are all weak to fire. This is where the build shines.
- **Watch out for:** Chaos Storm keeps you standing still. Use it only when the enemy is slow or busy.
::::

::::bracket{#heir-of-izalith-b-01-20 stage=early levels="1–20"}
- **Attributes:** Dexterity 10 for the Hellkite Sword. Vitality 20, Endurance 19. Your 12 Strength is enough in both hands.
- **Gear check:** the Hellkite Sword, and a shield that blocks about 95% physical, such as the Dragon Crest Shield.
::::

::::bracket{#heir-of-izalith-b-21-45 stage=early levels="21–45"}
- **Attributes:** Dexterity 13 for the Furysword, Attunement 14 for a third slot, Vitality 28, Endurance 27. Then Faith 12.
- **Gear check:** Black Flame, the Allfather's Ring, and every pyromancy Laurentius sells.
::::

::::bracket{#heir-of-izalith-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Faith **25**, Vitality 34, Endurance 33.
- **Gear check:** flame at **+10**, and Quelana's spells bought.
::::

::::bracket{#heir-of-izalith-b-71-95 stage=late levels="71–95"}
- **Attributes:** Attunement 16, Vitality 42, Endurance 40. The rest into Dexterity.
- **Gear check:** the Furysword at +3 or better.
::::

::::bracket{#heir-of-izalith-b-96-120 stage=late levels="96 and up"}
- **Attributes:** Dexterity 30, Vitality 50, Endurance 48.
- **Gear check:** flame +15.
::::

::::loot{#heir-of-izalith-loot-1 from=00-setup to=06-bone-chimney}
- **Look for:** firebombs. They do for you what the flame can't yet.
- **Equip if found:** [Hellkite Sword](db:rare-weapons/rare-211000), and the Claymore beside the ladder in the Outskirts.
- **Swap when:** the Claymore is at +5. It takes resins.
::::

::::loot{#heir-of-izalith-loot-2 from=07-undercrypt to=14-first-bell}
- **Look for:** slots and spells.
- **Equip if found:** Dragon Crest Shield, [Allfather's Ring](db:rings/ring-114) (both Undercrypt), Elite Knight set and [Black Flame](db:spells/spell-4530) (Cloister).
- **Swap when:** you own Black Flame. It beats Fireball up close.
::::

::::loot{#heir-of-izalith-loot-3 from=15-slagmire to=19-cloister-2}
- **Look for:** souls. Everything goes into the flame first.
- **Equip if found:** each new pyromancy, strongest first. Gold-Hemmed Black set (Cascades).
- **Swap when:** the flame reaches +10. From then on, open every fight with fire.
::::

::::loot{#heir-of-izalith-loot-4 from=20-anor-londo-1 to=29-four-kings}
- **Look for:** Ensouled Titanite. The Furysword needs 8 for +5.
- **Equip if found:** [Quelaag's Furysword](db:rare-weapons/rare-406000), [Ring of the Embraced](db:rings/ring-143) (Lautrec), [Chaos Storm](db:spells/spell-4510) (a dark boss in Part 28).
- **Swap when:** the enemy isn't made of fire. Then the Furysword beats everything else you own.
::::

::::loot{#heir-of-izalith-loot-5 from=30-oolacile-township to=41-wolf-knight}
- **Look for:** the last pyromancies.
- **Equip if found:** [Fire Surge](db:spells/spell-4050) (Township) and [Fire Tempest](db:spells/spell-4040) (Quelana).
- **Swap when:** a boss leaves no time to cast. Then set several quick spells instead of one big one.
::::

::::loot{#heir-of-izalith-loot-6 from=42-r2-start to=63-r4-forge}
- **Look for:** nothing new. Your fire keeps up with later playthroughs.
- **Equip if found:** nothing. Boss weapons go into your bag.
- **Swap when:** you'd like a change.
::::

:::step{#heir-of-izalith-furysword kind=collect priority=recommended est=8m after=20-anor-londo-1-smith before=21-ornstein-smough grants="A quick sword that is nearly all fire" ifSkipped="You forge it for the collection in Part 38"}
### Forge Quelaag's Furysword early
The shared route makes this sword anyway. You just do it sooner.

1. Buy a **Scimitar** from **Andre** for 600 souls. Raise it to **+10**: 8 Titanite Shards and 8 Large ones.
2. Go to the **Giant Blacksmith** in Anor Londo with the **Soul of Quelaag**, and 5,000 souls.
3. Read the name before you confirm: **Quelaag's Furysword**.
4. Raise it with **Ensouled Titanite** when you have some. Each level costs 5,000 souls.

When [the shared step](step:38-smithing-2-forge) asks for it, you already have it.

Done when: you hold **Quelaag's Furysword**.
:::

:::step{#heir-of-izalith-saber kind=collect priority=optional est=10m after=38-smithing-2-forge before=40-kiln grants="The Stormfire Saber, a very fast curved sword with fire" ifSkipped="Nothing. The Furysword does the same job"}
### Optional: Forge the Stormfire Saber
This is the blade of the burning giant. No achievement counts it, and it needs **29 Dexterity**.

1. Raise a second **Scimitar** to **+10**.
2. Take it to the **Giant Blacksmith** with the **Soul of Quelos**. Check the name before you confirm. If he died in the siege, wait for the next playthrough.
3. Compare it with your Furysword on the same enemy and keep the better one.

Its base damage is lower than the Furysword's, so make it only if you like the speed.

Done when: you have the **Stormfire Saber**.
:::
