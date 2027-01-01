---
id: heir-of-izalith
title: "Heir of Izalith"
summary: "Fire from your hand and a burning sword. Neither asks for high stats, so your levels go into health."
sources:
  - { title: "Own design from the mod's data. Not a published build and not play-tested", url: "https://dark-souls-1-daughters-of-ash.fandom.com/wiki/Dark_Souls:_Daughters_of_Ash_Wiki" }
stages:
  - { id: early, title: "First flame",   from: "level 1" }
  - { id: mid,   title: "Real fire",     from: "level 40" }
  - { id: late,  title: "Burning sword", from: "level 60" }
goals:
  - id: heir-of-izalith-black-flame
    kind: item
    target: "[Black Flame](db:spells/spell-4530)"
    by: "11-cloister-1"
    unlocks: "A burst that also works on enemies who shrug off fire"
  - id: heir-of-izalith-flame-10
    kind: other
    target: "Pyromancy Flame +10, 53,500 souls in all"
    by: "17-cascades"
    unlocks: "Far stronger fire, and the best teacher"
  - id: heir-of-izalith-sword
    kind: item
    target: "[Quelaag's Furysword](db:rare-weapons/rare-406000)"
    by: "20-anor-londo-1"
    unlocks: "A melee weapon that is nearly all fire"
    steps: [heir-of-izalith-furysword]
  - id: heir-of-izalith-faith
    kind: other
    target: "Faith 25"
    by: "36-sunlight"
    unlocks: "The Warriors of Sunlight, which the shared route asks of everybody"
gear:
  - slot: Flame
    tiers:
      - { stage: early, item: "Pyromancy Flame, as it is. Nobody can raise it before Part 15", via: "You start with it as a Pyromancer", fallback: "There is no other tool for fire" }
      - { stage: mid, item: "Pyromancy Flame +10", via: "step:17-cascades-flame", fallback: "The highest level you can pay for" }
      - { stage: late, item: "Pyromancy Flame +15", via: "Any pyromancy teacher, for souls alone", fallback: "Flame +10" }
  - slot: Sword
    tiers:
      - { stage: early, item: "[Hellkite Sword](db:rare-weapons/rare-211000) in both hands (11 Strength, 10 Dexterity)", via: "step:03-outskirts-hellkite", fallback: "Your starting Hand Axe" }
      - { stage: mid, item: "[Quelaag's Furysword](db:rare-weapons/rare-406000) (11 Strength, 13 Dexterity)", via: "step:heir-of-izalith-furysword", fallback: "Hellkite Sword" }
      - { stage: late, item: "Quelaag's Furysword +5, or the Stormfire Saber (7 Strength, 29 Dexterity)", via: "step:heir-of-izalith-saber", fallback: "The Furysword as it is" }
  - slot: Weapon against fire-proof enemies
    tiers:
      - { stage: early, item: "Hellkite Sword", via: "The same sword as above", fallback: "Your Hand Axe" }
      - { stage: mid, item: "Claymore with Gold Pine Resin, held in both hands", via: "Beside the ladder you kick down in [this step](step:03-outskirts-shortcut)", fallback: "Hellkite Sword" }
      - { stage: late, item: "Any plain weapon at +10 or better", via: "step:37-smithing-1-standard", fallback: "Claymore" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Cracked Buckler, then the Dragon Crest Shield", via: "step:07-undercrypt-bonfire", fallback: "Any shield you have the Strength for" }
      - { stage: mid, item: "Grass Crest Shield", via: "step:08-grove-dusk", fallback: "Dragon Crest Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your starting clothes", via: "You start in them", fallback: "Anything light" }
      - { stage: mid, item: "Elite Knight set, as many pieces as keep you under half your carry weight", via: "step:11-cloister-1-bonfire", fallback: "Starting clothes" }
      - { stage: late, item: "Elite Knight set, or the light Gold-Hemmed Black set against fire", via: "step:17-cascades-ceaseless", fallback: "Elite Knight set" }
  - slot: Rings
    tiers:
      - { stage: mid, item: "[Allfather's Ring](db:rings/ring-114) for 2 more slots, and any ring you like", via: "step:07-undercrypt-allfather", fallback: "None" }
      - { stage: late, item: "[Ring of the Embraced](db:rings/ring-143), never taken off, and the Allfather's Ring", via: "step:25-darkmoon-lautrec", fallback: "Allfather's Ring" }
---

::::play{#heir-of-izalith-play}
- **The idea:** fire grows with the **flame's level**, which you buy with souls. No stat helps it. Start as a **Pyromancer** with the **Sunlight Elixir**.
- **Hotbar:** sword in the right hand, flame and shield in the left. Spells change with the D-pad, up.
- **Positioning and defence:** throw from a few steps away, block, and burst up close. Your levels are in Vitality, so one mistake won't end you.
- **Watch out for:** three bosses are **immune** to fire, and many demons resist it. Always carry a good plain weapon.
::::

::::play{#heir-of-izalith-play-early stage=early}
- **Hotbar:** Fireball and the Hellkite Sword. From the Cloister on, Black Flame too.
- **In a fight:** one fireball as the enemy walks up, then the sword. Eight casts have to last until the next bonfire.
- **Bosses:** throw everything, then finish by hand. The great cats and the butterfly hate fire.
- **Watch out for:** your fire stays weak until someone can raise the flame. For the first third you're mostly a swordsman.
::::

::::play{#heir-of-izalith-play-mid stage=mid}
- **Hotbar:** [Great Fireball](db:spells/spell-4020), [Great Combustion](db:spells/spell-4110), Black Flame and [Fire Orb](db:spells/spell-4010).
- **In a fight:** Great Fireball from afar, then a Great Combustion right after the enemy's swing. It bursts from your hand, so stand close.
- **Bosses:** the spider, the burning giant and the centipede take nothing from fire. Use the plain weapon with resin.
- **Watch out for:** pull enemies one at a time. A big burst leaves you open for a moment.
::::

::::play{#heir-of-izalith-play-late stage=late}
- **Hotbar:** Great Combustion, Great Fireball, Black Flame, and [Chaos Storm](db:spells/spell-4510) once you own it (2 slots).
- **In a fight:** the Furysword in quick cuts of two or three, a burst when something big opens up.
- **Bosses:** the lord of the dead, the Dark Sun, Jareel and the last boss are all weak to fire. This is where the build shines.
- **Watch out for:** Chaos Storm keeps you standing still. Use it only when the enemy is slow or busy.
::::

::::bracket{#heir-of-izalith-b-01-20 stage=early levels="1–20" after=07-undercrypt}
- **Attributes:** Dexterity 10 for the Hellkite Sword. Vitality 20, Endurance 19. Your 12 Strength is enough in both hands.
- **Gear check:** the Hellkite Sword, and a shield that blocks about 95% physical, such as the Dragon Crest Shield.
::::

::::bracket{#heir-of-izalith-b-21-45 stage=early levels="21–45" after=17-cascades}
- **Attributes:** Dexterity 13 for the Furysword, Attunement 14 for a third slot, Vitality 28, Endurance 27. Then Faith 12.
- **Gear check:** Black Flame, the Allfather's Ring, and every pyromancy Laurentius sells.
::::

::::bracket{#heir-of-izalith-b-46-70 stage=mid levels="46–70" after=30-oolacile-township}
- **Attributes:** Faith **25**, Vitality 34, Endurance 33.
- **Gear check:** flame at **+10**, and Quelana's spells bought.
::::

::::bracket{#heir-of-izalith-b-71-95 stage=late levels="71–95" after=39-black-knights}
- **Attributes:** Attunement 16, Vitality 42, Endurance 40. The rest into Dexterity.
- **Gear check:** the Furysword at +3 or better.
::::

::::bracket{#heir-of-izalith-b-96-120 stage=late levels="96 and up" after=54-r2-kiln}
- **Attributes:** Dexterity 30, Vitality 50, Endurance 48.
- **Gear check:** flame +15.
::::

::::loot{#heir-of-izalith-loot-1 from=00-setup to=06-bone-chimney}
- **Look for:** firebombs. They do for you what the flame can't yet.
- **Equip if found:** [Hellkite Sword](db:rare-weapons/rare-211000), and the [Claymore](step:03-outskirts-shortcut) beside the ladder in the Outskirts.
- **Swap when:** the Claymore is at +5. It takes resins.
::::

::::loot{#heir-of-izalith-loot-2 from=07-undercrypt to=14-first-bell}
- **Look for:** slots and spells.
- **Equip if found:** [Dragon Crest Shield](step:07-undercrypt-bonfire), [Allfather's Ring](db:rings/ring-114) (both Undercrypt), Elite Knight set and [Black Flame](step:11-cloister-1-tunnels) (Cloister).
- **Swap when:** you own Black Flame. It beats Fireball up close.
::::

::::loot{#heir-of-izalith-loot-3 from=15-slagmire to=19-cloister-2}
- **Look for:** souls. Everything goes into the flame first.
- **Equip if found:** each new pyromancy, strongest first. [Gold-Hemmed Black set](step:17-cascades-ceaseless) (Cascades).
- **Swap when:** the flame reaches +10. From then on, open every fight with fire.
::::

::::loot{#heir-of-izalith-loot-4 from=20-anor-londo-1 to=29-four-kings}
- **Look for:** Ensouled Titanite. The Furysword needs 8 for +5.
- **Equip if found:** [Quelaag's Furysword](db:rare-weapons/rare-406000), [Ring of the Embraced](db:rings/ring-143) (Lautrec), [Chaos Storm](step:28-dark-bosses-2-quelaag) (a dark boss in Part 28).
- **Swap when:** the enemy isn't made of fire. Then the Furysword beats everything else you own.
::::

::::loot{#heir-of-izalith-loot-5 from=30-oolacile-township to=41-wolf-knight}
- **Look for:** the last pyromancies.
- **Equip if found:** [Fire Surge](step:30-oolacile-township-surge) (Township) and [Fire Tempest](step:35-bed-of-chaos-quelana) (Quelana).
- **Swap when:** a boss leaves no time to cast. Then set several quick spells instead of one big one.
::::

::::loot{#heir-of-izalith-loot-6 from=42-r2-start to=63-r4-forge}
- **Look for:** nothing new. Your fire keeps up with later playthroughs.
- **Equip if found:** nothing. Boss weapons go into your bag.
- **Swap when:** you'd like a change.
::::

::::note{#heir-of-izalith-note-firebombs for=03-outskirts-merchant}
Buy firebombs, 50 souls each. Until someone can raise your flame, they fill in for it.
::::

::::note{#heir-of-izalith-note-hellkite for=03-outskirts-hellkite}
Raise Dexterity to **10** first. You start with 9.
::::

::::note{#heir-of-izalith-note-semblance for=04-parish-semblance}
Put the flame away. The **Morning Star** in both hands does more than your fire here.
::::

::::note{#heir-of-izalith-note-butterfly for=08-grove-butterfly}
Fire is best on the one that flies and poor on the one that walks. Bring firebombs too.

:::plan
Use the Hellkite Sword on the golem. Save every Fireball for when the butterfly lands.
:::
::::

::::note{#heir-of-izalith-note-cats for=09-gravestalkers-boss}
They hate fire more than anything. Go in with every **Fireball** back and firebombs in your quick items.
::::

::::note{#heir-of-izalith-note-resin for=10-sluiceworks-domhnall}
Buy all three. With **Gold Pine Resin**, your Claymore handles the enemies that fire can't hurt.
::::

::::note{#heir-of-izalith-note-thrall for=10-sluiceworks-thrall}
Your fire works in the first half only. For the second, use the **Claymore** with **Gold Pine Resin**.
::::

::::note{#heir-of-izalith-note-black-flame for=11-cloister-1-tunnels}
Set **Black Flame** as soon as you have it. Close to half its damage is physical, so it still hurts what fire can't.
::::

::::note{#heir-of-izalith-note-firesage for=11-cloister-1-firesage}
Fire works here, whatever the look of it. No resin needed.
::::

::::note{#heir-of-izalith-note-manus for=12-oolacile-manus-boss}
Leave the flame out. Hold the **Hellkite Sword** in both hands.
::::

::::note{#heir-of-izalith-note-sif for=13-darkroot-sif-boss}
Fire suits the wolf and nothing after it. Spend every cast on her, then switch to the **Hellkite Sword**.
::::

::::note{#heir-of-izalith-note-guardian for=13-darkroot-sif-guardian}
Hellkite Sword, and Black Flame up close. Plain fire is poor.
::::

::::note{#heir-of-izalith-note-gargoyles for=14-first-bell-gargoyles}
Your fire does the job. No resin needed.
::::

::::note{#heir-of-izalith-note-quelaag for=15-slagmire-quelaag}
She's immune to fire. Use the **Claymore** with **Gold Pine Resin**. Her soul becomes your main sword, so never use it up.
::::

::::note{#heir-of-izalith-note-pyromancies for=15-slagmire-pyromancies}
All four are for you. Buy **Fire Orb** first, for 8,000. You already carry a flame.
::::

::::note{#heir-of-izalith-note-ceaseless for=17-cascades-ceaseless}
He's immune to fire. Use the Claymore, plain and in both hands.
::::

::::note{#heir-of-izalith-note-centipede for=17-cascades-centipede}
Fire does nothing here either. **Claymore** with **Gold Pine Resin**.
::::

::::note{#heir-of-izalith-note-flame for=17-cascades-flame}
Do this before you level up or raise a weapon. No stat helps your fire, only this does.
::::

::::note{#heir-of-izalith-note-quelana for=17-cascades-quelana}
Buy **Great Fireball** first. Firestorm can wait until your souls are back.
::::

::::note{#heir-of-izalith-note-bane for=19-cloister-2-bane}
Fire hardly marks it. **Claymore** with **Gold Pine Resin**.
::::

::::note{#heir-of-izalith-note-golem for=21-ornstein-smough-golem}
Your fire beats any sword here.

:::plan
Great Combustion at the back of one leg, again and again.
:::
::::

::::note{#heir-of-izalith-note-smough for=21-ornstein-smough-boss}
Fire works on both, so you never have to change.

:::plan
Save half your casts for the second half.
:::
::::

::::note{#heir-of-izalith-note-seath for=23-crystal-cave-seath}
Put the flame away. Fire hurts him so much that you could kill him by accident. Cut the tail with the **Hellkite Sword**.
::::

::::note{#heir-of-izalith-note-gwyndolin for=26-siege-gwyndolin}
Fire is his weak spot. Furysword and **Great Combustion**, no resin.

:::plan
Burst him the moment you reach him.
:::
::::

::::note{#heir-of-izalith-note-jareel for=26-siege-jareel}
Fire is right here too. Use the Furysword.

:::plan
Great Combustion only after his last swing. It leaves you open.
:::
::::

::::note{#heir-of-izalith-note-specter for=27-dark-bosses-1-specter}
Your fire works. The 5 **Ensouled Titanite** go into the Furysword.

:::plan
Keep your casts for the ghost.
:::
::::

::::note{#heir-of-izalith-note-pair for=27-dark-bosses-1-pair}
Fire suits both of them. No resin needed.

:::plan
Count your bursts, so that both drop evenly.
:::
::::

::::note{#heir-of-izalith-note-mournwing for=28-dark-bosses-2-mournwing}
Fire is best by far.

:::plan
Fire Orb while it hovers, Great Combustion when it lands.
:::
::::

::::note{#heir-of-izalith-note-heart for=28-dark-bosses-2-quelaag}
Leave the flame and the Furysword out. **Claymore** with **Gold Pine Resin**. The spell you win is one of yours.
::::

::::note{#heir-of-izalith-note-dark-pair for=28-dark-bosses-2-pair}
Fire works on both, so you need no second kind of damage.
::::

::::note{#heir-of-izalith-note-kings for=29-four-kings-boss}
Fire works on all four. Furysword and Great Combustion.
::::

::::note{#heir-of-izalith-note-kalameet for=31-kalameet-boss}
It resists fire, and the Furysword with it. Use the **Hellkite Sword** in both hands.
::::

::::note{#heir-of-izalith-note-vagrant for=33-vagrant-boss}
Fire is the best you can bring.

:::plan
Keep Great Combustion selected and burst the boss in each opening.
:::
::::

::::note{#heir-of-izalith-note-nito for=34-nito-boss}
Fire is what he fears most. Furysword and Great Combustion.
::::

::::note{#heir-of-izalith-note-faith for=36-sunlight-faith}
Stop at exactly **25**.
::::

::::note{#heir-of-izalith-note-standard for=37-smithing-1-standard}
Use your **Claymore**, not a Club. At +15 it's your answer to everything fire can't burn.
::::

::::note{#heir-of-izalith-note-bases for=38-smithing-2-bases}
If you forged Quelaag's Furysword early, you don't need the **Scimitar**.
::::

::::note{#heir-of-izalith-note-cinder for=40-kiln-cinder}
He burns, and your fire still hurts him. Furysword and Great Combustion.
::::

::::note{#heir-of-izalith-note-sunlight for=40-kiln-sunlight}
Fire is your best damage again.

:::plan
Burst his back while a knight holds him.
:::
::::

::::note{#heir-of-izalith-note-wolf for=41-wolf-knight-boss}
Fire is poor here. Use the plain **Claymore +15**.
::::

::::note{#heir-of-izalith-note-r2-thrall for=43-r2-lordran-thrall}
Fire for the first half, **Claymore** with **Gold Pine Resin** for the second.
::::

::::note{#heir-of-izalith-note-r2-priscilla for=44-r2-memory-priscilla}
Fire works well on her.
::::

::::note{#heir-of-izalith-note-r2-bane for=44-r2-memory-bane}
No fire. **Claymore** with **Gold Pine Resin**.
::::

::::note{#heir-of-izalith-note-r2-quelaag for=45-r2-blighttown-quelaag}
Leave the flame and the Furysword out again. **Claymore** with **Gold Pine Resin**.
::::

::::note{#heir-of-izalith-note-r2-golem for=46-r2-anor-londo-golem}
Fire still beats a sword against it.
::::

::::note{#heir-of-izalith-note-r2-pair for=46-r2-anor-londo-pair}
Fire works on both of them.
::::

::::note{#heir-of-izalith-note-r2-seath for=47-r2-seath-seath}
This time burn him with everything. He has little against fire.
::::

::::note{#heir-of-izalith-note-r2-jareel for=48-r2-siege-jareel}
Furysword and Great Combustion again.
::::

::::note{#heir-of-izalith-note-r2-guardian for=49-r2-oolacile-1-guardian}
Plain **Claymore +15**. Fire is only second best.
::::

::::note{#heir-of-izalith-note-r2-artorias for=49-r2-oolacile-1-artorias}
No fire. Plain **Claymore +15**.
::::

::::note{#heir-of-izalith-note-r2-manus for=50-r2-oolacile-2-manus}
No fire. Plain **Claymore +15**.
::::

::::note{#heir-of-izalith-note-r2-kalameet for=50-r2-oolacile-2-kalameet}
No fire. Plain **Claymore +15**.
::::

::::note{#heir-of-izalith-note-r2-nito for=52-r2-lords-nito}
Fire again. Aim it at Nito, not at the one beside him.
::::

::::note{#heir-of-izalith-note-r2-gwyn for=54-r2-kiln-gwyn}
Furysword and Great Combustion.
::::

::::note{#heir-of-izalith-note-r3-sif for=56-r3-sif-sif}
Burn the wolf. Then change to the plain **Claymore +15**.
::::

::::note{#heir-of-izalith-note-r3-seath for=59-r3-souls-seath}
Don't cast at him. Your fire could kill him, and this run needs him to flee.
::::

::::note{#heir-of-izalith-note-r4-sif for=62-r4-sif-sif}
Fire for the wolf, plain **Claymore +15** for the rest.
::::

:::step{#heir-of-izalith-furysword kind=collect priority=recommended est=8m after=20-anor-londo-1-smith before=21-ornstein-smough grants="A quick sword that is nearly all fire" ifSkipped="You forge it for the collection in Part 38"}
### Forge Quelaag's Furysword early
The shared route makes this sword anyway. You just do it sooner.

1. Buy a **Scimitar** from **Andre** for 600 souls. Raise it to **+10**: 8 Titanite Shards and 8 Large ones.
2. Go to the **Giant Blacksmith** in Anor Londo with the **Soul of Quelaag**, and 5,000 souls.
3. Read the name before you confirm: **Quelaag's Furysword**.
4. Raise it with **Ensouled Titanite** when you have some. Each level costs 5,000 souls.

When [the shared step](step:38-smithing-2-forge) asks for it, you already have it.

Done when: you hold **Quelaag's Furysword**.
:::

:::step{#heir-of-izalith-saber kind=collect priority=optional est=10m after=38-smithing-2-forge before=40-kiln grants="The Stormfire Saber, a very fast curved sword with fire" ifSkipped="Nothing. The Furysword does the same job"}
### Optional: Forge the Stormfire Saber
This is the blade of the burning giant. No achievement counts it, and it needs **29 Dexterity**.

1. Raise a second **Scimitar** to **+10**.
2. Take it to the **Giant Blacksmith** with the **Soul of Quelos**. Check the name before you confirm. If he died in the siege, wait for the next playthrough.
3. Compare it with your Furysword on the same enemy and keep the better one.

Its base damage is lower than the Furysword's, so make it only if you like the speed.

Done when: you have the **Stormfire Saber**.
:::
