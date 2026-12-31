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
- **Bosses:** sword and patience, and help where a sign offers it. Take the **burning Longsword** for :spoiler[the Dragonrider and the Flexile Sentry]. :spoiler[The Pursuer] resists dark and is weak to lightning, but the route's first **Gold Pine Resin** lies in the Bastille, after him. Use the bare sword, and keep that resin for :spoiler[the Executioner's Chariot]. :spoiler[The Old Dragonslayer] resists dark, so use the bare sword.
- **Weak to dark:** :spoiler[the Belfry Gargoyles]. Throw every Dark Orb you have.
- **:spoiler[The Lost Sinner]:** takes normal dark damage. Fire does little, so leave the burning sword out.
- **Watch out for:** your damage is ordinary here. Shards go into one sword only.
::::

::::play{#dark-swordsman-play-mid stage=mid}
- **Hotbar:** [Dark Weapon](db:spells/spell-dark-weapon) (4 casts), [Dark Orb](db:spells/spell-dark-orb) (20). A third slot fits a second Dark Orb, since Felkin sells one too.
- **In a fight:** two bolts as they come, then the sword. Cast Dark Weapon before a group or a hard enemy, not for every hollow.
- **Bosses:** cast Dark Weapon outside the fog, walk in, and fight close. Bolts while the boss recovers far away. It works well on :spoiler[the Skeleton Lords, the Covetous Demon, the Smelter Demon and Najka].
- **Resists dark, use the sword without the buff:** :spoiler[the Executioner's Chariot]. Gold Pine Resin helps: he is weak to lightning.
- **Better with the Mace:** :spoiler[Mytha and the Old Iron King]. Put Gold Pine Resin on it for the second. In Tseldora also :spoiler[the Magus and his crowd] (with resin) and :spoiler[Freja] (without: she shrugs off lightning too).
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

::::bracket{#dark-swordsman-b-11-26 stage=early levels="11–26"}
- **Attributes:** Strength **10** for the sword, one level. Then Intelligence **8** before the Wharf: everybody needs it there, and it opens Felkin's shop later. Your Faith is 8 already. The rest into Vigor, up to **16**.
- **Spells:** none yet.
- **Gear check:** Bluemoon Sword at +3, [First Dragon Ring](db:rings/ring-first-dragon-ring), [Life Ring](db:rings/ring-life-ring), arrows for the Short Bow.
::::

::::bracket{#dark-swordsman-b-27-40 stage=early levels="27–40"}
- **Attributes:** Attunement **10** for your first slot, Intelligence **12**, Faith **10**.
- **Spells:** [Dark Orb](db:spells/spell-dark-orb), 20 casts, from the Bastille on.
- **Gear check:** sword at +4 or +5 with the Large Titanite Shards from the Forest, a Sorcerer's Staff in the bag, [Ring of Blades](db:rings/ring-ring-of-blades).
::::

::::bracket{#dark-swordsman-b-41-55 stage=early levels="41–55"}
- **Attributes:** Vigor **20**, Endurance **12**, Strength **12** for the Mace, Intelligence **16**.
- **Gear check:** sword at **+6**, [Southern Ritual Band](db:rings/ring-southern-ritual-band).
::::

::::bracket{#dark-swordsman-b-56-70 stage=mid levels="56–70"}
- **Attributes:** Faith **14** first, at level 59. Then Attunement **13**, Endurance **15**, Vigor **25**.
- **Spells:** [Dark Weapon](db:spells/spell-dark-weapon), and Dark Orb twice.
- **Gear check:** staff at +3, a plain Mace from the Copse at +3.
::::

::::bracket{#dark-swordsman-b-71-87 stage=mid levels="71–87"}
- **Attributes:** Intelligence and Faith to **20** each, at level 80. Then both to **22**, and Strength **15**.
- **Gear check:** the Mace at +6, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1). The dark infusion waits in the Grave of Saints.
::::

::::bracket{#dark-swordsman-b-88-107 stage=late levels="88–107"}
- **Attributes:** Attunement **16** for a third slot, Strength **16**, Dexterity **16**, Vigor **30**. Then Intelligence and Faith to **26** each, side by side, and Endurance **16**.
- **Gear check:** dark sword at +8 or +9, Sunset Staff at +3, Caitha's Chime, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
::::

::::bracket{#dark-swordsman-b-108-121 stage=late levels="108–121"}
- **Attributes:** Intelligence **30**, then Faith **35**, at level 120. Endurance **17**.
- **Spells:** [Great Resonant Soul](db:spells/spell-great-resonant-soul) after the dark chasms.
- **Gear check:** [Third Dragon Ring](db:rings/ring-third-dragon-ring), the plain Mace at +6 or better.
::::

::::bracket{#dark-swordsman-b-122-145 stage=late levels="122–145"}
- **Attributes:** Vigor **42**, Attunement **20** for a fourth slot, Endurance **22**, Adaptability **6**.
- **Gear check:** Sunset Staff at +5, both weapons at +9.
::::

::::bracket{#dark-swordsman-b-146-157 stage=late levels="146–157"}
- **Attributes:** Vigor **50**, Adaptability **10**.
- **Gear check:** one weapon at +10, the other at +9. The dark sword first.
::::

::::bracket{#dark-swordsman-b-158-172 stage=late levels="158–172"}
- **Attributes:** Attunement **30** for a fifth and sixth slot, Vitality **16**.
- **Gear check:** the plain Mace at +10 too. A third Dark Orb or a second Dark Weapon in the new slots.
::::

::::bracket{#dark-swordsman-b-173-188 stage=late levels="173–188"}
- **Attributes:** Adaptability **20** for quicker drinking, Endurance **24**, Vitality **20**.
- **Gear check:** [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2), [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2).
::::

::::bracket{#dark-swordsman-b-189-205 stage=late levels="189–205"}
- **Attributes:** Strength **20**, Dexterity **20**, Adaptability **24**, Vitality **25**. After that, nothing is missing.
- **Gear check:** the same gear, in heavier armour.
::::

::::loot{#dark-swordsman-loot-1 from=00-setup to=06-heide}
- **Look for:** Titanite Shards for the sword, and arrows for the bow.
- **Equip if found:** the [burning Longsword](step:03-forest-1-sword), good until your own sword is at +3. That step is optional for others; do it. Then the [Bluemoon Sword](step:04-mansion-cellar).
- **Swap when:** you have 10 Strength. A sword replaces the Bandit's Knife for good.
- **Keep:** the **Sorcerer's Staff** from the Forest and the Cleric's Sacred Chime from Majula's [well](step:02-majula-well).
::::

::::loot{#dark-swordsman-loot-2 from=07-wharf to=09-pursuer}
- **Look for:** **3 Dark Pine Resin** in the shallow water of the Wharf.
- **Equip if found:** [Ring of Blades](db:rings/ring-ring-of-blades) and the Drangleic armour, as far as your load stays under 70%.
- **Swap when:** a heavier piece would take you over 70%. Then leave it.
::::

::::loot{#dark-swordsman-loot-3 from=10-bastille-1 to=14-cathedral}
- **Look for:** the Gold Pine Resin near McDuff, Large Titanite Shards, and every Twinkling Titanite for the Sunset Staff.
- **Equip if found:** [Southern Ritual Band](db:rings/ring-southern-ritual-band).
- **Swap when:** you have Dark Orb. The staff takes the shield's place in the left hand against anything slow.
::::

::::loot{#dark-swordsman-loot-4 from=15-copse-1 to=23-town-2}
- **Look for:** the free **Mace** in the [necromancers' caves](step:15-copse-1-caves), and the levels for Dark Weapon.
- **Equip if found:** [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1).
- **Swap when:** Dark Weapon is set. Keep the resins for fights that last longer than its casts.
::::

::::loot{#dark-swordsman-loot-5 from=24-shaded-woods to=29-tseldora-2}
- **Look for:** Large Titanite Shards for the Mace, then **Titanite Chunks**. Vengarl sells Gold Pine Resin for 1,500 each.
- **Equip if found:** [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
- **Swap when:** the boss card says **Dark** under what it resists. Look at the Mace first.
::::

::::loot{#dark-swordsman-loot-6 from=30-grave-of-saints to=39-crypt-2}
- **Look for:** the **Darknight Stone** from the crystal lizard on the [wooden bridge](step:30-grave-of-saints-coffins) in the Grave of Saints.
- **Equip if found:** Sunset Staff, Caitha's Chime, [Whisper of Despair](db:spells/spell-whisper-of-despair) (24 Intelligence, 18 Faith), which makes an enemy take more damage.
- **Swap when:** you have 22 Faith for the chime. The [Abyss Seal](db:rings/ring-abyss-seal) makes hexes stronger, but each cast costs health. Leave it off.
::::

::::loot{#dark-swordsman-loot-7 from=40-captive to=54-brume-2}
- **Look for:** Twinkling Titanite for the Sunset Staff, and Slabs. The first goes into the dark sword, the second into the Mace.
- **Equip if found:** [Third Dragon Ring](db:rings/ring-third-dragon-ring), Great Resonant Soul.
- **Swap when:** Great Resonant Soul is yours. It replaces one Dark Orb and needs a second slot.
- **Leave:** [Recollection](db:spells/spell-recollection). It asks for 35 Intelligence, more than this plan has. Own it for the checklist.
::::

::::loot{#dark-swordsman-loot-8 from=55-iron-passage to=67-before-ng}
- **Look for:** nothing new for your hands. Bring both weapons as high as the stones allow.
- **Equip if found:** [Dark Clutch Ring](db:rings/ring-dark-clutch-ring). You take more physical damage with it.
- **Swap when:** the last bosses come. :spoiler[Vendrick and Nashandra] resist dark: Mace out, Clutch ring off. For :spoiler[Aldia] keep the sword.
::::

::::loot{#dark-swordsman-loot-9 from=68-r2-start to=84-champion-seal}
- **Look for:** the +2 rings.
- **Equip if found:** [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) (:spoiler[Najka]), [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2) (:spoiler[two Pursuers]).
- **Swap when:** a +2 ring drops. It replaces the older version.
::::

::::loot{#dark-swordsman-loot-10 from=85-r3-road to=87-r3-king}
- **Look for:** nothing new. Spend souls on levels.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you meet :spoiler[the Mirror Knight, Velstadt and Vendrick] again. All three are fights for the plain Mace.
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
5. Buy two or three **Gold Pine Resin** from **Vengarl** for 1,500 each. They add lightning for one fight when a boss is weak to it.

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
