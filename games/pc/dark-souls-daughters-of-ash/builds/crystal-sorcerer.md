---
id: crystal-sorcerer
title: "Crystal Sorcerer"
summary: "Kill from a distance. Spells are ready from the first minute here, and the strongest ones come late."
sources:
  - { title: "Survival Builds, Build 04: The Sorcerer (original game)", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=275529536" }
  - { title: "Sage Freke, Fextralife wiki (original game). Gear refitted from the mod's data", url: "https://darksouls.wiki.fextralife.com/Sage+Freke+Build" }
stages:
  - { id: early, title: "Griggs's arrows",  from: "level 3" }
  - { id: mid,   title: "Stronger spells",  from: "level 21" }
  - { id: late,  title: "Spears and crystal", from: "level 60" }
goals:
  - id: crystal-sorcerer-bellowing
    kind: item
    target: "[Bellowing Dragoncrest Ring](db:rings/ring-115)"
    by: "11-cloister-1"
    unlocks: "Sorceries a quarter stronger"
  - id: crystal-sorcerer-int-36
    kind: other
    target: "Intelligence 36"
    by: "26-siege"
    unlocks: "[Soul Spear](db:spells/spell-3060)"
  - id: crystal-sorcerer-int-44
    kind: other
    target: "Intelligence 44"
    by: "40-kiln"
    unlocks: "[Crystal Soul Spear](db:spells/spell-3070)"
gear:
  - slot: Catalyst
    tiers:
      - { stage: early, item: "Sorcerer's Catalyst", via: "You start with it", fallback: "Griggs sells another for 500 souls" }
      - { stage: late, item: "Logan's Catalyst (24 Intelligence), then the Tin Crystal Catalyst (32 Intelligence): far stronger, with half the casts", via: "step:32-archives-2-hollow", fallback: "Sorcerer's Catalyst" }
  - slot: Melee weapon
    tiers:
      - { stage: early, item: "[Hellkite Sword](db:rare-weapons/rare-211000) in both hands: 11 Strength, 10 Dexterity", via: "step:03-outskirts-hellkite", fallback: "Broadsword from Andre, 1,000 souls" }
      - { stage: late, item: "[Moonlight Greatsword](db:rare-weapons/rare-309000) in both hands: 11 Strength, 10 Dexterity, 28 Intelligence", via: "step:23-crystal-cave-seath", fallback: "A plain sword with Great Magic Weapon" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Braced Buckler, then the Dragon Crest Shield", via: "step:07-undercrypt-bonfire", fallback: "Any shield you have the Strength for" }
      - { stage: mid, item: "Grass Crest Shield", via: "step:08-grove-dusk", fallback: "Dragon Crest Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your starting clothes. Light is what counts", via: "You start in them", fallback: "Anything that keeps your roll quick" }
      - { stage: late, item: "Elite Knight set, once your Endurance allows a normal roll", via: "step:11-cloister-1-bonfire", fallback: "Light clothes" }
  - slot: Rings
    tiers:
      - { stage: mid, item: "[Bellowing Dragoncrest Ring](db:rings/ring-115) and [Allfather's Ring](db:rings/ring-114) for 2 more slots", via: "step:07-undercrypt-allfather", fallback: "Allfather's Ring alone" }
      - { stage: late, item: "Bellowing Dragoncrest Ring and [Ring of the Embraced](db:rings/ring-143), never taken off", via: "step:25-darkmoon-lautrec", fallback: "Allfather's Ring" }
---

::::play{#crystal-sorcerer-play}
- **The idea:** kill from a distance, and keep a strong sword for when the casts run out. Start as a **Sorcerer** with the **Sunlight Elixir**.
- **Hotbar:** catalyst and sword in the right hand, shield in the left. Spells change with the D-pad, up.
- **Positioning and defence:** keep space and roll sideways. You can't take many hits.
- **Watch out for:** spells come back only when you rest. Dying on the way to a boss costs you nothing, but arriving with no casts does.
::::

::::play{#crystal-sorcerer-play-early stage=early}
- **Hotbar:** Soul Arrow, then [Great Soul Arrow](db:spells/spell-3010) at 14 Intelligence and [Great Heavy Soul Arrow](db:spells/spell-3030) at 16.
- **In a fight:** one or two arrows as they come, then the sword. Save casts for archers and hard enemies.
- **Bosses:** cast right after each attack, from as far as the room allows. Finish by hand.
- **Watch out for:** you start with 8 Vitality. Raise it early.
::::

::::play{#crystal-sorcerer-play-mid stage=mid}
- **Hotbar:** Great Heavy Soul Arrow, Great Soul Arrow, [Homing Soulmass](db:spells/spell-3040) and [Dark Bead](db:spells/spell-3720) (16 Intelligence).
- **In a fight:** cast Homing Soulmass before a door, walk in, and let it fly.
- **Bosses:** Dark Bead throws a spread of shots, so use it **close up**, right after a swing. The wolf, the butterfly and both creatures of the Abyss resist magic: use the sword there.
- **Watch out for:** Magic Weapon doesn't work on the Hellkite Sword.
::::

::::play{#crystal-sorcerer-play-late stage=late}
- **Hotbar:** [Soul Spear](db:spells/spell-3060), [Crystal Soul Spear](db:spells/spell-3070), [Homing Crystal Soulmass](db:spells/spell-3050) and [Pursuers](db:spells/spell-3740) (32 Intelligence, 2 slots).
- **In a fight:** Soul Spears in a line, so that one goes through several enemies.
- **Bosses:** open with soulmass or Pursuers, then spears after each attack. Swap to the Tin Crystal Catalyst for a few very heavy casts.
- **Watch out for:** the white dragon, the Dark Sun and Jareel shrug off magic. Bring the Hellkite Sword or fire.
::::

::::bracket{#crystal-sorcerer-b-03-20 stage=early levels="3–20"}
- **Attributes:** Strength 11, for the Hellkite Sword in both hands. Intelligence 18. Then Vitality 16, Endurance 12.
- **Gear check:** three spells set and a sword you can swing.
::::

::::bracket{#crystal-sorcerer-b-21-45 stage=mid levels="21–45"}
- **Attributes:** Attunement 16 for a fourth slot, Intelligence 30, Vitality 21, Endurance 19.
- **Gear check:** the [Bellowing Dragoncrest Ring](db:rings/ring-115) and the [Allfather's Ring](db:rings/ring-114).
::::

::::bracket{#crystal-sorcerer-b-46-70 stage=late levels="46–70"}
- **Attributes:** Intelligence 36, Vitality 27, Endurance 23. Then start on Faith: 16.
- **Gear check:** Soul Spear learned, and the Moonlight Greatsword in the bag.
::::

::::bracket{#crystal-sorcerer-b-71-95 stage=late levels="71–95"}
- **Attributes:** Faith **25**, which the shared route needs for one covenant. Then Intelligence 44, Vitality 35.
- **Gear check:** Crystal Soul Spear and Logan's Catalyst.
::::

::::bracket{#crystal-sorcerer-b-96-120 stage=late levels="96 and up"}
- **Attributes:** Intelligence 50, Vitality 45, Endurance 33.
- **Gear check:** every slot filled with something that hurts.
::::

::::loot{#crystal-sorcerer-loot-1 from=00-setup to=06-bone-chimney}
- **Look for:** souls for Griggs. His arrows are your upgrades.
- **Equip if found:** [Hellkite Sword](db:rare-weapons/rare-211000).
- **Swap when:** you have the Intelligence for the next spell. Replace Soul Arrow first.
::::

::::loot{#crystal-sorcerer-loot-2 from=07-undercrypt to=13-darkroot-sif}
- **Look for:** rings and slots.
- **Equip if found:** [Allfather's Ring](db:rings/ring-114) (Undercrypt), Grass Crest Shield (grove), [Bellowing Dragoncrest Ring](db:rings/ring-115) (Cloister), [Dark Bead](db:spells/spell-3720) (Chasm).
- **Swap when:** never take the Bellowing ring off while you cast sorceries.
::::

::::loot{#crystal-sorcerer-loot-3 from=14-first-bell to=22-archives-1}
- **Look for:** the 40,000 souls for Soul Spear.
- **Equip if found:** a Pyromancy Flame in the spare left-hand slot. Fire needs no stats and covers enemies that resist magic.
- **Swap when:** [the boss list](db:bosses) says the boss resists magic. Set fire for that fight.
::::

::::loot{#crystal-sorcerer-loot-4 from=23-crystal-cave to=31-kalameet}
- **Look for:** slots.
- **Equip if found:** [Moonlight Greatsword](db:rare-weapons/rare-309000), [Darkmoon Seance Ring](db:rings/ring-149) for a slot. The [Dusk Crown Ring](db:rings/ring-116) is for experts.
- **Swap when:** you hold the Moonlight Greatsword in both hands and it beats the Hellkite Sword. Magic-proof enemies are the exception.
::::

::::loot{#crystal-sorcerer-loot-5 from=32-archives-2 to=41-wolf-knight}
- **Look for:** Logan's crystal spells.
- **Equip if found:** Logan's Catalyst (the chest he leaves), Tin Crystal Catalyst (hollow Logan).
- **Swap when:** you have the Intelligence. Keep both, because the Tin Crystal one halves your casts.
::::

::::loot{#crystal-sorcerer-loot-6 from=42-r2-start to=63-r4-forge}
- **Look for:** nothing new. This is where the build is at its best.
- **Equip if found:** the Tin Darkmoon Catalyst is for the achievement only.
- **Swap when:** you'd like a change.
::::

:::step{#crystal-sorcerer-griggs kind=prep priority=recommended est=5m after=03-outskirts-griggs-shop before=04-parish grants="Arrows that carry you to the middle of the game" ifSkipped="You rely on Soul Arrow and your sword for longer"}
### Buy your first set from Griggs
1. You start with **Soul Arrow**. Buy **Heavy Soul Arrow** first (2,000).
2. Save for **Great Soul Arrow** (6,000), then **Great Heavy Soul Arrow** (8,000) at 16 Intelligence.
3. Use soul items to get there. These beat any weapon upgrade for you.
4. Set the new spells at a bonfire under **Attune Magic**. You begin with 3 slots.

Leave Homing Soulmass and Soul Spear for later. They cost 60,000 together.

Done when: you've set **Great Soul Arrow** or a heavy arrow.
:::

:::step{#crystal-sorcerer-spear kind=prep priority=recommended est=6m after=21-ornstein-smough-boss before=24-new-londo grants="Your first really heavy spell" ifSkipped="You stay with Great Heavy Soul Arrow until Logan's shop"}
### Buy Soul Spear from Griggs
The cathedral fight just paid 50,000 souls.

1. Warp to **Abandoned Church** and ride the church lift down to Firelink.
2. Buy **Soul Spear** from Griggs for **40,000**. It needs **36** Intelligence, so set it as soon as you get there.
3. Don't buy the **last** thing on his list yet if Logan has already left Firelink. Once Griggs is sold out, he goes hollow.

Done when: you own **Soul Spear**.
:::
