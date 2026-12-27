---
id: frost-knight
title: "Frost Knight"
summary: "Heavy armour and an ice axe that heals as it hits. An optional build for late in the route."
online: "Leto's set, Frostborne and Terror Margin"
sources:
  - { title: "Dodge No More, FrostKnight build, by DreeMax", url: "https://www.youtube.com/watch?v=i4fzalJKwEk", patch: "Subject 2923, August 2020" }
  - { title: "FrostKnight against Riphide and the Dream Eater, by DreeMax", url: "https://www.youtube.com/watch?v=18YoXCOoxC8", patch: "Subject 2923, August 2020" }
  - { title: "Remnant Build Templates, by Cyono: Tank and Melee Vampire (traits)", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2203284254", patch: "Final patch, December 2022" }
stages:
  - { id: gather, title: "Before the axe", from: "the first hour" }
  - { id: full, title: "Full set", from: "goal:frost-knight-frostborne" }
goals:
  - id: frost-knight-terror-margin
    kind: item
    target: "[Terror Margin](db:trinkets/trk-terror-margin)"
    by: "19-homestead"
    unlocks: "Healing from melee hits, more of it as your health drops"
  - id: frost-knight-letos
    kind: item
    target: "[Leto's set](db:armour/set-leto), three pieces"
    by: "25-earth-dungeons"
    unlocks: "Less damage taken, and less the more you're hurt"
    steps: [frost-knight-earth-rolls]
  - id: frost-knight-frostborne
    kind: item
    target: "[Frostborne](db:weapons/wpn-frostborne)"
    by: "43-reisum-sites"
    unlocks: "The axe"
    steps: [frost-knight-reisum-rolls]
  - id: frost-knight-razorstone
    kind: item
    target: "[Razorstone](db:trinkets/trk-razorstone)"
    by: "52-hunt-corsus"
    unlocks: "Bleeding on melee hits"
gear:
  - slot: Melee
    tiers:
      - { stage: gather, item: "Your starting hatchet, then the [Guardian Axe](db:weapons/wpn-guardian-axe)", via: "Craft it from the second kill of Corsus's world boss", fallback: "[Scrap Hammer](db:weapons/wpn-scrap-hammer) from Rigs, 450 scrap" }
      - { stage: full, item: "[Frostborne](db:weapons/wpn-frostborne)", via: "step:43-reisum-sites-felmourn-burrow", fallback: "[Guardian Axe](db:weapons/wpn-guardian-axe): it also strikes fast" }
  - slot: Armour
    tiers:
      - { stage: gather, item: "[Scrapper set](db:armour/set-scrapper)", via: "Rigs, 1,000 scrap in all", fallback: "Your starting set" }
      - { stage: full, item: "[Leto's set](db:armour/set-leto)", via: "step:25-earth-dungeons-leto-lab", fallback: "[Scrapper set](db:armour/set-scrapper): built for close range" }
  - slot: Amulet
    tiers:
      - { stage: full, item: "[Terror Margin](db:trinkets/trk-terror-margin)", via: "step:19-homestead-collect-farmland-rings-amulet", fallback: "[Leto's Amulet](db:trinkets/trk-letos-amulet) for lighter armour, or [Twisted Idol](db:trinkets/trk-twisted-idol)" }
  - slot: Rings
    tiers:
      - { stage: full, item: "[Razorstone](db:trinkets/trk-razorstone), with [Burden of the Warlord](db:trinkets/trk-burden-of-the-warlord) or [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler)", via: "Random finds on Corsus, Reisum and Earth", fallback: "[Leech Ember](db:trinkets/trk-leech-ember), from Rhom: more healing from hits" }
  - slot: Guns and mods
    tiers:
      - { stage: gather, item: "Any two guns you like, with [Mender's Aura](db:mods/mod-menders-aura) on one", via: "step:02-earth-1-go-back-locked-room", fallback: "Your starting guns" }
      - { stage: full, item: "Any two guns with a free mod slot, holding [Mantle of Thorns](db:mods/mod-mantle-of-thorns) and [Corrosive Aura](db:mods/mod-corrosive-aura)", via: "[Gorefist](step:25-earth-dungeons-gorefist) and [Canker](step:34-corsus-dungeons-canker), then McCabe", fallback: "Mender's Aura in place of either" }
---

::::play{#frost-knight-play}
- **The idea:** stand next to the boss and keep swinging. The armour cuts the damage, the axe freezes, and every hit heals.
- **Positioning and defence:** get close and stay close. The mods reach only a short way around you. The build's own videos never dodge, but they predate a patch that weakened healing, so still step away from the biggest hits.
- **Not shown on Hell:** its videos are from the normal game. Bosses last twice as long here, so test it on an easy one first.
- **Watch out for:** the build's author names no guns. Boss weapons have fixed mods, so they can't hold the two you need.
:::variant{when="mod:extra-slots"}
**Extra slots:** wear both Burden rings with Razorstone. Add [Leto's Amulet](db:trinkets/trk-letos-amulet) as the second amulet, so the heavy armour slows you less.
:::
::::

::::play{#frost-knight-play-gather stage=gather}
- **Hotbar:** Mender's Aura on one gun and whichever damage mod you have on the other.
- **In a fight:** play with guns first. Without the axe and Terror Margin, melee is only for finishing weak enemies.
- **Bosses:** keep your distance and shoot. Step in with melee only after a big attack misses.
::::

::::play{#frost-knight-play-full stage=full}
- **Hotbar:** [Mantle of Thorns](db:mods/mod-mantle-of-thorns) on one gun, [Corrosive Aura](db:mods/mod-corrosive-aura) on the other.
- **In a fight:** switch on Mantle of Thorns, then Corrosive Aura, and swing without stopping. Mix in charged attacks, because they build Frostbite fastest. Melee hits refill both mods.
- **Bosses:** open the same way and stay on one side of the boss. Below half health, don't back off: you heal more the more you're hurt. Bosses that fly or keep away need guns, or another loadout.
::::

::::bracket{#frost-knight-b-1 stage=gather levels="First 25 trait points"}
- **Traits:** [Vigor](db:traits/trait-vigor) to 15, then [Endurance](db:traits/trait-endurance) to 10.
- **Gear check:** a gun you aim well with, Mender's Aura and Scrapper armour.
::::

::::bracket{#frost-knight-b-2 stage=gather levels="25 to 80 trait points"}
- **Traits:** Vigor to 20. Then [Mother's Blessing](db:traits/trait-mothers-blessing), [Recovery](db:traits/trait-recovery) and [Bark Skin](db:traits/trait-bark-skin) as you unlock them.
- **Gear check:** a Dragon Heart with at least five charges.
::::

::::bracket{#frost-knight-b-3 stage=full levels="80 to 160 trait points"}
- **Traits:** [Guardian's Blessing](db:traits/trait-guardians-blessing) for melee damage taken, then [Arcane Strike](db:traits/trait-arcane-strike), [Hard Charger](db:traits/trait-hard-charger) and [Warrior](db:traits/trait-warrior).
- **Gear check:** Leto's set, Frostborne, Terror Margin and both mods.
::::

::::bracket{#frost-knight-b-4 stage=full levels="160 trait points and up"}
- **Traits:** [Rapid Strike](db:traits/trait-rapid-strike), [Siphoner](db:traits/trait-siphoner), [Swiftness](db:traits/trait-swiftness), [Concentration](db:traits/trait-concentration) and [Spirit](db:traits/trait-spirit).
- **Gear check:** Frostborne at +10, Razorstone and one Burden ring.
:::variant{when="mod:trait-cap-60"}
**Higher cap:** take Vigor and Bark Skin past 20 first, then Warrior.
:::
::::

::::loot{#frost-knight-loot-1 from=00-setup to=13-restock}
- **Look for:** Lumenite and boss materials for the two mods.
- **Equip if found:** [Leto's set](db:armour/set-leto) if Research Station Alpha rolls on Earth. [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) on Earth. [Razorstone](db:trinkets/trk-razorstone) on Corsus.
- **Swap when:** nothing yet. Keep these pieces in your bag and stay with guns.
::::

::::loot{#frost-knight-loot-2 from=14-rural to=19-homestead}
- **Look for:** the three Subject 2923 pieces. This stretch is where the build comes together.
- **Equip if found:** [Terror Margin](db:trinkets/trk-terror-margin) in the farmland. [Frostborne](db:weapons/wpn-frostborne) and [Burden of the Warlord](db:trinkets/trk-burden-of-the-warlord) on Reisum.
- **Swap when:** you own Frostborne and Terror Margin. Change to melee then, even in Scrapper armour.
::::

::::loot{#frost-knight-loot-3 from=20-second-earth to=55-strongest}
- **Look for:** iron. The axe and three heavy pieces all need upgrades.
- **Equip if found:** [Razorstone](db:trinkets/trk-razorstone) on Corsus, and [Leech Ember](db:trinkets/trk-leech-ember) on Rhom until then.
- **Swap when:** a boss flies or keeps its distance. Change to a ranged loadout for that fight.
::::

:::step{#frost-knight-reisum-rolls kind=grind priority=recommended at="World Stone, Ward 13" est=1h30m after=19-homestead before=20-second-earth grants="Frostborne, before the second campaign" ifSkipped="The shared route finds it much later. Stay with guns until then" learn="hb:17-adventure#what-one-roll-holds"}
### Roll Reisum for Frostborne
1. At Ward 13's World Stone, roll **Reisum** in **Adventure** on Hell.
2. Look for **Felmourn Burrow** and follow [its step](step:43-reisum-sites-felmourn-burrow).
3. If it isn't there, tick off whatever else the roll holds and roll again.
4. Pick up [Burden of the Warlord](db:trinkets/trk-burden-of-the-warlord) if you see it.

Done when: you own Frostborne, or after about 1 hour 30 minutes you go on with the [Scrap Hammer](db:weapons/wpn-scrap-hammer).
:::

:::step{#frost-knight-earth-rolls kind=grind priority=recommended at="World Stone, Ward 13" est=1h30m after=frost-knight-reisum-rolls before=20-second-earth grants="Leto's set and Mantle of Thorns" ifSkipped="Wear Scrapper armour until the shared route reaches Leto's Lab" learn="hb:17-adventure#what-one-roll-holds"}
### Roll Earth for Leto's armour
1. Roll **Earth** in **Adventure** on Hell.
2. Look for the dungeon **Research Station Alpha** and follow [Leto's Lab](step:25-earth-dungeons-leto-lab).
3. If the dungeon is **Sunken Passage** instead, beat [Gorefist](step:25-earth-dungeons-gorefist) and have McCabe make [Mantle of Thorns](db:mods/mod-mantle-of-thorns).
4. Pick up [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) if you see it.

Done when: you own the three pieces, or after about 1 hour 30 minutes you go on in Scrapper armour.
:::
