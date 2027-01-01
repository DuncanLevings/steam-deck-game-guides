---
id: saryn
title: "Saryn, the poisoner"
summary: "Poison that helps every weapon you hold. The default is a calm tank: three buffs about once a minute, then shoot. The same Warframe also has a spore setup that clears whole rooms. Starts on Sedna."
sources:
  - { title: "LFCarry PRO team: Saryn guide, 21 November 2026. The tank setup", url: "https://lfcarry.com/guides/warframe-saryn", patch: "44.1" }
  - { title: "warframe.today: Saryn. The spore setup", url: "https://warframe.today/frames/saryn/", patch: "43.04" }
  - { title: "WarframeGodBuilds: Saryn starter and optimised, 9 November 2026. Seven mods for eight slots", url: "https://warframegodbuilds.com/frames/saryn/builds", patch: "44.1" }
  - { title: "LFCarry PRO team: Torid, 21 November 2026", url: "https://lfcarry.com/guides/warframe-torid", patch: "44.1" }
  - { title: "Official Warframe Wiki: Saryn abilities", url: "https://wiki.warframe.com/w/Saryn/Abilities", patch: "45" }
online: "Saryn built from the boss of Sedna, with a Reactor and the starter mods"
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Saryn", from: "goal:saryn-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path" }
goals:
  - id: saryn-frame
    kind: item
    target: "[Saryn](db:items/warframe-saryn) built and equipped"
    by: "29-chimera"
    unlocks: "The main stage of this build"
    steps: [saryn-parts]
  - id: saryn-venom-goal
    kind: item
    target: "[Venom Dose](db:mods/venom-dose)"
    by: "51-perita"
    unlocks: "+100% Corrosive damage on every weapon for about a minute"
    steps: [saryn-venom-dose]
  - id: saryn-roar-goal
    kind: other
    target: "**Roar** in place of Miasma, in mod setup A"
    by: "53-arcanes"
    unlocks: "The third buff of the tank setup"
    steps: [saryn-roar]
  - id: saryn-torid-goal
    kind: item
    target: "[Torid](db:items/primary-torid) with its Incarnon Genesis"
    by: "56-steel-1"
    unlocks: "The main weapon for the Steel Path"
    steps: [saryn-torid]
  - id: saryn-arcanes
    kind: item
    target: "[Arcane Sculptor](db:mods/arcane-sculptor) and [Arcane Aegis](db:mods/arcane-aegis)"
    by: "63-deep-archimedea"
    unlocks: "Cheap casts and refilling shields"
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur" }
      - { stage: main, item: "[Saryn](db:items/warframe-saryn)", via: "[First part from the boss](step:26-sedna-boss), then [repeat her](step:saryn-parts)", fallback: "Rhino until she is built" }
      - { stage: endgame, item: "Saryn with 4 Forma and two mod setups: tank in A, spores in B", via: "step:22-build-pick-daily", fallback: "The tank setup alone" }
  - slot: Primary
    tiers:
      - { stage: rhino, item: "[Boltor](db:items/primary-boltor) or [Hek](db:items/primary-hek)", via: "step:05-rhino-junction", fallback: "Any rifle with Serration" }
      - { stage: main, item: "[Nataruk](db:items/primary-nataruk)", via: "step:38-new-war-3-rewards", fallback: "Boltor or Hek until then" }
      - { stage: endgame, item: "[Torid](db:items/primary-torid) with its Incarnon Genesis", via: "[The Genesis](step:55-circuit-steel-first), on [the Torid you built](step:saryn-torid)", fallback: "Nataruk, or the plain Torid" }
  - slot: Secondary
    tiers:
      - { stage: rhino, item: "[Furis](db:items/secondary-furis)", via: "step:03-venus-junction", fallback: "[Lex](db:items/secondary-lex), bought ready-made at Mastery Rank 3" }
      - { stage: main, item: "[Laetum](db:items/secondary-laetum) at Mastery Rank 14", via: "step:40-zariman-incarnon", fallback: "Furis or Lex" }
      - { stage: endgame, item: "Laetum", via: "You own it", fallback: "[Kuva Nukor](db:items/secondary-kuva-nukor) from a Lich" }
  - slot: Melee
    tiers:
      - { stage: rhino, item: "[Orthos](db:items/melee-orthos)", via: "Market blueprint, Mastery Rank 2", fallback: "Any sword" }
      - { stage: main, item: "Orthos. Toxic Lash counts double on melee hits", via: "You own it", fallback: "Any fast, long melee weapon" }
      - { stage: endgame, item: "[Dual Ichor](db:items/melee-dual-ichor) with its Genesis", via: "step:55-circuit-steel-second", fallback: "Orthos" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon) with [Vacuum](db:mods/vacuum)", via: "step:03-venus-junction", fallback: "None" }
      - { stage: main, item: "Any companion with Vacuum or [Fetch](db:mods/fetch)", via: "You own it", fallback: "Taxon" }
      - { stage: endgame, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla)", via: "step:78-pets-companions-1", fallback: "Any companion with Vacuum or Fetch" }
  - slot: Arcanes
    tiers:
      - { stage: main, item: "None needed. [Arcane Guardian](db:mods/arcane-guardian) if you get one", via: "Trading, or the two bigger giants in [the full night hunt](step:53-arcanes-tridolon)", fallback: "Empty slots" }
      - { stage: endgame, item: "[Arcane Sculptor](db:mods/arcane-sculptor) and [Arcane Aegis](db:mods/arcane-aegis). For spores: [Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize)", via: "Uranus Proxima for Sculptor, Vesper Strait for Aegis, [Molt Augmented](step:53-arcanes-holdfasts)", fallback: "[Molt Efficiency](db:mods/molt-efficiency) in Sculptor's place" }
  - slot: Focus school
    tiers:
      - { stage: main, item: "Zenurik, for energy", via: "step:17-second-dream-focus", fallback: "The school you have" }
      - { stage: endgame, item: "Zenurik, fully opened", via: "step:54-focus-one-school", fallback: "The school you have" }
  - slot: Archon Shards
    tiers:
      - { stage: endgame, item: "No list names shards for her. Our suggestion: 2 Crimson for Duration, 1 Crimson for Strength, 2 Azure for shields", via: "step:66-shards-first", fallback: "Whatever drops, Crimson first" }
---

::::play{#saryn-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#saryn-play-main stage=main}
Two ways to play her. Start with the **tank** way. It is the default here and needs the fewest buttons.
- **Skill bar:** 1 **Spores** (25 energy), 2 **Molt** (50), 3 **Toxic Lash** (50), 4 **Miasma** (75).
  - **Toxic Lash** adds 30% of each gun hit, or 60% of each melee hit, as Toxin for 45 seconds.
  - **Spores** infect one enemy, last until the host dies and grow stronger with up to seven hosts.
  - **Molt** leaves a decoy, clears every status effect from you and makes you faster for a moment.
  - **Miasma** poisons everyone within 20 metres, and hits spore carriers four times as hard.
- **In a fight:** 1. Cast Toxic Lash before the first shot. 2. Put Spores on an enemy in the thickest group. 3. Shoot that group. Every hit bursts the spores and spreads them. 4. Cast Lash again when it runs out. That is two buttons and a gun.
- **Positioning and defence:** fight from cover, a few steps behind the crowd. Cast Molt when you burn, bleed or get shot, and walk away from it. It is free of any animation, so you can use it while moving.
- **Spore version:** with many enemies, wait until the whole room is infected, then press Miasma. Keep at least one carrier alive and Spores keep growing for the rest of the mission. One more aimed cast and one more button.
- **Bosses:** Toxic Lash, then your best single-target weapon. Spores need a crowd, so don't count on them here. Molt can draw some of the fire away from you.
- **Watch out for:** when nobody carries a spore any more, their damage falls quickly. Casting Spores again also costs a fifth of it, so don't repeat it without need.
::::

::::play{#saryn-play-endgame stage=endgame}
- **Skill bar, tank setup (A):** 1 **Spores, held** for Venom Dose, 2 **Molt**, 3 **Toxic Lash**, 4 **Roar** from the Helminth. Three of them are buffs. You press four buttons about once a minute, then only shoot.
- **Skill bar, spore setup (B):** 1 **Spores**, 2 **Roar**, 3 **Toxic Lash**, 4 **Miasma**. Molt is gone here, so you can't clear status effects.
- **In a fight, tank:** 1. Molt. With [Arcane Sculptor](db:mods/arcane-sculptor) fitted, the next 12 seconds of casts should be cheap. That Molt counts for this arcane is our reading of both texts. To be confirmed while playing. 2. Hold Spores for +100% Corrosive damage on your weapons. 3. Toxic Lash. 4. Roar. 5. Shoot until the first icon fades, then repeat.
- **In a fight, spores:** Roar and Toxic Lash, Spores into a thick group, one burst of fire to spread them, and Miasma when the room is infected.
- **Positioning and defence:** the tank lives on shields. Adaptation makes repeated hits of one type weaker, and the shields refill fast, so step behind cover for a moment whenever they are empty. The spore setup is fragile. Stay out of sight and let the poison work.
- **Bosses:** tank setup, all four buffs, then Torid in its Incarnon form. She is at her weakest against a lone target, so the gun does the work.
- **Watch out for:** Toxin damage goes through shields. Bring Molt or leave the cloud.
- **Hardest weeklies:** we found no published solo clear of the Elite versions with this build. Use a public squad for them.
  - **Anemic Shields** or **Lethargic Shields:** both break the tank setup. Take the spore setup, or skip that rule.
  - **Shortened Reach** halves the spread, and **Constricted** starves the spore setup. Take the tank setup.
  - **Powerless:** your gun must win the first 50 kills.
::::

::::bracket{#saryn-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#saryn-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#saryn-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#saryn-main-start stage=main levels="New Saryn, rank 0 to 30" after=29-chimera}
- **Mods:** [Intensify](db:mods/intensify), [Continuity](db:mods/continuity), [Stretch](db:mods/stretch), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Vitality](db:mods/vitality) and [Regenerative Molt](db:mods/regenerative-molt). The published list stops at seven. Put [Redirection](db:mods/redirection) in the eighth slot as a stand-in.
- **No Regenerative Molt yet?** Use [Steel Fiber](db:mods/steel-fiber) there.
- **Aura:** [Corrosive Projection](db:mods/corrosive-projection). **Exilus:** [Power Drift](db:mods/power-drift), or leave it empty.
- **Gear check:** a Reactor fitted, and Toxic Lash still running when you've cleared a room with it.
::::

::::bracket{#saryn-main-middle stage=main levels="Rank 30, 1 or 2 Forma" after=39-veilbreaker}
- **Mods, turning into the tank:** [Blind Rage](db:mods/blind-rage), [Continuity](db:mods/continuity), [Venom Dose](db:mods/venom-dose), [Flow](db:mods/flow), [Redirection](db:mods/redirection), [Vitality](db:mods/vitality), [Fast Deflection](db:mods/fast-deflection) and [Streamline](db:mods/streamline).
- **Stand-ins:** Vitality keeps the place of Adaptation. Streamline keeps the last place, and pays for part of Blind Rage's cost. No Blind Rage yet? Use Intensify.
- **Fast Deflection:** the version you want says +90% Shield Recharge. Weaker copies have the same name.
- **Weapon:** [Nataruk](db:items/primary-nataruk) with [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Rime Rounds](db:mods/rime-rounds) and [Thermite Rounds](db:mods/thermite-rounds). These are ordinary stand-ins for its published list.
- **Gear check:** you can survive ten minutes at level 60 without a revive.
::::

::::bracket{#saryn-main-finished stage=main levels="2 or 3 Forma" after=51-perita}
- **Mods:** [Precision Intensify](db:mods/precision-intensify), [Blind Rage](db:mods/blind-rage), [Primed Continuity](db:mods/primed-continuity), [Venom Dose](db:mods/venom-dose), [Primed Flow](db:mods/primed-flow), [Primed Redirection](db:mods/primed-redirection), [Vitality](db:mods/vitality) and [Fast Deflection](db:mods/fast-deflection). Vitality still holds Adaptation's place.
- **Stand-ins:** the plain Continuity, Flow and Redirection for the Primed ones, and Intensify for Precision Intensify. Never fit two versions of one mod.
- **Aura:** [Growing Power](db:mods/growing-power) or Corrosive Projection. **Exilus:** Power Drift.
- **Gear check:** Venom Dose owned, or your standing on the way, and two buffs running for most of a fight.
::::

::::bracket{#saryn-endgame-first stage=endgame levels="Steel Path, 3 or 4 Forma" after=57-steel-2-jupiter}
- **Mods:** [Precision Intensify](db:mods/precision-intensify), [Blind Rage](db:mods/blind-rage), [Primed Continuity](db:mods/primed-continuity), [Venom Dose](db:mods/venom-dose), [Primed Flow](db:mods/primed-flow), [Primed Redirection](db:mods/primed-redirection), [Adaptation](db:mods/adaptation) and [Fast Deflection](db:mods/fast-deflection).
- **Why Precision Intensify:** it raises only the fourth ability, and that is now Roar.
- **Helminth:** Roar over Miasma.
- **Aura:** Growing Power. **Exilus:** [Primed Sure Footed](db:mods/primed-sure-footed) is a login gift from day 400. Power Drift until then.
- **Arcanes:** [Molt Efficiency](db:mods/molt-efficiency) and [Arcane Guardian](db:mods/arcane-guardian) as stand-ins.
- **Torid mods, in this order:** [Galvanized Chamber](db:mods/galvanized-chamber), [Critical Delay](db:mods/critical-delay), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Primed Cryo Rounds](db:mods/primed-cryo-rounds), [High Voltage](db:mods/high-voltage), [Vile Acceleration](db:mods/vile-acceleration) and [Rifle Elementalist](db:mods/rifle-elementalist). This order gives Blast and Corrosive. Arcane: [Primary Merciless](db:mods/primary-merciless).
- **Gear check:** a Steel Path Exterminate at level 130 without dying.
::::

::::bracket{#saryn-endgame-final stage=endgame levels="4 Forma, arcanes at rank 5" after=66-shards-others}
- **Setup A, tank:** the eight mods above, all at full rank. Arcanes [Arcane Sculptor](db:mods/arcane-sculptor) and [Arcane Aegis](db:mods/arcane-aegis). Roar over Miasma.
- **Setup B, spores:** [Umbral Intensify](db:mods/umbral-intensify), [Stretch](db:mods/stretch), [Overextended](db:mods/overextended), [Transient Fortitude](db:mods/transient-fortitude), [Primed Continuity](db:mods/primed-continuity), [Blind Rage](db:mods/blind-rage), [Umbral Vitality](db:mods/umbral-vitality) and [Primed Flow](db:mods/primed-flow). Aura Growing Power, exilus [Cunning Drift](db:mods/cunning-drift), arcanes [Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize). Roar over Molt.
- **Shards, our suggestion:** 2 Crimson for Ability Duration, 1 Crimson for Ability Strength, 2 Azure for shields.
- **Gear check:** ten minutes of Steel Path Survival alone, in setup A, with no buff running out for long.
::::

::::loot{#saryn-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#saryn-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#saryn-loot-sedna from=22-build-pick to=35-orbs}
- **Look for:** [Blind Rage](db:mods/blind-rage), [Overextended](db:mods/overextended) and [Transient Fortitude](db:mods/transient-fortitude) from Orokin Vaults on Deimos, [Fast Deflection](db:mods/fast-deflection), and 1 Orokin Cell for Saryn herself.
- **Equip if found:** [Saryn](step:26-sedna-boss), one part for each win. [Growing Power](db:mods/growing-power), a rare drop from the copy you call with the first offering [in The Silver Grove](step:30-side-1-grove-1).
- **Swap when:** Saryn is built and has a Reactor. Keep Rhino until she is rank 30.
::::

::::loot{#saryn-loot-war from=36-new-war-1 to=47-prologue-tau}
- **Look for:** [Primed Continuity](db:mods/primed-continuity), [Primed Flow](db:mods/primed-flow) and [Primed Redirection](db:mods/primed-redirection) from Baro Ki'Teer. Save Ducats for them. [Precision Intensify](db:mods/precision-intensify) is a rare boss drop in the laboratories.
- **Equip if found:** [Nataruk](step:38-new-war-3-rewards), then [Laetum](step:40-zariman-incarnon) at Mastery Rank 14.
- **Swap when:** a Primed mod has a higher number on its card than your plain one. At low rank it may not.
::::

::::loot{#saryn-loot-tau from=48-tau-1 to=55-circuit-steel}
- **Look for:** [Adaptation](db:mods/adaptation) and the Galvanized mods in the Arbitration shop, and [Critical Delay](db:mods/critical-delay) and [Vile Acceleration](db:mods/vile-acceleration) from Orokin Vaults for Torid.
- **Equip if found:** [Galvanized Chamber](step:52-galvanized-buy-four), and [Torid's Genesis](step:55-circuit-steel-first) in its week.
- **Swap when:** Torid has its Genesis and a few Forma. Until then keep Nataruk.
::::

::::loot{#saryn-loot-steel from=56-steel-1 to=62-railjack-2}
- **Look for:** [Primary Merciless](db:mods/primary-merciless) and [Secondary Merciless](db:mods/secondary-merciless) from Acolytes, 21 copies each, and Umbra Forma.
- **Equip if found:** [Primary Arcane Adapter](step:57-steel-2-teshin). [Arcane Aegis](db:mods/arcane-aegis), a rare reward in Vesper Strait [in Venus Proxima](step:62-railjack-2-near). [Arcane Sculptor](db:mods/arcane-sculptor) from The Kuva Wytch or Scoria's Angel, Uranus Proxima.
- **Swap when:** you own Sculptor at any rank. Its effect matters more than a ranked stand-in.
::::

::::loot{#saryn-loot-weekly from=63-deep-archimedea to=70-mastery}
- **Look for:** Crimson and Azure shards, and the last copies of your arcanes.
- **Equip if found:** [Tauforged shards](step:66-shards-first) in place of plain ones.
- **Swap when:** setup A is finished. Only then spend Forma on setup B.
::::

::::loot{#saryn-loot-collection from=71-market to=83-tribute}
- **Look for:** nothing new for this build. Take [Primed Sure Footed](db:mods/primed-sure-footed) if the login calendar offers it.
- **Equip if found:** [Panzer Vulpaphyla](step:78-pets-companions-1), if you still play with a simple sentinel.
- **Swap when:** you own Saryn Prime. Move the Reactor, Forma and shards plan to her, and keep the old one.
::::

::::note{#saryn-note-circuit-week for=18-duviri-week}
If **Saryn** is one of this week's Warframes, choose her. The Circuit gives all her parts, and her special mod there is [Venom Dose](db:mods/venom-dose), the main mod of this build.
::::

::::note{#saryn-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#saryn-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#saryn-note-pledge for=10-phobos-pledge}
Pick **Steel Meridian** or **Red Veil**. Both sell Saryn's own mods, [Venom Dose](db:mods/venom-dose) and [Regenerative Molt](db:mods/regenerative-molt), at their top rank.
::::

::::note{#saryn-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#saryn-note-plan for=22-build-pick-warframe}
Saryn's parts come from the boss of Sedna. Buy her main blueprint in the **Market** for Credits. Save 2 Morphics, 1 Neural Sensors, 1 Control Module and 1 Orokin Cell for the build.
::::

::::note{#saryn-note-mods for=22-build-pick-mods}
All six Warframe mods in point 1 go into your first Saryn. Look for the aura [Corrosive Projection](db:mods/corrosive-projection) in the Nightwave shop too.
::::

::::note{#saryn-note-reactor for=22-build-pick-reactor}
Save this Reactor and the Exilus Adapter for **Saryn**.
::::

::::note{#saryn-note-forma for=22-build-pick-forma}
Use this first Forma on a weapon. Saryn takes 4 later, so keep the next ones.
::::

::::note{#saryn-note-swap for=23-helminth-swap}
Your swap is **Roar**, and that comes later. Practise now on Rhino with Empower, in setup B.
::::

::::note{#saryn-note-subsume for=23-helminth-subsume}
Give **Excalibur** or **Limbo**, not Rhino. This build takes Roar from a second Rhino.
::::

::::note{#saryn-note-arenas for=26-sedna-arenas}
Every extra fight with the boss costs 12 points, and you need about six. Win **Yam** rather than Nakki whenever you can: 15 points against 10.
::::

::::note{#saryn-note-kela for=26-sedna-boss}
You still play Rhino here. Each win gives one **Saryn** part, so a second and third win are never wasted.
:::plan
Iron Skin holds you up when she lands. Cast it again behind the wall before you step on the pads.
:::
::::

::::note{#saryn-note-umbral for=28-sacrifice-umbral}
Umbral Intensify and Umbral Vitality belong to the spore setup only. Rank 5 is enough for now. Put other Endo into [Blind Rage](db:mods/blind-rage).
::::

::::note{#saryn-note-ropalolyst for=29-chimera-ropalolyst}
Spores and Lash do nothing for your Amp, and the Amp breaks its shields.
:::plan
Take Rhino if Saryn is still below rank 30. With Saryn, leave a Molt beside the tower and cast Toxic Lash just before you shoot a glowing joint.
:::
::::

::::note{#saryn-note-grove for=30-side-1-grove-1}
The copy called by the **Nightfall Apothic** can drop [Growing Power](db:mods/growing-power), about 6 times in 100. Don't farm it now. Any Warframe uses it.
::::

::::note{#saryn-note-lich for=32-lich-create}
Created while you play **Saryn**, the weapon gets a **Toxin** bonus. That is a good one, so bring her. Not built yet? Leave this goal until she is.
::::

::::note{#saryn-note-arena-last for=33-steel-open-arenas}
Few enemies means few spores. Use Toxic Lash and a single-target gun, and leave a Molt behind you.
::::

::::note{#saryn-note-circulus for=33-steel-open-circulus}
Crowds suit her. Keep one spore carrier alive and the poison grows all the time. The Thrax ghosts still need your Amp.
::::

::::note{#saryn-note-war-gear for=36-new-war-1-gear}
Bring your best gun with Cold or Radiation. Toxic Lash goes on top of it. [Regenerative Molt](db:mods/regenerative-molt) or Vitality is worth more here than another damage mod.
::::

::::note{#saryn-note-stock for=39-veilbreaker-stock}
This build needs no Archon mod. Buy the blueprints in the order shown.
::::

::::note{#saryn-note-archon for=39-veilbreaker-archon}
Bring Nataruk with Cold.
:::plan
Keep Toxic Lash up for the soldiers, who are weak to Toxin. Save a Molt for the boss. Your gun does the damage, because stripping armour doesn't work on it.
:::
::::

::::note{#saryn-note-incarnon for=40-zariman-incarnon}
Laetum is your second gun. **Torid** comes first, so don't spend your only Catalyst here.
::::

::::note{#saryn-note-constellations for=41-jade-constellations}
This quest opens **Uranus Proxima**. Its missions The Kuva Wytch and Scoria's Angel give [Arcane Sculptor](db:mods/arcane-sculptor) in 1 of 4 runs.
::::

::::note{#saryn-note-tank for=45-hollvania-tank}
:::plan
Cast Toxic Lash for the soldiers, and use the rocket launchers on the tank itself. When the laser sight finds you, leave a Molt and move away. It can draw the shot.
:::
::::

::::note{#saryn-note-arbitration for=52-galvanized-prepare}
Use the tank mods, never the spore ones. Abilities don't hurt the shield drones, so keep a precise gun ready.
::::

::::note{#saryn-note-buy for=52-galvanized-buy-four}
Torid uses only **Galvanized Chamber**. Buy that first, then Diffusion and Shot for Laetum. Aptitude can wait.
::::

::::note{#saryn-note-adaptation for=52-galvanized-all-twelve}
Buy [Adaptation](db:mods/adaptation) before the other Galvanized mods. It goes straight into setup A.
::::

::::note{#saryn-note-arcanes for=53-arcanes-rank-two}
The tank doesn't use Molt Augmented. Take **Primary Merciless** first, then the arcane you own most copies of: [Arcane Sculptor](db:mods/arcane-sculptor) or [Arcane Aegis](db:mods/arcane-aegis). Keep Molt Augmented for the spore setup.
::::

::::note{#saryn-note-focus for=54-focus-pick}
Blind Rage makes every cast dear, so **Zenurik** is the easy choice. Put the lenses on Saryn and Torid.
::::

::::note{#saryn-note-circuit for=55-circuit-steel-choose}
Wait for the week with **Torid** and **Dual Ichor** and take both. Play the story or another goal until it comes.
::::

::::note{#saryn-note-evolve for=55-circuit-steel-evolve}
On Torid choose **Final Fusillade**, **Swift Deliverance** and **Survivor's Edge**. Five direct hits charge it, with no need for weak points.
::::

::::note{#saryn-note-acolyte for=56-steel-1-acolytes}
:::plan
Hold all four buffs until it arrives. If it blocks your abilities, the ones already running are worth more than new ones. Use Molt as soon as you can cast again.
:::
::::

::::note{#saryn-note-teshin for=57-steel-2-teshin}
Buy the **Primary** adapter first, for Torid with [Primary Merciless](db:mods/primary-merciless).
::::

::::note{#saryn-note-steel-sedna for=60-steel-5-sedna}
Venom Dose adds Corrosive to any gun, which is what these soldiers fear. For Merrow use the tank setup.
::::

::::note{#saryn-note-steel-tank for=61-steel-6-tank}
In the second half, spores, Lash and Miasma lose their status effects. Go in with the tank setup and rely on Roar, Torid and the rockets.
::::

::::note{#saryn-note-railjack for=62-railjack-2-near}
Vesper Strait has [Arcane Aegis](db:mods/arcane-aegis) as a rare late reward. [Arcane Sculptor](db:mods/arcane-sculptor) comes from The Kuva Wytch or Scoria's Angel in Uranus Proxima, one of the far regions. A later story quest opens it.
::::

::::note{#saryn-note-deep for=63-deep-archimedea-prepare}
Read the rules before you pick a setup. **Anemic** or **Lethargic Shields:** spores. **Shortened Reach** or **Constricted:** tank. Both groups at once: another Warframe.
::::

::::note{#saryn-note-temporal for=64-temporal-prepare}
Same check as in Deep Archimedea. Corrosive from [Venom Dose](db:mods/venom-dose) suits Scaldra.
::::

::::note{#saryn-note-hokra for=65-tau-steel-hokra}
:::plan
Your poison is Toxin and Corrosive all the time, so they learn it quickly. Watch for the drop in damage and use your Amp at once.
:::
::::

::::note{#saryn-note-shards for=66-shards-first}
No published list names shards for her. Our choice: 2 Crimson for Duration, 1 Crimson for Strength, 2 Azure for shields.
::::

::::note{#saryn-note-helminth for=66-shards-helminth}
Never feed your only Saryn. You need 2 setups of the same one: Roar over Miasma in A, Roar over Molt in B.
::::

::::note{#saryn-note-weapons for=66-shards-weapons}
Finish **Torid** first, 5 Forma. Then Laetum and Dual Ichor.
::::

::::note{#saryn-note-stable for=70-mastery-stable}
Saryn counts, and so does Rhino. Never feed Saryn, and keep one Rhino.
::::

::::note{#saryn-note-collect for=74-boss-items-warframes-2}
You own Saryn already. Don't sell her after rank 30.
::::

::::note{#saryn-note-relays for=76-vendor-items-relays}
Already bought [Venom Dose](db:mods/venom-dose)? Then sell spare copies of it to other players.
::::

:::step{#saryn-parts kind=grind priority=recommended est=1h45m after=26-sedna-boss at="Merrow, Sedna" grants="The Warframe Saryn" ifSkipped="You go on with Rhino, and the main stage of this build stays closed."}
### Farm the Saryn parts on Merrow
Each win gives one part: **Neuroptics** or **Chassis** (39% each) or **Systems** (23%). About six wins is average. Merrow opens only with **25 Judgement Points** and takes 12.
1. Win **Yam** (15 points) or **Nakki** (10 points) when you're short, then beat Merrow again. A public squad is much quicker.
2. Buy the **Saryn** blueprint in the Market for Credits.
3. Start each part as soon as it drops, 12 hours and 15,000 Credits each:
   - **Chassis:** 1 Morphics, 1,000 Ferrite, 50 Rubedo.
   - **Neuroptics:** 1 Neural Sensors, 150 Circuits, 300 Polymer Bundle, 400 Salvage.
   - **Systems:** 1 Control Module, 1 Morphics, 550 Salvage, 350 Plastids.
4. Build Saryn: 25,000 Credits, 1 Orokin Cell and 72 hours.
5. Fit the Reactor you saved and rank her to 30.

Done when: all three parts have dropped, or you've won eight times and go on with Rhino. In that case come back on spare days, or trade for a Saryn Prime set.
:::

:::step{#saryn-venom-dose kind=grind priority=recommended est=3h after=39-veilbreaker at="Spread over your normal missions" grants="Venom Dose, the main mod of the tank setup" ifSkipped="Keep Vitality in its slot. Roar and Toxic Lash still work." learn="hb:10-reputation#the-six-relay-factions"}
### Buy Venom Dose
The mod costs **25,000 standing** at the top rank of **Steel Meridian** or **Red Veil**.
1. Wear the symbol of one of them in every mission from now on.
2. Play its three daily missions when you have time, and pick up the hidden **medallions**.
3. Pay for each rank when the bar is full. The higher ones ask for a Forma, then a Reactor or Catalyst, then Aya.
4. At rank 5 buy [Venom Dose](db:mods/venom-dose), and raise it to full rank.

Short of time? Other players sell these mods for Platinum. It's also the special mod of Saryn's week in the Circuit.

Done when: you own Venom Dose by standing or by trade, or you've decided to fit Vitality for now.
:::

:::step{#saryn-roar kind=grind priority=recommended est=2h30m after=saryn-parts at="Fossa, Venus, then the Helminth" grants="Roar on Saryn" ifSkipped="Keep Miasma as your fourth ability. You have one damage buff less." learn="hb:14-helminth-shards#swapping-an-ability"}
### Put Roar on Saryn
Roar comes from **Rhino**. He is easy to get again, so give the Helminth a second one.
1. Buy another **Rhino** blueprint in the Market and repeat **Fossa** until you have all three parts. Six wins is average.
2. Build him. He needs a free Warframe slot, but no Reactor.
3. Keep the better of your two Rhinos. Give the other to the **Helminth**. It takes 23 hours.
4. Sit in the chair as **Saryn** with mod setup **A** and infuse **Roar** in place of **Miasma**.

Later, when you build the spore setup in **B**, put Roar over **Molt** there instead.

Done when: setup A shows Roar as the fourth ability, or you've decided to keep Miasma for now.
:::

:::step{#saryn-torid kind=prep priority=recommended est=45m before=55-circuit-steel at="Dojo, Orb Vallis and Foundry" grants="The Torid, ready for its Genesis" ifSkipped="Pick another weapon in the Circuit and use Nataruk."}
### Build the Torid
The Steel Path Circuit gives only the upgrade. You need the weapon too. It wants Mastery Rank 4.
1. In your clan's Dojo, open the **Bio Lab** and replicate **Torid**.
2. Get 2 **Mutagen Mass**: the level 30 to 50 bounty in the Orb Vallis can give two at once.
3. Build it: 30,000 Credits, 2 Mutagen Mass, 4,500 Salvage, 600 Circuits and 1 Forma. It takes 24 hours.
4. Put in a **Catalyst** and rank it to 30.
5. Do the same for **Dual Ichor** if you have Mastery Rank 6: 4 Mutagen Mass, 15,000 Salvage, 1,200 Circuits and 1 Forma.

Done when: Torid is in your Arsenal, or your clan hasn't researched it and you've chosen Nataruk instead.
:::
