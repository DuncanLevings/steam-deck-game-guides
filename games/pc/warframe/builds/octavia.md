---
id: octavia
title: "Octavia, the invisible musician"
summary: "Plays a tune that makes enemies shoot themselves while you stay unseen. Four abilities to renew and a steady crouching rhythm, but little aiming."
sources:
  - { title: "warframe.today: Octavia", url: "https://warframe.today/frames/octavia/", patch: "44" }
  - { title: "WarframeGodBuilds: Octavia", url: "https://warframegodbuilds.com/frames/octavia/builds", patch: "44.1" }
  - { title: "WARFRAME Wiki: Octavia abilities", url: "https://wiki.warframe.com/w/Octavia/Abilities", patch: "read 31 December 2026" }
  - { title: "LFCarry: Torid Incarnon guide", url: "https://lfcarry.com/guides/warframe-torid", patch: "44.1" }
  - { title: "warframe.today: Kuva Nukor", url: "https://warframe.today/weapons/kuva-nukor/", patch: "44" }
  - { title: "warframe.today: Deep Archimedea picks", url: "https://warframe.today/best-warframe-for-deep-archimedea/", patch: "44" }
online: "Octavia built, with Continuity, Stretch and Streamline fitted and a tune saved"
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Octavia", from: "goal:octavia-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path" }
goals:
  - id: octavia-frame
    kind: item
    target: "[Octavia](db:items/warframe-octavia) built and her tune saved"
    by: "26-sedna"
    unlocks: "The Octavia stage of this build"
    steps: [octavia-lua-parts, octavia-neuroptics, octavia-tune]
  - id: octavia-torid-owned
    kind: item
    target: "[Torid](db:items/primary-torid) at rank 30"
    by: "55-circuit-steel"
    unlocks: "Its upgrade in the Steel Path Circuit"
    steps: [octavia-torid]
  - id: octavia-molt-efficiency
    kind: item
    target: "[Molt Efficiency](db:mods/molt-efficiency) at rank 5"
    by: "53-arcanes"
    unlocks: "Up to 36% longer abilities while your shields are up"
  - id: octavia-energize
    kind: item
    target: "[Arcane Energize](db:mods/arcane-energize), any rank"
    by: "66-shards"
    unlocks: "Energy for all four abilities"
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur, until Rhino is built" }
      - { stage: main, item: "[Octavia](db:items/warframe-octavia)", via: "[Octavia's Anthem](step:19-neptune-octavia-2) for the blueprint, then [the Lua parts](step:octavia-lua-parts) and [the Neuroptics](step:octavia-neuroptics)", fallback: "Rhino" }
      - { stage: endgame, item: "[Octavia Prime](db:items/warframe-octavia-prime), only if you want the small extra stats", via: "Trading or Prime Resurgence", fallback: "[Octavia](db:items/warframe-octavia). She is enough for everything" }
  - slot: Primary
    tiers:
      - { stage: rhino, item: "[Boltor](db:items/primary-boltor)", via: "step:05-rhino-junction", fallback: "[Hek](db:items/primary-hek) from the Market" }
      - { stage: main, item: "[Nataruk](db:items/primary-nataruk)", via: "step:38-new-war-3-rewards", fallback: "[Boltor](db:items/primary-boltor), or the plain [Torid](db:items/primary-torid)" }
      - { stage: endgame, item: "[Torid](db:items/primary-torid) with its Incarnon Genesis", via: "step:55-circuit-steel-install", fallback: "[Nataruk](db:items/primary-nataruk)" }
  - slot: Secondary
    tiers:
      - { stage: rhino, item: "[Lex](db:items/secondary-lex)", via: "The Market, for Credits, from Mastery Rank 3", fallback: "Your starting pistol" }
      - { stage: main, item: "[Kuva Nukor](db:items/secondary-kuva-nukor)", via: "step:32-lich-kill", fallback: "[Lex](db:items/secondary-lex)" }
      - { stage: endgame, item: "[Kuva Nukor](db:items/secondary-kuva-nukor) at rank 40", via: "step:66-shards-weapons", fallback: "[Laetum](db:items/secondary-laetum)" }
  - slot: Melee
    tiers:
      - { stage: rhino, item: "[Orthos](db:items/melee-orthos)", via: "The Market, from Mastery Rank 2", fallback: "Any sword" }
      - { stage: main, item: "[Dual Ichor](db:items/melee-dual-ichor)", via: "The Bio Lab in your clan, from Mastery Rank 6", fallback: "[Orthos](db:items/melee-orthos)" }
      - { stage: endgame, item: "[Dual Ichor](db:items/melee-dual-ichor) with its Incarnon Genesis", via: "step:55-circuit-steel-second", fallback: "The plain [Dual Ichor](db:items/melee-dual-ichor)" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon) with [Vacuum](db:mods/vacuum)", via: "step:03-venus-junction", fallback: "Any Sentinel" }
      - { stage: main, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla) with [Fetch](db:mods/fetch)", via: ":spoiler[Son] in the Necralisk, who revives a weakened one you caught on the Cambion Drift", fallback: "[Taxon](db:items/sentinel-taxon)" }
      - { stage: endgame, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla) with [Panzer Devolution](db:mods/panzer-devolution) and [Viral Quills](db:mods/viral-quills)", via: "It brings both mods with it", fallback: "Any companion you like. Your invisibility covers it too" }
  - slot: Arcanes
    tiers:
      - { stage: rhino, item: "None. Normal missions don't need them", via: "Nothing to do yet" }
      - { stage: main, item: "[Arcane Guardian](db:mods/arcane-guardian), if one turns up", via: "Trading", fallback: "Empty slots" }
      - { stage: endgame, item: "[Molt Efficiency](db:mods/molt-efficiency) and [Arcane Energize](db:mods/arcane-energize)", via: "[Molt Efficiency](step:53-arcanes-holdfasts) and [Arcane Energize](step:53-arcanes-tridolon)", fallback: "[Arcane Guardian](db:mods/arcane-guardian) in place of Energize" }
  - slot: Focus school
    tiers:
      - { stage: rhino, item: "Zenurik", via: "step:17-second-dream-focus", fallback: "The school you already chose" }
      - { stage: main, item: "Zenurik, for energy", via: "The same school. Keep a lens on Octavia", fallback: "The school you already chose" }
      - { stage: endgame, item: "Zenurik with all ten nodes open", via: "step:54-focus-one-school", fallback: "Its energy nodes first" }
  - slot: Archon Shards
    tiers:
      - { stage: rhino, item: "None", via: "They open much later" }
      - { stage: main, item: "Azure for health, then Azure for armour", via: "step:39-veilbreaker-segment", fallback: "Any Azure shard" }
      - { stage: endgame, item: "Tauforged Azure for health, Azure for armour, Amber for casting speed, then one Emerald and one Violet", via: "step:66-shards-first", fallback: "Two Crimson for Duration instead of Emerald and Violet" }
---

::::play{#octavia-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#octavia-play-main stage=main}
You press **four ability buttons** and the **crouch** button, about once every half minute. Before the first mission, [write your tune](step:octavia-tune).

- **Skill bar:** numbers without mods.
  - 1 **Mallet** (25 energy): a floating drum for 20 seconds. Enemies shoot it, and it throws 2.5 times that damage back at everyone within 10 metres.
  - 2 **Resonator** (50): a ball that rolls to enemies for 20 seconds and charms them. It picks the Mallet up and carries it.
  - 3 **Metronome** (75): an aura for 20 seconds. **Crouch on the beat** in it to turn invisible for 15 seconds. This is the one that keeps you alive.
  - 4 **Amp** (100): a dance floor for 30 seconds. It doubles the Mallet's range, and your weapons gain up to 200% damage inside it.
- **In a fight:**
  1. Cast **Metronome** behind a corner. Crouch each time a ring closes at your feet, until you vanish.
  2. Throw the **Mallet**, then the **Resonator**, at the crowd.
  3. Cast **Amp** where you want to stand, when you have the energy.
  4. Shoot what is left from inside the Amp.
  5. Renew Metronome as it runs low, and crouch again before the invisibility ends.
- **Positioning and defence:** invisibility is your armour. Stand to the side of the Mallet, never on it, because shots meant for it fly past. Your companion is hidden too.
- **Bosses:** the Mallet only works when something shoots it, and named bosses can't be charmed. Stay invisible, stand in the **Amp** and use your gun.
- **Watch out for:**
  - A crouch **off the beat** costs you progress. Skipping a ring costs nothing, so wait for the next one.
  - Renewing Metronome sets the crouch progress back to zero. The invisibility you already have stays.
  - Short missions. If a room is empty in ten seconds, just shoot.
  - Bubbles and fields that switch abilities off. Step out, then start with Metronome.
::::

::::play{#octavia-play-endgame stage=endgame}
The same **four buttons and the crouch**. Everything lasts about twice as long now, so you renew less often.

- **Skill bar:** with the full mod list and no arcane, the **Mallet**, **Resonator** and **Metronome** last about 41 seconds, **Amp** 62 and the invisibility 31. [Molt Efficiency](db:mods/molt-efficiency) adds more while your shields are up.
- **In a fight:**
  1. **Metronome** first, and crouch on the beat until you vanish.
  2. **Amp** at the place you hold, then **Mallet** and **Resonator** over it. The range of the Mallet doubles there.
  3. Shoot from inside the Amp. The **Torid** is charged by five direct hits, then hold the trigger on a group.
  4. When the Metronome has 10 seconds left, renew it and crouch again. Then renew the rest.
- **Positioning and defence:** hold one place instead of running. Let the Mallet stand between you and the door. If you're seen, walk away from the Mallet and crouch on the beat before you shoot back.
- **Bosses:** Amp and gun, with Metronome for cover. Against Acolytes and other lone hunters, drop the Mallet only if they bring soldiers.
- **Watch out for:**
  - Damage that isn't aimed at you still hurts: gas, fire on the floor, explosions near the Mallet.
  - Lone targets and very short missions stay her weak side. Carry a gun you trust.
  - **The weekly trials.** The rule that halves ability time is the worst one for you. Shorter range shrinks the Mallet. Rules that punish each cast also hurt, because you cast a lot. No abilities until 50 kills means a slow, careful start with the Torid.
  - One guide says ordinary Octavia has beaten an Elite trial alone, without showing how. No published solo clear of the hardest version, with every rule on, was found. Use a **public squad** for it.
::::

::::bracket{#octavia-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#octavia-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#octavia-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#octavia-main-start stage=main levels="First fit, ordinary mods" after=26-sedna}
- **Octavia mods:** [Continuity](db:mods/continuity), [Stretch](db:mods/stretch), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Intensify](db:mods/intensify), [Vitality](db:mods/vitality), [Redirection](db:mods/redirection). The published starter list stops at seven. [Steel Fiber](db:mods/steel-fiber) is a stand-in for the open eighth slot.
- **Aura:** [Energy Siphon](db:mods/energy-siphon). **Exilus:** [Cunning Drift](db:mods/cunning-drift), or leave it empty.
- **Main gun:** [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Rime Rounds](db:mods/rime-rounds) and [Thermite Rounds](db:mods/thermite-rounds).
- **Arcanes and shards:** none yet.
- **Gear check:** in a normal Survival mission you turn invisible with your tune, and stay unseen for a full minute by renewing it once.
::::

::::bracket{#octavia-main-finished stage=main levels="Longer abilities" after=38-new-war-3}
- **Octavia mods:** [Continuity](db:mods/continuity), [Constitution](db:mods/constitution), [Augur Message](db:mods/augur-message), [Stretch](db:mods/stretch), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Vitality](db:mods/vitality), [Adaptation](db:mods/adaptation). Use [Primed Continuity](db:mods/primed-continuity), [Primed Flow](db:mods/primed-flow) and [Umbral Vitality](db:mods/umbral-vitality) as soon as you own them.
- **Aura:** [Corrosive Projection](db:mods/corrosive-projection). **Exilus:** [Cunning Drift](db:mods/cunning-drift).
- **Forma:** up to 3 on Octavia, one at a time.
- **Torid before its upgrade:** [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Cryo Rounds](db:mods/cryo-rounds), [Stormbringer](db:mods/stormbringer), [Shred](db:mods/shred). These are ordinary stand-ins for the final list.
- **Gear check:** the upgrade screen shows the Metronome at 35 seconds or more, and its invisibility at 26 or more.
::::

::::bracket{#octavia-endgame-first stage=endgame levels="Steel Path opens" after=55-circuit-steel}
- **Octavia mods:** [Primed Continuity](db:mods/primed-continuity), [Constitution](db:mods/constitution), [Augur Message](db:mods/augur-message), [Stretch](db:mods/stretch), [Streamline](db:mods/streamline), [Primed Flow](db:mods/primed-flow), [Umbral Vitality](db:mods/umbral-vitality), [Adaptation](db:mods/adaptation).
- **Aura:** [Corrosive Projection](db:mods/corrosive-projection). **Exilus:** [Cunning Drift](db:mods/cunning-drift).
- **Arcanes:** [Molt Efficiency](db:mods/molt-efficiency) at any rank, with [Arcane Guardian](db:mods/arcane-guardian) beside it as a stand-in for Energize.
- **Torid mods, in this slot order:** [Galvanized Chamber](db:mods/galvanized-chamber), [Critical Delay](db:mods/critical-delay), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Primed Cryo Rounds](db:mods/primed-cryo-rounds), [High Voltage](db:mods/high-voltage), [Vile Acceleration](db:mods/vile-acceleration), [Rifle Elementalist](db:mods/rifle-elementalist). Heat and Cold must come before Electricity, so that you get Blast and Corrosive. It takes 5 Forma.
- **Torid stand-ins:** [Cryo Rounds](db:mods/cryo-rounds) for the Primed one, [Stormbringer](db:mods/stormbringer) for High Voltage, [Shred](db:mods/shred) for Vile Acceleration and [Serration](db:mods/serration) for Rifle Elementalist.
- **Torid upgrades:** Final Fusillade, Swift Deliverance, Survivor's Edge. Arcane: [Primary Merciless](db:mods/primary-merciless).
- **Gear check:** you hold one room of a Steel Path mission on Earth for five minutes without dying.
::::

::::bracket{#octavia-endgame-final stage=endgame levels="Weekly trials" after=66-shards-others}
- **Octavia mods:** the same eight, all at full rank. Aura and Exilus stay as well.
- **Arcanes:** [Molt Efficiency](db:mods/molt-efficiency) and [Arcane Energize](db:mods/arcane-energize) at rank 5.
- **Shards:** Tauforged Azure for health, Azure for armour, Amber for casting speed, one Emerald and one Violet. The source doesn't say which bonus to pick on the last two, so two Crimson for Duration are a good stand-in.
- **Helminth:** no change. All four abilities are in use.
- **Kuva Nukor mods, in this slot order:** [Hornet Strike](db:mods/hornet-strike), [Galvanized Shot](db:mods/galvanized-shot), [Galvanized Diffusion](db:mods/galvanized-diffusion), [Lethal Torrent](db:mods/lethal-torrent), [Pathogen Rounds](db:mods/pathogen-rounds), [Frostbite](db:mods/frostbite), [Primed Heated Charge](db:mods/primed-heated-charge), [Primed Target Cracker](db:mods/primed-target-cracker). Exilus: [Ruinous Extension](db:mods/ruinous-extension). That gives Viral with Heat.
- **Dual Ichor mods:** [Primed Pressure Point](db:mods/primed-pressure-point), [Blood Rush](db:mods/blood-rush), [Organ Shatter](db:mods/organ-shatter), [Weeping Wounds](db:mods/weeping-wounds), [Condition Overload](db:mods/condition-overload), [Primed Fever Strike](db:mods/primed-fever-strike), [Voltaic Strike](db:mods/voltaic-strike), [Berserker Fury](db:mods/berserker-fury). [Pressure Point](db:mods/pressure-point), [Fever Strike](db:mods/fever-strike) and [Fury](db:mods/fury) are ordinary stand-ins. Arcane: [Melee Duplicate](db:mods/melee-duplicate). Melee Influence does nothing with this list.
- **Gear check:** the Metronome lasts 41 seconds or more, and you finish a Steel Path Survival of ten minutes without falling.
::::

::::loot{#octavia-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#octavia-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#octavia-loot-open from=22-build-pick to=35-orbs}
- **Look for:** Duration first: [Continuity](db:mods/continuity), [Constitution](db:mods/constitution) from Nightmare missions and [Augur Message](db:mods/augur-message) from Konzu's level 30–50 bounty. Then [Stretch](db:mods/stretch) and [Streamline](db:mods/streamline). At Baro, buy [Primed Continuity](db:mods/primed-continuity) before [Primed Flow](db:mods/primed-flow).
- **Equip if found:** the [Kuva Nukor](step:32-lich-kill), when you've beaten a Lich that carries it, and [Umbral Vitality](db:mods/umbral-vitality) from [a later quest](step:28-sacrifice-umbral).
- **Swap when:** a Primed mod passes the ordinary one on its card. Until then the ranked ordinary mod is better.
::::

::::loot{#octavia-loot-war from=36-new-war-1 to=47-prologue-tau}
- **Look for:** [Adaptation](db:mods/adaptation) from the Arbitration vendor, [Corrosive Projection](db:mods/corrosive-projection) in Nightwave, and copies of [Molt Efficiency](db:mods/molt-efficiency).
- **Equip if found:** [Nataruk](step:38-new-war-3-rewards), a strong bow that comes with its Catalyst.
- **Swap when:** Nataruk has its damage mods. It beats the Boltor even at a low rank.
::::

::::loot{#octavia-loot-tau from=48-tau-1 to=55-circuit-steel}
- **Look for:** Galvanized mods for the Torid and the Nukor, [Molt Efficiency](db:mods/molt-efficiency) and [Arcane Energize](db:mods/arcane-energize).
- **Equip if found:** the [Torid's Incarnon Genesis](step:55-circuit-steel-first), and then [Dual Ichor's](step:55-circuit-steel-second) from the same week.
- **Swap when:** the Torid has its first three upgrades. Then it takes over from Nataruk.
::::

::::loot{#octavia-loot-steel from=56-steel-1 to=62-railjack-2}
- **Look for:** [Primary Merciless](db:mods/primary-merciless) and [Secondary Merciless](db:mods/secondary-merciless) from Acolytes. Keep every copy until one is at rank 5.
- **Equip if found:** the [Arcane Adapters](step:57-steel-2-teshin) for your guns.
- **Swap when:** never, in this stretch. Ranks and Forma on what you carry help more than a new weapon.
::::

::::loot{#octavia-loot-weekly from=63-deep-archimedea to=70-mastery}
- **Look for:** Azure shards, a Tauforged one first, and one Amber. Copies of [Arcane Energize](db:mods/arcane-energize).
- **Equip if found:** [Archon Shards](step:66-shards-first) on Octavia before any other Warframe.
- **Swap when:** a Tauforged shard of the same colour drops. Take the plain one out for it.
::::

::::loot{#octavia-loot-collect from=71-market to=83-tribute}
- **Look for:** nothing for this build. These parts are for Mastery.
- **Equip if found:** [Octavia Prime](db:items/warframe-octavia-prime) at [the vaulted Primes](step:80-primes-vaulted-warframes-3). She has a few better stats and plays the same.
- **Swap when:** you have Forma to spare for her. The normal Octavia loses nothing if you stay.
::::

::::note{#octavia-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#octavia-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#octavia-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#octavia-note-pledge for=10-phobos-pledge}
Any faction will do. Octavia needs none of their mods for this build.
::::

::::note{#octavia-note-circuit for=18-duviri-week}
If **Octavia** is one of this week's Warframes, choose her. The Circuit gives all her parts without luck.
::::

::::note{#octavia-note-anthem for=19-neptune-octavia-2}
Keep the **Mandachord**. It goes into Octavia, together with this blueprint. Her three parts come from Lua and Deimos, right after you pick this build.
::::

::::note{#octavia-note-reactor for=22-build-pick-reactor}
Save the second **Reactor** and an Exilus Adapter for **Octavia**. Her parts are short farms, so she isn't far away.
::::

::::note{#octavia-note-forma for=22-build-pick-forma}
Use this Forma on your **main gun**. Octavia needs only 3 in all, and those wait until she is rank 30.
::::

::::note{#octavia-note-swap for=23-helminth-swap}
This build needs **no swap**: all four abilities work together. Put Empower on Rhino for the practice.
::::

::::note{#octavia-note-arbitration for=24-eris-arbitration}
The shield drones ignore the Mallet, so shoot them yourself.
:::plan
Turn invisible first, place the **Amp** and shoot drones from inside it. Renew the invisibility before you go for pickups.
:::
::::

::::note{#octavia-note-arenas for=26-sedna-arenas}
The Resonator can't charm the Executioners. Your gun does the work here.
:::plan
Use Metronome and crouch until you vanish, then shoot one enemy at a time from the **Amp**. Or take Rhino, who is simpler in this place.
:::
::::

::::note{#octavia-note-kela for=26-sedna-boss}
Take your best single-target gun. The Mallet is for the rolling robots only.
:::plan
Cast **Amp** where you stand when she comes down, and shoot from inside it. Save 100 energy for each of her three parts.
:::
::::

::::note{#octavia-note-umbral for=28-sacrifice-umbral}
Your build uses **Umbral Vitality**, not Umbral Intensify. Do the rank 5 this step asks for, then put all further Endo into Vitality.
::::

::::note{#octavia-note-lich for=32-lich-create}
Wait for a Larvling that shows the **Kuva Nukor**. Octavia would give it Radiation, which it already has. Do the **Mercy** as Saryn for Toxin, or as Mag or Mesa for Magnetic.
::::

::::note{#octavia-note-circulus for=33-steel-open-circulus}
Hold one room with the full set of abilities. Enemies this strong also hit the Mallet harder, so it hits back harder.
:::plan
Renew the invisibility **before** you change to the Operator for a ghost. Your Warframe stands there alone meanwhile.
:::
::::

::::note{#octavia-note-profit for=35-orbs-profit-taker}
Nothing here feeds the Mallet well. Stay invisible while you change weapons and damage types.
:::plan
Place the **Amp** near its legs when the shield drops, and shoot them from inside it.
:::
::::

::::note{#octavia-note-newwar for=36-new-war-1-gear}
Give Octavia her own guns and check that the **tune is saved**. Long stretches of the quest use other characters, so no Forma is needed for it.
::::

::::note{#octavia-note-archon for=39-veilbreaker-archon}
Her worst kind of fight: one big enemy that can't be charmed.
:::plan
Play the first two missions for your squad with Mallet and invisibility. On the boss, give everyone an **Amp** to stand in and use your fastest gun.
:::
::::

::::note{#octavia-note-laetum for=40-zariman-incarnon}
**Laetum** is your spare pistol, for weeks when a trial favours it. Keep the first standing for [Molt Efficiency](db:mods/molt-efficiency) instead, which opens at rank 3.
::::

::::note{#octavia-note-netracell for=42-whispers-netracell}
This suits you well: you hold one circle and never have to leave it.
:::plan
Put **Amp**, **Mallet** and **Resonator** in the marked circle, and stay invisible **inside** it. Kills count only while you stand in the circle.
:::
::::

::::note{#octavia-note-tank for=45-hollvania-tank}
Save the Mallet for the soldiers on the road. The tank itself is work for your gun and the rocket launchers.
::::

::::note{#octavia-note-twins for=50-fornax-bosses}
Shooting the locks is a race, so have the **Amp** down before you start on the first one.
::::

::::note{#octavia-note-galvanized for=52-galvanized-buy-four}
Buy **Galvanized Chamber** for the Torid first, then **Diffusion** and **Shot** for the Nukor. The fourth is free: this build doesn't use **Aptitude**, but you'll want all twelve in the end. [Adaptation](db:mods/adaptation) comes right after.
::::

::::note{#octavia-note-holdfasts for=53-arcanes-holdfasts}
Your arcane [Molt Efficiency](db:mods/molt-efficiency) opens at **rank 3**, for 7,500 standing a copy. Start buying there. The top rank can wait.
::::

::::note{#octavia-note-arcanes for=53-arcanes-rank-two}
Take [Molt Efficiency](db:mods/molt-efficiency) instead of Molt Augmented. You need time, not Strength. **Primary Merciless** is right for your gun.
::::

::::note{#octavia-note-circuit-steel for=55-circuit-steel-choose}
Wait for the week with **Torid** and **Dual Ichor**, and take both. In other weeks, collect only for Mastery.
::::

::::note{#octavia-note-acolytes for=56-steel-1-acolytes}
Acolytes can switch your abilities off, and then you're visible.
:::plan
Shoot from the **Amp** with a charged Torid. When your abilities stop, go into Void Mode, then start again with Metronome.
:::
::::

::::note{#octavia-note-h09 for=61-steel-6-tank}
Your four abilities set no useful status here, so nothing is lost in the second half.
:::plan
Renew the invisibility each time the tank stops moving. Then kill the creatures with the brown thread.
:::
::::

::::note{#octavia-note-deep for=63-deep-archimedea-prepare}
**Refuse** the rule that halves ability time, if you may leave one out. Less range, and rules that punish each cast, come next. Less ammunition hurts you least.
::::

::::note{#octavia-note-temporal for=64-temporal-prepare}
Same order as in the other trial: refuse shorter ability time first. With **Myopic Munitions**, hold a small room and stand close to the Amp.
::::

::::note{#octavia-note-steel-twins for=65-tau-steel-twins}
Place the **Amp** before the lock race. [Corrosive Projection](db:mods/corrosive-projection) takes 18% of their armour, so keep that aura on.
::::

::::note{#octavia-note-shards for=66-shards-first}
Tauforged **Azure** for health first, then Azure for armour and Amber for casting speed. Put Crimson for **Duration** in the last two.
::::

::::note{#octavia-note-levelling for=67-weapon-classes-plan}
Octavia's abilities clear a low-level Defense mission without your weapons. Bring only the weapon you level. Save Forma and Catalysts for the Torid and the Nukor.
::::

::::note{#octavia-note-quest-items for=73-quest-items-warframes-2}
Never sell your **Octavia** here. She is already ranked, so just tick her.
::::

::::note{#octavia-note-pets for=78-pets-companions-1}
Keep the **Panzer Vulpaphyla**. It's this build's companion.
::::

::::note{#octavia-note-prime for=80-primes-vaulted-warframes-3}
Keep **Octavia Prime** if you get her. She needs her own Reactor and Forma, but the mods move over freely.
::::

:::step{#octavia-lua-parts kind=collect priority=recommended est=1h after=22-build-pick-warframe before=24-eris at="Short missions on Lua" grants="Octavia's Chassis and Systems" learn="hb:08-farming#resources"}
### Get Octavia's Chassis and Systems on Lua
Two of her three parts come from side goals on Lua. Play **Solo**, so nobody rushes you to the exit.

1. **Chassis, no luck needed:** some Lua missions have a **music room**, a dark hall with a grid of notes like the one in Octavia's Anthem.
   - Look for it on **Plato** first, since you need that mission anyway. Not every map has the room. If it's missing, play on and try again.
   - Switch on the note at the height shown above each column. Then open the container: the blueprint is always inside.
2. **Systems:** on **Plato** (Exterminate, level 25–30), search for hidden **caches**. The first one you find has a 22.56% chance for the blueprint. Expect about four runs.
3. Start both parts at once. Each costs 15,000 Credits and takes 12 hours:
   - **Chassis:** 6,000 Polymer Bundle, 25,000 Salvage, 1,500 Plastids, 3 Neurodes.
   - **Systems:** 2,000 **Kuva**, 3,000 Circuits, 20 Morphics, 5 Orokin Cells. Two Kuva Siphon missions pay enough.

**Without the search:** in a week when the Circuit offers Octavia, it gives all her parts.

Done when: both blueprints are yours, or you've decided to take her from the Circuit.
:::

:::step{#octavia-neuroptics kind=grind priority=recommended est=1h30m after=octavia-lua-parts before=24-eris at="Long Survival runs on Deimos" grants="Octavia's Neuroptics" learn="hb:02-missions"}
### Farm Octavia's Neuroptics on Terrorem
**Terrorem** is a Survival mission on Deimos, level 25 to 35. The part is a prize for staying **20 minutes**, at 22.56%.

1. Bring Rhino and a gun with **Heat**. The enemies are Infested, so they must come close.
2. Stay near one life support tower. Cast Iron Skin whenever it runs out.
3. At 20 minutes, check the reward. No luck? Stay to 40 if it goes well, or leave and start again.
4. Build the part: 15,000 Credits, 1,000 Oxium, 4,800 Polymer Bundle, 2,600 Plastids and 5 Neural Sensors.
5. When all three parts are ready, build **Octavia** with the **Mandachord**: 25,000 Credits and 3 days. Keep a Warframe slot free.

Rate: about four 20-minute runs on average.

Done when: Octavia is building, or after four runs you've decided to wait for her week in the Circuit.
:::

:::step{#octavia-tune kind=prep priority=recommended est=10m after=octavia-neuroptics before=27-chains at="In your ship, when Octavia is built" grants="A tune that is easy to crouch to"}
### Write Octavia's tune
Without a tune her abilities do nothing. Do this once, in your ship. This simple pattern is our own suggestion: few notes, evenly spaced.

1. Equip **Octavia**. Open **Arsenal** → **Appearance** → **Mandachord**, at the bottom right.
2. The tune has four bars of 16 beats, and three parts. Clear what is there.
3. **Percussion** (the Mallet): one note on beats **1** and **9** of the first bar.
4. **Bass** (the Resonator): one note on beats **1, 5, 9** and **13**.
5. **Melody** (the Metronome, for invisibility): one note on beats **1** and **9**.
6. **Copy** the first bar to the other three. Then save the tune.
7. Play an easy mission. Cast **Metronome** and crouch each time a ring closes at your feet. A flash means you hit the beat, and a percentage climbs to 100.

Never leave Percussion with a single note in the whole tune: the Mallet then deals no damage. If the wait between crouches feels too long, add melody notes on beats 5 and 13.

Done when: you've turned invisible twice in a row in a real mission.
:::

:::step{#octavia-torid kind=unlock priority=recommended est=20m after=30-side-1-build before=55-circuit-steel at="On your next visit to the clan" grants="Torid, the main gun of the endgame stage" learn="hb:15-arcanes-incarnon#incarnon-weapons"}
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
