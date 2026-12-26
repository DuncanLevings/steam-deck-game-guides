---
id: lords-blade
title: "Lord's Blade"
summary: "Quick daggers that kill from behind or after a parry, ending with Ciaran's own two blades."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://dark-souls-1-daughters-of-ash.fandom.com/wiki/Dark_Souls:_Daughters_of_Ash_Wiki" }
stages:
  - { id: early, title: "Thief's knife",   from: "level 5" }
  - { id: mid,   title: "Hornet's sting",  from: "level 21" }
  - { id: late,  title: "The Tracers",     from: "level 46" }
goals:
  - id: lords-blade-hornet
    kind: item
    target: "[Hornet Ring](db:rings/ring-117)"
    by: "07-undercrypt"
    unlocks: "Harder backstabs and ripostes"
  - id: lords-blade-dex-25
    kind: other
    target: "Dexterity 25"
    by: "13-darkroot-sif"
    unlocks: "Both Tracers, the moment you get them"
  - id: lords-blade-tracer-5
    kind: item
    target: "Dark Silver Tracer +5"
    by: "26-siege"
    unlocks: "The hardest-stabbing dagger"
    steps: [lords-blade-tracer]
  - id: lords-blade-faith
    kind: other
    target: "Faith 25"
    by: "36-sunlight"
    unlocks: "The Warriors of Sunlight, which the shared route asks of everybody"
gear:
  - slot: Dagger
    tiers:
      - { stage: early, item: "Serrated Knife (6 Strength, 12 Dexterity)", via: "You start with it as a Thief", fallback: "A Dagger from the male Undead Merchant, 300 souls" }
      - { stage: mid, item: "Serrated Knife +10 for stabs, [Crossbred Dagger](db:rare-weapons/rare-104000) (20 Dexterity) for enemies that bleed", via: "step:05-sens-1-dagger", fallback: "The knife at the highest level you can pay for" }
      - { stage: late, item: "Dark Silver Tracer (6 Strength, 25 Dexterity)", via: "step:13-darkroot-sif-ciaran", fallback: "Keep the Serrated Knife" }
  - slot: Boss weapon
    tiers:
      - { stage: early, item: "[Hellkite Sword](db:rare-weapons/rare-211000), held in both hands", via: "step:03-outskirts-hellkite", fallback: "The knife with a resin on it" }
      - { stage: mid, item: "Uchigatana (14 Strength, 10 in both hands, and 14 Dexterity)", via: "step:lords-blade-uchigatana", fallback: "Hellkite Sword" }
      - { stage: late, item: "Uchigatana at +10 or better with a resin, or the Gold Tracer (9 Strength, 25 Dexterity)", via: "step:37-smithing-1-standard", fallback: "Uchigatana at any level" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Target Buckler, for parries", via: "You start with it as a Thief", fallback: "Any small shield" }
      - { stage: mid, item: "Target Buckler, with the Grass Crest Shield on your back", via: "step:08-grove-dusk", fallback: "Target Buckler alone" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Thief Mask and Black Leather set", via: "You start in it", fallback: "Any set that keeps your fast roll" }
      - { stage: late, item: "Gold-Hemmed Black set: about the same weight, and made for fire", via: "step:17-cascades-ceaseless", fallback: "Black Leather set" }
  - slot: Rings
    tiers:
      - { stage: early, item: "Whatever you find first", via: "Take [Rendal's Ring](step:05-sens-1-rendal) and the [Hawk Ring](step:05-sens-1-hawk) on the way", fallback: "None" }
      - { stage: mid, item: "[Hornet Ring](db:rings/ring-117) and [Dark Wood Grain Ring](db:rings/ring-128)", via: "step:08-grove-shiva", fallback: "Hornet Ring alone" }
      - { stage: late, item: "[Hornet Ring](db:rings/ring-117) and [Ring of the Embraced](db:rings/ring-143), never taken off", via: "step:25-darkmoon-lautrec", fallback: "Hornet Ring and Dark Wood Grain Ring" }
---

::::play{#lords-blade-play}
- **The idea:** get behind an enemy, or parry it, and end the fight with one stab. Start as a **Thief**. You already own the Master Key, so take the **Sunlight Elixir** as your gift.
- **Hotbar:** dagger in the right hand, buckler in the left. The boss weapon stays in the bag until you need it. Estus first in the items.
- **Positioning and defence:** stay under a quarter of your carry weight for the fast roll. Parry with LT, and roll what you can't parry.
- **Watch out for:** the Master Key breaks in the first door you open with it, and every door on the route has its own key. Your armour never stops a stagger, so fight one enemy at a time.
::::

::::play{#lords-blade-play-early stage=early}
- **Hotbar:** Serrated Knife and Target Buckler. Hellkite Sword for bosses.
- **In a fight:** circle to the enemy's back while it recovers and press RB. Step away while it gets up, then do it again. The knife also fills a bleed bar.
- **Bosses:** big ones can't be parried or stabbed in the back. Hold the Hellkite Sword in both hands, hit twice after each attack, and step out.
- **Watch out for:** you have very little health. Put points into Vitality before anything fancy.
::::

::::play{#lords-blade-play-mid stage=mid}
- **Hotbar:** Serrated Knife with the Hornet Ring on. Uchigatana for bosses.
- **In a fight:** knights, clerics and other human-sized enemies are your best targets. For crowds, back into a doorway.
- **Bosses:** the Hornet Ring does nothing against something too big to stab. Swap it out, and choose a resin from [the boss list](db:bosses).
- **Watch out for:** the Crossbred Dagger has a job in the Archives. Take it **out of your hands** before the first meeting with the white dragon there. The Uchigatana has only **60 durability**, so carry Repair Powder.
::::

::::play{#lords-blade-play-late stage=late}
- **Hotbar:** Dark Silver Tracer and Gold Tracer on the right. For bosses, the Uchigatana takes the Gold Tracer's place.
- **In a fight:** the dark blade for stabs and ripostes, the golden one in the open. It builds up bleeding.
- **Bosses:** a resin on the Uchigatana beats the Tracers against anything you can't stab. The Tracers can't take one.
- **Watch out for:** in the dark city, Silver Knights are on your side. Let them turn an enemy round, then stab it.
::::

::::bracket{#lords-blade-b-05-20 stage=early levels="5–20"}
- **Attributes:** Strength **11** first, for the Hellkite Sword in both hands. Then Dexterity 20, Vitality 15, Endurance 11.
- **Gear check:** the knife at +5, the Hellkite Sword, and a fast roll.
::::

::::bracket{#lords-blade-b-21-45 stage=mid levels="21–45"}
- **Attributes:** Vitality 22, Endurance 24, and Dexterity **25** before you go to Ciaran.
- **Gear check:** the Hornet Ring on, the Uchigatana bought, and the knife still your sharpest dagger.
::::

::::bracket{#lords-blade-b-46-62 stage=late levels="46–62"}
- **Attributes:** Dexterity 32, Vitality 28, Endurance 28.
- **Gear check:** the Dark Silver Tracer at +3 or better, the Uchigatana at +10.
::::

::::bracket{#lords-blade-b-63-80 stage=late levels="63–80"}
- **Attributes:** Faith **25**, which costs you 14 levels. Then Dexterity 36.
- **Gear check:** Ring of the Embraced on. Every slab still in your bag.
::::

::::bracket{#lords-blade-b-81-120 stage=late levels="81 and up"}
- **Attributes:** Dexterity 40, Vitality 47, Endurance 40. Then Dexterity 45.
- **Gear check:** the dark blade at +5, and the Uchigatana at +15 after the smithing phases.
::::

::::loot{#lords-blade-loot-1 from=00-setup to=04-parish}
- **Look for:** Titanite Shards. All of them go into the knife.
- **Equip if found:** [Hellkite Sword](db:rare-weapons/rare-211000), under the dragon's bridge.
- **Swap when:** a boss is too big to stab. Put the big sword away again afterwards.
::::

::::loot{#lords-blade-loot-2 from=05-sens-1 to=09-gravestalkers}
- **Look for:** the ring below the lord of bones, and Large Titanite Shards.
- **Equip if found:** [Hornet Ring](db:rings/ring-117) (Undercrypt), [Dark Wood Grain Ring](db:rings/ring-128) and Uchigatana (Shiva), Grass Crest Shield (the grove's tower).
- **Swap when:** the Uchigatana is at +5. It takes resins and keeps growing; the Hellkite Sword doesn't.
::::

::::loot{#lords-blade-loot-3 from=10-sluiceworks to=19-cloister-2}
- **Look for:** Twinkling Titanite. Keep all of it for the Tracers.
- **Equip if found:** Dark Silver Tracer and Gold Tracer (Ciaran), Gold-Hemmed Black set (Cascades).
- **Swap when:** you own the Dark Silver Tracer. It stabs harder than the knife ever will, once it has a few levels.
::::

::::loot{#lords-blade-loot-4 from=20-anor-londo-1 to=29-four-kings}
- **Look for:** Titanite Chunks, for the Uchigatana.
- **Equip if found:** [Ring of the Embraced](db:rings/ring-143) (Lautrec).
- **Swap when:** a boss can't be stabbed. Never take the Ring of the Embraced off for it; change the other ring.
::::

::::loot{#lords-blade-loot-5 from=30-oolacile-township to=41-wolf-knight}
- **Look for:** nothing new for yourself. Slabs belong to the smithing phases.
- **Equip if found:** [Cloranthy Ring](db:rings/ring-104) (Royal Wood), instead of the Hornet Ring against big bosses.
- **Swap when:** the Uchigatana can go to +15. Let it be the weapon for the plain path's achievement.
::::

::::loot{#lords-blade-loot-6 from=42-r2-start to=63-r4-forge}
- **Look for:** more Twinkling Titanite, until the Gold Tracer is at +5 too.
- **Equip if found:** nothing. Boss weapons go into your bag.
- **Swap when:** the forge asks for an Uchigatana at +10. Buy a second one. Never hand over your own.
::::

:::step{#lords-blade-parry kind=prep priority=recommended est=10m after=03-outskirts-bonfire before=04-parish grants="Parries you can count on, for the rest of the game" ifSkipped="Live off backstabs, and practise later"}
### Practise parries on the town's hollows
1. Spend your souls, then rest at the bonfire in the Outskirts.
2. Lure one hollow with a sword away from the others. Hold the **Target Buckler**.
3. Lock on and wait. Press **LT** when its weapon starts to come at you, not when it lifts it.
4. When it reels, step in and press **RB**.
5. Rest to bring them back, and repeat.

Always late? Press as the arm moves. Always early? Let it move first.

Done when: you've landed **3** ripostes in a row, or 10 minutes are up.
:::

:::step{#lords-blade-uchigatana kind=collect priority=recommended est=5m after=08-grove-shiva before=11-cloister-1 grants="A fast, bleeding blade for bosses you can't stab" ifSkipped="Keep using the Hellkite Sword"}
### Buy an Uchigatana from Shiva
1. Go to **Shiva** beside the great wheel in the swamp. You must still be a Forest Hunter.
2. Buy the **Uchigatana** for **5,000 souls**.
3. Give it your next shards. It needs 14 Dexterity, and 10 Strength if you hold it in both hands.

Done when: you have the **Uchigatana**.
:::

:::step{#lords-blade-tracer kind=prep priority=recommended est=8m after=20-anor-londo-1-smith before=26-siege grants="Much harder stabs" ifSkipped="The Serrated Knife +10 still does the job"}
### Raise the Dark Silver Tracer
1. Count your **Twinkling Titanite**. One Tracer needs **8** for +5: 1, 1, 1, 2 and then 3.
2. Each level also costs 2,000 souls.
3. The **Giant Blacksmith** sells more for 8,000 each. Buy only what you're missing.
4. Short? Stop at **+3**. That takes only 3 pieces. The Gold Tracer comes second.

Done when: the **Dark Silver Tracer** is at **+3** or better.
:::
