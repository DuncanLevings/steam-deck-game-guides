---
id: frost-knight
title: "Frost Knight"
summary: "Heavy armour and an ice axe that heals as it hits. An optional build for late in the route."
online: "Leto's set, Frostborne and Terror Margin"
sources:
  - { title: "Dodge No More, FrostKnight build, by DreeMax", url: "https://www.youtube.com/watch?v=i4fzalJKwEk", patch: "Subject 2923, August 2020" }
  - { title: "FrostKnight against Riphide and the Dream Eater, by DreeMax", url: "https://www.youtube.com/watch?v=18YoXCOoxC8", patch: "Subject 2923, August 2020" }
  - { title: "Remnant Build Templates, by Cyono: Tank and Melee Vampire (traits)", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2203284254", patch: "Final patch, December 2022" }
stages:
  - { id: gather, title: "Before the axe", from: "the first hour" }
  - { id: full, title: "Full set", from: "goal:frost-knight-frostborne" }
goals:
  - id: frost-knight-terror-margin
    kind: item
    target: "[Terror Margin](db:trinkets/trk-terror-margin)"
    by: "19-homestead"
    unlocks: "Healing from melee hits, more of it as your health drops"
  - id: frost-knight-letos
    kind: item
    target: "[Leto's set](db:armour/set-leto), three pieces"
    by: "25-earth-dungeons"
    unlocks: "Less damage taken, and less the more you're hurt"
    steps: [frost-knight-earth-rolls]
  - id: frost-knight-frostborne
    kind: item
    target: "[Frostborne](db:weapons/wpn-frostborne)"
    by: "43-reisum-sites"
    unlocks: "The axe"
    steps: [frost-knight-reisum-rolls]
  - id: frost-knight-razorstone
    kind: item
    target: "[Razorstone](db:trinkets/trk-razorstone)"
    by: "52-hunt-corsus"
    unlocks: "Bleeding on melee hits"
gear:
  - slot: Melee
    tiers:
      - { stage: gather, item: "Your starting hatchet, then the [Guardian Axe](db:weapons/wpn-guardian-axe)", via: "Craft it from the second kill of Corsus's world boss", fallback: "[Scrap Hammer](db:weapons/wpn-scrap-hammer) from Rigs, 450 scrap" }
      - { stage: full, item: "[Frostborne](db:weapons/wpn-frostborne)", via: "step:43-reisum-sites-felmourn-burrow", fallback: "[Guardian Axe](db:weapons/wpn-guardian-axe): it also strikes fast" }
  - slot: Armour
    tiers:
      - { stage: gather, item: "[Scrapper set](db:armour/set-scrapper)", via: "Rigs, 1,000 scrap in all", fallback: "Your starting set" }
      - { stage: full, item: "[Leto's set](db:armour/set-leto)", via: "step:25-earth-dungeons-leto-lab", fallback: "[Scrapper set](db:armour/set-scrapper): built for close range" }
  - slot: Amulet
    tiers:
      - { stage: full, item: "[Terror Margin](db:trinkets/trk-terror-margin)", via: "step:19-homestead-collect-farmland-rings-amulet", fallback: "[Leto's Amulet](db:trinkets/trk-letos-amulet) for lighter armour, or [Twisted Idol](db:trinkets/trk-twisted-idol)" }
  - slot: Rings
    tiers:
      - { stage: full, item: "[Razorstone](db:trinkets/trk-razorstone), with [Burden of the Warlord](db:trinkets/trk-burden-of-the-warlord) or [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler)", via: "Random finds on Corsus, Reisum and Earth", fallback: "[Leech Ember](db:trinkets/trk-leech-ember), from Rhom: more healing from hits" }
  - slot: Guns and mods
    tiers:
      - { stage: gather, item: "[Submachine Gun](db:weapons/wpn-submachine-gun) with [Mender's Aura](db:mods/mod-menders-aura), and any long gun you aim well with", via: "step:02-earth-1-go-back-locked-room", fallback: "Your starting guns" }
      - { stage: full, item: "Any two guns with a free mod slot, holding [Mantle of Thorns](db:mods/mod-mantle-of-thorns) and [Corrosive Aura](db:mods/mod-corrosive-aura)", via: "[Gorefist](step:25-earth-dungeons-gorefist) and [Canker](step:34-corsus-dungeons-canker), then McCabe", fallback: "Mender's Aura in place of either" }
---

::::play{#frost-knight-play}
- **The idea:** stand next to the boss and keep swinging. The armour cuts the damage, the axe freezes, and every hit heals.
- **Positioning and defence:** get close and stay close. The mods reach only a short way around you. The build's own videos never dodge, but they predate a patch that weakened healing, so still step away from the biggest hits.
- **Not shown on Hell:** its videos are from the normal game. Bosses last twice as long here, so test it on an easy one first.
- **Watch out for:** the build's author names no guns. Boss weapons have fixed mods, so they can't hold the two you need.
:::variant{when="mod:extra-slots"}
**Extra slots:** wear both Burden rings with Razorstone. Add [Leto's Amulet](db:trinkets/trk-letos-amulet) as the second amulet, so the heavy armour slows you less.
:::
::::

::::play{#frost-knight-play-gather stage=gather}
- **Hotbar:** Mender's Aura on one gun and whichever damage mod you have on the other.
- **In a fight:** play with guns first. Without the axe and Terror Margin, melee is only for finishing weak enemies.
- **Bosses:** keep your distance and shoot. Step in with melee only after a big attack misses.
::::

::::play{#frost-knight-play-full stage=full}
- **Hotbar:** [Mantle of Thorns](db:mods/mod-mantle-of-thorns) on one gun, [Corrosive Aura](db:mods/mod-corrosive-aura) on the other.
- **In a fight:** switch on Mantle of Thorns, then Corrosive Aura, and swing without stopping. Mix in charged attacks, because they build Frostbite fastest. Melee hits refill both mods.
- **Bosses:** open the same way and stay on one side of the boss. Below half health, don't back off: you heal more the more you're hurt. Bosses that fly or keep away need guns, or another loadout.
::::

::::bracket{#frost-knight-b-1 stage=gather levels="First 25 trait points" after=07-undying-king}
- **Traits:** [Vigor](db:traits/trait-vigor) to 15, then [Endurance](db:traits/trait-endurance) to 10.
- **Gear check:** a gun you aim well with, Mender's Aura and Scrapper armour.
::::

::::bracket{#frost-knight-b-2 stage=gather levels="25 to 80 trait points" after=18-harsgaard}
- **Traits:** Vigor to 20. Then [Mother's Blessing](db:traits/trait-mothers-blessing), [Recovery](db:traits/trait-recovery) and [Bark Skin](db:traits/trait-bark-skin) as you unlock them.
- **Gear check:** a Dragon Heart with at least five charges.
::::

::::bracket{#frost-knight-b-3 stage=full levels="80 to 160 trait points" after=43-reisum-sites}
- **Traits:** [Guardian's Blessing](db:traits/trait-guardians-blessing) for melee damage taken, then [Arcane Strike](db:traits/trait-arcane-strike), [Hard Charger](db:traits/trait-hard-charger) and [Warrior](db:traits/trait-warrior).
- **Gear check:** Leto's set, Frostborne, Terror Margin and both mods.
::::

::::bracket{#frost-knight-b-4 stage=full levels="160 trait points and up" after=52-hunt-corsus}
- **Traits:** [Rapid Strike](db:traits/trait-rapid-strike), [Siphoner](db:traits/trait-siphoner), [Swiftness](db:traits/trait-swiftness), [Concentration](db:traits/trait-concentration) and [Spirit](db:traits/trait-spirit).
- **Gear check:** Frostborne at +10, Razorstone and one Burden ring.
:::variant{when="mod:trait-cap-60"}
**Higher cap:** take Vigor and Bark Skin past 20 first, then Warrior.
:::
::::

::::loot{#frost-knight-loot-1 from=00-setup to=13-restock}
- **Look for:** Lumenite and boss materials for the two mods.
- **Equip if found:** [Leto's set](db:armour/set-leto) if Research Station Alpha rolls on Earth. [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) on Earth. [Razorstone](db:trinkets/trk-razorstone) on Corsus.
- **Swap when:** nothing yet. Keep these pieces in your bag and stay with guns.
::::

::::loot{#frost-knight-loot-2 from=14-rural to=19-homestead}
- **Look for:** the three Subject 2923 pieces. This stretch is where the build comes together.
- **Equip if found:** [Terror Margin](db:trinkets/trk-terror-margin) in the farmland. [Frostborne](db:weapons/wpn-frostborne) and [Burden of the Warlord](db:trinkets/trk-burden-of-the-warlord) on Reisum.
- **Swap when:** you own Frostborne and Terror Margin. Change to melee then, even in Scrapper armour.
::::

::::loot{#frost-knight-loot-3 from=20-second-earth to=55-strongest}
- **Look for:** iron. The axe and three heavy pieces all need upgrades.
- **Equip if found:** [Razorstone](db:trinkets/trk-razorstone) on Corsus, and [Leech Ember](db:trinkets/trk-leech-ember) on Rhom until then. [Mantle of Thorns](step:25-earth-dungeons-gorefist) and [Corrosive Aura](step:34-corsus-dungeons-canker) for your two guns.
- **Swap when:** a boss flies or keeps its distance. Change to a ranged loadout for that fight.
::::

::::note{#frost-knight-note-earth-1-go-back-locked-room for=02-earth-1-go-back-locked-room}
Guns carry you until the axe, which is far ahead. Your later mods need guns with a free mod slot, and this one has it. Put your iron here and [Mender's Aura](db:mods/mod-menders-aura) on it.
::::

::::note{#frost-knight-note-earth-1-clear-first-dungeon-gorefist for=02-earth-1-clear-first-dungeon-gorefist}
If it's **Sunken Passage**, the boss's material makes [Mantle of Thorns](db:mods/mod-mantle-of-thorns), one of your two mods. Make it once the Dragon Heart upgrade is paid for.
::::

::::note{#frost-knight-note-earth-2-upgrade-gear-before-world for=03-earth-2-upgrade-gear-before-world}
After the gun, buy the [Scrapper set](db:armour/set-scrapper) from Rigs for 1,000 scrap. It cuts damage from enemies close to you.
::::

::::note{#frost-knight-note-earth-boss-craft-first-boss-weapon for=04-earth-boss-craft-first-boss-weapon}
Don't raise a boss gun. Its mod is fixed, so it can't hold the two you need later.
::::

::::note{#frost-knight-note-earth-boss-buy-blightmaker for=04-earth-boss-buy-blightmaker}
Your guns only have to carry you to the axe, and this one can. Its mod is fixed, though, so it can't hold either of your two mods later.
::::

::::note{#frost-knight-note-corsus-1-beat-unclean for=08-corsus-1-beat-unclean}
The crossbow's mod is fixed, so it can't hold yours. Make it for the list and spend no more Lumenite on it.
::::

::::note{#frost-knight-note-corsus-1-buy-queen-weapon for=08-corsus-1-buy-queen-weapon}
Buy it. At +8 it's a good stand-in until you have the axe.
::::

::::note{#frost-knight-note-corsus-1-search-mist-fen-its for=08-corsus-1-search-mist-fen-its}
**Drowned Trench** is the dungeon you want. Its boss gives the material for [Corrosive Aura](db:mods/mod-corrosive-aura), your second mod.
::::

::::note{#frost-knight-note-restock-buy-starting-kits for=13-restock-buy-starting-kits}
Short of scrap? Buy the Scrap Hammer and any Scrapper pieces you still lack first. The hammer is your fallback if the axe doesn't turn up.
::::

::::note{#frost-knight-note-restock-set-gear-next-campaign for=13-restock-set-gear-next-campaign}
Don't raise the two guns named here. The axe comes at +5, and taking it to +10 costs 30 Lumenite and 1 Simulacrum.
::::

::::note{#frost-knight-note-rural-search-farmland for=14-rural-search-farmland}
[Terror Margin](db:trinkets/trk-terror-margin) is the one you want. It heals you on melee hits, so keep it in your bag until you have the axe.
::::

::::note{#frost-knight-note-reisum-1-search-drolniir-woods for=16-reisum-1-search-drolniir-woods}
If there's a **Felmourn Burrow**, [go there](step:43-reisum-sites-felmourn-burrow) before anything else. Your axe is inside.
::::

::::note{#frost-knight-note-reisum-2-search-deepfrost-expanse for=17-reisum-2-search-deepfrost-expanse}
No axe yet? Look for **Felmourn Burrow** here too.
::::

::::note{#frost-knight-note-homestead-beat-behemoth for=19-homestead-beat-behemoth}
Use guns. It has to be fought from far away, and it resists frost.
::::

::::note{#frost-knight-note-homestead-beat-the-tumbleweed for=19-homestead-beat-the-tumbleweed}
All its attacks are melee, so [Mantle of Thorns](db:mods/mod-mantle-of-thorns) weakens every one. Use the axe if you own it.
::::

::::note{#frost-knight-note-homestead-collect-farmland-rings-amulet for=19-homestead-collect-farmland-rings-amulet}
Not optional for you: roll until [Terror Margin](db:trinkets/trk-terror-margin) turns up. The other three can wait.
::::

::::note{#frost-knight-note-second-earth-clear-earth-again-using for=20-second-earth-clear-earth-again-using}
If the choice is open, the axe suits breaking a leg or cutting the tail. Leaving a part whole is a job for your guns.
::::

::::note{#frost-knight-note-second-rhom-clear-rhom-again-using for=21-second-rhom-clear-rhom-again-using}
**The Spindle** stays a gun fight, because the boss stands across the platform. **The Bunker** suits the axe: his legs are in reach.
::::

::::note{#frost-knight-note-second-corsus-beat-ixillis-both-once for=22-second-corsus-beat-ixillis-both-once}
Use guns. The axe can't follow the one that backs off.

No Frostborne yet? The Guardian Axe from this fight is your stand-in.
::::

::::note{#frost-knight-note-earth-bosses-ent-legs-whole for=24-earth-bosses-ent-legs-whole}
Guns only. The axe would hit the legs, and a broken leg spoils this kill.
::::

::::note{#frost-knight-note-earth-bosses-ent-legs-destroyed for=24-earth-bosses-ent-legs-destroyed}
This kill suits the axe. Pick one leg and stay on it, with [Corrosive Aura](db:mods/mod-corrosive-aura) on if you own it.
::::

::::note{#frost-knight-note-earth-bosses-singe-tail-whole for=24-earth-bosses-singe-tail-whole}
Use guns. He resists frost, and a swing from behind can catch the tail.
::::

::::note{#frost-knight-note-earth-bosses-singe-tail-cut for=24-earth-bosses-singe-tail-cut}
Use the axe on the tail while he's on the ground, and a gun when he takes off. He resists frost, so don't count on slowing him.
::::

::::note{#frost-knight-note-earth-bosses-singe-wings-broken for=24-earth-bosses-singe-wings-broken}
Use guns. The wings are easiest to hit when he rises, and the axe can't reach him then.
::::

::::note{#frost-knight-note-earth-dungeons-shroud for=25-earth-dungeons-shroud}
Keep a gun out. He teleports too much for the axe, so swing only when he appears beside you.
::::

::::note{#frost-knight-note-earth-dungeons-gorefist for=25-earth-dungeons-gorefist}
You need this one: [Mantle of Thorns](db:mods/mod-mantle-of-thorns) goes on your first gun. Save 5 Lumenite and 500 scrap for it.
::::

::::note{#frost-knight-note-earth-dungeons-mangler for=25-earth-dungeons-mangler}
**Once you own the axe:** All his attacks are melee, so [Mantle of Thorns](db:mods/mod-mantle-of-thorns) weakens every one and pays damage back. He has no weak spot, so the axe loses nothing.
::::

::::note{#frost-knight-note-earth-dungeons-brabus for=25-earth-dungeons-brabus}
[Mantle of Thorns](db:mods/mod-mantle-of-thorns) doesn't help against his shots. Fight from cover with your guns and keep the axe for the dogs.
::::

::::note{#frost-knight-note-earth-dungeons-leto-lab for=25-earth-dungeons-leto-lab}
The full set weighs 90. Your dodge becomes a flop onto the ground, so wear it for fights where you stand and trade hits.
::::

::::note{#frost-knight-note-earth-dungeons-splitter-riphide for=25-earth-dungeons-splitter-riphide}
**Once you own the axe:** A good fight for the full set: both mods on, then swing where the copies stand closest together. He resists frost a little.
::::

::::note{#frost-knight-note-earth-dungeons-penitent-wall for=25-earth-dungeons-penitent-wall}
Worth the search. [Leto's Amulet](db:trinkets/trk-letos-amulet) brings the full Leto's set from 90 weight down to 54, so you can roll again.

:::variant{when="!mod:extra-slots"}
It takes Terror Margin's place, so swap it in for fights where you must dodge.
:::
:::variant{when="mod:extra-slots"}
Wear it in the second amulet slot, next to Terror Margin.
:::
::::

::::note{#frost-knight-note-earth-small-tale-lizzes for=26-earth-small-tale-lizzes}
[Warrior](db:traits/trait-warrior) is one of your traits, and one surviving Liz is enough for it. You only need both for the gun.
::::

::::note{#frost-knight-note-earth-sites-talk-wailing-tree-mask for=27-earth-sites-talk-wailing-tree-mask}
[Bark Skin](db:traits/trait-bark-skin) is one of your traits: the heavier the armour, the more it adds. Do this before you [fight the tree](step:27-earth-sites-kill-wailing-tree) in another roll.
::::

::::note{#frost-knight-note-earth-sites-kill-wailing-tree for=27-earth-sites-kill-wailing-tree}
The [Twisted Idol](db:trinkets/trk-twisted-idol) takes 15 off your weight. That's just enough to roll in the full Leto's set.
::::

::::note{#frost-knight-note-earth-challengers-veil for=28-earth-challengers-veil}
Use a gun, as with Shroud. Swing only when it lands beside you.
::::

::::note{#frost-knight-note-earth-challengers-grout for=28-earth-challengers-grout}
Use the axe once his helpers are dead. [Mantle of Thorns](db:mods/mod-mantle-of-thorns) covers his sword.
::::

::::note{#frost-knight-note-earth-challengers-bahamut for=28-earth-challengers-bahamut}
Use guns. It resists frost, and it moves too far for the axe.
::::

::::note{#frost-knight-note-rhom-bosses-claviger-absorbing-nobody for=29-rhom-bosses-claviger-absorbing-nobody}
Use guns: he stays on the far side. Keep the axe for warriors that reach you.
::::

::::note{#frost-knight-note-rhom-bosses-harrow for=29-rhom-bosses-harrow}
His weak legs are in reach, so use the axe with [Mantle of Thorns](db:mods/mod-mantle-of-thorns). He's weak to corrosion too: switch on [Corrosive Aura](db:mods/mod-corrosive-aura) if you own it.
::::

::::note{#frost-knight-note-rhom-bosses-harrow-taking-weapon-back for=29-rhom-bosses-harrow-taking-weapon-back}
The axe keeps you close enough. Stay on his legs, and you're beside him when he kneels.
::::

::::note{#frost-knight-note-rhom-dungeons-raze for=30-rhom-dungeons-raze}
Use guns. His shriek is worst up close, and he resists frost.
::::

::::note{#frost-knight-note-rhom-dungeons-scourge for=30-rhom-dungeons-scourge}
Leave the axe. Bees fly out at every hit, and the Ghasts explode where you'd be standing. Bring a gun with heavy single shots, such as the Coach Gun.
::::

::::note{#frost-knight-note-rhom-dungeons-shade-shatter for=30-rhom-dungeons-shade-shatter}
**Once you own the axe:** Take the one with the glaive first: it comes to you. Both are weak to corrosion, so [Corrosive Aura](db:mods/mod-corrosive-aura) works well. They resist bleeding, so [Razorstone](db:trinkets/trk-razorstone) does little.
::::

::::note{#frost-knight-note-rhom-dungeons-maul for=30-rhom-dungeons-maul}
**Once you own the axe:** Put your back to a wall, switch on [Mantle of Thorns](db:mods/mod-mantle-of-thorns) and let the pack come to you. Shoot the Houndmaster first.
::::

::::note{#frost-knight-note-rhom-dungeons-lost-gantry for=30-rhom-dungeons-lost-gantry}
**Once you own the axe:** Hold the corridor with the axe and both mods. Shoot the Ghasts before they get to you.
::::

::::note{#frost-knight-note-rhom-challengers-stalker for=32-rhom-challengers-stalker}
Back to a wall, [Mantle of Thorns](db:mods/mod-mantle-of-thorns) on, and let the hounds come to the axe.
::::

::::note{#frost-knight-note-rhom-challengers-fade-fracture for=32-rhom-challengers-fade-fracture}
Axe on the one with the glaive. [Corrosive Aura](db:mods/mod-corrosive-aura) works well on both.
::::

::::note{#frost-knight-note-rhom-challengers-torment for=32-rhom-challengers-torment}
Leave the axe. The bees and Ghasts punish anyone close. Bring a gun with heavy single shots.
::::

::::note{#frost-knight-note-corsus-bosses-unclean-pot for=33-corsus-bosses-unclean-pot}
A small room, one target and no helpers: use the axe. He's weak to corrosion, so switch on [Corrosive Aura](db:mods/mod-corrosive-aura) if you own it. Frost and bleeding do little.
::::

::::note{#frost-knight-note-corsus-bosses-iskal-queen for=33-corsus-bosses-iskal-queen}
Guns while she sits or flies, the axe once she's on foot. She resists frost and corrosion, so [Mantle of Thorns](db:mods/mod-mantle-of-thorns) is the mod to use.
::::

::::note{#frost-knight-note-corsus-dungeons-canker for=34-corsus-dungeons-canker}
You need this one: [Corrosive Aura](db:mods/mod-corrosive-aura) goes on your second gun. He resists corrosion himself, so don't use it on him.
::::

::::note{#frost-knight-note-corsus-dungeons-thrall for=34-corsus-dungeons-thrall}
**Once you own the axe:** He's best fought close, which suits the axe. Use a gun on the helpers.
::::

::::note{#frost-knight-note-corsus-dungeons-dream-eater for=34-corsus-dungeons-dream-eater}
**Once you own the axe:** The axe works well here. Wear [Razorstone](db:trinkets/trk-razorstone) if you own it. If not, bring [Hot Shot](db:mods/mod-hot-shot) for the burning.

:::plan
Land a charged hit just before two thirds and one third health. The bleeding shows you the real one.
:::
::::

::::note{#frost-knight-note-corsus-dungeons-barbed-terror for=34-corsus-dungeons-barbed-terror}
Bring a precise gun and leave the axe. The weak spots are the eyes and the neck. It resists corrosion.
::::

::::note{#frost-knight-note-corsus-dungeons-kill-margosh for=34-corsus-dungeons-kill-margosh}
Use guns. He runs and burrows, and the axe won't catch him.
::::

::::note{#frost-knight-note-corsus-challengers-queensguard for=36-corsus-challengers-queensguard}
Fight him with the axe.

:::plan
Have Corrosive Aura ready for the moment he goes down, so your swings stop the first revive.
:::
::::

::::note{#frost-knight-note-yaesha-bosses-ravager-fought for=37-yaesha-bosses-ravager-fought}
It takes extra damage from frost, so the axe hits hard. Use a gun on the riders. With [Razorstone](db:trinkets/trk-razorstone), a charged hit keeps it bleeding while it's gone.
::::

::::note{#frost-knight-note-yaesha-bosses-totem-father for=37-yaesha-bosses-totem-father}
He comes to you, so use the axe. In the full Leto's set you flop instead of rolling: stay well away from the edge.
::::

::::note{#frost-knight-note-yaesha-bosses-totem-father-totem-red for=37-yaesha-bosses-totem-father-totem-red}
Use a long-range gun. He never comes close enough for the axe.
::::

::::note{#frost-knight-note-yaesha-dungeons-warden for=38-yaesha-dungeons-warden}
**Once you own the axe:** Shoot the bells with a gun. Take the axe to him only when no bell is standing.
::::

::::note{#frost-knight-note-yaesha-dungeons-onslaught for=38-yaesha-dungeons-onslaught}
**Once you own the axe:** He appears right beside you, so use the axe.

:::plan
Swing after his swipe, not before it.
:::
::::

::::note{#frost-knight-note-yaesha-dungeons-stormcaller for=38-yaesha-dungeons-stormcaller}
**Once you own the axe:** Use the axe when he's on the ground, and a gun while he floats in the storm.
::::

::::note{#frost-knight-note-yaesha-dungeons-scald-sear for=38-yaesha-dungeons-scald-sear}
Guns for the one that flies. Use the axe on the other when he reloads. Both resist frost.
::::

::::note{#frost-knight-note-yaesha-sites-open-guardian-shrine for=39-yaesha-sites-open-guardian-shrine}
[Guardian's Blessing](db:traits/trait-guardians-blessing) is the trait to raise next. It cuts melee damage.
::::

::::note{#frost-knight-note-yaesha-challengers-kincaller for=40-yaesha-challengers-kincaller}
He takes extra damage from frost. Shoot the bells, then use the axe.
::::

::::note{#frost-knight-note-yaesha-challengers-tempest for=40-yaesha-challengers-tempest}
He takes extra damage from frost. Use the axe on the ground, a gun while he floats.
::::

::::note{#frost-knight-note-yaesha-challengers-fury for=40-yaesha-challengers-fury}
Use a precise gun. The axe can't reach it.
::::

::::note{#frost-knight-note-reisum-dungeons-brudvaak-vargr-vargr-first for=41-reisum-dungeons-brudvaak-vargr-vargr-first}
Use the axe on the wolf when she turns, and a gun while she keeps her distance. The rider resists frost more than she does.
::::

::::note{#frost-knight-note-reisum-dungeons-tian for=41-reisum-dungeons-tian}
**Once you own the axe:** He resists frost and bleeding, so expect less from the axe. Use it on the Blademaster and after his leaps.
::::

::::note{#frost-knight-note-reisum-dungeons-obryk for=41-reisum-dungeons-obryk}
Swing at his legs and back, so the mask stays whole. He resists frost.
::::

::::note{#frost-knight-note-reisum-dungeons-obryk-mask-broken for=41-reisum-dungeons-obryk-mask-broken}
Break the mask with a precise gun. The axe hits his body, and he can die too early.
::::

::::note{#frost-knight-note-reisum-dungeons-ikro for=41-reisum-dungeons-ikro}
**Once you own the axe:** Use the axe on the helpers and a gun on him. He resists frost.
::::

::::note{#frost-knight-note-reisum-dungeons-erfor for=41-reisum-dungeons-erfor}
**Once you own the axe:** His weak spot is the legs, right where the axe lands. He resists frost and bleeding.
::::

::::note{#frost-knight-note-reisum-sites-felmourn-burrow for=43-reisum-sites-felmourn-burrow}
Change to melee as soon as you have the axe and [Terror Margin](db:trinkets/trk-terror-margin), even in Scrapper armour. It comes at +5.
::::

::::note{#frost-knight-note-reisum-sites-free-krall-child for=43-reisum-sites-free-krall-child}
[Siphoner](db:traits/trait-siphoner) is one of your traits: more health from every hit.
::::

::::note{#frost-knight-note-reisum-sites-beat-meh-teh for=43-reisum-sites-beat-meh-teh}
The knees are right where the axe lands. It resists frost and bleeding.
::::

::::note{#frost-knight-note-reisum-sites-beat-tarloc for=43-reisum-sites-beat-tarloc}
Clear the village with guns, then use the axe on him. He resists frost.
::::

::::note{#frost-knight-note-full-upgrades-gun-20 for=48-full-upgrades-gun-20}
Pick a gun that holds [Mantle of Thorns](db:mods/mod-mantle-of-thorns) or [Corrosive Aura](db:mods/mod-corrosive-aura). A higher gun makes Mantle of Thorns stronger.
::::

::::note{#frost-knight-note-full-upgrades-melee-weapon-20 for=48-full-upgrades-melee-weapon-20}
The axe doesn't count: it stops at +10. Use the Scrap Hammer. [Rapid Strike](db:traits/trait-rapid-strike) then speeds up the axe too.
::::

::::note{#frost-knight-note-full-upgrades-boss-weapon-5 for=48-full-upgrades-boss-weapon-5}
Not the two guns named here. Take the axe from +5 to +10: 30 Lumenite, iron, scrap and 1 Simulacrum.
::::

::::note{#frost-knight-note-hunt-earth-earth-rings-amulets for=50-hunt-earth-earth-rings-amulets}
[Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) is the only one you want. Skip it if you already wear Burden of the Warlord.
::::

::::note{#frost-knight-note-hunt-rhom-rhom-rings-amulets for=51-hunt-rhom-rhom-rings-amulets}
[Leech Ember](db:trinkets/trk-leech-ember) heals you on melee hits. Hunt it only if you have no [Razorstone](db:trinkets/trk-razorstone).
::::

::::note{#frost-knight-note-hunt-corsus-corsus-rings-amulets for=52-hunt-corsus-corsus-rings-amulets}
[Razorstone](db:trinkets/trk-razorstone) is your ring: charged hits then cause bleeding. Stop when you have it.
::::

::::note{#frost-knight-note-hunt-reisum-reisum-rings-amulets for=54-hunt-reisum-reisum-rings-amulets}
[Burden of the Warlord](db:trinkets/trk-burden-of-the-warlord) adds 15% damage. Guns reach half as far with it, so take it off for bosses you have to shoot.
::::

:::step{#frost-knight-reisum-rolls kind=grind priority=recommended at="World Stone, Ward 13" est=1h30m after=19-homestead before=20-second-earth grants="Frostborne, before the second campaign" ifSkipped="The shared route finds it much later. Stay with guns until then" learn="hb:17-adventure#what-one-roll-holds"}
### Roll Reisum for Frostborne
1. At Ward 13's World Stone, roll **Reisum** in **Adventure** on Hell.
2. Look for **Felmourn Burrow** and follow [its step](step:43-reisum-sites-felmourn-burrow).
3. If it isn't there, tick off whatever else the roll holds and roll again.
4. Pick up [Burden of the Warlord](db:trinkets/trk-burden-of-the-warlord) if you see it.

Done when: you own Frostborne, or after about 1 hour 30 minutes you go on with the [Scrap Hammer](db:weapons/wpn-scrap-hammer).
:::

:::step{#frost-knight-earth-rolls kind=grind priority=recommended at="World Stone, Ward 13" est=1h30m after=frost-knight-reisum-rolls before=20-second-earth grants="Leto's set and Mantle of Thorns" ifSkipped="Wear Scrapper armour until the shared route reaches Leto's Lab" learn="hb:17-adventure#what-one-roll-holds"}
### Roll Earth for Leto's armour
1. Roll **Earth** in **Adventure** on Hell.
2. Look for the dungeon **Research Station Alpha** and follow [Leto's Lab](step:25-earth-dungeons-leto-lab).
3. If the dungeon is **Sunken Passage** instead, beat [Gorefist](step:25-earth-dungeons-gorefist) and have McCabe make [Mantle of Thorns](db:mods/mod-mantle-of-thorns).
4. Pick up [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) if you see it.

Done when: you own the three pieces, or after about 1 hour 30 minutes you go on in Scrapper armour.
:::
