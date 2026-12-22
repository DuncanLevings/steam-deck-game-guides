---
id: magic-barrier
title: "Magic Barrier"
summary: "Hold a beam on the boss behind a thick magic barrier. Strong late, fragile until then: the hardest of the three builds on Hard."
sources:
  - { title: "Specialised builds, magic section (Core Keeper Japanese wiki)", url: "https://wikiwiki.jp/core_keeper/%E7%89%B9%E5%8C%96%E3%83%93%E3%83%AB%E3%83%89", patch: "1.3.0.6" }
  - { title: "Best Magic Build (Core Keeper Wikidom)", url: "https://core-keeper.run-digital.com/en/guide/magic-build/", patch: "1.3.1.0" }
  - { title: "Mage build (Cozy Checklist)", url: "https://cozychecklist.com/core-keeper/builds/mage-burst-build/", patch: "1.3" }
  - { title: "Core Codex III and IV", url: "https://read.core-codex.com/codex-2", patch: "1.3.0.6" }
online: "In the Sunken Sea, with the Sorcerer set; full strength with Titan Breath"
skip:
  - { step: 65-magic-one-session, why: "Your main weapon trains Magic. Skip it if Magic is already 100" }
  - { step: 66-magic-two-magic-100, why: "Your main weapon trains Magic. Skip it if Magic is already 100" }
stages:
  - { id: early, title: "First staffs", from: "the start" }
  - { id: mid, title: "Barrier engine", from: "the Great Wall" }
  - { id: titan, title: "Titan Breath", from: "the third hydra" }
goals:
  - id: magic-barrier-soaring
    kind: item
    target: "[Soaring Headgear](db:gear/soaring-headgear), [Soaring Poncho](db:gear/soaring-poncho) and [Soaring Pants](db:gear/soaring-pants) worn"
    by: "13-azeos"
    unlocks: "Enough barrier for the Great Wall and beyond"
    steps: [magic-barrier-soaring-farm]
  - id: magic-barrier-sorcerer
    kind: item
    target: "[Sorcerer Robe](db:gear/sorcerer-robe), [Sorcerer Pants](db:gear/sorcerer-pants) and a barrier helm worn"
    by: "30-frontier"
    unlocks: "The barrier engine: your barrier becomes damage"
    steps: [magic-barrier-sorcerer-farm]
  - id: magic-barrier-titan
    kind: item
    target: "[Titan Breath](db:gear/titan-breath) assembled"
    by: "36-core-commander"
    unlocks: "The build's final weapon"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "[Simple Staff](db:gear/simple-staff), then [Arcane Staff](db:gear/arcane-staff) or [Fireball Staff](db:gear/fireball-staff)", via: "Your background; :spoiler[Ghorm] and :spoiler[Malugaz]", fallback: "Keep the [Simple Staff](db:gear/simple-staff) and upgrade it" }
      - { stage: mid, item: "[Sun Caller](db:gear/sun-caller) or [Scholar's Staff](db:gear/scholars-staff)", via: ":spoiler[Azeos]; Caveling Scholars in the Metropolis", fallback: "[Fireball Staff](db:gear/fireball-staff)" }
      - { stage: titan, item: "[Titan Breath](db:gear/titan-breath), level 20, with a [Chaos Staff](db:gear/chaos-staff) for slow targets", via: "[Assemble it](step:34-pyrdra-titan-breath); [the Rift Statue](step:38-passage-pandoric)", fallback: "[Sun Caller](db:gear/sun-caller)" }
  - slot: Helm
    tiers:
      - { stage: early, item: "[Apprentice Hat](db:gear/apprentice-hat), then [Soaring Headgear](db:gear/soaring-headgear)", via: ":spoiler[Glurch]; :spoiler[Malugaz]", fallback: "A copper helm" }
      - { stage: mid, item: "[Sorcerer Hood](db:gear/sorcerer-hood)", via: "[The Sorcerer hunt](step:magic-barrier-sorcerer-farm)", fallback: "[Soaring Headgear](db:gear/soaring-headgear)" }
      - { stage: titan, item: "[Sorcerer Hood](db:gear/sorcerer-hood), level 20", via: "[The upgrades](step:magic-barrier-final-upgrades)", fallback: "[Arcane Monk Blindfold](db:gear/arcane-monk-blindfold) if mana runs out" }
  - slot: Chest
    tiers:
      - { stage: early, item: "[Apprentice Robe](db:gear/apprentice-robe), then [Soaring Poncho](db:gear/soaring-poncho)", via: ":spoiler[Glurch]; :spoiler[Malugaz]", fallback: "A copper breastplate" }
      - { stage: mid, item: "[Sorcerer Robe](db:gear/sorcerer-robe)", via: "[The Sorcerer hunt](step:magic-barrier-sorcerer-farm)", fallback: "[Soaring Poncho](db:gear/soaring-poncho)" }
      - { stage: titan, item: "[Sorcerer Robe](db:gear/sorcerer-robe), level 20", via: "[The upgrades](step:magic-barrier-final-upgrades)", fallback: "[Arcane Monk Cloak](db:gear/arcane-monk-cloak) if mana runs out" }
  - slot: Legs
    tiers:
      - { stage: early, item: "[Apprentice Pants](db:gear/apprentice-pants), then [Soaring Pants](db:gear/soaring-pants)", via: ":spoiler[Glurch]; :spoiler[Malugaz]", fallback: "Copper legs" }
      - { stage: mid, item: "[Sorcerer Pants](db:gear/sorcerer-pants)", via: "[The Sorcerer hunt](step:magic-barrier-sorcerer-farm)", fallback: "[Soaring Pants](db:gear/soaring-pants)" }
      - { stage: titan, item: "[Sorcerer Pants](db:gear/sorcerer-pants), level 20", via: "[The upgrades](step:magic-barrier-final-upgrades)", fallback: "[Arcane Monk Leggings](db:gear/arcane-monk-leggings) if mana runs out" }
  - slot: Necklace
    tiers:
      - { stage: early, item: "[Gold Crystal Necklace](db:gear/gold-crystal-necklace)", via: "Jewelry Workbench", fallback: "None" }
      - { stage: mid, item: "[Enigmatic Necklace](db:gear/enigmatic-necklace)", via: "Desert dungeon chests", fallback: "[Gold Crystal Necklace](db:gear/gold-crystal-necklace)" }
      - { stage: titan, item: "[Warped Necklace](db:gear/warped-necklace)", via: "Alien crates in the Frontier", fallback: "[Enigmatic Necklace](db:gear/enigmatic-necklace)" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Glow Tulip Ring](db:gear/glow-tulip-ring) and [Crescent Ring](db:gear/crescent-ring), then [Boundary Ring](db:gear/boundary-ring)", via: "Jewelry Workbench; :spoiler[Glurch]; locked iron chests", fallback: "One [Glow Tulip Ring](db:gear/glow-tulip-ring)" }
      - { stage: mid, item: "[Boundary Ring](db:gear/boundary-ring) and [Sacred Ring](db:gear/sacred-ring)", via: "Desert dungeon chests", fallback: "[Boundary Ring](db:gear/boundary-ring) and [Glow Tulip Ring](db:gear/glow-tulip-ring)" }
      - { stage: titan, item: "[Warped Ring](db:gear/warped-ring) and [Sacred Ring](db:gear/sacred-ring)", via: "Alien crates in the Frontier", fallback: "[Boundary Ring](db:gear/boundary-ring) and [Sacred Ring](db:gear/sacred-ring)" }
  - slot: Off-hand
    tiers:
      - { stage: early, item: "[Wooden Shield](db:gear/wooden-shield), then [Rift Lens](db:gear/rift-lens)", via: "Crafted; :spoiler[the Hive Mother], :spoiler[Malugaz]", fallback: "[Iron Shield](db:gear/iron-shield)" }
      - { stage: mid, item: "[Blue Leather Tome](db:gear/blue-leather-tome), with a [Moonstone](db:gear/moonstone) for hard fights", via: "Craft it at :spoiler[Malugaz]'s statue; :spoiler[Omoroth]", fallback: "[Rift Lens](db:gear/rift-lens)" }
      - { stage: titan, item: "[Blue Leather Tome](db:gear/blue-leather-tome) for damage, [Moonstone](db:gear/moonstone) for safety", via: "[The upgrades](step:magic-barrier-final-upgrades)", fallback: "Either one" }
  - slot: Pet
    tiers:
      - { stage: early, item: "The orange slime from your first egg", via: "[Your first pet](step:03-clay-caves-first-pet)", fallback: "None" }
      - { stage: mid, item: "[Arcane Symbiote](db:pets/arcane-symbiote)", via: "Arcane Eggs from Floracadas and locked scarlet chests", fallback: "Your current pet" }
      - { stage: titan, item: "[Arcane Symbiote](db:pets/arcane-symbiote), level 10", via: "It levels as you fight", fallback: "Your current pet" }
---

::::play{#magic-barrier-play}
- **The idea:** your **magic barrier** soaks hits, and **The best offense** turns 20% of it into magic damage. Barrier is both your health bar and your damage.
- **In a fight:** start at full barrier, attack from range, and back off when it breaks. It refills after 6 seconds without a hit.
- **Mana:** an empty pool means no damage at all. Keep a sword or bow on the hotbar, since neither costs mana, and stop casting before you hit zero.
- **Off-hand:** the [Moonstone](db:gear/moonstone) while you learn a boss, the [Blue Leather Tome](db:gear/blue-leather-tome) after.
- **Watch out for:** you have almost no armour. Never wear the [Glass Bead Necklace](db:gear/glass-bead-necklace): it raises the damage you take by 30%.
- **Know the risk:** one source lost four of five solo tries at :spoiler[the Core Commander] on Hard with an all-damage version. This plan keeps more defence, but no source shows a solo Hard clear.
- **Hotbar:** your staff, a sword or bow for an empty pool, a pickaxe, mana and healing potions, food.
::::

::::play{#magic-barrier-play-early stage=early}
- **Background:** Mage. It starts with a [Simple Staff](db:gear/simple-staff).
- **Early fights:** staffs are slow. Cast from range, then finish with a copper sword while mana refills.
- **Blink:** the [Rift Lens](db:gear/rift-lens) moves you out of danger. Use it instead of a shield once you have it.
- **Bosses:** cast from as far as you can. When the barrier breaks, only dodge until it comes back.
::::

::::play{#magic-barrier-play-mid stage=mid}
- **[Sun Caller](db:gear/sun-caller)** breaks blocks. Never fire it near your base.
- **Bosses:** beam or bolts at full barrier, back off when it breaks, drink a mana potion during the break.
- **From the Sorcerer set on:** stay near full mana. The set hits harder the more mana you have left.
::::

::::play{#magic-barrier-play-titan stage=titan}
- **[Titan Breath](db:gear/titan-breath)** grows stronger the longer you keep hitting, and loses it 2.5 seconds after you stop. Keep the beam on the boss even while you move.
- **Bosses that jump around a lot:** use the [Chaos Staff](db:gear/chaos-staff).
- **:spoiler[Urschleim]:** barrier doesn't save you from his touch. Speed gear and range only.
- **Bosses:** start at full barrier and full mana, with the [Moonstone](db:gear/moonstone) on until you know the attacks. A broken barrier means back off, even if the beam loses its power.
::::

::::bracket{#magic-barrier-s-25 stage=early levels="Magic 5–25"}
- **Magic talents:** **True sight** to 5: 5% critical chance.
- **Vitality talents:** **Maxed out!** as points come in.
- **Gear check:** Apprentice set, [Glow Tulip Ring](db:gear/glow-tulip-ring).
::::

::::bracket{#magic-barrier-s-50 stage=early levels="Magic 30–50"}
- **Magic talents:** **Mana channeling** to 5: half the cost back on a critical hit.
- **Vitality talents:** **Strong and healthy**.
- **Gear check:** Soaring set, [Boundary Ring](db:gear/boundary-ring), [Fireball Staff](db:gear/fireball-staff).
- **Other trees:** spend their points as they come: [the picks for every character](hb:06-skills-and-talents#talent-points-and-resets).
::::

::::bracket{#magic-barrier-s-75 stage=mid levels="Magic 55–75"}
- **Magic talents:** **Mental defense** to 5: extra maximum mana becomes barrier.
- **Vitality talents:** **Lingering potions** to 5.
- **Upgrades:** staff first, then the robe.
- **Gear check:** Sorcerer set, [Blue Leather Tome](db:gear/blue-leather-tome), [Sacred Ring](db:gear/sacred-ring).
::::

::::bracket{#magic-barrier-s-100 stage=mid levels="Magic 80–100"}
- **Magic talents:** **The best offense** to 5. At level 100: **Arcane transfusion** to 5 for long bosses, or **Arcane frenzy** to 5 for short fights.
- **If mana still runs out:** move points into **Mana recharge**. A reset costs 200 coins.
- **Vitality talents:** **Protection of the Ancients** to 5.
- **Upgrades:** the staff you use, then robe and pants.
- **Gear check:** Sorcerer set, [Sacred Ring](db:gear/sacred-ring), a barrier or mana necklace, [Moonstone](db:gear/moonstone) for new bosses.
::::

::::bracket{#magic-barrier-f stage=titan levels="Everything at 100"}
- **Upgrades to level 20, in this order:** [Titan Breath](db:gear/titan-breath), robe, pants, helm, necklace, rings, off-hand.
- **Pet:** Arcane Symbiote at level 10.
- **Gear check:** [Titan Breath](db:gear/titan-breath), [Chaos Staff](db:gear/chaos-staff), Sorcerer Robe and Pants, your best barrier helm, a mana necklace and ring, [Sacred Ring](db:gear/sacred-ring).

:::variant{when="mod:pet-tree"}
- **Pet tree (22 points):** Amp 14, Well 8. Take Moisture 3, Magic Circle 3, Boss Hunter 3, Clarity 2, Sharp Magic 3, Boost 3, Mana Spring 3, Heal Light 2. If you die more often than you run dry, use Well 14 and Amp 8.
:::
::::

::::loot{#magic-barrier-loot-1 from=00-setup to=03-clay-caves}
- **Look for:** magic barrier, maximum mana, magic damage.
- **Equip if found:** [Apprentice Hat](db:gear/apprentice-hat), [Apprentice Robe](db:gear/apprentice-robe), [Apprentice Pants](db:gear/apprentice-pants) and [Crescent Ring](db:gear/crescent-ring) from :spoiler[Glurch], locked copper chests and red slimes.
- **Swap when:** you own two Apprentice pieces. Until then wear copper.

:::variant{when="mod:cakes-prehistoric"}
- **Better set:** [Glow Tulip Cap](db:gear/glow-tulip-cap), [Glow Tulip Garbs](db:gear/glow-tulip-garbs) and [Glow Tulip Pants](db:gear/glow-tulip-pants) from Ents: more barrier than Apprentice and a lot of magic damage.
:::
::::

::::loot{#magic-barrier-loot-2 from=04-ghorm to=07-malugaz}
- **Look for:** magic barrier first, then maximum mana.
- **Equip if found:** [Arcane Staff](db:gear/arcane-staff) from :spoiler[Ghorm], [Fireball Staff](db:gear/fireball-staff) and the Soaring pieces from Caveling Shamans, locked iron chests and :spoiler[Malugaz].
- **Plant:** [Glow Tulip](db:food/glow-tulip). It's your mana food until the Frontier.
- **Craft:** [Glow Tulip Ring](db:gear/glow-tulip-ring) at the Jewelry Workbench.
- **Swap when:** a Soaring piece drops: it replaces the Apprentice piece in that slot.
::::

::::loot{#magic-barrier-loot-3 from=08-base-one to=11-great-wall}
- **Look for:** barrier on rings, and an off-hand that helps you dodge.
- **Equip if found:** [Rift Lens](db:gear/rift-lens) from :spoiler[the Hive Mother], [Boundary Ring](db:gear/boundary-ring) from Caveling Shamans.
- **Drink:** [Arcane Potion](db:items/arcane-potion) before bosses.
- **Swap when:** the [Rift Lens](db:gear/rift-lens) drops: it replaces the shield.
::::

::::loot{#magic-barrier-loot-4 from=12-wilderness to=19-cooking}
- **Look for:** a stronger staff, maximum mana, mana regeneration.
- **Equip if found:** [Sun Caller](db:gear/sun-caller) from :spoiler[Azeos].
- **Craft:** [Blue Leather Tome](db:gear/blue-leather-tome) at :spoiler[Malugaz]'s statue (8 Ancient Gemstones, 8 Fiber).
- **Collect:** Arcane Eggs from Floracadas, for the [Arcane Symbiote](db:pets/arcane-symbiote).
- **Swap when:** the [Sun Caller](db:gear/sun-caller) drops, or the tome is crafted: use both at once.

:::variant{when="mod:apostles-of-ambition"}
- **Best helm for a long time:** the horns of the [Whisperer set](db:gear/whisperer-set), from :spoiler[Azeos] and locked scarlet chests ([the hunt](step:magic-barrier-whisperer-horns)).
:::

:::variant{when="mod:cakes-prehistoric"}
- **Weapon:** [Wand of Will-o-Wisp](db:gear/wand-of-will-o-wisp) from Wisps homes in on enemies. Use it over the staffs if it drops.
:::
::::

::::loot{#magic-barrier-loot-5 from=20-sunken-sea to=29-base-two}
- **Look for:** maximum mana. With **Mental defense** it counts as barrier too.
- **Equip if found:** the Sorcerer pieces and [Scholar's Staff](db:gear/scholars-staff) from Caveling Scholars and :spoiler[Morpha]; [Moonstone](db:gear/moonstone) from :spoiler[Omoroth]; [Sacred Ring](db:gear/sacred-ring) and [Enigmatic Necklace](db:gear/enigmatic-necklace) from desert dungeon chests.
- **Craft:** [Octarine Backpack](db:gear/octarine-backpack) and [Pearl Lantern](db:gear/pearl-lantern).
- **Swap when:** you have the robe and pants and 5 points in **Mental defense**.

:::variant{when="mod:minibalance"}
- **Compare staffs:** the [Scholar's Staff](db:gear/scholars-staff) is close to the [Sun Caller](db:gear/sun-caller) here and doesn't break your walls.
:::
::::

::::loot{#magic-barrier-loot-6 from=30-frontier to=37-minions}
- **Look for:** maximum mana on the necklace and ring.
- **Equip if found:** [Warped Necklace](db:gear/warped-necklace) and [Warped Ring](db:gear/warped-ring) from alien crates, [Scholar Backpack](db:gear/scholar-backpack) from the hydras.
- **Collect:** Coiled Branch, Magma Rod and Frozen Orb, one from each hydra. They become [Titan Breath](db:gear/titan-breath).
- **Dish:** [Sunrice](db:food/sunrice), planted from locked solarite chests.
- **Swap when:** [Titan Breath](db:gear/titan-breath) is assembled: it replaces every other staff.

:::variant{when="mod:minibalance"}
- **Dish:** [Sunrice](db:food/sunrice) + [Pink Coralotl](db:food/pink-coralotl).
- **Rings:** wear the [Boundary Ring](db:gear/boundary-ring) instead of the [Warped Ring](db:gear/warped-ring) when you need barrier more than mana.
:::
::::

::::loot{#magic-barrier-loot-7 from=38-passage to=42-veil-crux}
- **Look for:** mana regeneration, if long fights leave you empty. Otherwise your set stays.
- **Equip if found:** [Arcane Monk Blindfold](db:gear/arcane-monk-blindfold), [Arcane Monk Cloak](db:gear/arcane-monk-cloak) and leggings from Passage chests, only if mana is your problem.
- **Craft:** the [Chaos Staff](db:gear/chaos-staff) at a Rift Statue, for bosses the beam can't follow.
- **Swap when:** your mana runs out in most boss fights: try one Arcane Monk piece at a time, because the Sorcerer set gives more barrier.

:::variant{when="!mod:minibalance"}
- **Dish:** [Golden Sunrice](db:food/golden-sunrice) + [Litho Trilobite](db:food/litho-trilobite).
:::

:::variant{when="mod:minibalance"}
- **Dish:** [Golden Sunrice](db:food/golden-sunrice) + [Riftian Lampfish](db:food/riftian-lampfish). For safety, swap the Lampfish for a [Jasper Angle Fish](db:food/jasper-angle-fish). The [Litho Trilobite](db:food/litho-trilobite) gives no mana or barrier here.
:::
::::

::::loot{#magic-barrier-loot-8 from=43-breakers-reach to=75-final-state}
- **Look for:** missing pieces of the final set. Nothing here replaces it, so spend on upgrades.
- **Equip if found:** the [Warped Necklace](db:gear/warped-necklace) and [Warped Ring](db:gear/warped-ring) from alien crates in the Frontier, if you still lack them.
- **Swap when:** you know a boss: change the [Moonstone](db:gear/moonstone) for the [Blue Leather Tome](db:gear/blue-leather-tome).
::::

:::step{#magic-barrier-background kind=prep priority=required est=1m before=00-setup-character learn="hb:12-magic-and-minions"}
### Pick the Mage background
When you create the character in the next step, choose **Mage** as the starting background. It starts with a [Simple Staff](db:gear/simple-staff).

Done when: you know to pick Mage.
:::

::::step{#magic-barrier-soaring-farm kind=grind priority=recommended est=30m after=07-malugaz-malugaz before=08-base-one grants="The Soaring set: the best barrier until the Sunken Sea"}
### Hunt for the Soaring set
1. Check what :spoiler[Malugaz] dropped. Each piece is about 1 in 12 of his guaranteed rolls.
2. Kill **Caveling Shamans** in the Ruins. They also drop the [Fireball Staff](db:gear/fireball-staff) and the [Boundary Ring](db:gear/boundary-ring).
3. Open locked iron chests. Iron Keys cost 7 Iron Bars at the Key Casting Table.

Done when: you wear all three Soaring pieces, or after about 30 minutes, fill the gaps with Apprentice pieces.
::::

::::step{#magic-barrier-whisperer-horns kind=grind priority=recommended est=30m after=13-azeos-azeos before=14-ivy when="mod:apostles-of-ambition" grants="Whisperer Horns: barrier, mana and mana regeneration in one helm"}
### Hunt for the Whisperer Horns
1. Check what :spoiler[Azeos] dropped. The horns of the [Whisperer set](db:gear/whisperer-set) have about a 15% chance per fight.
2. Open locked scarlet chests. Scarlet Keys cost 10 Scarlet Bars at the Key Casting Table.
3. Fight :spoiler[Azeos] again if the fight went well.

Done when: you wear the horns, or after about 30 minutes, keep the [Soaring Headgear](db:gear/soaring-headgear).
::::

::::step{#magic-barrier-sorcerer-farm kind=grind priority=recommended est=40m after=23-morpha-and-blue-hole-morpha before=24-desert grants="The Sorcerer set: extra mana that becomes barrier, and more magic damage the fuller your mana is"}
### Hunt for the Sorcerer set
1. Check what :spoiler[Morpha] dropped. Each piece is about 1 in 10 of her guaranteed rolls.
2. Clear Metropolis rooms for **Caveling Scholars**. They drop all three pieces and the [Scholar's Staff](db:gear/scholars-staff).
3. Open locked octarine chests. Octarine Keys cost 10 Octarine Bars at the Key Casting Table.
4. Move Magic points into **Mental defense** and **The best offense** as soon as you can: the set is built around them.

Done when: you wear the [Sorcerer Robe](db:gear/sorcerer-robe), [Sorcerer Pants](db:gear/sorcerer-pants) and your best barrier helm, or after about 40 minutes, keep Soaring pieces in the gaps.
::::

::::step{#magic-barrier-warped kind=grind priority=optional est=20m after=30-frontier-arenas before=31-atlantean-worm grants="Warped Necklace and Ring: more mana, so more barrier"}
### Optional: Break alien crates for the Warped pair
1. Break every alien crate and large alien crate you pass in the Frontier's metal rooms.
2. Wear the [Warped Necklace](db:gear/warped-necklace) and [Warped Ring](db:gear/warped-ring) when they drop. Each is about 1 in 50 rolls.

Done when: you own both, or after about 20 minutes, keep the [Enigmatic Necklace](db:gear/enigmatic-necklace) and [Boundary Ring](db:gear/boundary-ring).
::::

::::step{#magic-barrier-dish kind=prep priority=recommended est=5m after=38-passage-passage-fish learn="hb:03-food"}
### Cook the mana dish for the endgame

:::variant{when="!mod:minibalance"}
Cook [Golden Sunrice](db:food/golden-sunrice) + [Litho Trilobite](db:food/litho-trilobite). Plain [Sunrice](db:food/sunrice) works until you have golden ones.
:::

:::variant{when="mod:minibalance"}
Cook [Golden Sunrice](db:food/golden-sunrice) + [Riftian Lampfish](db:food/riftian-lampfish). Plain [Sunrice](db:food/sunrice) works until you have golden ones.
:::

Keep ten in the food chest near the Passage portal.

Done when: ten dishes are in the chest.
::::

:::step{#magic-barrier-final-upgrades kind=prep priority=required est=15m before=75-final-state-level-20 learn="hb:05-gear-and-upgrades"}
### Choose what to upgrade to level 20
The next step raises your final gear to level 20. For this build, that's:

1. [Titan Breath](db:gear/titan-breath), then the [Chaos Staff](db:gear/chaos-staff).
2. [Sorcerer Robe](db:gear/sorcerer-robe), [Sorcerer Pants](db:gear/sorcerer-pants) and your best barrier helm.
3. [Warped Necklace](db:gear/warped-necklace), [Warped Ring](db:gear/warped-ring), [Sacred Ring](db:gear/sacred-ring).
4. [Blue Leather Tome](db:gear/blue-leather-tome) and [Moonstone](db:gear/moonstone).

Done when: every piece above is in your bag or worn.
:::
