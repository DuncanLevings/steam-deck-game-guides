---
id: dark-swordsman
title: "Dark swordsman"
summary: "A sword coated in darkness up close and dark bolts at range. Good from the Lost Bastille on, but about a third of the bosses resist dark, so it carries a plain mace. Planned from the numbers, not yet played."
sources:
  - { title: "Shanky-Smurf: Battle Hex Drag Queen (April 2014, unmodded, before the later balance patches). Class and weapon ideas", url: "https://darksouls2.wiki.fextralife.com/Battle+Hex+Drag+Queen" }
  - { title: "Blaine Smith: Melee Hexing (March 2014, unmodded). Base of the final stats; the stages are ours and not play-tested", url: "https://www.gamersheroes.com/game-guides/dark-souls-2-melee-hexing-guide-join-dark-side/" }
online: "Level 59, with Dark Weapon on your sword"
stages:
  - { id: early, title: "Plain steel",  from: "level 11" }
  - { id: mid,   title: "Dark Weapon",  from: "level 56" }
  - { id: late,  title: "Dark steel",   from: "level 88" }
goals:
  - id: dark-swordsman-orb
    kind: item
    target: "[Dark Orb](db:spells/spell-dark-orb) set (12 Intelligence, 10 Faith)"
    by: "13-sinners-rise"
    unlocks: "20 dark bolts per rest"
    steps: [dark-swordsman-straid]
  - id: dark-swordsman-weapon
    kind: item
    target: "[Dark Weapon](db:spells/spell-dark-weapon) set (16 Intelligence, 14 Faith)"
    by: "17-skeleton-lords"
    unlocks: "Dark damage on every swing"
    steps: [dark-swordsman-felkin]
  - id: dark-swordsman-mace
    kind: item
    target: "A plain Mace at +6"
    by: "28-tseldora-1"
    unlocks: "Your answer to the bosses that resist dark"
    steps: [dark-swordsman-plain-mace]
  - id: dark-swordsman-staff
    kind: item
    target: "Sunset Staff (22 Intelligence, 18 Faith)"
    by: "32-gutter"
    unlocks: "The strongest staff for hexes"
    steps: [dark-swordsman-sunset]
  - id: dark-swordsman-gifts
    kind: other
    target: "Intelligence 30 and Faith 35, your own points"
    by: "47-borrowed-stats"
    unlocks: "Every stat gift without a stat reset"
    steps: [dark-swordsman-no-reset]
gear:
  - slot: Sword
    tiers:
      - { stage: early, item: "Bluemoon Sword (10 Strength, 9 Dexterity), +3 and then +6. It hits like a Longsword", via: "step:04-mansion-cellar", fallback: "Longsword from Lenigrast, 1,300 souls" }
      - { stage: mid, item: "The same sword with Dark Weapon, infused with dark after the Grave of Saints", via: "step:dark-swordsman-dark-sword", fallback: "The plain sword with Dark Weapon or Dark Pine Resin" }
      - { stage: late, item: "Dark Bluemoon Sword at +10", via: "step:65-smithing-limit", fallback: "The same sword at +9" }
  - slot: Backup weapon
    tiers:
      - { stage: early, item: "The burning Longsword (10 Strength, 9 Dexterity)", via: "step:03-forest-1-sword", fallback: "Your Bandit's Knife" }
      - { stage: mid, item: "A plain Mace at +6 (12 Strength, 5 Dexterity), with Gold Pine Resin against bosses weak to lightning", via: "step:15-copse-1-caves", fallback: "One from Lenigrast, 1,200" }
      - { stage: late, item: "The same Mace at +9 or +10, still plain", via: "Titanite Chunks from Tseldora on", fallback: "The Mace at +6" }
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff (10 Intelligence)", via: "step:03-forest-1-pate", fallback: "Carhillion, 1,000 souls" }
      - { stage: mid, item: "Sorcerer's Staff at +3", via: "step:dark-swordsman-straid", fallback: "The same staff without upgrades" }
      - { stage: late, item: "Sunset Staff, up to +5 with Twinkling Titanite", via: "step:dark-swordsman-sunset", fallback: "Witchtree Branch (16 Intelligence) from the [forgotten door](step:34-exiles-pit)" }
  - slot: Chime
    tiers:
      - { stage: early, item: "Cleric's Sacred Chime (10 Faith)", via: "step:02-majula-well", fallback: "None needed yet" }
      - { stage: late, item: "Caitha's Chime (18 Intelligence, 22 Faith)", via: "step:35-castle-1-shard", fallback: "Cleric's Sacred Chime" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Silver Eagle Kite Shield (11 Strength), when the staff is not in your hand", via: "Maughlin in Majula, 1,500", fallback: "The sword in both hands and a roll" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), [Ring of Blades](db:rings/ring-ring-of-blades), then [Southern Ritual Band](db:rings/ring-southern-ritual-band)", via: "step:05-forest-2-dragon-ring", fallback: "[Ring of Binding](db:rings/ring-ring-of-binding)" }
      - { stage: mid, item: "Southern Ritual Band, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), First Dragon Ring, [Life Ring+1](db:rings/ring-life-ring-plus-1)", via: "step:21-iron-keep-1-pursuer", fallback: "The plain versions" }
      - { stage: late, item: "[Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Third Dragon Ring](db:rings/ring-third-dragon-ring), Ring of Blades+1, [Chloranthy Ring](db:rings/ring-chloranthy-ring). After Eleum Loyce, [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) for bosses that don't resist dark", via: "step:45-memories-helm", fallback: "[Second Dragon Ring](db:rings/ring-second-dragon-ring)" }
---

::::play{#dark-swordsman-play}
- **The idea:** a normal sword fighter first, a caster second. Dark bolts open the fight, the sword ends it.
- **Start:** choose the class **Bandit** and the gift **Estus Flask Shard**. You begin with a Bandit's Knife and a Short Bow. The bow is your ranged attack until the Lost Bastille.
- **Two stats at once:** hexes use the **lower** of Intelligence and Faith. Raise them together. Extra points in only one of them add nothing to your dark damage.
- **Hotbar:** sword in the right hand, staff in the left. The Mace goes in the second right-hand place, a shield or chime in the second left-hand place.
- **In a fight:** bolts while it walks up, then the sword, one or two hits after each miss.
- **Staff or chime:** Dark Orb and Dark Weapon need the **staff**. The Resonant spells need the **chime**.
- **Positioning and defence:** you have 3 Adaptability for a long time, so you drink slowly. Step well away before you drink.
- **Honest warning:** about a third of the bosses resist dark, and only three are weak to it. This build is never the strongest, but never helpless either.
::::

::::play{#dark-swordsman-play-early stage=early}
- **Hotbar:** no spells until about level 40. Then [Dark Orb](db:spells/spell-dark-orb) with 10 Attunement: 20 casts.
- **In a fight:** pull with the bow, then one or two cuts after each enemy swing. Hold the sword in both hands (tap **Y**) when nobody shoots at you.
- **Bosses:** sword and patience, and help where a sign offers it. Against :spoiler[the Dragonrider and the Flexile Sentry] the **burning Longsword** does as much as your own sword at +3. :spoiler[The Pursuer] resists dark and is weak to lightning, but the route's first **Gold Pine Resin** lies in the Bastille, after him. Use the bare sword, and keep that resin for :spoiler[the Executioner's Chariot]. :spoiler[The Old Dragonslayer] resists dark, so use the bare sword.
- **Weak to dark:** :spoiler[the Belfry Gargoyles]. Throw every Dark Orb you have.
- **:spoiler[The Lost Sinner]:** takes normal dark damage. Fire does little, so leave the burning sword out.
- **Watch out for:** your damage is ordinary here. Shards go into one sword only.
::::

::::play{#dark-swordsman-play-mid stage=mid}
- **Hotbar:** [Dark Weapon](db:spells/spell-dark-weapon) (4 casts), [Dark Orb](db:spells/spell-dark-orb) (20). A third slot fits a second Dark Orb, since Felkin sells one too.
- **In a fight:** two bolts as they come, then the sword. Cast Dark Weapon before a group or a hard enemy, not for every hollow.
- **Bosses:** cast Dark Weapon outside the fog, walk in, and fight close. Bolts while the boss recovers far away. It works well on :spoiler[the Skeleton Lords, the Covetous Demon, the Smelter Demon and Najka].
- **Resists dark, use the sword without the buff:** :spoiler[the Executioner's Chariot]. Gold Pine Resin helps: he is weak to lightning.
- **Better with the Mace:** :spoiler[Mytha and the Old Iron King]. Put Gold Pine Resin on it for the second, if you still have one. In Tseldora also :spoiler[the Magus and his crowd] (with resin) and :spoiler[Freja] (without: she shrugs off lightning too).
- **Watch out for:** you can't coat the sword while you hold a shield. Swap to the staff first, in safety.
::::

::::play{#dark-swordsman-play-late stage=late}
- **Hotbar:** Dark Weapon, Dark Orb twice, and with 26 Faith [Great Resonant Soul](db:spells/spell-great-resonant-soul) (2 slots, 4 casts).
- **What the soul spells cost:** each cast takes souls from your purse. [Resonant Soul](db:spells/spell-resonant-soul) takes about **50** and Great Resonant Soul about **250**. A full rest of the big one is about 1,000 souls.
- **Never:** [Climax](db:spells/spell-climax). It spends every soul you carry, and it needs 47 Faith.
- **In a fight:** Dark Orb for single enemies, Great Resonant Soul for a big one, the dark sword for the rest.
- **Bosses:** choose the weapon from the lines below before you go in. With the sword, cast Dark Weapon outside the fog, throw your strongest spell at long range, then fight close. With the Mace, leave Dark Weapon off.
- **Weak to dark:** :spoiler[the Demon of Song and the blue Smelter Demon]. Dark sword, Dark Weapon, every bolt.
- **Resist dark, still the sword:** :spoiler[the Rotten and Aldia]. Cuts hurt both, and blunt hits don't.
- **Plain Mace:** :spoiler[the Mirror Knight, Velstadt, Vendrick, the Darklurker and Elana]. The :spoiler[Darklurker] shrugs off most dark damage: no bolts at all there. No resin on the first two, because they resist lightning.
- **Plain Mace with Gold Pine Resin:** :spoiler[Nashandra]. She is weak to blunt hits and to lightning.
- **Either weapon:** :spoiler[the throne guards, the Giant Lord, the Fume Knight, Sir Alonne, Sinh and the dragons] take ordinary damage from dark, or a little less. :spoiler[The Burnt Ivory King and Varg] resist every element, so the Mace is slightly ahead.
- **Later playthroughs:** the same bosses resist dark again. Keep both weapons at the same level.
- **Watch out for:** keep about 2,000 loose souls for the soul spells, and spend the rest before a boss.
::::

::::bracket{#dark-swordsman-b-11-26 stage=early levels="11–26" after=06-heide}
- **Attributes:** Strength **10** for the sword, one level. Then Intelligence **8** before the Wharf: everybody needs it there, and it opens Felkin's shop later. Your Faith is 8 already. The rest into Vigor, up to **16**.
- **Spells:** none yet.
- **Gear check:** Bluemoon Sword at +3, [First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), arrows for the Short Bow.
::::

::::bracket{#dark-swordsman-b-27-40 stage=early levels="27–40" after=09-pursuer}
- **Attributes:** Attunement **10** for your first slot, Intelligence **12**, Faith **10**.
- **Spells:** [Dark Orb](db:spells/spell-dark-orb), 20 casts, from the Bastille on.
- **Gear check:** sword at +4 or +5 with the Large Titanite Shards from the Forest, a Sorcerer's Staff in the bag, [Ring of Blades](db:rings/ring-ring-of-blades).
::::

::::bracket{#dark-swordsman-b-41-55 stage=early levels="41–55" after=13-sinners-rise}
- **Attributes:** Vigor **20**, Endurance **12**, Strength **12** for the Mace, Intelligence **16**.
- **Gear check:** sword at **+6**, [Southern Ritual Band](db:rings/ring-southern-ritual-band).
::::

::::bracket{#dark-swordsman-b-56-70 stage=mid levels="56–70" after=19-earthen-peak-1}
- **Attributes:** Faith **14** first, at level 59. Then Attunement **13**, Endurance **15**, Vigor **25**.
- **Spells:** [Dark Weapon](db:spells/spell-dark-weapon), and Dark Orb twice.
- **Gear check:** staff at +3, a plain Mace from the Copse at +3.
::::

::::bracket{#dark-swordsman-b-71-87 stage=mid levels="71–87" after=29-tseldora-2}
- **Attributes:** Intelligence and Faith to **20** each, at level 80. Then both to **22**, and Strength **15**.
- **Gear check:** the Mace at +6, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1). The dark infusion waits in the Grave of Saints.
::::

::::bracket{#dark-swordsman-b-88-107 stage=late levels="88–107" after=39-crypt-2}
- **Attributes:** Attunement **16** for a third slot, Strength **16**, Dexterity **16**, Vigor **30**. Then Intelligence and Faith to **26** each, side by side, and Endurance **16**.
- **Gear check:** dark sword at +8 or +9, Sunset Staff at +3, Caitha's Chime, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
::::

::::bracket{#dark-swordsman-b-108-121 stage=late levels="108–121" after=49-shulva-sanctum}
- **Attributes:** Intelligence **30**, then Faith **35**, at level 120. Endurance **17**.
- **Spells:** [Great Resonant Soul](db:spells/spell-great-resonant-soul) after the dark chasms.
- **Gear check:** [Third Dragon Ring](db:rings/ring-third-dragon-ring), the plain Mace at +6 or better.
::::

::::bracket{#dark-swordsman-b-122-145 stage=late levels="122–145" after=59-eleum-souls}
- **Attributes:** Vigor **42**, Attunement **20** for a fourth slot, Endurance **22**, Adaptability **6**.
- **Gear check:** Sunset Staff at +5, both weapons at +9.
::::

::::bracket{#dark-swordsman-b-146-157 stage=late levels="146–157" after=66-throne}
- **Attributes:** Vigor **50**, Adaptability **10**.
- **Gear check:** one weapon at +10, the other at +9. The dark sword first.
::::

::::bracket{#dark-swordsman-b-158-172 stage=late levels="158–172" after=74-r2-woods}
- **Attributes:** Attunement **30** for a fifth and sixth slot, Vitality **16**.
- **Gear check:** the plain Mace at +10 too. A third Dark Orb or a second Dark Weapon in the new slots.
::::

::::bracket{#dark-swordsman-b-173-188 stage=late levels="173–188" after=80-r2-giant-lord}
- **Attributes:** Adaptability **20** for quicker drinking, Endurance **24**, Vitality **20**.
- **Gear check:** [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2), [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2).
::::

::::bracket{#dark-swordsman-b-189-205 stage=late levels="189–205" after=83-r2-throne}
- **Attributes:** Strength **20**, Dexterity **20**, Adaptability **24**, Vitality **25**. After that, nothing is missing.
- **Gear check:** the same gear, in heavier armour.
::::

::::loot{#dark-swordsman-loot-1 from=00-setup to=06-heide}
- **Look for:** Titanite Shards for the sword, and arrows for the bow.
- **Equip if found:** the [burning Longsword](step:03-forest-1-sword), good until your own sword is at +3. That step is optional for others; do it. Then the [Bluemoon Sword](step:04-mansion-cellar), [First Dragon Ring](step:05-forest-2-dragon-ring) and [Life Ring](step:06-heide-life-ring).
- **Swap when:** you have 10 Strength. A sword replaces the Bandit's Knife for good.
- **Keep:** the **Sorcerer's Staff** from the Forest and the Cleric's Sacred Chime from Majula's [well](step:02-majula-well).
::::

::::loot{#dark-swordsman-loot-2 from=07-wharf to=09-pursuer}
- **Look for:** **3 Dark Pine Resin** in the shallow water of the Wharf.
- **Equip if found:** [Ring of Blades](step:09-pursuer-boss) and the Drangleic armour, as far as your load stays under 70%.
- **Swap when:** a heavier piece would take you over 70%. Then leave it.
::::

::::loot{#dark-swordsman-loot-3 from=10-bastille-1 to=14-cathedral}
- **Look for:** the Gold Pine Resin near McDuff, Large Titanite Shards, and every Twinkling Titanite for the Sunset Staff.
- **Equip if found:** [Southern Ritual Band](step:12-belfry-luna-band).
- **Swap when:** you have Dark Orb. The staff takes the shield's place in the left hand against anything slow.
::::

::::loot{#dark-swordsman-loot-4 from=15-copse-1 to=23-town-2}
- **Look for:** the free **Mace** in the [necromancers' caves](step:15-copse-1-caves), and the levels for Dark Weapon.
- **Equip if found:** [Mace](step:15-copse-1-caves), [Ring of Blades+1](step:21-iron-keep-1-pursuer), [Life Ring+1](step:21-iron-keep-1-life-ring).
- **Swap when:** Dark Weapon is set. Keep the resins for fights that last longer than its casts.
::::

::::loot{#dark-swordsman-loot-5 from=24-shaded-woods to=29-tseldora-2}
- **Look for:** Large Titanite Shards for the Mace, then **Titanite Chunks**. Vengarl sells Gold Pine Resin for 1,500 each.
- **Equip if found:** [Chloranthy Ring](step:25-shaded-ruins-rings), [Southern Ritual Band+1](step:28-tseldora-1-ritual).
- **Swap when:** the boss card says **Dark** under what it resists. Look at the Mace first.
::::

::::loot{#dark-swordsman-loot-6 from=30-grave-of-saints to=39-crypt-2}
- **Look for:** the **Darknight Stone** from the crystal lizard on the [wooden bridge](step:30-grave-of-saints-coffins) in the Grave of Saints.
- **Equip if found:** Sunset Staff, Caitha's Chime, [Whisper of Despair](step:30-grave-of-saints-bridge) (24 Intelligence, 18 Faith), which makes an enemy take more damage.
- **Swap when:** you have 22 Faith for the chime. The [Abyss Seal](db:rings/ring-abyss-seal) makes hexes stronger, but each cast costs health. Leave it off.
::::

::::loot{#dark-swordsman-loot-7 from=40-captive to=54-brume-2}
- **Look for:** Twinkling Titanite for the Sunset Staff, and Slabs. The first goes into the dark sword, the second into the Mace.
- **Equip if found:** [Third Dragon Ring](step:45-memories-helm), [Great Resonant Soul](step:46-dark-chasm-rank).
- **Swap when:** Great Resonant Soul is yours. It replaces one Dark Orb and needs a second slot.
- **Leave:** [Recollection](db:spells/spell-recollection). It asks for 35 Intelligence, more than this plan has. Own it for the checklist.
::::

::::loot{#dark-swordsman-loot-8 from=55-iron-passage to=67-before-ng}
- **Look for:** nothing new for your hands. Bring both weapons as high as the stones allow.
- **Equip if found:** [Dark Clutch Ring](step:58-eleum-2-darkclutch). You take more physical damage with it.
- **Swap when:** the last bosses come. :spoiler[Vendrick and Nashandra] resist dark: Mace out, Clutch ring off. For :spoiler[Aldia] keep the sword.
::::

::::loot{#dark-swordsman-loot-9 from=68-r2-start to=84-champion-seal}
- **Look for:** the +2 rings.
- **Equip if found:** [Southern Ritual Band+2](step:74-r2-woods-najka) (:spoiler[Najka]), [Ring of Blades+2](step:77-r2-castle-pursuers) (:spoiler[two Pursuers]).
- **Swap when:** a +2 ring drops. It replaces the older version.
::::

::::loot{#dark-swordsman-loot-10 from=85-r3-road to=87-r3-king}
- **Look for:** nothing new. Spend souls on levels.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you meet :spoiler[the Mirror Knight, Velstadt and Vendrick] again. All three are fights for the plain Mace.
::::

::::note{#dark-swordsman-note-class for=01-betwixt-character}
Choose the class **Bandit** and the gift **Estus Flask Shard**.
::::

::::note{#dark-swordsman-note-sword for=04-mansion-upgrade}
Your shards go into the **Bluemoon Sword**. It needs 10 Strength, one level more than you start with. Bring it to **+3** as soon as you can.
::::

::::note{#dark-swordsman-note-last-giant for=05-forest-2-boss}
The **Bluemoon Sword** in both hands. You have no spells yet, and don't miss any here.
::::

::::note{#dark-swordsman-note-dragonrider for=06-heide-boss}
Fire works. The [burning Longsword](step:03-forest-1-sword) does about as much as your own sword at +3, so take it if yours isn't there yet.
::::

::::note{#dark-swordsman-note-intelligence for=06-heide-majula}
This **8 Intelligence** counts twice for you. With the 8 Faith you started with, it also opens a hex seller's shop later.
::::

::::note{#dark-swordsman-note-sentry for=07-wharf-boss}
Fire works best, but the burning Longsword does no more than your own sword at +3. Use whichever is ready.
::::

::::note{#dark-swordsman-note-shards for=08-town-1-upgrade}
**Large Titanite Shards** go into the **Bluemoon Sword**, up to **+6**. Nothing else gets one before Huntsman's Copse.
::::

::::note{#dark-swordsman-note-pursuer for=09-pursuer-boss}
He resists dark, so leave the Dark Pine Resin in the bag. Use the plain sword. Souls to spare? A plain **Mace** from Lenigrast, 1,200, hits a little harder here in both hands.
::::

::::note{#dark-swordsman-note-resin for=10-bastille-1-barrel}
Keep the **Gold Pine Resin**. The chariot fight past Huntsman's Copse is the place for it.
::::

::::note{#dark-swordsman-note-plus-6 for=10-bastille-1-mcduff}
Bring the sword to **+6**. Put every **Twinkling Titanite** aside from now on: you get a staff later that takes nothing else.
::::

::::note{#dark-swordsman-note-sentinels for=11-bastille-2-sentinels}
The sword at **+6**. McDuff's hammer asks for 10 Dexterity, and you have 9.
::::

::::note{#dark-swordsman-note-gargoyles for=12-belfry-luna-gargoyles}
Dark does extra damage here. Bring all your [Dark Orbs](db:spells/spell-dark-orb).

:::plan
Throw at the first one while it wakes, then finish it with the sword. Later, throw at a flank whenever one breathes fire.
:::
::::

::::note{#dark-swordsman-note-sinner for=13-sinners-rise-boss}
Dark works normally here. Use your sword and Dark Orb, and leave the burning Longsword behind.

:::plan
Throw bolts while the boss is busy with Lucatiel. Put the staff away when it turns to you.
:::
::::

::::note{#dark-swordsman-note-dragonslayer for=14-cathedral-dragonslayer}
He resists dark. Plain sword, no Dark Pine Resin, and don't count on your bolts.
::::

::::note{#dark-swordsman-note-dark-weapon-levels for=14-cathedral-majula}
Aim for **16 Intelligence** and **14 Faith**, about level **59**. Then you can cast [Dark Weapon](db:spells/spell-dark-weapon), which you buy in the next area. Keep **2,700** souls for it.
::::

::::note{#dark-swordsman-note-chunk-1 for=15-copse-1-shard}
The **Titanite Chunk** is for your sword. The large shard is for the plain **Mace**.
::::

::::note{#dark-swordsman-note-chariot for=16-purgatory-chariot}
It resists dark. Use the plain sword with the **Gold Pine Resin** from the Bastille: lightning hurts it most.
::::

::::note{#dark-swordsman-note-lords for=17-skeleton-lords-boss}
[Dark Weapon](db:spells/spell-dark-weapon) on the sword is good here. The plain **Mace** at +3 is as good against skeletons.

:::plan
Cast it outside the fog. Kill a lord, then use the rest of the spell on the crowd he leaves.
:::
::::

::::note{#dark-swordsman-note-covetous for=19-earthen-peak-1-covetous}
Sword with Dark Weapon. Leave the **Mace** in the bag: blunt hits do almost a third less.
::::

::::note{#dark-swordsman-note-mytha for=20-earthen-peak-2-mytha}
The plain **Mace** at +3 does more than your bare sword here. With Dark Weapon on it, the sword is fine too.
::::

::::note{#dark-swordsman-note-sword-plus-8 for=20-earthen-peak-2-upgrade}
Your three **Titanite Chunks** bring the sword to **+8**. It keeps its level when you infuse it with dark later.
::::

::::note{#dark-swordsman-note-smelter for=21-iron-keep-1-smelter}
Sword with Dark Weapon. The burning Longsword is useless here.
::::

::::note{#dark-swordsman-note-arena for=21-iron-keep-1-pursuer}
He resists dark. Plain **Mace**, no Dark Weapon.
::::

::::note{#dark-swordsman-note-chunks-3 for=21-iron-keep-1-gold-ring}
Both **Titanite Chunks** are for the sword. With one more from the next region they make **+9**.
::::

::::note{#dark-swordsman-note-iron-king for=22-iron-keep-2-king}
The plain **Mace**. Still have the **Gold Pine Resin**? Put it on: lightning is the best damage here.

:::plan
Throw your Dark Orbs first, while he pulls himself up after a big attack.
:::
::::

::::note{#dark-swordsman-note-vengarl for=24-shaded-woods-vengarl}
Buy one **Gold Pine Resin** for 1,500, for a boss a few parts from now. You find four more soon after that.
::::

::::note{#dark-swordsman-note-boltstone for=25-shaded-ruins-house}
The **Titanite Chunk** is for the sword. **Never** use the **Boltstone** on the sword or the Mace. It's for a weapon you don't need.
::::

::::note{#dark-swordsman-note-najka for=25-shaded-ruins-najka}
Sword with Dark Weapon. Dark does far better than magic here.
::::

::::note{#dark-swordsman-note-rat-authority for=27-pharros-boss}
Dark works normally here. Cast Dark Weapon outside the fog.
::::

::::note{#dark-swordsman-note-congregation for=28-tseldora-1-congregation}
The magus resists dark. Use the plain **Mace** with **Gold Pine Resin**.
::::

::::note{#dark-swordsman-note-four-resins for=28-tseldora-1-hall}
Behind the bench are **four Gold Pine Resins**. Keep at least one for the last fights of this playthrough, the rest for the next one.
::::

::::note{#dark-swordsman-note-mace-chunks for=29-tseldora-2-crystals}
The sword takes six **Titanite Chunks** up to **+9**. Every one after that goes into the plain **Mace**.
::::

::::note{#dark-swordsman-note-freja for=29-tseldora-2-freja}
She resists dark **and** lightning. Plain **Mace**, no resin, no bolts.
::::

::::note{#dark-swordsman-note-darknight for=30-grave-of-saints-coffins}
The lizard drops the **Darknight Stone** for your sword. You infuse it at McDuff's at the end of this part.
::::

::::note{#dark-swordsman-note-rotten for=33-black-gulch-rotten}
He resists dark, but blunt hits do little too. Use the dark sword, and save your bolts.
::::

::::note{#dark-swordsman-note-riders for=35-castle-1-riders}
Dark works on both. The sword or the Mace will do.

:::plan
Dark Orb is your ranged attack. Throw it at the archer on the ledge from far back, and keep moving between casts.
:::
::::

::::note{#dark-swordsman-note-slab for=35-castle-1-golem}
The first **Titanite Slab** goes into the dark sword, the second into the **Mace**.
::::

::::note{#dark-swordsman-note-chime for=35-castle-1-shard}
**Caitha's Chime** needs 18 Intelligence and 22 Faith. It replaces the Cleric's Sacred Chime.
::::

::::note{#dark-swordsman-note-mirror for=36-castle-2-mirror}
The plain **Mace**, best at +7 or more. No resin: lightning does next to nothing. No bolts either, because the shield throws them back.
::::

::::note{#dark-swordsman-note-demon for=37-amana-song}
One of your best fights: weak to dark. Dark sword, Dark Weapon and every bolt you have.

:::plan
Stay just out of reach and throw Dark Orbs whenever the face is open.
:::
::::

::::note{#dark-swordsman-note-velstadt for=39-crypt-2-velstadt}
The plain **Mace**. He resists dark and lightning, so no Dark Weapon, no bolts, no resin.
::::

::::note{#dark-swordsman-note-dragon for=42-aldias-keep-2-boss}
The dark sword works normally here. Cast Dark Weapon outside the fog.
::::

::::note{#dark-swordsman-note-throne-guards for=44-throne-guards-boss}
Dark works on both guards. Dark sword with Dark Weapon, no resin: one of them shrugs off lightning.
::::

::::note{#dark-swordsman-note-giant-lord for=45-memories-boss}
Dark is the best element here, so the dark sword is fine. The plain **Mace** does the same.
::::

::::note{#dark-swordsman-note-darklurker for=46-dark-chasm-boss}
Your worst match: it shrugs off most dark. Plain **Mace**, no Dark Weapon, no bolts.
::::

::::note{#dark-swordsman-note-borrow-check for=47-borrowed-stats-check}
At about level **120** your own points can be 30 and 35, and you need no **Soul Vessel**. The step after this one tells you how.
::::

::::note{#dark-swordsman-note-borrow for=47-borrowed-stats-first}
Do you have **30 Intelligence** and **35 Faith** of your own? Then tick this step and keep both Vessels.
::::

::::note{#dark-swordsman-note-felkin for=47-borrowed-stats-felkin}
You own **Dark Weapon** and the **Sunset Staff** if you followed your earlier steps. Buy only what's missing.
::::

::::note{#dark-swordsman-note-change-back for=47-borrowed-stats-second}
You never changed? Tick this. Otherwise, at level **118**: Vigor **30**, Endurance **16**, Vitality **11**, Attunement **16**, Strength **16**, Dexterity **16**, Adaptability **3**, Intelligence **30**, Faith **33**.
::::

::::note{#dark-swordsman-note-elana for=50-shulva-2-elana}
She resists dark: no bolts. The plain **Mace** is best from **+8** on. Below that, the dark sword does as much.
::::

::::note{#dark-swordsman-note-sinh for=50-shulva-2-sinh}
Bring both weapons, as the step says: the dark sword first, the **Mace** when it's nearly worn out. Dark works normally.
::::

::::note{#dark-swordsman-note-explorers for=51-shulva-3-boss}
Dark works on the two lighter ones. Change to the plain **Mace** for the heavy one, who resists every element.

:::plan
Open with Dark Orbs at the archer. She has the least health.
:::
::::

::::note{#dark-swordsman-note-fume for=54-brume-2-fume}
Dark sword and plain **Mace** do the same here. Use the one with the higher level.
::::

::::note{#dark-swordsman-note-blue-demon for=55-iron-passage-demon}
Weak to dark. Dark sword, Dark Weapon and every bolt. Leave the Mace out.
::::

::::note{#dark-swordsman-note-alonne for=56-old-memory-alonne}
Dark works normally. Dark sword, with Dark Weapon cast just before the fog.
::::

::::note{#dark-swordsman-note-aava for=57-eleum-1-aava}
The dark sword. Blunt hits do a little less here.
::::

::::note{#dark-swordsman-note-ivory-king for=60-eleum-3-king}
He resists every element, so the plain **Mace** is slightly ahead. Your bolts are better spent on the knights before him.
::::

::::note{#dark-swordsman-note-two-beasts for=61-frigid-boss}
The dark sword with Dark Weapon. Blunt hits do a little less.
::::

::::note{#dark-swordsman-note-ancient-dragon for=63-dragon-and-king-dragon}
Dark works normally. The dark sword is slightly ahead of the Mace.

:::plan
Your strongest bolts count here: throw them at the head from one side after each breath.
:::
::::

::::note{#dark-swordsman-note-vendrick for=63-dragon-and-king-vendrick}
He resists dark. The plain **Mace** at +9 or +10, without Dark Weapon or bolts. Take the [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) off.
::::

::::note{#dark-swordsman-note-two-weapons for=66-throne-ready}
You need both weapons, with no rest between: the **Mace** in the first right-hand place, the dark sword in the second. One **Gold Pine Resin** on the item bar.
::::

::::note{#dark-swordsman-note-nashandra for=66-throne-nashandra}
Plain **Mace** with **Gold Pine Resin**. She is weak to both and resists dark, so no bolts and no Dark Clutch Ring.
::::

::::note{#dark-swordsman-note-aldia for=66-throne-aldia}
Change to the **dark sword** now. Cuts hurt, blunt hits hardly do. Dark is weak here, so don't rely on bolts.
::::

::::note{#dark-swordsman-note-fume-again for=67-before-ng-fume}
As before: whichever weapon has the higher level.
::::

::::note{#dark-swordsman-note-r2-pursuer for=68-r2-start-pursuer}
Plain **Mace**, with **Gold Pine Resin** if you have some left. No dark.
::::

::::note{#dark-swordsman-note-r2-gargoyles for=69-r2-wharf-gargoyles}
Weak to dark: throw everything you have.
::::

::::note{#dark-swordsman-note-r2-chariot for=71-r2-copse-chariot}
It resists dark. The sword still does a little more than the Mace, but save your bolts.
::::

::::note{#dark-swordsman-note-r2-covetous for=72-r2-peak-covetous}
The dark sword. Leave the Mace in the bag.
::::

::::note{#dark-swordsman-note-r2-mytha for=72-r2-peak-mytha}
The plain **Mace**, no resin.
::::

::::note{#dark-swordsman-note-r2-iron-king for=73-r2-keep-king}
The plain **Mace**, with **Gold Pine Resin** if you have some left.
::::

::::note{#dark-swordsman-note-r2-congregation for=74-r2-woods-congregation}
The magus resists dark. Plain **Mace**.
::::

::::note{#dark-swordsman-note-r2-freja for=74-r2-woods-freja}
Plain **Mace**. No resin, no bolts.
::::

::::note{#dark-swordsman-note-r2-rotten for=76-r2-gutter-rotten}
The dark sword, and save your bolts.
::::

::::note{#dark-swordsman-note-r2-arena for=77-r2-castle-pursuers}
Plain **Mace**, no Dark Weapon.
::::

::::note{#dark-swordsman-note-r2-riders for=77-r2-castle-riders}
:::plan
Throw Dark Orbs at the archer on the ledge between two swings of the walker.
:::
::::

::::note{#dark-swordsman-note-r2-mirror for=77-r2-castle-mirror}
Plain **Mace**. No resin, no bolts.
::::

::::note{#dark-swordsman-note-r2-demon for=78-r2-crypt-demon}
Weak to dark. Dark sword, Dark Weapon and every bolt.
::::

::::note{#dark-swordsman-note-r2-velstadt for=78-r2-crypt-velstadt}
Plain **Mace**. No resin, no Dark Weapon, no bolts.
::::

::::note{#dark-swordsman-note-r2-vendrick for=78-r2-crypt-vendrick}
Plain **Mace**, and the Dark Clutch Ring off.
::::

::::note{#dark-swordsman-note-r2-nashandra for=83-r2-throne-nashandra}
Plain **Mace** with **Gold Pine Resin**. Have the dark sword in the second place: the next fight follows at once.
::::

::::note{#dark-swordsman-note-r2-aldia for=83-r2-throne-aldia}
The dark sword. Leave the Mace alone.
::::

::::note{#dark-swordsman-note-r3-mirror for=86-r3-king-road-mirror}
Plain **Mace**. No resin, no bolts.
::::

::::note{#dark-swordsman-note-r3-demon for=86-r3-king-road-demon}
Dark sword, Dark Weapon and every bolt.
::::

::::note{#dark-swordsman-note-r3-velstadt for=87-r3-king-velstadt}
Plain **Mace**. No resin, no Dark Weapon, no bolts.
::::

::::note{#dark-swordsman-note-r3-vendrick for=87-r3-king-vendrick}
Plain **Mace**, no bolts.
::::

:::step{#dark-swordsman-straid kind=prep priority=recommended est=4m after=11-bastille-2-shop before=12-belfry-luna grants="Your first dark attack, long before the other hex sellers" ifSkipped="You fight with bow and sword until you can use Felkin's shop in Huntsman's Copse"}
### Buy Dark Orb from Straid
Straid trades with anyone, so he is your first hex seller.

1. Buy [Dark Orb](db:spells/spell-dark-orb) from **Straid** for **600 souls**.
2. It needs **12** Intelligence, **10** Faith and **10** Attunement for a slot.
3. You also need a staff: the **Sorcerer's Staff** from the false wall in the Forest. Missed it? **Carhillion** in Majula sells one for **1,000**.
4. Set the spell at a bonfire and put the staff in your left hand.

This spell counts for the checklist later. Don't buy it twice for that.

Done when: Dark Orb is set, or you know which stat is missing.
:::

:::step{#dark-swordsman-felkin kind=prep priority=recommended est=5m after=15-copse-1-felkin before=15-copse-1-ruin grants="Dark Weapon, the heart of this build" ifSkipped="You use Dark Pine Resin until you come back"}
### Buy Dark Weapon from Felkin
With 8 Intelligence and 8 Faith, Felkin trades with you now. Others wait a long time for that.

1. Buy [Dark Weapon](db:spells/spell-dark-weapon) for **2,700 souls**. A later step lists it again; you'll own it then.
2. Buy a second [Dark Orb](db:spells/spell-dark-orb) for **600** if you want 40 bolts later.
3. You need **16** Intelligence and **14** Faith to cast Dark Weapon: level **59** in this plan.
4. He also sells **Dark Pine Resin** for 1,500 each.
5. Leave his [Resonant Soul](db:spells/spell-resonant-soul) and [Great Resonant Soul](db:spells/spell-great-resonant-soul). You get both free from a covenant later.

Done when: you own **Dark Weapon**.
:::

:::step{#dark-swordsman-plain-mace kind=prep priority=recommended est=7m after=26-rosabeth-herald before=27-pharros grants="Blunt damage for the bosses that resist dark" ifSkipped="You meet several late bosses with a weapon that does half damage"}
### Raise a plain Mace to +6
The next big fights resist dark, and blunt hits work on most of them.

1. Take the **Mace** from the necromancers' caves. No Mace? Lenigrast sells one for **1,200**.
2. Upgrade it to **+3** with six Titanite Shards, 800 each at **Lenigrast**.
3. Take it to **+6** with six Large Titanite Shards. You've found enough since the Copse. **McDuff** sells more for 4,000 each.
4. **Leave it plain.** Two of the bosses it is for shrug off lightning as well. By our numbers the plain Mace is the better all-round backup.
5. Carry one **Gold Pine Resin**. **Vengarl** sells it for 1,500, and you find four more in Tseldora. It adds lightning for one fight when a boss is weak to it.

Done when: the plain Mace is at **+6**.
:::

:::step{#dark-swordsman-dark-sword kind=prep priority=recommended est=5m after=30-grave-of-saints-trade before=31-rat-tails grants="About a third more damage on the status screen, and a stronger Dark Weapon" ifSkipped="Dark Weapon on a plain sword still works, but hits less hard"}
### Infuse your sword with dark
1. You need the **Darknight Stone** from the crystal lizard on the wooden bridge below the Rat King.
2. Warp to **McDuff's Workshop**. The sword should be at **+6** or better.
3. Pay **2,000 souls** and choose the dark infusion. The sword keeps its level.
4. Did the lizard get away? A chest in the [Undead Crypt](step:39-crypt-2-hall) holds a stone, and **Chloanne** sells one for 7,000 once that place's boss is dead.
5. All your **Titanite Chunks** go into this sword first: six take it to +9.
6. McDuff gives you a **Titanite Slab** after 14,000 souls of paid work. If he did most of your upgrades, the sword can be **+10** early.

Done when: your sword does dark damage.
:::

:::step{#dark-swordsman-sunset kind=collect priority=recommended est=6m after=dark-swordsman-dark-sword before=31-rat-tails grants="The strongest staff for hexes, for free" ifSkipped="You get it later, in the phase of the stat gifts"}
### Fetch the Sunset Staff from Felkin
1. Raise your own Intelligence and Faith to **20** each. That is level **80**.
2. Warp to **Undead Refuge** and talk to **Felkin** until he repeats himself. He gives you the **Sunset Staff** and his clothes. The hood adds 10% more casts.
3. The staff needs **22** Intelligence and **18** Faith.
4. Let **Lenigrast** upgrade it with your **Twinkling Titanite**: six for +3, fifteen for +5. Without any upgrade it is no better than your old staff at +3.

Keep the staff to the end. A man in Aldia's Keep wants to see it.

Done when: you own the **Sunset Staff**, or you're still short of 20 and leave it for later.
:::

:::step{#dark-swordsman-resonant kind=prep priority=recommended est=3m after=46-dark-chasm-rank before=47-borrowed-stats grants="Your heaviest dark attack" ifSkipped="You go on with Dark Orb"}
### Set Great Resonant Soul
1. You need **13** Intelligence and **26** Faith, and you have both.
2. At a bonfire, set [Great Resonant Soul](db:spells/spell-great-resonant-soul) in two slots, beside Dark Weapon and Dark Orb.
3. Cast it with the **chime**. Each cast takes about **250** souls, so keep a thousand or two on you.

Done when: Great Resonant Soul is set.
:::

:::step{#dark-swordsman-no-reset kind=prep priority=required est=4m after=47-borrowed-stats-check before=47-borrowed-stats-first grants="Every stat gift without spending a Soul Vessel" ifSkipped="You do the two stat changes like everyone else"}
### Skip the stat change if you can
Your own points almost reach what this phase asks for.

1. Raise **Intelligence to 30** and **Faith to 35**. That is level **120** in this plan. Two or three levels short? Buy them now.
2. With both numbers on your status page you need **no Soul Vessel**. Tick both change steps and only collect the gifts.
3. Still far below? Then use the two Vessels. **While you borrow:** Intelligence **30**, Faith **35**, Attunement **16**, Strength **12**, Dexterity **14**, and the rest at the Bandit's starting numbers. This needs level **84**. Everything above it goes into Vigor.
4. **When you change back, at level 118:** Vigor **30**, Endurance **16**, Vitality **11**, Attunement **16**, Strength **16**, Dexterity **16**, Adaptability **3**, Intelligence **30**, Faith **33**. For each level more or less, change Faith by one, up to 35.

You have Felkin's staff already. Buy only what you miss from his list.

Done when: your status page shows **30** and **35**, or you've noted both sets.
:::
