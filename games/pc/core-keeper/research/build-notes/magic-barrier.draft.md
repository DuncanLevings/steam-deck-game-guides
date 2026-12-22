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
    target: "{Soaring Headgear}, {Soaring Poncho} and {Soaring Pants} worn"
    by: "13-azeos"
    unlocks: "Enough barrier for the Great Wall and beyond"
    steps: [magic-barrier-soaring-farm]
  - id: magic-barrier-sorcerer
    kind: item
    target: "{Sorcerer Robe}, {Sorcerer Pants} and a barrier helm worn"
    by: "30-frontier"
    unlocks: "The barrier engine: your barrier becomes damage"
    steps: [magic-barrier-sorcerer-farm]
  - id: magic-barrier-titan
    kind: item
    target: "{Titan Breath} assembled"
    by: "36-core-commander"
    unlocks: "The build's final weapon"
gear:
  - slot: Weapon
    tiers:
      - { stage: early, item: "{Simple Staff}, then {Arcane Staff} or {Fireball Staff}", via: "Your background; :spoiler[Ghorm] and :spoiler[Malugaz]", fallback: "Keep the {Simple Staff} and upgrade it" }
      - { stage: mid, item: "{Sun Caller} or {Scholar's Staff}", via: ":spoiler[Azeos]; Caveling Scholars in the Metropolis", fallback: "{Fireball Staff}" }
      - { stage: titan, item: "{Titan Breath}, level 20, with a {Chaos Staff} for slow targets", via: "[Assemble it](step:34-pyrdra-titan-breath); [the Rift Statue](step:38-passage-pandoric)", fallback: "{Sun Caller}" }
  - slot: Helm
    tiers:
      - { stage: early, item: "{Apprentice Hat}, then {Soaring Headgear}", via: ":spoiler[Glurch]; :spoiler[Malugaz]", fallback: "A copper helm" }
      - { stage: mid, item: "{Sorcerer Hood}", via: "[The Sorcerer hunt](step:magic-barrier-sorcerer-farm)", fallback: "{Soaring Headgear}" }
      - { stage: titan, item: "{Sorcerer Hood}, level 20", via: "[The upgrades](step:magic-barrier-final-upgrades)", fallback: "{Arcane Monk Blindfold} if mana runs out" }
  - slot: Chest
    tiers:
      - { stage: early, item: "{Apprentice Robe}, then {Soaring Poncho}", via: ":spoiler[Glurch]; :spoiler[Malugaz]", fallback: "A copper breastplate" }
      - { stage: mid, item: "{Sorcerer Robe}", via: "[The Sorcerer hunt](step:magic-barrier-sorcerer-farm)", fallback: "{Soaring Poncho}" }
      - { stage: titan, item: "{Sorcerer Robe}, level 20", via: "[The upgrades](step:magic-barrier-final-upgrades)", fallback: "{Arcane Monk Cloak} if mana runs out" }
  - slot: Legs
    tiers:
      - { stage: early, item: "{Apprentice Pants}, then {Soaring Pants}", via: ":spoiler[Glurch]; :spoiler[Malugaz]", fallback: "Copper legs" }
      - { stage: mid, item: "{Sorcerer Pants}", via: "[The Sorcerer hunt](step:magic-barrier-sorcerer-farm)", fallback: "{Soaring Pants}" }
      - { stage: titan, item: "{Sorcerer Pants}, level 20", via: "[The upgrades](step:magic-barrier-final-upgrades)", fallback: "{Arcane Monk Leggings} if mana runs out" }
  - slot: Necklace
    tiers:
      - { stage: early, item: "{Gold Crystal Necklace}", via: "Jewelry Workbench", fallback: "None" }
      - { stage: mid, item: "{Enigmatic Necklace}", via: "Desert dungeon chests", fallback: "{Gold Crystal Necklace}" }
      - { stage: titan, item: "{Warped Necklace}", via: "Alien crates in the Frontier", fallback: "{Enigmatic Necklace}" }
  - slot: Rings
    tiers:
      - { stage: early, item: "{Glow Tulip Ring} and {Crescent Ring}, then {Boundary Ring}", via: "Jewelry Workbench; :spoiler[Glurch]; locked iron chests", fallback: "One {Glow Tulip Ring}" }
      - { stage: mid, item: "{Boundary Ring} and {Sacred Ring}", via: "Desert dungeon chests", fallback: "{Boundary Ring} and {Glow Tulip Ring}" }
      - { stage: titan, item: "{Warped Ring} and {Sacred Ring}", via: "Alien crates in the Frontier", fallback: "{Boundary Ring} and {Sacred Ring}" }
  - slot: Off-hand
    tiers:
      - { stage: early, item: "{Wooden Shield}, then {Rift Lens}", via: "Crafted; :spoiler[the Hive Mother], :spoiler[Malugaz]", fallback: "{Iron Shield}" }
      - { stage: mid, item: "{Blue Leather Tome}, with a {Moonstone} for hard fights", via: "Craft it at :spoiler[Malugaz]'s statue; :spoiler[Omoroth]", fallback: "{Rift Lens}" }
      - { stage: titan, item: "{Blue Leather Tome} for damage, {Moonstone} for safety", via: "[The upgrades](step:magic-barrier-final-upgrades)", fallback: "Either one" }
  - slot: Pet
    tiers:
      - { stage: early, item: "The orange slime from your first egg", via: "[Your first pet](step:03-clay-caves-first-pet)", fallback: "None" }
      - { stage: mid, item: "{Arcane Symbiote}", via: "Arcane Eggs from Floracadas and locked scarlet chests", fallback: "Your current pet" }
      - { stage: titan, item: "{Arcane Symbiote}, level 10", via: "It levels as you fight", fallback: "Your current pet" }
---

::::play{#magic-barrier-play}
- **The idea:** your **magic barrier** soaks hits, and **The best offense** turns 20% of it into magic damage. Barrier is both your health bar and your damage.
- **In a fight:** start at full barrier, attack from range, and back off when it breaks. It refills after 6 seconds without a hit.
- **Mana:** an empty pool means no damage at all. Keep a sword or bow on the hotbar, since neither costs mana, and stop casting before you hit zero.
- **Off-hand:** the {Moonstone} while you learn a boss, the {Blue Leather Tome} after.
- **Watch out for:** you have almost no armour. Never wear the {Glass Bead Necklace}: it raises the damage you take by 30%.
- **Know the risk:** one source lost four of five solo tries at :spoiler[the Core Commander] on Hard with an all-damage version. This plan keeps more defence, but no source shows a solo Hard clear.
- **Hotbar:** your staff, a sword or bow for an empty pool, a pickaxe, mana and healing potions, food.
::::

::::play{#magic-barrier-play-early stage=early}
- **Background:** Mage. It starts with a {Simple Staff}.
- **Early fights:** staffs are slow. Cast from range, then finish with a copper sword while mana refills.
- **Blink:** the {Rift Lens} moves you out of danger. Use it instead of a shield once you have it.
- **Bosses:** cast from as far as you can. When the barrier breaks, only dodge until it comes back.
::::

::::play{#magic-barrier-play-mid stage=mid}
- **{Sun Caller}** breaks blocks. Never fire it near your base.
- **Bosses:** beam or bolts at full barrier, back off when it breaks, drink a mana potion during the break.
- **From the Sorcerer set on:** stay near full mana. The set hits harder the more mana you have left.
::::

::::play{#magic-barrier-play-titan stage=titan}
- **{Titan Breath}** grows stronger the longer you keep hitting, and loses it 2.5 seconds after you stop. Keep the beam on the boss even while you move.
- **Bosses that jump around a lot:** use the {Chaos Staff}.
- **:spoiler[Urschleim]:** barrier doesn't save you from his touch. Speed gear and range only.
- **Bosses:** start at full barrier and full mana, with the {Moonstone} on until you know the attacks. A broken barrier means back off, even if the beam loses its power.
::::

::::bracket{#magic-barrier-s-25 stage=early levels="Magic 5–25"}
- **Magic talents:** **True sight** to 5: 5% critical chance.
- **Vitality talents:** **Maxed out!** as points come in.
- **Gear check:** Apprentice set, {Glow Tulip Ring}.
::::

::::bracket{#magic-barrier-s-50 stage=early levels="Magic 30–50"}
- **Magic talents:** **Mana channeling** to 5: half the cost back on a critical hit.
- **Vitality talents:** **Strong and healthy**.
- **Gear check:** Soaring set, {Boundary Ring}, {Fireball Staff}.
- **Other trees:** spend their points as they come: [the picks for every character](hb:06-skills-and-talents#talent-points-and-resets).
::::

::::bracket{#magic-barrier-s-75 stage=mid levels="Magic 55–75"}
- **Magic talents:** **Mental defense** to 5: extra maximum mana becomes barrier.
- **Vitality talents:** **Lingering potions** to 5.
- **Upgrades:** staff first, then the robe.
- **Gear check:** Sorcerer set, {Blue Leather Tome}, {Sacred Ring}.
::::

::::bracket{#magic-barrier-s-100 stage=mid levels="Magic 80–100"}
- **Magic talents:** **The best offense** to 5. At level 100: **Arcane transfusion** to 5 for long bosses, or **Arcane frenzy** to 5 for short fights.
- **If mana still runs out:** move points into **Mana recharge**. A reset costs 200 coins.
- **Vitality talents:** **Protection of the Ancients** to 5.
- **Upgrades:** the staff you use, then robe and pants.
- **Gear check:** Sorcerer set, {Sacred Ring}, a barrier or mana necklace, {Moonstone} for new bosses.
::::

::::bracket{#magic-barrier-f stage=titan levels="Everything at 100"}
- **Upgrades to level 20, in this order:** {Titan Breath}, robe, pants, helm, necklace, rings, off-hand.
- **Pet:** Arcane Symbiote at level 10.
- **Gear check:** {Titan Breath}, {Chaos Staff}, Sorcerer Robe and Pants, your best barrier helm, a mana necklace and ring, {Sacred Ring}.

:::variant{when="mod:pet-tree"}
- **Pet tree (22 points):** Amp 14, Well 8. Take Moisture 3, Magic Circle 3, Boss Hunter 3, Clarity 2, Sharp Magic 3, Boost 3, Mana Spring 3, Heal Light 2. If you die more often than you run dry, use Well 14 and Amp 8.
:::
::::

::::loot{#magic-barrier-loot-1 from=00-setup to=03-clay-caves}
- **Look for:** magic barrier, maximum mana, magic damage.
- **Equip if found:** {Apprentice Hat}, {Apprentice Robe}, {Apprentice Pants} and {Crescent Ring} from :spoiler[Glurch], locked copper chests and red slimes.
- **Swap when:** you own two Apprentice pieces. Until then wear copper.

:::variant{when="mod:cakes-prehistoric"}
- **Better set:** {Glow Tulip Cap}, {Glow Tulip Garbs} and {Glow Tulip Pants} from Ents: more barrier than Apprentice and a lot of magic damage.
:::
::::

::::loot{#magic-barrier-loot-2 from=04-ghorm to=07-malugaz}
- **Look for:** magic barrier first, then maximum mana.
- **Equip if found:** {Arcane Staff} from :spoiler[Ghorm], {Fireball Staff} and the Soaring pieces from Caveling Shamans, locked iron chests and :spoiler[Malugaz].
- **Plant:** {Glow Tulip}. It's your mana food until the Frontier.
- **Craft:** {Glow Tulip Ring} at the Jewelry Workbench.
- **Swap when:** a Soaring piece drops: it replaces the Apprentice piece in that slot.
::::

::::loot{#magic-barrier-loot-3 from=08-base-one to=11-great-wall}
- **Look for:** barrier on rings, and an off-hand that helps you dodge.
- **Equip if found:** {Rift Lens} from :spoiler[the Hive Mother], {Boundary Ring} from Caveling Shamans.
- **Drink:** {Arcane Potion} before bosses.
- **Swap when:** the {Rift Lens} drops: it replaces the shield.
::::

::::loot{#magic-barrier-loot-4 from=12-wilderness to=19-cooking}
- **Look for:** a stronger staff, maximum mana, mana regeneration.
- **Equip if found:** {Sun Caller} from :spoiler[Azeos].
- **Craft:** {Blue Leather Tome} at :spoiler[Malugaz]'s statue (8 Ancient Gemstones, 8 Fiber).
- **Collect:** Arcane Eggs from Floracadas, for the {Arcane Symbiote}.
- **Swap when:** the {Sun Caller} drops, or the tome is crafted: use both at once.

:::variant{when="mod:apostles-of-ambition"}
- **Best helm for a long time:** the horns of the {Whisperer set}, from :spoiler[Azeos] and locked scarlet chests ([the hunt](step:magic-barrier-whisperer-horns)).
:::

:::variant{when="mod:cakes-prehistoric"}
- **Weapon:** {Wand of Will-o-Wisp} from Wisps homes in on enemies. Use it over the staffs if it drops.
:::
::::

::::loot{#magic-barrier-loot-5 from=20-sunken-sea to=29-base-two}
- **Look for:** maximum mana. With **Mental defense** it counts as barrier too.
- **Equip if found:** the Sorcerer pieces and {Scholar's Staff} from Caveling Scholars and :spoiler[Morpha]; {Moonstone} from :spoiler[Omoroth]; {Sacred Ring} and {Enigmatic Necklace} from desert dungeon chests.
- **Craft:** {Octarine Backpack} and {Pearl Lantern}.
- **Swap when:** you have the robe and pants and 5 points in **Mental defense**.

:::variant{when="mod:minibalance"}
- **Compare staffs:** the {Scholar's Staff} is close to the {Sun Caller} here and doesn't break your walls.
:::
::::

::::loot{#magic-barrier-loot-6 from=30-frontier to=37-minions}
- **Look for:** maximum mana on the necklace and ring.
- **Equip if found:** {Warped Necklace} and {Warped Ring} from alien crates, {Scholar Backpack} from the hydras.
- **Collect:** Coiled Branch, Magma Rod and Frozen Orb, one from each hydra. They become {Titan Breath}.
- **Dish:** {Sunrice}, planted from locked solarite chests.
- **Swap when:** {Titan Breath} is assembled: it replaces every other staff.

:::variant{when="mod:minibalance"}
- **Dish:** {Sunrice} + {Pink Coralotl}.
- **Rings:** wear the {Boundary Ring} instead of the {Warped Ring} when you need barrier more than mana.
:::
::::

::::loot{#magic-barrier-loot-7 from=38-passage to=42-veil-crux}
- **Look for:** mana regeneration, if long fights leave you empty. Otherwise your set stays.
- **Equip if found:** {Arcane Monk Blindfold}, {Arcane Monk Cloak} and leggings from Passage chests, only if mana is your problem.
- **Craft:** the {Chaos Staff} at a Rift Statue, for bosses the beam can't follow.
- **Swap when:** your mana runs out in most boss fights: try one Arcane Monk piece at a time, because the Sorcerer set gives more barrier.

:::variant{when="!mod:minibalance"}
- **Dish:** {Golden Sunrice} + {Litho Trilobite}.
:::

:::variant{when="mod:minibalance"}
- **Dish:** {Golden Sunrice} + {Riftian Lampfish}. For safety, swap the Lampfish for a {Jasper Angle Fish}. The {Litho Trilobite} gives no mana or barrier here.
:::
::::

::::loot{#magic-barrier-loot-8 from=43-breakers-reach to=75-final-state}
- **Look for:** missing pieces of the final set. Nothing here replaces it, so spend on upgrades.
- **Equip if found:** the {Warped Necklace} and {Warped Ring} from alien crates in the Frontier, if you still lack them.
- **Swap when:** you know a boss: change the {Moonstone} for the {Blue Leather Tome}.
::::

:::step{#magic-barrier-background kind=prep priority=required est=1m before=00-setup-character learn="hb:12-magic-and-minions"}
### Pick the Mage background
When you create the character in the next step, choose **Mage** as the starting background. It starts with a {Simple Staff}.

Done when: you know to pick Mage.
:::

::::step{#magic-barrier-soaring-farm kind=grind priority=recommended est=30m after=07-malugaz-malugaz before=08-base-one grants="The Soaring set: the best barrier until the Sunken Sea"}
### Hunt for the Soaring set
1. Check what :spoiler[Malugaz] dropped. Each piece is about 1 in 12 of his guaranteed rolls.
2. Kill **Caveling Shamans** in the Ruins. They also drop the {Fireball Staff} and the {Boundary Ring}.
3. Open locked iron chests. Iron Keys cost 7 Iron Bars at the Key Casting Table.

Done when: you wear all three Soaring pieces, or after about 30 minutes, fill the gaps with Apprentice pieces.
::::

::::step{#magic-barrier-whisperer-horns kind=grind priority=recommended est=30m after=13-azeos-azeos before=14-ivy when="mod:apostles-of-ambition" grants="Whisperer Horns: barrier, mana and mana regeneration in one helm"}
### Hunt for the Whisperer Horns
1. Check what :spoiler[Azeos] dropped. The horns of the {Whisperer set} have about a 15% chance per fight.
2. Open locked scarlet chests. Scarlet Keys cost 10 Scarlet Bars at the Key Casting Table.
3. Fight :spoiler[Azeos] again if the fight went well.

Done when: you wear the horns, or after about 30 minutes, keep the {Soaring Headgear}.
::::

::::step{#magic-barrier-sorcerer-farm kind=grind priority=recommended est=40m after=23-morpha-and-blue-hole-morpha before=24-desert grants="The Sorcerer set: extra mana that becomes barrier, and more magic damage the fuller your mana is"}
### Hunt for the Sorcerer set
1. Check what :spoiler[Morpha] dropped. Each piece is about 1 in 10 of her guaranteed rolls.
2. Clear Metropolis rooms for **Caveling Scholars**. They drop all three pieces and the {Scholar's Staff}.
3. Open locked octarine chests. Octarine Keys cost 10 Octarine Bars at the Key Casting Table.
4. Move Magic points into **Mental defense** and **The best offense** as soon as you can: the set is built around them.

Done when: you wear the {Sorcerer Robe}, {Sorcerer Pants} and your best barrier helm, or after about 40 minutes, keep Soaring pieces in the gaps.
::::

::::step{#magic-barrier-warped kind=grind priority=optional est=20m after=30-frontier-arenas before=31-atlantean-worm grants="Warped Necklace and Ring: more mana, so more barrier"}
### Optional: Break alien crates for the Warped pair
1. Break every alien crate and large alien crate you pass in the Frontier's metal rooms.
2. Wear the {Warped Necklace} and {Warped Ring} when they drop. Each is about 1 in 50 rolls.

Done when: you own both, or after about 20 minutes, keep the {Enigmatic Necklace} and {Boundary Ring}.
::::

::::step{#magic-barrier-dish kind=prep priority=recommended est=5m after=38-passage-passage-fish learn="hb:03-food"}
### Cook the mana dish for the endgame

:::variant{when="!mod:minibalance"}
Cook {Golden Sunrice} + {Litho Trilobite}. Plain {Sunrice} works until you have golden ones.
:::

:::variant{when="mod:minibalance"}
Cook {Golden Sunrice} + {Riftian Lampfish}. Plain {Sunrice} works until you have golden ones.
:::

Keep ten in the food chest near the Passage portal.

Done when: ten dishes are in the chest.
::::

:::step{#magic-barrier-final-upgrades kind=prep priority=required est=15m before=75-final-state-level-20 learn="hb:05-gear-and-upgrades"}
### Choose what to upgrade to level 20
The next step raises your final gear to level 20. For this build, that's:

1. {Titan Breath}, then the {Chaos Staff}.
2. {Sorcerer Robe}, {Sorcerer Pants} and your best barrier helm.
3. {Warped Necklace}, {Warped Ring}, {Sacred Ring}.
4. {Blue Leather Tome} and {Moonstone}.

Done when: every piece above is in your bag or worn.
:::
