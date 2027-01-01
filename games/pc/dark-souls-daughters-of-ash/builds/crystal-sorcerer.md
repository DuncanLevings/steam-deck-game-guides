---
id: crystal-sorcerer
title: "Crystal Sorcerer"
summary: "Kill from a distance. Spells are ready from the first minute here, and the strongest ones come late."
sources:
  - { title: "Survival Builds, Build 04: The Sorcerer (original game)", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=275529536" }
  - { title: "Sage Freke, Fextralife wiki (original game). Gear refitted from the mod's data", url: "https://darksouls.wiki.fextralife.com/Sage+Freke+Build" }
stages:
  - { id: early, title: "Griggs's arrows",  from: "level 3" }
  - { id: mid,   title: "Stronger spells",  from: "level 21" }
  - { id: late,  title: "Spears and crystal", from: "level 60" }
goals:
  - id: crystal-sorcerer-bellowing
    kind: item
    target: "[Bellowing Dragoncrest Ring](db:rings/ring-115)"
    by: "11-cloister-1"
    unlocks: "Sorceries a quarter stronger"
  - id: crystal-sorcerer-int-36
    kind: other
    target: "Intelligence 36"
    by: "26-siege"
    unlocks: "[Soul Spear](db:spells/spell-3060)"
  - id: crystal-sorcerer-int-44
    kind: other
    target: "Intelligence 44"
    by: "40-kiln"
    unlocks: "[Crystal Soul Spear](db:spells/spell-3070)"
gear:
  - slot: Catalyst
    tiers:
      - { stage: early, item: "Sorcerer's Catalyst", via: "You start with it", fallback: "Griggs sells another for 500 souls" }
      - { stage: late, item: "Logan's Catalyst (24 Intelligence), then the Tin Crystal Catalyst (32 Intelligence): far stronger, with half the casts", via: "[The chest Logan leaves](step:32-archives-2-talk), then [Logan himself](step:32-archives-2-hollow)", fallback: "Sorcerer's Catalyst" }
  - slot: Melee weapon
    tiers:
      - { stage: early, item: "[Hellkite Sword](db:rare-weapons/rare-211000) in both hands: 11 Strength, 10 Dexterity", via: "step:03-outskirts-hellkite", fallback: "Broadsword from Andre, 1,000 souls" }
      - { stage: late, item: "[Moonlight Greatsword](db:rare-weapons/rare-309000) in both hands: 11 Strength, 10 Dexterity, 28 Intelligence", via: "step:23-crystal-cave-seath", fallback: "A plain sword with Great Magic Weapon" }
  - slot: Left hand
    tiers:
      - { stage: early, item: "Braced Buckler, then the Dragon Crest Shield", via: "step:07-undercrypt-bonfire", fallback: "Any shield you have the Strength for" }
      - { stage: mid, item: "Grass Crest Shield", via: "step:08-grove-dusk", fallback: "Dragon Crest Shield" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your starting clothes. Light is what counts", via: "You start in them", fallback: "Anything that keeps your roll quick" }
      - { stage: late, item: "Elite Knight set, once your Endurance allows a normal roll", via: "step:11-cloister-1-bonfire", fallback: "Light clothes" }
  - slot: Rings
    tiers:
      - { stage: mid, item: "[Bellowing Dragoncrest Ring](db:rings/ring-115) and [Allfather's Ring](db:rings/ring-114) for 2 more slots", via: "[The Cloister](step:11-cloister-1-dragon) and [the Undercrypt](step:07-undercrypt-allfather)", fallback: "Allfather's Ring alone" }
      - { stage: late, item: "Bellowing Dragoncrest Ring and [Ring of the Embraced](db:rings/ring-143), never taken off", via: "step:25-darkmoon-lautrec", fallback: "Allfather's Ring" }
---

::::play{#crystal-sorcerer-play}
- **The idea:** kill from a distance, and keep a strong sword for when the casts run out. Start as a **Sorcerer** with the **Sunlight Elixir**.
- **Hotbar:** catalyst and sword in the right hand, shield in the left. Spells change with the D-pad, up.
- **Positioning and defence:** keep space and roll sideways. You can't take many hits.
- **Watch out for:** spells come back only when you rest. Dying on the way to a boss costs you nothing, but arriving with no casts does.
::::

::::play{#crystal-sorcerer-play-early stage=early}
- **Hotbar:** Soul Arrow, then [Great Soul Arrow](db:spells/spell-3010) at 14 Intelligence and [Great Heavy Soul Arrow](db:spells/spell-3030) at 16.
- **In a fight:** one or two arrows as they come, then the sword. Save casts for archers and hard enemies.
- **Bosses:** cast right after each attack, from as far as the room allows. Finish by hand.
- **Watch out for:** you start with 8 Vitality. Raise it early.
::::

::::play{#crystal-sorcerer-play-mid stage=mid}
- **Hotbar:** Great Heavy Soul Arrow, Great Soul Arrow, [Homing Soulmass](db:spells/spell-3040) and [Dark Bead](db:spells/spell-3720) (16 Intelligence).
- **In a fight:** cast Homing Soulmass before a door, walk in, and let it fly.
- **Bosses:** Dark Bead throws a spread of shots, so use it **close up**, right after a swing. The wolf, the butterfly and both creatures of the Abyss resist magic: use the sword there.
- **Watch out for:** Magic Weapon doesn't work on the Hellkite Sword.
::::

::::play{#crystal-sorcerer-play-late stage=late}
- **Hotbar:** [Soul Spear](db:spells/spell-3060), [Crystal Soul Spear](db:spells/spell-3070), [Homing Crystal Soulmass](db:spells/spell-3050) and [Pursuers](db:spells/spell-3740) (32 Intelligence, 2 slots).
- **In a fight:** Soul Spears in a line, so that one goes through several enemies.
- **Bosses:** open with soulmass or Pursuers, then spears after each attack. Swap to the Tin Crystal Catalyst for a few very heavy casts.
- **Watch out for:** the white dragon, the Dark Sun and Jareel shrug off magic. Bring the Hellkite Sword or fire.
::::

::::bracket{#crystal-sorcerer-b-03-20 stage=early levels="3–20" after=06-bone-chimney}
- **Attributes:** Strength 11, for the Hellkite Sword in both hands. Intelligence 18. Then Vitality 16, Endurance 12.
- **Gear check:** three spells set and a sword you can swing.
::::

::::bracket{#crystal-sorcerer-b-21-45 stage=mid levels="21–45" after=20-anor-londo-1}
- **Attributes:** Attunement 16 for a fourth slot, Intelligence 30, Vitality 21, Endurance 19.
- **Gear check:** the [Bellowing Dragoncrest Ring](db:rings/ring-115) and the [Allfather's Ring](db:rings/ring-114).
::::

::::bracket{#crystal-sorcerer-b-46-70 stage=late levels="46–70" after=30-oolacile-township}
- **Attributes:** Intelligence 36, Vitality 27, Endurance 23. Then start on Faith: 16.
- **Gear check:** Soul Spear learned, and the Moonlight Greatsword in the bag.
::::

::::bracket{#crystal-sorcerer-b-71-95 stage=late levels="71–95" after=39-black-knights}
- **Attributes:** Faith **25**, which the shared route needs for one covenant. Then Intelligence 44, Vitality 35.
- **Gear check:** Crystal Soul Spear and Logan's Catalyst.
::::

::::bracket{#crystal-sorcerer-b-96-120 stage=late levels="96 and up" after=54-r2-kiln}
- **Attributes:** Intelligence 50, Vitality 45, Endurance 33.
- **Gear check:** every slot filled with something that hurts.
::::

::::loot{#crystal-sorcerer-loot-1 from=00-setup to=06-bone-chimney}
- **Look for:** souls for Griggs. His arrows are your upgrades.
- **Equip if found:** [Hellkite Sword](db:rare-weapons/rare-211000).
- **Swap when:** you have the Intelligence for the next spell. Replace Soul Arrow first.
::::

::::loot{#crystal-sorcerer-loot-2 from=07-undercrypt to=13-darkroot-sif}
- **Look for:** rings and slots.
- **Equip if found:** [Dragon Crest Shield](step:07-undercrypt-bonfire) and [Allfather's Ring](step:07-undercrypt-allfather) (Undercrypt), Grass Crest Shield (grove), [Bellowing Dragoncrest Ring](step:11-cloister-1-dragon) (Cloister), [Dark Bead](step:12-oolacile-manus-leave) (Chasm).
- **Swap when:** never take the Bellowing ring off while you cast sorceries.
::::

::::loot{#crystal-sorcerer-loot-3 from=14-first-bell to=22-archives-1}
- **Look for:** the 40,000 souls for Soul Spear.
- **Equip if found:** a Pyromancy Flame in the spare left-hand slot. Fire needs no stats and covers enemies that resist magic.
- **Swap when:** [the boss list](db:bosses) says the boss resists magic. Set fire for that fight.
::::

::::loot{#crystal-sorcerer-loot-4 from=23-crystal-cave to=31-kalameet}
- **Look for:** slots.
- **Equip if found:** [Moonlight Greatsword](db:rare-weapons/rare-309000), [Darkmoon Seance Ring](step:24-new-londo-well) for a slot. The [Dusk Crown Ring](db:rings/ring-116) is for experts.
- **Swap when:** you hold the Moonlight Greatsword in both hands and it beats the Hellkite Sword. Magic-proof enemies are the exception.
::::

::::loot{#crystal-sorcerer-loot-5 from=32-archives-2 to=41-wolf-knight}
- **Look for:** Logan's crystal spells.
- **Equip if found:** [Logan's Catalyst](step:32-archives-2-talk) (the chest he leaves), [Tin Crystal Catalyst](step:32-archives-2-hollow) (hollow Logan), [Pursuers](step:33-vagrant-cell) (32 Intelligence).
- **Swap when:** you have the Intelligence. Keep both, because the Tin Crystal one halves your casts.
::::

::::loot{#crystal-sorcerer-loot-6 from=42-r2-start to=63-r4-forge}
- **Look for:** nothing new. This is where the build is at its best.
- **Equip if found:** the Tin Darkmoon Catalyst is for the achievement only.
- **Swap when:** you'd like a change.
::::

::::note{#crystal-sorcerer-note-taurus for=03-outskirts-taurus}
Magic hurts this one more than steel does. Rest first, so that every cast is back.
::::

::::note{#crystal-sorcerer-note-semblance for=04-parish-semblance}
Your arrows do well here. Leave the plain sword in the bag: only a striking weapon beats them.

:::plan
Save your heavier arrows for the ghost.
:::
::::

::::note{#crystal-sorcerer-note-pinwheel for=06-bone-chimney-pinwheel}
Rest at the bonfire first. You want all your casts for this.

:::plan
Clear copies with the sword. Keep the arrows for the real one.
:::
::::

::::note{#crystal-sorcerer-note-butterfly for=08-grove-butterfly}
Magic is almost useless on one of the two and weak on the other. Hold the **Hellkite Sword** in both hands, and bring firebombs for the one in the air. The male Undead Merchant sells them for 50.
::::

::::note{#crystal-sorcerer-note-tyrant for=09-gravestalkers-tyrant}
No resin needed. It has little against magic, so cast.
::::

::::note{#crystal-sorcerer-note-thrall for=10-sluiceworks-thrall}
Magic works on both halves, so skip the resin. The Hellkite Sword couldn't take one anyway.

:::plan
Keep your heaviest arrows for the second half. Cast when he lands from a jump.
:::
::::

::::note{#crystal-sorcerer-note-firesage for=11-cloister-1-firesage}
No resin needed. Magic works well here.
::::

::::note{#crystal-sorcerer-note-manus for=12-oolacile-manus-boss}
Your sorceries do next to nothing here. Hold the **Hellkite Sword** in both hands.
::::

::::note{#crystal-sorcerer-note-dark-bead for=12-oolacile-manus-leave}
Set [Dark Bead](db:spells/spell-3720) at 16 Intelligence. Nearly half its damage is physical, so it still hurts enemies that resist magic. Cast it close up.
::::

::::note{#crystal-sorcerer-note-sif for=13-darkroot-sif-boss}
Arrows and soulmass are nearly wasted here. Set Dark Bead and fight with the **Hellkite Sword** in both hands.
::::

::::note{#crystal-sorcerer-note-guardian for=13-darkroot-sif-guardian}
Magic does very little. Use the **Hellkite Sword**, and Dark Bead when you're close.
::::

::::note{#crystal-sorcerer-note-gargoyles for=14-first-bell-gargoyles}
Your arrows hurt them about as much as fire does. No resin or firebombs needed.
::::

::::note{#crystal-sorcerer-note-quelaag for=15-slagmire-quelaag}
Sorcery is a good answer here. Leave fire out.

:::plan
Cast from her side while she spits lava. Stop when she bends forward.
:::
::::

::::note{#crystal-sorcerer-note-ceaseless for=17-cascades-ceaseless}
Your kind of fight: nothing hurts him more than magic.

:::plan
Cast at the arm while it lies on the path.
:::
::::

::::note{#crystal-sorcerer-note-centipede for=17-cascades-centipede}
Magic hurts it more than anything else you have.
::::

::::note{#crystal-sorcerer-note-flame for=17-cascades-flame}
This one serves you too. At **+10**, [Great Combustion](db:spells/spell-4110) covers the bosses that shrug off sorcery, and it needs no stats.
::::

::::note{#crystal-sorcerer-note-bane for=19-cloister-2-bane}
It resists magic, and the Hellkite Sword can't take a resin. Bring a **Broadsword** from Andre (1,000 souls), raised with the shards you've saved, and coat it with **Gold Pine Resin**. The talking mushroom Elizabeth sells six.
::::

::::note{#crystal-sorcerer-note-golem for=21-ornstein-smough-golem}
Magic beats any sword here. Leave the blade in the bag.

:::plan
Cast from behind one leg and stay on that leg.
:::
::::

::::note{#crystal-sorcerer-note-smough for=21-ornstein-smough-boss}
Magic works on both of them, so you never have to change weapons.

:::plan
Keep at least half your casts for the second half.
:::
::::

::::note{#crystal-sorcerer-note-seath for=23-crystal-cave-seath}
He all but ignores magic. Cut the tail with the **Hellkite Sword**. The sword it leaves is yours, at 28 Intelligence.
::::

::::note{#crystal-sorcerer-note-seance for=24-new-londo-well}
This ring makes sorceries 15% stronger and adds a slot. Try it in place of the Allfather's Ring.
::::

::::note{#crystal-sorcerer-note-lautrec for=25-darkmoon-lautrec}
The ring you win takes the Allfather's Ring's place, and that costs you 2 slots. Set your spells again afterwards.
::::

::::note{#crystal-sorcerer-note-gwyndolin for=26-siege-gwyndolin}
Set **Great Combustion** and bring your flame at +10. Sorcery is poor here.

:::plan
Burst him each time you reach him.
:::
::::

::::note{#crystal-sorcerer-note-jareel for=26-siege-jareel}
Sorcery and the Moonlight Greatsword do little. Use **Great Combustion** and the **Hellkite Sword**.
::::

::::note{#crystal-sorcerer-note-scourge for=27-dark-bosses-1-scourge}
No lightning? Your sorcery is the next best thing, and better than steel.
::::

::::note{#crystal-sorcerer-note-specter for=27-dark-bosses-1-specter}
Sorcery works well. Set your heaviest spell.

:::plan
Save the heavy casts for the ghost.
:::
::::

::::note{#crystal-sorcerer-note-pair for=27-dark-bosses-1-pair}
You don't need fire. Magic hurts them nearly as much.
::::

::::note{#crystal-sorcerer-note-mournwing for=28-dark-bosses-2-mournwing}
It resists magic and fears fire. Set [Fire Orb](db:spells/spell-4010) and Great Combustion instead.
::::

::::note{#crystal-sorcerer-note-heart for=28-dark-bosses-2-quelaag}
Sorcery only. Leave your flame out of this one.
::::

::::note{#crystal-sorcerer-note-dark-pair for=28-dark-bosses-2-pair}
Magic works on both, so you need no second kind of damage.
::::

::::note{#crystal-sorcerer-note-kings for=29-four-kings-boss}
Magic works on all four. Set Soul Spear and Great Heavy Soul Arrow.

:::plan
Cast at arm's length, right after a sword hit.
:::
::::

::::note{#crystal-sorcerer-note-kalameet for=31-kalameet-boss}
No sorcery, no fire and no Moonlight Greatsword: it resists all of them. Bring the **Hellkite Sword** and Repair Powder.
::::

::::note{#crystal-sorcerer-note-logan-shop for=32-archives-2-crystal}
Short of souls? Take [Homing Crystal Soulmass](db:spells/spell-3050) first. You can cast it at 24 Intelligence. [Crystal Soul Spear](db:spells/spell-3070) has to wait for 44.
::::

::::note{#crystal-sorcerer-note-vagrant for=33-vagrant-boss}
Magic hurts the boss more than steel does.

:::plan
Have your heaviest spell selected before a phantom fades. Cast it into the opening.
:::
::::

::::note{#crystal-sorcerer-note-nito for=34-nito-boss}
Your sorcery is almost as good as fire here. No resin needed.
::::

::::note{#crystal-sorcerer-note-faith for=36-sunlight-faith}
Stop at exactly **25**. Every point after that goes into Intelligence.
::::

::::note{#crystal-sorcerer-note-standard for=37-smithing-1-standard}
Make it a real sword, not a Club: a **Broadsword** or **Claymore**. It takes a resin, so it becomes your answer to everything that resists magic.
::::

::::note{#crystal-sorcerer-note-cinder for=40-kiln-cinder}
Magic works here, and so does fire.

:::plan
Cast from behind a rock after each chain, then move.
:::
::::

::::note{#crystal-sorcerer-note-sunlight for=40-kiln-sunlight}
Magic works well on him. Set every spear you own.

:::plan
Cast while a knight holds his attention.
:::
::::

::::note{#crystal-sorcerer-note-wolf for=41-wolf-knight-boss}
Spells do little. Use your **+15** sword and leave the catalyst in the bag.
::::

::::note{#crystal-sorcerer-note-r2-thrall for=43-r2-lordran-thrall}
Magic is right for both halves. Open the second one with your best spear.
::::

::::note{#crystal-sorcerer-note-r2-bane for=44-r2-memory-bane}
Sorcery is poor again. Use the **+15** sword with **Gold Pine Resin**.
::::

::::note{#crystal-sorcerer-note-r2-golem for=46-r2-anor-londo-golem}
Your spears still beat any sword against it.
::::

::::note{#crystal-sorcerer-note-r2-dusk for=47-r2-seath-dusk}
One of the two ignores magic. Take the **+15** sword to the golem and fire to the butterfly.
::::

::::note{#crystal-sorcerer-note-r2-seath for=47-r2-seath-seath}
Leave sorcery and the Moonlight Greatsword out. Use the **+15** sword with a resin, and Great Combustion.
::::

::::note{#crystal-sorcerer-note-r2-gwyndolin for=48-r2-siege-gwyndolin}
Fire again: Great Combustion each time you reach him.
::::

::::note{#crystal-sorcerer-note-r2-jareel for=48-r2-siege-jareel}
Fire and the **+15** sword. Your spears do little.
::::

::::note{#crystal-sorcerer-note-r2-guardian for=49-r2-oolacile-1-guardian}
No sorcery. Use the plain **+15** sword, without a resin.
::::

::::note{#crystal-sorcerer-note-r2-artorias for=49-r2-oolacile-1-artorias}
He resists all your spells. Plain **+15** sword, no resin.
::::

::::note{#crystal-sorcerer-note-r2-manus for=50-r2-oolacile-2-manus}
Same answer as before: plain **+15** sword, no sorcery.
::::

::::note{#crystal-sorcerer-note-r2-kalameet for=50-r2-oolacile-2-kalameet}
Plain **+15** sword only. It resists magic, fire and lightning alike.
::::

::::note{#crystal-sorcerer-note-r2-gwyn for=54-r2-kiln-gwyn}
Your crystal spells work on him. Set them all.
::::

::::note{#crystal-sorcerer-note-r3-sif for=56-r3-sif-sif}
No sorcery in any of the three fights. Bring the plain **+15** sword.
::::

::::note{#crystal-sorcerer-note-r3-jareel for=58-r3-siege-jareel}
Fire and the **+15** sword again, not your spears.
::::

::::note{#crystal-sorcerer-note-r4-sif for=62-r4-sif-sif}
Once more, only the plain **+15** sword counts here.
::::

:::step{#crystal-sorcerer-griggs kind=prep priority=recommended est=5m after=03-outskirts-griggs-shop before=04-parish grants="Arrows that carry you to the middle of the game" ifSkipped="You rely on Soul Arrow and your sword for longer"}
### Buy your first set from Griggs
1. You start with **Soul Arrow**. Buy **Heavy Soul Arrow** first (2,000).
2. Save for **Great Soul Arrow** (6,000), then **Great Heavy Soul Arrow** (8,000) at 16 Intelligence.
3. Use soul items to get there. These beat any weapon upgrade for you.
4. Set the new spells at a bonfire under **Attune Magic**. You begin with 3 slots.

Leave Homing Soulmass and Soul Spear for later. They cost 60,000 together.

Done when: you've set **Great Soul Arrow** or a heavy arrow.
:::

:::step{#crystal-sorcerer-spear kind=prep priority=recommended est=6m after=21-ornstein-smough-boss before=24-new-londo grants="Your first really heavy spell" ifSkipped="You stay with Great Heavy Soul Arrow until Logan's shop"}
### Buy Soul Spear from Griggs
The cathedral fight just paid 50,000 souls.

1. Warp to **Abandoned Church** and ride the church lift down to Firelink.
2. Buy **Soul Spear** from Griggs for **40,000**. It needs **36** Intelligence, so set it as soon as you get there.
3. Don't buy the **last** thing on his list yet if Logan has already left Firelink. Once Griggs is sold out, he goes hollow.

Done when: you own **Soul Spear**.
:::
