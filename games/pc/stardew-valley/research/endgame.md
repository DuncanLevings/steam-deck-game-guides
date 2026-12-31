# Endgame — strongest possible state

Audited against data and code (`source-notes/readers/sys-audit.md`). Picks are judgements built on the checked numbers.

## Weapon

- **SYS-90** (data `Weapons`) Best swords: Infinity Blade 80-100, speed 8, +2 defense; Dragontooth Cutlass 75-90, speed 0, critical hits x4 instead of x3. Infinity Gavel 100-120 hits hardest but is slow (speed -4). **Infinity Blade** is the pick, and the Infinite Power achievement needs an Infinity weapon anyway.
- **SYS-91** (code `ForgeMenu`, `GameLocation::monsterDrop`; data `Shops` QiGemShop, IslandTrade) Route: Prismatic Shard at the desert pillars -> Galaxy Sword -> three Galaxy Souls (20 cinder shards each) at the Volcano forge -> Infinity Blade. Souls: 40 Qi Gems each, 0.1% hard-mode drops after 50 such kills and 100 walnuts, or 10 Radioactive Bars on the 28th from the island trader after 51 hard-mode kills.
- **SYS-92** (code `RubyEnchantment`, `AquamarineEnchantment`; S010, 1 source, for the build) Forge 3 x Ruby: +24 to +30 damage (104-130). S010 also ends at 3 Ruby. Aquamarine gives +13.8 points of critical chance, the best alternative with Scout and critical rings.
- **SYS-93** (code `VampiricEnchantment`, `CrusaderEnchantment`) Enchant: Vampiric to survive (9% of kills not made by bombs heal about 10% of that monster's maximum health), Crusader (x1.5 to ghosts, skeletons, mummies and shadow monsters) for the Mines and Skull Cavern mummies. Vampiric first.

## Gear

| Slot | Choice | How |
|---|---|---|
| Rings | Iridium Band + Lucky Ring, and Burglar's Ring + Lucky Ring, both combined (20 shards) | Band Combat 9 recipe; Burglar's 500 Dust Sprites; Lucky Ring is a rare special drop from Skull Cavern monsters and crates, or panning on a lucky day. **Not** in treasure rooms |
| Boss set | Iridium Band + Napalm/Yoba, plus Ruby Ring | Napalm: 250 Serpents. Yoba: Combat 7 recipe. Ruby: Adventurer's Guild 5,000g |
| Boots | Dragonscale (+7 defense) or Mermaid (+5, +8 immunity); buyable Cinderclown (+6, +5) for 100 shards | Rare Volcano chests / volcano dwarf |
| Trinket | Fairy Box for safety, or a good Ice Rod or Magic Quiver | Combat mastery; Anvil rerolls |
| Tools | Iridium axe, pickaxe, hoe, can; Swift pickaxe, Shaving axe, Archaeologist hoe | 42,000g and 20 bars per tool, then one Prismatic Shard each |
| Rod | Advanced Iridium Rod, two tackles | Fishing mastery gives one; spares 25,000g |

- **SYS-94** (code `Ring::CanCombine`) Same rings stack only through different combined pairs, so two combined rings carry four effects.
- **SYS-95** (code `Farmer::takeDamage`, `get_addedSpeed`, `Pickaxe::DoFunction`) Book Defense adds +1 defense; Way Of The Wind 1 and 2 add +0.25 speed each, on foot only; the Diamond book gives 0.66% Diamonds from stones.

## Limits

- **SYS-96** (code `Farmer`, SYS-06) Health 205, energy 508 before food. Speed on foot 5 + Wind books 0.5 + Coffee/Espresso 1 + food 1.
- **SYS-97** (data `Objects` Buffs) Best Skull Cavern set: Magic Rock Candy (luck +5, mining +2, attack +5, defense +5, speed +1) + Espresso, Dwarf King statue ladder day, Lucky rings, bombs and staircases, on a day of very good luck. The desert trader swaps a Rock Candy for 3 Prismatic Shards on Thursdays.

## Income

- **SYS-98** (data `Objects`, map `Greenhouse`) Ancient Fruit and Starfruit wine at Artisan x1.4: 2,310g and 3,150g a bottle. The greenhouse has 120 soil tiles, less what sprinklers take. Full of Ancient Fruit it gives one harvest a week and feeds that many kegs, up to about 277,000g a week.
- **SYS-99** (code `IslandLocation::SeedsIgnoreSeasonsHere`, map `Island_W`) Island farm: the same, all year, on up to 1,937 soil tiles. Use Deluxe Speed-Gro for Starfruit.
- **SYS-100** (data and code, rates.md SYS-112, SYS-113) Per building: 12 pigs dig up to about 30 truffles a dry day at full hearts, a ceiling of about 45,000g as Artisan truffle oil (no winter). Golden chickens about 850g each a day after 100%, 1,200g with Artisan. **Fish ponds: one Legend per pond is worth about 3,400g a day raw, 6,800g aged**; of the normal fish, Lava Eel, Blobfish and Sturgeon lead.
- **SYS-101** (arithmetic) 13,000,000g means about 4,100 bottles of Starfruit wine. Start kegs early: they, not land, are the limit.

## Open

- **Unconfirmed**: real swing rate with Emerald forges. The swing time is 400 ms minus 40 per speed point (code `MeleeWeapon::setFarmerAnimating`), so speed 8 leaves 80 ms and one Emerald (+5) takes the formula below zero. What the animation then does was not measured; Ruby stays the pick.
- **Unconfirmed**: real truffle count per pig; the figure above is a computed ceiling.
