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

::::bracket{#labyrinth-bleed-b-1 stage=early levels="First 25 trait points" after=07-undying-king}
- **Traits:** [Vigor](db:traits/trait-vigor) to 15, then [Spirit](db:traits/trait-spirit) to 10.
- **Gear check:** the Submachine Gun, Mender's Aura and Hot Shot.
::::

::::bracket{#labyrinth-bleed-b-2 stage=gather levels="25 to 70 trait points" after=13-restock}
- **Traits:** Spirit to 20, Vigor to 20, then [Endurance](db:traits/trait-endurance) to 10.
- **Gear check:** the Devastator, upgraded with your Lumenite.
::::

::::bracket{#labyrinth-bleed-b-3 stage=full levels="70 trait points and up" after=39-reisum-sites}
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
- **Equip if found:** the [Labyrinth set](db:armour/set-labyrinth) from the third sigil, and [Bloodletter's Insignia](step:38-reisum-small-magir-dirge-no-alarm) from Magir's Dirge.
- **Swap when:** you own all three Labyrinth pieces.
::::

::::note{#labyrinth-bleed-note-earth-1-go-back-locked-room for=02-earth-1-go-back-locked-room}
From here your iron goes into the **Submachine Gun**, not the Coach Gun. You keep this gun for good. Move [Mender's Aura](db:mods/mod-menders-aura) onto it.
::::

::::note{#labyrinth-bleed-note-earth-2-upgrade-gear-before-world for=03-earth-2-upgrade-gear-before-world}
The gun to take to **+5** is the **Submachine Gun**. With your next 750 scrap, buy [Hot Shot](db:mods/mod-hot-shot) from McCabe for your long gun.
::::

::::note{#labyrinth-bleed-note-earth-boss-beat-ent-singe for=04-earth-boss-beat-ent-singe}
**The Choking Hollow:** use [Hot Shot](db:mods/mod-hot-shot) if you own it. This boss burns well. **The Ash Yard:** leave it off. That one resists fire.

The Submachine Gun gets weaker past 13 m. If you can't stay that close, buy the [Hunting Rifle](db:weapons/wpn-hunting-rifle) from Rigs for 600 scrap.
::::

::::note{#labyrinth-bleed-note-earth-boss-craft-first-boss-weapon for=04-earth-boss-craft-first-boss-weapon}
Make this only if 7 Lumenite are left over afterwards. Your crossbow needs them in the swamp.
::::

::::note{#labyrinth-bleed-note-rhom-1-clear-first-dungeon for=05-rhom-1-clear-first-dungeon}
**The Iron Rift:** fast guns are the wrong tool. Bring the Coach Gun or the [Hunting Rifle](db:weapons/wpn-hunting-rifle), with [Hot Shot](db:mods/mod-hot-shot) so the boss burns between shots.

**Shackled Canyon:** leave Hot Shot off. The boss resists fire.
::::

::::note{#labyrinth-bleed-note-undying-king-restock-before-swamp for=07-undying-king-restock-before-swamp}
Hold back **7 Lumenite and 650 scrap**. The first boss in the swamp gives you the crossbow's material. Put this visit's iron into the **Submachine Gun**.
::::

::::note{#labyrinth-bleed-note-corsus-1-beat-unclean for=08-corsus-1-beat-unclean}
This kill makes your main weapon, so stay on the ground floor. The basement gives a different material.

Raise the [Devastator](db:weapons/wpn-devastator) on the same visit if you can. To +5 it takes 12 Lumenite.
::::

::::note{#labyrinth-bleed-note-corsus-1-search-mist-fen-its for=08-corsus-1-search-mist-fen-its}
**The Capillary** is the dungeon you want. Its boss gives the material for [Swarm](db:mods/mod-swarm), your second mod.
::::

::::note{#labyrinth-bleed-note-corsus-2-beat-ixillis-killing-before for=09-corsus-2-beat-ixillis-killing-before}
Use Skewer on the one you're killing and on nobody else. Leave [Swarm](db:mods/mod-swarm) at home if you own it: both resist corrosion.

:::plan
Fire Skewer again when the bleeding stops, after about 20 seconds. It keeps bleeding while it backs off.
:::
::::

::::note{#labyrinth-bleed-note-corsus-2-kill-undying-king for=09-corsus-2-kill-undying-king}
The **Submachine Gun** is for the orbs and the swarm. The crossbow's single shot is too slow for them.

:::plan
Keep Skewer full for when he gets up again.
:::
::::

::::note{#labyrinth-bleed-note-yaesha-1-search-verdant-strand for=10-yaesha-1-search-verdant-strand}
If the lost item is a [Spirit Stone](db:trinkets/trk-spirit-stone) or [Burden of the Follower](db:trinkets/trk-burden-of-the-follower), put it on. Both are your rings.
::::

::::note{#labyrinth-bleed-note-yaesha-2-beat-ravager-totem-father for=11-yaesha-2-beat-ravager-totem-father}
Bleeding works on both bosses. **The Ravager's Haunt** is the better one for you: it keeps bleeding while it's out of the arena.
::::

::::note{#labyrinth-bleed-note-ward-17-beat-dreamer-nightmare for=12-ward-17-beat-dreamer-nightmare}
**Submachine Gun** for the crowds, Skewer for him.

:::plan
In the second phase, save Skewer for the moment the chest opens.
:::
::::

::::note{#labyrinth-bleed-note-restock-set-gear-next-campaign for=13-restock-set-gear-next-campaign}
Raise the [Devastator](db:weapons/wpn-devastator) and the **Submachine Gun** first. Keep 5 Lumenite and 500 scrap for [Swarm](db:mods/mod-swarm).
::::

::::note{#labyrinth-bleed-note-rural-survive-barn-siege-rolled for=14-rural-survive-barn-siege-rolled}
Use the **Submachine Gun**. The crossbow holds one shot, and there's no time to reload it here.
::::

::::note{#labyrinth-bleed-note-reisum-1-beat-brudvaak-vargr-brudvaak for=16-reisum-1-beat-brudvaak-vargr-brudvaak}
Put Skewer on the rider. Hold [Swarm](db:mods/mod-swarm) back until he's dead: the insects pick their own target and could wear down the wolf.
::::

::::note{#labyrinth-bleed-note-reisum-2-hold-guardian-sanctum for=17-reisum-2-hold-guardian-sanctum}
Use the **Submachine Gun** only. The crossbow is far too slow for the wisps.
::::

::::note{#labyrinth-bleed-note-harsgaard-beat-harsgaard for=18-harsgaard-beat-harsgaard}
He resists bleeding, so lead with [Swarm](db:mods/mod-swarm) if you own it. Skewer is still worth firing for the hit itself.
::::

::::note{#labyrinth-bleed-note-second-corsus-beat-ixillis-both-once for=22-second-corsus-beat-ixillis-both-once}
Leave [Swarm](db:mods/mod-swarm) off: both resist corrosion. Skewer them in turn, so both bleed.

:::plan
Bleeding can kill one while you reload. Near the end, wait for it to stop on both before your last shots.
:::
::::

::::note{#labyrinth-bleed-note-earth-bosses-ent-legs-destroyed for=24-earth-bosses-ent-legs-destroyed}
Hold [Swarm](db:mods/mod-swarm) and Skewer back until the leg is broken. Damage anywhere else brings it closer to dying too early.
::::

::::note{#labyrinth-bleed-note-earth-bosses-singe-tail-whole for=24-earth-bosses-singe-tail-whole}
He resists fire, but not bleeding or corrosion. Skewer and [Swarm](db:mods/mod-swarm) both work. Aim Skewer at the chest.
::::

::::note{#labyrinth-bleed-note-earth-bosses-singe-tail-cut for=24-earth-bosses-singe-tail-cut}
Hold [Swarm](db:mods/mod-swarm) back until the tail is off. The insects don't choose where they bite, and he can die too early.
::::

::::note{#labyrinth-bleed-note-earth-dungeons-shroud for=25-earth-dungeons-shroud}
[Swarm](db:mods/mod-swarm) chases him when he teleports, up to 20 m away. Send it out as soon as he appears, if you own it.
::::

::::note{#labyrinth-bleed-note-earth-dungeons-mangler for=25-earth-dungeons-mangler}
**Once you own the crossbow and Swarm:** He resists neither of your mods. Fire Skewer when he hits a wall, and it keeps working while he's underground.
::::

::::note{#labyrinth-bleed-note-earth-dungeons-brabus for=25-earth-dungeons-brabus}
**Once you own the crossbow and Swarm:** Cover doesn't save him from [Swarm](db:mods/mod-swarm). Send it out, stay hidden, and shoot when he reloads.
::::

::::note{#labyrinth-bleed-note-earth-dungeons-splitter-riphide for=25-earth-dungeons-splitter-riphide}
**Once you own the crossbow and Swarm:** [Swarm](db:mods/mod-swarm) is your best tool: it bites many copies, and they all share one health bar.
::::

::::note{#labyrinth-bleed-note-earth-small-tale-lizzes for=26-earth-small-tale-lizzes}
Leave the [Devastator](db:weapons/wpn-devastator). It fires five bolts side by side, and one that hits a Liz hurts her. Bring the [Hunting Rifle](db:weapons/wpn-hunting-rifle) and the **Submachine Gun** with [Mender's Aura](db:mods/mod-menders-aura).
::::

::::note{#labyrinth-bleed-note-rhom-bosses-harrow for=28-rhom-bosses-harrow}
He's weak to corrosion, so [Swarm](db:mods/mod-swarm) works well.

:::plan
Fire Skewer just before he runs off. He bleeds while he's gone.
:::
::::

::::note{#labyrinth-bleed-note-rhom-dungeons-raze for=29-rhom-dungeons-raze}
**Once you own the crossbow and Swarm:** He resists fire but neither of your mods.

:::plan
Make him bleed before he dives into the pool.
:::
::::

::::note{#labyrinth-bleed-note-rhom-dungeons-scourge for=29-rhom-dungeons-scourge}
**Once you own the crossbow and Swarm:** Made for you: Skewer and [Swarm](db:mods/mod-swarm) do the work without the many small hits that call the bees. Leave the Submachine Gun holstered while he's near.
::::

::::note{#labyrinth-bleed-note-rhom-dungeons-shade-shatter for=29-rhom-dungeons-shade-shatter}
**Once you own the crossbow and Swarm:** Both resist bleeding strongly and are weak to corrosion. Lead with [Swarm](db:mods/mod-swarm) and shoot with whatever refills it.
::::

::::note{#labyrinth-bleed-note-rhom-dungeons-lost-gantry for=29-rhom-dungeons-lost-gantry}
Have [Swarm](db:mods/mod-swarm) full before you press the button. Send it out when they crowd the corridor.
::::

::::note{#labyrinth-bleed-note-corsus-bosses-unclean-pot for=31-corsus-bosses-unclean-pot}
He's weak to corrosion and resists bleeding a little, so [Swarm](db:mods/mod-swarm) comes first. You carry only 30 bolts and nothing here drops ammo: bring the **Submachine Gun** too.
::::

::::note{#labyrinth-bleed-note-corsus-bosses-iskal-queen for=31-corsus-bosses-iskal-queen}
Skewer for her, [Swarm](db:mods/mod-swarm) for her bugs. She resists corrosion, so the insects won't hurt her much.
::::

::::note{#labyrinth-bleed-note-corsus-dungeons-canker for=32-corsus-dungeons-canker}
He resists corrosion, so leave [Swarm](db:mods/mod-swarm) off.

:::plan
Fire Skewer the moment the fight starts, and again after 20 seconds.
:::
::::

::::note{#labyrinth-bleed-note-corsus-dungeons-thrall for=32-corsus-dungeons-thrall}
You need this one: [Swarm](db:mods/mod-swarm) goes on the **Submachine Gun**, in place of Mender's Aura. Until then, open with Skewer and shoot his head.
::::

::::note{#labyrinth-bleed-note-corsus-dungeons-dream-eater for=32-corsus-dungeons-dream-eater}
This fight asks for damage over time. Skewer is enough, and [Swarm](db:mods/mod-swarm) helps if you own it.

:::plan
Hold Skewer until just above two thirds health, then again at one third. The real one is the one that bleeds.
:::
::::

::::note{#labyrinth-bleed-note-corsus-dungeons-barbed-terror for=32-corsus-dungeons-barbed-terror}
It resists corrosion, so leave [Swarm](db:mods/mod-swarm) off. It never moves, so Skewer is easy to land. You carry only 30 bolts, so bring the **Submachine Gun** for the rest.
::::

::::note{#labyrinth-bleed-note-corsus-dungeons-circlet-hatchery-no-wisps for=32-corsus-dungeons-circlet-hatchery-no-wisps}
[Evocation](db:traits/trait-evocation) is your best trait: 15% more mod damage. Use the **Submachine Gun** for the wisps, and put your next points here.
::::

::::note{#labyrinth-bleed-note-corsus-dungeons-kill-margosh for=32-corsus-dungeons-kill-margosh}
Open with Skewer. He bleeds while he's underground.
::::

::::note{#labyrinth-bleed-note-cryptolith-first-sigil for=33-cryptolith-first-sigil}
[Concentration](db:traits/trait-concentration) is one of your traits: your mods last longer.
::::

::::note{#labyrinth-bleed-note-yaesha-bosses-ravager-fought for=34-yaesha-bosses-ravager-fought}
Skewer and [Swarm](db:mods/mod-swarm) are what this fight wants.

:::plan
Fire Skewer just before it leaps out, and keep Swarm for the riders.
:::
::::

::::note{#labyrinth-bleed-note-yaesha-bosses-ravager-sung-sleep for=34-yaesha-bosses-ravager-sung-sleep}
Take the [Hunting Rifle](db:weapons/wpn-hunting-rifle) for the bells. The [Devastator](db:weapons/wpn-devastator) has to reload after every shot, and that costs you the song.
::::

::::note{#labyrinth-bleed-note-yaesha-bosses-totem-father for=34-yaesha-bosses-totem-father}
Skewer him, then break rods and stay behind pillars while he bleeds.
::::

::::note{#labyrinth-bleed-note-yaesha-bosses-totem-father-totem-red for=34-yaesha-bosses-totem-father-totem-red}
The [Devastator](db:weapons/wpn-devastator) reaches 20 m, the Submachine Gun only 13. Use the crossbow, or the [Hunting Rifle](db:weapons/wpn-hunting-rifle) if he's further off.
::::

::::note{#labyrinth-bleed-note-yaesha-dungeons-warden for=35-yaesha-dungeons-warden}
**Once you own Swarm:** **Submachine Gun** on the bells, [Swarm](db:mods/mod-swarm) on the soldiers, Skewer on him.
::::

::::note{#labyrinth-bleed-note-yaesha-dungeons-onslaught for=35-yaesha-dungeons-onslaught}
He keeps bleeding while he's gone.

:::plan
Fire Skewer right after his swipe.
:::
::::

::::note{#labyrinth-bleed-note-yaesha-dungeons-stormcaller for=35-yaesha-dungeons-stormcaller}
**Once you own Swarm:** Send out [Swarm](db:mods/mod-swarm) when the soldiers arrive. Keep Skewer for him.

:::plan
Fire it as he floats up. He hangs still, and you can run while he bleeds.
:::
::::

::::note{#labyrinth-bleed-note-yaesha-dungeons-scald-sear for=35-yaesha-dungeons-scald-sear}
Don't use [Swarm](db:mods/mod-swarm) while both live. The insects pick their own target, and the one on foot must not be hurt yet. Use Skewer on the one that flies.
::::

::::note{#labyrinth-bleed-note-reisum-dungeons-brudvaak-vargr-vargr-first for=37-reisum-dungeons-brudvaak-vargr-vargr-first}
Skewer the wolf as she surfaces: she bleeds under the snow. Hold [Swarm](db:mods/mod-swarm) back while the rider's bar is the lower one.
::::

::::note{#labyrinth-bleed-note-reisum-dungeons-tian for=37-reisum-dungeons-tian}
**Once you own Swarm:** He resists bleeding, so lead with [Swarm](db:mods/mod-swarm). It also takes care of the Blademaster.
::::

::::note{#labyrinth-bleed-note-reisum-dungeons-obryk for=37-reisum-dungeons-obryk}
**Once you own Swarm:** [Swarm](db:mods/mod-swarm) finds him behind his snow screen. Send it in and stay back.
::::

::::note{#labyrinth-bleed-note-reisum-dungeons-ikro for=37-reisum-dungeons-ikro}
**Once you own Swarm:** Keep [Swarm](db:mods/mod-swarm) for his helpers, and Skewer for him when they're dead.
::::

::::note{#labyrinth-bleed-note-reisum-dungeons-erfor for=37-reisum-dungeons-erfor}
**Once you own Swarm:** He resists bleeding. Use [Swarm](db:mods/mod-swarm) on him, and again on the moles.
::::

::::note{#labyrinth-bleed-note-reisum-small-magir-dirge-no-alarm for=38-reisum-small-magir-dirge-no-alarm}
The [Bloodletter's Insignia](db:trinkets/trk-bloodletters-insignia) is for you: your bleeding heals you. For the totems, take the [Hunting Rifle](db:weapons/wpn-hunting-rifle) instead of the crossbow.
::::

::::note{#labyrinth-bleed-note-reisum-sites-free-krall-child for=39-reisum-sites-free-krall-child}
Take [Siphoner](db:traits/trait-siphoner) if you wear Bloodletter's Insignia.
::::

::::note{#labyrinth-bleed-note-combat-traits-weak-spots-armour-statuses for=43-combat-traits-weak-spots-armour-statuses}
[Tormentor](db:traits/trait-tormentor) makes your bleeding last longer, so start with that one. [Hot Shot](db:mods/mod-hot-shot) on the **Submachine Gun** is the quick way.
::::

::::note{#labyrinth-bleed-note-full-upgrades-boss-weapon-5 for=44-full-upgrades-boss-weapon-5}
Make it the [Devastator](db:weapons/wpn-devastator). If you can spare 30 more Lumenite and a Simulacrum, take it to +10.
::::

::::note{#labyrinth-bleed-note-hunt-rhom-rhom-rings-amulets for=46-hunt-rhom-rhom-rings-amulets}
The [Galenic Charm](db:trinkets/trk-galenic-charm) helps both your mods. Skip this hunt if you already own the Razorwire Necklace.
::::

::::note{#labyrinth-bleed-note-hunt-yaesha-yaesha-rings-amulets for=48-hunt-yaesha-yaesha-rings-amulets}
Both your rings are here: [Spirit Stone](db:trinkets/trk-spirit-stone) and [Burden of the Follower](db:trinkets/trk-burden-of-the-follower). Stop when you have them.
::::

::::note{#labyrinth-bleed-note-hunt-reisum-reisum-rings-amulets for=49-hunt-reisum-reisum-rings-amulets}
The [Razorwire Necklace](db:trinkets/trk-razorwire-necklace) is your amulet: half as much bleeding damage again.
::::

:::step{#labyrinth-bleed-corsus-rolls kind=grind priority=recommended at="World Stone, Ward 13" est=1h30m after=13-restock before=14-rural grants="Swarm, the build's second source of damage" ifSkipped="Use Mender's Aura on the Submachine Gun until the shared route beats the Thrall" learn="hb:14-adventure#what-one-roll-holds"}
### Roll Corsus for Swarm
1. At Ward 13's World Stone, roll **Corsus** in **Adventure** on Apocalypse.
2. Look for the dungeon **The Capillary**. It leads to **Musk Forge** and [the Thrall](step:32-corsus-dungeons-thrall).
3. Take the material to McCabe for [Swarm](db:mods/mod-swarm).
4. If the dungeon isn't there, tick off whatever else the roll holds and roll again.

Done when: you own Swarm, or after about 1 hour 30 minutes you go on with Mender's Aura.
:::
