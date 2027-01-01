---
id: stormbringer-drill
title: "Stormbringer Drill"
summary: "Hold one button and grind bosses down with a drill that hits five times a second. A sword fighter until the Frontier; the real build starts in the Passage."
sources:
  - { title: "Specialised builds, drill section (Core Keeper Japanese wiki)", url: "https://wikiwiki.jp/core_keeper/%E7%89%B9%E5%8C%96%E3%83%93%E3%83%AB%E3%83%89", patch: "1.3.0.6" }
  - { title: "Best builds (Game Explorer, Japanese)", url: "https://monmon-games.com/corekeeper-best-build/", patch: "not stated, 2025-11" }
  - { title: "Best Melee Build (Core Keeper Wikidom)", url: "https://core-keeper.run-digital.com/en/guide/melee-build/", patch: "1.3.1.0" }
  - { title: "Core Codex III and IV", url: "https://read.core-codex.com/codex-2", patch: "1.3.0.6" }
online: "In the Frontier, with the Obliteration Ray"
skip:
  - { step: 59-mining-three-mining-100, why: "You mine and drill all game. If Mining is already 100, skip it; if not, do it" }
  - { step: 61-melee-one-session, why: "Your main weapon trains Melee. Skip it if Melee is already 100" }
  - { step: 62-melee-two-melee-100, why: "Your main weapon trains Melee. Skip it if Melee is already 100" }
stages:
  - { id: sword, title: "Sword and armour", from: "the start" }
  - { id: mid, title: "Sunken Sea and Desert", from: "the Sunken Sea" }
  - { id: drill, title: "Obliteration Ray", from: "the Shimmering Frontier" }
  - { id: final, title: "Stormbringer", from: "the Passage" }
goals:
  - id: stormbringer-drill-archaeologist
    kind: other
    target: "Archaeologist at 5 points in the Mining tree"
    by: "20-sunken-sea"
    unlocks: "[Ancient Gem Necklace](db:gear/ancient-gem-necklace) and [Ancient Gem Ring](db:gear/ancient-gem-ring) from ordinary mining"
  - id: stormbringer-drill-obliteration-ray
    kind: item
    target: "[Obliteration Ray](db:gear/obliteration-ray) in your bag"
    by: "40-stormbringer"
    unlocks: "[The Stormbringer](step:40-stormbringer-forge)"
    steps: [stormbringer-drill-ray-farm]
  - id: stormbringer-drill-gem-pair
    kind: item
    target: "[Ancient Gem Necklace](db:gear/ancient-gem-necklace) and [Ancient Gem Ring](db:gear/ancient-gem-ring) worn"
    by: "38-passage"
    unlocks: "More of your mining damage added to melee"
gear:
  - slot: Weapon
    tiers:
      - { stage: sword, item: "[Copper Sword](db:gear/copper-sword), [Iron Sword](db:gear/iron-sword), [Scarlet Sword](db:gear/scarlet-sword)", via: "Crafted at each new anvil", fallback: "[Battle Axe](db:gear/battle-axe) if one drops" }
      - { stage: mid, item: "[Rune Song](db:gear/rune-song), with an [Octarine Bow](db:gear/octarine-bow) for sea bosses", via: "[Assemble it](step:14-ivy-rune-song); [the Octarine Anvil](step:20-sunken-sea-octarine-tools)", fallback: "[Scarlet Hand Drill](db:gear/scarlet-hand-drill) or [Scarlet Sword](db:gear/scarlet-sword), upgraded" }
      - { stage: drill, item: "[Obliteration Ray](db:gear/obliteration-ray)", via: "[Frontier battle arenas](step:30-frontier-arenas), then [the Ray hunt](step:stormbringer-drill-ray-farm)", fallback: "[Rune Song](db:gear/rune-song) or a Solarite Sword" }
      - { stage: final, item: "[Stormbringer](db:gear/stormbringer), level 20", via: "[The Rift Statue](step:40-stormbringer-forge)", fallback: "[Obliteration Ray](db:gear/obliteration-ray)" }
  - slot: Helm
    tiers:
      - { stage: sword, item: "[Bronze Helm](db:gear/bronze-helm), [Iron Helm](db:gear/iron-helm), [Scarlet Helm](db:gear/scarlet-helm)", via: "Crafted at each new anvil", fallback: "[Warrior Helmet](db:gear/warrior-helmet)" }
      - { stage: mid, item: "[Galaxite Helm](db:gear/galaxite-helm)", via: "Galaxite Anvil", fallback: "[Octarine Helm](db:gear/octarine-helm)" }
      - { stage: drill, item: "[Solarite Barbute](db:gear/solarite-barbute)", via: "[Solarite Anvil](step:30-frontier-solarite-tools)", fallback: "[Galaxite Helm](db:gear/galaxite-helm)" }
      - { stage: final, item: "[Atlantean Worm Helmet](db:gear/atlantean-worm-helmet)", via: "[The worm](step:31-atlantean-worm-worm), 1 in 4 of its guaranteed rolls", fallback: "[Solarite Barbute](db:gear/solarite-barbute)" }
  - slot: Chest
    tiers:
      - { stage: sword, item: "[Bronze Breastplate](db:gear/bronze-breastplate), [Iron Breastplate](db:gear/iron-breastplate), [Scarlet Breastplate](db:gear/scarlet-breastplate)", via: "Crafted at each new anvil", fallback: "The tier before" }
      - { stage: mid, item: "[Galaxite Torso](db:gear/galaxite-torso)", via: "Galaxite Anvil", fallback: "[Octarine Breastplate](db:gear/octarine-breastplate)" }
      - { stage: drill, item: "[Solarite Cuirass](db:gear/solarite-cuirass)", via: "[Solarite Anvil](step:30-frontier-solarite-tools)", fallback: "[Galaxite Torso](db:gear/galaxite-torso)" }
      - { stage: final, item: "[Core Commander Brigandine](db:gear/core-commander-brigandine)", via: ":spoiler[The Core Commander]", fallback: "[Solarite Cuirass](db:gear/solarite-cuirass)" }
  - slot: Legs
    tiers:
      - { stage: sword, item: "[Bronze Pants](db:gear/bronze-pants), [Iron Pants](db:gear/iron-pants), [Scarlet Pants](db:gear/scarlet-pants)", via: "Crafted at each new anvil", fallback: "The tier before" }
      - { stage: mid, item: "[Galaxite Pants](db:gear/galaxite-pants)", via: "Galaxite Anvil", fallback: "[Octarine Pants](db:gear/octarine-pants)" }
      - { stage: drill, item: "[Solarite Tassets](db:gear/solarite-tassets)", via: "[Solarite Anvil](step:30-frontier-solarite-tools)", fallback: "[Galaxite Pants](db:gear/galaxite-pants)" }
      - { stage: final, item: "[Core Commander Greaves](db:gear/core-commander-greaves)", via: ":spoiler[The Core Commander]", fallback: "[Solarite Tassets](db:gear/solarite-tassets)" }
  - slot: Necklace
    tiers:
      - { stage: sword, item: "[Copper Cross Necklace](db:gear/copper-cross-necklace), then [Fang Necklace](db:gear/fang-necklace)", via: "Jewelry Workbench; [:spoiler[the Hive Mother]](step:10-hive-mother-hive-mother) and locked copper chests", fallback: "Stay with the cross" }
      - { stage: mid, item: "[Ancient Gem Necklace](db:gear/ancient-gem-necklace)", via: "[Mining with Archaeologist](step:stormbringer-drill-gem-hunt)", fallback: "[Fang Necklace](db:gear/fang-necklace)" }
      - { stage: drill, item: "[Ancient Gem Necklace](db:gear/ancient-gem-necklace)", via: "Mining with Archaeologist", fallback: "[Fang Necklace](db:gear/fang-necklace)" }
      - { stage: final, item: "[Ancient Gem Necklace](db:gear/ancient-gem-necklace), level 20", via: "[The upgrades](step:stormbringer-drill-final-upgrades)", fallback: "[Fusioned Chunk Necklace](db:gear/fusioned-chunk-necklace)" }
  - slot: Rings
    tiers:
      - { stage: sword, item: "[Ring of Stone](db:gear/ring-of-stone), then [Clot Ring](db:gear/clot-ring)", via: "[Locked copper chests](step:07-malugaz-rock-and-stone); [:spoiler[the Hive Mother]](step:10-hive-mother-hive-mother)", fallback: "Any ring with melee damage" }
      - { stage: mid, item: "[Ancient Gem Ring](db:gear/ancient-gem-ring) and [Topaz Ring](db:gear/topaz-ring)", via: "Mining with Archaeologist; locked octarine chests", fallback: "[Clot Ring](db:gear/clot-ring)" }
      - { stage: drill, item: "[Ancient Gem Ring](db:gear/ancient-gem-ring) and [Topaz Ring](db:gear/topaz-ring)", via: "Mining with Archaeologist; locked octarine chests", fallback: "[Clot Ring](db:gear/clot-ring), for its life on hit" }
      - { stage: final, item: "[Ancient Gem Ring](db:gear/ancient-gem-ring) and [Topaz Ring](db:gear/topaz-ring), or [Spine Ring](db:gear/spine-ring) for bosses", via: "The Spine Ring lies in the Sunken Sea's fossil scene", fallback: "[Clot Ring](db:gear/clot-ring)" }
  - slot: Off-hand
    tiers:
      - { stage: sword, item: "[Wooden Shield](db:gear/wooden-shield), then [Iron Shield](db:gear/iron-shield)", via: "Crafted", fallback: "None" }
      - { stage: mid, item: "[Omoroth's Beak](db:gear/omoroths-beak)", via: "[:spoiler[Omoroth]](step:22-omoroth-omoroth)", fallback: "[Iron Shield](db:gear/iron-shield)" }
      - { stage: drill, item: "[Omoroth's Beak](db:gear/omoroths-beak), with the [Iron Shield](db:gear/iron-shield) for bosses you don't know", via: ":spoiler[Omoroth]", fallback: "[Iron Shield](db:gear/iron-shield)" }
      - { stage: final, item: "[Omoroth's Beak](db:gear/omoroths-beak), or [Trinity Heart](db:gear/trinity-heart)", via: ":spoiler[Omoroth]; :spoiler[the Core Commander]", fallback: "[Iron Shield](db:gear/iron-shield)" }
  - slot: Pet
    tiers:
      - { stage: sword, item: "[Owlux](db:pets/owlux)", via: "Lively Eggs from mossy crates and pots", fallback: "The orange slime from your first egg" }
      - { stage: mid, item: "[Owlux](db:pets/owlux), levelled by keeping it out", via: "Lively Eggs, still in mossy crates", fallback: "Your current pet" }
      - { stage: final, item: "[Owlux](db:pets/owlux), level 10", via: "It levels as you fight", fallback: "Your current pet" }
---

::::play{#stormbringer-drill-play}
- **The idea:** a drill hits five times a second, and **Miner's strength** turns part of your mining damage into melee damage. Mining gear is your damage gear.
- **In a fight:** walk up, hold the attack and stay in reach. Step away only for the attacks a boss step calls deadly.
- **Healing:** life on hit works on every tick, so staying in contact keeps you alive.
- **Bosses out of reach:** carry a bow. Sea bosses and :spoiler[Urschleim] need it.
- **Watch out for:** you're always in melee range on Hard. Learn a new boss with the [Iron Shield](db:gear/iron-shield) on.
- **Hotbar:** your main weapon, a bow, a pickaxe, healing potions, food. The off-hand holds a shield or a damage piece.
::::

::::play{#stormbringer-drill-play-sword stage=sword}
- **Background:** Miner or Fighter. Miner starts with a copper pickaxe, Fighter with a [Copper Sword](db:gear/copper-sword).
- **Play as a sword fighter:** wear the best armour set you can craft and hold the attack.
- **Skip the [Hand Drill](db:gear/hand-drill):** it's weaker than your sword. The [Scarlet Hand Drill](db:gear/scarlet-hand-drill) only ties with the [Scarlet Sword](db:gear/scarlet-sword).
- **Bosses:** lay spike traps where a step calls for them, keep the shield up, and strike between attacks.
::::

::::play{#stormbringer-drill-play-mid stage=mid}
- **At sea:** use the [Octarine Bow](db:gear/octarine-bow). Bosses there keep out of melee reach.
- **On land:** [Rune Song](db:gear/rune-song), whose life on hit covers mistakes.
- **While travelling:** mine walls instead of walking round them. Archaeologist needs the numbers.
- **Bosses:** bow for the sea, sword and shield on land. Eat a melee dish before each one.
::::

::::play{#stormbringer-drill-play-drill stage=drill}
- **Switch to the drill** the moment you own the [Obliteration Ray](db:gear/obliteration-ray). With your mining bonuses it beats every sword so far.
- **Solarite set:** its life on hit is worth more to a drill than to any other weapon.
- **Bosses:** learn the attacks with the shield first. Then hold the drill on the boss and let life on hit cover the small hits.
::::

::::play{#stormbringer-drill-play-final stage=final}
- **Start safe:** [Stormbringer](db:gear/stormbringer), the Solarite set, [Fusioned Chunk Necklace](db:gear/fusioned-chunk-necklace) and [Clot Ring](db:gear/clot-ring). Swap to the damage pieces once you know the boss.
- **:spoiler[Urschleim]:** use the bow and speed gear. His touch kills.
- **In a fight:** eat, close in, hold the attack. Break contact only for the hits a boss step calls deadly.
::::

::::bracket{#stormbringer-drill-s-25 stage=sword levels="Mining and Melee 5–25" after=06-labyrinths}
- **Mining talents:** **Efficient excavation** to 5.
- **Melee talents:** **Quick strikes** to 5.
- **Vitality talents:** **Maxed out!** as points come in.
- **Gear check:** a full crafted set of the current metal, and a shield.
::::

::::bracket{#stormbringer-drill-s-50 stage=sword levels="Mining and Melee 30–50" after=12-wilderness}
- **Mining talents:** **Meticulous miner** to 5.
- **Melee talents:** **Building anger** to 5.
- **Vitality talents:** **Strong and healthy**.
- **Gear check:** [Scarlet Sword](db:gear/scarlet-sword), scarlet set, [Fang Necklace](db:gear/fang-necklace).
- **Other trees:** spend their points as they come: [the picks for every character](hb:06-skills-and-talents#talent-points-and-resets).
::::

::::bracket{#stormbringer-drill-s-75 stage=mid levels="Mining and Melee 55–80" after=29-base-two}
- **Mining talents:** **Miner's strength** to 5: 10% of mining damage added to melee. Then **Mine, mine, mine!** and **Archaeologist** to 5. Take Archaeologist first if you can: it's the only source of the Ancient Gem pair.
- **Melee talents:** **Stubborn fighter** to 5.
- **Vitality talents:** **Lingering potions** to 5.
- **Upgrades:** weapon first, then the chest piece.
- **Gear check:** [Rune Song](db:gear/rune-song) or [Scarlet Sword](db:gear/scarlet-sword), Galaxite set, [Octarine Bow](db:gear/octarine-bow), and the Ancient Gem pair if it has dropped.
::::

::::bracket{#stormbringer-drill-s-100 stage=drill levels="Mining and Melee 85–100" after=62-melee-two}
- **Melee talents:** **Strength of the Ancients** to 5, then **Seething blade** to 5.
- **Vitality talents:** **Protection of the Ancients**, then **Stayin' alive**.
- **After both gem pieces drop:** you can reset the Mining tree for 200 coins and move the Archaeologist points.
- **Gear check:** [Obliteration Ray](db:gear/obliteration-ray), Solarite set, [Omoroth's Beak](db:gear/omoroths-beak).
::::

::::bracket{#stormbringer-drill-f stage=final levels="Everything at 100" after=75-final-state}
- **Upgrades to level 20, in this order:** drill, chest, legs, helm, necklace, rings, off-hand.
- **Pet:** Owlux at level 10.
- **Gear check:** [Stormbringer](db:gear/stormbringer), [Atlantean Worm Helmet](db:gear/atlantean-worm-helmet) or the Solarite one, your best chest and legs, the Ancient Gem pair, [Topaz Ring](db:gear/topaz-ring), [Omoroth's Beak](db:gear/omoroths-beak).

:::variant{when="mod:pet-tree"}
- **Pet tree (22 points):** Eye 14, Watch 8. Take Dive 3, Parry 2, Boss Hunter 3, Sharp Beak 3, Keen Eye 3, then Plume Ward 3, Fast Quill 2, Wind Guard 3. The mark never drops off a boss while you drill.
:::
::::

::::loot{#stormbringer-drill-loot-1 from=00-setup to=07-malugaz}
- **Look for:** melee damage, critical chance, life on hit; armour first.
- **Equip if found:** [Warrior Helmet](db:gear/warrior-helmet) from wooden crates, [Ring of Stone](step:07-malugaz-rock-and-stone) from locked copper chests, [Battle Axe](db:gear/battle-axe) from locked iron chests.
- **Swap when:** a new anvil opens: craft the sword first, then the chest piece.
::::

::::loot{#stormbringer-drill-loot-2 from=08-base-one to=11-great-wall}
- **Look for:** melee damage on the necklace, life on hit on the ring.
- **Equip if found:** [Fang Necklace](step:10-hive-mother-hive-mother) and [Clot Ring](step:10-hive-mother-hive-mother), from :spoiler[the Hive Mother]; the ring also from hive growths.
- **Collect:** Lively Eggs from mossy crates, for [Owlux](db:pets/owlux).
- **Swap when:** each one drops: they replace the [Copper Cross Necklace](db:gear/copper-cross-necklace) and the [Ring of Stone](db:gear/ring-of-stone).
::::

::::loot{#stormbringer-drill-loot-3 from=12-wilderness to=19-cooking}
- **Look for:** mining damage starts to matter. Keep every piece that has it.
- **Equip if found:** [Rune Song](step:14-ivy-rune-song), as soon as you can assemble it. [Scarlet Hand Drill](db:gear/scarlet-hand-drill) from locked scarlet chests, but keep the sword as well.
- **Craft:** [Orb Lantern](db:gear/orb-lantern) at the Scarlet Workbench.
- **Swap when:** you have Scarlet Bars: craft the [Scarlet Sword](db:gear/scarlet-sword) first. The drill only ties with it.

:::variant{when="mod:cakes-prehistoric"}
- **Best set here:** the [Helm of the sealed beast](db:gear/helm-of-the-sealed-beast), [Cloak of the sealed beast](db:gear/cloak-of-the-sealed-beast) and [Shin guards of the Sealed beast](db:gear/shin-guards-of-the-sealed-beast) always drop from [the sealed beast](step:15-alviols-boss). Wear all three until the Solarite set.
:::
::::

::::loot{#stormbringer-drill-loot-4 from=20-sunken-sea to=29-base-two}
- **Look for:** mining damage and critical chance.
- **Equip if found:** [Octarine Bow](step:20-sunken-sea-octarine-tools), which you craft. [Topaz Ring](db:gear/topaz-ring) from locked octarine chests, [Spine Ring](db:gear/spine-ring) from the big sea fossil, [Omoroth's Beak](step:22-omoroth-omoroth) from :spoiler[Omoroth].
- **Mine as you go:** [Ancient Gem Necklace](db:gear/ancient-gem-necklace) and [Ancient Gem Ring](db:gear/ancient-gem-ring) come out of ordinary walls once Archaeologist is taken.
- **Dish:** [Pinegrapple](db:food/pinegrapple) with any healing ingredient.
- **Swap when:** a Galaxite piece is crafted: it replaces the Scarlet or Octarine one.
::::

::::loot{#stormbringer-drill-loot-5 from=30-frontier to=37-minions}
- **Look for:** mining damage, life on hit, critical chance.
- **Equip if found:** [Obliteration Ray](step:30-frontier-arenas) from battle arenas, [Atlantean Worm Helmet](db:gear/atlantean-worm-helmet) from the worm.
- **Keep:** the [Obliteration Ray](db:gear/obliteration-ray) always. The [Stormbringer](db:gear/stormbringer) is made from it.
- **Swap when:** the [Obliteration Ray](db:gear/obliteration-ray) drops: the sword retires that minute.

:::variant{when="!mod:apostles-of-ambition"}
- **From :spoiler[the Core Commander]:** [Core Commander Brigandine](db:gear/core-commander-brigandine), [Core Commander Greaves](db:gear/core-commander-greaves) and [Trinity Heart](db:gear/trinity-heart). Fight her again if you want the missing piece.
:::

:::variant{when="mod:apostles-of-ambition"}
- **Don't farm :spoiler[the Core Commander's] armour:** here each piece drops about once in a hundred kills. Stay in the Solarite set.
:::
::::

::::loot{#stormbringer-drill-loot-6 from=38-passage to=42-veil-crux}
- **Look for:** Pandorium for the [Stormbringer](db:gear/stormbringer).
- **Equip if found:** [Stormbringer](step:40-stormbringer-forge), which you forge. Nothing else here beats what you wear for ordinary fights.
- **Dish for damage:** [Golden Pinegrapple](db:food/golden-pinegrapple) + [Terra Trilobite](db:food/terra-trilobite).
- **For :spoiler[Urschleim]:** the [Pandorium Helm](db:gear/pandorium-helm) set gives the speed you need.
- **Swap when:** the [Stormbringer](db:gear/stormbringer) is made: it replaces the [Obliteration Ray](db:gear/obliteration-ray), and gets your next upgrades.

:::variant{when="mod:minibalance"}
- **Dish for safety:** [Golden Pinegrapple](db:food/golden-pinegrapple) + [Litho Trilobite](db:food/litho-trilobite). The Litho heals you on every hit here.
:::
::::

::::loot{#stormbringer-drill-loot-7 from=43-breakers-reach to=75-final-state}
- **Look for:** missing pieces of the final set. Everything else is upgrades.
- **Equip if found:** any piece of the final set you still lack: [Atlantean Worm Helmet](db:gear/atlantean-worm-helmet), chest and legs from your list, the Ancient Gem pair, [Topaz Ring](db:gear/topaz-ring), [Omoroth's Beak](db:gear/omoroths-beak).
- **Swap when:** you fight a boss: [Spine Ring](db:gear/spine-ring) for the [Topaz Ring](db:gear/topaz-ring).

:::variant{when="mod:minibalance"}
- **Skip:** the [Void-Fused Chestpiece](db:gear/void-fused-chestpiece) set. It isn't better than Solarite in this setup.
:::

:::variant{when="mod:apostles-of-ambition"}
- **New best legs:** [Railmen Pants](db:gear/railmen-pants) from :spoiler[the Colonel's] soldiers.
- **New best chest:** the coat of the [Field Officer set](db:gear/field-officer-set) from [:spoiler[the Colonel]](step:48-colonel-sonora-colonel). Until then the coat of the [Sergeant set](db:gear/sergeant-set) gives damage and the [Solarite Cuirass](db:gear/solarite-cuirass) gives healing.
- **Safe set:** the [Dominator Alpha set](db:gear/dominator-alpha-set), for learning the last bosses.
:::
::::

::::note{#stormbringer-drill-note-ghorm for=04-ghorm-ghorm}
He can drop a [Hand Drill](db:gear/hand-drill). Leave it in a chest: your sword hits harder until much later.
::::

::::note{#stormbringer-drill-note-iron for=05-forgotten-ruins-iron-gear}
Craft the [Iron Sword](db:gear/iron-sword) first, then the armour, chest piece before the rest.

Then make an [Iron Bow](db:gear/iron-bow) (7 Iron Bars, 1 Gold Bar, 5 Wood). The next two bosses are hard to reach with a sword.
::::

::::note{#stormbringer-drill-note-malugaz for=07-malugaz-malugaz}
Bring the [Iron Bow](db:gear/iron-bow) beside your sword, and wear the [Iron Shield](db:gear/iron-shield).

:::plan
Shoot between teleports in the first form. Use the sword in the second, right after a charge misses.
:::
::::

::::note{#stormbringer-drill-note-hive-mother for=10-hive-mother-hive-mother}
Use the [Iron Bow](db:gear/iron-bow) from your clean area and save the sword for larvae.
::::

::::note{#stormbringer-drill-note-scarlet for=12-wilderness-scarlet-tools}
After the pickaxe, craft the [Scarlet Sword](db:gear/scarlet-sword) (10 Scarlet Bars, 4 Iron Bars), then the armour, breastplate first.
::::

::::note{#stormbringer-drill-note-upgrade for=12-wilderness-upgrade-station}
Upgrade the [Scarlet Sword](db:gear/scarlet-sword) by only a level or two. A better sword comes later in this biome. Spend nothing on hand drills.
::::

::::note{#stormbringer-drill-note-azeos for=13-azeos-azeos}
If you found the [Scarlet Hand Drill](db:gear/scarlet-hand-drill), bring it: it has the mining damage the crystals need.

:::plan
Clear crystals with the drill or pickaxe, then go back to the sword.
:::
::::

::::note{#stormbringer-drill-note-ivy for=14-ivy-ivy}
Poison also cuts what you heal with each hit, so carry the Poison Aid Potions even if you play safe.

:::plan
Two or three swings after each landing, then out. Don't trade hits while poisoned.
:::
::::

::::note{#stormbringer-drill-note-rune-song for=14-ivy-rune-song}
Your main weapon until the Frontier. Put your next upgrades into it: it starts at level 13, so they cost galaxite from the desert.
::::

::::note{#stormbringer-drill-note-alviols for=15-alviols-boss}
This fight suits you: he's safest up close. Wear all three armour pieces he drops until you have solarite.
::::

::::note{#stormbringer-drill-note-king-slime for=16-king-slime-king-slime}
Rune Song heals you on every hit, so cutting down a royal slime that blocks you also gives health back.
::::

::::note{#stormbringer-drill-note-frozen-prince for=17-frozen-prince-boss}
Wear the [Iron Shield](db:gear/iron-shield): you have to be close, and the icicles stun.

:::plan
Wait for the icicles before you swing. After the split, stay on one half.
:::
::::

::::note{#stormbringer-drill-note-octarine for=20-sunken-sea-octarine-tools}
Craft the [Octarine Bow](db:gear/octarine-bow) too (15 Octarine Bars, 15 Coral Wood). Both sea bosses keep out of sword reach.
::::

::::note{#stormbringer-drill-note-omoroth for=22-omoroth-omoroth}
Bring the [Octarine Bow](db:gear/octarine-bow) for the boss and Rune Song for the tentacles.

:::plan
Shoot while his eyes are open. When they close, switch to the sword at once.
:::
::::

::::note{#stormbringer-drill-note-morpha for=23-morpha-and-blue-hole-morpha}
Fight with the [Octarine Bow](db:gear/octarine-bow) and keep the [Iron Shield](db:gear/iron-shield) on. The sword is only for a landing right beside you.
::::

::::note{#stormbringer-drill-note-galaxite for=24-desert-galaxite-tools}
:::variant{when="!mod:cakes-prehistoric"}
Make the full armour set, torso first. You wear it until solarite.
:::

:::variant{when="mod:cakes-prehistoric"}
Keep the sealed beast armour on and skip this set. Spend the galaxite on Rune Song: 23 bars for its first upgrade, 25 for the next.
:::
::::

::::note{#stormbringer-drill-note-ra-akar for=25-ra-akar-ra-akar}
Rune Song and the [Iron Shield](db:gear/iron-shield). Bring the [Octarine Bow](db:gear/octarine-bow) for the scarabs.

:::plan
Close in the moment he comes up, and leave when the first shots do.
:::
::::

::::note{#stormbringer-drill-note-igneous for=26-molten-quarry-igneous}
Bring the [Octarine Bow](db:gear/octarine-bow) for the balls that are far apart.

:::plan
Swing after a jump, and be clear before the crouch. Cut the balls near you and shoot the others.
:::
::::

::::note{#stormbringer-drill-note-mamaroc for=27-mamaroc-boss}
Use the [Octarine Bow](db:gear/octarine-bow) for most of it: standing close brings the stomps. Keep the [Iron Shield](db:gear/iron-shield) on.

:::plan
Shoot from 6 to 10 tiles. Take the sword to a golem that lands next to you.
:::
::::

::::note{#stormbringer-drill-note-solarite for=30-frontier-solarite-tools}
The armour is worth it for you: its healing per hit works five times a second with a drill. Craft the cuirass first (35 bars), then the tassets (33) and the barbute (32).
::::

::::note{#stormbringer-drill-note-worm for=31-atlantean-worm-worm}
Fight from the boat with the [Octarine Bow](db:gear/octarine-bow). The helmet it can drop is your final one, so a second fight is worth it later.
::::

::::note{#stormbringer-drill-note-druidra for=32-druidra-druidra}
Use the [Obliteration Ray](db:gear/obliteration-ray) if you have it, or Rune Song.

:::plan
Hold the attack through the 9 seconds. Life on hit covers small hits, never the shockwave.
:::
::::

::::note{#stormbringer-drill-note-crydra for=33-crydra-crydra}
Same weapon as last time.

:::plan
The ice crystal takes five hits. A drill does that in one second, so go straight to it.
:::
::::

::::note{#stormbringer-drill-note-pyrdra for=34-pyrdra-pyrdra}
Your drill can drop here if the arenas gave you none.

:::plan
Stay on the red head. Walk out of the red marks, even in the middle of the window.
:::
::::

::::note{#stormbringer-drill-note-commander-gear for=36-core-commander-commander-gear}
The [Obliteration Ray](db:gear/obliteration-ray) is level 17 already. Leave it there: it's used up in your next weapon. Spend the bars and emeralds on the solarite cuirass, tassets and barbute.
::::

::::note{#stormbringer-drill-note-commander for=36-core-commander-commander}
Bring the [Octarine Bow](db:gear/octarine-bow) as well as your main weapon, and wear the [Iron Shield](db:gear/iron-shield).

:::plan
If a sphere stays out of reach, use the bow. When the boss collapses, hold your main weapon on the body for the full 11 seconds.
:::
::::

::::note{#stormbringer-drill-note-urschleim for=39-urschleim-urschleim}
Leave the drill for the head. Use the [Octarine Bow](db:gear/octarine-bow) and the speed gear.

:::plan
Shoot the bulbs while you run. Healing on hit can't save you from his touch.
:::
::::

::::note{#stormbringer-drill-note-forge for=40-stormbringer-forge}
It comes at level 19. One upgrade finishes it: 38 Pandorium Bars and 504 coins.
::::

::::note{#stormbringer-drill-note-nimruza for=41-nimruza-nimruza}
Put the [Octarine Bow](db:gear/octarine-bow) next to the [Stormbringer](db:gear/stormbringer) on the hotbar.

:::plan
Drill the heart while your lane is clear, and shoot when the claws keep you off. Never go behind her.
:::
::::

::::note{#stormbringer-drill-note-sahabar for=44-sahabar-sahabar}
The [Stormbringer](db:gear/stormbringer) is one of the best weapons for this fight. Learn it with the [Iron Shield](db:gear/iron-shield) on, because his feet hurt.

:::plan
Give each leg the same short time under the drill, then finish all four in a row.
:::
::::

::::note{#stormbringer-drill-note-oblidra for=46-oblidra-oblidra}
Bring the [Octarine Bow](db:gear/octarine-bow) for creatures and pools you don't want near you. Put the gems from the chest into your chest piece and legs.

:::plan
The drill breaks the ice crystal in about a second. When the boss falls, hold the attack on the open mouth.
:::
::::

::::note{#stormbringer-drill-note-colonel-prep for=48-colonel-sonora-colonel-prep}
Upgrade in this order: [Stormbringer](db:gear/stormbringer), chest, legs, helm, necklace, rings, off-hand. Get the [Iron Shield](db:gear/iron-shield) to a useful level too.
::::

::::note{#stormbringer-drill-note-colonel for=48-colonel-sonora-colonel}
Wear the [Iron Shield](db:gear/iron-shield) instead of [Omoroth's Beak](db:gear/omoroths-beak) and bring the [Octarine Bow](db:gear/octarine-bow): two sword hits deal 1,300 each.

:::plan
Shoot from 5 to 9 tiles. Go in with the drill only when she stops to aim, and let go when she dashes: that damage is undone.
:::
::::

::::note{#stormbringer-drill-note-haunted for=54-seasons-two-haunted}
No bow needed this time. Walk up and hold the [Stormbringer](db:gear/stormbringer) on her.
::::

::::note{#stormbringer-drill-note-easter for=54-seasons-two-easter}
The [Stormbringer](db:gear/stormbringer) breaks the crystals by itself. Leave the pickaxe and bombs at home.
::::

::::note{#stormbringer-drill-note-long-run for=67-long-run-one-session}
Use the [Octarine Bow](db:gear/octarine-bow) for the bulbs, never the drill: his touch kills.
::::

:::step{#stormbringer-drill-background kind=prep priority=required est=1m before=00-setup-character}
### Pick the Miner or Fighter background
When you create the character in the next step, choose **Miner** for a copper pickaxe at the start, or **Fighter** for a [Copper Sword](db:gear/copper-sword). Miner saves more time in the first hour.

Done when: you know which one to pick.
:::

::::step{#stormbringer-drill-gem-hunt kind=prep priority=recommended est=5m before=20-sunken-sea learn="hb:06-skills-and-talents"}
### Take Archaeologist and mine as you travel
1. Put 5 Mining points into **Archaeologist** as soon as its tier opens. Each wall then has a 1% chance of a bonus find.
2. From now on, tunnel in straight lines through walls instead of walking round them.
3. Wear the [Ancient Gem Necklace](db:gear/ancient-gem-necklace) and the [Ancient Gem Ring](db:gear/ancient-gem-ring) when they drop. Together they add more mining damage to your melee.

There's no farming session: both should turn up while you mine ore for the next anvils.

Done when: Archaeologist has 5 points. If the tier isn't open yet, take it at your next Mining points and tick this then.
::::

::::step{#stormbringer-drill-ray-farm kind=grind priority=recommended est=40m after=30-frontier-arenas before=31-atlantean-worm grants="Obliteration Ray: your first real drill, and the core of the Stormbringer"}
### Hunt for the Obliteration Ray
1. Check the chest of every battle arena you clear. The [Obliteration Ray](db:gear/obliteration-ray) is about 1 in 8 of each arena's guaranteed rolls.
2. Each arena works once, so look for new ones as you explore the Frontier.
3. Open locked solarite chests on the way. Solarite Keys cost 10 Solarite Bars at the Key Casting Table.
4. :spoiler[Pyrdra] can drop it as well.

If it drops, switch from the sword straight away. Don't spend gems on it: it's used up when you forge the [Stormbringer](db:gear/stormbringer).

Done when: the [Obliteration Ray](db:gear/obliteration-ray) drops, or after about 40 minutes, move on with your sword. [A later step](step:40-stormbringer-obliteration-ray) comes back for it.
::::

::::step{#stormbringer-drill-dish kind=prep priority=recommended est=5m after=38-passage-passage-fish learn="hb:03-food"}
### Cook the drill dish for the endgame
1. Cook [Golden Pinegrapple](db:food/golden-pinegrapple) + [Terra Trilobite](db:food/terra-trilobite). Plain [Pinegrapple](db:food/pinegrapple) works until you have golden ones.
2. Keep ten in the food chest near the Passage portal.

Done when: ten dishes are in the chest.
::::

:::step{#stormbringer-drill-final-upgrades kind=prep priority=required est=15m before=75-final-state-level-20 learn="hb:05-gear-and-upgrades"}
### Choose what to upgrade to level 20
The next step raises your final gear to level 20. For this build, that's:

1. [Stormbringer](db:gear/stormbringer).
2. [Atlantean Worm Helmet](db:gear/atlantean-worm-helmet), and the best chest and legs you own.
3. [Ancient Gem Necklace](db:gear/ancient-gem-necklace), [Ancient Gem Ring](db:gear/ancient-gem-ring), [Topaz Ring](db:gear/topaz-ring).
4. [Omoroth's Beak](db:gear/omoroths-beak), and the [Iron Shield](db:gear/iron-shield) at a useful level.

Done when: every piece above is in your bag or worn.
:::
