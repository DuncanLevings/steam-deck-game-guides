---
id: dark-swordsman
title: "Dark swordsman"
summary: "A sword coated in darkness up close and dark bolts at range. Good from the Lost Bastille on, but many late bosses resist dark, so it carries a lightning mace."
sources:
  - { title: "Shanky-Smurf: Battle Hex Drag Queen (April 2014, before the later balance patches). Class and weapon ideas", url: "https://darksouls2.wiki.fextralife.com/Battle+Hex+Drag+Queen" }
  - { title: "Blaine Smith: Melee Hexing (March 2014). Base of the final stats; the stages are adapted to this route and not play-tested", url: "https://www.gamersheroes.com/game-guides/dark-souls-2-melee-hexing-guide-join-dark-side/" }
online: "Level 60, with Dark Weapon on your sword"
stages:
  - { id: early, title: "Plain steel",  from: "level 1" }
  - { id: mid,   title: "Dark Weapon",  from: "level 53" }
  - { id: late,  title: "Sunset Staff", from: "level 91" }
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
    by: "19-iron-keep-1"
    unlocks: "Dark damage on every swing"
    steps: [dark-swordsman-felkin]
  - id: dark-swordsman-mace
    kind: item
    target: "A lightning Mace at +6"
    by: "30-black-gulch"
    unlocks: "Your answer to every boss that resists dark"
    steps: [dark-swordsman-lightning-mace]
  - id: dark-swordsman-staff
    kind: item
    target: "Sunset Staff (22 Intelligence, 18 Faith)"
    by: "37-aldias-keep"
    unlocks: "The strongest staff for hexes"
    steps: [dark-swordsman-sunset]
gear:
  - slot: Sword
    tiers:
      - { stage: early, item: "Longsword from Lenigrast, 1,300 souls (10 Strength, 9 Dexterity), +3 and then +6", via: "step:04-forest-2-smith", fallback: "Your Hand Axe" }
      - { stage: mid, item: "The same Longsword, infused with dark", via: "step:dark-swordsman-dark-sword", fallback: "The plain Longsword with Dark Weapon or Dark Pine Resin" }
      - { stage: late, item: "Dark Longsword at +10", via: "step:57-smithing-limit", fallback: "Dark Longsword at +9" }
  - slot: Backup weapon
    tiers:
      - { stage: early, item: "Hand Axe, with Gold Pine Resin for a hard boss", via: "You start with it", fallback: "Your sword" }
      - { stage: mid, item: "Lightning Mace at +3 or better (12 Strength, 5 Dexterity)", via: "step:dark-swordsman-lightning-mace", fallback: "A plain Mace" }
      - { stage: late, item: "Lightning Mace at +6 or better", via: "step:dark-swordsman-lightning-mace", fallback: "A plain Mace with Gold Pine Resin" }
  - slot: Staff
    tiers:
      - { stage: early, item: "Sorcerer's Staff (10 Intelligence)", via: "Carhillion, 1,000 souls", fallback: "Free in a chest in the [Forest](step:03-forest-1-pate), behind a false wall" }
      - { stage: mid, item: "Sorcerer's Staff at +3", via: "step:dark-swordsman-straid", fallback: "The same staff without upgrades" }
      - { stage: late, item: "Sunset Staff, up to +5 with Twinkling Titanite", via: "step:dark-swordsman-sunset", fallback: "Witchtree Branch (16 Intelligence) from the [forgotten door](step:31-exiles-talon)" }
  - slot: Chime
    tiers:
      - { stage: early, item: "Cleric's Sacred Chime (10 Faith)", via: "step:02-majula-path", fallback: "None needed yet" }
      - { stage: late, item: "Caitha's Chime (18 Intelligence, 22 Faith)", via: "step:32-castle-1-golem", fallback: "Cleric's Sacred Chime" }
  - slot: Shield
    tiers:
      - { stage: early, item: "Any light shield. It shares the left hand with the staff", via: "Lenigrast and Maughlin in Majula", fallback: "The Longsword in both hands and a roll" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Life Ring](db:rings/ring-life-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), [Ring of Blades](db:rings/ring-ring-of-blades), then [Southern Ritual Band](db:rings/ring-southern-ritual-band)", via: "step:12-belfry-luna-band", fallback: "[Ring of Binding](db:rings/ring-ring-of-binding)" }
      - { stage: mid, item: "Southern Ritual Band, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1)", via: "step:19-iron-keep-1-pursuer", fallback: "The plain versions" }
      - { stage: late, item: "[Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1), [Third Dragon Ring](db:rings/ring-third-dragon-ring), [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1). After Eleum Loyce, [Dark Clutch Ring](db:rings/ring-dark-clutch-ring) for bosses that don't resist dark", via: "step:38-dragon-shrine-ring", fallback: "[Second Dragon Ring](db:rings/ring-second-dragon-ring)" }
---

::::play{#dark-swordsman-play}
- **The idea:** a normal sword fighter first, a caster second. Dark bolts open the fight, the sword ends it.
- **Start:** choose the class **Bandit** and the gift **Healing Wares**. You begin with a Hand Axe and a Short Bow. The bow is your ranged attack until the Lost Bastille.
- **Two stats at once:** hexes use the **lower** of Intelligence and Faith. Raise them together. Points in only one are wasted once you meet a spell's requirement.
- **Hotbar:** sword in the right hand, staff in the left. The Mace goes in the second right-hand place, a shield or chime in the second left-hand place.
- **Staff or chime:** Dark Orb and Dark Weapon lean on Intelligence and need the **staff**. The Resonant spells lean on Faith and need the **chime**.
- **Positioning and defence:** you roll poorly at first. Block small enemies, and learn to walk out of big swings.
- **Honest warning:** about a third of the bosses resist dark, most of them late. This build is never the strongest, but never helpless either.
::::

::::play{#dark-swordsman-play-early stage=early}
- **Hotbar:** no spells until level 40 or so. Then [Dark Orb](db:spells/spell-dark-orb) with 10 Attunement: 20 casts.
- **In a fight:** pull with the bow, then one or two cuts after each enemy swing. Hold the sword in both hands (tap **Y**) when nobody shoots at you.
- **Bosses:** sword and patience, and help where a sign offers it. Coat the blade with **Dark Pine Resin** from the Wharf for :spoiler[the Flexile Sentry]. :spoiler[The Pursuer] and the :spoiler[Old Dragonslayer] resist dark, so use the bare sword. Save the **Gold Pine Resin** from the Lost Bastille for :spoiler[the Ruin Sentinels], who are weak to lightning.
- **Weak to dark:** only :spoiler[the Last Giant], before you have any.
- **Watch out for:** with 3 Adaptability at the start, your roll hardly protects you. Get to 10 early.
::::

::::play{#dark-swordsman-play-mid stage=mid}
- **Hotbar:** [Dark Weapon](db:spells/spell-dark-weapon) (4 casts), [Dark Orb](db:spells/spell-dark-orb) (20). A third slot fits a second Dark Orb, since Felkin sells one too.
- **In a fight:** two bolts as they come, then the sword. Cast Dark Weapon before a group or a hard enemy, not for every hollow.
- **Bosses:** cast Dark Weapon outside the fog, walk in, and fight close. Bolts while the boss recovers far away. It works well on :spoiler[Mytha, the Covetous Demon, the Smelter Demon, the Old Iron King and Najka].
- **Resist dark:** :spoiler[the Executioner's Chariot] (your sword without the buff does better), and :spoiler[the Prowling Magus].
- **From Tseldora on, take the lightning Mace:** the Magus is very weak to lightning. :spoiler[Freja] resists dark and lightning, but blunt hits hurt her. :spoiler[The Rotten] resists dark and is weak to lightning.
- **Watch out for:** you can't coat the sword while you hold a shield. Swap to the staff first, in safety.
::::

::::play{#dark-swordsman-play-late stage=late}
- **Hotbar:** Dark Weapon, Dark Orb twice, and with 26 Faith [Great Resonant Soul](db:spells/spell-great-resonant-soul) (2 slots, 4 casts). [Lightning Spear](db:spells/spell-lightning-spear) (22 Faith) fits the chime and the same enemies as the Mace.
- **What the soul spells cost:** each cast takes souls from your purse. [Resonant Soul](db:spells/spell-resonant-soul) **100**, Great Resonant Soul **500**, [Resonant Weapon](db:spells/spell-resonant-weapon) and [Resonant Flesh](db:spells/spell-resonant-flesh) **2,000**, [Lifedrain Patch](db:spells/spell-lifedrain-patch) **3,000**, [Dark Dance](db:spells/spell-dark-dance) **5,000**. A full rest of Great Resonant Soul is 2,000 souls, cheap beside a level at 10,000 or more.
- **Where hexes are sold:** Straid has a few from the Lost Bastille on, Felkin trades with you in Huntsman's Copse, and Grandahl only from his third talk, under Drangleic Castle.
- **Never:** [Climax](db:spells/spell-climax). It spends every soul you carry, though 5,000 already give it full power, and it needs 47 Faith.
- **In a fight:** Dark Orb for single enemies, Great Resonant Soul for a big one, the dark sword for the rest.
- **Bosses:** dark works well on :spoiler[the Demon of Song, the Guardian Dragon and the Giant Lord], who are weak to it. :spoiler[The Looking Glass Knight] takes normal dark damage but nearly nothing from lightning, so leave the Mace at home.
- **Lightning Mace on:** :spoiler[Velstadt, the throne guards, the Darklurker, the blue Smelter Demon, Sinh and Nashandra]. All are weak to lightning, and three of them resist dark. The blue Smelter Demon is weak to dark too, so your sword is just as good there.
- **Mace for lack of anything better:** :spoiler[Vendrick and Elana] resist dark and take normal lightning. :spoiler[The Burnt Ivory King] resists dark and is weak to lightning. The :spoiler[Fume Knight] resists every element a little, so a well upgraded plain weapon is as good. :spoiler[Aldia] is weak to lightning but resists blunt hits.
- **Later playthroughs:** the same bosses resist dark again. Keep both weapons at the same level.
- **Watch out for:** keep about 5,000 loose souls for the soul spells, and spend the rest before a boss.
::::

::::bracket{#dark-swordsman-b-01-30 stage=early levels="1–30"}
- **Attributes:** Strength **10** for the Longsword, Adaptability **10**, Vigor **13**. Then Intelligence **8** for Carhillion, and Faith stays at 8. That opens Felkin's shop later.
- **Spells:** none yet.
- **Gear check:** Longsword at +3, [Life Ring](db:rings/ring-life-ring), [Chloranthy Ring](db:rings/ring-chloranthy-ring), arrows for the Short Bow.
::::

::::bracket{#dark-swordsman-b-31-52 stage=early levels="31–52"}
- **Attributes:** Attunement **10** for your first slot, Intelligence **12**, Faith **10**. Then Adaptability **13** for 92 Agility, Vigor **15**, Endurance **10**.
- **Spells:** [Dark Orb](db:spells/spell-dark-orb), 20 casts.
- **Gear check:** Longsword at +6, Sorcerer's Staff, [Southern Ritual Band](db:rings/ring-southern-ritual-band).
::::

::::bracket{#dark-swordsman-b-53-70 stage=mid levels="53–70"}
- **Attributes:** Intelligence **16** and Faith **14** first. Then Vigor **20**, Attunement **13**, Adaptability **15**.
- **Spells:** [Dark Weapon](db:spells/spell-dark-weapon), Dark Orb.
- **Gear check:** staff at +3, [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1).
::::

::::bracket{#dark-swordsman-b-71-90 stage=mid levels="71–90"}
- **Attributes:** Vigor **25**, Adaptability **17** for 96 Agility, Endurance **15**, Strength **16**, Dexterity **16**.
- **Gear check:** a dark Longsword and a lightning Mace, both at +6.
::::

::::bracket{#dark-swordsman-b-91-110 stage=late levels="91–110"}
- **Attributes:** Intelligence and Faith to **20** for Felkin's gift, then both to **22**. Attunement **16**, Vigor **28**.
- **Gear check:** Sunset Staff, Caitha's Chime, [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
::::

::::bracket{#dark-swordsman-b-111-130 stage=late levels="111–130"}
- **Attributes:** Intelligence **30** and Faith **30**, side by side. Endurance **19**.
- **The stat reset:** at level 120, change back to exactly this: Vigor **28**, Endurance **17**, Vitality 11, Attunement **16**, Strength **16**, Dexterity **16**, Adaptability **17**, Intelligence **26**, Faith **26**. Every extra level goes into Intelligence and Faith; if you are short, take it from there too.
- **Gear check:** Sunset Staff at +3 or better, [Great Resonant Soul](db:spells/spell-great-resonant-soul), [Third Dragon Ring](db:rings/ring-third-dragon-ring).
::::

::::bracket{#dark-swordsman-b-131-150 stage=late levels="131–150"}
- **Attributes:** Vigor **40**, Attunement **20** for a fourth slot, Vitality **14**, Endurance **20**.
- **Gear check:** one weapon at +10, the other at +9. Sunset Staff at +5.
::::

::::bracket{#dark-swordsman-b-151-170 stage=late levels="151–170"}
- **Attributes:** Vigor **50**, Adaptability **19** for 99 Agility, Vitality **18**, Strength **20**.
- **Gear check:** [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2), [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2).
::::

::::loot{#dark-swordsman-loot-1 from=00-setup to=05-heide}
- **Look for:** Titanite Shards for the sword, and arrows for the bow.
- **Equip if found:** the Cleric's Sacred Chime waits in your bag. The [burning Longsword](step:03-forest-1-sword) is good until your own is at +3.
- **Swap when:** you have 10 Strength. The Longsword replaces the Hand Axe.
::::

::::loot{#dark-swordsman-loot-2 from=06-wharf to=09-pursuer}
- **Look for:** **3 Dark Pine Resin** in the shallow water of the Wharf.
- **Equip if found:** [Ring of Blades](db:rings/ring-ring-of-blades) and the Drangleic armour, as far as your load stays under 70%.
- **Swap when:** a heavier piece would take you over 70%. Then leave it.
::::

::::loot{#dark-swordsman-loot-3 from=10-bastille-1 to=13-sinners-rise}
- **Look for:** the Gold Pine Resin near McDuff, Large Titanite Shards, and every Twinkling Titanite for the Sunset Staff.
- **Equip if found:** [Southern Ritual Band](db:rings/ring-southern-ritual-band).
- **Swap when:** you have Dark Orb. The staff takes the shield's place in the left hand against anything slow.
::::

::::loot{#dark-swordsman-loot-4 from=14-copse-1 to=21-town-2}
- **Look for:** the souls and levels for Dark Weapon.
- **Equip if found:** [Ring of Blades+1](db:rings/ring-ring-of-blades-plus-1), [Life Ring+1](db:rings/ring-life-ring-plus-1).
- **Swap when:** Dark Weapon is set. Keep the resins for fights that last longer than its casts.
::::

::::loot{#dark-swordsman-loot-5 from=22-shaded-woods to=27-tseldora-2}
- **Look for:** the **Boltstone** from the crystal lizard under the Shaded Ruins, for the Mace.
- **Equip if found:** [Chloranthy Ring+1](db:rings/ring-chloranthy-ring-plus-1), [Southern Ritual Band+1](db:rings/ring-southern-ritual-band-plus-1).
- **Swap when:** the boss card says **Dark** under what it resists. Take the Mace.
::::

::::loot{#dark-swordsman-loot-6 from=28-grave-of-saints to=35-crypt}
- **Look for:** the **Darknight Stone** from the crystal lizard on the wooden bridge in the Grave of Saints.
- **Equip if found:** Caitha's Chime, [Whisper of Despair](db:spells/spell-whisper-of-despair) (24 Intelligence, 18 Faith), which makes an enemy take more damage.
- **Swap when:** you have 22 Faith for the chime. The [Abyss Seal](db:rings/ring-abyss-seal) makes hexes stronger, but each cast costs health. Leave it off.
::::

::::loot{#dark-swordsman-loot-7 from=36-captive to=48-brume-3}
- **Look for:** Twinkling Titanite for the Sunset Staff.
- **Equip if found:** Sunset Staff, [Third Dragon Ring](db:rings/ring-third-dragon-ring), Great Resonant Soul, and [Recollection](db:spells/spell-recollection) (35 Intelligence, more than this plan has) only for the checklist.
- **Swap when:** the staff changes. The Sunset Staff is stronger from about +2 or +3, by our estimate. Upgrade it before you rely on it.
::::

::::loot{#dark-swordsman-loot-8 from=49-eleum-1 to=59-before-ng}
- **Look for:** nothing new for your hands. Bring both weapons as high as the stones allow.
- **Equip if found:** [Dark Clutch Ring](db:rings/ring-dark-clutch-ring). You take more physical damage with it.
- **Swap when:** the last bosses come. :spoiler[Vendrick, Nashandra and Aldia] resist dark: Mace out, Clutch ring off.
::::

::::loot{#dark-swordsman-loot-9 from=60-r2-start to=72-r2-throne}
- **Look for:** the +2 rings.
- **Equip if found:** [Southern Ritual Band+2](db:rings/ring-southern-ritual-band-plus-2) (:spoiler[Najka]), [Ring of Blades+2](db:rings/ring-ring-of-blades-plus-2) (:spoiler[two Pursuers]), [Chloranthy Ring+2](db:rings/ring-chloranthy-ring-plus-2) (:spoiler[the Chariot]).
- **Swap when:** a +2 ring drops. It replaces the older version.
::::

::::loot{#dark-swordsman-loot-10 from=73-r3-coast to=85-dragon-scales}
- **Look for:** nothing new. Spend souls on levels.
- **Equip if found:** nothing beats what you carry.
- **Swap when:** you farm. Wear the [Covetous Gold Serpent Ring+2](db:rings/ring-covetous-gold-serpent-ring-plus-2) instead of the Dark Clutch Ring.
::::

:::step{#dark-swordsman-straid kind=prep priority=recommended est=4m after=11-bastille-2-shop before=12-belfry-luna grants="Your first dark attack, long before the hex sellers open up" ifSkipped="You fight with bow and sword until you can use Felkin's shop in Huntsman's Copse"}
### Buy Dark Orb from Straid
Straid only needs 3 Intelligence and 3 Faith to trade, so he is your first hex seller.

1. Buy [Dark Orb](db:spells/spell-dark-orb) from **Straid** for **600 souls**.
2. It needs **12** Intelligence, **10** Faith and **10** Attunement for a slot.
3. You also need a staff. **Carhillion** in Majula sells the **Sorcerer's Staff** for **1,000**.
4. Set the spell at a bonfire and put the staff in your left hand.

This spell counts for the checklist later. Don't buy it twice for that.

Done when: Dark Orb is set, or you know which stat is missing.
:::

:::step{#dark-swordsman-felkin kind=prep priority=recommended est=5m after=14-copse-1-felkin before=14-copse-1-ruin grants="Dark Weapon, the heart of this build" ifSkipped="You use Dark Pine Resin until you come back"}
### Buy Dark Weapon from Felkin
With 8 Intelligence and 8 Faith, Felkin trades with you now. Others wait a long time for that.

1. Buy [Dark Weapon](db:spells/spell-dark-weapon) for **2,700 souls**.
2. Buy a second [Dark Orb](db:spells/spell-dark-orb) for **600** if you want 40 bolts later.
3. You need **16** Intelligence and **14** Faith to cast Dark Weapon. That is your next goal.
4. He also sells **Dark Pine Resin** for 1,500 each, without limit.
5. Leave his [Resonant Soul](db:spells/spell-resonant-soul) and [Great Resonant Soul](db:spells/spell-great-resonant-soul). You get both free from a covenant, before you have the Faith for the big one.

Done when: you own **Dark Weapon**.
:::

:::step{#dark-swordsman-lightning-mace kind=prep priority=recommended est=10m after=24-rosabeth-herald before=25-pharros grants="Blunt lightning damage for every boss that resists dark" ifSkipped="You meet the late bosses with a weapon that does half damage"}
### Make a lightning Mace
Don't skip this one. Most of the last bosses resist dark.

1. Buy a **Mace** from Lenigrast in Majula for **1,200 souls**.
2. Upgrade it to **+3** with six Titanite Shards. Chloanne sells them without limit now.
3. Warp to **McDuff's Workshop**. Large Titanite Shards cost 2,500 each. Six of them take it to **+6**; do that before the Gutter.
4. Give McDuff the **Boltstone** from the crystal lizard under the Shaded Ruins and **2,000 souls**. No stone? **Targray** in the Blue Cathedral sells them for **7,000** once you join him. All he asks is the **Token of Fidelity** from [Huntsman's Copse](step:14-copse-1-token). Joining now costs you nothing: your ranks elsewhere are kept.

Done when: the Mace is infused with lightning and at least **+3**.
:::

:::step{#dark-swordsman-dark-sword kind=prep priority=recommended est=5m after=28-grave-of-saints-trade before=29-gutter grants="Far more damage on every swing, and a stronger Dark Weapon" ifSkipped="Dark Weapon on a plain sword still works, but hits less hard"}
### Infuse your Longsword with dark
1. You need the **Darknight Stone** from the crystal lizard on the wooden bridge below the Rat King.
2. Warp to **McDuff's Workshop**. Bring the Longsword to **+6** if it isn't there yet.
3. Pay **2,000 souls** and choose the dark infusion. By our estimate it raises the sword's damage by a good third.
4. Did the lizard get away? **Chloanne** sells the stone for 7,000 once the boss of the Undead Crypt is dead, and a chest in that Crypt holds one.

Done when: your Longsword does dark damage.
:::

:::step{#dark-swordsman-sunset kind=collect priority=recommended est=6m after=35-crypt-return before=36-captive grants="The strongest staff for hexes, for free" ifSkipped="You get it later, in the phase where you change your stats"}
### Fetch the Sunset Staff from Felkin
1. Raise your own Intelligence and Faith to **20** each. That is about level 100.
2. Warp to **Undead Refuge** and talk to **Felkin** until he repeats himself. He gives you the **Sunset Staff** and his clothes. The hood adds 10% more casts.
3. The staff needs **22** Intelligence and **18** Faith.
4. Let **Lenigrast** upgrade it with your **Twinkling Titanite**: six for +3, fifteen for +5. Below +2 your old staff is about as good.

Keep the staff to the end. A man in Aldia's Keep wants to see it.

Done when: you own the **Sunset Staff**, or you're still short of 20 and leave it for later.
:::

:::step{#dark-swordsman-resonant kind=prep priority=recommended est=3m after=42-borrowed-stats-second before=42-borrowed-stats-navlaan grants="Your heaviest dark attack" ifSkipped="You go on with Dark Orb"}
### Set Great Resonant Soul
1. Check that your new stats have at least **13** Intelligence and **26** Faith.
2. At a bonfire, set [Great Resonant Soul](db:spells/spell-great-resonant-soul) in two slots, beside Dark Weapon and Dark Orb.
3. Cast it with the **chime**. Each cast costs **500 souls**, so keep a few thousand on you. One published guide says it is weaker when you can't pay in full.

Done when: Great Resonant Soul is set.
:::
