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

::::bracket{#blight-mage-b-1 stage=early levels="First 25 trait points" after=04-earth-boss}
- **Traits:** [Vigor](db:traits/trait-vigor) to 15, then [Spirit](db:traits/trait-spirit) to 10.
- **Gear check:** the Submachine Gun and Mender's Aura.
::::

::::bracket{#blight-mage-b-2 stage=gather levels="25 to 70 trait points" after=13-restock}
- **Traits:** Spirit to 20, Vigor to 20, then [Endurance](db:traits/trait-endurance) to 10.
- **Gear check:** the Blightmaker and Ashen Mangrove at +5, once Lumenite allows.
::::

::::bracket{#blight-mage-b-3 stage=full levels="70 trait points and up" after=48-full-upgrades}
- **Traits:** [Evocation](db:traits/trait-evocation) for mod damage. Then [Executioner](db:traits/trait-executioner) and [Kingslayer](db:traits/trait-kingslayer), because both rings raise critical hits.
- **Where this list comes from:** the video names no traits. This is a sourced list for a similar mod build, with the two critical traits added.
- **Gear check:** the Labyrinth set, both guns at +10, Cryogen Blast and both rings. Burden of the Gambler is a random find: no luck yet? You hunt it [soon](step:50-hunt-earth-earth-rings-amulets).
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
- **Equip if found:** [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) and [Braided Thorns](step:26-earth-small-cult-root-breaking-hearts).
- **Swap when:** you own both rings. Keep Spirit Stone in your bag for dungeons.
::::

::::loot{#blight-mage-loot-4 from=35-cryptolith to=55-strongest}
- **Look for:** nothing more. The set completes the build.
- **Equip if found:** the [Labyrinth set](db:armour/set-labyrinth) from the third sigil.
- **Swap when:** you own all three pieces and have raised them near your old armour.
::::

::::note{#blight-mage-note-earth-1-go-back-locked-room for=02-earth-1-go-back-locked-room}
This gun only has to last until Earth's world boss. Put [Mender's Aura](db:mods/mod-menders-aura) on it, and don't raise it past +5.
::::

::::note{#blight-mage-note-earth-1-clear-first-dungeon-gorefist for=02-earth-1-clear-first-dungeon-gorefist}
The slivers are for your first real gun. Buy nothing with them before the world boss.
::::

::::note{#blight-mage-note-earth-2-upgrade-gear-before-world for=03-earth-2-upgrade-gear-before-world}
Take the **Submachine Gun** to **+5**, but keep **800 scrap** back. You need it right after the boss.
::::

::::note{#blight-mage-note-earth-boss-beat-ent-singe for=04-earth-boss-beat-ent-singe}
The Submachine Gun gets weaker past 13 m. If you can't stay that close, buy the [Hunting Rifle](db:weapons/wpn-hunting-rifle) from Rigs for 600 scrap.
::::

::::note{#blight-mage-note-earth-boss-craft-first-boss-weapon for=04-earth-boss-craft-first-boss-weapon}
Leave this for later. After the Dragon Heart, your Lumenite goes into the [Blightmaker](db:weapons/wpn-blightmaker).
::::

::::note{#blight-mage-note-earth-boss-buy-blightmaker for=04-earth-boss-buy-blightmaker}
This is your main gun from here on. Bring it to **+2 or +3** before you put the Submachine Gun away: 2 Lumenite, some iron and scrap for each level.
::::

::::note{#blight-mage-note-rhom-1-clear-first-dungeon for=05-rhom-1-clear-first-dungeon}
**The Iron Rift** suits you: a few darts keep working without the many small hits that call the bees. **Shackled Canyon:** use darts on the Sentinels.
::::

::::note{#blight-mage-note-rhom-2-beat-claviger-harrow for=06-rhom-2-beat-claviger-harrow}
The darts are for the small enemies, bullets for the boss.

:::plan
At the Spindle, put a dart at each gate as it opens.
:::
::::

::::note{#blight-mage-note-undying-king-restock-before-swamp for=07-undying-king-restock-before-swamp}
Keep **12 Dark Slivers and 1,000 scrap** for the next gun. Don't raise your long gun now, because it's about to be replaced.
::::

::::note{#blight-mage-note-corsus-1-beat-unclean for=08-corsus-1-beat-unclean}
The crossbow isn't for you. Make it for the list, and keep the rest of your Lumenite for the [Ashen Mangrove](db:weapons/wpn-ashen-mangrove).
::::

::::note{#blight-mage-note-corsus-1-buy-ashen-mangrove for=08-corsus-1-buy-ashen-mangrove}
Taking it to +5 costs 12 Lumenite. You lose [Mender's Aura](db:mods/mod-menders-aura) with your old gun, so buy extra Bloodwort before you leave.
::::

::::note{#blight-mage-note-corsus-2-beat-ixillis-killing-before for=09-corsus-2-beat-ixillis-killing-before}
Shoot the wisps with the [Blightmaker](db:weapons/wpn-blightmaker)'s bullets. Its clouds don't stop them all.
::::

::::note{#blight-mage-note-corsus-2-kill-undying-king for=09-corsus-2-kill-undying-king}
He resists frost, so don't count on slowing him.

:::plan
Splinter and all your darts go on the guards at the start. They stand close together.
:::
::::

::::note{#blight-mage-note-yaesha-2-beat-ravager-totem-father for=11-yaesha-2-beat-ravager-totem-father}
Both bosses here take extra damage from Rot and from frost. This is the best world for your guns.
::::

::::note{#blight-mage-note-ward-17-beat-dreamer-nightmare for=12-ward-17-beat-dreamer-nightmare}
Darts for the helpers, bullets for him.

:::plan
In the second phase, keep Splinter and your darts for the moment the chest opens. Splinter goes first.
:::
::::

::::note{#blight-mage-note-restock-buy-mccabe-mods for=13-restock-buy-mccabe-mods}
Both your guns have fixed mods, so neither of these fits. Buy them for the list, after your upgrades.
::::

::::note{#blight-mage-note-restock-buy-goresword-aegis for=13-restock-buy-goresword-aegis}
A second outfit, not part of yours. If you'd rather raise your guns with the scrap, both can wait.
::::

::::note{#blight-mage-note-restock-set-gear-next-campaign for=13-restock-set-gear-next-campaign}
Take both guns to **+5** before either goes further. That's 12 Lumenite each.
::::

::::note{#blight-mage-note-rural-survive-barn-siege-rolled for=14-rural-survive-barn-siege-rolled}
Drop darts in the doorway for the runners, and use bullets on the gunmen.
::::

::::note{#blight-mage-note-reisum-1-beat-brudvaak-vargr-brudvaak for=16-reisum-1-beat-brudvaak-vargr-brudvaak}
Your clouds hurt both, and the rider has to die first. Use darts only when the wolf is away from him, and frost will do little.
::::

::::note{#blight-mage-note-reisum-2-hold-guardian-sanctum for=17-reisum-2-hold-guardian-sanctum}
Bring the **Submachine Gun** instead of the [Blightmaker](db:weapons/wpn-blightmaker). It holds more rounds and fires faster, and darts are wasted on wisps.
::::

::::note{#blight-mage-note-harsgaard-beat-harsgaard for=18-harsgaard-beat-harsgaard}
He doesn't resist Rot.

:::plan
While the first form stands still, open with Splinter and then every dart.
:::
::::

::::note{#blight-mage-note-homestead-beat-behemoth for=19-homestead-beat-behemoth}
Bring the [Hunting Rifle](db:weapons/wpn-hunting-rifle). It has to be fought from far away, beyond both your guns, and it resists Rot and frost.
::::

::::note{#blight-mage-note-homestead-beat-the-tumbleweed for=19-homestead-beat-the-tumbleweed}
It resists Rot, so open with Splinter to cancel that.
::::

::::note{#blight-mage-note-second-earth-clear-earth-again-using for=20-second-earth-clear-earth-again-using}
Both of Earth's world bosses resist Rot. Open with Splinter: it cancels that for your darts.
::::

::::note{#blight-mage-note-second-corsus-beat-ixillis-both-once for=22-second-corsus-beat-ixillis-both-once}
Your burst is Splinter and five darts. Keep all of it for the end.

:::plan
Wait until the two float close together. One cloud can then catch both.
:::
::::

::::note{#blight-mage-note-earth-bosses-ent-legs-whole for=24-earth-bosses-ent-legs-whole}
No darts. Their blasts reach the legs. Use bullets above the waist, after Splinter.
::::

::::note{#blight-mage-note-earth-bosses-ent-legs-destroyed for=24-earth-bosses-ent-legs-destroyed}
Splinter first, then every dart at the foot of one leg. It resists Rot until Splinter lands.
::::

::::note{#blight-mage-note-earth-bosses-singe-tail-whole for=24-earth-bosses-singe-tail-whole}
Your worst boss: he resists Rot and frost, and a dart's blast can hit the tail or wings. Use Splinter and bullets, or bring your old guns.
::::

::::note{#blight-mage-note-earth-bosses-singe-tail-cut for=24-earth-bosses-singe-tail-cut}
Here the blasts help. Put your darts on the tail, after Splinter. He resists Rot.
::::

::::note{#blight-mage-note-earth-bosses-singe-wings-broken for=24-earth-bosses-singe-wings-broken}
No darts: a blast can catch the tail too. Shoot the wings with the [Blightmaker](db:weapons/wpn-blightmaker)'s bullets.
::::

::::note{#blight-mage-note-earth-dungeons-shroud for=25-earth-dungeons-shroud}
**Once you own both sliver guns:** He's one of the few Earth bosses that doesn't resist Rot. Leave clouds where you've been, so his helpers walk through them.
::::

::::note{#blight-mage-note-earth-dungeons-gorefist for=25-earth-dungeons-gorefist}
**Once you own both sliver guns:** He resists Rot. Open with Splinter, then darts. The clouds also catch the Rot Warts as they come in.
::::

::::note{#blight-mage-note-earth-dungeons-mangler for=25-earth-dungeons-mangler}
**Once you own both sliver guns:** He resists Rot, so Splinter comes first.

:::plan
Put your darts where he hits the wall. He lies still for about seven seconds.
:::
::::

::::note{#blight-mage-note-earth-dungeons-brabus for=25-earth-dungeons-brabus}
**Once you own both sliver guns:** Cover doesn't save him from you. Put darts behind whatever he hides behind.
::::

::::note{#blight-mage-note-earth-dungeons-splitter-riphide for=25-earth-dungeons-splitter-riphide}
**Once you own both sliver guns:** Your darts are what this fight wants: one cloud hurts several copies, and they share one health bar. Splinter first, because he resists Rot.
::::

::::note{#blight-mage-note-earth-small-tale-lizzes for=26-earth-small-tale-lizzes}
Leave both your guns. Darts explode, and a shotgun spreads. Bring the **Submachine Gun** with [Mender's Aura](db:mods/mod-menders-aura) and the [Hunting Rifle](db:weapons/wpn-hunting-rifle).
::::

::::note{#blight-mage-note-earth-small-root-shrine for=26-earth-small-root-shrine}
Take the small room and keep a cloud in its doorway. Your own fumes don't hurt you.
::::

::::note{#blight-mage-note-earth-small-cult-root-breaking-hearts for=26-earth-small-cult-root-breaking-hearts}
Braided Thorns is one of your two rings. Wear it from now on.
::::

::::note{#blight-mage-note-earth-challengers-veil for=28-earth-challengers-veil}
It doesn't resist Rot, so it's a good one to farm slivers from.
::::

::::note{#blight-mage-note-earth-challengers-grout for=28-earth-challengers-grout}
He resists Rot. Splinter first, then darts on him and his helpers together.
::::

::::note{#blight-mage-note-earth-challengers-bahamut for=28-earth-challengers-bahamut}
It resists Rot and frost, and a dart can break a wing. Use Splinter and bullets on the chest.
::::

::::note{#blight-mage-note-rhom-bosses-claviger-absorbing-nobody for=29-rhom-bosses-claviger-absorbing-nobody}
Darts at the gates kill warriors as they step out. He resists frost, but not Rot.
::::

::::note{#blight-mage-note-rhom-bosses-harrow for=29-rhom-bosses-harrow}
He resists neither Rot nor frost. Lay clouds in the doorways before his helpers arrive.
::::

::::note{#blight-mage-note-rhom-dungeons-raze for=30-rhom-dungeons-raze}
Use darts on the Sentinels. He resists frost, so Cryogen Blast adds little on him.
::::

::::note{#blight-mage-note-rhom-dungeons-scourge for=30-rhom-dungeons-scourge}
A good fight for you: darts from far off, without the many small hits that call the bees. He doesn't resist Rot.
::::

::::note{#blight-mage-note-rhom-dungeons-shade-shatter for=30-rhom-dungeons-shade-shatter}
When they join up for the dome, they stand together: that's when to use Splinter and every dart.
::::

::::note{#blight-mage-note-rhom-dungeons-lost-gantry for=30-rhom-dungeons-lost-gantry}
Fill the corridor with clouds and stand behind them. Shoot the Ghasts with bullets.
::::

::::note{#blight-mage-note-rhom-challengers-torment for=32-rhom-challengers-torment}
Damage over time is what it's weak against, so use your darts and stay far away.
::::

::::note{#blight-mage-note-corsus-bosses-unclean-pot for=33-corsus-bosses-unclean-pot}
Your own fumes don't hurt you, so the small room works in your favour. His material makes the melee weapon for this kit.
::::

::::note{#blight-mage-note-corsus-bosses-iskal-queen for=33-corsus-bosses-iskal-queen}
One dart clears a group of her bugs. She resists frost, but not Rot.
::::

::::note{#blight-mage-note-corsus-bosses-iskal-queen-stalactite for=33-corsus-bosses-iskal-queen-stalactite}
Bring the [Hunting Rifle](db:weapons/wpn-hunting-rifle) for the ceiling, and use the [Blightmaker](db:weapons/wpn-blightmaker) on her head.
::::

::::note{#blight-mage-note-corsus-dungeons-canker for=34-corsus-dungeons-canker}
Splinter and every dart in the first seconds, while the floor is dry.
::::

::::note{#blight-mage-note-corsus-dungeons-dream-eater for=34-corsus-dungeons-dream-eater}
Bring the **Submachine Gun** with [Hot Shot](db:mods/mod-hot-shot) in place of the [Blightmaker](db:weapons/wpn-blightmaker). Only bleeding, burning and Swarm are known to mark the real one.
::::

::::note{#blight-mage-note-corsus-dungeons-barbed-terror for=34-corsus-dungeons-barbed-terror}
It never moves, so every dart counts. Nothing here drops ammo: let the mods do most of it.
::::

::::note{#blight-mage-note-corsus-dungeons-circlet-hatchery-no-wisps for=34-corsus-dungeons-circlet-hatchery-no-wisps}
[Evocation](db:traits/trait-evocation) is your best trait: 15% more mod damage. Put your next points here.
::::

::::note{#blight-mage-note-corsus-dungeons-kill-margosh for=34-corsus-dungeons-kill-margosh}
Put darts where he comes up, and bullets on him while he runs.
::::

::::note{#blight-mage-note-corsus-challengers-queensguard for=36-corsus-challengers-queensguard}
Keep Splinter and all five darts for the moment he goes down. The clouds hurt his helpers too.
::::

::::note{#blight-mage-note-yaesha-bosses-ravager-fought for=37-yaesha-bosses-ravager-fought}
It takes extra damage from Rot and frost.

:::plan
Lay darts in the middle as it leaps out. It comes back with riders, and they land in the clouds.
:::
::::

::::note{#blight-mage-note-yaesha-bosses-ravager-sung-sleep for=37-yaesha-bosses-ravager-sung-sleep}
Take the [Hunting Rifle](db:weapons/wpn-hunting-rifle) for the bells. A dart or a shotgun spread hits the wrong one.
::::

::::note{#blight-mage-note-yaesha-bosses-totem-father for=37-yaesha-bosses-totem-father}
He takes extra damage from Rot and frost. Splinter works up close, where he comes to you.
::::

::::note{#blight-mage-note-yaesha-bosses-totem-father-totem-red for=37-yaesha-bosses-totem-father-totem-red}
He still takes extra damage from Rot, but the Mangrove only reaches 12 m. Bring the [Hunting Rifle](db:weapons/wpn-hunting-rifle) instead of it.
::::

::::note{#blight-mage-note-yaesha-dungeons-warden for=38-yaesha-dungeons-warden}
Bullets for the bell, a dart for the soldiers it called. He takes extra damage from Rot and frost.
::::

::::note{#blight-mage-note-yaesha-dungeons-onslaught for=38-yaesha-dungeons-onslaught}
No boss takes more extra damage from Rot. Fire Splinter as he lands, then darts at his feet.
::::

::::note{#blight-mage-note-yaesha-dungeons-stormcaller for=38-yaesha-dungeons-stormcaller}
He takes extra damage from Rot and frost.

:::plan
Use Splinter and your darts while he hangs still in the storm.
:::
::::

::::note{#blight-mage-note-yaesha-dungeons-scald-sear for=38-yaesha-dungeons-scald-sear}
No darts until the flying one is dead. A cloud that touches the other wakes the lizards. After that, use everything: he takes extra damage from Rot.
::::

::::note{#blight-mage-note-yaesha-sites-open-guardian-shrine for=39-yaesha-sites-open-guardian-shrine}
Your guns are weak here: it resists Rot strongly. Always fire Splinter first, or bring your old guns with [Hot Shot](db:mods/mod-hot-shot). It takes a lot of extra damage from fire.
::::

::::note{#blight-mage-note-yaesha-challengers-interloper for=40-yaesha-challengers-interloper}
It resists Rot more than most, so your old guns with [Hot Shot](db:mods/mod-hot-shot) do better. Leave clouds behind you for the Infectors.
::::

::::note{#blight-mage-note-yaesha-challengers-kincaller for=40-yaesha-challengers-kincaller}
He takes extra damage from Rot and frost. One dart for each group the bell calls.
::::

::::note{#blight-mage-note-yaesha-challengers-tempest for=40-yaesha-challengers-tempest}
He takes extra damage from Rot and frost. Save your darts for when he hangs still.
::::

::::note{#blight-mage-note-yaesha-challengers-fyre for=40-yaesha-challengers-fyre}
It takes extra damage from Rot. Put darts behind its cover.
::::

::::note{#blight-mage-note-yaesha-challengers-fury for=40-yaesha-challengers-fury}
It flies, so use the [Blightmaker](db:weapons/wpn-blightmaker)'s bullets, not the darts. They deal Rot damage too, and it's weak to that.
::::

::::note{#blight-mage-note-reisum-dungeons-brudvaak-vargr-vargr-first for=41-reisum-dungeons-brudvaak-vargr-vargr-first}
Use darts on the wolf when the rider is off her back. A cloud that catches both can kill the wrong one first.
::::

::::note{#blight-mage-note-reisum-dungeons-tian for=41-reisum-dungeons-tian}
Every boss of this world resists frost, so the [Galenic Charm](db:trinkets/trk-galenic-charm) beats Cryogen Blast here, if you own it. Rot works as usual.
::::

::::note{#blight-mage-note-reisum-dungeons-obryk for=41-reisum-dungeons-obryk}
Put darts at his feet, not his head: the mask has to stay whole. He resists frost.
::::

::::note{#blight-mage-note-reisum-dungeons-obryk-mask-broken for=41-reisum-dungeons-obryk-mask-broken}
Bullets from the [Blightmaker](db:weapons/wpn-blightmaker) on the mask. Keep Splinter and your darts until it breaks.
::::

::::note{#blight-mage-note-reisum-dungeons-ikro for=41-reisum-dungeons-ikro}
Darts clear his helpers quickly, and he can't be hurt until they're gone.
::::

::::note{#blight-mage-note-reisum-dungeons-erfor for=41-reisum-dungeons-erfor}
Darts at his feet hit the weak spot. Save two for the moles.
::::

::::note{#blight-mage-note-reisum-sites-beat-meh-teh for=43-reisum-sites-beat-meh-teh}
Darts at its feet hit the knees. It resists frost.
::::

::::note{#blight-mage-note-reisum-sites-beat-tarloc for=43-reisum-sites-beat-tarloc}
Put darts into the village before you go in. He resists frost, but not Rot.
::::

::::note{#blight-mage-note-full-upgrades-gun-20 for=48-full-upgrades-gun-20}
Neither of your guns counts, because both stop at +10. The Machine Pistol is the cheap one to finish.
::::

::::note{#blight-mage-note-full-upgrades-boss-weapon-5 for=48-full-upgrades-boss-weapon-5}
These are your two guns. After +5 for both, take the [Blightmaker](db:weapons/wpn-blightmaker) to +10 first.
::::

::::note{#blight-mage-note-hunt-earth-earth-rings-amulets for=50-hunt-earth-earth-rings-amulets}
[Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) is the only one you need here.
::::

::::note{#blight-mage-note-hunt-yaesha-yaesha-rings-amulets for=53-hunt-yaesha-yaesha-rings-amulets}
Take the [Spirit Stone](db:trinkets/trk-spirit-stone) for long dungeons. Leave Burden of the Follower in your bag: it slows your guns.
::::
