---
id: goresword-brawler
title: "Goresword Brawler"
summary: "A sword that swings only charged attacks, and hits that heal you. For fights you'd rather have up close."
online: "The Goresword, Aegis and the Scrapper set"
sources:
  - { title: "Two From Hell builds, by Phemeto", url: "https://www.youtube.com/watch?v=1EA8nbZEaJQ", patch: "From Hell, with two extra mods" }
  - { title: "Gore Lord build, by Bolt Jamison", url: "https://www.youtube.com/watch?v=f7YmevP8Ij8", patch: "From Hell 1.1.2" }
  - { title: "Remnant Build Templates, by Cyono: Melee Vampire (traits)", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2203284254", patch: "Base game, December 2022" }
stages:
  - { id: gather, title: "Before the sword", from: "the first hour" }
  - { id: full, title: "Goresword", from: "goal:goresword-brawler-sword" }
goals:
  - id: goresword-brawler-sword
    kind: item
    target: "[Goresword](db:weapons/wpn-goresword)"
    by: "13-restock"
    unlocks: "Every swing counts as a charged attack"
  - id: goresword-brawler-aegis
    kind: item
    target: "[Aegis](db:weapons/wpn-aegis)"
    by: "13-restock"
    unlocks: "A shield and slow healing while you fight"
  - id: goresword-brawler-aura
    kind: item
    target: "[Corrosive Aura](db:mods/mod-corrosive-aura)"
    by: "34-corsus-dungeons"
    unlocks: "Everything near you takes up to 25% more damage"
gear:
  - slot: Melee
    tiers:
      - { stage: gather, item: "Your starting hatchet", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Scrap Hammer](db:weapons/wpn-scrap-hammer) from Rigs, 450 scrap" }
      - { stage: full, item: "[Goresword](db:weapons/wpn-goresword)", via: "step:13-restock-buy-goresword-aegis", fallback: "Another build. This one doesn't work without it" }
  - slot: Hand gun
    tiers:
      - { stage: gather, item: "[Submachine Gun](db:weapons/wpn-submachine-gun)", via: "step:02-earth-1-go-back-locked-room", fallback: "Your starting Repeater Pistol" }
      - { stage: full, item: "[Aegis](db:weapons/wpn-aegis)", via: "step:13-restock-buy-goresword-aegis", fallback: "Submachine Gun with [Mender's Aura](db:mods/mod-menders-aura)" }
  - slot: Long gun
    tiers:
      - { stage: gather, item: "[Coach Gun](db:weapons/wpn-coach-gun)", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Hunting Rifle](db:weapons/wpn-hunting-rifle) from Rigs, 600 scrap" }
      - { stage: full, item: "Any long gun with a free mod slot, holding [Corrosive Aura](db:mods/mod-corrosive-aura)", via: "step:34-corsus-dungeons-canker", fallback: "Mender's Aura in its place" }
  - slot: Armour
    tiers:
      - { stage: gather, item: "[Scrapper set](db:armour/set-scrapper)", via: "Rigs, 1,000 scrap in all", fallback: "Your starting set" }
  - slot: Amulet
    tiers:
      - { stage: full, item: "[Butcher's Fetish](db:trinkets/trk-butchers-fetish)", via: "Random find on Corsus", fallback: "[Locket of the Empress](db:trinkets/trk-locket-of-the-empress), 6 Dark Slivers" }
  - slot: Rings
    tiers:
      - { stage: full, item: "[Leech Ember](db:trinkets/trk-leech-ember) and [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler)", via: "Random finds on Rhom and Earth", fallback: "[Phasic Amber](db:trinkets/trk-phasic-amber), 4 Dark Slivers" }
---

::::play{#goresword-brawler-play}
- **The idea:** each swing is a charged attack, so everything that rewards charged hits works all the time. Leech Ember turns those hits into health.
- **Positioning and defence:** stay in reach and keep swinging. For 2 seconds after a swing you take 35% less melee damage. Shots and explosions still hurt in full.
- **Watch out for:** the sword adds 15 weight. With the Scrapper set you're at 55, so you dodge slowly. Helpers that explode are the biggest danger.
:::variant{when="mod:extra-slots"}
**Extra slots:** wear Phasic Amber as the third ring and Locket of the Empress as the second amulet.
:::
::::

::::play{#goresword-brawler-play-gather stage=gather}
- **Hotbar:** [Mender's Aura](db:mods/mod-menders-aura) on one gun.
- **In a fight:** use guns. Until you own the sword, melee only finishes weak enemies.
- **Bosses:** play another build here. This one starts after the first campaign.
::::

::::play{#goresword-brawler-play-full stage=full}
- **Hotbar:** Guardian on the [Aegis](db:weapons/wpn-aegis). Corrosive Aura on your long gun.
- **In a fight:** fire Guardian at the ground where you'll stand, switch on Corrosive Aura, then swing.
- **Bosses:** open the same way. Step out for the big attacks, and renew Guardian every 15 seconds. The Aegis is accurate enough for bosses that fly, but a ranged build is better there.
- **Exploding or burning helpers:** wear Locket of the Empress in place of Butcher's Fetish.
::::

::::bracket{#goresword-brawler-b-1 stage=gather levels="Up to about 50 trait points" after=12-ward-17}
- **Traits:** [Vigor](db:traits/trait-vigor) to 20, then [Endurance](db:traits/trait-endurance) to 10. Every build here uses both.
- **Gear check:** 18 Dark Slivers and 1,500 scrap saved.
::::

::::bracket{#goresword-brawler-b-2 stage=full levels="50 to 120 trait points" after=27-earth-sites}
- **Traits:** [Arcane Strike](db:traits/trait-arcane-strike), [Mother's Blessing](db:traits/trait-mothers-blessing), then [Warrior](db:traits/trait-warrior) and [Bark Skin](db:traits/trait-bark-skin) as you unlock them.
- **Where this list comes from:** neither video names traits. This is a sourced list for a similar melee build in the normal game.
- **Gear check:** the Goresword at +5 or better.
::::

::::bracket{#goresword-brawler-b-3 stage=full levels="120 trait points and up" after=48-full-upgrades}
- **Traits:** [Guardian's Blessing](db:traits/trait-guardians-blessing), [Hard Charger](db:traits/trait-hard-charger), [Rapid Strike](db:traits/trait-rapid-strike), [Siphoner](db:traits/trait-siphoner) and [Recovery](db:traits/trait-recovery).
- **Gear check:** the Goresword at +10, Scrapper armour and Corrosive Aura. Leech Ember is a random find: no luck yet? You hunt it [soon](step:51-hunt-rhom-rhom-rings-amulets).
:::variant{when="mod:trait-cap-60"}
**Higher cap:** Vigor past 20 first, then Warrior.
:::
::::

::::loot{#goresword-brawler-loot-1 from=00-setup to=13-restock}
- **Look for:** Dark Slivers. The main build comes first, then this one.
- **Equip if found:** nothing yet. Keep [Leech Ember](db:trinkets/trk-leech-ember) from Rhom and [Butcher's Fetish](db:trinkets/trk-butchers-fetish) from Corsus.
- **Swap when:** you own the Goresword and it's close to your guns' level.
::::

::::loot{#goresword-brawler-loot-2 from=14-rural to=55-strongest}
- **Look for:** the missing ring or amulet while you roll worlds.
- **Equip if found:** Leech Ember, Butcher's Fetish and [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler). [Corrosive Aura](step:34-corsus-dungeons-canker) for your long gun.
- **Swap when:** a boss flies, or its helpers explode. Change to the Blight Mage for that fight.
::::

::::note{#goresword-brawler-note-earth-1-go-back-locked-room for=02-earth-1-go-back-locked-room}
This gun carries you until the sword, so put your iron here and [Mender's Aura](db:mods/mod-menders-aura) on it.
::::

::::note{#goresword-brawler-note-earth-2-upgrade-gear-before-world for=03-earth-2-upgrade-gear-before-world}
After the gun, buy the [Scrapper set](db:armour/set-scrapper) from Rigs for 1,000 scrap. It's your armour for good.
::::

::::note{#goresword-brawler-note-earth-boss-craft-first-boss-weapon for=04-earth-boss-craft-first-boss-weapon}
Don't raise any of these. Your Lumenite is for the sword: 12 to reach +5.
::::

::::note{#goresword-brawler-note-earth-boss-buy-blightmaker for=04-earth-boss-buy-blightmaker}
A good gun until you own the sword. The bosses after the swamp pay for your own two weapons.
::::

::::note{#goresword-brawler-note-rhom-1-search-eastern-wind for=05-rhom-1-search-eastern-wind}
If the lost item is [Leech Ember](db:trinkets/trk-leech-ember), keep it. It turns your sword hits into healing later.
::::

::::note{#goresword-brawler-note-corsus-1-buy-ashen-mangrove for=08-corsus-1-buy-ashen-mangrove}
After this, stop spending. Your next **18 Dark Slivers and 1,500 scrap** are for the sword and the Aegis.
::::

::::note{#goresword-brawler-note-corsus-1-search-mist-fen-its for=08-corsus-1-search-mist-fen-its}
**Drowned Trench** is the dungeon you want. Its boss gives the material for [Corrosive Aura](db:mods/mod-corrosive-aura). Look out for [Butcher's Fetish](db:trinkets/trk-butchers-fetish) too: it's your amulet.
::::

::::note{#goresword-brawler-note-restock-buy-goresword-aegis for=13-restock-buy-goresword-aegis}
This is where your build starts. Buy the sword first, then take it to **+5**: 12 Lumenite, iron and scrap.

With the Scrapper set you're at 55 weight, so your dodge is slow.
::::

::::note{#goresword-brawler-note-restock-set-gear-next-campaign for=13-restock-set-gear-next-campaign}
Not the two guns named here. Raise the **Goresword**, then the Scrapper set, then the [Aegis](db:weapons/wpn-aegis).
::::

::::note{#goresword-brawler-note-rural-survive-barn-siege-rolled for=14-rural-survive-barn-siege-rolled}
Fire Guardian at the floor behind your wall and cut down the runners there. Use the [Aegis](db:weapons/wpn-aegis) on the gunmen.
::::

::::note{#goresword-brawler-note-reisum-1-beat-brudvaak-vargr-brudvaak for=16-reisum-1-beat-brudvaak-vargr-brudvaak}
Use the [Aegis](db:weapons/wpn-aegis) on the rider while he's mounted, and the sword when he's on foot. Don't swing where the wolf stands beside him.
::::

::::note{#goresword-brawler-note-reisum-2-hold-guardian-sanctum for=17-reisum-2-hold-guardian-sanctum}
Bring the **Submachine Gun** instead of the Aegis. Twelve rounds aren't enough for the wisps.
::::

::::note{#goresword-brawler-note-harsgaard-beat-harsgaard for=18-harsgaard-beat-harsgaard}
The [Aegis](db:weapons/wpn-aegis) is accurate enough for his mouth while he stands still. Use the sword when he walks.

:::plan
Swing after the third hit of his combo. Step away from the turning beam: it kills in one hit.
:::
::::

::::note{#goresword-brawler-note-homestead-beat-behemoth for=19-homestead-beat-behemoth}
Not a sword fight. Bring a long-range gun and plenty of ammo.
::::

::::note{#goresword-brawler-note-homestead-beat-the-tumbleweed for=19-homestead-beat-the-tumbleweed}
All its attacks are melee, and the sword cuts melee damage by 35% after each swing. It has no weak spot, so just keep hitting.
::::

::::note{#goresword-brawler-note-second-earth-roll-ashes-hell for=20-second-earth-roll-ashes-hell}
Before Earth's dungeons, buy [Locket of the Empress](db:trinkets/trk-locket-of-the-empress) from the third booth: 6 Dark Slivers and 500 scrap. It's your amulet against anything that burns or explodes, and your stand-in until you find Butcher's Fetish.
::::

::::note{#goresword-brawler-note-second-earth-clear-earth-again-using for=20-second-earth-clear-earth-again-using}
If the choice is open, the sword suits breaking a leg or cutting the tail. Leaving a part whole is a job for guns.
::::

::::note{#goresword-brawler-note-second-rhom-clear-rhom-again-using for=21-second-rhom-clear-rhom-again-using}
**The Spindle** is a gun fight, because the boss stands across the platform. **The Bunker** suits the sword: his legs are in reach.
::::

::::note{#goresword-brawler-note-second-corsus-beat-ixillis-both-once for=22-second-corsus-beat-ixillis-both-once}
Bring guns. The sword can't follow the one that backs off.
::::

::::note{#goresword-brawler-note-earth-bosses-ent-legs-whole for=24-earth-bosses-ent-legs-whole}
Guns only. The sword would hit the legs, and a broken leg spoils this kill.
::::

::::note{#goresword-brawler-note-earth-bosses-ent-legs-destroyed for=24-earth-bosses-ent-legs-destroyed}
This kill suits the sword. Pick one leg and stay on it.
::::

::::note{#goresword-brawler-note-earth-bosses-singe-tail-whole for=24-earth-bosses-singe-tail-whole}
Bring guns. A swing from behind can catch the tail or a wing.
::::

::::note{#goresword-brawler-note-earth-bosses-singe-tail-cut for=24-earth-bosses-singe-tail-cut}
Use the sword on the tail while he's on the ground, and wear [Locket of the Empress](db:trinkets/trk-locket-of-the-empress) against the fire. Use the [Aegis](db:weapons/wpn-aegis) when he takes off.
::::

::::note{#goresword-brawler-note-earth-bosses-singe-wings-broken for=24-earth-bosses-singe-wings-broken}
Use the [Aegis](db:weapons/wpn-aegis): accurate shots, no blast. The sword can't reach the wings when he rises.
::::

::::note{#goresword-brawler-note-earth-dungeons-shroud for=25-earth-dungeons-shroud}
**Once you own the sword and the Aegis:** Keep the [Aegis](db:weapons/wpn-aegis) out. He teleports too much for the sword, so swing only when he appears beside you.
::::

::::note{#goresword-brawler-note-earth-dungeons-gorefist for=25-earth-dungeons-gorefist}
Wear [Locket of the Empress](db:trinkets/trk-locket-of-the-empress). The Rot Warts explode around you, and your swings build resistance to them.
::::

::::note{#goresword-brawler-note-earth-dungeons-mangler for=25-earth-dungeons-mangler}
**Once you own the sword and the Aegis:** All his attacks are melee, and the sword cuts melee damage by 35% after each swing. He has no weak spot, so just keep hitting.
::::

::::note{#goresword-brawler-note-earth-dungeons-brabus for=25-earth-dungeons-brabus}
**Once you own the sword and the Aegis:** He shoots, and the sword only protects you from melee. Fire Guardian at your feet first, then close in while he reloads.
::::

::::note{#goresword-brawler-note-earth-dungeons-splitter-riphide for=25-earth-dungeons-splitter-riphide}
**Once you own the sword and the Aegis:** Swing where the copies stand closest together. They share one health bar, and each one you hit heals you if you wear Leech Ember.
::::

::::note{#goresword-brawler-note-earth-small-tale-lizzes for=26-earth-small-tale-lizzes}
[Warrior](db:traits/trait-warrior) is one of your traits, and one surviving Liz is enough for it. Use guns: you need to see both women.
::::

::::note{#goresword-brawler-note-earth-sites-talk-wailing-tree-mask for=27-earth-sites-talk-wailing-tree-mask}
[Bark Skin](db:traits/trait-bark-skin) is one of your traits. Do this before you [fight the tree](step:27-earth-sites-kill-wailing-tree) in another roll.
::::

::::note{#goresword-brawler-note-earth-challengers-veil for=28-earth-challengers-veil}
Use the [Aegis](db:weapons/wpn-aegis), as with Shroud. Swing only when it lands beside you.
::::

::::note{#goresword-brawler-note-earth-challengers-grout for=28-earth-challengers-grout}
Lead him away and kill the helpers with a gun. Then use the sword, with [Locket of the Empress](db:trinkets/trk-locket-of-the-empress) on.
::::

::::note{#goresword-brawler-note-earth-challengers-bahamut for=28-earth-challengers-bahamut}
Bring a gun. It moves too far for the sword, and a stray swing can break a wing.
::::

::::note{#goresword-brawler-note-rhom-bosses-claviger-absorbing-nobody for=29-rhom-bosses-claviger-absorbing-nobody}
Shoot him: he stays on the far side. The sword is for the warriors.
::::

::::note{#goresword-brawler-note-rhom-bosses-harrow for=29-rhom-bosses-harrow}
A good sword fight: his weak legs are right in front of you. He's weak to corrosion too, so switch on [Corrosive Aura](db:mods/mod-corrosive-aura) if you own it.
::::

::::note{#goresword-brawler-note-rhom-bosses-harrow-taking-weapon-back for=29-rhom-bosses-harrow-taking-weapon-back}
The sword keeps you close enough. Stay on his legs, and you're beside him when he kneels.
::::

::::note{#goresword-brawler-note-rhom-dungeons-raze for=30-rhom-dungeons-raze}
Bring guns. His shriek is worst up close, and the Sentinels shoot you while you swing.
::::

::::note{#goresword-brawler-note-rhom-dungeons-scourge for=30-rhom-dungeons-scourge}
The hardest one for a sword: the Ghasts explode around you. Bring guns with heavy single shots, or wear [Locket of the Empress](db:trinkets/trk-locket-of-the-empress) if you insist on melee.
::::

::::note{#goresword-brawler-note-rhom-dungeons-shade-shatter for=30-rhom-dungeons-shade-shatter}
**Once you own the sword and the Aegis:** The sword works well here. Take the one with the glaive first. Both are weak to corrosion, so use [Corrosive Aura](db:mods/mod-corrosive-aura) if you own it.
::::

::::note{#goresword-brawler-note-rhom-dungeons-maul for=30-rhom-dungeons-maul}
**Once you own the sword and the Aegis:** Put your back to a wall and let the pack come to you. Shoot the Houndmaster first.
::::

::::note{#goresword-brawler-note-rhom-dungeons-lost-gantry for=30-rhom-dungeons-lost-gantry}
**Once you own the sword and the Aegis:** Hold the corridor with the sword, standing in Guardian. Shoot the Ghasts before they get to you.
::::

::::note{#goresword-brawler-note-rhom-challengers-stalker for=32-rhom-challengers-stalker}
Back to a wall, and let the hounds come to the sword.
::::

::::note{#goresword-brawler-note-rhom-challengers-fade-fracture for=32-rhom-challengers-fade-fracture}
Sword on the one with the glaive. [Corrosive Aura](db:mods/mod-corrosive-aura) works well on both, if you own it.
::::

::::note{#goresword-brawler-note-rhom-challengers-torment for=32-rhom-challengers-torment}
Bring guns, as with Scourge. The Ghasts punish melee.
::::

::::note{#goresword-brawler-note-corsus-bosses-unclean-pot for=33-corsus-bosses-unclean-pot}
A small room, one target and no helpers: a good sword fight. He's weak to corrosion, so use [Corrosive Aura](db:mods/mod-corrosive-aura) if you own it.
::::

::::note{#goresword-brawler-note-corsus-bosses-iskal-queen for=33-corsus-bosses-iskal-queen}
Use the [Aegis](db:weapons/wpn-aegis) while she sits or flies, the sword once she's on foot. She resists corrosion.
::::

::::note{#goresword-brawler-note-corsus-dungeons-canker for=34-corsus-dungeons-canker}
You need this one: [Corrosive Aura](db:mods/mod-corrosive-aura) goes on your long gun. He resists corrosion himself, so don't use it on him.
::::

::::note{#goresword-brawler-note-corsus-dungeons-thrall for=34-corsus-dungeons-thrall}
**Once you own the sword and the Aegis:** He's best fought close, which suits the sword. Use the [Aegis](db:weapons/wpn-aegis) on the helpers.
::::

::::note{#goresword-brawler-note-corsus-dungeons-dream-eater for=34-corsus-dungeons-dream-eater}
**Once you own the sword and the Aegis:** Guardian fired **at the boss** causes bleeding for 15 seconds, and you need that here.

:::plan
Fire it just before two thirds and one third health. The real one is the one that bleeds.
:::
::::

::::note{#goresword-brawler-note-corsus-dungeons-barbed-terror for=34-corsus-dungeons-barbed-terror}
**Once you own the sword and the Aegis:** Use the [Aegis](db:weapons/wpn-aegis): the weak spots are the eyes and the neck. It resists corrosion.
::::

::::note{#goresword-brawler-note-corsus-dungeons-kill-margosh for=34-corsus-dungeons-kill-margosh}
**Once you own the sword and the Aegis:** Use the [Aegis](db:weapons/wpn-aegis). He runs and burrows, and the sword won't catch him.
::::

::::note{#goresword-brawler-note-corsus-challengers-queensguard for=36-corsus-challengers-queensguard}
Fight him with the sword.

:::plan
Have Corrosive Aura ready for the moment he goes down, so your swings stop the first revive.
:::
::::

::::note{#goresword-brawler-note-yaesha-bosses-ravager-fought for=37-yaesha-bosses-ravager-fought}
Sword while it's in reach, the [Aegis](db:weapons/wpn-aegis) on the riders. Renew Guardian while it's gone.
::::

::::note{#goresword-brawler-note-yaesha-bosses-totem-father for=37-yaesha-bosses-totem-father}
He comes to you, so use the sword. Your dodge is slow at 55 weight: stay well away from the edge.
::::

::::note{#goresword-brawler-note-yaesha-bosses-totem-father-totem-red for=37-yaesha-bosses-totem-father-totem-red}
Bring a long-range gun. He never comes close enough for the sword.
::::

::::note{#goresword-brawler-note-yaesha-dungeons-warden for=38-yaesha-dungeons-warden}
**Once you own the sword and the Aegis:** The [Aegis](db:weapons/wpn-aegis) breaks the bells, the sword does the rest. Go to him only when no bell is standing.
::::

::::note{#goresword-brawler-note-yaesha-dungeons-onslaught for=38-yaesha-dungeons-onslaught}
**Once you own the sword and the Aegis:** The sword works well here: he appears right beside you.

:::plan
Keep Guardian under you. Swing after his swipe.
:::
::::

::::note{#goresword-brawler-note-yaesha-dungeons-stormcaller for=38-yaesha-dungeons-stormcaller}
**Once you own the sword and the Aegis:** Use the sword when he's on the ground, and the [Aegis](db:weapons/wpn-aegis) while he floats in the storm.
::::

::::note{#goresword-brawler-note-yaesha-dungeons-scald-sear for=38-yaesha-dungeons-scald-sear}
One flies and both burn you, so this is a fight for guns. If you use the sword on the second one, wear [Locket of the Empress](db:trinkets/trk-locket-of-the-empress).
::::

::::note{#goresword-brawler-note-yaesha-sites-open-guardian-shrine for=39-yaesha-sites-open-guardian-shrine}
[Guardian's Blessing](db:traits/trait-guardians-blessing) is the trait to raise next. It cuts melee damage.
::::

::::note{#goresword-brawler-note-yaesha-challengers-interloper for=40-yaesha-challengers-interloper}
Bring a gun. The Infectors never stop, and they reach you while you swing.
::::

::::note{#goresword-brawler-note-yaesha-challengers-kincaller for=40-yaesha-challengers-kincaller}
The [Aegis](db:weapons/wpn-aegis) for the bells, the sword for him.
::::

::::note{#goresword-brawler-note-yaesha-challengers-tempest for=40-yaesha-challengers-tempest}
Sword on the ground, the [Aegis](db:weapons/wpn-aegis) while he floats.
::::

::::note{#goresword-brawler-note-yaesha-challengers-fury for=40-yaesha-challengers-fury}
The [Aegis](db:weapons/wpn-aegis) is accurate enough, but a long-range gun is easier.
::::

::::note{#goresword-brawler-note-reisum-dungeons-brudvaak-vargr-vargr-first for=41-reisum-dungeons-brudvaak-vargr-vargr-first}
Use the sword on the wolf when she turns, and the [Aegis](db:weapons/wpn-aegis) while she keeps her distance.
::::

::::note{#goresword-brawler-note-reisum-dungeons-tian for=41-reisum-dungeons-tian}
Use the sword after his leaps, and on the Blademaster. Stand in Guardian for the thrown daggers.
::::

::::note{#goresword-brawler-note-reisum-dungeons-obryk for=41-reisum-dungeons-obryk}
Swing at his legs and back, so the mask stays whole.
::::

::::note{#goresword-brawler-note-reisum-dungeons-obryk-mask-broken for=41-reisum-dungeons-obryk-mask-broken}
Use the [Aegis](db:weapons/wpn-aegis) on the mask. The sword hits his body, and he can die too early.
::::

::::note{#goresword-brawler-note-reisum-dungeons-ikro for=41-reisum-dungeons-ikro}
Sword on the helpers, the [Aegis](db:weapons/wpn-aegis) on him.
::::

::::note{#goresword-brawler-note-reisum-dungeons-erfor for=41-reisum-dungeons-erfor}
His weak spot is the legs, right where the sword lands.
::::

::::note{#goresword-brawler-note-reisum-sites-free-krall-child for=43-reisum-sites-free-krall-child}
[Siphoner](db:traits/trait-siphoner) is one of your traits: more health from every hit.
::::

::::note{#goresword-brawler-note-reisum-sites-beat-meh-teh for=43-reisum-sites-beat-meh-teh}
The knees are right where the sword lands.
::::

::::note{#goresword-brawler-note-reisum-sites-beat-tarloc for=43-reisum-sites-beat-tarloc}
Clear the village with a gun, then use the sword on him.
::::

::::note{#goresword-brawler-note-full-upgrades-melee-weapon-20 for=48-full-upgrades-melee-weapon-20}
The Goresword doesn't count: it stops at +10. Use the Scrap Hammer. [Rapid Strike](db:traits/trait-rapid-strike) then speeds up the sword too.
::::

::::note{#goresword-brawler-note-full-upgrades-boss-weapon-5 for=48-full-upgrades-boss-weapon-5}
Not the two guns named here. Take the **Goresword** to **+10**, then the [Aegis](db:weapons/wpn-aegis).
::::

::::note{#goresword-brawler-note-sliver-shop-rings for=49-sliver-shop-rings}
[Phasic Amber](db:trinkets/trk-phasic-amber) is the one for you if a ring is still missing: each kill can give you a shield against one hit.
::::

::::note{#goresword-brawler-note-hunt-earth-earth-rings-amulets for=50-hunt-earth-earth-rings-amulets}
[Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler) is the only one you want here.
::::

::::note{#goresword-brawler-note-hunt-rhom-rhom-rings-amulets for=51-hunt-rhom-rhom-rings-amulets}
[Leech Ember](db:trinkets/trk-leech-ember) is your most important ring. Roll for it until you have it, then stop.
::::

::::note{#goresword-brawler-note-hunt-corsus-corsus-rings-amulets for=52-hunt-corsus-corsus-rings-amulets}
[Butcher's Fetish](db:trinkets/trk-butchers-fetish) is your amulet: with this sword it's always active.
::::
