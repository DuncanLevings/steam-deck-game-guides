---
id: lords-blade
title: "Lord's Blade"
summary: "Quick daggers that kill from behind or after a parry, and a longer blade for everything too big to stab."
sources:
  - { title: "Own design from the game's data. Not a published build and not play-tested", url: "https://store.steampowered.com/app/211420/" }
stages:
  - { id: early, title: "Thief's knife",  from: "level 5" }
  - { id: mid,   title: "Hornet's sting", from: "level 46" }
  - { id: late,  title: "The Tracers",    from: "level 81" }
goals:
  - id: lords-blade-hornet
    kind: item
    target: "[Hornet Ring](db:rings/ring-117)"
    by: "12-sens-fortress"
    unlocks: "30% more damage on every backstab and riposte"
  - id: lords-blade-faith
    kind: other
    target: "Faith 25"
    by: "29-spell-shopping-sunlight"
    unlocks: "The Warriors of Sunlight, which the shared route asks of everybody"
  - id: lords-blade-tracers-goal
    kind: item
    target: "Dark Silver Tracer and Gold Tracer (both 25 Dexterity)"
    by: "31-township"
    unlocks: "The best dagger for stabs, and a fast bleeding sword"
    steps: [lords-blade-tracers, lords-blade-twinkling]
gear:
  - slot: Dagger
    tiers:
      - { stage: early, item: "Bandit's Knife (6 Strength, 12 Dexterity)", via: "You start with it as a Thief", fallback: "A Dagger from the male Undead Merchant, 300 souls" }
      - { stage: mid, item: "Bandit's Knife +10. [Priscilla's Dagger](db:rare-weapons/rare-104000) (20 Dexterity) for big enemies that bleed", via: "step:lords-blade-knife", fallback: "The knife at the highest level you can pay for" }
      - { stage: late, item: "Dark Silver Tracer (6 Strength, 25 Dexterity)", via: "step:lords-blade-tracers", fallback: "Keep the Bandit's Knife" }
  - slot: Boss weapon
    tiers:
      - { stage: early, item: "[Drake Sword](db:rare-weapons/rare-211000), held in both hands", via: "step:03-undead-burg-drake", fallback: "Bandit's Knife with a resin on it" }
      - { stage: mid, item: "Uchigatana (14 Strength, 14 Dexterity), raised to +10", via: "step:lords-blade-uchigatana", fallback: "Estoc from [New Londo](step:02-firelink-newlondo), 10 Strength and 12 Dexterity" }
      - { stage: late, item: "Uchigatana +15 with a resin, or the Gold Tracer (9 Strength, 25 Dexterity)", via: "step:35-smithing-1-strongest", fallback: "Uchigatana +10" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Target Shield for parries, and a Heater Shield to block bosses", via: "You start with the first. The second is in [this step](step:03-undead-burg-merchant)", fallback: "Any small shield, and any that blocks 100% physical" }
      - { stage: mid, item: "Target Shield, with the Grass Crest Shield on your back", via: "step:11-forest-hunt-basin", fallback: "Target Shield alone" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Thief Mask and Black Leather set, 9.1 weight in all", via: "You start in it", fallback: "Any set that keeps your fast roll" }
      - { stage: late, item: "Gold-Hemmed set: the same weight, better armour and far more fire defence", via: "step:27-demon-ruins-ceaseless", fallback: "Black Leather set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Wolf Ring](db:rings/ring-146) and [Blue Tearstone Ring](db:rings/ring-147)", via: "step:05-darkroot-garden-wolf", fallback: "Whatever you find first" }
      - { stage: mid, item: "[Hornet Ring](db:rings/ring-117) and [Dark Wood Grain Ring](db:rings/ring-128), then [Ring of Favor and Protection](db:rings/ring-143), never taken off", via: "step:11-forest-hunt-sif", fallback: "Hornet Ring and Wolf Ring" }
---

::::play{#lords-blade-play}
- **The idea:** get behind an enemy, or parry it, and end the fight with one stab. Start as a **Thief**. You already own the Master Key, so take **Black Firebombs** as your gift.
- **Hotbar:** dagger in the right hand, small shield in the left. The boss weapon and the blocking shield take the second slots. Estus first in the items.
- **Positioning and defence:** stay under a quarter of your carry weight for the fast roll. Parry with L2, and roll what you can't parry.
- **Watch out for:** both slots of each hand count as weight, so keep the boss weapon in the bag until you need it. Your armour never stops a stagger: fight one enemy at a time.
::::

::::play{#lords-blade-play-early stage=early}
- **Hotbar:** Bandit's Knife and Target Shield. Swap to the Drake Sword and Heater Shield for bosses.
- **In a fight:** circle to the enemy's back while it recovers and press R1. On slow, single swings, parry and riposte instead. Walk off while it gets up, then do it again.
- **Bosses:** big ones can't be parried or stabbed in the back. Hold the Drake Sword in both hands, hit twice after each attack, and step out. It can't take a resin; the knife can.
- **Watch out for:** the knife also fills a bleed bar. Against the big boss of the Depths and the one before the second bell, a knife with Gold Pine Resin works well.
::::

::::play{#lords-blade-play-mid stage=mid}
- **Hotbar:** Bandit's Knife on the right, Target Shield on the left, and the Hornet Ring on. Put the Uchigatana in the second right slot before a boss.
- **In a fight:** every human-sized knight here can be stabbed from behind. The Silver Knights and Black Knights are your best targets. For crowds, back into a doorway and let them come one by one.
- **Bosses:** Uchigatana in both hands, with Gold or Charcoal Pine Resin picked from [the boss list](db:bosses). Swap the Hornet Ring for the Wolf Ring: it does nothing here.
- **Watch out for:** the iron golem, the ghostly kings, the lord of the graves and the white dragon don't bleed. Use a resin there and leave Priscilla's Dagger in the bag.
::::

::::play{#lords-blade-play-late stage=late}
- **Hotbar:** Dark Silver Tracer and Gold Tracer on the right. For bosses, the Uchigatana takes the Gold Tracer's place.
- **In a fight:** the Dark Silver Tracer for stabs and ripostes, the Gold Tracer in the open.
- **Bosses:** the last boss of a playthrough **can** be parried, so wear the Hornet Ring and use the Dark Silver Tracer. For all the others, use the Uchigatana with a resin. The Tracers can't take one.
- **Watch out for:** the two great bosses of the DLC never bleed. Priscilla's Dagger is for big beasts and demons: when their bar fills, it takes the largest share of health of all your weapons.
::::

::::bracket{#lords-blade-b-05-20 stage=early levels="5–20" after=04-undead-parish}
- **Attributes:** Strength **11**, for the Drake Sword in both hands. Then Vitality 16 and Endurance 15. Your Dexterity of 15 is enough for now.
- **Gear check:** the knife at +3 or better, the Drake Sword, a parrying shield and a 100% shield.
::::

::::bracket{#lords-blade-b-21-45 stage=early levels="21–45" after=11-forest-hunt}
- **Attributes:** Vitality 22, Endurance 22, Strength **14** for the Uchigatana, Dexterity 24.
- **Gear check:** the knife at +5, the Uchigatana bought, and the Hornet Ring on.
::::

::::bracket{#lords-blade-b-46-62 stage=mid levels="46–62" after=16-ornstein-smough}
- **Attributes:** Dexterity 30, Vitality 28, Endurance 27.
- **Gear check:** knife and Uchigatana both at +10, and a fast roll with the knife in hand.
::::

::::bracket{#lords-blade-b-63-80 stage=mid levels="63–80" after=29-spell-shopping}
- **Attributes:** Faith **25** first: the shared route needs it for one covenant, and it costs you 14 levels. Then Dexterity 34.
- **Gear check:** Ring of Favor and Protection on. Every plain Titanite Slab still in your bag.
::::

::::bracket{#lords-blade-b-81-95 stage=late levels="81–95" after=41-ng1-swamp}
- **Attributes:** Dexterity 40, Vitality 34, Endurance 30.
- **Gear check:** both Tracers, with the dark one at +3 or better, and the Uchigatana at +15 after the smithing phases.
::::

::::bracket{#lords-blade-b-96-120 stage=late levels="96 and up" after=47-gwyn-2}
- **Attributes:** Vitality 40, Endurance 36. Then Dexterity 45, Endurance 40 and Vitality 44.
- **Gear check:** the Dark Silver Tracer at +5, the Uchigatana at +15, and still a fast roll.
::::

::::loot{#lords-blade-loot-1 from=00-setup to=04-undead-parish}
- **Look for:** Titanite Shards. All of them go into the knife.
- **Equip if found:** Heater Shield (merchant), [Drake Sword](db:rare-weapons/rare-211000) (dragon bridge), [Blue Tearstone Ring](db:rings/ring-147) (Undead Burg).
- **Swap when:** a boss is too big to stab. Take the Drake Sword out, then put it away again.
::::

::::loot{#lords-blade-loot-2 from=05-darkroot-garden to=10-quelaag}
- **Look for:** resins, and Large Titanite Shards to save for the Uchigatana.
- **Equip if found:** [Wolf Ring](db:rings/ring-146) (Darkroot). A second Target Shield and Black Leather set lie in the Lower Undead Burg, if you lost yours.
- **Swap when:** nothing beats the knife yet. The Iaito in Blighttown (14 Strength, 20 Dexterity) can do the Uchigatana's job if you make the jump.
::::

::::loot{#lords-blade-loot-3 from=11-forest-hunt to=14-anor-londo-2}
- **Look for:** Large Titanite Shards, for two weapons this time.
- **Equip if found:** [Hornet Ring](db:rings/ring-117) (behind the great grave), [Dark Wood Grain Ring](db:rings/ring-128) (Shiva's guard), Uchigatana (Shiva), Grass Crest Shield (basin).
- **Swap when:** the Uchigatana is at +5. It then hits about as hard as the Drake Sword, takes resins and keeps growing.
::::

::::loot{#lords-blade-loot-4 from=15-painted-world to=22-ash-lake}
- **Look for:** Dragon Scales, if you want to raise the painting's dagger. It takes 10 for +5.
- **Equip if found:** [Priscilla's Dagger](db:rare-weapons/rare-104000) (Painted World), [Ring of Favor and Protection](db:rings/ring-143) (Lautrec), [Cloranthy Ring](db:rings/ring-104) (Ash Lake).
- **Swap when:** a big enemy bleeds. Against anything you can stab in the back, the Bandit's Knife stays better: the painting's dagger has no bonus for it.
::::

::::loot{#lords-blade-loot-5 from=23-souvenirs-1 to=29-spell-shopping}
- **Look for:** Twinkling Titanite. Keep all of it for the Tracers.
- **Equip if found:** Gold-Hemmed set (the first fire boss below the second bell).
- **Swap when:** never, for the dagger. Your next one comes from the DLC.
::::

::::loot{#lords-blade-loot-6 from=30-royal-wood to=38-gwyn-1}
- **Look for:** the Soul of Artorias, and more Twinkling Titanite.
- **Equip if found:** Dark Silver Tracer and Gold Tracer (Ciaran).
- **Swap when:** the Dark Silver Tracer is at +2. Before that, your knife at +10 stabs about as hard. The Gold Tracer passes an Uchigatana +10 at +3.
::::

::::loot{#lords-blade-loot-7 from=39-ng1-bells to=51-the-dark-soul}
- **Look for:** Twinkling Titanite, until both Tracers are at +5.
- **Equip if found:** nothing new. Boss weapons go into your bag for the achievement.
- **Swap when:** a spare weapon at +10 is waiting for the forge. Never hand over the Uchigatana you fight with.
::::

::::note{#lords-blade-note-taurus for=03-undead-burg-taurus}
Put the resin on the **Bandit's Knife**. You don't have the Drake Sword yet.
::::

::::note{#lords-blade-note-shards for=04-undead-parish-andre}
Every shard goes into the **Bandit's Knife**.
::::

::::note{#lords-blade-note-gargoyles for=04-undead-parish-gargoyles}
**Drake Sword** in both hands. It takes no resin, so keep yours.
::::

::::note{#lords-blade-note-capra for=06-lower-burg-capra}
Enter with the **Heater Shield**, not the Target Shield. Then the **Drake Sword** in both hands.
::::

::::note{#lords-blade-note-charcoal for=06-lower-burg-shortcut}
The merchant in the tunnel sells **Charcoal Pine Resin** for 500. Buy three. It adds about half as much as Gold, so use it where lightning is no good.
::::

::::note{#lords-blade-note-gaping for=07-depths-gaping}
**Bandit's Knife** with **Gold Pine Resin**: this one bleeds easily. The Drake Sword reaches further, so use it on the tail if you can't get close.
::::

::::note{#lords-blade-note-large-shards for=07-depths-upgrade}
Stop the knife at **+5**. Save the Large Titanite Shards for the Uchigatana.
::::

::::note{#lords-blade-note-iaito for=09-blighttown-iaito}
With 20 Dexterity, the **Iaito** is worth the jump. It does the same job as the Uchigatana you buy later for 5,000 souls.
::::

::::note{#lords-blade-note-quelaag for=10-quelaag-boss}
**Bandit's Knife** with **Gold Pine Resin**. She bleeds easily. No Charcoal here.
::::

::::note{#lords-blade-note-sif for=11-forest-hunt-sif}
**Bandit's Knife** with **Charcoal Pine Resin**, or the Drake Sword without one. Put the **Hornet Ring** on as soon as you have it.
::::

::::note{#lords-blade-note-golem for=12-sens-fortress-golem}
He doesn't bleed. **Uchigatana** with **Gold Pine Resin** if you have one left. Wolf Ring instead of the Hornet Ring.
::::

::::note{#lords-blade-note-smith for=14-anor-londo-2-smith}
Bring the **Uchigatana** to +10 here. The knife comes next.
::::

::::note{#lords-blade-note-silver-knights for=14-anor-londo-2-knights}
Wear the **Hornet Ring** beside the serpent ring. These knights are your best targets for stabs from behind.
::::

::::note{#lords-blade-note-priscilla for=15-painted-world-priscilla}
**Uchigatana** with **Charcoal Pine Resin**. She bleeds easily. The dagger from her tail is a strong weapon for you.
::::

::::note{#lords-blade-note-pair for=16-ornstein-smough-boss}
**Uchigatana** with **Charcoal Pine Resin**, not Gold. The big one bleeds easily: once he's alone, bring **Priscilla's Dagger**. Wolf Ring instead of the Hornet Ring.
::::

::::note{#lords-blade-note-favor for=16-ornstein-smough-lautrec}
Wear the **Ring of Favor and Protection** from now on and never take it off. Change only the other ring: Hornet for knights, Wolf for bosses.
::::

::::note{#lords-blade-note-kings for=18-four-kings-boss}
They don't bleed. **Uchigatana** in both hands, with **Gold Pine Resin** if you have one. Your Ring of Favor and Protection stays on; the Covenant ring takes the other place.
::::

::::note{#lords-blade-note-chunks for=19-catacombs-divine}
Plain **Titanite Chunks** go into the Uchigatana, not the knife.
::::

::::note{#lords-blade-note-leeroy for=20-tomb-of-giants-leeroy}
**Hornet Ring** and the Bandit's Knife. He's your size, so you can stab him from behind.
::::

::::note{#lords-blade-note-nito for=21-nito-boss}
He doesn't bleed. **Uchigatana** with **Charcoal Pine Resin**, and the divine weapon for the skeletons.
::::

::::note{#lords-blade-note-twinkling for=22-ash-lake-fog}
Leave one **Bloodred**, one **Purple** and one **Blooming Purple Moss Clump** too. That makes **4 Twinkling Titanite** for the blades you get later.
::::

::::note{#lords-blade-note-seath for=25-seath-boss}
He doesn't bleed. **Uchigatana** for the tail and the body, with either resin.
::::

::::note{#lords-blade-note-gwyndolin for=26-souvenirs-2-gwyndolin}
**Uchigatana** with **Charcoal Pine Resin**. He resists lightning.
::::

::::note{#lords-blade-note-ceaseless for=27-demon-ruins-ceaseless}
**Uchigatana**, no Charcoal: fire does nothing. He doesn't bleed either.
::::

::::note{#lords-blade-note-firesage for=27-demon-ruins-firesage}
**Priscilla's Dagger**. This demon starts to bleed after a few hits.
::::

::::note{#lords-blade-note-centipede for=27-demon-ruins-centipede}
**Uchigatana**, with Gold Pine Resin or none. Never Charcoal.
::::

::::note{#lords-blade-note-spare-katana for=29-spell-shopping-shiva}
This **Uchigatana** is a spare for the forge. Don't mix it up with your own.
::::

::::note{#lords-blade-note-faith for=29-spell-shopping-sunlight}
Put your levels into **Faith** before any more Dexterity. You need all of it here.
::::

::::note{#lords-blade-note-guardian for=30-royal-wood-guardian}
**Priscilla's Dagger**: it bleeds easily and resists every element.
::::

::::note{#lords-blade-note-gold-resin for=30-royal-wood-elizabeth}
Buy her **6 Gold Pine Resin** (1,000 each). Don't spend them on the bosses down here, who all resist it. They're for the next playthrough.
::::

::::note{#lords-blade-note-artorias for=30-royal-wood-artorias}
He never bleeds, and resins do little. **Uchigatana** in both hands. **Keep his soul:** it buys your two best blades right after this.
::::

::::note{#lords-blade-note-manus for=32-manus-boss}
He never bleeds and resists every element. Use the plain **Uchigatana**.
::::

::::note{#lords-blade-note-kalameet for=33-kalameet-boss}
**Uchigatana**. He can bleed, but it takes very long, so don't count on it.
::::

::::note{#lords-blade-note-stray for=34-kiln-knights-stray}
**Priscilla's Dagger**. The big demon bleeds after a few hits.
::::

::::note{#lords-blade-note-black-knights for=34-kiln-knights-farm}
Your best farm: parry or stab from behind with the **Dark Silver Tracer**. Wear the **Hornet Ring** if the serpent ring isn't enough to keep you alive.
::::

::::note{#lords-blade-note-gwyn for=38-gwyn-1-boss}
Your one boss for the small blade. **Dark Silver Tracer**, **Target Shield**, **Hornet Ring**.

:::plan
Wait for the leap: it's the slowest move. Parry, stab once, step back.
:::
::::

::::note{#lords-blade-note-ng1-taurus for=39-ng1-bells-taurus}
**Uchigatana +15**. On the way, the chest in the locked house has **3 Gold Pine Resin** again. Your Master Key opens the door.
::::

::::note{#lords-blade-note-ng1-quelaag for=41-ng1-swamp-quelaag}
**Uchigatana** with **Gold Pine Resin**, or **Priscilla's Dagger** for the bleed.
::::

::::note{#lords-blade-note-ng1-golem for=42-ng1-anor-londo-golem}
No bleed. **Uchigatana** with **Gold Pine Resin**.
::::

::::note{#lords-blade-note-ng1-pair for=42-ng1-anor-londo-pair}
**Priscilla's Dagger**, or the Uchigatana with Gold Pine Resin, for the big one. Then **Charcoal** for the giant: lightning does nothing to him.
::::

::::note{#lords-blade-note-ng1-kings for=44-ng1-kings-seath-kings}
No bleed. **Uchigatana** with **Gold Pine Resin** just before you jump.
::::

::::note{#lords-blade-note-ng1-firesage for=45-ng1-izalith-firesage}
**Priscilla's Dagger** again.
::::

::::note{#lords-blade-note-ng1-forge for=46-boss-weapons-2-forge}
Hand over the **spare** Uchigatana at +10, not your own.
::::

::::note{#lords-blade-note-ng1-gwyn for=47-gwyn-2-boss}
**Dark Silver Tracer**, **Target Shield** and **Hornet Ring** again.
::::

:::step{#lords-blade-parry kind=prep priority=recommended est=10m after=03-undead-burg-bonfire before=03-undead-burg-houses grants="Parries you can count on, for the rest of the game" ifSkipped="Live off backstabs, and practise later"}
### Practise parries on the town's hollows
1. Spend your souls, then rest at the Undead Burg bonfire.
2. Lure one hollow with a sword away from the others. Hold the **Target Shield**.
3. Lock on and wait. Press **L2** when its weapon starts to come at you, not when it lifts it.
4. When it reels, step in and press **R1**.
5. Rest to bring them back, and repeat.

If you're always late, press as the arm moves. If you're always early, let it move first.

Done when: you've landed **3** ripostes in a row, or 10 minutes are up.
:::

:::step{#lords-blade-uchigatana kind=collect priority=recommended est=12m after=11-forest-hunt-guard before=12-sens-fortress grants="A fast, bleeding blade for bosses you can't stab in the back" ifSkipped="Raise the Estoc from New Londo instead"}
### Buy an Uchigatana for the bosses
1. You must be a **Forest Hunter** again, with Shiva calm.
2. Take the New Londo door into the valley, then ride the great wheel down. **Shiva** stands near it in the swamp.
3. Buy the **Uchigatana** for 5,000 souls. It needs 14 Strength and 14 Dexterity.
4. Give it your Titanite Shards and Large Titanite Shards from here on.

This one is yours to keep. The shared route has you [buy another](step:29-spell-shopping-shiva) for the forge.

Done when: you have the **Uchigatana**.
:::

:::step{#lords-blade-knife kind=prep priority=recommended est=15m after=14-anor-londo-2-knights before=15-painted-world grants="A knife that ends most fights with one stab" ifSkipped="Your backstabs take two or three tries on the strongest knights"}
### Bring the knife to +10 as well
The shared route raised your main weapon. Let that be the Uchigatana, and use the Silver Knights' souls for the knife.

1. Buy what you're missing from the **Giant Blacksmith**: Titanite Shards for 800, Large ones for 3,800. From +5 to +10 you need **9 Large**, about 34,000 souls.
2. **Andre** has to do the step from +5 to +6. You can't warp yet: the winged creature where you arrived in Anor Londo flies you down to Sen's Fortress, and the cage lift there goes to the entrance, close to Andre. Go back the same way.
3. Stop at **+10**. The chunks and slabs belong to the achievement weapons.

Done when: the **Bandit's Knife** and the **Uchigatana** are both at **+10**.
:::

:::step{#lords-blade-tracers kind=collect priority=recommended est=5m after=30-royal-wood-artorias before=31-township missable="Ciaran waits only while you hold the soul, and only once. Don't use it and don't forge it." grants="The Dark Silver Tracer and the Gold Tracer" ifSkipped="You finish the game with the Bandit's Knife and the Uchigatana"}
### Trade the soul for the Tracers
1. Keep the **Soul of Artorias** in your bag. Rest and walk back into the arena.
2. **Ciaran** kneels by the grave. Talk to her with your weapon lowered.
3. Say **yes** and give her the soul. You get both blades.
4. Check that you have **25 Dexterity**.

No achievement needs this soul. This also settles [the shared step](step:30-royal-wood-ciaran); tick it off too.

Done when: you have the **Dark Silver Tracer** and the **Gold Tracer**.
:::

:::step{#lords-blade-twinkling kind=prep priority=optional est=20m after=35-smithing-1-buy before=38-gwyn-1 grants="A dagger that beats your old knife by far" ifSkipped="The Bandit's Knife +10 still does the job"}
### Optional: Raise the Dark Silver Tracer
1. Count your **Twinkling Titanite**. One Tracer needs **10** for +5: 1, 1, 2, 2 and then 4.
2. The **Giant Blacksmith** sells it for 8,000 each. Pay for the achievement weapons first.
3. Raise the **Dark Silver Tracer**. The Gold Tracer comes second.
4. Short of souls? Stop at +3. That takes only 4 pieces.

Done when: the **Dark Silver Tracer** is at **+3** or better.
:::
