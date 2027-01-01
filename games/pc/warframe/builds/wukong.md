---
id: wukong
title: "Wukong, the twin"
summary: "A copy of you fights at your side with your own weapons. He never times out, so you mostly walk, shoot and heal. The easiest build to get, and one of the calmest. It is steady rather than explosive, and not tested on the newest update."
sources:
  - { title: "warframe.today: Wukong (undated, no author; the site itself calls the list incomplete). Base of the Warframe's mods", url: "https://warframe.today/frames/wukong/", patch: "44" }
  - { title: "Warframe Wiki: Wukong abilities", url: "https://wiki.warframe.com/w/Wukong/Abilities", patch: "45" }
  - { title: "LFCarry PRO team: Torid Incarnon guide", url: "https://lfcarry.com/guides/warframe-torid", patch: "44.1" }
  - { title: "warframe.today: Dual Ichor", url: "https://warframe.today/weapons/dual-ichor/", patch: "44" }
  - { title: "warframe.today: Hek", url: "https://warframe.today/weapons/hek/", patch: "44" }
online: "As soon as your clan's blueprints are built, usually before Eris"
stages:
  - { id: rhino, title: "Rhino", from: "the start" }
  - { id: main, title: "Wukong", from: "goal:wukong-frame" }
  - { id: endgame, title: "Steel Path and weeklies", from: "when you start on the Steel Path" }
goals:
  - id: wukong-frame
    kind: item
    target: "[Wukong](db:items/warframe-wukong) built and ranked to 30"
    by: "24-eris"
    unlocks: "The twin, a healing cloud and three automatic rescues a mission"
    steps: [wukong-parts]
  - id: wukong-torid
    kind: item
    target: "[Torid](db:items/primary-torid) built, with a Catalyst"
    by: "28-sacrifice"
    unlocks: "The gun you keep to the end"
    steps: [wukong-torid-build]
  - id: wukong-dual-ichor
    kind: item
    target: "[Dual Ichor](db:items/melee-dual-ichor) built, for you and the twin"
    by: "38-new-war-3"
    unlocks: "A strong melee weapon for the twin while you shoot"
  - id: wukong-nourish-swap
    kind: other
    target: "Nourish in the place of Primal Fury"
    by: "56-steel-1"
    unlocks: "Viral damage on your weapons, and more energy from each orb"
    steps: [wukong-nourish]
  - id: wukong-genesis
    kind: item
    target: "Incarnon Genesis on Torid and Dual Ichor"
    by: "56-steel-1"
    unlocks: "The damage this build needs on the Steel Path"
  - id: wukong-molt
    kind: item
    target: "[Molt Augmented](db:mods/molt-augmented) at rank 5"
    by: "63-deep-archimedea"
    unlocks: "More Ability Strength, which makes the twin tougher"
  - id: wukong-energize
    kind: item
    target: "[Arcane Energize](db:mods/arcane-energize), as many copies as you can get"
    by: "66-shards"
    unlocks: "Energy for Cloud Walker and Nourish whenever you want them"
gear:
  - slot: Warframe
    tiers:
      - { stage: rhino, item: "[Rhino](db:items/warframe-rhino)", via: "step:05-rhino-build", fallback: "Excalibur" }
      - { stage: main, item: "[Wukong](db:items/warframe-wukong)", via: "step:wukong-parts", fallback: "Rhino, until the parts are built" }
      - { stage: endgame, item: "[Wukong](db:items/warframe-wukong), or [Wukong Prime](db:items/warframe-wukong-prime)", via: "You own him. The Prime comes by trade", fallback: "The ordinary one. It does everything the Prime does" }
  - slot: Primary
    tiers:
      - { stage: rhino, item: "[Boltor](db:items/primary-boltor), then the shotgun [Hek](db:items/primary-hek)", via: "Market blueprint at Mastery Rank 4", fallback: "Keep the Boltor" }
      - { stage: main, item: "[Torid](db:items/primary-torid)", via: "step:wukong-torid-build", fallback: "[Hek](db:items/primary-hek), up close" }
      - { stage: endgame, item: "[Torid](db:items/primary-torid) with its Incarnon Genesis", via: "step:55-circuit-steel-first", fallback: "[Nataruk](db:items/primary-nataruk), free from the story" }
  - slot: Secondary
    tiers:
      - { stage: rhino, item: "[Furis](db:items/secondary-furis)", via: "step:03-venus-junction", fallback: "Any pistol with Hornet Strike" }
      - { stage: main, item: "[Lex](db:items/secondary-lex), for single targets", via: "Ready-made in the Market, 50,000 Credits, Mastery Rank 3", fallback: "[Furis](db:items/secondary-furis)" }
      - { stage: endgame, item: "[Kuva Nukor](db:items/secondary-kuva-nukor), to spread statuses", via: "step:32-lich-kill", fallback: "[Laetum](db:items/secondary-laetum) from Mastery Rank 14, or the Lex" }
  - slot: Melee
    tiers:
      - { stage: rhino, item: "[Orthos](db:items/melee-orthos)", via: "Market blueprint at Mastery Rank 2", fallback: "Any sword with Pressure Point" }
      - { stage: main, item: "[Dual Ichor](db:items/melee-dual-ichor)", via: "Your clan's Bio Lab, at Mastery Rank 6", fallback: "[Orthos](db:items/melee-orthos)" }
      - { stage: endgame, item: "[Dual Ichor](db:items/melee-dual-ichor) with its Incarnon Genesis", via: "step:55-circuit-steel-second", fallback: "The plain Dual Ichor. The adapter returns every nine weeks" }
  - slot: Companion
    tiers:
      - { stage: rhino, item: "[Taxon](db:items/sentinel-taxon), with [Vacuum](db:mods/vacuum)", via: "step:03-venus-tasks", fallback: "Any companion" }
      - { stage: main, item: "[Taxon](db:items/sentinel-taxon). It collects ammunition for two", via: "You own it", fallback: "Any sentinel with Vacuum" }
      - { stage: endgame, item: "[Panzer Vulpaphyla](db:items/beast-panzer-vulpaphyla), with [Fetch](db:mods/fetch)", via: "Revived by :spoiler[Son] on Deimos", fallback: "Taxon" }
  - slot: Arcanes
    tiers:
      - { stage: rhino, item: "None. Normal missions don't need them", via: "Nothing to do", fallback: "Leave the slots empty" }
      - { stage: main, item: "Any you own. [Arcane Guardian](db:mods/arcane-guardian) is the useful one", via: "Eidolons on the Plains", fallback: "Leave the slots empty" }
      - { stage: endgame, item: "[Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize)", via: "[Two arcanes to rank 5](step:53-arcanes-rank-two)", fallback: "Arcane Guardian in place of Energize" }
  - slot: Focus school
    tiers:
      - { stage: rhino, item: "Zenurik", via: "Chosen after The Second Dream", fallback: "Any school" }
      - { stage: main, item: "Zenurik", via: "You have it", fallback: "Any school" }
      - { stage: endgame, item: "Zenurik, then Unairu's **Last Gasp** for every school", via: "The Focus schools goal", fallback: "Zenurik alone" }
  - slot: Archon Shards
    tiers:
      - { stage: rhino, item: "None yet", via: "They open later", fallback: "Nothing" }
      - { stage: main, item: "Azure first: +150 armour", via: "The weekly hunt in the Archon Shards goal", fallback: "Any shard you get" }
      - { stage: endgame, item: "3 Azure (armour) and 2 Crimson (Ability Strength). This guide's own pick", via: "[Five Tauforged shards](step:66-shards-first)", fallback: "The same five as normal shards" }
---

::::play{#wukong-play-rhino stage=rhino}
- **Skill bar:** 1 Rhino Charge, 2 **Iron Skin**, 3 **Roar**, 4 **Rhino Stomp**. You use 2 in every fight and 3 and 4 when it matters.
- **In a fight:** cast Iron Skin before the first shot. Shoot from cover, cast Roar for tough enemies, and Stomp when a crowd gets close. Everyone in range hangs in the air while you shoot them.
- **Positioning and defence:** Iron Skin soaks damage until it is used up. Watch its number beside the ability, and cast it again behind cover when it runs out.
- **Bosses:** Iron Skin first, then Roar just before their weak point opens, so that your best shots get the bonus.
- **Watch out for:** anything that switches abilities off removes Iron Skin at once. Step out of the bubble or field, and recast.
::::

::::play{#wukong-play-main stage=main}
- **Skill bar:** 1 **Celestial Twin** (25 energy, no time limit), 2 **Cloud Walker** (25 energy, 2 seconds), 3 Defy (50 energy), 4 Primal Fury. You live on 1 and 2. That's two ability buttons and your trigger.
- **In a fight:** summon the twin once when the mission starts. Shoot, and he fights hand to hand. Swing your melee weapon, and he shoots. Look at a tough enemy and **tap** 1: he attacks it for 3 times his damage, at no cost.
- **Keep him:** **holding** 1 sends him away, so tap it. He stays until he is killed. Then press it again.
- **Positioning and defence:** press Cloud Walker when you're hurt. Nothing can hit you in the cloud, all statuses go, and you heal 1% of your health for every metre you fly. It also brings the twin to your side and heals him.
- **Rescues:** three times a mission, a hit that should kill you leaves you with half your health, 2 seconds of safety and a random bonus.
- **Bosses:** mark the boss with a tap and keep shooting. Use Defy when a big hit is coming: it blocks everything for 2 seconds, then gives up to 1,500 armour for 25 seconds.
- **Watch out for:** anything that switches your abilities off kills the twin at once, and so does getting into an Archwing. Call him again afterwards. He shares your ammunition.
::::

::::play{#wukong-play-endgame stage=endgame}
- **Skill bar:** 1 **Celestial Twin**, 2 **Cloud Walker**, 3 **Defy**, 4 **Nourish** once you've swapped it in. Three abilities matter now, and one of them you press only now and then.
- **In a fight:** twin first, then Nourish. Charge Torid with five direct hits, change its form and hold the trigger. Tap 1 on every big enemy. Recast Nourish when its timer ends.
- **Positioning and defence:** never stand still. Cloud Walker before your health is half gone, not after. Save Defy for moments when you can't leave, such as a hack or a revive.
- **Bosses:** the twin deals half damage until you mark a target, so mark it every time it moves or comes back. Your own gun does most of the work.
- **Watch out for:** he has no way to hold a crowd in place and no sudden burst. Where you must guard something, bring Rhino or a friend.
- **The hardest weekly missions:** no published solo clear of the Elite versions was found, for this or any other build here. Play them in a **public squad**. Guides rate Wukong lower there than elsewhere.
::::

::::bracket{#wukong-rhino-1 stage=rhino levels="Mastery Rank 0 to 2" after=05-rhino}
- **Warframe:** Excalibur until Rhino is built, then Rhino.
- **Mods:** Vitality and Redirection first, then Steel Fiber, Intensify and Continuity. Raise Serration before anything else on your rifle.
- **Gear check:** Rhino equipped with a Reactor fitted, and Iron Skin lasting through one group of enemies.
::::

::::bracket{#wukong-rhino-2 stage=rhino levels="Mastery Rank 3 to 5" after=15-saturn}
- **Mods:** Intensify, Continuity, Vitality, Steel Fiber, Flow, Streamline and Redirection, with the aura **Steel Charge** if you have it. Leave empty slots until the mods turn up.
- **Weapons:** the **Boltor**, or the shotgun **Hek** from the Market at Mastery Rank 4. The polearm **Orthos** is a good melee weapon from rank 2.
- **Gear check:** your gun's Serration, Point Blank or Hornet Strike at rank 6 or higher, and one element that suits the planet.
::::

::::bracket{#wukong-rhino-3 stage=rhino levels="Mastery Rank 5 to 8" after=22-build-pick}
- **Mods:** the same list at rank 8 where they go that high.
- **Weapons:** keep what you have. Save Forma and Catalysts for this build's own weapons.
- **Gear check:** Rhino clears a level 30 Survival of ten minutes alone.
::::

::::bracket{#wukong-main-start stage=main levels="Wukong, first mods" after=24-eris}
- **Mods:** [Intensify](db:mods/intensify), [Vitality](db:mods/vitality), [Steel Fiber](db:mods/steel-fiber), [Continuity](db:mods/continuity), [Streamline](db:mods/streamline), [Flow](db:mods/flow) and [Redirection](db:mods/redirection), with [Stretch](db:mods/stretch) in the last slot. The last two are stand-ins for mods you get later.
- **Aura and Exilus:** [Corrosive Projection](db:mods/corrosive-projection), or [Steel Charge](db:mods/steel-charge) while you have only that. Any Exilus mod you own.
- **Gun:** [Hek](db:items/primary-hek) with [Point Blank](db:mods/point-blank), [Hell's Chamber](db:mods/hells-chamber) and every element mod you own.
- **Melee, for the twin:** [Orthos](db:items/melee-orthos) with [Pressure Point](db:mods/pressure-point), [Reach](db:mods/reach), [Fury](db:mods/fury) and [Shocking Touch](db:mods/shocking-touch).
- **Gear check:** Wukong is rank 30 with a Reactor, and the twin lives through ten minutes of a level 30 Survival.
::::

::::bracket{#wukong-main-finished stage=main levels="Wukong, finished for the star chart" after=38-new-war-3}
- **Mods:** [Umbral Intensify](db:mods/umbral-intensify), [Umbral Vitality](db:mods/umbral-vitality), [Umbral Fiber](db:mods/umbral-fiber), [Continuity](db:mods/continuity), [Streamline](db:mods/streamline), [Flow](db:mods/flow), [Redirection](db:mods/redirection) and [Augur Secrets](db:mods/augur-secrets). Missing Augur Secrets? Use [Intensify](db:mods/intensify).
- **Gun:** [Torid](db:items/primary-torid) with [Serration](db:mods/serration), [Split Chamber](db:mods/split-chamber), [Point Strike](db:mods/point-strike), [Vital Sense](db:mods/vital-sense), [Hellfire](db:mods/hellfire), [Cryo Rounds](db:mods/cryo-rounds), [Stormbringer](db:mods/stormbringer) and [Shred](db:mods/shred). Put Hellfire and Cryo Rounds **before** Stormbringer. These are stand-ins for the final list.
- **Melee:** [Dual Ichor](db:items/melee-dual-ichor) with [Pressure Point](db:mods/pressure-point), [Fury](db:mods/fury), [Organ Shatter](db:mods/organ-shatter), [True Steel](db:mods/true-steel), [Fever Strike](db:mods/fever-strike) and [Shocking Touch](db:mods/shocking-touch). Keep two slots for [Weeping Wounds](db:mods/weeping-wounds) and [Condition Overload](db:mods/condition-overload).
- **Gear check:** the three Umbral mods are fitted together, and you can finish a level 60 mission without using all three rescues.
::::

::::bracket{#wukong-endgame-first stage=endgame levels="Steel Path opens" after=55-circuit-steel}
- **Mods:** [Umbral Intensify](db:mods/umbral-intensify), [Umbral Vitality](db:mods/umbral-vitality), [Umbral Fiber](db:mods/umbral-fiber), [Primed Continuity](db:mods/primed-continuity), [Streamline](db:mods/streamline), [Primed Flow](db:mods/primed-flow), [Adaptation](db:mods/adaptation) and [Augur Secrets](db:mods/augur-secrets). This is the full list. Use the plain versions of the two Primed mods until Baro sells them.
- **Aura and Exilus:** [Corrosive Projection](db:mods/corrosive-projection) and [Cunning Drift](db:mods/cunning-drift). Four Forma in all.
- **Swap:** Nourish over Primal Fury.
- **Gun:** Torid's final list, as far as you own it: [Galvanized Chamber](db:mods/galvanized-chamber), [Critical Delay](db:mods/critical-delay), [Vital Sense](db:mods/vital-sense), [Thermite Rounds](db:mods/thermite-rounds), [Primed Cryo Rounds](db:mods/primed-cryo-rounds), [High Voltage](db:mods/high-voltage), [Vile Acceleration](db:mods/vile-acceleration) and [Rifle Elementalist](db:mods/rifle-elementalist).
- **Arcanes:** whatever copies you have of [Molt Augmented](db:mods/molt-augmented) and [Arcane Guardian](db:mods/arcane-guardian).
- **Gear check:** Torid changes form in a fight without you thinking about it, and a Steel Path Capture on Earth costs you at most one rescue.
::::

::::bracket{#wukong-endgame-final stage=endgame levels="Steel Path and the weeklies" after=66-shards-others}
- **Mods:** the same eight, all at full rank.
- **Arcanes:** [Molt Augmented](db:mods/molt-augmented) and [Arcane Energize](db:mods/arcane-energize) on Wukong, [Primary Merciless](db:mods/primary-merciless) on Torid, [Melee Duplicate](db:mods/melee-duplicate) on Dual Ichor.
- **Torid:** five Forma. Evolutions: Final Fusillade, Swift Deliverance, Survivor's Edge. Exilus [Primed Firestorm](db:mods/primed-firestorm). Both heat and cold mods sit before High Voltage.
- **Dual Ichor:** [Primed Pressure Point](db:mods/primed-pressure-point), [Blood Rush](db:mods/blood-rush), [Organ Shatter](db:mods/organ-shatter), [Weeping Wounds](db:mods/weeping-wounds), [Condition Overload](db:mods/condition-overload), [Primed Fever Strike](db:mods/primed-fever-strike), [Voltaic Strike](db:mods/voltaic-strike) and [Berserker Fury](db:mods/berserker-fury), with the stance [Swirling Tiger](db:mods/swirling-tiger).
- **Shards:** 3 Azure for armour and 2 Crimson for Ability Strength. No source names shards for him, so this is our own pick.
- **Gear check:** you can stay ten minutes in a Steel Path Survival, the twin stays alive most of that time, and your ammunition lasts.
::::

::::loot{#wukong-loot-start from=00-setup to=09-deimos}
- **Look for:** Serration, Vitality, Redirection, Steel Fiber, Intensify, Continuity and any element mod for your gun.
- **Equip if found:** [Boltor](step:05-rhino-junction), a far better rifle than the Braton. It comes with a Catalyst.
- **Swap when:** a new gun has its damage mod ranked. An unranked gun with a better name is weaker.
::::

::::loot{#wukong-loot-rhino from=10-phobos to=21-quills}
- **Look for:** Flow, Streamline, Stretch, Split Chamber, Point Strike, Vital Sense, Fury and Reach. Keep every Forma blueprint, Reactor and Catalyst.
- **Equip if found:** nothing named. The mods above matter more than any weapon here.
- **Swap when:** your gun needs more than two magazines for a normal soldier. Change its element first, then the gun.
::::

::::loot{#wukong-loot-22-35 from=22-build-pick to=35-orbs}
- **Look for:** Point Blank and Hell's Chamber for the Hek, Organ Shatter and True Steel for melee, and ordinary element mods for Torid. Keep every Forma: Torid and Dual Ichor each need one to build.
- **Equip if found:** the three Umbral mods from [The Sacrifice](step:28-sacrifice-umbral). All three belong in this build.
- **Swap when:** Torid is rank 30 with Serration and Split Chamber. Until then the Hek hits harder.
::::

::::loot{#wukong-loot-36-47 from=36-new-war-1 to=47-prologue-tau}
- **Look for:** Azure shards, Augur Secrets from the highest Cetus bounty, and Corrosive Projection in the Nightwave shop.
- **Equip if found:** [Nataruk](step:38-new-war-3-rewards), a bow to use when Torid's ammunition runs low. [Laetum](step:40-zariman-incarnon) if you have Mastery Rank 14.
- **Swap when:** Dual Ichor is rank 30. Then the Orthos can go, because nothing else here needs it.
::::

::::loot{#wukong-loot-48-55 from=48-tau-1 to=55-circuit-steel}
- **Look for:** Adaptation from the Arbitration vendor, and Critical Delay and Vile Acceleration from the Orokin Vaults on Deimos.
- **Equip if found:** [Galvanized Chamber](step:52-galvanized-buy-four) on Torid. Its bonus after a kill works for you but not for the twin.
- **Swap when:** the Incarnon Genesis is on Torid. From then on it is your gun for everything.
::::

::::loot{#wukong-loot-56-62 from=56-steel-1 to=62-railjack-2}
- **Look for:** weapon arcanes from Acolytes, and the 60/60 element mods, such as High Voltage from the caches on Naeglar.
- **Equip if found:** [Primary Merciless](step:57-steel-2-teshin) on Torid.
- **Swap when:** a mod on the final list turns up. Change one at a time and keep the element order.
::::

::::loot{#wukong-loot-63-70 from=63-deep-archimedea to=70-mastery}
- **Look for:** Melee Duplicate for Dual Ichor, Arcane Energize copies and Azure shards.
- **Equip if found:** nothing new by name. What you have only needs its last ranks.
- **Swap when:** the weekly trial lists a weapon you own. Its bonus beats your usual choice.
::::

::::loot{#wukong-loot-71-83 from=71-market to=83-tribute}
- **Look for:** the parts of Wukong Prime by trade. He has slightly better numbers, not new abilities.
- **Equip if found:** nothing. The build is complete, and what's left is for Mastery.
- **Swap when:** you enjoy another Warframe more. Your Primed and Umbral mods fit every one of them.
::::

::::note{#wukong-note-jackal for=05-rhino-jackal}
Excalibur has no armour skill, so fight from the side of the room and use Radial Blind when small robots crowd you. Aim at one leg only.
::::

::::note{#wukong-note-rhino for=05-rhino-build}
Rhino carries this build until its own Warframe is ready. Give him the first Reactor, but no Forma.
::::

::::note{#wukong-note-queens for=20-war-within-queens}
Nothing from this build matters here. Keep your Forma and Reactors for later.
::::

::::note{#wukong-note-clan-copy for=08-clan-copy}
Copy **Wukong** first, all four blueprints. Every part needs 12 hours and he then takes three days, so start as soon as you have the Orokin Cell.
::::

::::note{#wukong-note-pledge for=10-phobos-pledge}
Either side is fine. This build uses no special mods from these factions.
::::

::::note{#wukong-note-mods for=22-build-pick-mods}
Flow and Streamline come first here. Add [Steel Fiber](db:mods/steel-fiber), which this list leaves out: Wukong lives on health and armour.
::::

::::note{#wukong-note-reactor for=22-build-pick-reactor}
This Reactor is for Wukong, and he's only days away. Keep two **Catalysts** for Torid and Dual Ichor.
::::

::::note{#wukong-note-forma for=22-build-pick-forma}
Use it on [Hek](db:items/primary-hek) or [Orthos](db:items/melee-orthos) for practice only if you have a spare. The next two belong to building [Torid](db:items/primary-torid) and [Dual Ichor](db:items/melee-dual-ichor), and then Wukong wants four.
::::

::::note{#wukong-note-swap for=23-helminth-swap}
Leave Wukong alone for now. His swap is **Nourish** over Primal Fury, and it needs another Warframe first. Practise with Rhino instead.
::::

::::note{#wukong-note-subsume for=23-helminth-subsume}
Nothing here needs Rhino's Roar. Still keep him: he guards places better than Wukong does.
::::

::::note{#wukong-note-arbitration for=24-eris-arbitration}
A good place for Wukong, because his three rescues should stop the deadly hit before it counts. Shoot the drones with your own gun. After the third rescue, leave at the next reward.
::::

::::note{#wukong-note-sorties for=26-sedna-sorties}
- **One weapon type only?** The rule doesn't bind the twin.
- **Spy:** Cloud Walker makes you unseen and passes laser beams without an alarm. He's the easy choice for it.
::::

::::note{#wukong-note-sedna-boss for=26-sedna-boss}
Use Torid or the Hek. The lights on the wall are yours to shoot.

:::plan
Call the twin and mark the boss each time she lands. During the shelling, Cloud Walker carries you back to the ledge unhurt.
:::
::::

::::note{#wukong-note-umbral for=28-sacrifice-umbral}
Raise all three evenly: this build wears **Umbral Intensify, Vitality and Fiber** together, and each makes the others stronger. He needs Forma to hold them.
::::

::::note{#wukong-note-ropalolyst for=29-chimera-ropalolyst}
The twin can't hurt its shields either. Bring Torid for the joints.

:::plan
Its scream switches your abilities off, which kills the twin. Call him again after each one. Use Cloud Walker to cross the open ground between towers.
:::
::::

::::note{#wukong-note-lich for=32-lich-create}
Wukong gives **Impact**, which does little for a Nukor. Put on another Warframe before the finisher. **Magnetic** or **Toxin** is best on a **Kuva Nukor**, but take any Nukor: its element can be changed later.
::::

::::note{#wukong-note-steel-open for=33-steel-open-start}
Don't judge the build by this first try. Torid's second form and Adaptation are what it is missing.
::::

::::note{#wukong-note-new-war for=36-new-war-1-gear}
Torid with [Hellfire](db:mods/hellfire) before [Stormbringer](db:mods/stormbringer) makes Radiation. Use that order for this quest and change it back afterwards.
::::

::::note{#wukong-note-archon for=39-veilbreaker-archon}
Torid suits this boss: steady damage instead of single huge hits. Put the shard you win on Wukong. **Azure** goes to armour, **Crimson** to Ability Strength.
::::

::::note{#wukong-note-netracell for=42-whispers-netracell}
Wukong makes no Overguard, so nothing blocks the harmful effect of your glyph. Cloud Walker cleans off statuses. Kill inside the circle yourself, and mark targets there for the twin.
::::

::::note{#wukong-note-tank for=45-hollvania-tank}
Aim at the green points yourself. Cloud Walker takes you out of gas, goo and shell rings.
::::

::::note{#wukong-note-deep-descend for=46-old-peace-descend}
A good mission for him. Heal with Cloud Walker as you leave each floor, and keep at least one rescue for the later ones.
::::

::::note{#wukong-note-vitus for=52-galvanized-buy-four}
Torid wants **Galvanized Chamber** and **Galvanized Aptitude**. Then save 20 Vitus Essence for **Adaptation**, and 75 more for the Nourish swap. The melee Galvanized mods can wait, as their kill bonuses do nothing for the twin.
::::

::::note{#wukong-note-arcanes for=53-arcanes-rank-two}
Take **Molt Augmented** first, then **Primary Merciless**. Arcane Energize is luck, so let it come.
::::

::::note{#wukong-note-focus for=54-focus-pick}
**Zenurik.** Cloud Walker is your healing, and it costs energy. Lenses go on Wukong and Torid. Kills by the twin count for Wukong, not for the gun.
::::

::::note{#wukong-note-circuit for=55-circuit-steel-choose}
Wait for **Torid** and **Dual Ichor**. That week gives this build both of its weapons, so have the plain ones built and ranked.
::::

::::note{#wukong-note-evolve for=55-circuit-steel-evolve}
- **Torid:** Final Fusillade, Swift Deliverance, Survivor's Edge. Five direct hits charge it, heads or not.
- **The twin** uses only a gun's ordinary fire, so don't count on him for the second form.
::::

::::note{#wukong-note-acolyte for=56-steel-1-acolytes}
An Acolyte can switch your abilities off, and that kills the twin.

:::plan
Mark it at once and shoot with Torid. If the twin dies, keep your distance until abilities work, then call him again.
:::
::::

::::note{#wukong-note-saturn for=58-steel-3-saturn}
For **Dione** use Cloud Walker through the lasers. On **Helene** and **Rhea** bring Rhino: Wukong has nothing that protects a place.
::::

::::note{#wukong-note-tank-steel for=61-steel-6-tank}
Use rockets for the first half, as the step says. Call the twin for the second half and mark the healing creatures.
::::

::::note{#wukong-note-deep-prepare for=63-deep-archimedea-prepare}
- **Easy to accept:** Dropped Guard, Shortened Reach and Anemic Shields.
- **Avoid if you can:** Ammo Deficit and Undersupplied, because two of you share one supply. Powerless keeps the twin away for 50 kills. Fractured Armour and Untreatable hurt too.
- Whether No Pets Allowed stops the twin isn't known.
::::

::::note{#wukong-note-deep-elite for=63-deep-archimedea-elite}
Go straight to a **public squad** if the solo try ends early. Wukong brings no protection or armour removal for others, so a finished Rhino is often more welcome.
::::

::::note{#wukong-note-temporal for=64-temporal-prepare}
**Dense Fog** is the worst one: you have no Overguard. Bring healing items and cross it in Cloud Walker. For **Myopic Munitions** draw Dual Ichor and let the twin shoot.
::::

::::note{#wukong-note-shards for=66-shards-first}
Three **Azure** for armour and two **Crimson** for Ability Strength. If energy runs short, trade one Crimson for Azure with +50 energy.
::::

::::note{#wukong-note-weapons for=66-shards-weapons}
**Torid** first, then **Dual Ichor**, then **Kuva Nukor**. The twin uses all three, so every Forma counts twice.
::::

::::note{#wukong-note-stealth for=68-feats-stealth}
Wukong can do this. Fly through unaware enemies in Cloud Walker: they're stunned but still unaware, so a finisher counts as a stealth kill. Leave the twin at home.
::::

::::note{#wukong-note-clan-list for=72-clan-items-warframes-1}
You have Wukong already. Keep him.
::::

::::note{#wukong-note-vendors for=76-vendor-items-relays}
Don't spend standing on special mods for Wukong. This build uses none of them.
::::

::::note{#wukong-note-prime for=80-primes-vaulted-warframes-3}
If you get **Wukong Prime**, your mods move over, but the Forma and Reactor don't. Keep playing the one you've finished.
::::

:::step{#wukong-parts kind=unlock priority=recommended est=10m after=22-build-pick-warframe grants="Wukong, the Warframe of this build" learn="hb:07-foundry#build-queue"}
### Copy and build Wukong
All of him comes from your clan's Dojo. No luck is involved.

1. Travel to the **Dojo** and open the **Tenno Lab**.
2. Replicate the main blueprint and the three parts: **Neuroptics**, **Chassis** and **Systems**.
3. Build the parts in your Foundry. That takes 12 hours.
4. Build Wukong: 25,000 Credits, 1 **Orokin Cell** and **3 days**.
5. He isn't researched there? Ask an officer, or a friend in a larger clan.

Done when: Wukong is building. If your clan doesn't have him, you've asked for the research or joined another clan, and you play Rhino until then.
:::

:::step{#wukong-torid-build kind=unlock priority=recommended est=10m after=23-helminth-voidrig grants="Torid and Dual Ichor, the two weapons of this build" learn="hb:07-foundry#build-queue"}
### Build Torid, then Dual Ichor
Both come from the **Bio Lab** in the Dojo.

1. Replicate **Torid** (Mastery Rank 4). Build it with 30,000 Credits, 2 **Mutagen Mass**, 4,500 Salvage, 600 Circuits and 1 **Forma**. It takes 24 hours.
2. Put a **Catalyst** in it and rank it to 30.
3. Replicate **Dual Ichor** (Mastery Rank 6). It needs 30,000 Credits, 4 Mutagen Mass, 15,000 Salvage, 1,200 Circuits and 1 Forma.
4. **Mutagen Mass** is made in your own Foundry from **Mutagen Samples**. Its blueprint is clan research as well.

Done when: Torid is building. Dual Ichor can follow whenever you have the materials, and the Hek and Orthos serve until then.
:::

:::step{#wukong-nourish kind=grind priority=recommended est=2h30m after=52-galvanized-buy-four grants="Nourish, which adds Viral damage to your weapons and gives more energy from orbs" ifSkipped="You keep Primal Fury and never press it. Your weapons kill a little slower" learn="hb:14-helminth-shards#swapping-an-ability"}
### Get Nourish from a spare Grendel
Nourish comes from the Warframe **Grendel**. You build him, rank him up and give him to the Helminth.

1. Buy Grendel's main blueprint in the **Market**.
2. At the **Arbitration Honors** vendor in the Arbiters of Hexis room, buy his three **Locators**, 25 Vitus Essence each.
3. Each one opens a mission on **Europa** and gives one part for certain. Read its rules before you start, and use a public squad if it goes badly.
4. Build Grendel and rank him to **30**.
5. Sit in the Helminth chair as Grendel, give him up and wait 23 hours. He can't be a Prime.
6. Then infuse **Nourish** on Wukong, in the place of **Primal Fury**.

Done when: one setup of Wukong has Nourish. If you'd rather keep your Vitus Essence, leave Primal Fury where it is and tick this off.
:::
