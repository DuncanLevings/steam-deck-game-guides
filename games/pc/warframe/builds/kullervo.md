---
id: kullervo
title: "Kullervo, the hammer"
summary: "You teleport onto an enemy with a heavy hammer blow, and a curse spreads the damage to the rest. The daggers around you build a thick extra layer of protection. Strong and direct, but the busiest build here. Not tested on the newest update."
sources:
  - { title: "Carlos Marly, SpawnTrove: Kullervo Prime guide (30 Nov 2026, just before Update 45). Base of the Warframe's final list", url: "https://spawntrove.com/warframe-kullervo-prime-guide/", patch: "44.1" }
  - { title: "LFCarry PRO team: Kullervo guide. The same eight mods", url: "https://lfcarry.com/guides/warframe-kullervo", patch: "44.1" }
  - { title: "WarframeGodBuilds: Kullervo starter. Base of the first list", url: "https://warframegodbuilds.com/frames/kullervo/builds/kullervo-starter", patch: "44.1" }
  - { title: "warframe.today: Magistar. Base of the hammer's final list. Using the hammer on Kullervo from start to end is this guide's own suggestion", url: "https://warframe.today/weapons/magistar/", patch: "44" }
  - { title: "Warframe Wiki: Kullervo abilities", url: "https://wiki.warframe.com/w/Kullervo/Abilities", patch: "45" }
  - { title: "Warframe Wiki: Magistar Incarnon Genesis", url: "https://wiki.warframe.com/w/Magistar_Incarnon_Genesis", patch: "45" }
online: "When he's built, with the Magistar at rank 30"
power:
  before: { incarnon: arcane-slots }
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Kullervo", from: "goal:kullervo-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path" }
goals:
  - id: kullervo-frame
    kind: item
    target: "[Kullervo](db:items/warframe-kullervo) built and ranked to 30"
    by: "26-sedna"
    unlocks: "The teleport strike, the daggers and the curse"
    steps: [kullervo-banes]
  - id: kullervo-hammer
    kind: item
    target: "[Magistar](db:items/melee-magistar) built, with a Catalyst"
    by: "24-eris"
    unlocks: "The weapon that stays with you to the end"
    steps: [kullervo-magistar]
  - id: kullervo-recompense
    kind: item
    target: "[Volatile Recompense](db:mods/volatile-recompense)"
    by: "52-galvanized"
    unlocks: "Daggers that circle you for 25 seconds, so you cast them less often"
    steps: [kullervo-volatile]
  - id: kullervo-genesis
    kind: item
    target: "Incarnon Genesis on the Magistar"
    by: "56-steel-1"
    unlocks: "The hammer's second form"
  - id: kullervo-arcanes
    kind: item
    target: "[Arcane Fury](db:mods/arcane-fury) and [Molt Augmented](db:mods/molt-augmented)"
    by: "63-deep-archimedea"
    unlocks: "More melee damage and Ability Strength"
  - id: kullervo-armour-shard
    kind: item
    target: "One Azure shard on Kullervo, set to **armour**"
    by: "61-steel-6"
    unlocks: "More than 700 armour, which [Arcane Persistence](db:mods/arcane-persistence) needs"
  - id: kullervo-persistence
    kind: item
    target: "[Arcane Persistence](db:mods/arcane-persistence), after the armour shard"
    by: "66-shards"
    unlocks: "You can't lose more than 500 health a second"
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur" }
      - { stage: main, item: "[Kullervo](db:items/warframe-kullervo)", via: "step:kullervo-banes", fallback: "Rhino, until he's built" }
      - { stage: endgame, item: "[Kullervo](db:items/warframe-kullervo), or [Kullervo Prime](db:items/warframe-kullervo-prime)", via: "You own him. The Prime comes from [Void relics](step:79-primes-now-warframes-1)", fallback: "The ordinary one" }
  - slot: Primary
    tiers:
      - { stage: rhino, item: "[Boltor](db:items/primary-boltor)", via: "step:05-rhino-junction", fallback: "Your starting rifle with Serration" }
      - { stage: main, item: "[Torid](db:items/primary-torid), for drones and anything that flies", via: "Your clan's Bio Lab, at Mastery Rank 4", fallback: "Keep the Boltor" }
      - { stage: endgame, item: "[Torid](db:items/primary-torid) with its Incarnon Genesis", via: "The week after the Magistar's in the Steel Path Circuit", fallback: "[Nataruk](db:items/primary-nataruk), free from the story" }
  - slot: Secondary
    tiers:
      - { stage: rhino, item: "[Furis](db:items/secondary-furis)", via: "step:03-venus-junction", fallback: "Any pistol with Hornet Strike" }
      - { stage: main, item: "[Lex](db:items/secondary-lex), for single targets", via: "Ready-made in the Market, 50,000 Credits, Mastery Rank 3", fallback: "[Furis](db:items/secondary-furis)" }
      - { stage: endgame, item: "[Lex](db:items/secondary-lex) with its Incarnon Genesis", via: "step:55-circuit-steel-second", fallback: "[Laetum](db:items/secondary-laetum) from Mastery Rank 14, or the plain Lex" }
  - slot: Melee
    tiers:
      - { stage: rhino, item: "[Orthos](db:items/melee-orthos)", via: "Market blueprint at Mastery Rank 2", fallback: "Any sword with Pressure Point" }
      - { stage: main, item: "[Magistar](db:items/melee-magistar), and [Sancti Magistar](db:items/melee-sancti-magistar) if you can trade for one", via: "step:kullervo-magistar", fallback: "[Orthos](db:items/melee-orthos), until the hammer is built" }
      - { stage: endgame, item: "[Magistar](db:items/melee-magistar) with its Incarnon Genesis", via: "step:55-circuit-steel-first", fallback: "[Sancti Magistar](db:items/melee-sancti-magistar), or the plain hammer. The adapter returns every nine weeks" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon), with [Vacuum](db:mods/vacuum)", via: "step:03-venus-tasks", fallback: "Any companion" }
      - { stage: main, item: "[Taxon](db:items/sentinel-taxon). It brings you the orbs Equilibrium turns into energy", via: "You own it", fallback: "Any sentinel with Vacuum" }
      - { stage: endgame, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla), with [Fetch](db:mods/fetch)", via: "Revived by :spoiler[Son] on Deimos", fallback: "Taxon" }
  - slot: Arcanes
    tiers:
      - { stage: rhino, item: "None. Normal missions don't need them", via: "Nothing to do", fallback: "Leave the slots empty" }
      - { stage: main, item: "[Arcane Steadfast](db:mods/arcane-steadfast), if it drops", via: "Mirror Defense on Tyana Pass, Mars", fallback: "Leave the slots empty" }
      - { stage: endgame, item: "[Arcane Fury](db:mods/arcane-fury) and [Molt Augmented](db:mods/molt-augmented). Later [Arcane Persistence](db:mods/arcane-persistence) and [Arcane Steadfast](db:mods/arcane-steadfast)", via: "[The Hydrolyst](step:53-arcanes-tridolon) for Fury, [the Holdfasts](step:53-arcanes-holdfasts) for Molt", fallback: "Arcane Guardian in any empty slot" }
  - slot: Focus school
    tiers:
      - { stage: rhino, item: "Zenurik", via: "Chosen after The Second Dream", fallback: "Any school" }
      - { stage: main, item: "Zenurik, for energy", via: "You have it", fallback: "Any school" }
      - { stage: endgame, item: "Naramon if your combo keeps vanishing, otherwise Zenurik. Unairu's **Last Gasp** later", via: "The Focus schools goal", fallback: "Zenurik alone" }
  - slot: Archon Shards
    tiers:
      - { stage: rhino, item: "None yet", via: "They open later", fallback: "Nothing" }
      - { stage: main, item: "**Azure first**, set to armour", via: "The weekly hunt in the Archon Shards goal", fallback: "Crimson, set to melee critical damage" }
      - { stage: endgame, item: "1 Azure (armour), 2 Crimson (melee critical damage), 2 Amber (casting speed)", via: "[Five Tauforged shards](step:66-shards-first)", fallback: "The same five as normal shards" }
---

::::play{#kullervo-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#kullervo-play-main stage=main}
- **Skill bar:** 1 **Wrathful Advance** (25 energy: teleport 25 metres with a heavy attack, +200% melee critical chance for 10 seconds), 2 **Recompense** (50 energy: ten daggers), 3 **Collective Curse** (75 energy: half of all damage spreads for 25 seconds), 4 Storm of Ukko (100 energy, 15 seconds). You press 1, 2 and 3 all the time, plus melee. It's the busiest build here.
- **Setting to change:** in the options, set tap and hold for Wrathful Advance to **Inverted**. A quick tap then teleports at once, and still strikes if you point at an enemy.
- **In a fight:** Recompense as you walk in. Curse the group. Tap 1 on one of them and swing until the 10 seconds are over. Repeat.
- **Positioning and defence:** stand **close** to enemies. Each dagger that hits gives 325 health, or Overguard when you're at full health, up to 10,000. A dagger that hits nobody hurts you a little, so don't cast it in an empty room.
- **Bosses:** the curse needs more than one enemy, so skip it on a lone boss. Recompense, then Wrathful Advance with its heavy attack, again and again.
- **Watch out for:** he has **no shields**. Bubbles that cancel abilities take away his critical bonus and his daggers, but Overguard you already have stays.
::::

::::play{#kullervo-play-endgame stage=endgame}
- **Skill bar:** the same 1 **Wrathful Advance**, 2 **Recompense**, 3 **Collective Curse** and 4 Storm of Ukko. Published builds replace 4 with Roar. **Skip that**: it's one more button to keep pressing. Use 4 only on a doorway you want to hold.
- **In a fight:** Volatile Recompense now circles for 25 seconds. Cast it, curse, tap 1, swing. When your combo reaches 6x, a heavy attack wakes the hammer's second form for 180 seconds.
- **The slam:** jump and press heavy attack while aiming down. It hits a wide circle. Under a low ceiling use Wrathful Advance instead.
- **Positioning and defence:** watch the Overguard number, not your health. When it's low, step into the nearest group and cast Recompense. Roll out if there's nobody near.
- **Bosses:** some limit the damage of one hit. Then quick swings, or Torid, do better than one big blow.
- **Watch out for:** Magnetic status and cancelling bubbles switch Arcane Persistence off.
- **The hardest weekly missions:** no published solo clear of the Elite versions was found, for this or any other build here. Play them in a **public squad**. Several of their rules hit Kullervo harder than others.
::::

::::bracket{#kullervo-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#kullervo-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#kullervo-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#kullervo-main-start stage=main levels="Kullervo, first mods" after=25-railjack}
- **Mods:** [Intensify](db:mods/intensify), [Continuity](db:mods/continuity), [Stretch](db:mods/stretch), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Vitality](db:mods/vitality) and [Steel Fiber](db:mods/steel-fiber). The published list names only seven. Put [Equilibrium](db:mods/equilibrium) in the eighth slot, as our stand-in.
- **Aura and Exilus:** [Steel Charge](db:mods/steel-charge), and any Exilus mod you own.
- **Magistar:** [Pressure Point](db:mods/pressure-point), [Fever Strike](db:mods/fever-strike), [Shocking Touch](db:mods/shocking-touch), [Organ Shatter](db:mods/organ-shatter), [True Steel](db:mods/true-steel), [Killing Blow](db:mods/killing-blow), [Seismic Wave](db:mods/seismic-wave) and [Reach](db:mods/reach). No early list is published, so this one is ours. Empty slots are fine.
- **Gear check:** Kullervo is rank 30 with a Reactor, and one Recompense in a group gives you Overguard.
::::

::::bracket{#kullervo-main-finished stage=main levels="Kullervo, finished for the star chart" after=38-new-war-3}
- **Mods:** [Umbral Intensify](db:mods/umbral-intensify), [Blind Rage](db:mods/blind-rage), [Transient Fortitude](db:mods/transient-fortitude), [Stretch](db:mods/stretch), [Augur Reach](db:mods/augur-reach), [Continuity](db:mods/continuity), [Flow](db:mods/flow) and [Equilibrium](db:mods/equilibrium). Transient Fortitude keeps the place of Volatile Recompense.
- **Too little energy?** Put [Streamline](db:mods/streamline) in for Blind Rage until you have the Primed Flow.
- **Aura and Exilus:** [Steel Charge](db:mods/steel-charge) or [Corrosive Projection](db:mods/corrosive-projection), and [Power Drift](db:mods/power-drift).
- **Magistar:** the same list, with [Gladiator Might](db:mods/gladiator-might) in the place of Reach.
- **Gear check:** you can keep Overguard up through a whole level 60 mission, and you never wait for energy for long.
::::

::::bracket{#kullervo-endgame-first stage=endgame levels="Steel Path opens" after=55-circuit-steel}
- **Mods:** [Volatile Recompense](db:mods/volatile-recompense), [Blind Rage](db:mods/blind-rage), [Umbral Intensify](db:mods/umbral-intensify), [Stretch](db:mods/stretch), [Augur Reach](db:mods/augur-reach), [Primed Continuity](db:mods/primed-continuity), [Primed Flow](db:mods/primed-flow) and [Equilibrium](db:mods/equilibrium). This is the full list, and two guides agree on all eight. Four Forma.
- **Aura and Exilus:** [Corrosive Projection](db:mods/corrosive-projection), with [Ice Spring](db:mods/ice-spring) or [Power Drift](db:mods/power-drift).
- **Arcanes:** [Arcane Fury](db:mods/arcane-fury) and [Molt Augmented](db:mods/molt-augmented), as many copies as you have. **Not** Arcane Persistence yet.
- **Magistar:** Genesis installed. Evolutions: Edge of Justice, Seismic Slam, Critical Parallel.
- **Gear check:** the hammer changes form in a fight, and your Ability Strength reads 200% or more.
::::

::::bracket{#kullervo-endgame-final stage=endgame levels="Steel Path and the weeklies" after=66-shards-others}
- **Mods:** the same eight, all at full rank.
- **Shards:** 1 Azure for armour, 2 Crimson for melee critical damage, 2 Amber for casting speed.
- **Arcanes:** [Arcane Persistence](db:mods/arcane-persistence) and [Arcane Steadfast](db:mods/arcane-steadfast). Persistence needs **more than 700 armour** and he has 650, so the Azure shard goes in first. Without it, stay with Arcane Fury and Molt Augmented.
- **Magistar:** [Primed Pressure Point](db:mods/primed-pressure-point), [Primed Fever Strike](db:mods/primed-fever-strike), [Voltaic Strike](db:mods/voltaic-strike), [Amalgam Organ Shatter](db:mods/amalgam-organ-shatter), [Galvanized Reflex](db:mods/galvanized-reflex), [Seismic Wave](db:mods/seismic-wave), [Sacrificial Steel](db:mods/sacrificial-steel) and [Corrupt Charge](db:mods/corrupt-charge), with the Exilus [Dispatch Overdrive](db:mods/dispatch-overdrive) and the stance [Shattering Storm](db:mods/shattering-storm).
- **A swap worth trying:** [Gladiator Might](db:mods/gladiator-might) for Galvanized Reflex, and [Killing Blow](db:mods/killing-blow) for Sacrificial Steel. He already has most of what those two give. Nobody has published this exact set.
- **Open slot:** no source names an arcane for the hammer. Use any melee arcane you own.
- **Gear check:** the armour number in your Arsenal is above 700, and Overguard holds through ten minutes of a Steel Path Survival.
::::

::::loot{#kullervo-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#kullervo-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#kullervo-loot-22-35 from=22-build-pick to=35-orbs}
- **Look for:** Equilibrium, Organ Shatter, True Steel, Killing Blow and every element mod for melee. Blind Rage and Transient Fortitude come from the Orokin Vaults on Deimos.
- **Equip if found:** [Umbral Intensify](step:28-sacrifice-umbral). It's the only Umbral mod on Kullervo's list.
- **Swap when:** the Magistar is rank 30 with Pressure Point. Then the Orthos can rest.
::::

::::loot{#kullervo-loot-36-47 from=36-new-war-1 to=47-prologue-tau}
- **Look for:** one Azure shard, Augur Reach and Gladiator Might from Cetus bounties, and a Sancti Magistar by trade.
- **Equip if found:** a [Melee Arcane Adapter](step:42-whispers-boss). It belongs on your Magistar.
- **Swap when:** you get a Sancti Magistar. It's faster, with 30% critical chance against 20%. Keep the plain one all the same, because the Genesis helps that one more.
::::

::::loot{#kullervo-loot-48-55 from=48-tau-1 to=55-circuit-steel}
- **Look for:** Primed Continuity and Primed Flow when Baro has them, and Arcane Fury from Eidolons or Railjack.
- **Equip if found:** [Galvanized Reflex](step:52-galvanized-all-twelve) on the Magistar, but buy it last.
- **Swap when:** the Magistar has its Genesis. It then replaces every other melee weapon you own.
::::

::::loot{#kullervo-loot-56-62 from=56-steel-1 to=62-railjack-2}
- **Look for:** Shattering Storm from the boss of Saturn, and Arcane Persistence in the Steel Path Descendia.
- **Equip if found:** [Arcane Persistence](step:61-steel-6-refractory), once your armour is above 700.
- **Swap when:** Voltaic Strike or Primed Fever Strike turns up. Change both elements together, so they still join.
::::

::::loot{#kullervo-loot-63-70 from=63-deep-archimedea to=70-mastery}
- **Look for:** Amber and Crimson shards, and the last copies of your arcanes.
- **Equip if found:** nothing new by name. The list is complete.
- **Swap when:** the weekly trial lists a weapon you own. Its bonus beats your usual choice.
::::

::::loot{#kullervo-loot-71-83 from=71-market to=83-tribute}
- **Look for:** the parts of Kullervo Prime, which drop from relics now.
- **Equip if found:** [Kullervo Prime](step:79-primes-now-warframes-1), only if you want to spend the Forma again.
- **Swap when:** you enjoy another Warframe more. Umbral Intensify, Blind Rage and the Primed mods fit them all.
::::

::::note{#kullervo-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#kullervo-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#kullervo-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#kullervo-note-pledge for=10-phobos-pledge}
Your special mod, **Volatile Recompense**, is sold by **Steel Meridian** and by **New Loka**. So both sides have it. On side B raise Steel Meridian first.
::::

::::note{#kullervo-note-duviri for=18-duviri-modes}
Is the spiral in **Anger, Sorrow or Fear**? Then look for **Kullervo's Hold**. Beating its prisoner and the Orowyrm in the same run pays **Kullervo's Banes**, the price of this Warframe. Keep them and your **Pathos Clamps**.
::::

::::note{#kullervo-note-mods for=22-build-pick-mods}
**Stretch** matters most here, as it widens the daggers and the curse. For melee add **Organ Shatter** and **True Steel**.
::::

::::note{#kullervo-note-reactor for=22-build-pick-reactor}
Save this Reactor for Kullervo. Give a **Catalyst** to the [Magistar](db:items/melee-magistar).
::::

::::note{#kullervo-note-forma for=22-build-pick-forma}
Spend it on the **Magistar** when it is rank 30. You keep it to the end of the game. Kullervo wants four Forma later.
::::

::::note{#kullervo-note-swap for=23-helminth-swap}
Don't change Kullervo. Published builds put **Roar** over Storm of Ukko, but this guide leaves it out to save a button. Practise the swap on Rhino.
::::

::::note{#kullervo-note-subsume for=23-helminth-subsume}
Keep Rhino. If you ever want Roar after all, he's the one who gives it. **Never** give up Kullervo: his 42 Banes would be lost.
::::

::::note{#kullervo-note-arbitration for=24-eris-arbitration}
Bring a real gun for the drones. Your daggers and the storm can't hurt them. Leave as soon as you can't keep Overguard up.
::::

::::note{#kullervo-note-sorties for=26-sedna-sorties}
**Less energy** is the hard condition for him: take Rhino that day. With **melee only** he's the best choice you have.
::::

::::note{#kullervo-note-sedna-boss for=26-sedna-boss}
Bring Torid or another gun for the lights, and the Magistar for her.

:::plan
When the floor lifts you up, cast Recompense and tap Wrathful Advance on her. Collective Curse does nothing with one target.
:::
::::

::::note{#kullervo-note-umbral for=28-sacrifice-umbral}
**Umbral Intensify** is the one to raise. Also keep **Sacrificial Steel** for the hammer. The other Umbral mods can wait.
::::

::::note{#kullervo-note-ropalolyst for=29-chimera-ropalolyst}
Melee can't reach it in the air, so this fight is your **Amp** and a good gun.

:::plan
Once it lies on the ground, cast Wrathful Advance at a joint. If the strike doesn't lock on, shoot the joint instead.
:::
::::

::::note{#kullervo-note-lich for=32-lich-create}
Kullervo gives **Heat**, a good element. You can make the finisher with him. This build needs no Lich weapon, so take any you don't own.
::::

::::note{#kullervo-note-steel-open for=33-steel-open-start}
Try **E Prime** with Recompense running all the time. If the Overguard breaks at once, that's normal now. The hammer's Genesis comes later.
::::

::::note{#kullervo-note-profit-taker for=35-orbs-profit-taker}
This one is for guns. Use Recompense on the small enemies around it, which fills your Overguard.
::::

::::note{#kullervo-note-new-war for=36-new-war-1-gear}
Kullervo and the **Magistar** are fine here. Bring one gun with Radiation or Cold for what flies.
::::

::::note{#kullervo-note-archon for=39-veilbreaker-archon}
Put your first **Azure** shard on Kullervo and set it to **armour**. An arcane you get much later depends on it.

:::plan
The boss limits the damage of a single hit, so don't rely on the heavy attack. Keep Overguard up on the soldiers around it, and shoot the head with Torid.
:::
::::

::::note{#kullervo-note-whispers-boss for=42-whispers-boss}
The **Melee Arcane Adapter** goes on the **Magistar**. In the fight stay at range with your gun, as the step says.
::::

::::note{#kullervo-note-netracell for=42-whispers-netracell}
Your **Overguard** blocks the harmful effect of the glyph, so he's at home here. Stay in the circle and keep Recompense running.
::::

::::note{#kullervo-note-tank for=45-hollvania-tank}
Hitting the tank up close is dangerous. Use a gun for the green points, and the hammer for the soldiers who carry launchers.
::::

::::note{#kullervo-note-thumper for=51-perita-thumper}
The hammer is slow, so bring a quick melee weapon as well, or shoot the mines back. Clear the relays with Recompense.
::::

::::note{#kullervo-note-vitus for=52-galvanized-buy-four}
Buy the **rifle** ones first, for Torid. **Galvanized Reflex** for the hammer comes last, because Kullervo's own heavy attack bonus already covers most of it.
::::

::::note{#kullervo-note-tridolon for=53-arcanes-tridolon}
The Hydrolyst also drops [Arcane Fury](db:mods/arcane-fury), at 11 to 14%. Keep every copy. Bring another Warframe and a sniper rifle or bow: a hammer does nothing here.
::::

::::note{#kullervo-note-arcanes for=53-arcanes-rank-two}
Take **Molt Augmented** first. **Arcane Fury** is the second one. Don't buy Arcane Persistence before your armour shard is in.
::::

::::note{#kullervo-note-focus for=54-focus-pick}
**Zenurik** if you run out of energy, **Naramon** if your combo keeps running out. Lenses go on Kullervo and the Magistar.
::::

::::note{#kullervo-note-circuit for=55-circuit-steel-choose}
Your week is the one with **Magistar** and **Lex**. Take both. The week after it has **Torid**, your gun, so plan for two weeks in a row.
::::

::::note{#kullervo-note-install for=55-circuit-steel-install}
The Magistar takes **20 Pathos Clamps, 70 Dracroot and 150 Aggristone**. Dracroot grows at Kullervo's Hold. Use the plain hammer, not the Sancti one: it gains more.
::::

::::note{#kullervo-note-evolve for=55-circuit-steel-evolve}
Choose **Edge of Justice**, **Seismic Slam** and **Critical Parallel**. Your abilities count for the combo, so 6x comes fast.
::::

::::note{#kullervo-note-acolyte for=56-steel-1-acolytes}
An Acolyte can take your critical bonus and daggers away.

:::plan
Build Overguard on the soldiers before it arrives. Then tap Wrathful Advance on it and keep swinging. If your abilities stop, back off and shoot.
:::
::::

::::note{#kullervo-note-saturn for=58-steel-3-saturn}
Farm the boss on **Tethys** a few times for [Shattering Storm](db:mods/shattering-storm), the hammer's stance. It drops at 11%.
::::

::::note{#kullervo-note-refractory for=61-steel-6-refractory}
The Steel Path Descendia can give [Arcane Persistence](db:mods/arcane-persistence), and :spoiler[Roathe] sells it. Check your armour: it must read **more than 700** before you fit it.
::::

::::note{#kullervo-note-railjack for=62-railjack-2-far}
The late rewards of some Railjack missions include [Arcane Fury](db:mods/arcane-fury), but only at about 3%. Take it as a bonus. In **Orphix** missions leave the hammer and use the Necramech.
::::

::::note{#kullervo-note-deep-prepare for=63-deep-archimedea-prepare}
- **Easy to accept:** Anemic Shields and Lethargic Shields, since he has none. Ammo Deficit and Undersupplied cost a melee build little.
- **Avoid if you can:** Dropped Guard cuts your Overguard by 75%. Dull Blades halves your combo. Fractured Armour can switch Arcane Persistence off.
::::

::::note{#kullervo-note-deep-elite for=63-deep-archimedea-elite}
Is **Dropped Guard** among the rules? Then bring another finished Warframe, or go straight to a public squad.
::::

::::note{#kullervo-note-temporal for=64-temporal-prepare}
**Dense Fog** and **Myopic Munitions** hardly touch you: Overguard blocks the poison, and you fight up close anyway. Your hammer's Corrosive damage suits **Scaldra**.
::::

::::note{#kullervo-note-hokra for=65-tau-steel-hokra}
They get used to one damage type, and the hammer deals mostly the same ones.

:::plan
Use the Amp as the step says when your damage drops. Then Recompense and Wrathful Advance again. Don't teleport after them into a tunnel.
:::
::::

::::note{#kullervo-note-shards for=66-shards-first}
**1 Azure** (armour), **2 Crimson** (melee critical damage), **2 Amber** (casting speed). Never take the Azure one out while Arcane Persistence is fitted.
::::

::::note{#kullervo-note-weapons for=66-shards-weapons}
**Magistar** first, then **Torid**, then **Lex**. The hammer's amalgam mod comes from the Thermia Fractures event in the Orb Vallis.
::::

::::note{#kullervo-note-melee-waves for=68-feats-melee}
Made for this build. Kullervo and the Magistar alone are enough.
::::

::::note{#kullervo-note-market for=71-market-melee-1}
Don't sell your **Magistar** when it's rank 30.
::::

::::note{#kullervo-note-vendors for=76-vendor-items-relays}
[Sancti Magistar](db:items/melee-sancti-magistar) costs 125,000 standing with New Loka and needs Mastery Rank 8. On side B, trade one of your own weapons for it.
::::

::::note{#kullervo-note-vendor-frames for=76-vendor-items-warframes-1}
You have Kullervo already. Keep him.
::::

:::step{#kullervo-magistar kind=prep priority=recommended est=5m after=22-build-pick-warframe grants="The hammer this build keeps to the end" learn="hb:07-foundry#build-queue"}
### Buy and build the Magistar
No guide for Kullervo gives a full weapon list. This guide suggests one hammer all the way, because it's cheap now and has a strong upgrade later.

1. Open the **Market** and buy the **Magistar** blueprint for Credits.
2. Build it: 25,000 Credits, 3 **Gallium**, 750 Ferrite, 300 Rubedo and 80 Alloy Plate. It takes 12 hours.
3. Fit Pressure Point and any element mods, and use it with Rhino. It needs rank 30 before you add Forma.

Done when: the Magistar is building or in your Arsenal.
:::

::::step{#kullervo-banes kind=grind priority=recommended est=6h30m after=22-build-pick-warframe grants="Kullervo, the Warframe of this build" learn="hb:07-foundry#build-queue"}
### Collect 42 Kullervo's Banes
You fight Kullervo in Duviri to earn his blueprints. Each full run pays **4 to 6 Banes**, so this takes 7 to 11 runs over several days. Nothing depends on luck.

**Before you start:** look at Duviri's mood on the star chart. Only **Anger, Sorrow and Fear** have him. The mood changes every two hours. Choose **The Duviri Experience**.

:::threats
- You fight him **without** a Warframe.
- He comes out three times, one after the other. All three must fall.
- Beating him alone pays nothing extra. You must also beat the **Orowyrm** in the same run.
:::

:::plan
1. Do side objectives first, until you have at least **5 Decrees**.
2. Ride to **Kullervo's Hold**, climb to the top and talk to **The Warden**. If his chair is empty, the fight comes later as a main objective.
3. Parry by blocking just before a hit, then strike back. Shoot him to interrupt a charge, and heal between the three fights.
4. Finish the day and beat the Orowyrm. That pays the Banes, and **Pathos Clamps** too.
5. Spend them at :spoiler[Acrithis], under **Kullervo's Archive**: **15** for the main blueprint and **9** for each part. You meet her out in Duviri: her carriage changes place, and she comes to the palace after an Orowyrm. Later she also has a shop beside the door to Duviri in the :spoiler[Dormizone].
6. Build the three parts, then Kullervo: 30,000 Credits, 10 Pathos Clamps and **3 days**.
:::

Play one or two runs a day beside the route.

Done when: Kullervo is building. Or you've stopped for now with the Banes you have, and play Rhino until you come back.
::::

:::step{#kullervo-volatile kind=grind priority=recommended est=2h after=38-new-war-3 grants="Volatile Recompense, the special mod for this build" ifSkipped="Keep Transient Fortitude in its place. You cast Recompense more often" learn="hb:10-reputation#the-six-relay-factions"}
### Earn Volatile Recompense
It costs **25,000 standing** at rank 5 with **Steel Meridian** or **New Loka**. Most of that comes by itself while you wear their symbol.

1. Open the **Syndicate** console in your ship. Pledge to the one of the two that your side likes.
2. Play its three daily missions, find the hidden **medallions** and hand them in at a relay.
3. Keep what the ranks cost: 1 Forma, a Reactor or Catalyst, 2 **Aya**, then 3 Aya.
4. At rank 5 buy **Volatile Recompense**, and rank it up with Endo.
5. Don't want to wait? It's an ordinary trade for Platinum.

Done when: you own the mod. Or you've decided to play with Transient Fortitude until the rank comes.
:::
