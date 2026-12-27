---
id: bullet-hose
title: "Bullet Hose"
summary: "Two automatic guns and armour that gives bullets back. Easy to put together on Earth, so it's the build to start with."
online: "The Bandit set and the Chicago Typewriter"
sources:
  - { title: "You ARE the Doomsday Prepper, by Violent Orange", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2142291916", patch: "Swamps of Corsus, July 2020" }
  - { title: "Remnant Build Templates, by Cyono", url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2203284254", patch: "Final patch, December 2022" }
stages:
  - { id: early, title: "Starting guns", from: "the first hour" }
  - { id: full, title: "Bandit set", from: "goal:bullet-hose-bandit" }
goals:
  - id: bullet-hose-smg
    kind: item
    target: "[Submachine Gun](db:weapons/wpn-submachine-gun)"
    by: "02-earth-1"
    unlocks: "Your second gun for the whole build"
  - id: bullet-hose-bandit
    kind: item
    target: "[Bandit set](db:armour/set-bandit), three pieces"
    by: "27-earth-sites"
    unlocks: "A 40% chance to get back each bullet that hits, and 25% more maximum ammo"
    steps: [bullet-hose-earth-rolls]
  - id: bullet-hose-typewriter
    kind: item
    target: "[Chicago Typewriter](db:weapons/wpn-chicago-typewriter)"
    by: "26-earth-small"
    unlocks: "The main gun"
    steps: [bullet-hose-earth-rolls]
gear:
  - slot: Long gun
    tiers:
      - { stage: early, item: "[Coach Gun](db:weapons/wpn-coach-gun)", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Hunting Rifle](db:weapons/wpn-hunting-rifle) from Rigs, 600 scrap" }
      - { stage: full, item: "[Chicago Typewriter](db:weapons/wpn-chicago-typewriter) with [Hot Shot](db:mods/mod-hot-shot)", via: "step:26-earth-small-tale-lizzes", fallback: "[Assault Rifle](db:weapons/wpn-assault-rifle), from [the Supply Run](step:26-earth-small-supply-run)" }
  - slot: Hand gun
    tiers:
      - { stage: early, item: "[Submachine Gun](db:weapons/wpn-submachine-gun)", via: "step:02-earth-1-go-back-locked-room", fallback: "Your starting Repeater Pistol" }
      - { stage: full, item: "[Submachine Gun](db:weapons/wpn-submachine-gun) with [Mender's Aura](db:mods/mod-menders-aura)", via: "step:02-earth-1-go-back-locked-room", fallback: "[Machine Pistol](db:weapons/wpn-machine-pistol), from Ward Prime" }
  - slot: Melee
    tiers:
      - { stage: early, item: "Your starting hatchet", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "Scrap Sword from Rigs, 450 scrap" }
      - { stage: full, item: "[Scrap Sword](db:weapons/wpn-scrap-sword)", via: "step:13-restock-buy-starting-kits", fallback: "Your starting hatchet" }
  - slot: Armour
    tiers:
      - { stage: early, item: "Your starting Cultist set", via: "step:01-ward-13-choose-ex-cultist-kit", fallback: "[Scrapper set](db:armour/set-scrapper) from Rigs, 1,000 scrap in all" }
      - { stage: full, item: "[Bandit set](db:armour/set-bandit)", via: "step:27-earth-sites-trade-watch-brabus", fallback: "[Scrapper set](db:armour/set-scrapper)" }
  - slot: Amulet
    tiers:
      - { stage: full, item: "[Gunslinger's Charm](db:trinkets/trk-gunslingers-charm)", via: "Random find on Earth", fallback: "[Heart of Darkness](db:trinkets/trk-heart-of-darkness): more damage, but healing leaves you fragile" }
  - slot: Rings
    tiers:
      - { stage: full, item: "[Gunslinger's Ring](db:trinkets/trk-gunslingers-ring) and [Stockpile Circlet](db:trinkets/trk-stockpile-circlet)", via: "Random finds on Earth", fallback: "[Stone of Balance](db:trinkets/trk-stone-of-balance), from Yaesha" }
---

::::play{#bullet-hose-play}
- **The idea:** hold the trigger. Fast guns get the most from armour that returns bullets, and you can fight from a safe distance.
- **Positioning and defence:** stay at close to middle range, where both guns hit hardest. Dodge sideways and keep moving. This armour won't save you from a big hit.
- **Watch out for:** the refund only works on bullets that hit. Stop firing when the target runs behind something. Hell has far bigger crowds, so carry an Ammo Box for long fights.
- **When to move on:** this is the starter. Change to the [Blight Mage](hb:22-builds#picking-one) as its guns arrive. Nobody we found shows this build on Hell.
:::variant{when="mod:extra-slots"}
**Extra slots:** add [Stone of Balance](db:trinkets/trk-stone-of-balance) as the third ring. [Heart of Darkness](db:trinkets/trk-heart-of-darkness) can be the second amulet once you rarely need to heal.
:::
::::

::::play{#bullet-hose-play-early stage=early}
- **Hotbar:** [Mender's Aura](db:mods/mod-menders-aura) on the long gun until you own the Submachine Gun, then move it there. Buy [Hot Shot](db:mods/mod-hot-shot) from McCabe for the long gun.
- **In a fight:** drop single enemies with the long gun. Use the fast gun when a group comes close.
- **Bosses:** switch on Hot Shot as the fight opens, and stand in Mender's Aura when you need health. Kill the boss's helpers with the fast gun.
::::

::::play{#bullet-hose-play-full stage=full}
- **Hotbar:** Hot Shot on the [Chicago Typewriter](db:weapons/wpn-chicago-typewriter), Mender's Aura on the [Submachine Gun](db:weapons/wpn-submachine-gun).
- **In a fight:** Submachine Gun for ordinary enemies. Save the Typewriter for the big ones.
- **Bosses:** use Hot Shot, then hold down the Typewriter's trigger. It gets more accurate the longer you fire. Later, [Song of Swords](db:mods/mod-song-of-swords) can replace Hot Shot for more damage.
::::

::::bracket{#bullet-hose-b-1 stage=early levels="First 20 trait points"}
- **Traits:** [Vigor](db:traits/trait-vigor) to 10, then [Endurance](db:traits/trait-endurance) to 5, then the rest of Vigor.
- **Gear check:** the Submachine Gun, Mender's Aura and Hot Shot.
::::

::::bracket{#bullet-hose-b-2 stage=early levels="20 to 50 trait points"}
- **Traits:** [Quick Hands](db:traits/trait-quick-hands) from Earth's world boss to 20. Then [Spirit](db:traits/trait-spirit), to use mods more often.
- **Gear check:** the Bandit set, or Scrapper armour upgraded as far as your iron allows.
::::

::::bracket{#bullet-hose-b-3 stage=full levels="50 trait points and up"}
- **Traits:** [Handling](db:traits/trait-handling) and [Trigger Happy](db:traits/trait-trigger-happy) as soon as you unlock them. Then [Executioner](db:traits/trait-executioner) and [Kingslayer](db:traits/trait-kingslayer).
- **Gear check:** Typewriter and Submachine Gun as high as your materials allow. A gun at +20 is what unlocks Trigger Happy.
:::variant{when="mod:trait-cap-60"}
**Higher cap:** once Vigor is at 20, take Trigger Happy past 20 first. It suits both guns at all times.
:::
::::

::::loot{#bullet-hose-loot-1 from=00-setup to=04-earth-boss}
- **Look for:** anything that fires fast.
- **Equip if found:** [Submachine Gun](db:weapons/wpn-submachine-gun) from the locked room in Ward 13. [Gunslinger's Charm](db:trinkets/trk-gunslingers-charm), [Gunslinger's Ring](db:trinkets/trk-gunslingers-ring) and [Stockpile Circlet](db:trinkets/trk-stockpile-circlet) are random finds here.
- **Swap when:** you own the Submachine Gun. It replaces the pistol at once.
::::

::::loot{#bullet-hose-loot-2 from=05-rhom-1 to=13-restock}
- **Look for:** scrap and iron for two guns.
- **Equip if found:** [Stone of Balance](db:trinkets/trk-stone-of-balance) on Yaesha, in place of the Stockpile Circlet.
- **Swap when:** you own the Bandit set and the Typewriter, from the Earth rolls at the start of this stretch.
::::

::::loot{#bullet-hose-loot-3 from=14-rural to=55-strongest}
- **Look for:** missing pieces while you roll Earth.
- **Equip if found:** [Heart of Darkness](db:trinkets/trk-heart-of-darkness) from the Fetid Pools, and [Song of Swords](db:mods/mod-song-of-swords) once you have the Warden's material.
- **Swap when:** a boss punishes standing in the open. Change to another loadout for that fight.
::::

:::step{#bullet-hose-earth-rolls kind=grind priority=recommended at="World Stone, Ward 13" est=2h after=04-earth-boss before=05-rhom-1 grants="The Bandit set and the Chicago Typewriter, before Rhom. Skip it if you plan to change to the Blight Mage soon" ifSkipped="Carry on with your starting guns and Scrapper armour. The shared route finds both later" learn="hb:17-adventure#what-one-roll-holds"}
### Roll Earth for the armour and the gun
Adventure mode leaves your campaign alone. Keep each piece as you find it.

1. At Ward 13's World Stone, open the world settings and roll **Earth** in **Adventure** on Hell.
2. For the armour, find Mud Tooth's crashed helicopter and get [the watch](step:27-earth-sites-hear-mud-tooth-out). Then find the dungeon **Cutthroat Channel**, in this roll or a later one, and [trade it](step:27-earth-sites-trade-watch-brabus) without fighting.
3. For the gun you need the dungeon **The Warren**, which leads to **Land's End**. See [A Tale of Two Lizzes](step:26-earth-small-tale-lizzes).
4. If a roll has neither, tick off whatever else it holds and roll again.

Done when: you own both, or after about 2 hours you move on with what you have.
:::
