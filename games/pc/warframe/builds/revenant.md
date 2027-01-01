---
id: revenant
title: "Revenant, the untouchable gunner"
summary: "A skin of charges blocks every hit, and one good gun does the killing. Two buttons and the trigger, so it is the calmest build here."
sources:
  - { title: "LFCarry: Revenant", url: "https://lfcarry.com/guides/warframe-revenant", patch: "44.1" }
  - { title: "WarframeGodBuilds: Revenant", url: "https://warframegodbuilds.com/frames/revenant/builds", patch: "44.1" }
  - { title: "warframe.today: Revenant", url: "https://warframe.today/frames/revenant/", patch: "44" }
  - { title: "WARFRAME Wiki: Revenant abilities", url: "https://wiki.warframe.com/w/Revenant/Abilities", patch: "read 31 December 2026" }
  - { title: "LFCarry: Torid Incarnon guide", url: "https://lfcarry.com/guides/warframe-torid", patch: "44.1" }
  - { title: "Shacknews: Laetum", url: "https://www.shacknews.com/article/142636/the-best-laetum-build-warframe", patch: "December 2024" }
online: "Revenant built, with Intensify and Continuity fitted"
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Revenant", from: "goal:revenant-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path" }
goals:
  - id: revenant-frame
    kind: item
    target: "[Revenant](db:items/warframe-revenant) built"
    by: "24-eris"
    unlocks: "The Revenant stage of this build"
    steps: [revenant-neuroptics]
  - id: revenant-roar
    kind: other
    target: "**Roar** in place of Danse Macabre"
    by: "33-steel-open"
    unlocks: "30% more damage for every weapon"
    steps: [revenant-second-rhino]
  - id: revenant-torid-owned
    kind: item
    target: "[Torid](db:items/primary-torid) at rank 30"
    by: "55-circuit-steel"
    unlocks: "Its upgrade in the Steel Path Circuit"
    steps: [revenant-torid]
  - id: revenant-mesmer-shield
    kind: rep
    target: "Cephalon Suda or The Perrin Sequence: rank 5, for [Mesmer Shield](db:mods/mesmer-shield)"
    by: "56-steel-1"
    unlocks: "3 more charges"
  - id: revenant-molt
    kind: item
    target: "[Molt Augmented](db:mods/molt-augmented) at rank 5"
    by: "56-steel-1"
    unlocks: "Up to 60% more Ability Strength"
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur, until Rhino is built" }
      - { stage: main, item: "[Revenant](db:items/warframe-revenant)", via: "[Mask of the Revenant](step:21-quills-mask) for the blueprint, then [his Neuroptics](step:revenant-neuroptics)", fallback: "Rhino" }
      - { stage: endgame, item: "[Revenant Prime](db:items/warframe-revenant-prime), only if you want the small extra stats", via: "Trading or Prime Resurgence", fallback: "[Revenant](db:items/warframe-revenant). He is enough for everything" }
  - slot: Primary
    tiers:
      - { stage: rhino, item: "[Boltor](db:items/primary-boltor)", via: "step:05-rhino-junction", fallback: "[Hek](db:items/primary-hek) from the Market" }
      - { stage: main, item: "[Nataruk](db:items/primary-nataruk)", via: "step:38-new-war-3-rewards", fallback: "[Boltor](db:items/primary-boltor), or the plain [Torid](db:items/primary-torid)" }
      - { stage: endgame, item: "[Torid](db:items/primary-torid) with its Incarnon Genesis", via: "step:55-circuit-steel-install", fallback: "[Nataruk](db:items/primary-nataruk)" }
  - slot: Secondary
    tiers:
      - { stage: rhino, item: "[Lex](db:items/secondary-lex)", via: "The Market, for Credits, from Mastery Rank 3", fallback: "Your starting pistol" }
      - { stage: main, item: "[Kuva Nukor](db:items/secondary-kuva-nukor)", via: "step:32-lich-kill", fallback: "[Lex](db:items/secondary-lex)" }
      - { stage: endgame, item: "[Laetum](db:items/secondary-laetum)", via: "step:40-zariman-incarnon", fallback: "[Kuva Nukor](db:items/secondary-kuva-nukor), below Mastery Rank 14" }
  - slot: Melee
    tiers:
      - { stage: rhino, item: "[Orthos](db:items/melee-orthos)", via: "The Market, from Mastery Rank 2", fallback: "Any sword" }
      - { stage: main, item: "[Dual Ichor](db:items/melee-dual-ichor)", via: "The Bio Lab in your clan, from Mastery Rank 6", fallback: "[Orthos](db:items/melee-orthos)" }
      - { stage: endgame, item: "[Dual Ichor](db:items/melee-dual-ichor) with its Incarnon Genesis", via: "step:55-circuit-steel-second", fallback: "The plain [Dual Ichor](db:items/melee-dual-ichor)" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon) with [Vacuum](db:mods/vacuum)", via: "step:03-venus-junction", fallback: "Any Sentinel" }
      - { stage: main, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla) with [Fetch](db:mods/fetch)", via: ":spoiler[Son] in the Necralisk, who revives a weakened one you caught on the Cambion Drift", fallback: "[Taxon](db:items/sentinel-taxon)" }
      - { stage: endgame, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla) with [Panzer Devolution](db:mods/panzer-devolution) and [Viral Quills](db:mods/viral-quills)", via: "It brings both mods with it", fallback: "Any companion you like" }
  - slot: Arcanes
    tiers:
      - { stage: rhino, item: "None. Normal missions don't need them", via: "Nothing to do yet" }
      - { stage: main, item: "None needed. Your skin does the work", via: "Nothing to do yet" }
      - { stage: endgame, item: "[Molt Augmented](db:mods/molt-augmented) and [Molt Efficiency](db:mods/molt-efficiency)", via: "step:53-arcanes-holdfasts", fallback: "[Arcane Energize](db:mods/arcane-energize) in place of Molt Efficiency, if energy is your problem" }
  - slot: Focus school
    tiers:
      - { stage: rhino, item: "Zenurik", via: "step:17-second-dream-focus", fallback: "The school you already chose" }
      - { stage: main, item: "Zenurik, for energy", via: "The same school. Keep a lens on Revenant", fallback: "The school you already chose" }
      - { stage: endgame, item: "Zenurik with all ten nodes open", via: "step:54-focus-one-school", fallback: "Its energy nodes first" }
  - slot: Archon Shards
    tiers:
      - { stage: rhino, item: "None", via: "They open much later" }
      - { stage: main, item: "Crimson for Ability Strength", via: "step:39-veilbreaker-segment", fallback: "Any Crimson shard" }
      - { stage: endgame, item: "3 Crimson for Strength and 2 Amber for casting speed", via: "step:66-shards-first", fallback: "Plain shards in the same colours" }
---

::::play{#revenant-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#revenant-play-main stage=main}
**Two buttons** and the trigger. Ability 2 keeps you alive, and 3 heals you.

- **Skill bar:** numbers without mods.
  - 1 **Enthrall** (25 energy, free on an enemy your skin has stunned): an enemy fights for you for 30 seconds and passes it on, up to 7 at once.
  - 2 **Mesmer Skin** (50): 6 charges, and each blocks one hit completely and stuns the attacker. It has **no timer**. This is the whole build.
  - 3 **Reave** (50): a one-second dash through enemies. Nothing can hurt you during it, and it steals health.
  - 4 **Danse Macabre** (25, then more each second): a spinning ring of beams. Fun for weak crowds, and the first to be swapped out.
- **In a fight:**
  1. Cast **Mesmer Skin** as soon as the mission starts.
  2. Shoot.
  3. At **two charges** left, step behind cover and cast it again.
  4. Low on health? **Reave** through a group.
- **Positioning and defence:** watch the number on the second ability, not your health. You can stand in the open while it is above two. After each blocked hit nothing can hurt you for one second.
- **Bosses:** a fresh skin first, then your best single-target gun. Recast while the boss is busy or moving.
- **Watch out for:**
  - The short moment of a **recast**. The old charges go before the new ones come, so never do it inside fire, gas or a red circle.
  - Damage over time isn't blocked. Walk out of burning ground.
  - Bubbles and fields that switch abilities off take the skin away at once.
::::

::::play{#revenant-play-endgame stage=endgame}
**Three buttons** and the trigger: 2, 3 and Roar on 4.

- **Skill bar:**
  - 1 **Enthrall:** now your refill tool. Free on a stunned enemy.
  - 2 **Mesmer Skin:** more than 20 charges with the full mod list.
  - 3 **Reave:** gives back 1 charge for every enthralled enemy you pass through.
  - 4 **Roar**, from the Helminth: 30% more damage for all your weapons, and more with your Strength.
- **In a fight:**
  1. **Mesmer Skin**, then **Roar**.
  2. Hold the trigger of the **Torid** on a group. Five direct hits charge its stronger form.
  3. Renew Roar when it ends. Nothing else has a clock.
  4. Charges getting low? Enthrall a stunned enemy, wait until a few have joined, and **Reave** through them. That refills the skin without the risky recast.
- **Positioning and defence:** stand where you see everyone. Recast only when the skin is nearly gone and no one is near, or refill it with Reave.
- **Bosses:** fresh skin, Roar as the weak point opens, then the gun. Bosses and Sentients shake off Enthrall quickly, so don't count on refills there.
- **Watch out for:**
  - **Enthralled enemies get in your gun's way.** The Torid's beam won't jump to them, and hitting them sets off neither Galvanized mods nor arcanes that need a critical hit or a status. Enthrall only to refill.
  - Energy. This mod list makes abilities expensive. Pick up every orb: [Equilibrium](db:mods/equilibrium) turns health orbs into energy.
  - **The weekly trials.** No abilities until 50 kills is the worst rule for you: play it like a shooter behind cover. 75% less energy also hurts. Shorter ability time barely matters to the skin, and less Overguard means nothing to you.
  - Two guides name Revenant as a good pick for the weekly trials. No published solo clear of the hardest version, with every rule on, was found. Use a **public squad** for it.
::::

::::bracket{#revenant-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#revenant-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#revenant-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#revenant-main-start stage=main levels="First fit, ordinary mods" after=24-eris}
- **Revenant mods:** [Intensify](db:mods/intensify), [Continuity](db:mods/continuity), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Redirection](db:mods/redirection), [Vitality](db:mods/vitality), [Stretch](db:mods/stretch). The published starter list stops at seven. [Steel Fiber](db:mods/steel-fiber) is a stand-in for the open eighth slot.
- **Aura:** [Growing Power](db:mods/growing-power), or [Steel Charge](db:mods/steel-charge) until you have it. **Exilus:** [Power Drift](db:mods/power-drift), or leave it empty.
- **Main gun:** [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Rime Rounds](db:mods/rime-rounds) and [Thermite Rounds](db:mods/thermite-rounds).
- **Arcanes and shards:** none yet.
- **Gear check:** Mesmer Skin shows at least 7 charges, and you finish a normal mission on Eris with your health never in danger.
::::

::::bracket{#revenant-main-finished stage=main levels="More Strength, and Roar" after=38-new-war-3}
- **Revenant mods:** [Umbral Intensify](db:mods/umbral-intensify), [Blind Rage](db:mods/blind-rage), [Transient Fortitude](db:mods/transient-fortitude), [Primed Continuity](db:mods/primed-continuity), [Primed Flow](db:mods/primed-flow), [Streamline](db:mods/streamline), [Stretch](db:mods/stretch), [Umbral Vitality](db:mods/umbral-vitality). Use [Continuity](db:mods/continuity), [Flow](db:mods/flow) and [Vitality](db:mods/vitality) until you have the better ones.
- **Aura:** [Growing Power](db:mods/growing-power). **Exilus:** [Power Drift](db:mods/power-drift).
- **Helminth:** **Roar** in place of Danse Macabre.
- **Forma:** one at a time, on the slots of the most expensive mods.
- **Torid before its upgrade:** [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Cryo Rounds](db:mods/cryo-rounds), [Stormbringer](db:mods/stormbringer), [Shred](db:mods/shred). These are ordinary stand-ins for the final list.
- **Gear check:** Mesmer Skin shows at least 15 charges, and you can pay for it and for Roar right after each other.
::::

::::bracket{#revenant-endgame-first stage=endgame levels="Steel Path opens" after=55-circuit-steel}
- **Revenant mods:** [Mesmer Shield](db:mods/mesmer-shield), [Blind Rage](db:mods/blind-rage), [Transient Fortitude](db:mods/transient-fortitude), [Umbral Intensify](db:mods/umbral-intensify), [Augur Secrets](db:mods/augur-secrets), [Primed Continuity](db:mods/primed-continuity), [Primed Flow](db:mods/primed-flow), [Equilibrium](db:mods/equilibrium).
- **No Mesmer Shield yet?** Leave [Streamline](db:mods/streamline) in its slot. You have about 3 charges fewer but save energy.
- **Aura:** [Corrosive Projection](db:mods/corrosive-projection). **Exilus:** [Power Drift](db:mods/power-drift). **Helminth:** Roar.
- **Arcanes:** [Molt Efficiency](db:mods/molt-efficiency) and [Molt Augmented](db:mods/molt-augmented), at any rank.
- **Torid mods, in this slot order:** [Galvanized Chamber](db:mods/galvanized-chamber), [Critical Delay](db:mods/critical-delay), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Primed Cryo Rounds](db:mods/primed-cryo-rounds), [High Voltage](db:mods/high-voltage), [Vile Acceleration](db:mods/vile-acceleration), [Rifle Elementalist](db:mods/rifle-elementalist). Heat and Cold must come before Electricity, so that you get Blast and Corrosive. It takes 5 Forma.
- **Torid stand-ins:** [Cryo Rounds](db:mods/cryo-rounds) for the Primed one, [Stormbringer](db:mods/stormbringer) for High Voltage, [Shred](db:mods/shred) for Vile Acceleration and [Serration](db:mods/serration) for Rifle Elementalist.
- **Torid upgrades:** Final Fusillade, Swift Deliverance, Survivor's Edge. Arcane: [Primary Merciless](db:mods/primary-merciless).
- **Gear check:** Mesmer Skin shows at least 17 charges without Mesmer Shield, or 20 with it. You finish a Steel Path mission on Earth without falling.
::::

::::bracket{#revenant-endgame-final stage=endgame levels="Weekly trials" after=66-shards-others}
- **Revenant mods:** the same eight, all at full rank. Aura, Exilus and Roar stay as well.
- **Arcanes:** [Molt Augmented](db:mods/molt-augmented) and [Molt Efficiency](db:mods/molt-efficiency) at rank 5. Swap the second for [Arcane Energize](db:mods/arcane-energize) if you run dry.
- **Shards:** 3 Crimson for Strength and 2 Amber for casting speed, Tauforged when you can. Amber makes the risky recast shorter.
- **Forma:** 4 to 5 on Revenant in all.
- **Laetum mods, in this slot order:** [Galvanized Diffusion](db:mods/galvanized-diffusion), [Galvanized Shot](db:mods/galvanized-shot), [Pistol Pestilence](db:mods/pistol-pestilence), [Primed Convulsion](db:mods/primed-convulsion), [Lethal Torrent](db:mods/lethal-torrent), [Hornet Strike](db:mods/hornet-strike), [Accelerated Isotope](db:mods/accelerated-isotope), [Primed Heated Charge](db:mods/primed-heated-charge). Exilus: [Lethal Momentum](db:mods/lethal-momentum). The ordinary [Convulsion](db:mods/convulsion) and [Heated Charge](db:mods/heated-charge) do until you have the Primed ones.
- **Laetum upgrades:** Rapid Wrath, Feather of Justice, Elemental Excess, Devouring Attrition.
- **Dual Ichor mods:** [Primed Pressure Point](db:mods/primed-pressure-point), [Blood Rush](db:mods/blood-rush), [Organ Shatter](db:mods/organ-shatter), [Weeping Wounds](db:mods/weeping-wounds), [Condition Overload](db:mods/condition-overload), [Primed Fever Strike](db:mods/primed-fever-strike), [Voltaic Strike](db:mods/voltaic-strike), [Berserker Fury](db:mods/berserker-fury). [Pressure Point](db:mods/pressure-point), [Fever Strike](db:mods/fever-strike) and [Fury](db:mods/fury) are ordinary stand-ins. Arcane: [Melee Duplicate](db:mods/melee-duplicate). Melee Influence does nothing with this list.
- **Gear check:** Mesmer Skin shows more than 20 charges, and you stay ten minutes in a Steel Path Survival without falling.
::::

::::loot{#revenant-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#revenant-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#revenant-loot-open from=22-build-pick to=35-orbs}
- **Look for:** Strength and energy: [Blind Rage](db:mods/blind-rage) and [Transient Fortitude](db:mods/transient-fortitude) from Orokin Vaults on Deimos, [Augur Secrets](db:mods/augur-secrets) from Konzu's level 30–50 bounty. At Baro, [Primed Continuity](db:mods/primed-continuity) and [Primed Flow](db:mods/primed-flow).
- **Equip if found:** [Umbral Intensify](db:mods/umbral-intensify) from [a later quest](step:28-sacrifice-umbral), and the [Kuva Nukor](step:32-lich-kill) if a Lich carries it.
- **Swap when:** the new mod is ranked and you can still cast Mesmer Skin twice in a row. Blind Rage makes every ability cost more.
::::

::::loot{#revenant-loot-war from=36-new-war-1 to=47-prologue-tau}
- **Look for:** standing for [Mesmer Shield](db:mods/mesmer-shield), [Growing Power](db:mods/growing-power), and copies of [Molt Efficiency](db:mods/molt-efficiency).
- **Equip if found:** [Nataruk](step:38-new-war-3-rewards), a strong bow that comes with its Catalyst. [Laetum](step:40-zariman-incarnon) from Mastery Rank 14.
- **Swap when:** Nataruk has its damage mods. It beats the Boltor even at a low rank.
::::

::::loot{#revenant-loot-tau from=48-tau-1 to=55-circuit-steel}
- **Look for:** Galvanized mods for the Torid and the Laetum, [Molt Efficiency](db:mods/molt-efficiency) and [Molt Augmented](db:mods/molt-augmented).
- **Equip if found:** the [Torid's Incarnon Genesis](step:55-circuit-steel-first), and then [Dual Ichor's](step:55-circuit-steel-second) from the same week.
- **Swap when:** the Torid has its first three upgrades. Then it takes over from Nataruk.
::::

::::loot{#revenant-loot-steel from=56-steel-1 to=62-railjack-2}
- **Look for:** [Primary Merciless](db:mods/primary-merciless) and [Secondary Merciless](db:mods/secondary-merciless) from Acolytes. Keep every copy until one is at rank 5.
- **Equip if found:** the [Arcane Adapters](step:57-steel-2-teshin) for your guns.
- **Swap when:** never, in this stretch. Ranks and Forma on what you carry help more than a new weapon.
::::

::::loot{#revenant-loot-weekly from=63-deep-archimedea to=70-mastery}
- **Look for:** Crimson shards, Tauforged ones first, and two Amber. Copies of [Molt Augmented](db:mods/molt-augmented).
- **Equip if found:** [Archon Shards](step:66-shards-first) on Revenant before any other Warframe.
- **Swap when:** a Tauforged shard of the same colour drops. Take the plain one out for it.
::::

::::loot{#revenant-loot-collect from=71-market to=83-tribute}
- **Look for:** nothing for this build. These parts are for Mastery.
- **Equip if found:** [Revenant Prime](db:items/warframe-revenant-prime) at [the vaulted Primes](step:80-primes-vaulted-warframes-3). He has a few better stats and plays the same.
- **Swap when:** you have Forma to spare for him. The normal Revenant loses nothing if you stay.
::::

::::note{#revenant-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#revenant-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#revenant-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#revenant-note-pledge for=10-phobos-pledge}
Pick a side that holds **Cephalon Suda** or **The Perrin Sequence**. Either one sells this build's special mod at rank 5. On Side B, pledge to **Cephalon Suda**.
::::

::::note{#revenant-note-circuit for=18-duviri-week}
If **Revenant** is one of this week's Warframes, choose him: the Circuit gives all his parts without luck. **Rhino** is good too, because a second one gives this build Roar later.
::::

::::note{#revenant-note-parts for=21-quills-parts}
These two parts go into **your** Warframe. Keep both. The third part comes right after you pick this build.
::::

::::note{#revenant-note-mask for=21-quills-mask}
This gives Revenant's main blueprint. Only his **Neuroptics** are missing now.
::::

::::note{#revenant-note-reactor for=22-build-pick-reactor}
Save the second **Reactor** and an Exilus Adapter for **Revenant**. He is only days away.
::::

::::note{#revenant-note-forma for=22-build-pick-forma}
Use this Forma on your **main gun**. Revenant takes 4 to 5 later, when his Umbral and Corrupted mods are in.
::::

::::note{#revenant-note-swap for=23-helminth-swap}
Your swap is **Roar**, and the Helminth doesn't know it yet. Revenant built already? Put Empower over **Danse Macabre** for now. If not, practise on Rhino. Never replace Mesmer Skin or Enthrall.
::::

::::note{#revenant-note-subsume for=23-helminth-subsume}
Give it a **second Rhino** first, for Roar. The next step gets you one. It must be the ordinary Rhino, not the Prime.
::::

::::note{#revenant-note-vault for=24-eris-tasks}
Use the **Dragon Keys** for real. The vaults give [Blind Rage](db:mods/blind-rage) and [Transient Fortitude](db:mods/transient-fortitude), which both go into Revenant. Each vault gives one of 24 mods, so trade for what you miss.
::::

::::note{#revenant-note-arbitration for=24-eris-arbitration}
He is one of the safest Warframes for one-life missions.
:::plan
Recast Mesmer Skin at **three** charges here instead of two. Don't enthrall near a drone. Shoot the drone first.
:::
::::

::::note{#revenant-note-arenas for=26-sedna-arenas}
Energy is short here, and your skin needs it.
:::plan
Cast Mesmer Skin at the start and after each return. Fetch the energy points on the map before you fight.
:::
::::

::::note{#revenant-note-kela for=26-sedna-boss}
Start with a fresh **Mesmer Skin** and your best single-target gun.
:::plan
Recast on the wall ledge between salvos. That is your only quiet place in the fight.
:::
::::

::::note{#revenant-note-umbral for=28-sacrifice-umbral}
[Umbral Intensify](db:mods/umbral-intensify) is a fixed part of this build. Put your Endo there first. Umbral Vitality leaves the list later, so stop that one early.
::::

::::note{#revenant-note-ropalolyst for=29-chimera-ropalolyst}
Mesmer Skin blocks its shots, so standing on the platform is easier for you.
:::plan
Cast it before each tower. Still run from the **giant laser**. Its scream stops your powers for about 3 seconds, so don't wait for the last charge.
:::
::::

::::note{#revenant-note-lich for=32-lich-create}
As Revenant you'd get **Cold**, which one published Nukor list builds on. Want Toxin or Magnetic? Do the **Mercy** as another Warframe.
::::

::::note{#revenant-note-circulus for=33-steel-open-circulus}
You don't need the health mods this step suggests. Strength gives you charges, and charges are your health.
:::plan
Cast a fresh skin **before** you change to the Operator for a ghost.
:::
::::

::::note{#revenant-note-profit for=35-orbs-profit-taker}
Keep **Roar** for the legs and the body. It does nothing for the shield.
:::plan
Cast a fresh skin before its stomp and before the towers land.
:::
::::

::::note{#revenant-note-newwar for=36-new-war-1-gear}
Revenant is a good choice here: he needs no special gear to live. Don't spend Forma for the quest, since long parts of it use other characters.
::::

::::note{#revenant-note-segment for=39-veilbreaker-segment}
Put the first **Crimson** shards into Revenant, for Ability Strength.
::::

::::note{#revenant-note-archon for=39-veilbreaker-archon}
You're well suited to this. One mistake costs others the run, but your skin forgives several.
:::plan
Recast early, at three charges. Use **Roar** each time the boss stands still, then fire at the head with your fastest gun.
:::
::::

::::note{#revenant-note-laetum for=40-zariman-incarnon}
**Laetum** is this build's pistol. Buy it first, then save standing for [Molt Efficiency](db:mods/molt-efficiency).
::::

::::note{#revenant-note-netracell for=42-whispers-netracell}
Stand in the circle with a fresh skin and let them come.
::::

::::note{#revenant-note-tank for=45-hollvania-tank}
The gas and goo on the ground aren't blocked by your skin. Keep off them, above all while you recast.
::::

::::note{#revenant-note-twins for=50-fornax-bosses}
Use **Roar** just before you shoot the first lock.
:::plan
The lifts drain your energy, and without energy you have no skin. Recast before you come near one.
:::
::::

::::note{#revenant-note-galvanized for=52-galvanized-buy-four}
Buy **Galvanized Chamber** for the Torid, then **Diffusion** and **Shot** for the Laetum. The fourth is free: this build doesn't use **Aptitude**, but you'll want all twelve in the end.
::::

::::note{#revenant-note-holdfasts for=53-arcanes-holdfasts}
Both of your arcanes are here: [Molt Efficiency](db:mods/molt-efficiency) at **rank 3** for 7,500 a copy, [Molt Augmented](db:mods/molt-augmented) at **rank 5** for 10,000.
::::

::::note{#revenant-note-arcanes for=53-arcanes-rank-two}
**Molt Augmented** first. It gives up to 60% Strength, so more charges and a stronger Roar. Then **Primary Merciless** for the Torid.
::::

::::note{#revenant-note-circuit-steel for=55-circuit-steel-choose}
Wait for the week with **Torid** and **Dual Ichor**, and take both. In other weeks, collect only for Mastery.
::::

::::note{#revenant-note-acolytes for=56-steel-1-acolytes}
An Acolyte can switch your abilities off, and the skin goes with them.
:::plan
Refill to full charges when the lights flicker. Cast **Roar**, then fire the charged Torid at the head. If your abilities stop, use Void Mode until you can recast.
:::
::::

::::note{#revenant-note-h09 for=61-steel-6-tank}
Roar raises raw damage, which is what the second half needs.
::::

::::note{#revenant-note-descendia for=61-steel-6-refractory}
Revenant is the right Warframe for the **Descendia**.
:::plan
Leave each floor at once when it's done. The burning room hurts through your skin.
:::
::::

::::note{#revenant-note-deep for=63-deep-archimedea-prepare}
**Refuse** "no abilities until 50 kills" first, then "75% less energy". Shorter ability time and less Overguard are the easy ones for you.
::::

::::note{#revenant-note-temporal for=64-temporal-prepare}
The same two rules are your worst. In **Dense Fog**, the poison isn't a hit, so your skin doesn't stop it. Bring healing.
::::

::::note{#revenant-note-steel-twins for=65-tau-steel-twins}
Keep [Corrosive Projection](db:mods/corrosive-projection) on for their armour, and **Roar** for the last form.
::::

::::note{#revenant-note-shards for=66-shards-first}
Three **Crimson** for Ability Strength, then two **Amber** for casting speed. Replace plain ones with Tauforged as they come.
::::

::::note{#revenant-note-levelling for=67-weapon-classes-plan}
Mesmer Skin lets you level any weak weapon in safety. Leave **Enthrall** alone here, because enthralled enemies don't count for your weapon's combo.
::::

::::note{#revenant-note-quest-items for=73-quest-items-warframes-2}
Never sell your **Revenant** here. He is already ranked, so just tick him.
::::

::::note{#revenant-note-pets for=78-pets-companions-1}
Keep the **Panzer Vulpaphyla**. It's this build's companion.
::::

::::note{#revenant-note-prime for=80-primes-vaulted-warframes-3}
Keep **Revenant Prime** if you get him. He needs his own Reactor, Forma and Roar, but the mods move over freely.
::::

:::step{#revenant-neuroptics kind=grind priority=recommended est=1h30m after=22-build-pick-warframe before=24-eris at="Bounties on the Plains" grants="Revenant's last part" learn="hb:07-foundry#build-queue"}
### Farm Revenant's Neuroptics and build him
The Chassis, Systems and main blueprint came with his quest. The Neuroptics are a prize of Konzu's **level 40–60** bounty.

1. Talk to **Konzu** in Cetus. Open the level 40–60 bounty and check that **Revenant Neuroptics** are in its reward list today. If not, come back after the rewards change.
2. Play the bounty to the **last** stage. Only the later stages can give the part, at about 7 to 10% each.
3. Build the part in 12 hours: 15,000 Credits, 3 Neural Sensors, 15 Intact Sentient Cores, 6,000 Polymer Bundle and 2,200 Rubedo.
4. Build **Revenant** in 3 days: 25,000 Credits, the three parts and 1 Orokin Cell. Keep a Warframe slot free.
5. Too hard alone? Play the bounty in a public squad.

Parts of Revenant **Prime** don't fit.

Done when: Revenant is building, or after ten bounties without luck you carry on with Rhino and add one bounty a day.
:::

:::step{#revenant-second-rhino kind=grind priority=recommended est=1h after=23-helminth-subsume before=33-steel-open at="Short missions on Venus" grants="Roar for Revenant: 30% more weapon damage" learn="hb:14-helminth-shards#swapping-an-ability"}
### Build a second Rhino and take his Roar
1. Buy the **Rhino** blueprint again from the **Market**.
2. Beat **Jackal** on **Fossa**, Venus, until all three parts have dropped: Systems 22.56%, Chassis and Neuroptics 38.72% each.
3. Build the parts and the Warframe. Rhino takes 24 hours.
4. Give up the **new** one. Your first Rhino holds a Reactor, which would be lost with him. For Mastery it makes no difference, as Rhino is ranked already.
5. Sit in the **Helminth** chair as the Rhino you're giving up, and confirm. It takes 23 hours.
6. Come back as **Revenant** and infuse **Roar** in place of **Danse Macabre**, his fourth ability.

Roar from the Helminth gives 30%, not the 50% it gives on Rhino.

Done when: Revenant has Roar on his fourth button, or you've decided to keep Danse Macabre.
:::

:::step{#revenant-torid kind=unlock priority=recommended est=20m after=30-side-1-build before=55-circuit-steel at="On your next visit to the clan" grants="Torid, the main gun of the endgame stage" learn="hb:15-arcanes-incarnon#incarnon-weapons"}
### Build the Torid in your clan
Its upgrade is offered only once every nine weeks, so have the plain gun ready before then.

1. Check that you're **Mastery Rank 4** or higher, and keep a **weapon slot** free.
2. Travel to your clan's **Dojo**, open the pause menu and use **Fast Travel** to reach the **Bio Lab**.
3. Copy the **Torid** blueprint.
4. Build it in the **Foundry**: 30,000 Credits, 2 Mutagen Mass, 4,500 Salvage, 600 Circuits and 1 Forma. It takes 24 hours.
5. Short of **Mutagen Mass**? Look for its blueprint in the same lab, or ask in clan chat.
6. Copy **Dual Ichor** too, if you're Mastery Rank 6 and have 4 more Mutagen Mass. Its upgrade comes in the same week.
7. Rank the Torid up on normal missions, and give it a **Catalyst**.

Done when: the Torid is in your Arsenal, or you've decided to stay with the gun you have.
:::
