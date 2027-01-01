---
id: mesa
title: "Mesa, the gunslinger"
summary: "Her own pistols aim by themselves. Put up a bullet shield, hold the trigger and turn. The easiest shooting on a controller."
sources:
  - { title: "warframe.today: Mesa", url: "https://warframe.today/frames/mesa/", patch: "44" }
  - { title: "WarframeGodBuilds: Mesa", url: "https://warframegodbuilds.com/frames/mesa/builds", patch: "44.1" }
  - { title: "High Ground Gaming: Mesa's Regulators", url: "https://www.highgroundgaming.com/?p=139406", patch: "December 2024" }
  - { title: "WARFRAME Wiki: Mesa abilities", url: "https://wiki.warframe.com/w/Mesa/Abilities", patch: "read 31 December 2026" }
  - { title: "LFCarry: Torid Incarnon guide", url: "https://lfcarry.com/guides/warframe-torid", patch: "44.1" }
  - { title: "Shacknews: Laetum", url: "https://www.shacknews.com/article/142636/the-best-laetum-build-warframe", patch: "December 2024" }
online: "Mesa built, with Intensify fitted and damage mods on her Regulators"
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Mesa", from: "goal:mesa-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path" }
goals:
  - id: mesa-frame
    kind: item
    target: "[Mesa](db:items/warframe-mesa) built"
    by: "28-sacrifice"
    unlocks: "The Mesa stage of this build, and her Regulators"
    steps: [mesa-parts]
  - id: mesa-waltz
    kind: rep
    target: "Steel Meridian or Red Veil: rank 5, for [Mesa's Waltz](db:mods/mesas-waltz)"
    by: "38-new-war-3"
    unlocks: "Walking while her pistols fire"
  - id: mesa-galvanized
    kind: item
    target: "[Galvanized Diffusion](db:mods/galvanized-diffusion) and [Galvanized Shot](db:mods/galvanized-shot) on the Regulators"
    by: "52-galvanized"
    unlocks: "The endgame pistol list"
  - id: mesa-torid-owned
    kind: item
    target: "[Torid](db:items/primary-torid) at rank 30"
    by: "55-circuit-steel"
    unlocks: "Its upgrade in the Steel Path Circuit"
    steps: [mesa-torid]
  - id: mesa-molt
    kind: item
    target: "[Molt Augmented](db:mods/molt-augmented) at rank 5"
    by: "56-steel-1"
    unlocks: "Up to 60% more Ability Strength"
  - id: mesa-nourish
    kind: other
    target: "**Nourish** in place of Ballistic Battery"
    by: "63-deep-archimedea"
    unlocks: "The full endgame setup"
    steps: [mesa-grendel]
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur, until Rhino is built" }
      - { stage: main, item: "[Mesa](db:items/warframe-mesa)", via: "[Patient Zero](step:24-eris-patient-zero) for the key, then [her boss](step:mesa-parts)", fallback: "Rhino" }
      - { stage: endgame, item: "[Mesa Prime](db:items/warframe-mesa-prime), only if you want the small extra stats", via: "step:51-perita-relics", fallback: "[Mesa](db:items/warframe-mesa). She is enough for everything" }
  - slot: Regulators
    tiers:
      - { stage: rhino, item: "None yet. They belong to Mesa", via: "Her fourth ability" }
      - { stage: main, item: "Ordinary pistol mods: [Hornet Strike](db:mods/hornet-strike), [Barrel Diffusion](db:mods/barrel-diffusion), [Lethal Torrent](db:mods/lethal-torrent), [Pistol Gambit](db:mods/pistol-gambit), [Target Cracker](db:mods/target-cracker)", via: "step:22-build-pick-mods", fallback: "Any pistol mods you own" }
      - { stage: endgame, item: "[Galvanized Diffusion](db:mods/galvanized-diffusion), [Galvanized Shot](db:mods/galvanized-shot), the Primed mods and [Secondary Merciless](db:mods/secondary-merciless)", via: "step:52-galvanized-buy-four", fallback: "[Barrel Diffusion](db:mods/barrel-diffusion) and [Jolt](db:mods/jolt)" }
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
      - { stage: main, item: "[Dual Ichor](db:items/melee-dual-ichor)", via: "The Bio Lab in your clan, from Mastery Rank 6", fallback: "No melee weapon. Mesa then has 50 more health" }
      - { stage: endgame, item: "[Dual Ichor](db:items/melee-dual-ichor) with its Incarnon Genesis", via: "step:55-circuit-steel-second", fallback: "No melee weapon, for the 50 health" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon) with [Vacuum](db:mods/vacuum)", via: "step:03-venus-junction", fallback: "Any Sentinel" }
      - { stage: main, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla) with [Fetch](db:mods/fetch)", via: ":spoiler[Son] in the Necralisk, who revives a weakened one you caught on the Cambion Drift", fallback: "[Taxon](db:items/sentinel-taxon)" }
      - { stage: endgame, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla) with [Panzer Devolution](db:mods/panzer-devolution) and [Viral Quills](db:mods/viral-quills)", via: "It brings both mods with it", fallback: "Any companion that collects energy orbs for you" }
  - slot: Arcanes
    tiers:
      - { stage: rhino, item: "None. Normal missions don't need them", via: "Nothing to do yet" }
      - { stage: main, item: "[Arcane Guardian](db:mods/arcane-guardian), if one turns up", via: "Trading", fallback: "Empty slots" }
      - { stage: endgame, item: "[Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize)", via: "[Molt Augmented](step:53-arcanes-holdfasts) and [Arcane Energize](step:53-arcanes-tridolon)", fallback: "[Arcane Guardian](db:mods/arcane-guardian) in place of Energize" }
  - slot: Focus school
    tiers:
      - { stage: rhino, item: "Zenurik", via: "step:17-second-dream-focus", fallback: "The school you already chose" }
      - { stage: main, item: "Zenurik, for stronger energy orbs", via: "The same school. Keep a lens on Mesa", fallback: "The school you already chose" }
      - { stage: endgame, item: "Zenurik with all ten nodes open", via: "step:54-focus-one-school", fallback: "Its energy nodes first" }
  - slot: Archon Shards
    tiers:
      - { stage: rhino, item: "None", via: "They open much later" }
      - { stage: main, item: "Crimson for Ability Strength", via: "step:39-veilbreaker-segment", fallback: "Any Crimson or Azure shard" }
      - { stage: endgame, item: "2 Tauforged Crimson for Strength, 1 Amber for casting speed, 2 Azure for armour and health", via: "step:66-shards-first", fallback: "Plain shards in the same colours" }
---

::::play{#mesa-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#mesa-play-main stage=main}
**Three buttons**, then hold the trigger: 3, 2, 4.

- **Skill bar:** numbers without mods.
  - 1 **Ballistic Battery** (25 energy): stores damage from your guns and adds it to one shot. You can ignore it.
  - 2 **Shooting Gallery** (50): 30 seconds. +25% weapon damage, and it jams the guns of enemies within 16 metres.
  - 3 **Shatter Shield** (75): 25 seconds. Takes off 80% of gunfire damage, and 95% from 119% Strength on. This is what keeps you alive.
  - 4 **Peacemaker** (25, then 15 each second): draws the **Regulators**. Hold the trigger and they pick their own targets inside the circle, up to 50 metres away.
- **In a fight:**
  1. **Shatter Shield**, then **Shooting Gallery**.
  2. Stand where you see far, and press **Peacemaker**.
  3. Hold the trigger and turn towards the enemies. The circle shrinks while you fire, and the damage climbs for the first 20 bursts.
  4. Press 4 again to stop when the shield is nearly over. Renew both, and start again.
- **Positioning and defence:** keep a wall at your back. Without [Mesa's Waltz](db:mods/mesas-waltz) you can't walk while the pistols are out. Peacemaker resists knockdowns.
- **Bosses:** renew the shield, then fire from a distance. If the pistols won't pick the target, leave Peacemaker and use your main gun.
- **Watch out for:**
  - **Shatter Shield stops gunfire only.** Explosions, gas and melee hit you in full. Shoot what runs at you first.
  - You can't renew the shield while it still runs. Wait for it to end behind cover.
  - Peacemaker eats energy, and [Energy Siphon](db:mods/energy-siphon) doesn't work during it. Energy orbs do.
  - The pistols need to **see** the target. Small rooms and bubbles that switch abilities off are better for your gun.
::::

::::play{#mesa-play-endgame stage=endgame}
Still **three buttons and the trigger**, and now you can walk. Once **Nourish** is in, it's a fourth button at the start of a fight.

- **Skill bar:** with the full mod list and no arcane, the shield lasts about 32 seconds and the Gallery 38.
  - 1 **Nourish**, from the Helminth, in place of Ballistic Battery.
  - 2 **Shooting Gallery**, 3 **Shatter Shield**, 4 **Peacemaker**, as before.
- **In a fight:**
  1. **Shatter Shield**, **Shooting Gallery**, then Nourish if you have it.
  2. **Peacemaker** and hold the trigger. Walk sideways at half speed instead of standing still.
  3. Leave it when the shield is almost over. Renew, and go on.
  4. Peacemaker keeps the Strength you had when you **drew** it. After a good run of kills, put the pistols away once and draw them again. [Molt Augmented](db:mods/molt-augmented) and [Growing Power](db:mods/growing-power) count from then on.
- **Positioning and defence:** fight at long range, where only bullets reach you. Swap [Streamline](db:mods/streamline) and [Augur Secrets](db:mods/augur-secrets) for [Adaptation](db:mods/adaptation) and [Rolling Guard](db:mods/rolling-guard) if explosions keep killing you. That swap is our own, from two published lists.
- **Bosses:** :spoiler[Archons, the Eidolons and the Fragmented] can't be picked by the pistols at all. Use the **Torid** there, with Shooting Gallery for the damage.
- **Watch out for:**
  - [Arcane Barricade](db:mods/arcane-barricade) looks made for you. Leave it out: it sets your protection to 70%, which is worse than the 95% you have against bullets.
  - Running dry. Without energy you are an ordinary shooter, so keep the Torid charged.
  - **The weekly trials.** The worst rules are no abilities until 50 kills, 75% less energy and energy loss near enemies. Shorter ability time halves your shield. **Less ammunition does nothing** to the Regulators, so take that rule.
  - No published solo clear of the hardest version, with every rule on, was found. Use a **public squad** for it.
::::

::::bracket{#mesa-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#mesa-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#mesa-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#mesa-main-start stage=main levels="First fit, ordinary mods" after=28-sacrifice}
- **Mesa's mods:** [Intensify](db:mods/intensify), [Continuity](db:mods/continuity), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Vitality](db:mods/vitality), [Redirection](db:mods/redirection), [Stretch](db:mods/stretch). The published starter list stops at seven. [Steel Fiber](db:mods/steel-fiber) is a stand-in for the open eighth slot.
- **Aura:** [Pistol Amp](db:mods/pistol-amp). **Exilus:** [Power Drift](db:mods/power-drift), or leave it empty.
- **Regulators:** [Hornet Strike](db:mods/hornet-strike), [Barrel Diffusion](db:mods/barrel-diffusion), [Lethal Torrent](db:mods/lethal-torrent), [Pistol Gambit](db:mods/pistol-gambit), [Target Cracker](db:mods/target-cracker), [Heated Charge](db:mods/heated-charge), [Pistol Pestilence](db:mods/pistol-pestilence). This list has seven too, and [Convulsion](db:mods/convulsion) is a stand-in for the eighth. They have their own page in the **Arsenal**, and their own ranks.
- **Arcanes and shards:** none yet.
- **Gear check:** the upgrade screen shows **Shatter Shield at 95%**, and your energy lasts through one full Defense wave.
::::

::::bracket{#mesa-main-finished stage=main levels="More Strength, and walking" after=45-hollvania}
- **Mesa's mods:** [Umbral Intensify](db:mods/umbral-intensify), [Blind Rage](db:mods/blind-rage), [Transient Fortitude](db:mods/transient-fortitude), [Primed Continuity](db:mods/primed-continuity), [Streamline](db:mods/streamline), [Primed Flow](db:mods/primed-flow), [Umbral Vitality](db:mods/umbral-vitality), [Augur Secrets](db:mods/augur-secrets). Use [Continuity](db:mods/continuity), [Flow](db:mods/flow) and [Vitality](db:mods/vitality) until you have the better ones.
- **Aura:** [Growing Power](db:mods/growing-power), or stay with [Pistol Amp](db:mods/pistol-amp). **Exilus:** [Mesa's Waltz](db:mods/mesas-waltz).
- **Regulators:** the same list, with [Primed Target Cracker](db:mods/primed-target-cracker), [Primed Pistol Gambit](db:mods/primed-pistol-gambit) and [Primed Heated Charge](db:mods/primed-heated-charge) as Baro brings them.
- **Forma:** up to 4 on Mesa, one at a time.
- **Torid before its upgrade:** [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Cryo Rounds](db:mods/cryo-rounds), [Stormbringer](db:mods/stormbringer), [Shred](db:mods/shred). These are ordinary stand-ins for the final list.
- **Gear check:** you can walk while the pistols fire, and the shield lasts 25 seconds or more.
::::

::::bracket{#mesa-endgame-first stage=endgame levels="Steel Path opens" after=55-circuit-steel}
- **Mesa's mods:** the same eight, with every Primed and Umbral one you own. Aura [Growing Power](db:mods/growing-power), Exilus [Mesa's Waltz](db:mods/mesas-waltz).
- **Regulators:** [Galvanized Diffusion](db:mods/galvanized-diffusion), [Galvanized Shot](db:mods/galvanized-shot), [Lethal Torrent](db:mods/lethal-torrent), [Primed Target Cracker](db:mods/primed-target-cracker), [Primed Pistol Gambit](db:mods/primed-pistol-gambit), [Primed Heated Charge](db:mods/primed-heated-charge), [Pistol Pestilence](db:mods/pistol-pestilence), [Hornet Strike](db:mods/hornet-strike).
- **Against Grineer:** put [Jolt](db:mods/jolt) or [Convulsion](db:mods/convulsion) in place of Primed Heated Charge. The pair with Pistol Pestilence then makes **Corrosive** instead of Gas. This swap is our own.
- **Arcanes:** [Molt Augmented](db:mods/molt-augmented) at any rank, with [Arcane Guardian](db:mods/arcane-guardian) beside it as a stand-in for Energize.
- **Torid mods, in this slot order:** [Galvanized Chamber](db:mods/galvanized-chamber), [Critical Delay](db:mods/critical-delay), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Primed Cryo Rounds](db:mods/primed-cryo-rounds), [High Voltage](db:mods/high-voltage), [Vile Acceleration](db:mods/vile-acceleration), [Rifle Elementalist](db:mods/rifle-elementalist). Heat and Cold must come before Electricity, so that you get Blast and Corrosive. It takes 5 Forma.
- **Torid stand-ins:** [Cryo Rounds](db:mods/cryo-rounds) for the Primed one, [Stormbringer](db:mods/stormbringer) for High Voltage, [Shred](db:mods/shred) for Vile Acceleration and [Serration](db:mods/serration) for Rifle Elementalist.
- **Torid upgrades:** Final Fusillade, Swift Deliverance, Survivor's Edge. Arcane: [Primary Merciless](db:mods/primary-merciless).
- **Gear check:** you hold one wide room of a Steel Path mission on Earth for five minutes without dying, and your energy never reaches zero.
::::

::::bracket{#mesa-endgame-final stage=endgame levels="Weekly trials" after=66-shards-others}
- **Mesa's mods:** the same eight, all at full rank. Aura and Exilus stay as well.
- **Regulators:** the same eight at full rank, with [Secondary Merciless](db:mods/secondary-merciless) at rank 5.
- **Arcanes:** [Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize) at rank 5.
- **Shards:** 2 Tauforged Crimson for Strength, 1 Amber for casting speed, 2 Azure for armour and health.
- **Helminth:** **Nourish** in place of Ballistic Battery. One of the two sources takes **Roar** there instead, which is easier to get.
- **Laetum mods, in this slot order:** [Galvanized Diffusion](db:mods/galvanized-diffusion), [Galvanized Shot](db:mods/galvanized-shot), [Pistol Pestilence](db:mods/pistol-pestilence), [Primed Convulsion](db:mods/primed-convulsion), [Lethal Torrent](db:mods/lethal-torrent), [Hornet Strike](db:mods/hornet-strike), [Accelerated Isotope](db:mods/accelerated-isotope), [Primed Heated Charge](db:mods/primed-heated-charge). Exilus: [Lethal Momentum](db:mods/lethal-momentum). The ordinary [Convulsion](db:mods/convulsion) and [Heated Charge](db:mods/heated-charge) do until you have the Primed ones.
- **Laetum upgrades:** Rapid Wrath, Feather of Justice, Elemental Excess, Devouring Attrition.
- **Dual Ichor mods:** [Primed Pressure Point](db:mods/primed-pressure-point), [Blood Rush](db:mods/blood-rush), [Organ Shatter](db:mods/organ-shatter), [Weeping Wounds](db:mods/weeping-wounds), [Condition Overload](db:mods/condition-overload), [Primed Fever Strike](db:mods/primed-fever-strike), [Voltaic Strike](db:mods/voltaic-strike), [Berserker Fury](db:mods/berserker-fury). [Pressure Point](db:mods/pressure-point), [Fever Strike](db:mods/fever-strike) and [Fury](db:mods/fury) are ordinary stand-ins. Arcane: [Melee Duplicate](db:mods/melee-duplicate). Melee Influence does nothing with this list.
- **Gear check:** you finish a Steel Path Survival of ten minutes without falling, and you can beat its Acolyte with the Torid alone.
::::

::::loot{#mesa-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#mesa-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#mesa-loot-open from=22-build-pick to=35-orbs}
- **Look for:** pistol mods first, because Mesa's pistols use them: [Lethal Torrent](db:mods/lethal-torrent) from Nightmare missions, [Pistol Pestilence](db:mods/pistol-pestilence) from :spoiler[Corrupted Vor] in the upper Void. Then [Blind Rage](db:mods/blind-rage) and [Transient Fortitude](db:mods/transient-fortitude) from Orokin Vaults. **Nav Coordinates** for her boss.
- **Equip if found:** [Umbral Intensify](db:mods/umbral-intensify) from [a later quest](step:28-sacrifice-umbral), and the [Kuva Nukor](step:32-lich-kill) if a Lich carries it.
- **Swap when:** the new mod is ranked, and Shatter Shield still shows 95% without the old one.
::::

::::loot{#mesa-loot-war from=36-new-war-1 to=47-prologue-tau}
- **Look for:** standing for [Mesa's Waltz](db:mods/mesas-waltz), [Augur Secrets](db:mods/augur-secrets), and the Primed pistol mods at Baro.
- **Equip if found:** [Nataruk](step:38-new-war-3-rewards), a strong bow that comes with its Catalyst. [Laetum](step:40-zariman-incarnon) from Mastery Rank 14.
- **Swap when:** a Primed mod passes the ordinary one on its card. Do the Regulators before your other guns.
::::

::::loot{#mesa-loot-tau from=48-tau-1 to=55-circuit-steel}
- **Look for:** Galvanized **pistol** mods before the rifle ones, and [Molt Augmented](db:mods/molt-augmented).
- **Equip if found:** the [Torid's Incarnon Genesis](step:55-circuit-steel-first), and then [Dual Ichor's](step:55-circuit-steel-second) from the same week.
- **Swap when:** the Torid has its first three upgrades. Then it takes over from Nataruk as your gun for the enemies your pistols can't pick.
::::

::::loot{#mesa-loot-steel from=56-steel-1 to=62-railjack-2}
- **Look for:** [Secondary Merciless](db:mods/secondary-merciless) from Acolytes, for the Regulators. Then [Primary Merciless](db:mods/primary-merciless) for the Torid. Keep every copy.
- **Equip if found:** the [Arcane Adapters](step:57-steel-2-teshin) for your guns.
- **Swap when:** never, in this stretch. Ranks and Forma on what you carry help more than a new weapon.
::::

::::loot{#mesa-loot-weekly from=63-deep-archimedea to=70-mastery}
- **Look for:** two Tauforged Crimson shards, one Amber and two Azure. Copies of [Arcane Energize](db:mods/arcane-energize).
- **Equip if found:** [Archon Shards](step:66-shards-first) on Mesa before any other Warframe.
- **Swap when:** a Tauforged shard of the same colour drops. Take the plain one out for it.
::::

::::loot{#mesa-loot-collect from=71-market to=83-tribute}
- **Look for:** nothing for this build. These parts are for Mastery.
- **Equip if found:** [Mesa Prime](db:items/warframe-mesa-prime) at [the Primes you can farm now](step:79-primes-now-warframes-2). She has a few better stats and plays the same.
- **Swap when:** you have Forma to spare for her. The normal Mesa loses nothing if you stay.
::::

::::note{#mesa-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#mesa-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#mesa-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#mesa-note-pledge for=10-phobos-pledge}
Pick a side that holds **Steel Meridian** or **Red Veil**, and pledge to that one. At rank 5 it sells [Mesa's Waltz](db:mods/mesas-waltz), which lets you walk while you fire. On Side B that's **Steel Meridian**.
::::

::::note{#mesa-note-circuit for=18-duviri-week}
If **Mesa** is one of this week's Warframes, choose her. It saves you the whole boss farm later.
::::

::::note{#mesa-note-reactor for=22-build-pick-reactor}
Save the second **Reactor** and an Exilus Adapter for **Mesa**. She comes after Eris, so go on with Rhino until then.
::::

::::note{#mesa-note-forma for=22-build-pick-forma}
Use this Forma on your **main gun**. Mesa takes 4 of her own later.
::::

::::note{#mesa-note-mods for=22-build-pick-mods}
Point 3 matters most to you. Her pistols use **pistol mods**, so raise [Hornet Strike](db:mods/hornet-strike) and [Barrel Diffusion](db:mods/barrel-diffusion) before your rifle mods. Add [Pistol Gambit](db:mods/pistol-gambit) and [Target Cracker](db:mods/target-cracker).
::::

::::note{#mesa-note-swap for=23-helminth-swap}
Your swap slot is **Ballistic Battery**, but not before Mesa is built. Put Empower on Rhino for the practice.
::::

::::note{#mesa-note-vault for=24-eris-tasks}
Use the **Dragon Keys** for real. The vaults give [Blind Rage](db:mods/blind-rage) and [Transient Fortitude](db:mods/transient-fortitude), which both go into Mesa. Each vault gives one of 24 mods, so trade for what you miss.
::::

::::note{#mesa-note-patient-zero for=24-eris-patient-zero}
This quest opens your Warframe. Keep the **key blueprint**: you build a new key from it for every fight with her boss.
::::

::::note{#mesa-note-arbitration for=24-eris-arbitration}
Peacemaker can't pick the shield drones, nor anyone within 10 metres of them. Shoot the drones with an ordinary gun first.
::::

::::note{#mesa-note-void for=27-chains-void-2}
Pick up 1 **Argon Crystal** and use it the same day for Mesa's **Systems**. [Pistol Pestilence](db:mods/pistol-pestilence) can drop on the 40–45 missions too.
::::

::::note{#mesa-note-umbral for=28-sacrifice-umbral}
[Umbral Intensify](db:mods/umbral-intensify) and [Umbral Vitality](db:mods/umbral-vitality) both stay in this build for good. Intensify first.
::::

::::note{#mesa-note-ropalolyst for=29-chimera-ropalolyst}
Lasers and missiles are not plain gunfire, so don't trust your shield here.
:::plan
Run from the giant laser as usual. On the ground, shoot the joints with your main gun, with **Shooting Gallery** running.
:::
::::

::::note{#mesa-note-lich for=32-lich-create}
Do the **Mercy** as **Mesa**. Not built yet? Leave this goal until she is. She gives **Magnetic**, one of the best elements for a **Kuva Nukor**. Wait for a Larvling that shows that gun.
::::

::::note{#mesa-note-circulus for=33-steel-open-circulus}
Stand at the end of a long corridor or a wide room, so that only bullets reach you.
:::plan
Renew the shield **before** you change to the Operator for a ghost. Use your Peacemaker energy on the crowd, not on the last few.
:::
::::

::::note{#mesa-note-profit for=35-orbs-profit-taker}
Use real guns for the shield and the legs. The Regulators are for the soldiers it calls.
::::

::::note{#mesa-note-newwar for=36-new-war-1-gear}
Give Mesa a main gun you like. Long stretches of the quest use other characters, so no Forma is needed for it.
::::

::::note{#mesa-note-segment for=39-veilbreaker-segment}
Put the first **Crimson** shards into Mesa, for Ability Strength.
::::

::::note{#mesa-note-archon for=39-veilbreaker-archon}
The pistols **can't pick the boss** of the third mission. Bring a real gun, with Cold or Radiation.
:::plan
Clear the first two missions with Peacemaker. On the boss, cast **Shooting Gallery** and **Shatter Shield**, then use the gun.
:::
::::

::::note{#mesa-note-laetum for=40-zariman-incarnon}
**Laetum** is your spare pistol, not your main weapon. Save standing for [Molt Augmented](db:mods/molt-augmented) first, if you must choose.
::::

::::note{#mesa-note-suzerain for=42-whispers-boss}
Peacemaker **can't pick this enemy**. Plan to fight with your primary.
::::

::::note{#mesa-note-netracell for=42-whispers-netracell}
Stand in the circle and turn on the spot with Peacemaker. Kills count by where **you** stand.
::::

::::note{#mesa-note-tank for=45-hollvania-tank}
Use an ordinary gun on the green weak points if the pistols pick soldiers instead. Gas and goo ignore your shield.
::::

::::note{#mesa-note-twins for=50-fornax-bosses}
Shoot the locks by hand. You need one exact target at a time, and Peacemaker chooses its own.
::::

::::note{#mesa-note-prime for=51-perita-relics}
**Mesa Prime** is one of the Prime Legends, so her parts can come from these relics. Keep them all. The normal Mesa is enough until she is complete.
::::

::::note{#mesa-note-drones for=52-galvanized-prepare}
Your precise gun is a must here. Peacemaker can't pick the drones, or anyone within 10 metres of one.
::::

::::note{#mesa-note-galvanized for=52-galvanized-buy-four}
Your order is **Diffusion**, **Shot**, then **Chamber**. The first two go on the **Regulators**, Chamber on the Torid. The fourth is free: this build doesn't use **Aptitude**, but you'll want all twelve in the end.
::::

::::note{#mesa-note-eidolon for=53-arcanes-teralyst}
Peacemaker can't pick an Eidolon. Bring another Warframe if you have one you like, or play Mesa only as a shooter.
::::

::::note{#mesa-note-holdfasts for=53-arcanes-holdfasts}
Go all the way to **rank 5** here. [Molt Augmented](db:mods/molt-augmented) costs 10,000 standing a copy, and you want 21.
::::

::::note{#mesa-note-arcanes for=53-arcanes-rank-two}
**Molt Augmented** first, then **Secondary Merciless** for the Regulators. The one for your primary comes third.
::::

::::note{#mesa-note-circuit-steel for=55-circuit-steel-choose}
Wait for the week with **Torid** and **Dual Ichor**, and take both. In other weeks, collect only for Mastery.
::::

::::note{#mesa-note-acolytes for=56-steel-1-acolytes}
Acolytes can switch your abilities off, and that ends Peacemaker too.
:::plan
Keep the **Torid** charged for this. If your pistols are out when it arrives, use them until they stop, then change to the Torid and keep your distance.
:::
::::

::::note{#mesa-note-teshin for=57-steel-2-teshin}
The **Regulators** can hold a pistol arcane too. [Secondary Merciless](db:mods/secondary-merciless) goes there first.
::::

::::note{#mesa-note-h09 for=61-steel-6-tank}
Gunfire is only part of the danger here. Use the rocket launchers and your main gun, and keep Peacemaker for the paratroopers.
::::

::::note{#mesa-note-deep for=63-deep-archimedea-prepare}
**Take** the rule that cuts ammunition: it doesn't touch the Regulators. **Refuse** the rules about energy and about no abilities until 50 kills.
::::

::::note{#mesa-note-temporal for=64-temporal-prepare}
Against **Scaldra**, use the Corrosive setup of the Regulators, since Gas is weak there. Keep Gas for **Techrot**.
::::

::::note{#mesa-note-steel-twins for=65-tau-steel-twins}
The locks are work for your main gun again. Bring Peacemaker out for the helpers.
::::

::::note{#mesa-note-shards for=66-shards-first}
Two Tauforged **Crimson** for Ability Strength, one **Amber** for casting speed, then two **Azure** for armour and health.
::::

::::note{#mesa-note-levelling for=67-weapon-classes-plan}
Peacemaker kills don't help the weapon you want to level, so leave the pistols away and use that weapon.
::::

::::note{#mesa-note-stable for=70-mastery-stable}
If you farmed **Grendel** for Nourish, he's gone from your Arsenal. Count him again only if you build a second one.
::::

::::note{#mesa-note-boss-items for=74-boss-items-warframes-1}
Never sell your **Mesa** here. She is already ranked, so just tick her.
::::

::::note{#mesa-note-pets for=78-pets-companions-1}
Keep the **Panzer Vulpaphyla**. It's this build's companion.
::::

::::note{#mesa-note-prime-keep for=79-primes-now-warframes-2}
Keep **Mesa Prime**. She needs her own Reactor and Forma, but the mods move over freely.
::::

:::step{#mesa-parts kind=grind priority=recommended est=2h30m after=24-eris-patient-zero before=28-sacrifice at="A few short evenings" grants="The Warframe Mesa" learn="hb:07-foundry#build-queue"}
### Farm Mesa's parts
Her boss is :spoiler[Mutalist Alad V]. Each fight uses up one **key**, and each win gives one part.

1. Buy the **Mesa** blueprint from the **Market** for 30,000 Credits.
2. Collect **Mutalist Alad V Nav Coordinates**, one for each key. Three ways:
   - **Infested Invasions**, whenever one offers them. This is the quickest way.
   - **Hyf**, a Defense mission on Deimos: 22.56% after wave 9.
   - **Terrorem**, a Survival mission on Deimos: 12.5% after 15 minutes.
3. Build a key in the **Foundry**, 1 hour each: 20,000 Credits, 1 of those coordinates, 6 ordinary Nav Coordinates, 2,500 Nano Spores and 750 Ferrite.
4. Fight with Rhino and a strong gun with **Heat**.
   - Nothing hurts him while the **collar** is round his neck. Shoot the moment he takes it off: behind his barrier, during his beam, or when he throws it.
   - Roll aside just before the thrown collar reaches you. It empties your shields, even through Iron Skin.
   - Stay away from the barrier, which bursts into flame. Shoot over it from a distance.
   - In a squad the collar can take control of a player. Shoot the boss to free them.
5. Repeat until you have all three. **Neuroptics** and **Chassis** drop at 38.72% each, **Systems** at 22.56%. Expect about 6 wins.
6. Build each part for 15,000 Credits in 12 hours:
   - **Neuroptics:** 1,500 Alloy Plate, 2 Neural Sensors, 350 Polymer Bundle, 500 Plastids.
   - **Chassis:** 1 Morphics, 50 Oxium, 300 Plastids, 1,000 Nano Spores.
   - **Systems:** 1 **Argon Crystal**, 1,600 Nano Spores, 300 Polymer Bundle, 500 Circuits. Argon decays, so fetch it from a Void mission that day.
7. Build **Mesa** in 3 days: 25,000 Credits, the parts and 1 Orokin Cell.

**Without the farm:** in a week when the Circuit offers Mesa, it gives all her parts.

Done when: Mesa is building, or you've decided to wait for her week in the Circuit and play on with Rhino.
:::

:::step{#mesa-torid kind=unlock priority=recommended est=20m after=30-side-1-build before=55-circuit-steel at="On your next visit to the clan" grants="Torid, the main gun of the endgame stage" learn="hb:15-arcanes-incarnon#incarnon-weapons"}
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

:::step{#mesa-grendel kind=grind priority=optional est=2h after=52-galvanized-all-twelve before=63-deep-archimedea at="When you have Vitus Essence to spare" grants="Nourish for Mesa, and 6,000 Mastery points for Grendel" ifSkipped="Put Roar from a second Rhino there, or keep Ballistic Battery. The build works with either." learn="hb:14-helminth-shards#swapping-an-ability"}
### Optional: Farm Grendel for Nourish
**Nourish** is the ability the Helminth takes from **Grendel**. Like Roar, it strengthens all your weapons. His three missions on Europa are long but fair: level 25 to 30.

1. Buy the **Grendel** blueprint from the **Market** for 35,000 Credits.
2. At the **Arbitration Honors** vendor in a relay, buy his three **Locators**, 25 **Vitus Essence** each. Do this after your Galvanized mods.
3. Each Locator opens one mission, and a win always gives the part:
   - **Neuroptics:** a 20-minute Survival.
   - **Chassis:** 6 waves of Defense.
   - **Systems:** an Excavation until you have 800 Cryotic.
4. In these missions your mods, arcanes, Gear and Operator don't work. Bring **Rhino** and a weapon that is strong without mods.
5. Build him. His parts need animal and fish parts and 2 Argon Crystals, so open each blueprint in the **Foundry** and read its list first. The Warframe takes 3 days and 3 Orokin Cells.
6. Rank him to **30** for Mastery, then give him to the **Helminth**. That takes 23 hours.
7. Infuse **Nourish** on Mesa in place of **Ballistic Battery**.

Done when: Mesa has Nourish on her first button, or you've put Roar there instead.
:::
