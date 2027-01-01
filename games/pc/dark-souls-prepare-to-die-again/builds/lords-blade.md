---
id: lords-blade
title: "Lord's Blade"
summary: "A quick dagger that kills from behind or after a parry, a katana for the big ones, and Ciaran's two blades from the middle of the game."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://www.nexusmods.com/darksouls/mods/1372" }
stages:
  - { id: early, title: "Thief's knife",  from: "level 5" }
  - { id: mid,   title: "Hornet's sting", from: "level 46" }
  - { id: late,  title: "The Tracers",    from: "goal:lords-blade-tracers" }
goals:
  - id: lords-blade-hornet
    kind: item
    target: "[Hornet Ring](db:rings/ring-117)"
    by: "26-sif"
    unlocks: "Harder backstabs and ripostes"
  - id: lords-blade-dex-25
    kind: other
    target: "Dexterity 25"
    by: "33-artorias"
    unlocks: "Both Tracers, the moment you get them"
  - id: lords-blade-tracers
    kind: item
    target: "Dark Silver Tracer and Gold Tracer"
    by: "33-artorias"
    unlocks: "Your last two blades, a whole run early"
    steps: [lords-blade-ciaran]
  - id: lords-blade-goal-cursed-sword
    kind: item
    target: "[Cursed Greatsword of Artorias](db:rare-weapons/rare-311000), forged in the second run"
    by: "65-r2-end-honor"
    unlocks: "The rare weapon you put off in the first run"
    steps: [lords-blade-cursed-sword]
skip:
  - { step: 46-smithing-1-cursed-sword, why: "You gave this run's soul to Ciaran for her two blades. The second run's soul makes the sword" }
  - { step: 58-r2-oolacile-1-ciaran, why: "You own her blades already. Keep the second soul for the sword" }
gear:
  - slot: Dagger
    tiers:
      - { stage: early, item: "Bandit's Knife (6 Strength, 12 Dexterity)", via: "You find it in the Asylum as a Thief", fallback: "Another lies at the start of the [Depths](step:08-depths-entry)" }
      - { stage: mid, item: "Bandit's Knife +10", via: "step:20-anor-londo-2-smith", fallback: "The knife at the highest level you can pay for" }
      - { stage: late, item: "Dark Silver Tracer (6 Strength, 25 Dexterity)", via: "step:lords-blade-ciaran", fallback: "Keep the Bandit's Knife" }
  - slot: Boss weapon
    tiers:
      - { stage: early, item: "[Drake Sword](db:rare-weapons/rare-211000) (10 Strength, 16 Dexterity)", via: "step:04-parish-drake", fallback: "The knife with a resin on it" }
      - { stage: mid, item: "Uchigatana (14 Strength, 10 in both hands, and 14 Dexterity)", via: "step:lords-blade-uchigatana", fallback: "The Iaito from [Blighttown](step:09-blighttown-shadow) (14 Strength, 20 Dexterity)" }
      - { stage: late, item: "Uchigatana +15 with a resin", via: "step:46-smithing-1-strongest", fallback: "Gold Tracer (9 Strength, 25 Dexterity), or the katana at +10" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Target Shield, for parries", via: "You find it in the Asylum as a Thief", fallback: "Any small shield" }
      - { stage: mid, item: "Target Shield, with the Grass Crest Shield (10 Strength) for blocking", via: "step:06-darkroot-tower", fallback: "Target Shield alone" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Black Leather set", via: "You start in it", fallback: "Any set that keeps your fast roll" }
      - { stage: mid, item: "Eastern set, if you want some armour", via: "step:26-sif-knight", fallback: "Black Leather set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Red-Blossom Ring](db:rings/ring-151) and [Ring of the Untouchable](db:rings/ring-112)", via: "The first is your starting gift, the second lies past the [lake](step:06-darkroot-untouchable)", fallback: "Any ring you find" }
      - { stage: mid, item: "[Hornet Ring](db:rings/ring-117) and [Ring of Favor and Protection](db:rings/ring-143). The second is never taken off", via: "step:26-sif-sif", fallback: "Hornet Ring and Cloranthy Ring" }
      - { stage: late, item: "[Fragile Crystal Ring](db:rings/ring-153) instead of the Hornet Ring for big bosses", via: "step:40-seath-garden", fallback: "Hornet Ring" }
---

::::play{#lords-blade-play}
- **The idea:** get behind an enemy, or parry it, and end the fight with one stab. Start as a **Thief** with the **Red-Blossom Ring** as your gift.
- **Hotbar:** dagger in the right hand, Target Shield in the left. The boss weapon in the second right-hand slot. Estus first in the items.
- **Positioning and defence:** stay light and roll fast. Parry with **LT**, and roll what you can't parry. Most medium shields and all greatshields can't parry in this version. Small shields, daggers and curved swords can.
- **Watch out for:** **Black and Silver Knights can't be stabbed in the back or after a parry** here. Use the boss weapon on them. The Thief has no Master Key in this version.
::::

::::play{#lords-blade-play-early stage=early}
- **Hotbar:** Bandit's Knife and Target Shield. Drake Sword for bosses.
- **In a fight:** circle to the enemy's back while it recovers and press **RB**. Step away while it gets up, then do it again. The knife also makes enemies bleed.
- **Bosses:** big ones can't be parried or stabbed. Hold the Drake Sword in both hands, hit twice after each attack, and step out.
- **Watch out for:** you start with 8 Vitality. Put points there before anything fancy.
::::

::::play{#lords-blade-play-mid stage=mid}
- **Hotbar:** Bandit's Knife with the Hornet Ring on. Uchigatana for bosses.
- **In a fight:** hollows, thieves, clerics and other human-sized enemies are your targets. For crowds, back into a doorway and use the katana.
- **Bosses:** the Hornet Ring does nothing against something you can't stab. Swap it for the [Cloranthy Ring](db:rings/ring-104), and choose a resin from [the boss list](db:bosses).
- **Watch out for:** :spoiler[Lautrec] can be backstabbed. Black Knights and Silver Knights can't, however good the chance looks.
::::

::::play{#lords-blade-play-late stage=late}
- **Hotbar:** Dark Silver Tracer in the right hand, Uchigatana or Gold Tracer in the second slot.
- **In a fight:** the dark blade for stabs and ripostes, the golden one in the open.
- **Bosses:** a resin on the Uchigatana beats the Tracers against anything you can't stab. The Tracers can't take one.
- **Watch out for:** a parry only staggers :spoiler[the last boss]. You get a few normal hits out of it, not a riposte.
::::

::::bracket{#lords-blade-b-05-20 stage=early levels="5–20" after=06-darkroot}
- **Attributes:** Strength 10 and Dexterity 16 for the Drake Sword. Then Vitality 15, Endurance 15, Dexterity 18.
- **Gear check:** the knife at +3 or better, the Drake Sword, and a fast roll.
::::

::::bracket{#lords-blade-b-21-45 stage=early levels="21–45" after=18-sens-2}
- **Attributes:** Vitality 24, Endurance 22, Dexterity **25**, Strength 12.
- **Gear check:** the knife at +5 or better. It is still your sharpest dagger.
::::

::::bracket{#lords-blade-b-46-70 stage=mid levels="46–70" after=32-oolacile}
- **Attributes:** Vitality 32, Dexterity 35, Endurance 29.
- **Gear check:** the Hornet Ring on, the Uchigatana bought and at +5 or better.
::::

::::bracket{#lords-blade-b-71-95 stage=late levels="71–95" after=45-kiln-farm}
- **Attributes:** Dexterity 45, Vitality 38, Endurance 36, Strength 14 for the Uchigatana in one hand.
- **Gear check:** the Dark Silver Tracer at +3 or better, the Uchigatana at +10.
::::

::::bracket{#lords-blade-b-96-120 stage=late levels="96 and up" after=61-r2-kings}
- **Attributes:** Dexterity **50**, where it stops paying. Vitality 48, Endurance 40. Strength 20 last, if you want to swing the great cursed sword.
- **Gear check:** the dark blade at +5, and the Uchigatana at +15.
::::

::::loot{#lords-blade-loot-1 from=00-setup to=07-lower-burg}
- **Look for:** Titanite Shards. All of them go into the knife.
- **Equip if found:** [Drake Sword](db:rare-weapons/rare-211000), [Ring of the Untouchable](db:rings/ring-112), Grass Crest Shield.
- **Swap when:** a boss is too big to stab. Put the big sword away again afterwards.
::::

::::loot{#lords-blade-loot-2 from=08-depths to=25-darkmoon}
- **Look for:** Large Titanite Shards.
- **Equip if found:** [Iaito](step:09-blighttown-shadow) (Blighttown), if you have 14 Strength, or 10 in both hands, and 20 Dexterity.
- **Swap when:** a katana is at +5. It takes resins and grows with your Dexterity; the Drake Sword doesn't.
::::

::::loot{#lords-blade-loot-3 from=26-sif to=32-oolacile}
- **Look for:** Twinkling Titanite. Keep all of it for the Tracers.
- **Equip if found:** [Hornet Ring](db:rings/ring-117), Uchigatana (Shiva), [Ring of Favor and Protection](step:25-darkmoon-lautrec).
- **Swap when:** for the Kings, both ring slots are spoken for. Put the Ring of Favor and Protection on only after them.
::::

::::loot{#lords-blade-loot-4 from=33-artorias to=44-ash-lake-2}
- **Look for:** more Twinkling Titanite.
- **Equip if found:** Dark Silver Tracer and Gold Tracer (Ciaran), [Fragile Crystal Ring](db:rings/ring-153) (Archives).
- **Swap when:** the Dark Silver Tracer is at +3. It stabs harder than the knife from then on.
::::

::::loot{#lords-blade-loot-5 from=45-kiln-farm to=50-dream-gwyn}
- **Look for:** Titanite Chunks for the Uchigatana.
- **Equip if found:** nothing new.
- **Swap when:** the Uchigatana can go to +15. Let it be the weapon for that achievement.
::::

::::loot{#lords-blade-loot-6 from=51-r2-bell to=77-r4-rings}
- **Look for:** a **+0 Dagger**, 300 souls from the Burg merchant, for the sword you still owe yourself.
- **Equip if found:** nothing. Boss weapons go into your bag.
- **Swap when:** the forge asks for a +0 katana. Use the Iaito, or buy a second Uchigatana. Never hand over your own.
::::

::::note{#lords-blade-note-01-asylum-class for=01-asylum-class}
Pick the **Thief** and the **Red-Blossom Ring**.
::::

::::note{#lords-blade-note-01-asylum-demon for=01-asylum-demon}
You can't stab this one in the back. But your knife makes it **bleed** after a few quick hits.

:::plan
Stay on its heels: two or three cuts, a step, and again.
:::
::::

::::note{#lords-blade-note-02-firelink-level for=02-firelink-level}
You have only 8 Vitality, so raise that first. Then Strength **10** and Dexterity **16** for your first boss sword.
::::

::::note{#lords-blade-note-03-upper-burg-taurus for=03-upper-burg-taurus}
**Gold Pine Resin** on the knife for the demon.

:::plan
The knife is good for the knight: its small hits let you stop at exactly two thirds.
:::
::::

::::note{#lords-blade-note-04-parish-drake for=04-parish-drake}
This is your boss weapon until you own a katana. It needs 10 Strength and 16 Dexterity.
::::

::::note{#lords-blade-note-04-parish-black-knight for=04-parish-black-knight}
No backstab and no riposte on this one. Use the [Drake Sword](db:rare-weapons/rare-211000), or run past.
::::

::::note{#lords-blade-note-04-parish-andre for=04-parish-andre}
All your **Titanite Shards** go into the Bandit's Knife.
::::

::::note{#lords-blade-note-05-first-bell-gargoyles for=05-first-bell-gargoyles}
[Drake Sword](db:rare-weapons/rare-211000) in both hands. The knife is too short for them.
::::

::::note{#lords-blade-note-06-darkroot-butterfly for=06-darkroot-butterfly}
[Drake Sword](db:rare-weapons/rare-211000) when it lands. Bring **Firebombs** for the time it is in the air.
::::

::::note{#lords-blade-note-06-darkroot-untouchable for=06-darkroot-untouchable}
Put it on: it is one of your two rings until you have the Hornet Ring.
::::

::::note{#lords-blade-note-06-darkroot-andre for=06-darkroot-andre}
**Bandit's Knife** to +5. Nine shards do it.
::::

::::note{#lords-blade-note-07-lower-burg-thieves for=07-lower-burg-thieves}
The thieves are ideal targets. Parry with the **Target Shield**, or let them jump past you and stab.
::::

::::note{#lords-blade-note-07-lower-burg-capra for=07-lower-burg-capra}
[Drake Sword](db:rare-weapons/rare-211000) for the boss, the knife for the dogs. You can't stab it in the back.
::::

::::note{#lords-blade-note-08-depths-embers for=08-depths-embers}
Large Titanite Shards go into the **Bandit's Knife**. The aqueduct merchant sells **Charcoal Pine Resin** for 500. The [Drake Sword](db:rare-weapons/rare-211000) can't take one, but your knife and your later katana can: buy about 5.
::::

::::note{#lords-blade-note-09-blighttown-shadow for=09-blighttown-shadow}
Take the **Iaito**. With 20 Dexterity, and 10 Strength in both hands, it replaces the [Drake Sword](db:rare-weapons/rare-211000), because it takes resins. If you plan to buy the other katana later, leave this one at +0: a boss soul needs one in the next run.
::::

::::note{#lords-blade-note-10-swamp-mildred for=10-swamp-mildred}
She is slow and barely blocks, so go for backstabs from the start.
::::

::::note{#lords-blade-note-12-quelaag-boss for=12-quelaag-boss}
**Gold Pine Resin** on the Iaito, or on the knife. The [Drake Sword](db:rare-weapons/rare-211000) takes none.

:::plan
The sister is your size. Circle her and press **RB** behind her back, with the knife in your hand.
:::
::::

::::note{#lords-blade-note-13-ceaseless-boss for=13-ceaseless-boss}
Iaito or [Drake Sword](db:rare-weapons/rare-211000) in both hands. It can't bleed.
::::

::::note{#lords-blade-note-14-gaping-dragon-boss for=14-gaping-dragon-boss}
It shrugs off slashes. Use the [Drake Sword](db:rare-weapons/rare-211000), or a Gold Pine Resin on the katana.
::::

::::note{#lords-blade-note-14-gaping-dragon-havel for=14-gaping-dragon-havel}
Made for you: he can be stabbed in the back, and the **Bandit's Knife** is the right blade.
::::

::::note{#lords-blade-note-16-asylum-return-knights for=16-asylum-return-knights}
No backstabs, no ripostes. Use your boss weapon in both hands.
::::

::::note{#lords-blade-note-16-asylum-return-stray for=16-asylum-return-stray}
Slashes hurt this one more. **Iaito** with Gold Pine Resin if you have it. It also bleeds quickly.
::::

::::note{#lords-blade-note-18-sens-2-golem for=18-sens-2-golem}
Leave the katana: its armour halves slashes, and it can't bleed. [Drake Sword](db:rare-weapons/rare-211000) in both hands.
::::

::::note{#lords-blade-note-20-anor-londo-2-smith for=20-anor-londo-2-smith}
**Bandit's Knife** to +10.
::::

::::note{#lords-blade-note-22-cathedral-pair for=22-cathedral-pair}
Your boss weapon, not the knife. Both can bleed, so a katana does well.

:::plan
Neither can be stabbed in the back. One or two cuts after a miss, then back behind the pillar.
:::
::::

::::note{#lords-blade-note-23-painted-world-1-jeremiah for=23-painted-world-1-jeremiah}
Your kind of fight: get behind him and stab.
::::

::::note{#lords-blade-note-24-painted-world-2-twins for=24-painted-world-2-twins}
Both can be stabbed, but never while the other one looks at you.
::::

::::note{#lords-blade-note-24-painted-world-2-priscilla for=24-painted-world-2-priscilla}
Knife or katana with **Charcoal Pine Resin**. She bleeds too.

:::plan
The footprints are easy to follow with your light armour. Stay behind her.
:::
::::

::::note{#lords-blade-note-24-painted-world-2-dream for=24-painted-world-2-dream}
**Charcoal Pine Resin** again, and stay behind her.
::::

::::note{#lords-blade-note-25-darkmoon-lautrec for=25-darkmoon-lautrec}
All three can be stabbed or parried. Leave the [Ring of Favor and Protection](db:rings/ring-143) in the bag until the Kings are dead.
::::

::::note{#lords-blade-note-26-sif-sif for=26-sif-sif}
**Charcoal Pine Resin** on the Iaito or knife. The prize is the [Hornet Ring](db:rings/ring-117): put it on, all your stabs hit harder.

:::plan
Quick, short cuts are the safest near Oscar. Never swing when he is between you.
:::
::::

::::note{#lords-blade-note-26-sif-stock for=26-sif-stock}
You need **5,000** more souls here, for an Uchigatana. That makes 30,000 in all.
::::

::::note{#lords-blade-note-26-sif-guard for=26-sif-guard}
Both can be stabbed. Wear the [Hornet Ring](db:rings/ring-117).
::::

::::note{#lords-blade-note-28-dark-sun-trio for=28-dark-sun-trio}
**Uchigatana**. Take the [Cloranthy Ring](db:rings/ring-104) instead of the [Hornet Ring](db:rings/ring-117): you can't count on stabs here.
::::

::::note{#lords-blade-note-28-dark-sun-gwyndolin for=28-dark-sun-gwyndolin}
**Charcoal Pine Resin** on the Uchigatana.
::::

::::note{#lords-blade-note-28-dark-sun-prince for=28-dark-sun-prince}
**Charcoal Pine Resin** on the Uchigatana.
::::

::::note{#lords-blade-note-29-four-kings-prep for=29-four-kings-prep}
Second slot: the [Cloranthy Ring](db:rings/ring-104). The [Hornet Ring](db:rings/ring-117) does nothing to the Kings, and the [Ring of Favor and Protection](db:rings/ring-143) waits until you are out of here.
::::

::::note{#lords-blade-note-29-four-kings-boss for=29-four-kings-boss}
**Gold Pine Resin** on the Uchigatana, both hands.
::::

::::note{#lords-blade-note-29-four-kings-leave for=29-four-kings-leave}
You are out of the dark. Wear the [Hornet Ring](db:rings/ring-117) and the [Ring of Favor and Protection](db:rings/ring-143) from now on, and never take the second one off.
::::

::::note{#lords-blade-note-30-catacombs-black-knight for=30-catacombs-black-knight}
No backstab here. **Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-30-catacombs-pinwheel for=30-catacombs-pinwheel}
**Gold Pine Resin** on the Uchigatana.
::::

::::note{#lords-blade-note-31-tomb-rescue for=31-tomb-rescue}
Both guards can be stabbed. Wear the [Hornet Ring](db:rings/ring-117), and kill the healer first if he turns his back.
::::

::::note{#lords-blade-note-31-tomb-leeroy for=31-tomb-leeroy}
He can be stabbed in the back. Knife and [Hornet Ring](db:rings/ring-117).
::::

::::note{#lords-blade-note-32-oolacile-golem for=32-oolacile-golem}
**Gold Pine Resin** on the Uchigatana.
::::

::::note{#lords-blade-note-32-oolacile-guardian for=32-oolacile-guardian}
Plain **Uchigatana**, both hands. It can bleed, and no resin helps.
::::

::::note{#lords-blade-note-32-oolacile-elizabeth for=32-oolacile-elizabeth}
She also sells six **Gold Pine Resins**, 1,000 each. Buy them for the Uchigatana.
::::

::::note{#lords-blade-note-33-artorias-boss for=33-artorias-boss}
He can't bleed and shrugs off part of each slash. Your **Uchigatana** at the highest level you can pay for, no resin.

:::plan
You roll well, so use that: only one or two cuts after the last slam.
:::
::::

::::note{#lords-blade-note-33-artorias-soul for=33-artorias-soul}
You have traded the soul to Ciaran already. Tick this off.
::::

::::note{#lords-blade-note-34-township-chester for=34-township-chester}
He can be stabbed and parried. Wear the [Hornet Ring](db:rings/ring-117), and wait for him behind a corner.
::::

::::note{#lords-blade-note-35-manus-ring for=35-manus-ring}
If you wear the [Ring of Favor and Protection](db:rings/ring-143), this ring goes in the **other** slot. Take the [Hornet Ring](db:rings/ring-117) off for it.
::::

::::note{#lords-blade-note-35-manus-boss for=35-manus-boss}
Plain **Uchigatana**. No bleeding, no resin.
::::

::::note{#lords-blade-note-36-kalameet-boss for=36-kalameet-boss}
Plain **Uchigatana**. No resin. Take the [Cloranthy Ring](db:rings/ring-104) instead of the [Hornet Ring](db:rings/ring-117).
::::

::::note{#lords-blade-note-37-dream-manus-fight for=37-dream-manus-fight}
Plain **Uchigatana**, and the [Cloranthy Ring](db:rings/ring-104) if the dark lets you choose. Neither of them can be stabbed or bleeds.
::::

::::note{#lords-blade-note-39-archives-shelves for=39-archives-shelves}
Keep the **Twinkling Titanite** from here and the book rooms for the Dark Silver Tracer.
::::

::::note{#lords-blade-note-39-archives-grisial for=39-archives-grisial}
A good target for the **Dark Silver Tracer**.
::::

::::note{#lords-blade-note-40-seath-boss for=40-seath-boss}
**Gold** or **Charcoal Pine Resin** on the Uchigatana.
::::

::::note{#lords-blade-note-41-nito-boss for=41-nito-boss}
**Charcoal Pine Resin** on the Uchigatana.
::::

::::note{#lords-blade-note-42-demon-ruins-firesage for=42-demon-ruins-firesage}
**Uchigatana** with Gold Pine Resin. Slashes and lightning are both its weak sides, and it bleeds quickly.
::::

::::note{#lords-blade-note-42-demon-ruins-centipede for=42-demon-ruins-centipede}
**Uchigatana**. The ring from this place goes in the slot of the [Hornet Ring](db:rings/ring-117).
::::

::::note{#lords-blade-note-43-izalith-bed for=43-izalith-bed}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-44-ash-lake-2-havel for=44-ash-lake-2-havel}
Stab him in the back with the **Dark Silver Tracer** and the [Hornet Ring](db:rings/ring-117).
::::

::::note{#lords-blade-note-45-kiln-farm-knights for=45-kiln-farm-knights}
No stabs on these. **Uchigatana** in both hands. The Gold Serpent Ring goes in the slot of the [Hornet Ring](db:rings/ring-117).
::::

::::note{#lords-blade-note-46-smithing-1-clubs for=46-smithing-1-clubs}
You don't need the **Dagger** for this run's sword. Buy it anyway, or in the next run: it has to be at +0.
::::

::::note{#lords-blade-note-46-smithing-1-cursed-sword for=46-smithing-1-cursed-sword}
Skip this. You gave the soul away, and the next run's soul makes the sword.
::::

::::note{#lords-blade-note-46-smithing-1-strongest for=46-smithing-1-strongest}
Take the **Uchigatana**.
::::

::::note{#lords-blade-note-49-gwyn-prepare for=49-gwyn-prepare}
Take the [Hornet Ring](db:rings/ring-117) off: the first enemy can't be riposted. The [Cloranthy Ring](db:rings/ring-104) is better. Bring **Charcoal** resin for the first fight and **Gold** for the second.
::::

::::note{#lords-blade-note-49-gwyn-boss for=49-gwyn-boss}
**Charcoal Pine Resin** on the Uchigatana.

:::plan
You can parry him with the Target Shield. Follow with two normal cuts, not with a stab.
:::
::::

::::note{#lords-blade-note-49-gwyn-oscar for=49-gwyn-oscar}
**Gold Pine Resin** on the Uchigatana.
::::

::::note{#lords-blade-note-50-dream-gwyn-boss for=50-dream-gwyn-boss}
**Charcoal Pine Resin** on the Uchigatana, one for each stage.
::::

::::note{#lords-blade-note-50-dream-gwyn-trinket for=50-dream-gwyn-trinket}
Before you use it, buy about 10 **Charcoal Pine Resins** from the female merchant. You can't reach her at the start of the next run.
::::

::::note{#lords-blade-note-51-r2-bell-asylum-demon for=51-r2-bell-asylum-demon}
**Uchigatana**. It bleeds quickly.
::::

::::note{#lords-blade-note-51-r2-bell-stray for=51-r2-bell-stray}
**Uchigatana** with Gold Pine Resin. Slashes hurt it more, and it bleeds quickly.
::::

::::note{#lords-blade-note-51-r2-bell-coins for=51-r2-bell-coins}
Buy a **Dagger** for 300 here if you have none at **+0**. You forge your last rare sword with it.
::::

::::note{#lords-blade-note-51-r2-bell-gargoyles for=51-r2-bell-gargoyles}
**Uchigatana** with Charcoal Pine Resin.
::::

::::note{#lords-blade-note-52-r2-darkroot-butterfly for=52-r2-darkroot-butterfly}
**Uchigatana** with Charcoal Pine Resin.
::::

::::note{#lords-blade-note-52-r2-darkroot-sif for=52-r2-darkroot-sif}
**Uchigatana** with Charcoal Pine Resin, in short cuts once Oscar is there.
::::

::::note{#lords-blade-note-53-r2-depths-quelaag for=53-r2-depths-quelaag}
**Uchigatana** with Gold Pine Resin. Stab the sister with the Dark Silver Tracer.
::::

::::note{#lords-blade-note-55-r2-sens-golem for=55-r2-sens-golem}
Its armour halves slashes. A **Gold Pine Resin** on the Uchigatana gets through.
::::

::::note{#lords-blade-note-56-r2-anor-londo-pair for=56-r2-anor-londo-pair}
**Uchigatana** with Gold Pine Resin on the big one. On the other, who then grows, use it plain: lightning does nothing to him.
::::

::::note{#lords-blade-note-56-r2-anor-londo-forge for=56-r2-anor-londo-forge}
One of these needs a katana at **+0**. Use the Iaito or a second Uchigatana, never your own.
::::

::::note{#lords-blade-note-57-r2-painted-priscilla for=57-r2-painted-priscilla}
**Uchigatana** with Charcoal Pine Resin.
::::

::::note{#lords-blade-note-58-r2-oolacile-1-guardians for=58-r2-oolacile-1-guardians}
Plain **Uchigatana**.
::::

::::note{#lords-blade-note-58-r2-oolacile-1-artorias for=58-r2-oolacile-1-artorias}
Plain **Uchigatana**. **Keep the soul**: you forge the Cursed Greatsword with it.
::::

::::note{#lords-blade-note-58-r2-oolacile-1-ciaran for=58-r2-oolacile-1-ciaran}
Skip this. You own her blades, and you need the soul for the sword.
::::

::::note{#lords-blade-note-59-r2-oolacile-2-kalameet for=59-r2-oolacile-2-kalameet}
Plain **Uchigatana**, and the [Cloranthy Ring](db:rings/ring-104).
::::

::::note{#lords-blade-note-59-r2-oolacile-2-manus for=59-r2-oolacile-2-manus}
Plain **Uchigatana**.
::::

::::note{#lords-blade-note-60-r2-tomb-pinwheel for=60-r2-tomb-pinwheel}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-60-r2-tomb-taron for=60-r2-tomb-taron}
He can be stabbed in the back. **Dark Silver Tracer** and the [Hornet Ring](db:rings/ring-117).
::::

::::note{#lords-blade-note-61-r2-kings-gwyndolin for=61-r2-kings-gwyndolin}
**Uchigatana** with Charcoal Pine Resin. The Darkmoon Seance Ring goes in the slot of the [Hornet Ring](db:rings/ring-117).
::::

::::note{#lords-blade-note-61-r2-kings-way for=61-r2-kings-way}
The ring against the dark goes in the slot of the [Hornet Ring](db:rings/ring-117). The [Ring of Favor and Protection](db:rings/ring-143) stays on.
::::

::::note{#lords-blade-note-61-r2-kings-boss for=61-r2-kings-boss}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-62-r2-seath-boss for=62-r2-seath-boss}
**Uchigatana** with Gold or Charcoal Pine Resin.
::::

::::note{#lords-blade-note-63-r2-izalith-firesage for=63-r2-izalith-firesage}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-63-r2-izalith-sisters for=63-r2-izalith-sisters}
**Uchigatana** with Gold Pine Resin. Slashes and lightning hurt both.
::::

::::note{#lords-blade-note-64-r2-nito-boss for=64-r2-nito-boss}
**Uchigatana** with Charcoal Pine Resin.
::::

::::note{#lords-blade-note-65-r2-end-gwyn for=65-r2-end-gwyn}
**Charcoal** for the first fight, **Gold** for the second. The [Hornet Ring](db:rings/ring-117) stays in the bag.
::::

::::note{#lords-blade-note-65-r2-end-honor for=65-r2-end-honor}
Your list has the **Cursed Greatsword** only if you forged it in this run. If not, do that at the Giant Blacksmith first.
::::

::::note{#lords-blade-note-66-r3-bell-stray for=66-r3-bell-stray}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-68-r3-sens-golem for=68-r3-sens-golem}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-69-r3-dark-city-gwyndolin for=69-r3-dark-city-gwyndolin}
**Uchigatana** with Charcoal Pine Resin.
::::

::::note{#lords-blade-note-69-r3-dark-city-smough for=69-r3-dark-city-smough}
**Uchigatana** with Charcoal Pine Resin.
::::

::::note{#lords-blade-note-71-r3-oolacile-guardian for=71-r3-oolacile-guardian}
Plain **Uchigatana**.
::::

::::note{#lords-blade-note-71-r3-oolacile-artorias for=71-r3-oolacile-artorias}
Plain **Uchigatana**.
::::

::::note{#lords-blade-note-72-r3-archives-quelaag for=72-r3-archives-quelaag}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-73-r3-lords-1-seath for=73-r3-lords-1-seath}
**Uchigatana** with Gold or Charcoal Pine Resin.
::::

::::note{#lords-blade-note-73-r3-lords-1-abyss for=73-r3-lords-1-abyss}
The **Abyss Greatsword** in the left hand takes the place of your Target Shield. You don't need the shield there: the Kings can't be riposted.
::::

::::note{#lords-blade-note-73-r3-lords-1-kings for=73-r3-lords-1-kings}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-75-r3-lords-3-firesage for=75-r3-lords-3-firesage}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-75-r3-lords-3-twins for=75-r3-lords-3-twins}
**Uchigatana** with Gold Pine Resin.
::::

::::note{#lords-blade-note-76-r3-gwyn-gwyn for=76-r3-gwyn-gwyn}
**Uchigatana** with Charcoal Pine Resin.
::::

::::note{#lords-blade-note-76-r3-gwyn-oscar for=76-r3-gwyn-oscar}
**Uchigatana** with Gold Pine Resin.
::::

:::step{#lords-blade-parry kind=prep priority=recommended est=10m after=03-upper-burg-bonfire before=04-parish grants="Parries you can count on, for the rest of the game" ifSkipped="Live off backstabs, and practise later"}
### Practise parries on the Burg's hollows
1. Spend your souls, then rest at the bonfire.
2. Lure one hollow with a sword away from the others. Hold the **Target Shield**.
3. Lock on and wait. Press **LT** when its weapon starts to come at you, not when it lifts it.
4. When it reels, step in and press **RB**.
5. Rest to bring them back, and repeat.

Always late? Press as the arm moves. Always early? Let it move first.

Done when: you've landed **3** ripostes in a row, or 10 minutes are up.
:::

:::step{#lords-blade-uchigatana kind=collect priority=recommended est=4m after=26-sif-stock before=26-sif-guard grants="A fast, bleeding blade for bosses you can't stab" ifSkipped="Use the Iaito, or keep the Drake Sword"}
### Buy an Uchigatana from Shiva
Shiva stops selling as soon as you attack his guard, which is the next step.

1. Buy the **Uchigatana** for **5,000** souls.
2. Give it your next shards. It needs 14 Dexterity, and 10 Strength if you hold it in both hands.
3. If you didn't take the **Iaito** in Blighttown, buy a second Uchigatana. A boss soul needs a katana at +0 in the next run.

Done when: you have the **Uchigatana**.
:::

:::step{#lords-blade-ciaran kind=unlock priority=recommended est=6m after=33-artorias-boss before=33-artorias-soul grants="The Dark Silver Tracer and the Gold Tracer, a whole run early" ifSkipped="You get the two blades in the second run, as the route plans it"}
### Trade the soul to Ciaran now
The next route step tells you to keep this soul. You do it the other way round: the blades now, the sword in the second run. Nothing is lost, because each run has one of these souls.

1. Don't use the **Soul of Artorias**. Rest at the bonfire.
2. Come back to the arena. **Ciaran** kneels by a grave. Never attack her.
3. Talk to her and give her the soul.
4. Both Tracers need **25** Dexterity.
5. Tick off the route's next step. In the smithing part, skip the Cursed Greatsword: that step says so too.

Done when: you have the **Dark Silver Tracer** and the **Gold Tracer**.
:::

:::step{#lords-blade-tracer kind=prep priority=recommended est=5m after=34-township-bonfire before=35-manus grants="Much harder stabs" ifSkipped="The Bandit's Knife +10 still does the job"}
### Raise the Dark Silver Tracer
1. Count your **Twinkling Titanite**. One Tracer takes 1, 1, 2, 2 and then 4: **10** for +5.
2. If you own a **Weapon Smithbox**, try it at the bonfire. Otherwise do this at your next visit to a smith.
3. With 4 pieces it reaches **+3**. That is enough for now.
4. The **Giant Blacksmith** in Anor Londo sells more for 8,000 souls each. The Gold Tracer comes second.

Done when: the dark blade has all the **Twinkling Titanite** you can spare.
:::

:::step{#lords-blade-cursed-sword kind=unlock priority=required est=4m after=61-r2-kings-forge before=61-r2-kings-frampt grants="The Cursed Greatsword of Artorias, one of the 47 rare weapons" ifSkipped="Knight's Honor stays locked until you forge it"}
### Forge the Cursed Greatsword now
You gave the first soul away. This run's soul makes the sword. In this run you **kept** it when Ciaran asked.

1. Bring the **Soul of Artorias**, **5,000 souls** and a **+0 Dagger**.
2. Ask the **Giant Blacksmith** for the [Cursed Greatsword of Artorias](db:rare-weapons/rare-311000).
3. No Dagger? The Burg merchant sells one for 300 souls. You come back to this smith at the end of the run.

Done when: you have the **Cursed Greatsword of Artorias**.
:::
