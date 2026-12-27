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

::::bracket{#goresword-brawler-b-1 stage=gather levels="Up to about 50 trait points"}
- **Traits:** [Vigor](db:traits/trait-vigor) to 20, then [Endurance](db:traits/trait-endurance) to 10. Every build here uses both.
- **Gear check:** 18 Dark Slivers and 1,500 scrap saved.
::::

::::bracket{#goresword-brawler-b-2 stage=full levels="50 to 120 trait points"}
- **Traits:** [Arcane Strike](db:traits/trait-arcane-strike), [Mother's Blessing](db:traits/trait-mothers-blessing), then [Warrior](db:traits/trait-warrior) and [Bark Skin](db:traits/trait-bark-skin) as you unlock them.
- **Where this list comes from:** neither video names traits. This is a sourced list for a similar melee build in the normal game.
- **Gear check:** the Goresword at +5 or better.
::::

::::bracket{#goresword-brawler-b-3 stage=full levels="120 trait points and up"}
- **Traits:** [Guardian's Blessing](db:traits/trait-guardians-blessing), [Hard Charger](db:traits/trait-hard-charger), [Rapid Strike](db:traits/trait-rapid-strike), [Siphoner](db:traits/trait-siphoner) and [Recovery](db:traits/trait-recovery).
- **Gear check:** the Goresword at +10, Scrapper armour, Leech Ember and Corrosive Aura.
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
- **Equip if found:** Leech Ember, Butcher's Fetish and [Burden of the Gambler](db:trinkets/trk-burden-of-the-gambler).
- **Swap when:** a boss flies, or its helpers explode. Change to the Blight Mage for that fight.
::::
