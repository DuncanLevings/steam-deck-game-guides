---
id: baruuk
title: "Baruuk, the calm fist"
summary: "Put a group to sleep, then start a storm. For about two minutes every punch sends a wave through everyone in front of you. Little aiming, few buttons, and he brings his own weapon. He arrives late, and isn't tested on the newest update."
sources:
  - { title: "Fyba: Baruuk Prime (reviewed 27 Nov 2026, no author, no game version named). Base of the Warframe's final list", url: "https://www.fyba.app/warframe/codex/baruuk-prime", patch: "not stated" }
  - { title: "WarframeGodBuilds: Baruuk Optimised. The fists' full list, and how to play", url: "https://warframegodbuilds.com/frames/baruuk/builds/baruuk-optimised", patch: "44.1" }
  - { title: "WarframeGodBuilds: Baruuk Starter. Base of the first list", url: "https://warframegodbuilds.com/frames/baruuk/builds/baruuk-starter", patch: "44.1" }
  - { title: "Warframe Wiki: Baruuk abilities", url: "https://wiki.warframe.com/w/Baruuk/Abilities", patch: "45" }
  - { title: "Warframe Wiki: Desert Wind", url: "https://wiki.warframe.com/w/Desert_Wind", patch: "45" }
  - { title: "LFCarry PRO team: Torid Incarnon guide", url: "https://lfcarry.com/guides/warframe-torid", patch: "44.1" }
online: "With the special mod Reactive Storm, after The New War"
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Baruuk", from: "goal:baruuk-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path" }
goals:
  - id: baruuk-vox
    kind: rep
    target: "Vox Solaris: rank 3 (Hand)"
    by: "36-new-war-1"
    unlocks: "All four Baruuk blueprints"
    steps: [baruuk-blueprints]
  - id: baruuk-frame
    kind: item
    target: "[Baruuk](db:items/warframe-baruuk) built and ranked to 30"
    by: "39-veilbreaker"
    unlocks: "The storm and its fists, Desert Wind"
    steps: [baruuk-blueprints]
  - id: baruuk-reactive
    kind: item
    target: "[Reactive Storm](db:mods/reactive-storm)"
    by: "52-galvanized"
    unlocks: "Fists that pick the best damage type by themselves. The most important item of this build"
    steps: [baruuk-storm]
  - id: baruuk-guard
    kind: item
    target: "[Rolling Guard](db:mods/rolling-guard) and [Adaptation](db:mods/adaptation)"
    by: "56-steel-1"
    unlocks: "Two ways to live when you aren't punching"
  - id: baruuk-fury
    kind: item
    target: "[Arcane Fury](db:mods/arcane-fury) and [Arcane Strike](db:mods/arcane-strike)"
    by: "66-shards"
    unlocks: "More damage and speed for the fists"
  - id: baruuk-torid
    kind: item
    target: "[Torid](db:items/primary-torid) with its Incarnon Genesis"
    by: "63-deep-archimedea"
    unlocks: "A gun for the time when abilities don't work"
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur" }
      - { stage: main, item: "[Baruuk](db:items/warframe-baruuk)", via: "step:baruuk-blueprints", fallback: "Rhino. He's fine to the end of The New War" }
      - { stage: endgame, item: "[Baruuk](db:items/warframe-baruuk), or [Baruuk Prime](db:items/warframe-baruuk-prime)", via: "You own him. The Prime comes by trade", fallback: "The ordinary one" }
  - slot: Primary
    tiers:
      - { stage: rhino, item: "[Boltor](db:items/primary-boltor), then the shotgun [Hek](db:items/primary-hek)", via: "Market blueprint at Mastery Rank 4", fallback: "Keep the Boltor" }
      - { stage: main, item: "[Torid](db:items/primary-torid)", via: "Your clan's Bio Lab, at Mastery Rank 4", fallback: "[Hek](db:items/primary-hek), up close" }
      - { stage: endgame, item: "[Torid](db:items/primary-torid) with its Incarnon Genesis", via: "step:55-circuit-steel-first", fallback: "[Nataruk](db:items/primary-nataruk), free from the story" }
  - slot: Secondary
    tiers:
      - { stage: rhino, item: "[Furis](db:items/secondary-furis)", via: "step:03-venus-junction", fallback: "Any pistol with Hornet Strike" }
      - { stage: main, item: "[Lex](db:items/secondary-lex), for single targets", via: "Ready-made in the Market, 50,000 Credits, Mastery Rank 3", fallback: "[Furis](db:items/secondary-furis)" }
      - { stage: endgame, item: "[Laetum](db:items/secondary-laetum), at Mastery Rank 14", via: "step:40-zariman-incarnon", fallback: "Lex" }
  - slot: Melee
    tiers:
      - { stage: rhino, item: "[Orthos](db:items/melee-orthos)", via: "Market blueprint at Mastery Rank 2", fallback: "Any sword with Pressure Point" }
      - { stage: main, item: "**Desert Wind**, Baruuk's own fists", via: "They come with Baruuk", fallback: "[Orthos](db:items/melee-orthos), between two storms" }
      - { stage: endgame, item: "**Desert Wind**. [Dual Ichor](db:items/melee-dual-ichor) stays on your back for missions that block abilities", via: "You own the fists. Dual Ichor is clan research, Mastery Rank 6", fallback: "Torid alone" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon), with [Vacuum](db:mods/vacuum)", via: "step:03-venus-tasks", fallback: "Any companion" }
      - { stage: main, item: "[Taxon](db:items/sentinel-taxon)", via: "You own it", fallback: "Any sentinel with Vacuum" }
      - { stage: endgame, item: "[Nautilus](db:items/sentinel-nautilus) with [Cordon](db:mods/cordon), which pulls enemies together for your waves", via: "[Neptune Proxima](step:62-railjack-2-far), from Arva Vector", fallback: "Taxon, or any companion you like" }
  - slot: Arcanes
    tiers:
      - { stage: rhino, item: "None. Normal missions don't need them", via: "Nothing to do", fallback: "Leave the slots empty" }
      - { stage: main, item: "[Arcane Guardian](db:mods/arcane-guardian), if you have copies", via: "The Gantulyst on the Plains", fallback: "Leave the slots empty" }
      - { stage: endgame, item: "[Arcane Fury](db:mods/arcane-fury) and [Arcane Strike](db:mods/arcane-strike)", via: "[The three Eidolons](step:53-arcanes-tridolon)", fallback: "[Molt Augmented](db:mods/molt-augmented), at a fixed price" }
  - slot: Focus school
    tiers:
      - { stage: rhino, item: "Zenurik", via: "Chosen after The Second Dream", fallback: "Any school" }
      - { stage: main, item: "Zenurik, for energy", via: "You have it", fallback: "Any school" }
      - { stage: endgame, item: "Naramon, which keeps your combo alive. Unairu's **Last Gasp** later", via: "The Focus schools goal", fallback: "Zenurik" }
  - slot: Archon Shards
    tiers:
      - { stage: rhino, item: "None yet", via: "They open later", fallback: "Nothing" }
      - { stage: main, item: "Azure, set to health", via: "The weekly hunt in the Archon Shards goal", fallback: "Crimson, set to melee critical damage" }
      - { stage: endgame, item: "2 Crimson (melee critical damage), 2 Azure (health), 1 Azure (health every second)", via: "[Five Tauforged shards](step:66-shards-first)", fallback: "The same five as normal shards" }
---

::::play{#baruuk-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#baruuk-play-main stage=main}
- **Skill bar:** 1 Elude (dodges shots while you don't attack), 2 **Lull** (puts a group to sleep), 3 **Desolate Hands** (daggers that disarm enemies and protect you), 4 **Serene Storm** (the fists). Three casts, then mostly the attack button. Leave Elude alone.
- **The meter:** Restraint starts full. Putting enemies to sleep and disarming them **empties** it. The storm **refills** it: 4% when you cast, then 0.8% a second. Empty it first and the storm lasts about two minutes.
- **In a fight:** Desolate Hands, then Lull once or twice on a group. When Restraint is empty, cast Serene Storm and keep punching. Each punch sends a 20 metre wave through everyone in front of you.
- **Keep it going:** cast Lull again when Restraint has filled up. Cast Desolate Hands again when the daggers are gone.
- **Positioning and defence:** each dagger around you takes away 10% of all damage, up to 90% with nine. An empty meter protects you too. Waves pass through enemies but not through walls, so face along a corridor.
- **Bosses:** a lone boss gives you nobody to put to sleep. Empty the meter on soldiers first, then storm the boss. Otherwise use your gun.
- **Watch out for:** starting the storm with a full meter wastes it. That's the most common mistake. Elude never stops explosions.
::::

::::play{#baruuk-play-endgame stage=endgame}
- **Skill bar:** the same four: 1 Elude, 2 **Lull**, 3 **Desolate Hands**, 4 **Serene Storm**. Published builds trade Lull for Wrathful Advance. **Keep Lull**: the other lasts about 10 seconds a cast, which means pressing it all the time.
- **In a fight:** the same loop. The forward combo throws enemies about, and the blocking combo pulls them towards you. Use the blocking one first on a spread-out group.
- **Positioning and defence:** never fight without daggers. With Rolling Guard fitted, a roll gives 3 seconds of safety and cleans off statuses, every 7 seconds. Roll first, then recast.
- **Bosses:** arrive with an empty meter. If the boss is alone or floats, Torid is faster than the fists.
- **Watch out for:** don't fit **Arcane Barricade**. It sets your protection at 70% while the fists are out and ignores everything else. Nine daggers give 90%.
- **The hardest weekly missions:** no published solo clear of the Elite versions was found, for this or any other build here. Play them in a **public squad**.
::::

::::bracket{#baruuk-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#baruuk-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#baruuk-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#baruuk-main-start stage=main levels="Baruuk, first mods" after=39-veilbreaker}
- **Mods:** [Intensify](db:mods/intensify), [Continuity](db:mods/continuity), [Stretch](db:mods/stretch), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Vitality](db:mods/vitality) and [Augur Message](db:mods/augur-message). The published list names only seven. Put [Steel Fiber](db:mods/steel-fiber) in the eighth slot, as our stand-in.
- **Aura and Exilus:** [Corrosive Projection](db:mods/corrosive-projection) and [Power Drift](db:mods/power-drift).
- **Desert Wind:** [Pressure Point](db:mods/pressure-point), [Organ Shatter](db:mods/organ-shatter), [Fever Strike](db:mods/fever-strike), [Fury](db:mods/fury) and [True Steel](db:mods/true-steel). Open the fists in the Arsenal to fit their own mods. Put [Shocking Touch](db:mods/shocking-touch) in a sixth slot, and leave the rest for later.
- **Gear check:** Baruuk is rank 30 with a Reactor, and you can hold a storm for a full minute.
::::

::::bracket{#baruuk-main-finished stage=main levels="Baruuk, finished for the star chart" after=51-perita}
- **Mods:** [Reactive Storm](db:mods/reactive-storm), [Blind Rage](db:mods/blind-rage), [Umbral Intensify](db:mods/umbral-intensify), [Umbral Vitality](db:mods/umbral-vitality), [Umbral Fiber](db:mods/umbral-fiber), [Flow](db:mods/flow), [Streamline](db:mods/streamline) and [Stretch](db:mods/stretch). The last three are stand-ins for the final list.
- **No Reactive Storm yet?** Keep [Continuity](db:mods/continuity) in its slot. Your fists then deal only Impact.
- **Aura and Exilus:** [Steel Charge](db:mods/steel-charge) and [Power Drift](db:mods/power-drift).
- **Desert Wind:** the first list, with [Sacrificial Pressure](db:mods/sacrificial-pressure) for Pressure Point, and [Condition Overload](db:mods/condition-overload) and [Weeping Wounds](db:mods/weeping-wounds) in the open slots.
- **Gear check:** Lull and Desolate Hands empty the meter in one group, and a level 70 mission no longer worries you.
::::

::::bracket{#baruuk-endgame-first stage=endgame levels="Steel Path opens" after=55-circuit-steel}
- **Mods:** [Reactive Storm](db:mods/reactive-storm), [Precision Intensify](db:mods/precision-intensify), [Umbral Intensify](db:mods/umbral-intensify), [Umbral Vitality](db:mods/umbral-vitality), [Umbral Fiber](db:mods/umbral-fiber), [Rolling Guard](db:mods/rolling-guard), [Adaptation](db:mods/adaptation) and [Gladiator Resolve](db:mods/gladiator-resolve). This is the full list. Four Forma.
- **Stand-ins:** Blind Rage for Precision Intensify, and [Vitality](db:mods/vitality) for Gladiator Resolve or Rolling Guard.
- **Aura and Exilus:** [Swift Momentum](db:mods/swift-momentum), or [Steel Charge](db:mods/steel-charge) until you have it. Any Exilus mod.
- **Arcanes:** the copies you have of [Arcane Fury](db:mods/arcane-fury). Fill the second slot with [Molt Augmented](db:mods/molt-augmented).
- **Desert Wind:** [Blood Rush](db:mods/blood-rush), [Weeping Wounds](db:mods/weeping-wounds), [Condition Overload](db:mods/condition-overload), [Organ Shatter](db:mods/organ-shatter), [Fever Strike](db:mods/fever-strike), [Gladiator Might](db:mods/gladiator-might), [Sacrificial Pressure](db:mods/sacrificial-pressure) and [Reach](db:mods/reach).
- **Gear check:** you can count nine daggers before you start punching, and a Steel Path Exterminate on Earth ends without a death.
::::

::::bracket{#baruuk-endgame-final stage=endgame levels="Steel Path and the weeklies" after=66-shards-others}
- **Mods:** the same eight, all at full rank, with the Exilus [Handspring](db:mods/handspring).
- **Arcanes:** [Arcane Fury](db:mods/arcane-fury) and [Arcane Strike](db:mods/arcane-strike).
- **Shards:** 2 Crimson for melee critical damage, 2 Azure for health, 1 Azure for health every second.
- **Desert Wind:** [Blood Rush](db:mods/blood-rush), [Weeping Wounds](db:mods/weeping-wounds), [Condition Overload](db:mods/condition-overload), [Organ Shatter](db:mods/organ-shatter), [Primed Fever Strike](db:mods/primed-fever-strike), [Gladiator Might](db:mods/gladiator-might), [Sacrificial Pressure](db:mods/sacrificial-pressure) and [Primed Reach](db:mods/primed-reach). Their stance is built in.
- **Open slot:** the fists can hold an arcane, but no source names one. Use any melee arcane you own.
- **Gear check:** one storm lasts most of ten minutes in a Steel Path Survival, with short breaks for Lull and daggers.
::::

::::loot{#baruuk-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#baruuk-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#baruuk-loot-22-35 from=22-build-pick to=35-orbs}
- **Look for:** Toroids in the Orb Vallis, every one of them. Also Augur Message from the highest Cetus bounty, and Organ Shatter and True Steel from ordinary enemies.
- **Equip if found:** the three Umbral mods from [The Sacrifice](step:28-sacrifice-umbral). Use them on Rhino until Baruuk is here.
- **Swap when:** a gun beats the Boltor. Don't spend Forma on a melee weapon: Baruuk brings his own.
::::

::::loot{#baruuk-loot-36-47 from=36-new-war-1 to=47-prologue-tau}
- **Look for:** mods for the fists: Weeping Wounds from a level 15 to 25 Deimos bounty, Blood Rush from the Spy vaults on Pavlov, Lua, and Condition Overload by trade.
- **Equip if found:** [Nataruk](step:38-new-war-3-rewards) as your gun. It needs no Mastery Rank.
- **Swap when:** Baruuk is rank 30. Then he takes over from Rhino, and the Orthos can rest.
::::

::::loot{#baruuk-loot-48-55 from=48-tau-1 to=55-circuit-steel}
- **Look for:** Precision Intensify. It's a rare drop from :spoiler[the Fragmented bosses in the laboratories], so don't farm it for long.
- **Equip if found:** [Rolling Guard](step:52-galvanized-all-twelve), before any more damage.
- **Swap when:** Torid has its Incarnon Genesis. It then replaces every other gun.
::::

::::loot{#baruuk-loot-56-62 from=56-steel-1 to=62-railjack-2}
- **Look for:** Gladiator Resolve and Gladiator Might from Cetus bounties, and Primed Fever Strike when Baro has it.
- **Equip if found:** [Nautilus](step:62-railjack-2-far), with Cordon.
- **Swap when:** a Primed mod turns up. It takes the place of the plain one with the same name.
::::

::::loot{#baruuk-loot-63-70 from=63-deep-archimedea to=70-mastery}
- **Look for:** Crimson and Azure shards, and the last copies of Arcane Fury and Arcane Strike.
- **Equip if found:** nothing new by name. The list is complete.
- **Swap when:** the weekly trial lists a weapon you own. Its bonus beats your usual choice.
::::

::::loot{#baruuk-loot-71-83 from=71-market to=83-tribute}
- **Look for:** the parts of Baruuk Prime by trade. He has slightly better numbers, not new abilities.
- **Equip if found:** nothing. The build is complete, and what's left is for Mastery.
- **Swap when:** you enjoy another Warframe more. Your Umbral mods fit them all.
::::

::::note{#baruuk-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#baruuk-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#baruuk-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#baruuk-note-pledge for=10-phobos-pledge}
The most important mod of this build, **Reactive Storm**, is sold by **Arbiters of Hexis** and by **New Loka**. Both sides have it. Pledge to that one of the two and stay there.
::::

::::note{#baruuk-note-circuit for=18-duviri-week}
Is **Baruuk** one of this week's three Warframes? Take him. That's his only way to you before the Orb Vallis bosses.
::::

::::note{#baruuk-note-warframe for=22-build-pick-warframe}
He comes late: **Little Duck** in Fortuna sells him, and her ranks open up in the **Orb Vallis** goal. Until then play **Rhino** with the [Orthos](db:items/melee-orthos). If that's too long, take another build now and change when he's built.
::::

::::note{#baruuk-note-mods for=22-build-pick-mods}
All six Warframe mods are on Baruuk's first list, and they work on Rhino today. For melee, rank up **Pressure Point** and **Fury**: the fists will use them.
::::

::::note{#baruuk-note-reactor for=22-build-pick-reactor}
Save this Reactor. Put the **Catalyst** in [Torid](db:items/primary-torid), your gun for the rest of the game.
::::

::::note{#baruuk-note-forma for=22-build-pick-forma}
Use it on a gun. Every Forma after this one is saved: building Torid takes one and Baruuk takes four.
::::

::::note{#baruuk-note-swap for=23-helminth-swap}
This build needs **no swap at all**. Practise on Rhino.
::::

::::note{#baruuk-note-subsume for=23-helminth-subsume}
Give up whichever Warframe you like least. Rhino must stay, as he's your main one until Baruuk is ready.
::::

::::note{#baruuk-note-umbral for=28-sacrifice-umbral}
Baruuk wears **all three** Umbral mods, and the fists take **Sacrificial Pressure**. Raise Umbral Intensify first, then the other two.
::::

::::note{#baruuk-note-lich for=32-lich-create}
This build needs no Lich weapon. Take any you don't own yet.
::::

::::note{#baruuk-note-bounties for=34-fortuna-2-bounties}
Pick up every **Toroid** you see in the Vallis from now on. Baruuk costs about 90,000 standing in all, ranks included.
::::

::::note{#baruuk-note-profit for=35-orbs-profit-taker}
The heists pay the **Gyromag** and **Atmo** systems that ranks 2 and 3 ask for. Keep one of each. This boss's toroid is the quickest standing, but keep **one Crisma** for the last rank.
::::

::::note{#baruuk-note-vox for=35-orbs-vox}
You need only **rank 3** for Baruuk. Go on to rank 5 beside the story, without hurry.
::::

::::note{#baruuk-note-new-war for=36-new-war-1-gear}
If Baruuk isn't ranked yet, take **Rhino**. He and a good gun are the better choice for this quest.
::::

::::note{#baruuk-note-archon for=39-veilbreaker-archon}
Put the shard you win on Baruuk: **Azure** to health, **Crimson** to melee critical damage.

:::plan
Empty Restraint on the soldiers, then storm the boss from the side with many quick waves. When the daggers are gone, back off and recast.
:::
::::

::::note{#baruuk-note-whispers-boss for=42-whispers-boss}
Use a gun here. The **Melee Arcane Adapter** can go on your carried melee weapon. The fists already have an arcane place of their own.
::::

::::note{#baruuk-note-netracell for=42-whispers-netracell}
He makes no Overguard, so the glyph's effect reaches you. In return, the small circle suits the storm: stand in the middle and let them come.
::::

::::note{#baruuk-note-tank for=45-hollvania-tank}
Fists for the soldiers, a gun for the green points. Have nine daggers up before you leave cover.
::::

::::note{#baruuk-note-descend for=46-old-peace-descend}
Cast Desolate Hands at the start of every floor. Take a healing blessing at the resting place.
::::

::::note{#baruuk-note-twins for=50-fornax-bosses}
The locks need a gun. Bring Torid or Nataruk.

:::plan
Empty Restraint on the helpers at half health. Then storm the two of them, or the joined form outside.
:::
::::

::::note{#baruuk-note-vitus for=52-galvanized-buy-four}
Buy **Galvanized Chamber** for Torid first. Your next 60 Vitus Essence go to **Rolling Guard**, **Adaptation** and the aura **Swift Momentum**. They do more for you than the other Galvanized mods, as the fists use none.
::::

::::note{#baruuk-note-first-run for=52-galvanized-first-run}
Your storm can't hurt the **Shield Drone**, and it shields everyone you punch. Keep the gun in mind.
::::

::::note{#baruuk-note-tridolon for=53-arcanes-tridolon}
Both of your arcanes come from here: [Arcane Strike](db:mods/arcane-strike) from the second giant, at 15 to 18%, and [Arcane Fury](db:mods/arcane-fury) from the third, at 11 to 14%. Don't bring Baruuk: you need an Amp and a precise gun.
::::

::::note{#baruuk-note-arcanes for=53-arcanes-rank-two}
**Arcane Fury** first, **Arcane Strike** second. Don't want to hunt Eidolons? Then take **Molt Augmented** from the shop, and trade for Fury.
::::

::::note{#baruuk-note-focus for=54-focus-pick}
**Naramon** suits the fists, because Blood Rush and Weeping Wounds grow with your combo. Put the lenses on Baruuk and on Torid.
::::

::::note{#baruuk-note-genesis for=55-circuit-steel-choose}
Wait for the week with **Torid** and **Dual Ichor**. Torid is the one that matters. The fists can't take a Genesis.
::::

::::note{#baruuk-note-acolyte for=56-steel-1-acolytes}
One lone enemy is his weak point.

:::plan
Keep some soldiers near you. Lull them to empty Restraint, then turn the storm on the Acolyte. If your abilities stop, use Torid and keep away.
:::
::::

::::note{#baruuk-note-jupiter for=57-steel-2-jupiter}
For **Io** and **Callisto** his Lull is a good helper: sleeping enemies don't shoot at what you guard. Cast it each time a new group comes close.
::::

::::note{#baruuk-note-labs for=61-steel-6-labs}
Reactive Storm chooses the damage type for each enemy, so you needn't change the fists for the Murmur. Put Electricity or Radiation on your **gun** only.
::::

::::note{#baruuk-note-railjack for=62-railjack-2-far}
[Nautilus](db:items/sentinel-nautilus) comes from **Arva Vector** in Neptune Proxima, in the later reward rounds. He brings [Cordon](db:mods/cordon), which pulls a group together for your waves.
::::

::::note{#baruuk-note-deep-prepare for=63-deep-archimedea-prepare}
- **Easy to accept:** Dropped Guard, Undersupplied and Ammo Deficit. Your fists use no ammunition.
- **Avoid if you can:** Dull Blades, which weakens Blood Rush and Weeping Wounds. Fractured Armour. Powerless delays the storm by 50 kills.
- Shortened Reach makes Lull and the daggers smaller, but not the waves.
::::

::::note{#baruuk-note-deep-elite for=63-deep-archimedea-elite}
With **Powerless**, get the 50 kills with Torid's second form. In a squad, Lull keeps enemies off anyone who is being revived.
::::

::::note{#baruuk-note-temporal for=64-temporal-prepare}
**Dense Fog** hurts, because he makes no Overguard. Bring healing items. **Myopic Munitions** costs you little, as you fight close anyway.
::::

::::note{#baruuk-note-hokra for=65-tau-steel-hokra}
They get used to your damage, and the fists always choose the same kind for them.

:::plan
Keep the daggers up. When the damage drops, use the Amp as the step says, then go back to the storm.
:::
::::

::::note{#baruuk-note-shards for=66-shards-first}
**2 Crimson** (melee critical damage), **2 Azure** (health), **1 Azure** (health every second).
::::

::::note{#baruuk-note-weapons for=66-shards-weapons}
**Desert Wind** is your melee weapon, so finish it first. Then **Torid**, then **Laetum**.
::::

::::note{#baruuk-note-melee-waves for=68-feats-melee}
Take your guns off and let the fists do the work. Lull keeps the objective safe between storms.
::::

::::note{#baruuk-note-market for=71-market-melee-1}
**Desert Wind** gives no Mastery, so carry one of these weapons on your back while you play Baruuk. Sell it at rank 30 and take the next.
::::

::::note{#baruuk-note-vendors for=76-vendor-items-warframes-1}
You have Baruuk already. Keep him.
::::

::::note{#baruuk-note-prime for=80-primes-vaulted-warframes-1}
If you get **Baruuk Prime**, your mods move over, but the Forma and Reactor don't. Keep playing the one you've finished.
::::

:::step{#baruuk-blueprints kind=grind priority=recommended est=3h after=35-orbs-exploiter grants="Baruuk, the Warframe of this build" learn="hb:10-reputation#open-world-groups,hb:07-foundry#build-queue"}
### Buy Baruuk from Little Duck
You need **rank 3** with Vox Solaris and 20,000 standing to spend. Nothing depends on luck. In the **Circuit**, Baruuk's blueprints also come round in some weeks.

1. Talk to **Little Duck** in Fortuna **as the Operator**, and hand in Toroids.
2. **Rank 1:** 5,000 standing, 50,000 Credits and one Vega, one Calda and one Sola Toroid.
3. **Rank 2:** 22,000 standing, 100,000 Credits, 1 Vega Toroid and 1 **Gyromag Systems**.
4. Buy the main **Baruuk** blueprint for 5,000.
5. **Rank 3:** 44,000 standing, 250,000 Credits, 1 Calda Toroid and 1 **Atmo Systems**.
6. Buy the **Neuroptics**, **Chassis** and **Systems** for 5,000 each.
7. Build the parts (12 hours), then Baruuk: 25,000 Credits, 1 Orokin Cell and **3 days**.

The daily limit spreads this over several days. Repeat the two big bosses: one toroid from them is worth many small ones.

Done when: Baruuk is building. Or you go on with the story on Rhino and hand in toroids each day until rank 3.
:::

:::step{#baruuk-storm kind=grind priority=recommended est=2h after=38-new-war-3 grants="Reactive Storm, the most important mod of this build" ifSkipped="Your fists deal only Impact and rarely cause a status. They feel weak against armour" learn="hb:10-reputation#the-six-relay-factions"}
### Earn Reactive Storm
It costs **25,000 standing** at rank 5 with **Arbiters of Hexis** or **New Loka**. Most of that comes by itself while you wear their symbol.

1. Open the **Syndicate** console in your ship. Pledge to the one of the two that your side likes.
2. Play its three daily missions, find the hidden **medallions** and hand them in at a relay.
3. Keep what the ranks cost: 1 Forma, a Reactor or Catalyst, 2 **Aya**, then 3 Aya.
4. At rank 5 buy **Reactive Storm**, rank it up with Endo and fit it on Baruuk, not on the fists.
5. Don't want to wait? Trade for it with Platinum. It's the best purchase this build can make.

Done when: Reactive Storm is fitted. Or your standing is growing, and you use Continuity in its slot until then.
:::
