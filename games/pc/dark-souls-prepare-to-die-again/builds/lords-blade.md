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
      - { stage: late, item: "The same two. [Fragile Crystal Ring](db:rings/ring-153) instead of the Hornet Ring for big bosses", via: "step:40-seath-garden", fallback: "Hornet Ring" }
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

::::bracket{#lords-blade-b-05-20 stage=early levels="5–20"}
- **Attributes:** Strength 10 and Dexterity 16 for the Drake Sword. Then Vitality 15, Endurance 15, Dexterity 18.
- **Gear check:** the knife at +3 or better, the Drake Sword, and a fast roll.
::::

::::bracket{#lords-blade-b-21-45 stage=early levels="21–45"}
- **Attributes:** Vitality 24, Endurance 22, Dexterity **25**, Strength 12.
- **Gear check:** the knife at +5 or better. It is still your sharpest dagger.
::::

::::bracket{#lords-blade-b-46-70 stage=mid levels="46–70"}
- **Attributes:** Vitality 32, Dexterity 35, Endurance 29.
- **Gear check:** the Hornet Ring on, the Uchigatana bought and at +5 or better.
::::

::::bracket{#lords-blade-b-71-95 stage=late levels="71–95"}
- **Attributes:** Dexterity 45, Vitality 38, Endurance 36, Strength 14 for the Uchigatana in one hand.
- **Gear check:** the Dark Silver Tracer at +3 or better, the Uchigatana at +10.
::::

::::bracket{#lords-blade-b-96-120 stage=late levels="96 and up"}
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
- **Equip if found:** Iaito (Blighttown), if you have 14 Strength, or 10 in both hands, and 20 Dexterity.
- **Swap when:** a katana is at +5. It takes resins and grows with your Dexterity; the Drake Sword doesn't.
::::

::::loot{#lords-blade-loot-3 from=26-sif to=32-oolacile}
- **Look for:** Twinkling Titanite. Keep all of it for the Tracers.
- **Equip if found:** [Hornet Ring](db:rings/ring-117), Uchigatana (Shiva), [Ring of Favor and Protection](db:rings/ring-143).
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
