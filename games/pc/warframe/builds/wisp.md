---
id: wisp
title: "Wisp, the flower keeper"
summary: "Places flowers that give health, speed and shock to everyone near them, then shoots from among them. Great at holding a place and good in squads. Few buttons once you stand still. Starts late on the star chart, after a story quest."
sources:
  - { title: "WarframeGodBuilds: Wisp starter, 9 November 2026. Seven mods for eight slots", url: "https://warframegodbuilds.com/frames/wisp/builds/wisp-starter", patch: "44.1" }
  - { title: "warframe.today: Wisp. The finished setup", url: "https://warframe.today/frames/wisp/", patch: "44" }
  - { title: "LFCarry PRO team: Wisp guide, 21 November 2026. The airborne setup", url: "https://lfcarry.com/guides/warframe-wisp", patch: "44.1" }
  - { title: "LFCarry PRO team: Torid, 21 November 2026", url: "https://lfcarry.com/guides/warframe-torid", patch: "44.1" }
  - { title: "Official Warframe Wiki: Wisp abilities", url: "https://wiki.warframe.com/w/Wisp/Abilities", patch: "45" }
online: "Wisp built from the Ropalolyst, rank 14 or more so that all three motes work"
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Wisp", from: "goal:wisp-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path" }
goals:
  - id: wisp-frame
    kind: item
    target: "[Wisp](db:items/warframe-wisp) built and equipped"
    by: "33-steel-open"
    unlocks: "The main stage of this build"
    steps: [wisp-parts]
  - id: wisp-torid-goal
    kind: item
    target: "[Torid](db:items/primary-torid) with its Incarnon Genesis"
    by: "56-steel-1"
    unlocks: "The main weapon for the Steel Path"
    steps: [wisp-torid]
  - id: wisp-nourish-goal
    kind: other
    target: "**Nourish** in place of Sol Gate"
    by: "63-deep-archimedea"
    unlocks: "More energy from every orb, and Viral damage on your weapons"
    steps: [wisp-nourish]
  - id: wisp-arcanes
    kind: item
    target: "[Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize)"
    by: "63-deep-archimedea"
    unlocks: "Stronger motes and energy to spare"
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur" }
      - { stage: main, item: "[Wisp](db:items/warframe-wisp)", via: "[First part from the Ropalolyst](step:29-chimera-ropalolyst), then [repeat it](step:wisp-parts)", fallback: "Rhino until she is built" }
      - { stage: endgame, item: "Wisp with Forma and all eight mods at full rank", via: "step:22-build-pick-daily", fallback: "The ordinary versions of the mods" }
  - slot: Primary
    tiers:
      - { stage: rhino, item: "[Boltor](db:items/primary-boltor) or [Hek](db:items/primary-hek)", via: "step:05-rhino-junction", fallback: "Any rifle with Serration" }
      - { stage: main, item: "[Nataruk](db:items/primary-nataruk)", via: "step:38-new-war-3-rewards", fallback: "Boltor or Hek until then" }
      - { stage: endgame, item: "[Torid](db:items/primary-torid) with its Incarnon Genesis", via: "[The Genesis](step:55-circuit-steel-first), on [the Torid you built](step:wisp-torid)", fallback: "Nataruk, or the plain Torid" }
  - slot: Secondary
    tiers:
      - { stage: rhino, item: "[Furis](db:items/secondary-furis)", via: "step:03-venus-junction", fallback: "[Lex](db:items/secondary-lex), bought ready-made at Mastery Rank 3" }
      - { stage: main, item: "[Laetum](db:items/secondary-laetum) at Mastery Rank 14", via: "step:40-zariman-incarnon", fallback: "Furis or Lex" }
      - { stage: endgame, item: "Laetum", via: "You own it", fallback: "[Kuva Nukor](db:items/secondary-kuva-nukor) from a Lich" }
  - slot: Melee
    tiers:
      - { stage: rhino, item: "[Orthos](db:items/melee-orthos)", via: "Market blueprint, Mastery Rank 2", fallback: "Any sword" }
      - { stage: main, item: "Orthos. Swinging it in the air doesn't end your invisibility", via: "You own it", fallback: "Any melee weapon" }
      - { stage: endgame, item: "[Dual Ichor](db:items/melee-dual-ichor) with its Genesis", via: "step:55-circuit-steel-second", fallback: "Orthos" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon) with [Vacuum](db:mods/vacuum)", via: "step:03-venus-junction", fallback: "None" }
      - { stage: main, item: "Any companion with Vacuum or [Fetch](db:mods/fetch). Motes help it too", via: "You own it", fallback: "Taxon" }
      - { stage: endgame, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla)", via: "step:78-pets-companions-1", fallback: "Any companion with Vacuum or Fetch" }
  - slot: Arcanes
    tiers:
      - { stage: main, item: "[Arcane Energize](db:mods/arcane-energize) if you get one, or [Arcane Guardian](db:mods/arcane-guardian)", via: "Trading, or the two bigger giants in [the full night hunt](step:53-arcanes-tridolon)", fallback: "Empty slots" }
      - { stage: endgame, item: "[Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize)", via: "[Molt Augmented](step:53-arcanes-holdfasts) and [Arcane Energize](step:53-arcanes-tridolon)", fallback: "[Molt Efficiency](db:mods/molt-efficiency) or Arcane Guardian" }
  - slot: Focus school
    tiers:
      - { stage: main, item: "Zenurik, for energy", via: "step:17-second-dream-focus", fallback: "The school you have" }
      - { stage: endgame, item: "Zenurik, fully opened", via: "step:54-focus-one-school", fallback: "The school you have" }
  - slot: Archon Shards
    tiers:
      - { stage: endgame, item: "No list names shards for her. Our suggestion: 3 Crimson for Strength, 1 Crimson for Duration, 1 Azure for health", via: "step:66-shards-first", fallback: "Whatever drops, Crimson first" }
---

::::play{#wisp-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#wisp-play-main stage=main}
- **Skill bar:** 1 **Reservoirs** (25 energy), 2 **Wil-O-Wisp** (35), 3 **Breach Surge** (50), 4 **Sol Gate** (25, then 12 each second).
  - **Reservoirs:** tap to choose the kind, hold to place it. A flower stays until you place more than six.
    - **Vitality:** +300 health and 30 health a second.
    - **Haste:** +20% movement and melee speed, +30% fire rate. Opens at Wisp rank 7.
    - **Shock:** stuns up to five enemies within 15 metres every 3 seconds. Opens at rank 14.
  - **Wil-O-Wisp** sends out a copy and hides you. Press again to jump to it.
  - **Breach Surge** blinds enemies in sight within 18 metres for 16 seconds.
  - **Sol Gate** is a long beam. You rarely need it.
- **In a fight:** 1. Place Vitality, Haste and Shock side by side where you'll fight. 2. Walk through them. 3. Shoot. 4. When a timer runs low, step back among the flowers. While you stand there it doesn't run down.
- **How many buttons:** three placements for each new place, then only your gun. When you keep moving, place just Vitality.
- **Positioning and defence:** in the air, Wisp and her companion are invisible until she fires or lands. Jump between two rooms, and land softly. In trouble, hold 2 and let go: you jump away and can't be hurt for 3 seconds.
- **Bosses:** put the three flowers behind cover, near the boss. Shoot from there, and go back whenever the health runs low. Breach Surge first if helpers crowd you.
- **Watch out for:** without motes she's fragile. Nullifier bubbles remove both your motes and any flower they touch. Don't use Shock in Spy missions.
::::

::::play{#wisp-play-endgame stage=endgame}
- **Skill bar:** 1 **Reservoirs**, 2 **Wil-O-Wisp**, 3 **Breach Surge**, 4 **Nourish** from the Helminth. Before the swap, 4 is still Sol Gate. Number 1 matters most, then 4.
- **In a fight:** 1. Get a few kills first, so that [Molt Augmented](db:mods/molt-augmented) and [Growing Power](db:mods/growing-power) are running. 2. Place the three flowers. They keep the Strength you had at that moment. 3. Cast Nourish. 4. Shoot with Torid and stay close. 5. Cast Nourish again when it ends.
- **How many buttons:** four casts to set up, then one now and then.
- **Positioning and defence:** pick a corner with one or two entrances and put the flowers there. Shock stuns whoever comes in. Breach Surge buys you 16 seconds if they still break through. Wil-O-Wisp is your way out.
- **Bosses:** flowers first, Nourish, then Torid in its Incarnon form. For a boss that moves, place a second Vitality on the other side of the room.
- **Watch out for:** health alone doesn't save you at these levels. Never stand still outside the flowers, and don't wait for a low health bar before you jump away.
- **The airborne setup** in the last bracket hits harder while you're invisible. It asks you to glide and shoot all the time, which is hard work on sticks. It's an extra, not the goal.
- **Hardest weeklies:** we found no published solo clear of the Elite versions with this build. Use a public squad for them. Your motes help all four players.
  - **Abbreviated Abilities** halves your mote timers, so stay among the flowers.
  - **Constricted** cuts your energy. Place the flowers once and don't move on without need.
  - **Powerless:** your gun must win the first 50 kills.
::::

::::bracket{#wisp-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#wisp-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#wisp-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#wisp-main-start stage=main levels="New Wisp, rank 0 to 30" after=30-side-1}
- **Mods:** [Intensify](db:mods/intensify), [Continuity](db:mods/continuity), [Stretch](db:mods/stretch), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Vitality](db:mods/vitality) and [Redirection](db:mods/redirection). The published list stops at seven. Put [Steel Fiber](db:mods/steel-fiber) in the eighth slot as a stand-in.
- **Aura:** [Growing Power](db:mods/growing-power), or [Corrosive Projection](db:mods/corrosive-projection) until you have it. **Exilus:** [Power Drift](db:mods/power-drift), from the Power Test on Lua.
- **Gear check:** Wisp at rank 14 or higher, with all three kinds of flower on the wheel and a Reactor fitted.
::::

::::bracket{#wisp-main-middle stage=main levels="Rank 30, 1 or 2 Forma" after=39-veilbreaker}
- **Mods:** [Umbral Intensify](db:mods/umbral-intensify), [Transient Fortitude](db:mods/transient-fortitude), [Vitality](db:mods/vitality), [Continuity](db:mods/continuity), [Constitution](db:mods/constitution), [Stretch](db:mods/stretch), [Flow](db:mods/flow) and [Streamline](db:mods/streamline). Streamline is a stand-in for Augur Secrets.
- **No Transient Fortitude yet?** Keep [Steel Fiber](db:mods/steel-fiber) there. It costs Duration, so add it only together with Constitution.
- **Weapon:** [Nataruk](db:items/primary-nataruk) with [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Rime Rounds](db:mods/rime-rounds) and [Thermite Rounds](db:mods/thermite-rounds). These are ordinary stand-ins for its published list.
- **Gear check:** your motes last 30 seconds or more after you leave the flowers.
::::

::::bracket{#wisp-main-finished stage=main levels="2 or 3 Forma" after=51-perita}
- **Mods:** [Umbral Intensify](db:mods/umbral-intensify), [Transient Fortitude](db:mods/transient-fortitude), [Umbral Vitality](db:mods/umbral-vitality), [Primed Continuity](db:mods/primed-continuity), [Constitution](db:mods/constitution), [Stretch](db:mods/stretch), [Primed Flow](db:mods/primed-flow) and [Augur Secrets](db:mods/augur-secrets).
- **Stand-ins:** the plain Continuity, Flow and Vitality, and Streamline for Augur Secrets. Never fit two versions of one mod.
- **Aura:** Growing Power. **Exilus:** Power Drift.
- **Gear check:** ten minutes of level 60 Survival from one corner, without a revive.
::::

::::bracket{#wisp-endgame-first stage=endgame levels="Steel Path, 3 or more Forma" after=57-steel-2-jupiter}
- **Mods:** the same eight, as many as you can at full rank.
- **Arcanes:** [Molt Augmented](db:mods/molt-augmented) at the rank you have, and [Arcane Guardian](db:mods/arcane-guardian) or [Molt Efficiency](db:mods/molt-efficiency) until [Arcane Energize](db:mods/arcane-energize) comes.
- **Torid mods, in this order:** [Galvanized Chamber](db:mods/galvanized-chamber), [Critical Delay](db:mods/critical-delay), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Primed Cryo Rounds](db:mods/primed-cryo-rounds), [High Voltage](db:mods/high-voltage), [Vile Acceleration](db:mods/vile-acceleration) and [Rifle Elementalist](db:mods/rifle-elementalist). This order gives Blast and Corrosive, and Nourish adds Viral later. Arcane: [Primary Merciless](db:mods/primary-merciless).
- **Gear check:** a Steel Path Defense or Interception won from one set of flowers.
::::

::::bracket{#wisp-endgame-final stage=endgame levels="All mods and arcanes at full rank" after=66-shards-others}
- **Mods:** [Umbral Intensify](db:mods/umbral-intensify), [Transient Fortitude](db:mods/transient-fortitude), [Umbral Vitality](db:mods/umbral-vitality), [Primed Continuity](db:mods/primed-continuity), [Constitution](db:mods/constitution), [Stretch](db:mods/stretch), [Primed Flow](db:mods/primed-flow) and [Augur Secrets](db:mods/augur-secrets). Aura Growing Power, exilus Power Drift.
- **Arcanes:** [Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize). **Helminth:** Nourish over Sol Gate.
- **Shards, our suggestion:** 3 Crimson for Ability Strength, 1 Crimson for Ability Duration, 1 Azure for health.
- **Airborne setup, optional, in mod setup B:** [Blind Rage](db:mods/blind-rage), [Umbral Intensify](db:mods/umbral-intensify), [Transient Fortitude](db:mods/transient-fortitude), [Primed Continuity](db:mods/primed-continuity), [Constitution](db:mods/constitution), [Archon Stretch](db:mods/archon-stretch) and [Equilibrium](db:mods/equilibrium). Aura [Worthy Comradery](db:mods/worthy-comradery), exilus [Fused Reservoir](db:mods/fused-reservoir), arcanes [Arcane Crepuscular](db:mods/arcane-crepuscular) and [Arcane Bellicose](db:mods/arcane-bellicose), Nourish over Sol Gate. This list also has only seven mods. [Umbral Vitality](db:mods/umbral-vitality) is our stand-in for the eighth.
- **Gear check:** ten minutes of Steel Path Survival alone without leaving your corner for health.
::::

::::loot{#wisp-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#wisp-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#wisp-loot-chimera from=22-build-pick to=35-orbs}
- **Look for:** [Transient Fortitude](db:mods/transient-fortitude) from Orokin Vaults on Deimos, [Constitution](db:mods/constitution) from Nightmare missions, and the materials for Wisp: Hexenon, Oxium, Nitain Extract, Tellurium and 3 Orokin Cells.
- **Equip if found:** [Wisp](step:29-chimera-ropalolyst), one blueprint for each win. [Umbral Intensify](step:28-sacrifice-umbral), once its card beats plain Intensify. [Growing Power](db:mods/growing-power), a rare drop from the copy you call with the first offering [in The Silver Grove](step:30-side-1-grove-1).
- **Swap when:** Wisp is built, has a Reactor and reaches rank 14. Before that she lacks Shock.
::::

::::loot{#wisp-loot-war from=36-new-war-1 to=47-prologue-tau}
- **Look for:** [Primed Continuity](db:mods/primed-continuity) and [Primed Flow](db:mods/primed-flow) from Baro Ki'Teer, and [Augur Secrets](db:mods/augur-secrets) from level 30 to 50 bounties in Cetus.
- **Equip if found:** [Nataruk](step:38-new-war-3-rewards), then [Laetum](step:40-zariman-incarnon) at Mastery Rank 14.
- **Swap when:** a Primed or Umbral mod has a higher number on its card than your plain one. At low rank it may not.
::::

::::loot{#wisp-loot-tau from=48-tau-1 to=55-circuit-steel}
- **Look for:** Vitus Essence. You want it for Galvanized mods first and for Grendel's Locators after that. Also [Critical Delay](db:mods/critical-delay) and [Vile Acceleration](db:mods/vile-acceleration) for Torid.
- **Equip if found:** [Galvanized Chamber](step:52-galvanized-buy-four), [Molt Augmented](step:53-arcanes-holdfasts), and [Torid's Genesis](step:55-circuit-steel-first) in its week.
- **Swap when:** Torid has its Genesis and a few Forma. Until then keep Nataruk.
::::

::::loot{#wisp-loot-steel from=56-steel-1 to=62-railjack-2}
- **Look for:** [Primary Merciless](db:mods/primary-merciless) and [Secondary Merciless](db:mods/secondary-merciless) from Acolytes, 21 copies each, and Umbra Forma.
- **Equip if found:** [Primary Arcane Adapter](step:57-steel-2-teshin).
- **Swap when:** [Arcane Energize](db:mods/arcane-energize) drops or you can afford one. It replaces your stand-in at any rank.
::::

::::loot{#wisp-loot-weekly from=63-deep-archimedea to=70-mastery}
- **Look for:** Crimson shards, one Azure, and the last copies of your arcanes.
- **Equip if found:** [Tauforged shards](step:66-shards-first) in place of plain ones.
- **Swap when:** the relaxed setup is finished. Only then think about the airborne one.
::::

::::loot{#wisp-loot-collection from=71-market to=83-tribute}
- **Look for:** nothing new for this build, apart from [Fused Reservoir](db:mods/fused-reservoir) at Cephalon Suda or New Loka. It places one flower with all three effects, which saves buttons.
- **Equip if found:** [Panzer Vulpaphyla](step:78-pets-companions-1), if you still play with a simple sentinel.
- **Swap when:** you own Wisp Prime. Keep the old Wisp all the same.
::::

::::note{#wisp-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#wisp-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#wisp-note-pledge for=10-phobos-pledge}
**Cephalon Suda** and **New Loka** sell [Fused Reservoir](db:mods/fused-reservoir), Wisp's own mod: one flower with all three effects. It is handy, not needed, so either side is fine.
::::

::::note{#wisp-note-lua for=19-neptune-lua}
Lua's hidden test rooms give Drift mods. The **Power Test** pays [Power Drift](db:mods/power-drift), this build's utility mod.
::::

::::note{#wisp-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#wisp-note-plan for=22-build-pick-warframe}
All four Wisp blueprints come from the Ropalolyst, the boss in Chimera Prologue's part of the story. Start saving 1,200 **Hexenon**, 700 Oxium, 2 Nitain Extract, 2 Tellurium and 3 Orokin Cells now. Leave the 1 Argon Crystal until the day you build, because it decays.
::::

::::note{#wisp-note-mods for=22-build-pick-mods}
All six Warframe mods in point 1 go into your first Wisp, and **Redirection** is the seventh.
::::

::::note{#wisp-note-reactor for=22-build-pick-reactor}
Save this Reactor and the Exilus Adapter for **Wisp**.
::::

::::note{#wisp-note-forma for=22-build-pick-forma}
Use this first Forma on a weapon. Wisp isn't here yet, so save the next ones for her.
::::

::::note{#wisp-note-swap for=23-helminth-swap}
Your swap is **Nourish** over Sol Gate, and it comes in the endgame. Practise now on Rhino with Empower.
::::

::::note{#wisp-note-umbral for=28-sacrifice-umbral}
This build uses **Umbral Intensify** and **Umbral Vitality** together for good. Put your spare Endo there first.
::::

::::note{#wisp-note-ropalolyst for=29-chimera-ropalolyst}
Play Rhino here. Each win gives one **Wisp** blueprint, so this fight is your farm. Learn it well.
:::plan
Cast Roar after the third fall, just before you shoot its whole body. Keep Iron Skin up against the thin lasers, and still run from the giant one.
:::
::::

::::note{#wisp-note-grove for=30-side-1-grove-1}
The copy called by the **Nightfall Apothic** can drop the aura [Growing Power](db:mods/growing-power), about 6 times in 100. This build wants it, but don't farm it now.
::::

::::note{#wisp-note-build for=30-side-1-build}
Put **Wisp's parts** before all others: 12 hours each, then 72 hours for her.
::::

::::note{#wisp-note-lich for=32-lich-create}
Created while you play **Wisp**, the weapon gets a **Heat** bonus. Rhino gives Impact, so bring Wisp if she's ready.
::::

::::note{#wisp-note-arena-last for=33-steel-open-arenas}
:::plan
Place Vitality and Shock behind one wall at the start and fight there. Shock stuns whoever walks in.
:::
::::

::::note{#wisp-note-circulus for=33-steel-open-circulus}
Made for her: pick one room and put the three flowers near a life support tower. Go back to them after each walk.
::::

::::note{#wisp-note-nightmare for=33-steel-open-rest}
[Constitution](db:mods/constitution) drops in Nightmare missions, about 1 in 6 in its group. If a planet on your list shows one, play it.
::::

::::note{#wisp-note-profit for=35-orbs-profit-taker}
:::plan
Put Vitality and Haste where the boss will fall, not where it starts. Place new ones after each part of the fight. Haste also speeds up your guns.
:::
::::

::::note{#wisp-note-war-gear for=36-new-war-1-gear}
Bring Wisp with your best Cold or Radiation gun. Haste raises its fire rate by 30%.
::::

::::note{#wisp-note-stock for=39-veilbreaker-stock}
The relaxed setup needs no Archon mod. [Archon Stretch](db:mods/archon-stretch) is only for the airborne one. Buy the blueprints first.
::::

::::note{#wisp-note-archon for=39-veilbreaker-archon}
Motes help your whole squad, so place all three at every stop.
:::plan
In the boss room put Vitality at two places far apart. Shoot the head with Nataruk and Cold, and run to the nearer flower when you're hurt.
:::
::::

::::note{#wisp-note-incarnon for=40-zariman-incarnon}
Laetum is your second gun. **Torid** comes first, so don't spend your only Catalyst here.
::::

::::note{#wisp-note-tank for=45-hollvania-tank}
:::plan
Place flowers beside each barrier and wait there for the transponders. On the plaza, keep them away from the middle, where gas and shells land.
:::
::::

::::note{#wisp-note-arbitration for=52-galvanized-prepare}
Choose Defense, Interception or Excavation when one is up. Wisp is best when she can stay in one place. Shock stuns, but abilities don't hurt the shield drones.
::::

::::note{#wisp-note-buy for=52-galvanized-buy-four}
Torid uses only **Galvanized Chamber**. Buy that first, then Diffusion and Shot for Laetum. Aptitude can wait.
::::

::::note{#wisp-note-twelve for=52-galvanized-all-twelve}
Put 75 Vitus Essence aside for Grendel's three Locators. His Nourish does more for this build than the mods for weapons you don't use.
::::

::::note{#wisp-note-tridolon for=53-arcanes-tridolon}
[Arcane Energize](db:mods/arcane-energize) is one of your two arcanes. The Hydrolyst gives it about 1 time in 20, so a trade may be quicker.
::::

::::note{#wisp-note-arcanes for=53-arcanes-rank-two}
Take **Molt Augmented** to rank 5 first. Flowers keep the Strength you had when you placed them, so this arcane works for the whole mission.
::::

::::note{#wisp-note-focus for=54-focus-pick}
**Zenurik** suits her. Put the lenses on Wisp and Torid.
::::

::::note{#wisp-note-circuit for=55-circuit-steel-choose}
Wait for the week with **Torid** and **Dual Ichor** and take both. Play the story or another goal until it comes.
::::

::::note{#wisp-note-evolve for=55-circuit-steel-evolve}
On Torid choose **Final Fusillade**, **Swift Deliverance** and **Survivor's Edge**. Five direct hits charge it, with no need for weak points.
::::

::::note{#wisp-note-acolyte for=56-steel-1-acolytes}
:::plan
Run back to your flowers when the lights flicker, and fight there. They are already in place, so a block on your abilities matters less.
:::
::::

::::note{#wisp-note-teshin for=57-steel-2-teshin}
Buy the **Primary** adapter first, for Torid with [Primary Merciless](db:mods/primary-merciless).
::::

::::note{#wisp-note-sedna for=60-steel-5-sedna}
**Hydron** and **Berehynia** are your missions: one set of flowers holds the place. At Merrow, put Vitality on the ledge where you hide.
::::

::::note{#wisp-note-zariman for=61-steel-6-zariman}
In Void Cascade put a set of flowers beside each machine you clean. You may have six at once, so two full sets.
::::

::::note{#wisp-note-steel-tank for=61-steel-6-tank}
Shock's stun counts as a status effect, so don't rely on it in the second half. Vitality and Haste still help. The rockets do the work.
::::

::::note{#wisp-note-railjack for=62-railjack-2-ready}
Put a full set of flowers inside your own ship. Crew members pick up the motes too.
::::

::::note{#wisp-note-deep for=63-deep-archimedea-prepare}
Avoid **Constricted** and **Powerless** if you can. **Abbreviated Abilities** is fine as long as you stay among the flowers. **Shortened Reach** makes Shock and Breach Surge small.
::::

::::note{#wisp-note-temporal for=64-temporal-prepare}
Same check as in Deep Archimedea. Vitality heals all the time, which helps in **Dense Fog**.
::::

::::note{#wisp-note-hokra for=65-tau-steel-hokra}
:::plan
Fight beside your flowers and don't follow them into a tunnel. Your Viral and Corrosive will stop working for a while. Use your Amp then.
:::
::::

::::note{#wisp-note-shards for=66-shards-first}
No published list names shards for her. Our choice: 3 Crimson for Strength, 1 Crimson for Duration, 1 Azure for health.
::::

::::note{#wisp-note-weapons for=66-shards-weapons}
Finish **Torid** first, 5 Forma. Then Laetum and Dual Ichor.
::::

::::note{#wisp-note-stable for=70-mastery-stable}
Wisp counts. Never feed your only one to the Helminth.
::::

::::note{#wisp-note-collect for=74-boss-items-warframes-2}
You own Wisp already. Don't sell her after rank 30.
::::

:::step{#wisp-parts kind=grind priority=recommended est=3h after=29-chimera-ropalolyst at="The Ropalolyst, Jupiter" grants="The Warframe Wisp" ifSkipped="You go on with Rhino, and the main stage of this build stays closed."}
### Farm the Wisp blueprints
Each win gives one of four: the main blueprint (23%), **Chassis**, **Neuroptics** or **Systems** (26% each). Eight or nine wins is average. A public squad that knows the fight is much quicker than you alone.
1. Play **The Ropalolyst** two or three times a sitting, and go on with the story in between.
2. Start each part as soon as it drops, 12 hours and 15,000 Credits each:
   - **Chassis:** 500 Hexenon, 1 Argon Crystal, 700 Oxium, 2,750 Alloy Plate.
   - **Neuroptics:** 300 Hexenon, 2 Tellurium, 950 Plastids, 2,200 Polymer Bundle.
   - **Systems:** 400 Hexenon, 2 Nitain Extract, 950 Rubedo, 10,000 Salvage.
3. Fetch the **Argon Crystal** from a Void Survival on the day you start the Chassis.
4. Build Wisp: 25,000 Credits, 3 Orokin Cells and 72 hours.
5. Fit the Reactor you saved and rank her to 30.

Done when: you have all four blueprints, or you've won ten times and go on with Rhino. In that case come back on spare days, or trade for a Wisp Prime set.
:::

:::step{#wisp-torid kind=prep priority=recommended est=45m before=55-circuit-steel at="Dojo, Orb Vallis and Foundry" grants="The Torid, ready for its Genesis" ifSkipped="Pick another weapon in the Circuit and use Nataruk."}
### Build the Torid
The Steel Path Circuit gives only the upgrade. You need the weapon too. It wants Mastery Rank 4.
1. In your clan's Dojo, open the **Bio Lab** and replicate **Torid**.
2. Get 2 **Mutagen Mass**: the level 30 to 50 bounty in the Orb Vallis can give two at once.
3. Build it: 30,000 Credits, 2 Mutagen Mass, 4,500 Salvage, 600 Circuits and 1 Forma. It takes 24 hours.
4. Put in a **Catalyst** and rank it to 30.
5. Do the same for **Dual Ichor** if you have Mastery Rank 6: 4 Mutagen Mass, 15,000 Salvage, 1,200 Circuits and 1 Forma.

Done when: Torid is in your Arsenal, or your clan hasn't researched it and you've chosen Nataruk instead.
:::

:::step{#wisp-nourish kind=grind priority=recommended est=5h after=52-galvanized-all-twelve at="Arbitrations, Europa and the Helminth" grants="Nourish on Wisp: more energy from orbs, and Viral damage for your weapons" ifSkipped="Keep Sol Gate. Motes and your gun still do nearly everything." learn="hb:14-helminth-shards#swapping-an-ability"}
### Put Nourish on Wisp
Nourish comes from **Grendel**. Nothing here is random, but he takes some collecting.
1. Save 75 **Vitus Essence**. In the Arbiters of Hexis room buy his three **Locators**, 25 each.
2. Each Locator opens one mission on **Europa**, level 25 to 30, and gives one part for certain. Your **mods, arcanes, Gear and Operator don't work** there, so go in a public squad.
3. Buy the **Grendel** blueprint in the Market for Credits.
4. Read the parts in the Foundry before you start. Two of them need fish and animal tags from the Plains, and the Neuroptics needs 2 Argon Crystals.
5. Build him: 25,000 Credits, 3 Orokin Cells and 72 hours. Rank him to **30** for Mastery.
6. Give him to the **Helminth**, 23 hours. Then sit down as **Wisp** and infuse **Nourish** in place of **Sol Gate**.

Done when: Wisp shows Nourish as her fourth ability, or you've decided to keep Sol Gate for now.
:::
