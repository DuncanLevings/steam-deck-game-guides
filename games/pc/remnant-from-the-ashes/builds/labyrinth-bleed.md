---
id: labyrinth-bleed
title: "Labyrinth Bleed"
summary: "A crossbow and a swarm that wear bosses down from range. For bosses that punish melee."
online: "The Labyrinth set and Swarm"
sources:
  - { title: "Remnant Build Templates, by Cyono: Damage Over Time", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2203284254", patch: "Final patch, December 2022" }
stages:
  - { id: early, title: "Before the crossbow", from: "the first hour" }
  - { id: gather, title: "Devastator and Swarm", from: "goal:labyrinth-bleed-devastator" }
  - { id: full, title: "Labyrinth set", from: "goal:labyrinth-bleed-set" }
goals:
  - id: labyrinth-bleed-devastator
    kind: item
    target: "[Devastator](db:weapons/wpn-devastator)"
    by: "08-corsus-1"
    unlocks: "Its built-in mod makes enemies bleed"
  - id: labyrinth-bleed-swarm
    kind: item
    target: "[Swarm](db:mods/mod-swarm)"
    by: "32-corsus-dungeons"
    unlocks: "Insects that hunt enemies on their own"
    steps: [labyrinth-bleed-corsus-rolls]
  - id: labyrinth-bleed-set
    kind: item
    target: "[Labyrinth set](db:armour/set-labyrinth), three pieces"
    by: "33-cryptolith"
    unlocks: "More weapon mod damage, and some mod power back on each use"
gear:
  - slot: Long gun
    tiers:
      - { stage: early, item: "[Coach Gun](db:weapons/wpn-coach-gun)", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Hunting Rifle](db:weapons/wpn-hunting-rifle) from Rigs, 600 scrap" }
      - { stage: gather, item: "[Devastator](db:weapons/wpn-devastator)", via: "step:08-corsus-1-beat-unclean", fallback: "Your best long gun with any damage mod" }
  - slot: Hand gun
    tiers:
      - { stage: early, item: "[Submachine Gun](db:weapons/wpn-submachine-gun) with [Mender's Aura](db:mods/mod-menders-aura)", via: "step:02-earth-1-go-back-locked-room", fallback: "Your starting Repeater Pistol" }
      - { stage: gather, item: "[Submachine Gun](db:weapons/wpn-submachine-gun) with [Swarm](db:mods/mod-swarm)", via: "step:32-corsus-dungeons-thrall", fallback: "Submachine Gun with Mender's Aura" }
  - slot: Armour
    tiers:
      - { stage: early, item: "[Cultist set](db:armour/set-cultist)", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Scrapper set](db:armour/set-scrapper) from Rigs" }
      - { stage: full, item: "[Labyrinth set](db:armour/set-labyrinth)", via: "step:33-cryptolith-third-sigil", fallback: "[Cultist set](db:armour/set-cultist)" }
  - slot: Amulet
    tiers:
      - { stage: gather, item: "[Razorwire Necklace](db:trinkets/trk-razorwire-necklace) for the crossbow's bleed", via: "Random find on Reisum", fallback: "[Galenic Charm](db:trinkets/trk-galenic-charm), from Rhom: helps both mods" }
  - slot: Rings
    tiers:
      - { stage: gather, item: "[Spirit Stone](db:trinkets/trk-spirit-stone) and [Burden of the Follower](db:trinkets/trk-burden-of-the-follower)", via: "Random finds on Yaesha", fallback: "[Bloodletter's Insignia](db:trinkets/trk-bloodletters-insignia), from Magir's Dirge: bleeding enemies heal you" }
---

::::play{#labyrinth-bleed-play}
- **The idea:** weapon mods do the killing. Put bleeding and insects on the target, then stay alive while they work.
- **Positioning and defence:** keep far away, behind cover when there is some. You don't need to see the target while the damage runs.
- **Watch out for:** Burden of the Follower makes both guns fire more slowly. The Devastator holds one shot, so make each one count.
:::variant{when="mod:extra-slots"}
**Extra slots:** wear [Bloodletter's Insignia](db:trinkets/trk-bloodletters-insignia) as the third ring, and both the [Razorwire Necklace](db:trinkets/trk-razorwire-necklace) and the [Galenic Charm](db:trinkets/trk-galenic-charm).
:::
::::

::::play{#labyrinth-bleed-play-early stage=early}
- **Hotbar:** Mender's Aura on one gun, [Hot Shot](db:mods/mod-hot-shot) from McCabe on the other.
- **In a fight:** shoot from range and use your mods whenever they're full. They refill from the damage you do.
- **Bosses:** open with Hot Shot, then heal in Mender's Aura between attacks.
::::

::::play{#labyrinth-bleed-play-gather stage=gather}
- **Hotbar:** Skewer, built into the [Devastator](db:weapons/wpn-devastator). [Swarm](db:mods/mod-swarm) on the Submachine Gun.
- **In a fight:** send Swarm out as a group arrives. Clean up with the Submachine Gun, which also refills Swarm.
- **Bosses:** land Skewer first, so the target bleeds. Then use Swarm and keep shooting to refill both. Fire Skewer again when the bleeding stops, after about 20 seconds.
::::

::::play{#labyrinth-bleed-play-full stage=full}
- **Hotbar:** the same two mods. The armour makes both hit harder.
- **In a fight:** Swarm for groups. Save Skewer for anything that survives it.
- **Bosses:** Skewer, Swarm, then dodge and shoot until Skewer is ready again. Bosses that run around suit this best, because the damage follows them.
::::

::::bracket{#labyrinth-bleed-b-1 stage=early levels="First 25 trait points"}
- **Traits:** [Vigor](db:traits/trait-vigor) to 15, then [Spirit](db:traits/trait-spirit) to 10.
- **Gear check:** the Submachine Gun, Mender's Aura and Hot Shot.
::::

::::bracket{#labyrinth-bleed-b-2 stage=gather levels="25 to 70 trait points"}
- **Traits:** Spirit to 20, Vigor to 20, then [Endurance](db:traits/trait-endurance) to 10.
- **Gear check:** the Devastator, upgraded with your Lumenite.
::::

::::bracket{#labyrinth-bleed-b-3 stage=full levels="70 trait points and up"}
- **Traits:** [Evocation](db:traits/trait-evocation), then [Concentration](db:traits/trait-concentration), then [Siphoner](db:traits/trait-siphoner) if you wear Bloodletter's Insignia.
- **Gear check:** the Labyrinth set, Swarm, Spirit Stone and Burden of the Follower.
:::variant{when="mod:trait-cap-60"}
**Higher cap:** Evocation past 20 first, then Spirit.
:::
::::

::::loot{#labyrinth-bleed-loot-1 from=00-setup to=07-undying-king}
- **Look for:** Lumenite. The crossbow takes 7 to make, and more to upgrade.
- **Equip if found:** [Submachine Gun](db:weapons/wpn-submachine-gun) from Ward 13, and [Galenic Charm](db:trinkets/trk-galenic-charm) on Rhom.
- **Swap when:** nothing better appears before Corsus.
::::

::::loot{#labyrinth-bleed-loot-2 from=08-corsus-1 to=13-restock}
- **Look for:** the crossbow's material and the first of the build's rings.
- **Equip if found:** [Devastator](db:weapons/wpn-devastator) from Corsus's first boss. [Spirit Stone](db:trinkets/trk-spirit-stone) and [Burden of the Follower](db:trinkets/trk-burden-of-the-follower) on Yaesha.
- **Swap when:** you've made the Devastator. It replaces your long gun at once.
::::

::::loot{#labyrinth-bleed-loot-3 from=14-rural to=32-corsus-dungeons}
- **Look for:** weapon mod damage and mod power.
- **Equip if found:** [Razorwire Necklace](db:trinkets/trk-razorwire-necklace) on Reisum, and [Swarm](db:mods/mod-swarm) once you beat the Thrall.
- **Swap when:** Swarm is made. Move Mender's Aura off the Submachine Gun.
::::

::::loot{#labyrinth-bleed-loot-4 from=33-cryptolith to=50-strongest}
- **Look for:** the last pieces.
- **Equip if found:** the [Labyrinth set](db:armour/set-labyrinth) from the third sigil, and [Bloodletter's Insignia](db:trinkets/trk-bloodletters-insignia) from Magir's Dirge.
- **Swap when:** you own all three Labyrinth pieces.
::::

:::step{#labyrinth-bleed-corsus-rolls kind=grind priority=recommended at="World Stone, Ward 13" est=1h30m after=13-restock before=14-rural grants="Swarm, the build's second source of damage" ifSkipped="Use Mender's Aura on the Submachine Gun until the shared route beats the Thrall" learn="hb:14-adventure#what-one-roll-holds"}
### Roll Corsus for Swarm
1. At Ward 13's World Stone, roll **Corsus** in **Adventure** on Apocalypse.
2. Look for the dungeon **The Capillary**. It leads to **Musk Forge** and [the Thrall](step:32-corsus-dungeons-thrall).
3. Take the material to McCabe for [Swarm](db:mods/mod-swarm).
4. If the dungeon isn't there, tick off whatever else the roll holds and roll again.

Done when: you own Swarm, or after about 1 hour 30 minutes you go on with Mender's Aura.
:::
