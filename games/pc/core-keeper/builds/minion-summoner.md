---
id: minion-summoner
title: "Minion Summoner"
summary: "An army of minions fights while you curse the target and hold a shield up. Playable from the first minute, strong from the second boss, ends with up to 11 minions."
sources:
  - { title: "Best Summon Build (Core Keeper Wikidom)", url: "https://core-keeper.run-digital.com/en/guide/summon-build/", patch: "1.3.1.0" }
  - { title: "Summoner Build Guide (Core Keeper Wikidom)", url: "https://core-keeper.run-digital.com/en/guide/build-summon/", patch: "1.3.1.0" }
  - { title: "Summoner scepter build (Cozy Checklist)", url: "https://cozychecklist.com/core-keeper/builds/summoner-scepter-build/", patch: "1.3" }
  - { title: "Core Codex III and IV", url: "https://read.core-codex.com/codex-2", patch: "1.3.0.6" }
online: "After the second boss, with two Chieftain pieces (+2 minions)"
skip:
  - { step: 60-summoning-two-summoning-100, why: "Your minions train Summoning all game. Skip it if Summoning is already 100" }
stages:
  - { id: early, title: "First ring", from: "the start" }
  - { id: mid, title: "Wilderness to the Frontier", from: "the Great Wall" }
  - { id: final, title: "Passage and final set", from: "the Passage" }
goals:
  - id: minion-summoner-chieftain
    kind: item
    target: "Two pieces of the Chieftain set worn"
    by: "13-azeos"
    unlocks: "Two extra minions from the two-piece bonus"
    steps: [minion-summoner-chieftain-farm]
  - id: minion-summoner-tome-12
    kind: item
    target: "Your tome upgraded to item level 12"
    by: "22-omoroth"
    unlocks: "The lowest mana reserve per minion (15 instead of up to 27)"
  - id: minion-summoner-eight
    kind: other
    target: "8 minions out at once"
    by: "37-minions"
    unlocks: "[Legion Commander](step:37-minions-legion)"
  - id: minion-summoner-eleven
    kind: other
    target: "11 minions out at once"
    unlocks: "The finished safe set"
gear:
  - slot: Tome
    tiers:
      - { stage: early, item: "[Tome of the Dark](db:gear/tome-of-the-dark), then [Tome of Breach](db:gear/tome-of-breach) and [Tome of Ashes](db:gear/tome-of-ashes)", via: "Your background starts with the first one. :spoiler[Ghorm] and :spoiler[Malugaz] drop the next two", fallback: "Keep the one you have and upgrade it" }
      - { stage: mid, item: "[Tome of Sprouts](db:gear/tome-of-sprouts)", via: "Locked scarlet chests, :spoiler[Azeos]", fallback: "[Tome of the Dead](db:gear/tome-of-the-dead) from mold chests, or [Tome of Ashes](db:gear/tome-of-ashes)" }
      - { stage: final, item: "[Tome of Sprouts](db:gear/tome-of-sprouts), level 20", via: "[The upgrades](step:minion-summoner-final-upgrades)", fallback: "[Tome of Decay](db:gear/tome-of-decay)" }
  - slot: Scepter
    tiers:
      - { stage: early, item: "[Withered Scepter](db:gear/withered-scepter), then [Runestone Scepter](db:gear/runestone-scepter)", via: "Your background starts with the first. :spoiler[Malugaz] drops the second", fallback: "Any scepter: the curse is what matters" }
      - { stage: mid, item: "[Blightbloom Scepter](db:gear/blightbloom-scepter), then [Abyssal Scepter](db:gear/abyssal-scepter) and [Hollowcore Scepter](db:gear/hollowcore-scepter)", via: "Azeos' Wilderness, Sunken Sea fishing, the Frontier. Keep one of each: [the temple](step:42-veil-crux-temple) takes them", fallback: "[Runestone Scepter](db:gear/runestone-scepter)" }
      - { stage: final, item: "[Pandoric Scepter](db:gear/pandoric-scepter), later [Veil Crux](db:gear/veil-crux)", via: "[Craft it at a Rift Statue](step:38-passage-pandoric)", fallback: "[Hollowcore Scepter](db:gear/hollowcore-scepter)" }
  - slot: Helm
    tiers:
      - { stage: early, item: "[Witch Doctor Hat](db:gear/witch-doctor-hat)", via: "Locked copper chests, clay pots", fallback: "Copper Helm" }
      - { stage: mid, item: "[Grim Hood](db:gear/grim-hood)", via: ":spoiler[Igneous], lava slimes", fallback: "[Scholar's Hood](db:gear/scholars-hood) or [Witch Doctor Hat](db:gear/witch-doctor-hat)" }
      - { stage: final, item: "[Grim Hood](db:gear/grim-hood), level 20", via: "Passage chests", fallback: "[Corrupt Warden Mask](db:gear/corrupt-warden-mask)" }
  - slot: Chest
    tiers:
      - { stage: early, item: "[Chieftain Tunic](db:gear/chieftain-tunic)", via: "[The Chieftain hunt](step:minion-summoner-chieftain-farm)", fallback: "[Witch Doctor Vest](db:gear/witch-doctor-vest)" }
      - { stage: mid, item: "[Chieftain Tunic](db:gear/chieftain-tunic), upgraded after the tome", via: "The one you already wear", fallback: "[Corrupt Warden Tunic](db:gear/corrupt-warden-tunic) from locked scarlet chests, if you need health more than minions" }
      - { stage: final, item: "[Chieftain Tunic](db:gear/chieftain-tunic), level 20", via: "[The upgrades](step:minion-summoner-final-upgrades)", fallback: "[Scholar's Cloak](db:gear/scholars-cloak)" }
  - slot: Legs
    tiers:
      - { stage: early, item: "[Chieftain Shorts](db:gear/chieftain-shorts)", via: "[The Chieftain hunt](step:minion-summoner-chieftain-farm)", fallback: "[Witch Doctor Jeans](db:gear/witch-doctor-jeans)" }
      - { stage: mid, item: "[Chieftain Shorts](db:gear/chieftain-shorts)", via: "The pair you already wear", fallback: "[Witch Doctor Jeans](db:gear/witch-doctor-jeans)" }
      - { stage: final, item: "[Chieftain Shorts](db:gear/chieftain-shorts), level 20", via: "[The upgrades](step:minion-summoner-final-upgrades)", fallback: "Wear the [Chieftain Headdress](db:gear/chieftain-headdress) for the two-piece bonus instead" }
  - slot: Necklace
    tiers:
      - { stage: early, item: "[Gold Crystal Necklace](db:gear/gold-crystal-necklace)", via: "[Craft it](step:minion-summoner-gold-necklace)", fallback: "[Orb Necklace](db:gear/orb-necklace)" }
      - { stage: mid, item: "[Soul Medallion](db:gear/soul-medallion)", via: "Frontier battle arenas, :spoiler[Crydra], :spoiler[Pyrdra]", fallback: "[Gold Crystal Necklace](db:gear/gold-crystal-necklace)" }
      - { stage: final, item: "[Soul Medallion](db:gear/soul-medallion), level 20", via: "[The upgrades](step:minion-summoner-final-upgrades)", fallback: "[Gold Crystal Necklace](db:gear/gold-crystal-necklace)" }
  - slot: Rings
    tiers:
      - { stage: early, item: "[Hourglass Ring](db:gear/hourglass-ring)", via: ":spoiler[The Hive Mother], :spoiler[Malugaz]", fallback: "An empty slot is fine: take Efficient binding first" }
      - { stage: mid, item: "[Puppet Ring](db:gear/puppet-ring) and [Hourglass Ring](db:gear/hourglass-ring)", via: "[The Puppet Ring hunt](step:minion-summoner-puppet-ring)", fallback: "[Hourglass Ring](db:gear/hourglass-ring) alone" }
      - { stage: final, item: "[Puppet Ring](db:gear/puppet-ring) and [Jailor's Ring](db:gear/jailors-ring)", via: "[Breaker's Reach chests](step:minion-summoner-jailors-ring)", fallback: "[Puppet Ring](db:gear/puppet-ring) and [Hourglass Ring](db:gear/hourglass-ring)" }
  - slot: Off-hand
    tiers:
      - { stage: early, item: "[Wooden Shield](db:gear/wooden-shield), then [Iron Shield](db:gear/iron-shield)", via: "Crafted at the matching anvil", fallback: "None needed" }
      - { stage: mid, item: "[Scratched Stone](db:gear/scratched-stone) (+1 minion), with the shield kept for hard fights", via: "Hive growths, :spoiler[the Hive Mother]", fallback: "[Iron Shield](db:gear/iron-shield)" }
      - { stage: final, item: "[Scratched Stone](db:gear/scratched-stone), or [Minion Detonator](db:gear/minion-detonator) for burst", via: "Hives; the Detonator from :spoiler[Nimruza] and locked scarlet chests", fallback: "[Iron Shield](db:gear/iron-shield)" }
  - slot: Pet
    tiers:
      - { stage: early, item: "[Earie](db:pets/earie) (+1 minion)", via: "The Nocturnal Egg from Ruins crates and locked iron chests", fallback: "The orange slime from your first egg" }
      - { stage: mid, item: "[Earie](db:pets/earie), levelled by keeping it out", via: "Same egg, still in Ruins crates", fallback: "Your current pet" }
      - { stage: final, item: "[Earie](db:pets/earie), level 10", via: "It levels as you fight", fallback: "Your current pet" }
---

::::play{#minion-summoner-play}
- **The idea:** your minions do the damage. You curse the target, stay alive and keep the army whole ([Magic and minions](hb:12-magic-and-minions)).
- **Hotbar:** a tome, a scepter, food, a pickaxe. The off-hand holds a shield or a minion item.
- **In a fight:** first hold the tome's second use to call every minion at once. Hit the target with the scepter: the **curse** makes minions hit it 40% harder for 8 seconds.
- **Then:** hold the shield up and walk. A raised shield cuts damage by 70%, and your minions keep fighting. Drop it only to renew the curse.
- **Mana:** every minion out reserves part of your mana. If you can't call the full number, the tome's level or your mana is too low, not your minion count.
- **Stats that help:** minion damage, minion attack speed, minion critical chance, more minions, maximum mana. Your own critical chance and general damage do nothing for them.
- **Watch out for:** bosses that move far. Walk with them so your minions stay close enough to hit.
::::

::::play{#minion-summoner-play-early stage=early}
- **Background:** Warlock. It starts with the [Withered Scepter](db:gear/withered-scepter) and the [Tome of the Dark](db:gear/tome-of-the-dark).
- **First hour:** you have one or two minions, so help with a copper sword.
- **After the first guardians:** hat, tunic and shorts together give 5 minions. That's when the build starts to work.
- **Bosses:** use the shield for the whole first attempt and only learn the attacks.
::::

::::play{#minion-summoner-play-mid stage=mid}
- **Off-hand swap:** [Scratched Stone](db:gear/scratched-stone) when you know a boss, the shield when you don't.
- **Flying and sea bosses:** minions can lose their target. Renew the curse on the part you want hit.
- **Eat:** a minion attack speed or minion damage dish before every boss.
- **Bosses:** call the whole army before you start the fight, curse first, then shield. Learn the attacks on the first try and change off-hand on the second.
- **Defence:** cloth armour protects very little. If two hits kill you, go back to the shield.
::::

::::play{#minion-summoner-play-final stage=final}
- **Safe set:** [Grim Hood](db:gear/grim-hood), [Chieftain Tunic](db:gear/chieftain-tunic), [Chieftain Shorts](db:gear/chieftain-shorts), [Soul Medallion](db:gear/soul-medallion), [Puppet Ring](db:gear/puppet-ring), [Jailor's Ring](db:gear/jailors-ring), [Scratched Stone](db:gear/scratched-stone) and Earie: 11 minions, and with Tough gang a barrier for each.
- **Bosses:** safe set for the first tries, damage pieces once you know every attack. Eat the minion dish first.
- **:spoiler[Urschleim]:** wear speed gear. His touch kills through any shield; let the minions pop the bulbs.
- **In a fight:** the loop never changes: call all, curse, shield, renew the curse every 8 seconds.

:::variant{when="mod:apostles-of-ambition"}
- **Damage set:** the [Black Miko set](db:gear/black-miko-set), worn with [Puppet Ring](db:gear/puppet-ring), [Soul Medallion](db:gear/soul-medallion) and [Scratched Stone](db:gear/scratched-stone). You drop to about 3 very strong minions and lose about 290 health and barrier. Learn each boss in the safe set first.
:::
::::

::::bracket{#minion-summoner-s-25 stage=early levels="Summoning 5–25"}
- **Summoning talents:** **Efficient binding** to 5. Each minion reserves 40% less mana.
- **Vitality talents:** **Maxed out!** as points come in. It turns all your skill points into health.
- **Upgrades:** none yet. Save coins.
- **Gear check:** [Witch Doctor Hat](db:gear/witch-doctor-hat) and vest, or your first Chieftain pieces.
::::

::::bracket{#minion-summoner-s-50 stage=early levels="Summoning 30–50"}
- **Summoning talents:** **Ferocious creatures** to 5: 20% minion attack speed.
- **Vitality talents:** finish **Maxed out!**, then **Strong and healthy**.
- **Gear check:** two Chieftain pieces, [Gold Crystal Necklace](db:gear/gold-crystal-necklace), [Hourglass Ring](db:gear/hourglass-ring), Earie hatched if the egg dropped.
- **Other trees:** spend their points as they come: [the picks for every character](hb:06-skills-and-talents#talent-points-and-resets).
::::

::::bracket{#minion-summoner-s-75 stage=mid levels="Summoning 55–75"}
- **Summoning talents:** **Trickle down arcana** to 5: half your magic damage bonus also counts for minions.
- **Vitality talents:** **Lingering potions** to 5.
- **Upgrades:** the tome first, to level 12, then the tunic.
- **Gear check:** [Tome of Sprouts](db:gear/tome-of-sprouts), [Puppet Ring](db:gear/puppet-ring), [Scratched Stone](db:gear/scratched-stone).
::::

::::bracket{#minion-summoner-s-100 stage=mid levels="Summoning 80–100"}
- **Summoning talents:** **Tough gang** to 5 (75 barrier for each minion), then **Critical command** to 5 with the last points at level 100.
- **Vitality talents:** **Protection of the Ancients** to 5: 15% less boss damage.
- **Gear check:** [Grim Hood](db:gear/grim-hood), [Soul Medallion](db:gear/soul-medallion), 8 minions or more.
- **Upgrades:** [Grim Hood](db:gear/grim-hood) and [Soul Medallion](db:gear/soul-medallion) as soon as you wear them.
::::

::::bracket{#minion-summoner-f stage=final levels="Everything at 100"}
- **Upgrades to level 20, in this order:** tome, tunic, shorts, hood, medallion, rings, off-hand, scepter.
- **Pet:** Earie at level 10.
- **Gear check:** hood, tunic, shorts, medallion, both rings, [Scratched Stone](db:gear/scratched-stone) and Earie together call 11 minions.

:::variant{when="mod:pet-tree"}
- **Pet tree (22 points):** Soul 14, Royal 8. Take Substitute 3, Stay Calm 2, Soul Armor 3, Revive 3, Soul Drain 3, then Target 3, Keen Fangs 3, Focus 2. The souls cover you against single huge hits.
:::
::::

::::loot{#minion-summoner-loot-1 from=00-setup to=03-clay-caves}
- **Look for:** extra minions first, then minion damage. Any cloth piece with a minion bonus beats copper armour once you can block.
- **Equip if found:** [Witch Doctor Hat](db:gear/witch-doctor-hat), [Witch Doctor Vest](db:gear/witch-doctor-vest) and [Witch Doctor Jeans](db:gear/witch-doctor-jeans) from locked copper chests and clay pots. [Orb Necklace](db:gear/orb-necklace) from wooden crates.
- **Keys:** a Copper Key costs 5 Copper Bars at the Key Casting Table once you have iron.
- **Swap when:** the hat and vest are both on: 3 minions beat the copper set's armour.

:::variant{when="mod:cakes-prehistoric"}
- **Best early find:** [Wand of Shrooman buddies](db:gear/wand-of-shrooman-buddies) from the Shroom Neck (12.9% a kill). Its minions are far above anything else here. Hunt it only in iron armour.
:::
::::

::::loot{#minion-summoner-loot-2 from=04-ghorm to=07-malugaz}
- **Look for:** minions, minion attack speed, less mana reserved.
- **Equip if found:** [Chieftain Tunic](db:gear/chieftain-tunic), [Chieftain Shorts](db:gear/chieftain-shorts), [Chieftain Headdress](db:gear/chieftain-headdress) and [Tome of Breach](db:gear/tome-of-breach) from :spoiler[Ghorm], Big Larvae and hive chests. [Runestone Scepter](db:gear/runestone-scepter) and [Tome of Ashes](db:gear/tome-of-ashes) from :spoiler[Malugaz].
- **Collect:** every Nocturnal Egg from Ruins crates.
- **Swap when:** you have any two Chieftain pieces: wear both at once.
::::

::::loot{#minion-summoner-loot-3 from=08-base-one to=11-great-wall}
- **Look for:** one more minion in the off-hand, and a ring that lowers what minions cost.
- **Equip if found:** [Hourglass Ring](db:gear/hourglass-ring) from :spoiler[the Hive Mother]; [Scratched Stone](db:gear/scratched-stone) from hive growths and :spoiler[the Hive Mother].
- **Skip:** the [Skull Necklace](db:gear/skull-necklace). Its damage costs you health.
- **Swap when:** you own the [Scratched Stone](db:gear/scratched-stone): use it in ordinary fights and keep the shield for bosses.

::::

::::loot{#minion-summoner-loot-4 from=12-wilderness to=19-cooking}
- **Look for:** minion critical chance and minion damage.
- **Equip if found:** [Tome of Sprouts](db:gear/tome-of-sprouts) and [Corrupt Warden Mask](db:gear/corrupt-warden-mask) or tunic from locked scarlet chests, :spoiler[Azeos] and :spoiler[Ivy]. [Blightbloom Scepter](db:gear/blightbloom-scepter) from Floracadas.
- **Keep:** the [Runestone Scepter](db:gear/runestone-scepter) and the [Blightbloom Scepter](db:gear/blightbloom-scepter) after you replace them.
- **Swap when:** the [Tome of Sprouts](db:gear/tome-of-sprouts) drops: use it at once and move your upgrades to it.

:::variant{when="mod:apostles-of-ambition"}
- **Don't wear the [Miko set](db:gear/miko-set):** it gives two minions fewer than the hat and Chieftain pair and costs about 140 health.
:::

:::variant{when="mod:minibalance"}
- **Dish:** [Azure Feather Fish](db:food/azure-feather-fish) + [Glow Tulip](db:food/glow-tulip). The fish gives minion attack speed when cooked.
:::
::::

::::loot{#minion-summoner-loot-5 from=20-sunken-sea to=29-base-two}
- **Look for:** one more minion on any ring, and minion damage on the hood.
- **Equip if found:** [Scholar's Hood](db:gear/scholars-hood) from Caveling Scholars in the Metropolis, as the bridge to the [Grim Hood](db:gear/grim-hood). [Puppet Ring](db:gear/puppet-ring) from the Desert. [Grim Hood](db:gear/grim-hood) from :spoiler[Igneous].
- **Keep:** the [Abyssal Scepter](db:gear/abyssal-scepter) from sea fishing.
- **Swap when:** the [Puppet Ring](db:gear/puppet-ring) drops: it's one more minion.
::::

::::loot{#minion-summoner-loot-6 from=30-frontier to=37-minions}
- **Look for:** more minions on the necklace, and a level 17 scepter.
- **Equip if found:** [Soul Medallion](db:gear/soul-medallion) from battle arenas. [Hollowcore Scepter](db:gear/hollowcore-scepter) from arenas (keep it for the temple as well). [Lunacorn](db:food/lunacorn) from locked solarite chests: plant it.
- **Dish:** [Lunacorn](db:food/lunacorn) with any barrier or healing ingredient.
- **Swap when:** the [Soul Medallion](db:gear/soul-medallion) drops: it replaces the [Gold Crystal Necklace](db:gear/gold-crystal-necklace).

::::

::::loot{#minion-summoner-loot-7 from=38-passage to=42-veil-crux}
- **Look for:** the last hood, and food that speeds up minions.
- **Equip if found:** [Grim Hood](db:gear/grim-hood) from Passage chests. [Minion Detonator](db:gear/minion-detonator) from :spoiler[Nimruza].
- **For real armour:** the [Desert Guardian Mask](db:gear/desert-guardian-mask), [Desert Guardian Tunic](db:gear/desert-guardian-tunic) and pants, also from :spoiler[Nimruza], when cloth gets you killed.
- **Dish:** [Golden Lunacorn](db:food/golden-lunacorn) + [Greenhorn Pico](db:food/greenhorn-pico).
- **Swap when:** you craft the [Pandoric Scepter](db:gear/pandoric-scepter): use it, and store the older scepters for the temple.

:::variant{when="mod:minibalance"}
- **Don't cook [Pinkhorn Pico](db:food/pinkhorn-pico):** it has no minion bonus in this setup. Greenhorn is the one you want.
:::
::::

::::loot{#minion-summoner-loot-8 from=43-breakers-reach to=75-final-state}
- **Look for:** the last ring. The rest of your set only needs upgrades.
- **Equip if found:** [Jailor's Ring](db:gear/jailors-ring) from Breaker's Reach locked chests.
- **Swap when:** the [Jailor's Ring](db:gear/jailors-ring) is upgraded: it replaces the [Hourglass Ring](db:gear/hourglass-ring). That's your eleventh minion.
::::

:::step{#minion-summoner-background kind=prep priority=required est=1m before=00-setup-character learn="hb:12-magic-and-minions"}
### Pick the Warlock background
When you create the character in the next step, choose **Warlock** as the starting background. It starts with the [Withered Scepter](db:gear/withered-scepter) and the [Tome of the Dark](db:gear/tome-of-the-dark), so you have a minion from the first minute.

Done when: you know to pick Warlock.
:::

::::step{#minion-summoner-chieftain-farm kind=grind priority=recommended est=40m after=04-ghorm-cloaked-merchant before=05-forgotten-ruins grants="Two Chieftain pieces: two extra minions from the set bonus and one from the tunic"}
### Hunt for two Chieftain pieces
Any two of the [Chieftain Headdress](db:gear/chieftain-headdress), [Chieftain Tunic](db:gear/chieftain-tunic) and [Chieftain Shorts](db:gear/chieftain-shorts) give the bonus. The tunic is the best of them.

1. Check what :spoiler[Ghorm] dropped. Each piece is about one in ten of his guaranteed rolls.
2. Open the hive chests in the Clay Caves, and kill **Big Larvae** and spear-throwing cavelings on the way.
3. Fight him again: buy a [Ghorm Summoning Idol](db:items/ghorm-summoning-idol) from the Cloaked Merchant and lay fresh spike traps.
4. Wear any two pieces with the [Witch Doctor Hat](db:gear/witch-doctor-hat).

:::variant{when="mod:smartloot"}
Big Larvae drop these pieces about four times as often in this setup, so clear their barns first.
:::

Done when: you wear two Chieftain pieces, or after about 40 minutes, wear the Witch Doctor set and pick the pieces up later.
::::

:::step{#minion-summoner-gold-necklace kind=prep priority=recommended est=5m after=07-malugaz-malugaz}
### Craft the Gold Crystal Necklace
1. At the **Jewelry Workbench**, craft the [Gold Crystal Necklace](db:gear/gold-crystal-necklace) (10 Gold Bars, 1 Ancient Gemstone).
2. Wear it instead of the [Orb Necklace](db:gear/orb-necklace), and don't spend upgrades on the old one.

Done when: the necklace is worn.
:::

::::step{#minion-summoner-puppet-ring kind=grind priority=recommended est=30m after=25-ra-akar-ra-akar-soul before=26-molten-quarry grants="Puppet Ring: one more minion and faster minions"}
### Hunt for the Puppet Ring
1. Check what :spoiler[Ra-Akar] dropped: it's in his loot.
2. Clear desert temples and tombs. **Caveling Mummies** drop it, and so do the chests there.
3. Open the locked chests you pass; Galaxite Keys cost 10 Galaxite Bars at the Key Casting Table.

Done when: the [Puppet Ring](db:gear/puppet-ring) drops, or after about 30 minutes, keep the [Hourglass Ring](db:gear/hourglass-ring) and move on.
::::

::::step{#minion-summoner-greenhorn-dish kind=prep priority=recommended est=5m after=38-passage-passage-fish learn="hb:03-food"}
### Cook the minion dish for the endgame
1. Cook [Golden Lunacorn](db:food/golden-lunacorn) + [Greenhorn Pico](db:food/greenhorn-pico). Plain [Lunacorn](db:food/lunacorn) works until you have golden ones.
2. Cook ten and keep them in the food chest near the Passage portal.

Done when: ten dishes are in the chest.
::::

::::step{#minion-summoner-black-miko kind=grind priority=optional est=60m after=39-urschleim before=40-stormbringer when="mod:apostles-of-ambition" grants="Black Miko set: roughly 1.3 to 2 times the damage of the safe set, by our estimate"}
### Optional: Farm the Black Miko set
1. Open every **Passage chest** you find. Each piece has about a 5% chance per chest.
2. Collect all three pieces of the [Black Miko set](db:gear/black-miko-set). The full bonus also needs the [Puppet Ring](db:gear/puppet-ring), [Soul Medallion](db:gear/soul-medallion) and [Scratched Stone](db:gear/scratched-stone) worn.
3. Try it on an ordinary enemy first. You'll have about 3 minions instead of 11 and far less health.

Done when: you own all three pieces, or after about an hour, stay with the safe set. It's strong enough to carry on.
::::

::::step{#minion-summoner-jailors-ring kind=grind priority=recommended est=30m after=43-breakers-reach-relucite before=44-sahabar grants="Jailor's Ring: one more minion"}
### Hunt for the Jailor's Ring
1. Craft two or three **Relucite Keys** at the Key Casting Table (10 Relucite Bars each).
2. Open the locked chests in Breaker's Reach. The [Jailor's Ring](db:gear/jailors-ring) is about 1 in 13 of their guaranteed rolls.

:::variant{when="mod:minibalance"}
Upgrade this ring once before spending more on it, and check that its minion critical damage is still listed.
:::

Done when: the ring drops, or after about 30 minutes, keep the [Hourglass Ring](db:gear/hourglass-ring).
::::

:::step{#minion-summoner-final-upgrades kind=prep priority=required est=15m before=75-final-state-level-20 learn="hb:05-gear-and-upgrades"}
### Choose what to upgrade to level 20
The next step raises your final gear to level 20. For this build, that's:

1. [Tome of Sprouts](db:gear/tome-of-sprouts), [Pandoric Scepter](db:gear/pandoric-scepter) or [Veil Crux](db:gear/veil-crux).
2. [Grim Hood](db:gear/grim-hood), [Chieftain Tunic](db:gear/chieftain-tunic), [Chieftain Shorts](db:gear/chieftain-shorts).
3. [Soul Medallion](db:gear/soul-medallion), [Puppet Ring](db:gear/puppet-ring), [Jailor's Ring](db:gear/jailors-ring), [Scratched Stone](db:gear/scratched-stone).
4. Keep [Iron Shield](db:gear/iron-shield) at a useful level for new fights.

Call the full army once and count: 11 minions means nothing is missing.

Done when: every piece above is in your bag or worn.
:::
