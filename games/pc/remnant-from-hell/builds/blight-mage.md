---
id: blight-mage
title: "Blight Mage"
summary: "Rot and explosions that keep working while you hide. The main build of this route."
online: "The Labyrinth set, Blightmaker and Ashen Mangrove"
sources:
  - { title: "Blight Mage, by Bolt Jamison", url: "https://www.youtube.com/watch?v=PrbEETLpopA", patch: "From Hell, August 2022" }
  - { title: "Remnant Build Templates, by Cyono: Damage Over Time (traits)", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2203284254", patch: "Base game, December 2022" }
stages:
  - { id: early, title: "Before the first slivers", from: "the first hour" }
  - { id: gather, title: "Blightmaker and Mangrove", from: "goal:blight-mage-blightmaker" }
  - { id: full, title: "Labyrinth set", from: "goal:blight-mage-set" }
goals:
  - id: blight-mage-blightmaker
    kind: item
    target: "[Blightmaker](db:weapons/wpn-blightmaker)"
    by: "04-earth-boss"
    unlocks: "Putrid Fumes, the darts the build is made of"
  - id: blight-mage-cryogen
    kind: item
    target: "[Cryogen Blast](db:trinkets/trk-cryogen-blast)"
    by: "05-rhom-1"
    unlocks: "Your explosions also freeze"
  - id: blight-mage-mangrove
    kind: item
    target: "[Ashen Mangrove](db:weapons/wpn-ashen-mangrove)"
    by: "08-corsus-1"
    unlocks: "Splinter, which makes enemies stumble and take more Rot damage"
  - id: blight-mage-set
    kind: item
    target: "[Labyrinth set](db:armour/set-labyrinth), three pieces"
    by: "35-cryptolith"
    unlocks: "50% more weapon mod damage, and some mod power back on each use"
gear:
  - slot: Long gun
    tiers:
      - { stage: early, item: "[Coach Gun](db:weapons/wpn-coach-gun)", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Hunting Rifle](db:weapons/wpn-hunting-rifle) from Rigs, 600 scrap" }
      - { stage: gather, item: "[Ashen Mangrove](db:weapons/wpn-ashen-mangrove)", via: "step:08-corsus-1-buy-ashen-mangrove", fallback: "Your best long gun with [Mender's Aura](db:mods/mod-menders-aura)" }
  - slot: Hand gun
    tiers:
      - { stage: early, item: "[Submachine Gun](db:weapons/wpn-submachine-gun)", via: "step:02-earth-1-go-back-locked-room", fallback: "Your starting Repeater Pistol" }
      - { stage: gather, item: "[Blightmaker](db:weapons/wpn-blightmaker)", via: "step:04-earth-boss-buy-blightmaker", fallback: "Submachine Gun" }
  - slot: Melee
    tiers:
      - { stage: early, item: "Your starting hatchet", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "Scrap Sword from Rigs, 450 scrap" }
      - { stage: full, item: "[Butcher's Flail](db:weapons/wpn-butchers-flail)", via: "step:33-corsus-bosses-unclean-pot", fallback: "Any melee weapon you like. This build hardly uses it" }
  - slot: Armour
    tiers:
      - { stage: early, item: "[Cultist set](db:armour/set-cultist)", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Scrapper set](db:armour/set-scrapper) from Rigs" }
      - { stage: full, item: "[Labyrinth set](db:armour/set-labyrinth)", via: "step:35-cryptolith-third-sigil", fallback: "[Cultist set](db:armour/set-cultist)" }
  - slot: Amulet
    tiers:
      - { stage: gather, item: "[Cryogen Blast](db:trinkets/trk-cryogen-blast)", via: "step:05-rhom-1-buy-cryogen-blast", fallback: "[Galenic Charm](db:trinkets/trk-galenic-charm), from Rhom" }
  - slot: Rings
    tiers:
      - { stage: gather, item: "[Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) and [Braided Thorns](db:trinkets/trk-braided-thorns)", via: "Random find on Earth, and [the cult hearts](step:26-earth-small-cult-root-breaking-hearts)", fallback: "[Spirit Stone](db:trinkets/trk-spirit-stone), from Yaesha: also the better ring for clearing dungeons" }
---

::::play{#blight-mage-play}
- **The idea:** weapon mods do the killing. Splinter opens a target up, then Putrid Fumes covers it and the ground around it in Rot.
- **Positioning and defence:** stay about 10 to 15 m away and keep moving. The clouds work while you're behind cover. Your own fumes don't hurt you.
- **Watch out for:** don't wear Burden of the Follower with this build. Its creator advises against it. Bosses with one small weak spot suit a precise gun better.
:::variant{when="mod:extra-slots"}
**Extra slots:** wear [Spirit Stone](db:trinkets/trk-spirit-stone) as the third ring and the [Galenic Charm](db:trinkets/trk-galenic-charm) as the second amulet.
:::
::::

::::play{#blight-mage-play-early stage=early}
- **Hotbar:** [Mender's Aura](db:mods/mod-menders-aura) on one gun. Buy [Hot Shot](db:mods/mod-hot-shot) for the other when scrap allows.
- **In a fight:** shoot from range and use your mods whenever they're full. They refill from the damage you do.
- **Bosses:** open with Hot Shot, then heal in Mender's Aura between attacks. Save every Dark Sliver.
::::

::::play{#blight-mage-play-gather stage=gather}
- **Hotbar:** Putrid Fumes on the [Blightmaker](db:weapons/wpn-blightmaker). Splinter on the [Ashen Mangrove](db:weapons/wpn-ashen-mangrove). Until you own the Mangrove, keep Mender's Aura on your long gun.
- **In a fight:** put darts where the group will walk, then back off. Use the Mangrove on whatever gets close.
- **Bosses:** fire Splinter first, then all your darts. Shoot the Blightmaker to refill them, and repeat when Splinter is ready.
- **Healing:** both guns have fixed mods, so you lose Mender's Aura. Carry more Bloodwort.
::::

::::play{#blight-mage-play-full stage=full}
- **Hotbar:** the same two mods. The armour makes both hit half as hard again.
- **In a fight:** a dart or two is enough for most groups. Swap Burden of the Gambler for Spirit Stone in long dungeons.
- **Bosses:** Splinter, darts, dodge, shoot. Frost from Cryogen Blast slows them, which makes every attack easier to read.
::::

::::bracket{#blight-mage-b-1 stage=early levels="First 25 trait points"}
- **Traits:** [Vigor](db:traits/trait-vigor) to 15, then [Spirit](db:traits/trait-spirit) to 10.
- **Gear check:** the Submachine Gun and Mender's Aura.
::::

::::bracket{#blight-mage-b-2 stage=gather levels="25 to 70 trait points"}
- **Traits:** Spirit to 20, Vigor to 20, then [Endurance](db:traits/trait-endurance) to 10.
- **Gear check:** the Blightmaker and Ashen Mangrove at +5, once Lumenite allows.
::::

::::bracket{#blight-mage-b-3 stage=full levels="70 trait points and up"}
- **Traits:** [Evocation](db:traits/trait-evocation) for mod damage. Then [Executioner](db:traits/trait-executioner) and [Kingslayer](db:traits/trait-kingslayer), because both rings raise critical hits.
- **Where this list comes from:** the video names no traits. This is a sourced list for a similar mod build, with the two critical traits added.
- **Gear check:** the Labyrinth set, both guns at +10, Cryogen Blast and both rings.
:::variant{when="mod:trait-cap-60"}
**Higher cap:** Evocation past 20 first, then Spirit.
:::
::::

::::loot{#blight-mage-loot-1 from=00-setup to=07-undying-king}
- **Look for:** Dark Slivers and Lumenite. Spend neither on anything else.
- **Equip if found:** [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) on Earth, [Braided Thorns](db:trinkets/trk-braided-thorns) if Marrow Pass rolls, [Galenic Charm](db:trinkets/trk-galenic-charm) on Rhom until you own Cryogen Blast.
- **Swap when:** you buy the Blightmaker. It replaces the Submachine Gun once it's at +2 or +3.
::::

::::loot{#blight-mage-loot-2 from=08-corsus-1 to=13-restock}
- **Look for:** Lumenite. Two boss guns need a lot of it.
- **Equip if found:** [Spirit Stone](db:trinkets/trk-spirit-stone) on Yaesha.
- **Swap when:** you buy the Ashen Mangrove, as soon as it's close to your old gun's level.
::::

::::loot{#blight-mage-loot-3 from=14-rural to=34-corsus-dungeons}
- **Look for:** the missing ring, while you roll Earth.
- **Equip if found:** Burden of the Gambler and Braided Thorns.
- **Swap when:** you own both rings. Keep Spirit Stone in your bag for dungeons.
::::

::::loot{#blight-mage-loot-4 from=35-cryptolith to=55-strongest}
- **Look for:** nothing more. The set completes the build.
- **Equip if found:** the [Labyrinth set](db:armour/set-labyrinth) from the third sigil.
- **Swap when:** you own all three pieces and have raised them near your old armour.
::::
