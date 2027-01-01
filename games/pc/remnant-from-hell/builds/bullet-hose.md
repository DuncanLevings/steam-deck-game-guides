---
id: bullet-hose
title: "Bullet Hose"
summary: "Two automatic guns and armour that gives bullets back. Easy to put together on Earth, so it's the build to start with."
online: "The Bandit set and the Chicago Typewriter"
sources:
  - { title: "You ARE the Doomsday Prepper, by Violent Orange", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2142291916", patch: "Swamps of Corsus, July 2020" }
  - { title: "Remnant Build Templates, by Cyono", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2203284254", patch: "Final patch, December 2022" }
stages:
  - { id: early, title: "Starting guns", from: "the first hour" }
  - { id: full, title: "Bandit set", from: "goal:bullet-hose-bandit" }
goals:
  - id: bullet-hose-smg
    kind: item
    target: "[Submachine Gun](db:weapons/wpn-submachine-gun)"
    by: "02-earth-1"
    unlocks: "Your second gun for the whole build"
  - id: bullet-hose-bandit
    kind: item
    target: "[Bandit set](db:armour/set-bandit), three pieces"
    by: "27-earth-sites"
    unlocks: "A 40% chance to get back each bullet that hits, and 25% more maximum ammo"
    steps: [bullet-hose-earth-rolls]
  - id: bullet-hose-typewriter
    kind: item
    target: "[Chicago Typewriter](db:weapons/wpn-chicago-typewriter)"
    by: "26-earth-small"
    unlocks: "The main gun"
    steps: [bullet-hose-earth-rolls]
gear:
  - slot: Long gun
    tiers:
      - { stage: early, item: "[Coach Gun](db:weapons/wpn-coach-gun)", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Hunting Rifle](db:weapons/wpn-hunting-rifle) from Rigs, 600 scrap" }
      - { stage: full, item: "[Chicago Typewriter](db:weapons/wpn-chicago-typewriter) with [Hot Shot](db:mods/mod-hot-shot)", via: "step:26-earth-small-tale-lizzes", fallback: "[Assault Rifle](db:weapons/wpn-assault-rifle), from [the Supply Run](step:26-earth-small-supply-run)" }
  - slot: Hand gun
    tiers:
      - { stage: early, item: "[Submachine Gun](db:weapons/wpn-submachine-gun)", via: "step:02-earth-1-go-back-locked-room", fallback: "Your starting Repeater Pistol" }
      - { stage: full, item: "[Submachine Gun](db:weapons/wpn-submachine-gun) with [Mender's Aura](db:mods/mod-menders-aura)", via: "step:02-earth-1-go-back-locked-room", fallback: "[Machine Pistol](db:weapons/wpn-machine-pistol), from Ward Prime" }
  - slot: Melee
    tiers:
      - { stage: early, item: "Your starting hatchet", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "Scrap Sword from Rigs, 450 scrap" }
      - { stage: full, item: "[Scrap Sword](db:weapons/wpn-scrap-sword)", via: "step:13-restock-buy-starting-kits", fallback: "Your starting hatchet" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your starting Cultist set", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Scrapper set](db:armour/set-scrapper) from Rigs, 1,000 scrap in all" }
      - { stage: full, item: "[Bandit set](db:armour/set-bandit)", via: "step:27-earth-sites-trade-watch-brabus", fallback: "[Scrapper set](db:armour/set-scrapper)" }
  - slot: Amulet
    tiers:
      - { stage: full, item: "[Gunslinger's Charm](db:trinkets/trk-gunslingers-charm)", via: "Random find on Earth", fallback: "[Heart of Darkness](db:trinkets/trk-heart-of-darkness): more damage, but healing leaves you fragile" }
  - slot: Rings
    tiers:
      - { stage: full, item: "[Gunslinger's Ring](db:trinkets/trk-gunslingers-ring) and [Stockpile Circlet](db:trinkets/trk-stockpile-circlet)", via: "Random finds on Earth", fallback: "[Stone of Balance](db:trinkets/trk-stone-of-balance), from Yaesha" }
---

::::play{#bullet-hose-play}
- **The idea:** hold the trigger. Fast guns get the most from armour that returns bullets, and you can fight from a safe distance.
- **Positioning and defence:** stay at close to middle range, where both guns hit hardest. Dodge sideways and keep moving. This armour won't save you from a big hit.
- **Watch out for:** the refund only works on bullets that hit. Stop firing when the target runs behind something. Hell has far bigger crowds, so carry an Ammo Box for long fights.
- **When to move on:** this is the starter. Change to the [Blight Mage](hb:22-builds#picking-one) as its guns arrive. Nobody we found shows this build on Hell.
:::variant{when="mod:extra-slots"}
**Extra slots:** add [Stone of Balance](db:trinkets/trk-stone-of-balance) as the third ring. [Heart of Darkness](db:trinkets/trk-heart-of-darkness) can be the second amulet once you rarely need to heal.
:::
::::

::::play{#bullet-hose-play-early stage=early}
- **Hotbar:** [Mender's Aura](db:mods/mod-menders-aura) on the long gun until you own the Submachine Gun, then move it there. Buy [Hot Shot](db:mods/mod-hot-shot) from McCabe for the long gun.
- **In a fight:** drop single enemies with the long gun. Use the fast gun when a group comes close.
- **Bosses:** switch on Hot Shot as the fight opens, and stand in Mender's Aura when you need health. Kill the boss's helpers with the fast gun.
::::

::::play{#bullet-hose-play-full stage=full}
- **Hotbar:** Hot Shot on the [Chicago Typewriter](db:weapons/wpn-chicago-typewriter), Mender's Aura on the [Submachine Gun](db:weapons/wpn-submachine-gun).
- **In a fight:** Submachine Gun for ordinary enemies. Save the Typewriter for the big ones.
- **Bosses:** use Hot Shot, then hold down the Typewriter's trigger. It gets more accurate the longer you fire. Later, [Song of Swords](db:mods/mod-song-of-swords) can replace Hot Shot for more damage.
::::

::::bracket{#bullet-hose-b-1 stage=early levels="First 20 trait points" after=04-earth-boss}
- **Traits:** [Vigor](db:traits/trait-vigor) to 10, then [Endurance](db:traits/trait-endurance) to 5, then the rest of Vigor.
- **Gear check:** the Submachine Gun, Mender's Aura and Hot Shot.
::::

::::bracket{#bullet-hose-b-2 stage=early levels="20 to 50 trait points" after=12-ward-17}
- **Traits:** [Quick Hands](db:traits/trait-quick-hands) from Earth's world boss to 20. Then [Spirit](db:traits/trait-spirit), to use mods more often.
- **Gear check:** the Bandit set, or Scrapper armour upgraded as far as your iron allows.
::::

::::bracket{#bullet-hose-b-3 stage=full levels="50 trait points and up" after=48-full-upgrades}
- **Traits:** [Handling](db:traits/trait-handling) and [Trigger Happy](db:traits/trait-trigger-happy) as soon as you unlock them. Then [Executioner](db:traits/trait-executioner) and [Kingslayer](db:traits/trait-kingslayer).
- **Gear check:** Typewriter and Submachine Gun as high as your materials allow. A gun at +20 is what unlocks Trigger Happy.
:::variant{when="mod:trait-cap-60"}
**Higher cap:** once Vigor is at 20, take Trigger Happy past 20 first. It suits both guns at all times.
:::
::::

::::loot{#bullet-hose-loot-1 from=00-setup to=04-earth-boss}
- **Look for:** anything that fires fast.
- **Equip if found:** [Submachine Gun](db:weapons/wpn-submachine-gun) from the locked room in Ward 13. [Gunslinger's Charm](db:trinkets/trk-gunslingers-charm), [Gunslinger's Ring](db:trinkets/trk-gunslingers-ring) and [Stockpile Circlet](db:trinkets/trk-stockpile-circlet) are random finds here.
- **Swap when:** you own the Submachine Gun. It replaces the pistol at once.
::::

::::loot{#bullet-hose-loot-2 from=05-rhom-1 to=13-restock}
- **Look for:** scrap and iron for two guns.
- **Equip if found:** [Stone of Balance](db:trinkets/trk-stone-of-balance) on Yaesha, in place of the Stockpile Circlet.
- **Swap when:** you own the Bandit set and the Typewriter, from the Earth rolls at the start of this stretch.
::::

::::loot{#bullet-hose-loot-3 from=14-rural to=55-strongest}
- **Look for:** missing pieces while you roll Earth.
- **Equip if found:** [Heart of Darkness](step:34-corsus-dungeons-fetid-pools) from the Fetid Pools, and [Song of Swords](step:38-yaesha-dungeons-warden) once you have the Warden's material.
- **Swap when:** a boss punishes standing in the open. Change to another loadout for that fight.
::::

::::note{#bullet-hose-note-earth-1-go-back-locked-room for=02-earth-1-go-back-locked-room}
From here your iron goes into the **Submachine Gun**, not the Coach Gun. You keep this gun for good. Move [Mender's Aura](db:mods/mod-menders-aura) onto it.
::::

::::note{#bullet-hose-note-earth-2-upgrade-gear-before-world for=03-earth-2-upgrade-gear-before-world}
The gun to take to **+5** is the **Submachine Gun**. With your next 750 scrap, buy [Hot Shot](db:mods/mod-hot-shot) from McCabe for your long gun.
::::

::::note{#bullet-hose-note-earth-boss-beat-ent-singe for=04-earth-boss-beat-ent-singe}
**The Choking Hollow:** use [Hot Shot](db:mods/mod-hot-shot) if you own it. This boss burns well. **The Ash Yard:** leave it off. That one resists fire.

The Submachine Gun gets weaker past 13 m. If you can't stay that close, buy the [Hunting Rifle](db:weapons/wpn-hunting-rifle) from Rigs for 600 scrap.
::::

::::note{#bullet-hose-note-earth-boss-craft-first-boss-weapon for=04-earth-boss-craft-first-boss-weapon}
None of these is for you. A boss gun has its own fixed mod, so it can't hold [Hot Shot](db:mods/mod-hot-shot) or [Mender's Aura](db:mods/mod-menders-aura). Make it when you have Lumenite to spare, and don't spend any raising it.
::::

::::note{#bullet-hose-note-earth-boss-buy-blightmaker for=04-earth-boss-buy-blightmaker}
If you mean to stay with your automatic guns, skip this and keep the slivers. Its mod is fixed, so it can't hold [Mender's Aura](db:mods/mod-menders-aura).
::::

::::note{#bullet-hose-note-rhom-1-clear-first-dungeon for=05-rhom-1-clear-first-dungeon}
**The Iron Rift:** fast guns are the wrong tool. Bring the Coach Gun or the [Hunting Rifle](db:weapons/wpn-hunting-rifle), with [Hot Shot](db:mods/mod-hot-shot) so the boss burns between shots.

**Shackled Canyon:** leave Hot Shot off. The boss resists fire.
::::

::::note{#bullet-hose-note-undying-king-restock-before-swamp for=07-undying-king-restock-before-swamp}
Your main gun is the **Chicago Typewriter** if you have it, otherwise the **Submachine Gun**. Raise that one first, then the other. Neither needs any Lumenite.
::::

::::note{#bullet-hose-note-corsus-1-beat-unclean for=08-corsus-1-beat-unclean}
The crossbow isn't for you: its mod is fixed. Make it for the list, then leave it in your bag and spend no Lumenite raising it.
::::

::::note{#bullet-hose-note-corsus-2-beat-ixillis-killing-before for=09-corsus-2-beat-ixillis-killing-before}
Use [Hot Shot](db:mods/mod-hot-shot). Both of them take extra damage from fire. Keep the **Submachine Gun** loaded for the wisps.
::::

::::note{#bullet-hose-note-corsus-2-kill-undying-king for=09-corsus-2-kill-undying-king}
He takes extra damage from fire. Use the **Submachine Gun** on his guards and orbs.

:::plan
Keep Hot Shot for a moment when he's alone in front of you.
:::
::::

::::note{#bullet-hose-note-ward-17-beat-dreamer-nightmare for=12-ward-17-beat-dreamer-nightmare}
**Submachine Gun** for the crowds, your long gun for him.

:::plan
In the second phase, keep Hot Shot for the moment the chest opens.
:::
::::

::::note{#bullet-hose-note-restock-buy-mccabe-mods for=13-restock-buy-mccabe-mods}
If you bought Hot Shot on Earth, only Hunter's Mark is left to pay for. It's for the list. Your two mods stay where they are.
::::

::::note{#bullet-hose-note-restock-set-gear-next-campaign for=13-restock-set-gear-next-campaign}
Unless you've changed over to them, don't raise the two guns named here. Raise the **Chicago Typewriter** and the **Submachine Gun**, then the Bandit set, or Scrapper if that's what you wear.
::::

::::note{#bullet-hose-note-rural-survive-barn-siege-rolled for=14-rural-survive-barn-siege-rolled}
Take the **Chicago Typewriter** if you own it: 80 rounds in a magazine, and the Bandit set hands some back.
::::

::::note{#bullet-hose-note-ward-prime-1-open-storage-room for=15-ward-prime-1-open-storage-room}
The Machine Pistol is already +10. If your Submachine Gun is far below that, use this one with [Mender's Aura](db:mods/mod-menders-aura) until yours catches up.
::::

::::note{#bullet-hose-note-reisum-1-beat-brudvaak-vargr-brudvaak for=16-reisum-1-beat-brudvaak-vargr-brudvaak}
The rider resists fire, so [Hot Shot](db:mods/mod-hot-shot) does little for this kill. Save it for the wolf once he's dead.
::::

::::note{#bullet-hose-note-reisum-2-hold-guardian-sanctum for=17-reisum-2-hold-guardian-sanctum}
Use the **Submachine Gun**, not the Typewriter. The Typewriter needs a moment to steady, and one bullet is enough for each wisp.
::::

::::note{#bullet-hose-note-harsgaard-beat-harsgaard for=18-harsgaard-beat-harsgaard}
He takes extra damage from fire. Use [Hot Shot](db:mods/mod-hot-shot) every time it's ready.
::::

::::note{#bullet-hose-note-homestead-beat-behemoth for=19-homestead-beat-behemoth}
Your guns don't reach far enough. Bring the [Hunting Rifle](db:weapons/wpn-hunting-rifle) with [Hot Shot](db:mods/mod-hot-shot) on it: this one takes extra damage from fire.
::::

::::note{#bullet-hose-note-homestead-beat-the-tumbleweed for=19-homestead-beat-the-tumbleweed}
It takes extra damage from fire. Use [Hot Shot](db:mods/mod-hot-shot).
::::

::::note{#bullet-hose-note-second-corsus-beat-ixillis-both-once for=22-second-corsus-beat-ixillis-both-once}
The **Chicago Typewriter** is your burst: 80 rounds without a reload.

:::plan
Bring both down with the Submachine Gun. Reload the Typewriter, switch on Hot Shot, and only then finish them.
:::
::::

::::note{#bullet-hose-note-earth-bosses-ent-legs-whole for=24-earth-bosses-ent-legs-whole}
It takes extra damage from fire, so use [Hot Shot](db:mods/mod-hot-shot) if you own it. Fire short bursts: a spray that drops below the waist can break a leg.
::::

::::note{#bullet-hose-note-earth-bosses-ent-legs-destroyed for=24-earth-bosses-ent-legs-destroyed}
Use [Hot Shot](db:mods/mod-hot-shot), then hold the **Chicago Typewriter** on one leg. It steadies the longer you fire.
::::

::::note{#bullet-hose-note-earth-bosses-singe-tail-whole for=24-earth-bosses-singe-tail-whole}
Leave [Hot Shot](db:mods/mod-hot-shot) off: he resists fire. Once you've made [Song of Swords](db:mods/mod-song-of-swords), use that instead. Keep your bursts short, so no stray bullets hit the tail or the wings.
::::

::::note{#bullet-hose-note-earth-bosses-singe-tail-cut for=24-earth-bosses-singe-tail-cut}
No [Hot Shot](db:mods/mod-hot-shot) here either. Hold the **Chicago Typewriter** on the tail: it steadies the longer you fire.
::::

::::note{#bullet-hose-note-earth-bosses-singe-wings-broken for=24-earth-bosses-singe-wings-broken}
No [Hot Shot](db:mods/mod-hot-shot) here either. Your guns scatter, so get within 13 m before you fire at a wing.
::::

::::note{#bullet-hose-note-earth-dungeons-shroud for=25-earth-dungeons-shroud}
He takes extra damage from fire. Bring [Hot Shot](db:mods/mod-hot-shot) if you own it.

:::plan
Switch it on as he shrieks. You get about three seconds of clear shots at his head.
:::
::::

::::note{#bullet-hose-note-earth-dungeons-gorefist for=25-earth-dungeons-gorefist}
He takes extra damage from fire. Bring [Hot Shot](db:mods/mod-hot-shot) if you own it, and use the **Submachine Gun** on the Rot Warts.
::::

::::note{#bullet-hose-note-earth-dungeons-mangler for=25-earth-dungeons-mangler}
He takes extra damage from fire: bring [Hot Shot](db:mods/mod-hot-shot).

:::plan
Switch it on when he hits a wall. Seven seconds is most of a Typewriter magazine.
:::
::::

::::note{#bullet-hose-note-earth-dungeons-brabus for=25-earth-dungeons-brabus}
Your Bandit set comes from him, but only if you [trade him the watch](step:27-earth-sites-trade-watch-brabus) first. No set yet? Don't fight him in this roll.

When you do fight, leave [Hot Shot](db:mods/mod-hot-shot) off. He resists fire.
::::

::::note{#bullet-hose-note-earth-dungeons-splitter-riphide for=25-earth-dungeons-splitter-riphide}
He takes extra damage from fire: bring [Hot Shot](db:mods/mod-hot-shot). Your guns hit one copy at a time, but they share one health bar, so keep firing at the nearest.
::::

::::note{#bullet-hose-note-earth-small-tale-lizzes for=26-earth-small-tale-lizzes}
Fire short bursts here. A spray that catches a Liz hurts her.

Afterwards, move [Hot Shot](db:mods/mod-hot-shot) to the **Chicago Typewriter**. It takes plain iron and goes to +20.
::::

::::note{#bullet-hose-note-earth-challengers-veil for=28-earth-challengers-veil}
It takes extra damage from fire. Use [Hot Shot](db:mods/mod-hot-shot) on the shriek.
::::

::::note{#bullet-hose-note-earth-challengers-grout for=28-earth-challengers-grout}
He takes extra damage from fire: [Hot Shot](db:mods/mod-hot-shot) for him, the **Submachine Gun** for his helpers.
::::

::::note{#bullet-hose-note-earth-challengers-bahamut for=28-earth-challengers-bahamut}
Leave [Hot Shot](db:mods/mod-hot-shot) off, and use [Song of Swords](db:mods/mod-song-of-swords) if you've made it. Fire short bursts, so none stray onto the wings.
::::

::::note{#bullet-hose-note-rhom-bosses-claviger-absorbing-nobody for=29-rhom-bosses-claviger-absorbing-nobody}
Keep the **Submachine Gun** for the warriors and the **Chicago Typewriter** for him. Reload the Submachine Gun every time the platform is clear.
::::

::::note{#bullet-hose-note-rhom-dungeons-raze for=30-rhom-dungeons-raze}
Leave [Hot Shot](db:mods/mod-hot-shot) off. He resists fire. Once you've made [Song of Swords](db:mods/mod-song-of-swords), use that.
::::

::::note{#bullet-hose-note-rhom-dungeons-scourge for=30-rhom-dungeons-scourge}
Leave the fast guns behind: every hit can send out bees. Bring the Coach Gun or the [Hunting Rifle](db:weapons/wpn-hunting-rifle) with [Hot Shot](db:mods/mod-hot-shot). He takes extra damage from fire and keeps burning between your shots.
::::

::::note{#bullet-hose-note-rhom-dungeons-lost-gantry for=30-rhom-dungeons-lost-gantry}
This is what the **Chicago Typewriter** is for: 80 rounds before you reload. Use [Hot Shot](db:mods/mod-hot-shot) when they fill the corridor.
::::

::::note{#bullet-hose-note-rhom-challengers-torment for=32-rhom-challengers-torment}
Leave the fast guns behind, as with Scourge. Bring the Coach Gun or the [Hunting Rifle](db:weapons/wpn-hunting-rifle) with [Hot Shot](db:mods/mod-hot-shot).
::::

::::note{#bullet-hose-note-corsus-bosses-unclean-pot for=33-corsus-bosses-unclean-pot}
No helpers means no ammo to pick up. Wear the [Stockpile Circlet](db:trinkets/trk-stockpile-circlet) if you own it, and fire only when you can see his back.
::::

::::note{#bullet-hose-note-corsus-bosses-iskal-queen for=33-corsus-bosses-iskal-queen}
Use [Hot Shot](db:mods/mod-hot-shot) on her: fire works. Keep the **Submachine Gun** for the glowing bugs.
::::

::::note{#bullet-hose-note-corsus-bosses-iskal-queen-stalactite for=33-corsus-bosses-iskal-queen-stalactite}
Take the [Hunting Rifle](db:weapons/wpn-hunting-rifle) in place of the Typewriter. It's your precise gun for the ceiling. The **Submachine Gun** does for her head.
::::

::::note{#bullet-hose-note-corsus-dungeons-canker for=34-corsus-dungeons-canker}
Fill [Hot Shot](db:mods/mod-hot-shot) before you go in. That and a full Typewriter magazine are your quick start.
::::

::::note{#bullet-hose-note-corsus-dungeons-dream-eater for=34-corsus-dungeons-dream-eater}
Bring [Hot Shot](db:mods/mod-hot-shot). It takes extra damage from fire, and burning is your damage over time here.

:::plan
Switch it on just before two thirds and one third health. The real one is the one still burning.
:::
::::

::::note{#bullet-hose-note-corsus-dungeons-barbed-terror for=34-corsus-dungeons-barbed-terror}
It takes extra damage from fire: bring [Hot Shot](db:mods/mod-hot-shot). Nothing here drops ammo, so wear the [Stockpile Circlet](db:trinkets/trk-stockpile-circlet) if you own it.
::::

::::note{#bullet-hose-note-corsus-challengers-queensguard for=36-corsus-challengers-queensguard}
He takes extra damage from fire. Keep [Hot Shot](db:mods/mod-hot-shot) and a full **Chicago Typewriter** for the moment he goes down.
::::

::::note{#bullet-hose-note-yaesha-bosses-ravager-fought for=37-yaesha-bosses-ravager-fought}
Bring [Hot Shot](db:mods/mod-hot-shot) for the burning.

:::plan
Switch it on just before the wolf leaps out. It burns while you reload.
:::
::::

::::note{#bullet-hose-note-yaesha-bosses-ravager-sung-sleep for=37-yaesha-bosses-ravager-sung-sleep}
Take the [Hunting Rifle](db:weapons/wpn-hunting-rifle) for the bells. Your automatic guns scatter, and one miss spoils the song.
::::

::::note{#bullet-hose-note-yaesha-bosses-totem-father-totem-red for=37-yaesha-bosses-totem-father-totem-red}
Take the [Hunting Rifle](db:weapons/wpn-hunting-rifle) in place of the Typewriter. Your own guns get weaker past 13 to 15 m, and he keeps his distance.
::::

::::note{#bullet-hose-note-yaesha-dungeons-warden for=38-yaesha-dungeons-warden}
Make the mod from this one. [Song of Swords](db:mods/mod-song-of-swords) raises all your damage, so it's better than Hot Shot against bosses that resist fire.
::::

::::note{#bullet-hose-note-yaesha-dungeons-onslaught for=38-yaesha-dungeons-onslaught}
He fights at your range and takes extra damage from fire. Use [Hot Shot](db:mods/mod-hot-shot).

:::plan
Switch it on for the last quarter.
:::
::::

::::note{#bullet-hose-note-yaesha-dungeons-scald-sear for=38-yaesha-dungeons-scald-sear}
Take [Hot Shot](db:mods/mod-hot-shot) off: both resist fire strongly. Use [Song of Swords](db:mods/mod-song-of-swords) if you've made it.
::::

::::note{#bullet-hose-note-yaesha-sites-open-guardian-shrine for=39-yaesha-sites-open-guardian-shrine}
This boss takes a lot of extra damage from fire, more than almost any other. Have [Hot Shot](db:mods/mod-hot-shot) ready for both halves of the fight.
::::

::::note{#bullet-hose-note-yaesha-challengers-interloper for=40-yaesha-challengers-interloper}
It takes a lot of extra damage from fire. Use [Hot Shot](db:mods/mod-hot-shot).
::::

::::note{#bullet-hose-note-yaesha-challengers-fyre for=40-yaesha-challengers-fyre}
Leave [Hot Shot](db:mods/mod-hot-shot) off: it resists fire strongly. Use [Song of Swords](db:mods/mod-song-of-swords) if you've made it.
::::

::::note{#bullet-hose-note-yaesha-challengers-fury for=40-yaesha-challengers-fury}
Leave [Hot Shot](db:mods/mod-hot-shot) off: it resists fire strongly. Your guns get weaker past 15 m, so fire only as it comes past.
::::

::::note{#bullet-hose-note-reisum-dungeons-brudvaak-vargr-vargr-first for=41-reisum-dungeons-brudvaak-vargr-vargr-first}
Use [Hot Shot](db:mods/mod-hot-shot) on the wolf only. The rider resists fire.
::::

::::note{#bullet-hose-note-reisum-dungeons-tian for=41-reisum-dungeons-tian}
He takes extra damage from fire. Use [Hot Shot](db:mods/mod-hot-shot).
::::

::::note{#bullet-hose-note-reisum-dungeons-obryk for=41-reisum-dungeons-obryk}
Use [Hot Shot](db:mods/mod-hot-shot), but aim low. A spray that climbs to his head breaks the mask.
::::

::::note{#bullet-hose-note-reisum-dungeons-obryk-mask-broken for=41-reisum-dungeons-obryk-mask-broken}
Use [Hot Shot](db:mods/mod-hot-shot) and hold the **Chicago Typewriter** on his head. It steadies the longer you fire.
::::

::::note{#bullet-hose-note-reisum-dungeons-ikro for=41-reisum-dungeons-ikro}
Use the **Submachine Gun** on his helpers and keep [Hot Shot](db:mods/mod-hot-shot) for him.
::::

::::note{#bullet-hose-note-reisum-dungeons-erfor for=41-reisum-dungeons-erfor}
Use [Hot Shot](db:mods/mod-hot-shot) on his legs, and the **Submachine Gun** on the moles.
::::

::::note{#bullet-hose-note-reisum-sites-beat-meh-teh for=43-reisum-sites-beat-meh-teh}
Use [Hot Shot](db:mods/mod-hot-shot) on the knees.
::::

::::note{#bullet-hose-note-reisum-sites-beat-tarloc for=43-reisum-sites-beat-tarloc}
**Submachine Gun** for the villagers. Keep [Hot Shot](db:mods/mod-hot-shot) for him.
::::

::::note{#bullet-hose-note-combat-traits-own-ten-firearms-use for=47-combat-traits-own-ten-firearms-use}
[Handling](db:traits/trait-handling) is one of your traits. Put points in it as soon as you own the tenth gun.
::::

::::note{#bullet-hose-note-full-upgrades-gun-20 for=48-full-upgrades-gun-20}
Make it the **Chicago Typewriter** or the **Submachine Gun**, not a gun you never fire. Then raise [Trigger Happy](db:traits/trait-trigger-happy) before any other trait.
::::

::::note{#bullet-hose-note-hunt-earth-earth-rings-amulets for=50-hunt-earth-earth-rings-amulets}
Three of these are yours: [Gunslinger's Charm](db:trinkets/trk-gunslingers-charm), [Gunslinger's Ring](db:trinkets/trk-gunslingers-ring) and [Stockpile Circlet](db:trinkets/trk-stockpile-circlet). Stop once you own them.
::::

::::note{#bullet-hose-note-hunt-yaesha-yaesha-rings-amulets for=53-hunt-yaesha-yaesha-rings-amulets}
Look for the [Stone of Balance](db:trinkets/trk-stone-of-balance): 12% more damage, in place of the Stockpile Circlet.
::::

:::step{#bullet-hose-earth-rolls kind=grind priority=recommended at="World Stone, Ward 13" est=2h after=04-earth-boss before=05-rhom-1 grants="The Bandit set and the Chicago Typewriter, before Rhom. Skip it if you plan to change to the Blight Mage soon" ifSkipped="Carry on with your starting guns and Scrapper armour. The shared route finds both later" learn="hb:17-adventure#what-one-roll-holds"}
### Roll Earth for the armour and the gun
Adventure mode leaves your campaign alone. Keep each piece as you find it.

1. At Ward 13's World Stone, open the world settings and roll **Earth** in **Adventure** on Hell.
2. For the armour, find Mud Tooth's crashed helicopter and get [the watch](step:27-earth-sites-hear-mud-tooth-out). Then find the dungeon **Cutthroat Channel**, in this roll or a later one, and [trade it](step:27-earth-sites-trade-watch-brabus) without fighting.
3. For the gun you need the dungeon **The Warren**, which leads to **Land's End**. See [A Tale of Two Lizzes](step:26-earth-small-tale-lizzes).
4. If a roll has neither, tick off whatever else it holds and roll again.

Done when: you own both, or after about 2 hours you move on with what you have.
:::
