---
id: uriel
title: "Uriel and his three demons"
summary: "A summoner. Three demons fight for him without orders, chain enemies together and burn them, while you heal them and shoot. Medium button count. He comes late, so Rhino carries most of the story."
sources:
  - { title: "LFCarry PRO team: Uriel guide, 7 December 2026. The finished setup and shards", url: "https://lfcarry.com/guides/warframe-uriel", patch: "44.1" }
  - { title: "WarframeGodBuilds: Uriel, 9 November 2026. Seven mods for eight slots", url: "https://warframegodbuilds.com/frames/uriel/builds", patch: "44.1" }
  - { title: "warframe.today: Kuva Nukor", url: "https://warframe.today/weapons/kuva-nukor/", patch: "44" }
  - { title: "LFCarry PRO team: Torid, 21 November 2026", url: "https://lfcarry.com/guides/warframe-torid", patch: "44.1" }
  - { title: "Official Warframe Wiki: Uriel abilities", url: "https://wiki.warframe.com/w/Uriel/Abilities", patch: "45" }
online: "Uriel built, all three demons unlocked, with Archon Vitality fitted"
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Uriel", from: "goal:uriel-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path, with Uriel built" }
goals:
  - id: uriel-archon-goal
    kind: item
    target: "[Archon Vitality](db:mods/archon-vitality)"
    by: "46-old-peace"
    unlocks: "Uriel's Heat counts twice. It is his most important mod"
    steps: [uriel-archon]
  - id: uriel-frame
    kind: item
    target: "[Uriel](db:items/warframe-uriel) built and equipped"
    by: "51-perita"
    unlocks: "The main stage of this build"
    steps: [uriel-parts]
  - id: uriel-infernum-goal
    kind: item
    target: "[Infernum](db:mods/infernum)"
    by: "56-steel-1"
    unlocks: "Fireballs while you fly"
    steps: [uriel-infernum]
  - id: uriel-nukor-goal
    kind: item
    target: "[Kuva Nukor](db:items/secondary-kuva-nukor)"
    by: "56-steel-1"
    unlocks: "The gun that gets the full bonus from his runes"
  - id: uriel-arcanes
    kind: item
    target: "[Arcane Camisado](db:mods/arcane-camisado) and [Molt Augmented](db:mods/molt-augmented)"
    by: "63-deep-archimedea"
    unlocks: "Strength that builds itself while the demons fight"
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur" }
      - { stage: main, item: "[Uriel](db:items/warframe-uriel)", via: "[Main blueprint from the quest](step:46-old-peace-last), then [buy the parts](step:uriel-parts)", fallback: "Rhino until he is built" }
      - { stage: endgame, item: "Uriel with 5 Forma", via: "step:22-build-pick-daily", fallback: "The ordinary versions of the mods" }
  - slot: Primary
    tiers:
      - { stage: rhino, item: "[Boltor](db:items/primary-boltor) or [Hek](db:items/primary-hek), later [Nataruk](db:items/primary-nataruk)", via: "[Boltor](step:05-rhino-junction), then [Nataruk](step:38-new-war-3-rewards)", fallback: "Any rifle with Serration" }
      - { stage: main, item: "[Nataruk](db:items/primary-nataruk)", via: "You own it", fallback: "Boltor or Hek" }
      - { stage: endgame, item: "[Torid](db:items/primary-torid) with its Incarnon Genesis, for bosses and missions without abilities", via: "[The Genesis](step:55-circuit-steel-first), on [the Torid you built](step:uriel-torid)", fallback: "Nataruk, or the plain Torid" }
  - slot: Secondary
    tiers:
      - { stage: rhino, item: "[Furis](db:items/secondary-furis)", via: "step:03-venus-junction", fallback: "[Lex](db:items/secondary-lex), bought ready-made at Mastery Rank 3" }
      - { stage: main, item: "[Kuva Nukor](db:items/secondary-kuva-nukor), if a Lich carried one", via: "step:32-lich-kill", fallback: "[Laetum](db:items/secondary-laetum) at Mastery Rank 14, or Furis" }
      - { stage: endgame, item: "Kuva Nukor. Runes give it extra Heat hits, which Incarnon forms don't get", via: "You own it", fallback: "Laetum" }
  - slot: Melee
    tiers:
      - { stage: rhino, item: "[Orthos](db:items/melee-orthos)", via: "Market blueprint, Mastery Rank 2", fallback: "Any sword" }
      - { stage: main, item: "Orthos", via: "You own it", fallback: "Any melee weapon" }
      - { stage: endgame, item: "[Dual Ichor](db:items/melee-dual-ichor) with its Genesis", via: "step:55-circuit-steel-second", fallback: "Orthos" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon) with [Vacuum](db:mods/vacuum)", via: "step:03-venus-junction", fallback: "None" }
      - { stage: main, item: "Any companion with Vacuum or [Fetch](db:mods/fetch), to collect the orbs his demons make", via: "You own it", fallback: "Taxon" }
      - { stage: endgame, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla)", via: "step:78-pets-companions-1", fallback: "Any companion with Vacuum or Fetch" }
  - slot: Arcanes
    tiers:
      - { stage: main, item: "[Arcane Camisado](db:mods/arcane-camisado), one copy is enough to start", via: "step:45-hollvania-standing", fallback: "[Arcane Guardian](db:mods/arcane-guardian)" }
      - { stage: endgame, item: "[Molt Augmented](db:mods/molt-augmented) and [Arcane Camisado](db:mods/arcane-camisado)", via: "step:53-arcanes-holdfasts", fallback: "[Arcane Concentration](db:mods/arcane-concentration) or Arcane Guardian" }
  - slot: Focus school
    tiers:
      - { stage: rhino, item: "Zenurik, for energy", via: "step:17-second-dream-focus", fallback: "The school you have" }
      - { stage: endgame, item: "Zenurik, fully opened", via: "step:54-focus-one-school", fallback: "The school you have" }
  - slot: Archon Shards
    tiers:
      - { stage: endgame, item: "2 Crimson for Strength, 1 Crimson for Duration, 1 Amber for casting speed, and 1 more Amber or a Topaz", via: "step:66-shards-first", fallback: "Whatever drops, Crimson first" }
---

::::play{#uriel-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#uriel-play-main stage=main}
- **Skill bar:** 1 **Infernalis** (25 energy), 2 **Remedium** (50), 3 **Demonium** (75), 4 **Brimstone** (75 and a full gauge). You use all four, but calmly: about one press every few seconds.
  - **Infernalis** sets you and your demons on fire for 35 seconds. Everything close burns.
  - **Remedium** heals you by half your health, clears status effects, heals your demons and brings dead ones back. Nothing can hurt you during the cast.
  - **Demonium** sends out the demons' souls. Enemies they hit take 50% more damage until they die.
  - **Brimstone** is a large field of fire. Each living demon adds its own.
- **The demons:** they attack by themselves and draw fire away from you.
  - **Catenach** chains up to five enemies, slows them and shares damage between them.
  - **Gulphagor** bites one enemy. Kill that one for health and energy orbs.
  - **Vythelas** turns bodies into runes. Pick them up: 30% faster fire and extra Heat hits for 10 seconds.
- **In a fight:** 1. Infernalis before the first enemy. 2. Demonium into the group. 3. Shoot a chained enemy, so that all five suffer. 4. Walk over the runes. 5. Brimstone when the gauge below the demons is full.
- **Positioning and defence:** stay on the ground, a few steps behind your demons. Press Remedium early, at half health, and not as a last rescue. It's also the answer when a demon dies. Otherwise it returns by itself after 60 seconds.
- **Flying version:** with Infernalis on, jump and dodge to fly as a comet. It's fast and nothing knocks you down, but you can't cast in flight. Good for travelling.
- **Bosses:** Demonium first for the extra damage, then your strongest gun. Save Brimstone for the moment the boss is open. Cast Remedium just before a big hit lands.
- **Watch out for:** his energy. Kill what Gulphagor holds to get it back. Demons can freeze in some Corpus and Railjack places. Let them die there and press Remedium.
::::

::::play{#uriel-play-endgame stage=endgame}
- **Skill bar:** the same four. Nothing is swapped by the Helminth. Remedium now matters most: with [Archon Intensify](db:mods/archon-intensify), healing your demons gives you 30% more Strength for 10 seconds, even when you're unhurt.
- **In a fight:** 1. Remedium. 2. Infernalis within the next 10 seconds. 3. Demonium into the group. 4. Brimstone when it's ready. 5. Shoot, pick up runes, and start again when Infernalis ends after nearly a minute. Let the demons attack for a moment before each big cast: [Arcane Camisado](db:mods/arcane-camisado) fills from their hits, and all of it goes into your **next** cast only.
- **How many buttons:** four casts a round, then a few for Demonium and Brimstone. On the ground it's calm. The published version flies a lot, which is busy on sticks.
- **Infernum** throws fireballs only **while you fly**. Fly in short hops over a group, then land. Don't like flying? Fit [Transient Fortitude](db:mods/transient-fortitude) in its place, as the second published list also does.
- **Positioning and defence:** he has no shield that is always on. His safety is the demons' threat, Remedium and the moments in which a cast protects you. Stay moving and never wait for the last bit of health.
- **Bosses:** Demonium, then Torid in its Incarnon form. Brimstone when its weak point opens.
- **Watch out for:** every cast is dear with [Blind Rage](db:mods/blind-rage). If you run dry, stop casting and shoot what Gulphagor holds.
- **Hardest weeklies:** we found no published solo clear of the Elite versions with this build. Use a public squad for them.
  - **Powerless**, **Constricted** and **Shortened Reach** all hurt him. Choose others.
  - **Untreatable** blocks the health orbs his demons make. Remedium is your only heal then.
  - **No Pets Allowed:** nobody says whether it removes the demons. To be confirmed while playing.
::::

::::bracket{#uriel-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#uriel-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#uriel-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#uriel-rhino-4 stage=rhino levels="Rhino at rank 30, main story" after=39-veilbreaker}
- **Mods:** [Umbral Intensify](db:mods/umbral-intensify), [Continuity](db:mods/continuity), [Stretch](db:mods/stretch), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Vitality](db:mods/vitality), [Steel Fiber](db:mods/steel-fiber) and [Redirection](db:mods/redirection). Our list from the mods you own, because Rhino has to last longer in this build.
- **Aura:** [Steel Charge](db:mods/steel-charge) or [Corrosive Projection](db:mods/corrosive-projection). **Exilus:** [Power Drift](db:mods/power-drift).
- **Weapon:** [Nataruk](db:items/primary-nataruk) with [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Rime Rounds](db:mods/rime-rounds) and [Thermite Rounds](db:mods/thermite-rounds). These are ordinary stand-ins for its published list.
- **Forma:** at most one on Rhino. Uriel needs five.
- **Gear check:** ten minutes of level 60 Survival without a revive.
::::

::::bracket{#uriel-rhino-5 stage=rhino levels="Ready for the swap" after=45-hollvania}
- **Mods:** the same. Swap in [Umbral Vitality](db:mods/umbral-vitality) and [Primed Continuity](db:mods/primed-continuity) when you have them. Uriel uses the second one too.
- **Gear check:** [Archon Vitality](db:mods/archon-vitality) owned, one [Arcane Camisado](db:mods/arcane-camisado) or the standing for it, a Reactor and two or more Forma saved.
::::

::::bracket{#uriel-main-start stage=main levels="New Uriel, rank 0 to 30" after=50-fornax}
- **Mods:** [Archon Vitality](db:mods/archon-vitality), [Umbral Intensify](db:mods/umbral-intensify), [Transient Fortitude](db:mods/transient-fortitude), [Continuity](db:mods/continuity), [Stretch](db:mods/stretch), [Flow](db:mods/flow), [Equilibrium](db:mods/equilibrium) and [Streamline](db:mods/streamline).
- **Stand-ins:** the published list has no starter version, so this is ours. Streamline keeps the place of Infernum and Stretch that of Overextended. No Archon Vitality? Use [Umbral Vitality](db:mods/umbral-vitality) or Vitality.
- **Aura:** [Corrosive Projection](db:mods/corrosive-projection). **Exilus:** [Power Drift](db:mods/power-drift). **Arcane:** [Arcane Camisado](db:mods/arcane-camisado).
- **Gear check:** all three demons show in the triangle above your abilities, and a Reactor is fitted.
::::

::::bracket{#uriel-main-finished stage=main levels="Rank 30, 1 or 2 Forma" after=51-perita}
- **Mods:** [Archon Vitality](db:mods/archon-vitality), [Archon Intensify](db:mods/archon-intensify), [Transient Fortitude](db:mods/transient-fortitude), [Primed Continuity](db:mods/primed-continuity), [Stretch](db:mods/stretch), [Primed Flow](db:mods/primed-flow), [Equilibrium](db:mods/equilibrium), and [Infernum](db:mods/infernum) or [Streamline](db:mods/streamline).
- **Why no Blind Rage yet:** he runs out of energy quickly. Add it when the Primed Flow is ranked.
- **Gear check:** you can keep Infernalis on through a whole Exterminate without running dry.
::::

::::bracket{#uriel-endgame-first stage=endgame levels="Steel Path, 3 or 4 Forma" after=57-steel-2-jupiter}
- **Mods:** [Infernum](db:mods/infernum), [Archon Vitality](db:mods/archon-vitality), [Archon Intensify](db:mods/archon-intensify), [Blind Rage](db:mods/blind-rage), [Overextended](db:mods/overextended), [Primed Continuity](db:mods/primed-continuity), [Primed Flow](db:mods/primed-flow) and [Equilibrium](db:mods/equilibrium).
- **Arcanes:** [Arcane Camisado](db:mods/arcane-camisado), and [Molt Augmented](db:mods/molt-augmented) at the rank you have.
- **Kuva Nukor mods, in this order:** [Hornet Strike](db:mods/hornet-strike), [Galvanized Shot](db:mods/galvanized-shot), [Galvanized Diffusion](db:mods/galvanized-diffusion), [Lethal Torrent](db:mods/lethal-torrent), [Pathogen Rounds](db:mods/pathogen-rounds), [Frostbite](db:mods/frostbite), [Primed Heated Charge](db:mods/primed-heated-charge) and [Primed Target Cracker](db:mods/primed-target-cracker). Exilus [Ruinous Extension](db:mods/ruinous-extension). This order gives Viral with Heat beside it. Arcane: [Secondary Merciless](db:mods/secondary-merciless).
- **Torid mods, in this order:** [Galvanized Chamber](db:mods/galvanized-chamber), [Critical Delay](db:mods/critical-delay), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Primed Cryo Rounds](db:mods/primed-cryo-rounds), [High Voltage](db:mods/high-voltage), [Vile Acceleration](db:mods/vile-acceleration) and [Rifle Elementalist](db:mods/rifle-elementalist). Arcane: [Primary Merciless](db:mods/primary-merciless).
- **Gear check:** a Steel Path Exterminate at level 130 without dying.
::::

::::bracket{#uriel-endgame-final stage=endgame levels="5 Forma, arcanes at rank 5" after=66-shards-others}
- **Mods:** the same eight, all at full rank. Aura [Corrosive Projection](db:mods/corrosive-projection), exilus [Power Drift](db:mods/power-drift).
- **Arcanes:** [Molt Augmented](db:mods/molt-augmented) and [Arcane Camisado](db:mods/arcane-camisado). **Helminth:** no change.
- **Shards:** 2 Crimson for Ability Strength, 1 Crimson for Ability Duration, 1 Amber for casting speed, and another Amber or a Topaz.
- **On the ground only?** [Transient Fortitude](db:mods/transient-fortitude) instead of Infernum.
- **Gear check:** the Arsenal shows about 200% Strength, 155 to 170% Duration and 190% Range. With Transient Fortitude, Strength is higher and Duration lower.
::::

::::loot{#uriel-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#uriel-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#uriel-loot-early from=22-build-pick to=35-orbs}
- **Look for:** [Blind Rage](db:mods/blind-rage), [Overextended](db:mods/overextended) and [Transient Fortitude](db:mods/transient-fortitude) from Orokin Vaults on Deimos, [Equilibrium](db:mods/equilibrium), and every Forma blueprint.
- **Equip if found:** [Umbral Intensify](step:28-sacrifice-umbral) on Rhino, once its card beats plain Intensify. [Kuva Nukor](step:32-lich-kill), if your Lich carried one.
- **Swap when:** nothing changes the Warframe yet. Rhino stays until The Old Peace.
::::

::::loot{#uriel-loot-war from=36-new-war-1 to=47-prologue-tau}
- **Look for:** [Primed Continuity](db:mods/primed-continuity), [Primed Flow](db:mods/primed-flow) and [Primed Heated Charge](db:mods/primed-heated-charge) from Baro Ki'Teer, and Stock for the two Archon mods.
- **Equip if found:** [Nataruk](step:38-new-war-3-rewards), then [Laetum](step:40-zariman-incarnon) at Mastery Rank 14. Keep [Arcane Camisado](step:45-hollvania-standing) for Uriel. It does nothing for Rhino.
- **Swap when:** a Primed mod has a higher number on its card than your plain one. At low rank it may not.
::::

::::loot{#uriel-loot-tau from=48-tau-1 to=55-circuit-steel}
- **Look for:** Maphica until all his parts are bought, then the Galvanized mods for pistols.
- **Equip if found:** [Galvanized Diffusion and Galvanized Shot](step:52-galvanized-buy-four), [Molt Augmented](step:53-arcanes-holdfasts), and [Torid's Genesis](step:55-circuit-steel-first) in its week.
- **Swap when:** Uriel is built and has a Reactor. Use Rhino for hard fights until all three demons are unlocked.
::::

::::loot{#uriel-loot-steel from=56-steel-1 to=62-railjack-2}
- **Look for:** [Primary Merciless](db:mods/primary-merciless) and [Secondary Merciless](db:mods/secondary-merciless) from Acolytes, 21 copies each, and Umbra Forma.
- **Equip if found:** [Secondary Arcane Adapter](step:57-steel-2-teshin) for the Nukor.
- **Swap when:** [Primed Flow](db:mods/primed-flow) is ranked. Then [Blind Rage](db:mods/blind-rage) can come in.
::::

::::loot{#uriel-loot-weekly from=63-deep-archimedea to=70-mastery}
- **Look for:** three Crimson and two Amber shards, and the last copies of your arcanes.
- **Equip if found:** [Tauforged shards](step:66-shards-first) in place of plain ones.
- **Swap when:** a Tauforged Crimson comes. Put it in for Strength first.
::::

::::loot{#uriel-loot-collection from=71-market to=83-tribute}
- **Look for:** nothing new for this build. [Arcane Concentration](db:mods/arcane-concentration) from the Steel Path Descendia is a fair third arcane.
- **Equip if found:** [Panzer Vulpaphyla](step:78-pets-companions-1), if you still play with a simple sentinel.
- **Swap when:** a second Kuva Nukor can be fused into yours for a bigger bonus [in the Lich collection](step:81-adversary-pistols-1).
::::

::::note{#uriel-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#uriel-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#uriel-note-pledge for=10-phobos-pledge}
**Steel Meridian** sells [Infernum](db:mods/infernum), Uriel's own mod. So does The Perrin Sequence. Pledge to the one that fits your side.
::::

::::note{#uriel-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#uriel-note-plan for=22-build-pick-warframe}
Uriel comes **late**, from the quest The Old Peace. Play Rhino until then, and treat him well: mods yes, Forma at most one. Want your own style sooner? Play another build up to The Old Peace and switch back.
::::

::::note{#uriel-note-mods for=22-build-pick-mods}
Collect all six Warframe mods now. Rhino uses them first and Uriel later. Keep [Equilibrium](db:mods/equilibrium) too.
::::

::::note{#uriel-note-reactor for=22-build-pick-reactor}
Rhino has his Reactor. Save this one for **Uriel**, but put the Exilus Adapter on Rhino, who'll use it for a long time.
::::

::::note{#uriel-note-forma for=22-build-pick-forma}
Use this first Forma on a gun. Uriel takes **five** in the end, so the daily Forma is for him.
::::

::::note{#uriel-note-swap for=23-helminth-swap}
This build has no swap at all. Use Empower on Rhino for practice.
::::

::::note{#uriel-note-subsume for=23-helminth-subsume}
Keep Rhino. He's your main Warframe for most of the story.
::::

::::note{#uriel-note-vaults for=24-eris-tasks}
Spend the Dragon Keys from this Junction on Orokin Vaults. [Blind Rage](db:mods/blind-rage), [Overextended](db:mods/overextended) and [Transient Fortitude](db:mods/transient-fortitude) are all for Uriel.
::::

::::note{#uriel-note-umbral for=28-sacrifice-umbral}
**Umbral Intensify** helps Rhino now and starts Uriel later. In the end [Archon Intensify](db:mods/archon-intensify) takes its place, so stop at rank 8.
::::

::::note{#uriel-note-ropalolyst for=29-chimera-ropalolyst}
You fight this as Rhino.
:::plan
Cast Roar after the third fall, just before you shoot its whole body. Keep Iron Skin up against the thin lasers.
:::
::::

::::note{#uriel-note-lich for=32-lich-create}
Look for a **Kuva Nukor** and accept it with any element. Leave other offers and try again a few times. It works below Mastery Rank 13, and its element can be changed at rank 40.
::::

::::note{#uriel-note-arenas for=33-steel-open-arenas}
:::plan
Iron Skin before each duel, and Rhino Stomp when two Executioners come at once.
:::
::::

::::note{#uriel-note-war-gear for=36-new-war-1-gear}
Rhino with Iron Skin is a fine choice for this quest. Bring your best Cold or Radiation gun.
::::

::::note{#uriel-note-stock for=39-veilbreaker-stock}
This build **does** ask for Archon mods. At rank 3 buy [Archon Vitality](db:mods/archon-vitality) first and [Archon Intensify](db:mods/archon-intensify) second, 40 Stock each. The Styanax blueprints can wait a week or two.
::::

::::note{#uriel-note-archon for=39-veilbreaker-archon}
:::plan
Play Rhino and cast Iron Skin behind cover. Roar just before the boss stands still. Shoot the head with Nataruk and Cold.
:::
::::

::::note{#uriel-note-incarnon for=40-zariman-incarnon}
Runes give Incarnon forms only the faster fire, not the Heat hits. Build Laetum for Mastery, but put your Forma into the **Kuva Nukor** if you have one.
::::

::::note{#uriel-note-lotus for=43-lotus-eaters-quest}
The Old Peace opens after this quest. If you can't wait for Uriel, play it now, and the quests in between afterwards.
::::

::::note{#uriel-note-tank for=45-hollvania-tank}
This boss can drop [Arcane Camisado](db:mods/arcane-camisado), about 1 time in 8. You want 21 copies in the end.
::::

::::note{#uriel-note-hex for=45-hollvania-standing}
At rank 3 buy [Arcane Camisado](db:mods/arcane-camisado), 7,500 standing each. One copy already gives Uriel Strength while his demons fight.
::::

::::note{#uriel-note-quest for=46-old-peace-last}
This is your Warframe. His parts need **Agnovidisc**, **Laudavi** and **Servoris**, which come from the three Recall missions in the next step.
::::

::::note{#uriel-note-recall for=46-old-peace-recall}
Collect here for Uriel's parts: 1,975 **Agnovidisc**, 880 **Laudavi** and 350 **Servoris** in all. Look at your numbers after the three wins.
::::

::::note{#uriel-note-descend for=46-old-peace-descend}
Open every container: they drop **Maphica**. His three parts cost 75. Leaving at the resting place keeps what you have, dying before it loses that stretch.
::::

::::note{#uriel-note-raspos for=49-tau-2-boss}
If Uriel is ready, bring him. Otherwise Rhino is enough.
:::plan
Use Demonium at once and save Brimstone for the second half, after you've freed your partner.
:::
::::

::::note{#uriel-note-twins for=50-fornax-bosses}
:::plan
The seven locks need your gun, so pick up runes for faster fire. Let the demons deal with the helpers at half health.
:::
::::

::::note{#uriel-note-thumper for=51-perita-thumper}
:::plan
Demonium helps once the armour is off. When red outlines appear, jump and dodge with Infernalis on to fly to the edge. Your demons come back to you by themselves.
:::
::::

::::note{#uriel-note-arbitration for=52-galvanized-prepare}
One death ends the run, and Uriel has no lasting shield. Take **Rhino** until Uriel has [Archon Vitality](db:mods/archon-vitality) and his Reactor. Abilities don't hurt the shield drones.
::::

::::note{#uriel-note-buy for=52-galvanized-buy-four}
Start with **Galvanized Diffusion** and **Galvanized Shot** for the Kuva Nukor. Chamber is third, for Torid.
::::

::::note{#uriel-note-arcanes for=53-arcanes-rank-two}
Take **Molt Augmented** and **Arcane Camisado**. Merciless for your guns fills up by itself on the Steel Path.
::::

::::note{#uriel-note-focus for=54-focus-pick}
His casts are dear, so **Zenurik** is the easy choice. Put the lenses on Uriel and your main gun.
::::

::::note{#uriel-note-circuit for=55-circuit-steel-choose}
**Torid** and **Dual Ichor** are still the best pair, mainly for missions that take your abilities away.
::::

::::note{#uriel-note-acolyte for=56-steel-1-acolytes}
:::plan
Demonium on it first, then your gun. If your abilities are blocked, the demons go on fighting. Keep them between you and it.
:::
::::

::::note{#uriel-note-teshin for=57-steel-2-teshin}
Buy the **Secondary** adapter first, for the Nukor with [Secondary Merciless](db:mods/secondary-merciless).
::::

::::note{#uriel-note-steel-tank for=61-steel-6-tank}
In the second half Heat from abilities stops burning. Use Demonium for the extra damage, and shoot the growths.
::::

::::note{#uriel-note-refractory for=61-steel-6-refractory}
Steel Path floors 6 and 13 can give [Arcane Concentration](db:mods/arcane-concentration). For the last floor bring Rhino if Uriel keeps falling.
::::

::::note{#uriel-note-railjack for=62-railjack-2-ready}
Demons can freeze on top of each other in some Railjack missions, such as Scoria's Angel. Let them die and cast Remedium. They also vanish while you fly your Archwing.
::::

::::note{#uriel-note-deep for=63-deep-archimedea-prepare}
Avoid **Powerless**, **Constricted** and **Shortened Reach**. With **Untreatable**, Remedium is your only heal. If two of these come together, take another Warframe.
::::

::::note{#uriel-note-temporal for=64-temporal-prepare}
Same check as in Deep Archimedea. Press Remedium early: it also clears status effects.
::::

::::note{#uriel-note-hokra for=65-tau-steel-hokra}
:::plan
They'll get used to Heat first. When damage drops, use your Amp, then go on with the gun.
:::
::::

::::note{#uriel-note-shards for=66-shards-first}
Put in 2 Crimson for Strength, 1 Crimson for Duration and 1 Amber for casting speed. The fifth is another Amber or a Topaz.
::::

::::note{#uriel-note-weapons for=66-shards-weapons}
Finish the **Kuva Nukor** first and fuse a second one into it. Then Torid, 5 Forma.
::::

::::note{#uriel-note-stable for=70-mastery-stable}
Uriel and Rhino both count. Feed neither to the Helminth.
::::

::::note{#uriel-note-collect for=73-quest-items-warframes-2}
You own Uriel already. Don't sell him after rank 30.
::::

:::step{#uriel-archon kind=grind priority=recommended est=1h after=39-veilbreaker at="Drifter's Camp, once a week" grants="Archon Vitality and Archon Intensify" ifSkipped="Use Umbral Vitality and Umbral Intensify. Uriel's Heat counts only once, which costs him a lot of damage." learn="hb:11-daily-weekly#weekly"}
### Earn two Archon mods from Break Narmer
[Archon Vitality](db:mods/archon-vitality) is the mod this build rests on: it applies Uriel's Heat twice.
1. Play **Break Narmer** every week, beside the rest of the route. Each finished week raises the camp one rank.
2. Do the optional challenges and open the **blue crates** for more Stock.
3. At **rank 3** buy **Archon Vitality** for 40 Stock.
4. Buy **Archon Intensify** for another 40.
5. Leave both at low rank for now. Only Uriel needs them.

Done when: you own both mods, or you've reached The Old Peace and go on with the Umbral ones for now.
:::

:::step{#uriel-infernum kind=grind priority=recommended est=3h after=40-zariman at="Spread over your normal missions" grants="Infernum, which adds fireballs while Uriel flies" ifSkipped="Fit Transient Fortitude in its slot and stay on the ground." learn="hb:10-reputation#the-six-relay-factions"}
### Buy Infernum
The mod costs **25,000 standing** at the top rank of **Steel Meridian** or **The Perrin Sequence**.
1. Wear the symbol of one of them in every mission from now on.
2. Play its three daily missions when you have time, and pick up the hidden **medallions**.
3. Pay for each rank when the bar is full. The higher ones ask for a Forma, then a Reactor or Catalyst, then Aya.
4. At rank 5 buy [Infernum](db:mods/infernum).

Sure that you'll stay on the ground? Then skip this step. The mod works only in flight. Other players also sell it for Platinum.

Done when: you own Infernum by standing or by trade, or you've chosen Transient Fortitude instead.
:::

:::step{#uriel-parts kind=grind priority=recommended est=3h after=46-old-peace-bottom at="La Cathédrale and the Foundry" grants="The Warframe Uriel" ifSkipped="You go on with Rhino, and the main stage of this build stays closed."}
### Buy Uriel's three parts and build him
The parts can drop on floor 21, but only 1 time in 8 each. Buying is surer.
1. Collect **75 Maphica** in the Descendia. Some floors pay 5 or 15, and containers drop more. It can take more than one week.
2. Buy **Neuroptics**, **Chassis** and **Systems** from **Roathe** in La Cathédrale, 25 Maphica each. Skip any part that has dropped.
3. Get the materials in **The Perita Rebellion**, the three Recall missions. Each part also takes 15,000 Credits and 12 hours:
   - **Neuroptics:** 625 Agnovidisc, 340 Laudavi, 135 Servoris.
   - **Chassis:** 925 Agnovidisc, 130 Laudavi, 145 Servoris.
   - **Systems:** 425 Agnovidisc, 410 Laudavi, 70 Servoris.
4. Build Uriel: 25,000 Credits, 1 Orokin Cell and 72 hours.
5. Fit the Reactor you saved and rank him to 30.

Done when: Uriel is built, or this week's Maphica is spent and you go on with Rhino until next Monday.
:::

:::step{#uriel-torid kind=prep priority=recommended est=45m before=55-circuit-steel at="Dojo, Orb Vallis and Foundry" grants="The Torid, ready for its Genesis" ifSkipped="Pick another weapon in the Circuit and use the Nukor and Nataruk."}
### Build the Torid
You need one strong gun for the weeks that switch your abilities off. The Steel Path Circuit gives only the upgrade, so build the weapon now. It wants Mastery Rank 4.
1. In your clan's Dojo, open the **Bio Lab** and replicate **Torid**.
2. Get 2 **Mutagen Mass**: the level 30 to 50 bounty in the Orb Vallis can give two at once.
3. Build it: 30,000 Credits, 2 Mutagen Mass, 4,500 Salvage, 600 Circuits and 1 Forma. It takes 24 hours.
4. Put in a **Catalyst** and rank it to 30.
5. Do the same for **Dual Ichor** if you have Mastery Rank 6: 4 Mutagen Mass, 15,000 Salvage, 1,200 Circuits and 1 Forma.

Done when: Torid is in your Arsenal, or your clan hasn't researched it and you've chosen Nataruk instead.
:::
