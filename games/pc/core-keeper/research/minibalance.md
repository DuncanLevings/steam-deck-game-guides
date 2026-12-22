# MiniBalance 1.6.1: exact numbers

What the installed mod changes, worked out from its own script and checked against the game's data. An arrow always runs from vanilla to modded.

## Evidence and limits

- Mod file: workshop item 3805799145, `Scripts/ConditionChanges.cs` (version 1.6.1). Read only, never run.
- Tables here are generated: `source-notes/tools/minibalance.cjs` (items, food, verdicts) and `mb-sets.cjs` (sets). The rules live in `mb-core.cjs` and `mb-food.cjs`.
- **The vanilla formula reproduces the game.** It matches the values stored in the game data for 507 of 507 equipment stats, 134 of 134 weapon damages, 138 of 138 consumable effects and 82 of 82 set bonuses.
- **Level 20 is valid too.** The items compared with Core Codex IV (written for 1.3.0.6) agree: Sorcerer Hood, Omoroth's Leg Armor, Jailor's Ring, Soul Medallion, Ammonite Necklace, Iron Shield, Puppet Ring, plus the damage ranges of Scarlet Crossbow, Iron Bow and Stormbringer.
- Damage is the middle value. Real hits spread about 10% either way.
- **Not checked in the running game.** The modded side is read from code only.
- **Open point.** The mod edits some items' stat lists while the game converts them. Whether that happens before the game builds the higher upgrade levels was not established. If it does not, *gains* and *loses* entries below could be missing on upgraded copies. The general rules are not affected. **Check:** upgrade a Jailor's Ring once and see whether it still shows minion critical damage.
- Not covered: talents, and any stat the mod changes while a fight runs.

## 1. General rules

L is the item's level. "Accessory" means anything the mod does not count as armour: rings, necklaces, off-hands, bags, lanterns and weapons. Rules multiply the vanilla value, and the game then rounds.

| Stat | Applies to | Vanilla value times |
|---|---|---|
| Max health | all gear | (3L)^1.055 / (3L): 1.10 at level 2, 1.21 at 10, 1.25 at 20 |
| Life on hit | all gear | (0.5L)^1.1 / (0.5L): 1.17 at level 10, 1.26 at 20 |
| Minion critical chance | gear, sets and food | (4 + 0.8L) / L: 1.20 at level 10, 1.05 at 16, 1.00 at 20 |
| Thorns | gear, sets and food | (1 + 2 x L^1.1) / (1 + 2L) |
| All damage, max mana | accessories | 1.2 |
| Armour percentage | accessories | (160 + 12L) / (10 + 50L): a large cut that grows with level |
| Melee or ranged attack speed | armour | 1.1 |
| Melee or ranged attack speed | accessories | 1.65 |
| General attack speed | accessories | 1.5 |
| Mining speed | accessories | 1.25 |
| Movement slow applied | all gear | capped at 75% |

- **10% bonus.** An item whose stats use no more than its normal budget gets every stat x1.1, on top of the table. Puppet Ring is left out by name. Single-stat items do not qualify.
- **Weapon damage by swing time.** For a cooldown c above 0.18 seconds, damage is x(1 + (c - 0.18) / 7), with a ceiling of 1.20 at about 1.6 seconds. So 0.4 s gives +3%, 0.7 s +7%, 1 s +12%. Weapons at 0.18 s or faster gain nothing, which covers every drill and beam in our builds.
- **Tomes and scepters.** Minion damage on tomes and the scepters' 40% curse are unchanged. Only a scepter's own hit gets stronger.
- **Pickaxes** lose their hidden random roll. Copper and Iron mine slightly worse, Scarlet to Solarite much better (section 2).

## 2. Every item changed

### Edited by name

The mod touches these individually. Values already include the general rules.

| Item | Level | At its own level | At level 20 |
|---|---|---|---|
| Aether Ring | 18 | loses health 26; explosion reduce mana cost by percentage 9 -> 10; mana a second 2.6 -> 2.9; gains max mana 34 | loses health 29; explosion reduce mana cost by percentage 10 -> 12; mana a second 2.9 -> 3.2; gains max mana 38 |
| Ancient Pickaxe | 11 | damage 108 -> 111; mining damage 385 -> 423; mining speed 9.1% -> 12.5% | damage 189 -> 195; mining damage 1106 -> 1217; mining speed 14.2% -> 19.5% |
| Arcane Monk Cloak | 17 | health 55 -> 69; max mana 54 -> 57; magic damage 13.3% -> 14%; crit damage 16% -> 17% | health 65 -> 81; dodge 6% -> 7%; max mana 64 -> 67; magic damage 15.5% -> 16.2%; crit damage 19% -> 20% |
| Arcane Monk Leggings | 17 | health 53 -> 66; dodge 5% -> 6%; mana a second 7 -> 7.4; magic damage 11.2% -> 11.8% | health 63 -> 78; mana a second 8.2 -> 8.7; magic damage 13% -> 13.7% |
| Assassin Cloak | 14 | health 49 -> 60; loses melee attack speed 9.2%; dodge 5% -> 6%; gains move speed 5.8% | health 70 -> 87; loses melee attack speed 12.1%; dodge 6% -> 8%; gains move speed 7.3% |
| Assassin Hood | 14 | health 36 -> 44; loses melee damage 8.1%; dodge 4% -> 5%; gains move speed 3.7% | health 51 -> 64; loses melee damage 11.2%; dodge 5% -> 6%; gains move speed 4.7% |
| Atlantean Worm Necklace | 17 | gains gain damage increase at max health 15% | gains gain damage increase at max health 17.7% |
| Atlantean Worm Ring | 17 | life on hit 4 -> 5; gains chance to deal triple damage 3 | life on hit 5 -> 7; gains chance to deal triple damage 4 |
| Atlantean Worm Sword | 17 | damage 300 -> 310; life on hit 4 -> 5; gains melee damage 15.8% | damage 350 -> 361; increased damage against bosses 21 -> 20; life on hit 5 -> 6; gains melee damage 18.4% |
| Azeos Beak Necklace | 11 | life on hit 3 -> 5; mining damage 41 -> 45; gains melee attack speed 3.3% | life on hit 5 -> 9; mining damage 118 -> 131; gains melee attack speed 5.1% |
| Blob Rosary Necklace | 5 | health 15 -> 20; gains damage taken -15% | health 62 -> 85; gains damage taken -15% |
| Bubble Pearl Necklace | 8 | barrier 10 -> 13; magic damage 5.9% -> 7.3% | barrier 26 -> 32; magic damage 13.4% -> 16.7% |
| Carapace Helm | 8 | health 17 -> 21; armour 10 -> 13 | health 44 -> 55; armour 25 -> 30 |
| Caveling Mother's Ring | 10 | gains cheat death 2 | gains cheat death 4 |
| Chime Necklace | 13 | ranged damage 15.7% -> 19.6%; gain range damage increase from standing still 12% -> 15% | ranged damage 23.2% -> 29%; gain range damage increase from standing still 17.5% -> 21.8% |
| Clot Ring | 6 | life on hit 3 -> 4 | life on hit 10 -> 14 |
| Conch Shell Necklace | 13 | health 25 -> 40; dodge 6% -> 7% | health 39 -> 63; dodge 8% -> 10% |
| Copper Pickaxe | 2 | damage 28 -> 29; mining damage 42 -> 40 | damage 196 -> 202; mining damage 1366 -> 1300 |
| Coral Ring | 13 | health 45 -> 41; gains health a second 1 | health 69 -> 64; gains health a second 1.7 |
| Crydra's Ring | 16 | crit damage 13% -> 28%; reduced impact of slowed by slime 10 -> 21; chance on hit to apply slippery movement 15 -> 16 | crit damage 15% -> 34%; reduced impact of slowed by slime 10 -> 23; chance on hit to apply slippery movement 17 -> 19 |
| Desert Guardian Tunic | 18 | health 56 -> 69; gains minion crit damage 18% | health 62 -> 77; gains minion crit damage 20% |
| Dreamer Headband | 12 | health 27 -> 33; armour 14 -> 10; ranged attack speed 5.9% -> 9.1% | health 46 -> 57; armour 24 -> 16; ranged attack speed 8.7% -> 13.5% |
| Dreamer Shalvar | 12 | health 37 -> 45; armour 19 -> 13; critical hit chance from shot 5 -> 7 | health 61 -> 77; armour 31 -> 22; critical hit chance from shot 8 -> 11 |
| Dreamer Vest | 12 | health 40 -> 49; armour 23 -> 16; ranged damage (all) 13.3% -> 18.6% | health 67 -> 84; armour 37 -> 26; ranged damage (all) 21.3% -> 29.8% |
| Eostre Necklace | 10 | extra harvest chance 10.3% -> 11.3%; move speed 4.9% -> 8% | extra harvest chance 20.1% -> 22.1%; move speed 7.6% -> 12.5% |
| Eruptive Necklace | 14 | increased explosives damage 14 -> 18 | increased explosives damage 19 -> 26; chance to spawn napalm from explosives 11 -> 12 |
| Explorer Backpack | 5 | move speed 4.3% -> 5% | move speed 9.2% -> 10.7% |
| Flame Necklace | 15 | apply burning 59 -> 71 | apply burning 75 -> 90 |
| Flame Ring | 14 | loses dodge 5%; apply burning 27 -> 30; gains crit chance 6% | loses dodge 7%; apply burning 37 -> 41; gains crit chance 8% |
| Galaxite Pickaxe | 14 | damage 126 -> 129; mining damage 576 -> 726 | damage 176 -> 181; mining damage 1093 -> 1376 |
| Galaxite Sledge Hammer | 14 | damage 87 -> 94; mining damage 437 -> 491 | damage 122 -> 131; mining damage 828 -> 930 |
| Gemstone Garment | 16 | health 52 -> 64; ranged attack speed 16.2% -> 15.1% | health 65 -> 81; ranged attack speed 19.2% -> 18% |
| Gilded Hookshot | 14 | loses melee damage (all) 7.4%; loses ranged damage (all) 6.3%; gains ranged damage 9.2%; gains melee damage 7.8% | loses melee damage (all) 10.4%; loses ranged damage (all) 8.8%; gains ranged damage 12.7%; gains melee damage 10.8% |
| Glass Bead Necklace | 17 | same | increased damage taken percentage 33.5% -> 30% |
| Glass Bead Ring | 16 | all damage 30% -> 50% | all damage 36.9% -> 61.6%; increased damage taken percentage 35.6% -> 30% |
| Godsent King Breast Armor | 16 | health 50 -> 62; loses all damage 9.6%; gains attack speed 9% | health 63 -> 79; loses all damage 11.8%; gains attack speed 11% |
| Godsent King Mask | 16 | health 38 -> 46; all damage 8.4% -> 9.3% | health 47 -> 59; all damage 10.4% -> 11.4% |
| Godsent King Pants Armor | 16 | health 46 -> 57; all damage 9% -> 9.9% | health 58 -> 73; all damage 11% -> 12.1% |
| Goldfish Ring | 8 | gains ranged attack speed 5.2% | gains ranged attack speed 9.9% |
| Grim Hood | 16 | health 42 -> 52; barrier 27 -> 32; magic damage 6.8% -> 8.1%; minion damage 6% -> 7.1% | health 53 -> 66; barrier 33 -> 40; magic damage 8.4% -> 10%; minion damage 7.3% -> 8.8% |
| Hazmat Helm | 16 | health 40 -> 49; loses melee damage 13.7%; gains all damage 9.7%; gains attack speed 4.9% | health 49 -> 62; loses melee damage 16.8%; gains all damage 11.9%; gains attack speed 6% |
| Hazmat Suit Jacket | 16 | health 56 -> 69; loses melee damage 17.6%; gains all damage 18.7%; gains increased max health percentage 7 | health 69 -> 87; loses melee damage 21.7%; gains all damage 23.1%; gains increased max health percentage 7 |
| Hazmat Suit Pants | 16 | health 44 -> 55; loses melee damage 18.9%; gains all damage 13.4%; gains move speed 2.9% | health 55 -> 69; loses melee damage 23.2%; gains all damage 16.5%; gains move speed 3.4% |
| Heart Berry Necklace | 5 | health a second 0.7 -> 0.8 | health a second 3.7 -> 4 |
| Hydra Bone Breastplate | 17 | health 59 -> 73; loses melee damage 12.2%; gains all damage 10.8% | health 69 -> 87; loses melee damage 14.1%; gains all damage 12.6% |
| Hydra Bone Sword | 16 | damage 276 -> 284; damage increase against stunned 44 -> 41; gains chance on melee hit to stun 4 | damage 341 -> 351; damage increase against stunned 53 -> 49; gains chance on melee hit to stun 4 |
| Iron Pickaxe | 6 | damage 64 -> 66; mining damage 180 -> 172 | damage 192 -> 198; mining damage 1386 -> 1319 |
| Iron Sledge Hammer | 6 | damage 40 -> 43; mining damage 110 -> 106 | damage 120 -> 129; mining damage 849 -> 816 |
| Ivy's Pants | 11 | crit damage 31% -> 23%; gains armour 9 | health 89 -> 93; crit damage 49% -> 37%; gains armour 16 |
| Ivy's Thorn Harness | 11 | health 53 -> 56; crit damage 31% -> 24%; gains armour 10 | health 97 -> 105; crit damage 50% -> 38%; gains armour 18 |
| Jailor's Ring | 18 | less mana reserved 20% -> 18%; gains minion crit damage 18% | less mana reserved 21% -> 20%; gains minion crit damage 20% |
| Knight's Necklace | 13 | melee attack speed 3.6% -> 6.5%; move speed 5.7% -> 5.3%; gains armor percentage increase 10.6% | melee attack speed 5% -> 9%; move speed 7.6% -> 7.1%; gains armor percentage increase 13.4% |
| Larva Ring | 7 | health 21 -> 25; gains mining speed 4.3% | health 59 -> 74; gains mining speed 9% |
| Lava Battle Axe | 15 | damage 372 -> 394; apply burning 52 -> 39; gains chance to consume burning 15 | damage 488 -> 518; apply burning 66 -> 49; gains chance to consume burning 20 |
| Lily Pad Hat | 10 | health 25 -> 31; barrier 29 -> 33 | health 51 -> 63; barrier 58 -> 66 |
| Lily Pad Shorts | 10 | health 29 -> 35; barrier 42 -> 48 | health 58 -> 72; barrier 83 -> 96 |
| Lily Pad Tunic | 10 | health 32 -> 39; barrier 42 -> 48 | health 65 -> 81; barrier 84 -> 97 |
| Melting Crystal Ring | 5 | dodge 5% -> 6% | dodge 15% -> 18% |
| Mold Ring | 11 | crit chance 10% -> 11% | crit chance 16% -> 17% |
| Moss Chestpiece | 7 | health 20 -> 23; armour 12 -> 10 | health 57 -> 71; armour 30 -> 27 |
| Moss Leggings | 7 | health 18 -> 22; armour 12 -> 10; loses gain health regen while below half health 0.3%; gains health a second 0.5 | health 52 -> 65; armour 30 -> 26; loses gain health regen while below half health 0.9%; gains health a second 1.7 |
| Moss Mask | 7 | health 15 -> 18; armour 9 -> 7; loses gain health regen while below half health 0.5%; gains increased health regen effectiveness 5 | health 43 -> 54; armour 23 -> 18; loses gain health regen while below half health 1.5%; gains increased health regen effectiveness 14 |
| Ninja Cowl | 17 | same | same |
| Ninja Garments | 17 | health 58 -> 57 | same |
| Ninja Leggings | 17 | health 49 -> 48 | health 57 -> 58 |
| Nomad Necklace | 14 | health 40 -> 49; crit damage 28% -> 30% | health 57 -> 71; crit damage 37% -> 41% |
| Nomad Ring | 14 | health 46 -> 57; all damage 17.7% -> 23.4% | health 66 -> 83; all damage 24.6% -> 32.5% |
| Oceanheart Necklace | 13 | loses health 42; gains health a second 1.2 | loses health 64; gains health a second 1.9 |
| Octarine Breastplate | 12 | health 37 -> 45; loses melee attack speed 7.5%; gains attack speed 7% | health 61 -> 76; loses melee attack speed 11%; gains attack speed 10.8% |
| Octarine Helm | 12 | health 29 -> 35; gains melee attack speed 7% | health 48 -> 61; gains melee attack speed 10.3% |
| Octarine Pants | 12 | health 32 -> 40; ranged attack speed 6.4% -> 7%; gains move speed 3.3% | health 54 -> 68; ranged attack speed 9.3% -> 10.3%; gains move speed 4.6% |
| Octarine Pickaxe | 12 | damage 110 -> 113; mining damage 417 -> 548 | damage 177 -> 183; mining damage 1034 -> 1357 |
| Octarine Sledge Hammer | 12 | damage 76 -> 82; mining damage 318 -> 360 | damage 123 -> 132; mining damage 787 -> 892 |
| Octarine Sword | 12 | damage 214 -> 221; melee attack speed 6.7% -> 9%; gains melee damage 9.6% | damage 346 -> 357; melee attack speed 9.8% -> 13.2%; gains melee damage 15.3% |
| Omoroth's Ring | 13 | life on hit 3 -> 4; gains gain melee damage increase from hitting same target 10% | life on hit 5 -> 7; gains gain melee damage increase from hitting same target 10% |
| Oracle Deck | 15 | health 48 -> 29; gains aura apply damage increase 8.8% | health 63 -> 40; gains aura apply damage increase 11.4% |
| Orb Necklace | 3 | loses minion attack speed 6.9%; less mana reserved 6% -> 7%; gains minion crit chance 3% | loses minion attack speed 45.9%; less mana reserved 20% -> 22%; gains minion crit chance 10% |
| Pandorium Chestplate and Bracers | 17 | health 51 -> 64; gains melee attack speed 6.3% | health 60 -> 76; gains melee attack speed 7.1% |
| Pandorium Helm | 17 | health 46 -> 57; gains melee attack speed 4.8% | health 54 -> 68; gains melee attack speed 5.5% |
| Phantom Spark | 15 | damage 220 -> 260 | damage 289 -> 341 |
| Plague Mask | 12 | health 26 -> 32; loses cheat death 4; gains chance to apply poisoned 12 | health 44 -> 55; loses cheat death 7; gains chance to apply poisoned 17 |
| Polished Copper Cross Necklace | 13 | crit chance 6% -> 10%; crit damage 18% -> 14% | crit chance 9% -> 14%; crit damage 26% -> 20% |
| Polished Coral Amulet | 13 | loses increased chance for higher rarity fish 12; gains barrier 28 | loses increased chance for higher rarity fish 16; gains barrier 43 |
| Polished Glow Tulip Ring | 13 | magic damage 7.8% -> 15.6% | magic damage 11.6% -> 23.1% |
| Polished Iron Chunk Necklace | 13 | loses health 38; gains armor percentage increase 15.2% | loses health 58; gains armor percentage increase 19.3% |
| Polished Swift Ring | 13 | move speed 7.1% -> 8.5%; melee attack speed 3.6% -> 5.9% | move speed 9.5% -> 11.4%; melee attack speed 5% -> 8.2% |
| Ra-Akar's Necklace | 15 | health 24 -> 30; thorns 15 -> 39 | health 32 -> 40; thorns 20 -> 53 |
| Remote Boom Clicker | 18 | gains increased explosives damage 24 | gains increased explosives damage 26 |
| Ring of Sand | 15 | gains melee attack speed 5.4%; gains move speed 5.6% | gains melee attack speed 6.7%; gains move speed 6.8% |
| Rusted Ring | 5 | armour 7 -> 4; gains dodge 3% | armour 28 -> 16; gains dodge 9% |
| Samhain Curse Ring | 8 | chance to apply poisoned 6 -> 7; all damage decrease -3.8% -> -4.5%; gains melee attack speed 4.4% | chance to apply poisoned 12 -> 14; all damage decrease -8.8% -> -10.2%; gains melee attack speed 8.4% |
| Samhain Offering Necklace | 8 | gains melee attack speed 5.1% | all damage decrease -10.3% -> -10.2%; gains melee attack speed 9.8% |
| Scarlet Breastplate | 10 | health 31 -> 37 | health 62 -> 77; crit chance 10% -> 11% |
| Scarlet Crossbow | 9 | damage 157 -> 186; gains crit chance 8% | damage 329 -> 391; gains crit chance 16% |
| Scarlet Helm | 10 | health 25 -> 31; crit chance 4% -> 5% | health 51 -> 64; crit chance 7% -> 8% |
| Scarlet Pants | 10 | health 27 -> 33 | health 54 -> 68; crit chance 8% -> 9% |
| Scarlet Pickaxe | 9 | damage 85 -> 87; mining damage 289 -> 332 | damage 177 -> 183; mining damage 1163 -> 1338 |
| Scarlet Sledge Hammer | 9 | damage 59 -> 63; mining damage 201 -> 212 | damage 124 -> 133; mining damage 808 -> 854 |
| Scarlet Sword | 9 | damage 163 -> 168; crit chance 8% -> 6%; gains crit damage 10% | damage 341 -> 352; crit chance 16% -> 12%; gains crit damage 18% |
| Scholar's Hood | 13 | health 32 -> 39; barrier 44 -> 57; minion attack speed 21.1% -> 23.2% | health 49 -> 61; barrier 67 -> 87; minion attack speed 32.4% -> 35.7% |
| Scholar's Staff | 13 | damage 319 -> 356; magic damage 25.7% -> 30.9% | damage 478 -> 534; magic damage 38.2% -> 45.9% |
| Sentry Helm | 14 | health 36 -> 44; gains all damage 10.5% | health 51 -> 64; gains all damage 14.7% |
| Septum Ring | 12 | armour 19 -> 10; gains move speed 6.5% | armour 31 -> 17; gains move speed 9.1% |
| Shadow Chestplate | 19 | health 67 -> 83; all damage 11.9% -> 13.7%; attack speed 9.5% -> 11% | health 70 -> 88; all damage 12.5% -> 14.3%; attack speed 10% -> 11.5% |
| Shadow Helmet | 19 | health 42 -> 52; crit damage 11% -> 13% | health 44 -> 55; crit chance 4% -> 5%; crit damage 12% -> 13% |
| Shadow Leggings | 19 | health 56 -> 70; move speed 4.8% -> 5.5%; dodge 6% -> 7% | health 59 -> 73; move speed 5% -> 5.7%; dodge 6% -> 7% |
| Skull Necklace | 9 | health -26 -> -31; minion damage 37.5% -> 30.9% | health -57 -> -72; minion damage 77.2% -> 63.7% |
| Skull Ring | 9 | health -29 -> -35; attack speed 8.8% -> 10.9% | health -65 -> -81; attack speed 17.2% -> 21.3% |
| Slippery Slime Sword | 13 | damage 230 -> 237; crit chance 6% -> 7% | damage 345 -> 356; crit chance 8% -> 10% |
| Solarite Crossbow | 16 | damage 232 -> 314; crit chance 7% -> 8%; ranged damage 18% -> 19.7% | damage 286 -> 388; crit chance 8% -> 9%; ranged damage 22.1% -> 24.3% |
| Solarite Pickaxe | 16 | damage 143 -> 147; mining damage 735 -> 933 | damage 176 -> 182; mining damage 1099 -> 1395 |
| Solarite Tassets | 16 | health 51 -> 63; life on hit 5 -> 6 | health 64 -> 80; life on hit 7 -> 8 |
| Sorcerer Hood | 13 | health 46 -> 51; barrier 60 -> 54; max mana 44 -> 39; magic damage 15.5% -> 14% | health 71 -> 80; barrier 93 -> 84; max mana 67 -> 60; magic damage 23.1% -> 20.8% |
| Soul Lantern | 12 | minion attack speed 32.1% -> 19.8%; gains minion damage 8.6% | minion attack speed 53.5% -> 32.9%; gains minion damage 13.7% |
| Soul Medallion | 17 | minion crit chance 9% -> 11% | minion crit chance 10% -> 12% |
| Soul Seeker | 16 | damage 153 -> 158; mining damage 769 -> 846; mining speed 9.7% -> 13.4%; blue glow 3 -> 4 | damage 189 -> 195; mining damage 1150 -> 1265; mining speed 11.6% -> 16%; blue glow 3 -> 4 |
| Tassel Earrings | 14 | health 30 -> 43; loses ranged damage 7.6%; gains attack speed 4.8% | health 43 -> 62; loses ranged damage 10.5%; gains attack speed 6.6% |
| Tassel Skirt | 14 | health 42 -> 60; loses ranged attack speed 7.1%; gains attack speed 6.1% | health 60 -> 87; loses ranged attack speed 9.3%; gains attack speed 8.4% |
| Tassel Top | 14 | health 50 -> 71; loses ranged attack speed 7.9%; gains attack speed 6.9% | health 72 -> 103; loses ranged attack speed 10.4%; gains attack speed 9.4% |
| Tower Shell Necklace | 17 | mining damage 188 -> 226 | mining damage 253 -> 303 |
| Trinity Heart | 17 | heal over time percentage 2% -> 1.5% | heal over time percentage 2.3% -> 1.7% |
| Void-Fused Chestpiece | 18 | health 60 -> 75; armour 29 -> 33; gains void glow 4 | health 67 -> 84; armour 32 -> 37; gains void glow 4 |
| Void-Fused Helmet | 18 | health 40 -> 49; armour 23 -> 26; melee damage 21.7% -> 16.6%; gains crit chance 5% | health 44 -> 55; armour 25 -> 29; melee damage 23.9% -> 18.3%; gains crit chance 6% |
| Void-Fused Leggings | 18 | health 58 -> 72; armour 27 -> 31; melee damage 19.7% -> 15.1%; gains crit damage 14% | health 64 -> 81; armour 30 -> 34; melee damage 21.8% -> 16.7%; gains crit damage 16% |
| Warped Necklace | 16 | magic damage 10% -> 11%; max mana 15 -> 20; barrier 23 -> 33 | magic damage 12.3% -> 13.6%; max mana 19 -> 25; barrier 29 -> 41 |
| Warped Ring | 16 | barrier 68 -> 54; gains move speed 4.6% | barrier 85 -> 68; gains move speed 5.4% |
| White Glass Ring | 11 | health 36 -> 44; dodge 10% -> 9% | health 65 -> 82; dodge 16% -> 14% |
| Wildwarden Mask | 10 | health 25 -> 30; apply pet attack speed increase 19.3% -> 17.2%; gains attack speed 2.3% | health 49 -> 62; apply pet attack speed increase 38.7% -> 34.4%; gains attack speed 4.2% |
| Wildwarden Necklace | 10 | armour 5 -> 6; crit chance 3% -> 5%; apply pet crit chance increase 4 -> 6 | armour 10 -> 13; crit chance 5% -> 8%; apply pet crit chance increase 6 -> 10 |
| Wildwarden Pants | 10 | health 31 -> 38; gains crit damage 6% | health 62 -> 78; gains crit damage 10% |
| Wildwarden Pauldrons | 10 | health 33 -> 39; apply pet damage increase 5.1% -> 5.6%; gains all damage 3.2% | health 65 -> 82; apply pet damage increase 10.2% -> 11.3%; gains all damage 6% |
| Zealot's Scimitar | 14 | damage 343 -> 364; gains magic damage 22.1%; gains move speed 4.3% | damage 481 -> 510; gains magic damage 30.7%; gains move speed 5.5% |

### Changed by the general rules only

**Only health changes (151 items).** Own level, then level 20.

Adventurer's Hat 7>8, 47>59; Ammonite Necklace 22>26, 54>68; Ancient Guardian Ring 18>22, 30>37; Apprentice Hat 8>9, 53>66; Apprentice Pants 10>11, 63>80; Apprentice Robe 9>10, 60>75; Arcane Monk Blindfold 57>70, 67>83; Atlantean Worm Helmet 39>48, 46>57; Bancho's Bandana 26>31, 47>58; Bancho's Pants 30>36, 54>68; Bancho's Robe 32>39, 58>73; Blast Helmet 16>19, 46>57; Blast Pants 22>26, 63>79; Blast Plackart 24>28, 68>85; Blue Bikini Bottom 25>31, 51>63; Blue Bikini Top 30>36, 60>75; Blue Board Shorts 25>30, 49>62; Bomb Ring 45>55, 60>75; Bomb Scarab Harness 46>57, 71>89; Bomb Scarab Legs 41>51, 64>80; Bomb Scarab Visor 34>41, 52>65; Bronze Breastplate 18>21, 72>90; Bronze Helm 12>14, 50>62; Bronze Pants 14>17, 58>72; Carapace Breastplate 27>33, 68>86; Caveling Chest 24>28, 67>84; Caveling Hood 15>18, 43>54; Caveling Pants 20>23, 56>70; Chieftain Headdress 13>15, 50>63; Chieftain Shorts 15>17, 58>73; Chieftain Tunic 15>18, 61>76; Copper Breastplate 10>11, 68>85; Copper Helm 8>9, 50>63; Copper Pants 9>10, 57>72; Core Commander Brigandine 56>70, 66>83; Core Commander Greaves 49>61, 58>73; Core Commander Helm 44>55, 52>65; Corrupt Warden Mask 38>46, 76>96; Corrupt Warden Shorts 42>51, 85>106; Corrupt Warden Tunic 45>54, 90>113; Cosmos Legwear 49>61, 62>77; Cosmos Torso 54>67, 68>85; Cosmos Visor Helm 40>49, 50>63; Desert Guardian Mask 43>53, 48>60; Desert Guardian Pants 55>68, 61>77; Diving Helm 30>37, 46>58; Farmer's Hat 20>24, 45>56; Festive Hat 8>9, 51>64; Frankenbrute Head 24>29, 61>76; Galaxite Helm 34>42, 49>62; Galaxite Pants 43>53, 62>78; Galaxite Torso 42>52, 61>76; Gemstone Harem Pants 44>55, 55>69; Ghorm's Stomach Backpack 30>36, 75>94; Gingerbread Hood 19>23, 48>60; Gingerbread Pants 22>26, 54>68; Gingerbread Top 26>31, 66>82; Gingerbreadman Head 21>25, 53>66; Green Bikini Bottom 25>31, 51>64; Green Bikini Top 30>36, 60>75; Green Board Shorts 25>30, 50>62; Grim Breastplate 54>67, 68>85; Grim Legwear 47>58, 58>73; Helical Ring 27>34, 31>38; Hunter Cloak 36>43, 72>90; Hunter Hood 23>28, 46>58; Hydra Bone Helm 38>47, 44>56; Hydra Bone Shield 23>29, 29>37; Hydra Bone Shins 56>70, 66>83; Inventor Apron 56>69, 65>82; Inventor Goggles 43>53, 50>63; Inventor Leggings 52>65, 62>77; Iron Breastplate 25>30, 72>90; Iron Helm 15>18, 44>55; Iron Pants 20>23, 56>70; Iron Shield 14>16, 39>48; Kelp Mantle 32>38, 64>80; King Slime Crown 23>28, 52>65; Lantern 9>10, 29>37; Larva Chest 27>33, 68>86; Larva Helm 20>24, 50>62; Magma Horn Armor 36>45, 46>57; Magma Shin Armor 47>58, 59>74; Magma Torso Armor 52>65, 65>82; Makeshift Goggles 18>21, 50>63; Mercenary Headband 13>15, 25>32; Mercenary Pants 16>20, 33>41; Mercenary Tank Top 34>41, 68>85; Miner Backpack same, 45>56; Miner's Labor Suit 46>57, 62>78; Miner's Protective Helm 40>49, 50>62; Miner's Worker Pants 49>60, 65>82; Moldweb Breastplate 32>39, 65>81; Moldweb Pants 32>39, 65>81; Noble Ring 37>45, 57>71; Omoroth's Chestplate 41>50, 63>79; Omoroth's Helm 34>41, 52>65; Omoroth's Leg Armor 37>45, 56>71; Pajama Cap 37>45, 52>66; Pajama Pants 41>50, 59>73; Pajama Shirt 50>62, 72>90; Pandorium Pants 48>60, 57>71; Petal Ring 31>37, 62>78; Pumpkin Head 24>29, 60>75; Pyrdra's Necklace 18>23, 23>29; Radical Rabbit Ears 23>28, 46>57; Radical Rabbit Headband 23>28, 47>59; Rain Coat 10>12, 69>87; Ranger Hood 8>9, 53>66; Ranger Pants 9>10, 59>73; Red Bikini Bottom 25>30, 50>62; Red Bikini Top 30>36, 60>76; Red Board Shorts 25>30, 49>62; Researcher's Coat 24>29, 70>87; Researcher's Pants 19>23, 55>69; Rubber Boots 9>10, 58>73; Scarlet Shell Backpack 15>19, 31>38; Scholar's Cloak 46>56, 70>88; Scorching Aegis 23>29, 29>37; Scuba Fins 12>13, 58>72; Sentry Shield 19>23, 29>36; Shaman Skull 23>28, 52>65; Shrooman Cap 7>8, 45>57; Slime Armor 37>45, 61>77; Small Backpack same, 58>72; Snowman Hat 7>8, 45>57; Soaring Headgear 17>20, 49>62; Soaring Pants 23>27, 65>81; Soaring Poncho 24>28, 69>86; Sorcerer Pants 39>47, 60>75; Sorcerer Robe 40>49, 61>77; Stone Chestplate 25>30, 72>90; Stone Pants 21>25, 61>76; Sulfossil Boots 54>67, 60>75; Sulfossil Cuirass 57>71, 63>79; Sulfossil Helmet 42>52, 46>58; Towel 30>36, 59>74; Trenchcoat 24>29, 69>86; Warrior Chestplate 10>12, 69>86; Warrior Greaves 9>10, 60>75; Warrior Helmet 8>9, 51>64; Welder Chestplate 58>73, 62>77; Welder Helmet 48>60, 51>63; Welder Leggings 60>75, 64>80; Witch Doctor Hat 7>8, 50>62; Witch Doctor Jeans 9>11, 63>79; Witch Doctor Vest 11>12, 72>90; Wood Chest 6>7, 60>75; Wood Helm same, 49>61; Wood Pants 5>6, 54>68; Wooden Ring 29>35, 58>72.

**Only weapon damage changes (81 items).** Own level, then level 20.

Anchor Axe 322>342, 483>512; Arcane Staff 67>68, 157>159; Battle Axe 191>202, 500>530; Blightbloom Scepter 73>78, 139>148; Blowpipe 131>139, 250>265; Bubble Gun 103>106, 166>171; Burnzooka 200>238, 247>294; Chaos Staff 448>500, 522>583; Copper Hoe 28>29, 194>200; Copper Shovel 22>23, 153>158; Copper Sledge Hammer 17>19, 121>130; Copper Sword 50>51, 349>360; Corrupted Meteor Staff 949>1139, 1049>1258; Credence of Ruin 30>32, 30>32; Crystal Shard Club 349>365, 431>451; Cupid Bow 12>14, 42>50; Fireball Staff 207>232, 484>541; Flame Turret 207>220, 242>256; Flintlock Musket 230>276, 805>966; Galaxite Chakram 120>123, 168>173; Galaxite Dagger 210>213, 293>298; Galaxite Shovel 111>114, 155>160; Galaxite Sword 248>256, 347>358; Galaxite Turret 164>173, 245>260; Garden Trowel 37>38, 195>201; Grubzooka 115>136, 241>286; Harpoon Gun 350>415, 565>671; Hollowcore Scepter 116>125, 135>145; Hunting Spear 101>105, 355>366; Iron Bow 111>119, 291>312; Iron Halberd 131>135, 343>353; Iron Hoe 63>65, 188>194; Iron Shovel 53>54, 159>163; Larva Spike Club 147>151, 342>353; Noxious Meteor Staff 608>730, 1064>1277; Octarine Axe 312>330, 503>533; Octarine Garden Trowel 119>123, 192>198; Octarine Shovel 90>93, 158>163; Pandoric Scepter 130>140, 152>163; Pandorium Axe 413>438, 482>511; Pipe Club 298>324, 695>757; Poisonous Sickle 221>228, 356>368; Prehistoric Crystal Spear 272>280, 356>368; Quill Rifle same, 94>95; Ritual Dagger 137>139, 287>292; Runestone Scepter 46>50, 120>130; Rusty Dagger 54>55, 285>290; Scarlet Dagger 134>136, 280>285; Scarlet Hoe 91>94, 191>197; Scarlet Shovel 76>78, 159>164; Scrapzooka 27>32, 63>74; Shellzooka 45>53, 63>75; Simple Staff 68>76, 479>535; Slingshot 58>61, 205>214; Sniper Rifle 474>569, 622>747; Snowball 49>51, 205>214; Splintered Wooden Sword 51>53, 357>368; Sticky Stick 103>115, 434>484; Stone Mortar 11>12, 29>31; Stone Turret 155>164, 250>266; Sun Caller 326>365, 490>547; Tentacle Whip 293>311, 513>544; Throwing Daggers 120>123, 168>173; Tin Axe 140>148, 489>518; Tin Dagger 82>83, 286>291; Tin Hoe 46>47, 193>199; Tin Pickaxe 44>46, 187>193; Tin Shovel 36>38, 153>158; Tin Sledge Hammer 29>31, 122>131; Tin Sword 98>101, 342>352; Veil Crux 156>168, 164>176; Void Club 370>382, 409>422; Void Gun 283>316, 330>369; Volcano Mortar 24>25, 29>31; Withered Scepter 30>34, 211>236; Wood Bow 33>35, 230>247; Wood Crossbow 47>52, 329>367; Wood Pickaxe 18>19, 192>198; Wood Shovel 15>16, 160>165; Wooden Hoe same, 195>201; Wooden Sword 33>34, 342>353.

**More than one stat, or another stat (84 items).**

| Item | Level | At its own level | At level 20 |
|---|---|---|---|
| Abyssal Scepter | 13 | damage 94 -> 101; apply explode cursed enemy 264 -> 291 | damage 141 -> 151; apply explode cursed enemy 407 -> 447 |
| Ancient Gem Necklace | 11 | melee attack speed 3.3% -> 6%; mining speed 3.3% -> 4.5% | melee attack speed 5.1% -> 9.3%; mining speed 5.1% -> 7.1% |
| Ancient Gem Ring | 13 | crit damage 17% -> 19%; mining damage 62 -> 68 | crit damage 24% -> 26%; mining damage 133 -> 146 |
| Azure Necklace | 3 | magic damage 4.1% -> 4.5%; ranged attack speed 1.7% -> 3.1% | magic damage 19.9% -> 21.9%; ranged attack speed 5.3% -> 9.7% |
| Black Necklace | 14 | mining damage 62 -> 68; mining speed 4% -> 5.5% | mining damage 118 -> 130; mining speed 5.3% -> 7.3% |
| Black Ring | 15 | mining damage 49 -> 54; mining speed 2.5% -> 3.4% | armour 10 -> 11; mining damage 82 -> 90; mining speed 3.1% -> 4.3% |
| Bomb Necklace | 9 | increased explosives radius percentage 13 -> 14; chance to not consume explosives 9 -> 10 | increased explosives radius percentage 23 -> 25; chance to not consume explosives 20 -> 22 |
| Bombshell Necklace | 17 | increased explosives damage 16 -> 17; barrier 35 -> 39 | increased explosives damage 18 -> 20; barrier 41 -> 45 |
| Bone Necklace | 13 | armour 10 -> 11 | armour 15 -> 17; crit chance 9% -> 10% |
| Bone Ring | 13 | armour 10 -> 11; crit chance 6% -> 7% | armour 16 -> 18; crit chance 9% -> 10% |
| Brimstone Ring | 16 | increased explosives damage 15 -> 16; increased explosives radius percentage 22 -> 25 | increased explosives damage 19 -> 20; increased explosives radius percentage 27 -> 29 |
| Brimstone Shard Ring | 12 | increased explosives damage 12 -> 13; barrier 25 -> 27 | increased explosives damage 20 -> 22; barrier 42 -> 46 |
| Broken Handle | 10 | damage 129 -> 133; health 31 -> 38 | damage 246 -> 254; health 62 -> 78 |
| Bubble Ring | 11 | magic damage 11.8% -> 13%; crit chance 5% -> 6% | magic damage 20.4% -> 22.4%; crit chance 8% -> 9% |
| Clarity Ring | 16 | ranged damage 18.2% -> 20%; crit damage 21% -> 23% | ranged damage 22.3% -> 24.6%; crit damage 25% -> 27% |
| Crescent Necklace | 10 | max mana 32 -> 38 | max mana 63 -> 76 |
| Crescent Ring | 5 | max mana 14 -> 17 | max mana 58 -> 69 |
| Crystal Meteor Chunk | 15 | armor percentage increase -22.9% -> 0%; aura apply damage increase 22.9% -> 25.2% | blue glow 3 -> 4; armor percentage increase -30.5% -> 0%; aura apply damage increase 30% -> 33% |
| Cupid Tunic | 5 | health 18 -> 21; ranged attack speed 4.3% -> 4.7% | health 72 -> 90; ranged attack speed 10.7% -> 11.8% |
| Double Ring | 14 | all damage 5.5% -> 6.6%; attack speed 3.4% -> 5.1% | all damage 7.6% -> 9.1%; attack speed 4.6% -> 6.9% |
| Dracularva Cape | 6 | health 21 -> 24 | health 69 -> 86; life on hit 10 -> 12 |
| Enigmatic Necklace | 14 | magic damage 13.3% -> 14.6%; crit chance 6% -> 7% | magic damage 18.4% -> 20.3%; crit chance 8% -> 9% |
| Fang Necklace | 5 | same | life on hit 9 -> 12 |
| Fusioned Chunk Necklace | 15 | health 21 -> 25; life on hit 7 -> 8 | health 28 -> 35; life on hit 9 -> 11 |
| Gold Crystal Necklace | 8 | magic damage 8% -> 8.8%; minion damage 8.3% -> 9.2% | magic damage 18.2% -> 20%; minion damage 19% -> 20.9% |
| Golden Spike Ring | 11 | thorns 11 -> 16 | thorns 20 -> 30 |
| Green Lure | 9 | increased chance to get fish 7 -> 8 | fish bites faster 12 -> 13; increased chance to get fish 13 -> 14 |
| Helio Necklace | 16 | melee damage 17.1% -> 18.8%; crit damage 20% -> 22% | melee damage 21% -> 23.1%; crit damage 24% -> 26% |
| Hivebone Breastplate | 9 | health 29 -> 35; thorns 10 -> 13 | health 65 -> 81; thorns 23 -> 30 |
| Hivebone Helm | 9 | health 20 -> 24; thorns 12 -> 15 | health 45 -> 57; thorns 26 -> 34 |
| Hivebone Pants | 9 | health 26 -> 31; thorns 10 -> 13 | health 57 -> 72; thorns 22 -> 30 |
| Hydra Tooth | 16 | chance to deal triple damage 4 -> 5; ranged damage 24.6% -> 27% | chance to deal triple damage 5 -> 6; ranged damage 30.2% -> 33.2% |
| Infested Ring | 10 | increased explosives damage 10 -> 11 | increased explosives damage 21 -> 23; dodge 8% -> 9% |
| Iron Sword | 7 | damage 132 -> 136; melee attack speed 4.7% -> 7.8% | damage 347 -> 358; melee attack speed 9.9% -> 16.3% |
| Ivy's Ring | 10 | ranged attack speed 5.4% -> 9% | ranged attack speed 9% -> 14.9% |
| Lava Spike Ring | 14 | melee damage 14.4% -> 15.8%; crit damage 18% -> 20% | melee damage 19.9% -> 21.9%; crit damage 24% -> 26% |
| Lucky Ring | 12 | chance for additional ore 7 -> 8 | chance for additional ore 11 -> 12; increased chance to get fish loot 10 -> 11 |
| Moldweb Helm | 10 | health 24 -> 29; melee attack speed 5.2% -> 5.7% | health 47 -> 59; melee attack speed 8.6% -> 9.5% |
| Moonbell Necklace | 10 | magic damage 9.9% -> 10.9%; crit damage 15% -> 16% | magic damage 18.6% -> 20.5%; crit damage 26% -> 28% |
| Moonbell Ring | 10 | magic damage 9.3% -> 10.2%; attack speed 2.4% -> 3.9% | magic damage 17.4% -> 19.1%; attack speed 4.3% -> 7.1% |
| Moonstone | 14 | max mana 22 -> 26 | max mana 31 -> 37 |
| Morpha's Bubble Backpack | 12 | move speed 4.7% -> 5.1%; mining percentage increase 12 -> 14 | move speed 6.5% -> 7.2%; mining percentage increase 20 -> 22 |
| Needle Necklace | 15 | ranged attack speed 4.4% -> 8%; crit chance 7% -> 8% | ranged attack speed 5.5% -> 9.9%; crit chance 9% -> 10% |
| Octarine Backpack | 12 | barrier 22 -> 24; blue glow 3 -> 4 | barrier 37 -> 41 |
| Octarine Bow | 12 | damage 174 -> 186; ranged attack speed 6.2% -> 10.3% | damage 280 -> 301; ranged attack speed 9.1% -> 15.1% |
| Octarine Necklace | 12 | attack speed 5.6% -> 8.4% | attack speed 8.7% -> 13% |
| Octarine Ring | 12 | attack speed 6% -> 9% | attack speed 9.4% -> 14% |
| Octarine Shield | 12 | health 18 -> 22; attack speed 3.1% -> 4.7% | health 31 -> 39; attack speed 4.9% -> 7.3% |
| Omoroth's Necklace | 13 | all damage 7.1% -> 8.5% | all damage 10.5% -> 12.6% |
| Ostara Ring | 10 | dodge 5% -> 6% | health a second 1.9 -> 2.1 |
| Peasant Hat | 1 | same | armour 25 -> 27; dodge 7% -> 8% |
| Polished Gold Crystal Ring | 13 | ranged attack speed 3.9% -> 6.5% | ranged attack speed 5.4% -> 9% |
| Polished Golden Spike Ring | 13 | thorns 18 -> 23 | thorns 27 -> 37 |
| Polished Octarine Necklace | 13 | attack speed 7.5% -> 11.3% | attack speed 11% -> 16.4% |
| Polished Octarine Ring | 13 | attack speed 6.3% -> 9.4%; mining speed 7% -> 8.8% | attack speed 9.1% -> 13.6%; mining speed 9.8% -> 12.2% |
| Power Ring | 15 | mana a second 2.3 -> 2.6; mana barrier 7 -> 8 | mana a second 3.1 -> 3.4; mana barrier 9 -> 10 |
| Ranger Tunic | 3 | health 10 -> 11; ranged attack speed 3.6% -> 4% | health 67 -> 84; ranged attack speed 11.3% -> 12.4% |
| Red Lure | 9 | chance to get double fish 8 -> 9 | fish bites faster 13 -> 15; chance to get double fish 15 -> 16 |
| Ricochet Shuriken | 16 | damage 94 -> 97; ranged attack speed 4.5% -> 8.1%; crit damage 22% -> 24% | damage 116 -> 120; ranged attack speed 5.3% -> 9.6%; crit damage 26% -> 29% |
| Rune Song | 13 | damage 259 -> 267; life on hit 10 -> 12 | damage 388 -> 400; life on hit 17 -> 21 |
| Scaled Ring | 11 | ranged attack speed 3.2% -> 5.9%; crit chance 5% -> 6% | ranged attack speed 5.1% -> 9.2%; crit chance 8% -> 9% |
| Scarab Harness | 15 | health 52 -> 64; thorns 31 -> 41 | health 69 -> 87; thorns 42 -> 56 |
| Scarab Legs | 15 | health 42 -> 52; thorns 30 -> 39 | health 56 -> 71; thorns 39 -> 53 |
| Scarab Visor | 15 | health 34 -> 42; thorns 25 -> 33 | health 45 -> 57; thorns 33 -> 45 |
| Scholar Backpack | 16 | max mana 25 -> 32; magic damage 15.4% -> 16.9% | max mana 31 -> 40; magic damage 18.9% -> 20.8% |
| Scrap Minigun | 18 | ranged damage 20.7% -> 22.8%; crit chance 8% -> 9% | ranged damage 22.8% -> 25.1%; crit chance 8% -> 9% |
| Scratched Stone | 8 | minion damage 8.1% -> 9% | minion damage 18.6% -> 20.4% |
| Singed Necklace | 5 | armor percentage increase 12.5% -> 11.7% | increased explosives damage 18 -> 20; armor percentage increase 48.7% -> 21.2% |
| Singed Ring | 5 | armor percentage increase 12% -> 11.1% | increased explosives damage 19 -> 20; armor percentage increase 46.5% -> 20.2% |
| Skirmisher Cap | 6 | health 15 -> 17; ranged attack speed 4.4% -> 4.8% | health 49 -> 62; ranged attack speed 10% -> 10.9% |
| Skirmisher Harness | 6 | health 20 -> 24; ranged attack speed 4.7% -> 5.2% | health 68 -> 85; ranged attack speed 10.7% -> 11.8% |
| Sky Ring | 11 | crit chance 5% -> 6%; melee damage 13.5% -> 14.9% | crit chance 8% -> 9%; melee damage 23.3% -> 25.6% |
| Slime Helm | 12 | health 29 -> 36; melee attack speed 5.5% -> 6% | health 49 -> 61; melee attack speed 8% -> 8.8% |
| Slime Sword | 6 | damage 99 -> 102 | damage 298 -> 307; apply movement speed reduction -92.4% -> -75% |
| Solarite Barbute | 16 | health 36 -> 44; life on hit 4 -> 5 | health 45 -> 56; life on hit 5 -> 7 |
| Solarite Cuirass | 16 | health 52 -> 64; life on hit 6 -> 7 | health 65 -> 81; life on hit 7 -> 9 |
| Solarite Sword | 16 | damage 280 -> 288; melee attack speed 4.5% -> 8.1% | damage 346 -> 356; crit chance 8% -> 9%; melee attack speed 5.3% -> 9.6% |
| Spooky Blanket Cape | 7 | move speed 4.1% -> 4.5% | dodge 8% -> 9%; move speed 7.7% -> 8.5% |
| Spooky Blanket Hood | 7 | dodge 4% -> 5%; move speed 3.8% -> 4.2% | dodge 9% -> 10%; move speed 7.1% -> 7.8% |
| Thorn Necklace | 9 | melee attack speed 2.9% -> 5.2%; thorns 9 -> 12 | melee attack speed 5.1% -> 9.3%; thorns 19 -> 28 |
| Toothed Ring | 5 | melee attack speed 1.9% -> 3.5% | melee attack speed 4.8% -> 8.8%; crit chance 8% -> 9% |
| Torc Necklace | 12 | all damage 16.3% -> 19.6% | all damage 26.1% -> 31.3% |
| Wildwarden Ring | 10 | all damage 8.4% -> 11.1%; apply pet damage increase 5.3% -> 5.9% | all damage 15.8% -> 20.8%; apply pet damage increase 10.7% -> 11.8% |
| Wooden Thorn Ring | 10 | thorns 22 -> 28 | thorns 43 -> 58 |

## 3. Set bonuses

Set bonuses do not grow with upgrades, in either version. Ten sets change:

| Set | Vanilla | MiniBalance |
|---|---|---|
| **Ancient Gem pair** | 2 pieces: 13% of mining damage as melee | 11% |
| Miner | 5 pieces: 8% of mining damage as melee | 10% |
| Galaxite | 3 pieces: 12.7% damage at full health | 8% chance of triple damage |
| Magma Horn (lava) | 3 pieces: burning immunity | Immunity at 2 pieces; 3 pieces add 24% burning damage |
| Flame Necklace and Ring | 2 pieces: 27% critical damage against burning | 41% |
| Warrior | 3 pieces: 3.6% melee attack speed | 5.9% |
| Rabbit and Ostara | 3 pieces: 7% attack speed | 10.5% |
| Diver | 3 pieces: 24% of fishing as ranged damage | Same, at 2 pieces |
| Cosmos | 2 pieces: burning immunity | 3 pieces: 31% mining damage instead |
| Azure pair | 2 pieces: 15 max mana | 18 |

One old set also goes: the **Pot Lid and Pot Tub** entry (40% stronger food buffs) becomes a **Bone Necklace and Bone Ring** pair giving 20 armour. The separate Cooking Pot Lid and Tub set (84%) stays.

**Build sets that do not change:** Witch Doctor (31.5% minion attack speed), **Chieftain (+2 minions)**, Corrupt Warden (15% minion critical chance), Scholar (23.7% minion damage), **Grim (48% of magic damage to minions)**, Desert Guardian (25% minion damage), Apprentice (6% of barrier as magic damage), Soaring, **Sorcerer (up to 26% magic damage)**, Arcane Monk (30% mana regeneration while casting), Warped pair (1% of barrier as mana), Iron, Scarlet, Octarine, Solarite, Core Commander, Pandorium and Void-Fused.

## 4. Food

- **Cooked food:** 34 of 79 ingredients change. Every ingredient a build uses is covered in section 5.
- **Eaten raw,** an ingredient now also gives its cooked effects at a quarter of their strength for half as long. Raw healing falls to make room. Cook everything.
- A dish still keeps only the higher of two matching effects.

| Ingredient | Level | Cooked effect that changes | All cooked effects with the mod |
|---|---|---|---|
| Azure Feather Fish | 8 | health a second 8.1 -> 4.1; gains minion attack speed 36% | health a second 4.1; minion attack speed 36% |
| Beryll Angle Fish | 15 | loses health 136; gains ranged damage 40.7%; gains fishing 86 | ranged damage 40.7%; fishing 86 |
| Black Steel Urchin | 11 | health a second 3.6 -> 5.3; loses armour 22; thorns 15 -> 33 | health a second 5.3; thorns 33 |
| Bomb Pepper | 5 | move speed 21% -> 23.5% | move speed 23.5% |
| Bottom Tracer | 10 | loses mana a second 2.8; gains barrier 66 | health a second 5.8; barrier 66 |
| Bright Lava Eater | 14 | loses increased health regen effectiveness 21; gains chance on hit to knockback 24 | health a second 7.1; chance on hit to knockback 24 |
| Carrock | 7 | armour 23 -> 22 | armour 22 |
| Cosmic Form | 17 | apply pet damage increase 30.9% -> 33.6% | apply pet damage increase 33.6% |
| Glistening Deepstalker | 16 | move speed 27.2% -> 30% | dodge 13%; move speed 30% |
| Glowing Mushroom | 16 | increased explosives damage 34 -> 32 | void glow 4; increased explosives damage 32 |
| Golden Bomb Pepper | 6 | move speed 26.9% -> 26.1%; loses melee attack speed 8.9%; gains increased explosives damage 14 | increased explosives damage 14; move speed 26.1% |
| Golden Carrock | 8 | armour 26 -> 25; loses chance on hit to knockback 18; gains crit chance 6% | crit chance 6%; armour 25 |
| Golden Grumpkin | 8 | mining speed 7.2% -> 8.2% | health a second 6.2; mining damage 71; mining speed 8.2% |
| Golden Heart Berry | 6 | loses melee damage 17.1%; gains dodge 6% | health 50; health a second 4.4; dodge 6% |
| Golden Lunacorn | 16 | blue glow 4 -> 7 | blue glow 7; minion damage 39.5%; minion attack speed 55.2% |
| Greenhorn Pico | 17 | loses minion attack speed 36.8%; minion crit chance 12% -> 14%; gains minion damage 52.4% | health a second 6.6; minion damage 52.4%; minion crit chance 14% |
| Jasper Angle Fish | 16 | loses health 96; gains barrier 119 | armour 45; barrier 119 |
| Litho Trilobite | 16 | loses max mana 69; loses barrier 79; gains life on hit 8; gains melee damage 41.5% | health a second 5.5; life on hit 8; melee damage 41.5% |
| Lunacorn | 15 | blue glow 4 -> 5 | blue glow 5; minion damage 30% |
| Marbled Meat | 4 | all damage 13.3% -> 17.3% | health a second 2.6; all damage 17.3% |
| Mold Shark | 9 | melee damage 38.6% -> 34.7% | health a second 4.8; melee damage 34.7% |
| Orex Truffle | 7 | loses mining speed 12%; mining percentage increase 7 -> 14 | mining percentage increase 14 |
| Pink Coralotl | 12 | loses barrier 65; gains mana a second 3.2 | health a second 4.7; max mana 50; mana a second 3.2 |
| Pinkhorn Pico | 17 | health a second 9.5 -> 6.3; loses minion damage 52.1%; gains crit damage 44%; gains thorns 65 | health a second 6.3; crit damage 44%; thorns 65 |
| Puffungi | 10 | reduced damage from bosses 6 -> 7 | health a second 5.5; reduced damage from bosses 7 |
| Riftian Lampfish | 18 | max mana 58 -> 69; loses magic damage 27.6%; loses blue glow 5; gains mana a second 3.8; gains orange glow 5 | health a second 7.2; max mana 69; mana a second 3.8; orange glow 5 |
| Sandy Spikeback | 12 | health 78 -> 79 | mining damage 206; health 79 |
| Shiny Larva Meat | 6 | crit chance 13% -> 12% | crit chance 12%; life on hit 4 |
| Solid Spikeback | 12 | armour 38 -> 39; thorns 50 -> 51 | thorns 51; armour 39 |
| Splendid Deepstalker | 17 | loses dodge 10%; loses move speed 21.2%; attack speed 11.3% -> 11.2%; gains mining speed 17.4% | mining speed 17.4%; attack speed 11.2% |
| Starlight Nautilus | 17 | loses crit chance 7%; gains dodge 10% | health a second 17.7; dodge 10%; attack speed 8.5%; starlight nautilus buff 100 |
| Terra Trilobite | 16 | health 103 -> 134 | health 134; mining damage 344 |
| Tornis Kingfish | 15 | all damage 50.4% -> 40.3% | health a second 7.8; all damage 40.3% |
| Verdant Dragonfish | 15 | crit damage 41% -> 37% | crit damage 37%; immune to burning 14 |

Cooked effects unchanged (45): Amber Larva, Astral Jelly, Atlantean Worm Heart, Bloat Oat, Blue Cave Guppy, Brown Dune Tail, Crown Squid, Dagger Fin, Dark Lava Eater, Devil Worm, Dodo Egg, Elder Dragonfish, Emerald Feather Fish, Gem Crab, Giant Mushroom, Glow Tulip, Golden Bloat Oat, Golden Dart, Golden Glow Tulip, Golden Pewpaya, Golden Pinegrapple, Golden Puffungi, Golden Sunrice, Gray Dune Tail, Green Blister Head, Grumpkin, Heart Berry, Larva Meat, Meadow Milk, Moorshroom, Mushroom, Oblidra's Heart, Orange Cave Guppy, Pewpaya, Pinegrapple, Pink Palace Fish, Rock Jaw, Rot Fish, Silver Dart, Spirit Veil, Sunrice, Teal Palace Fish, Vampire Eel, White Coralotl, Yellow Blister Head.

## 5. Verdict for every build item

Compared with the same item in vanilla. "Unchanged" on a tome covers its minions too.

#### Summoner items

| Item | Level | At its own level | At level 20 | Verdict |
|---|---|---|---|---|
| Tome of the Dark | 2 | same | same | Unchanged |
| Tome of Breach | 5 | same | same | Unchanged |
| Tome of Ashes | 7 | same | same | Unchanged |
| Tome of Sprouts | 10 | same | same | Unchanged |
| Tome of the Dead | 10 | same | same | Unchanged |
| Tome of the Deep | 12 | same | same | Unchanged |
| Tome of Decay | 17 | same | same | Unchanged |
| Withered Scepter | 2 | damage 30 -> 34 | damage 211 -> 236 | **Better** |
| Runestone Scepter | 7 | damage 46 -> 50 | damage 120 -> 130 | **Better** |
| Blightbloom Scepter | 10 | damage 73 -> 78 | damage 139 -> 148 | **Better** |
| Abyssal Scepter | 13 | damage 94 -> 101; apply explode cursed enemy 264 -> 291 | damage 141 -> 151; apply explode cursed enemy 407 -> 447 | **Better** |
| Hollowcore Scepter | 17 | damage 116 -> 125 | damage 135 -> 145 | **Better** |
| Pandoric Scepter | 17 | damage 130 -> 140 | damage 152 -> 163 | **Better** |
| Veil Crux | 19 | damage 156 -> 168 | damage 164 -> 176 | **Better** |
| Witch Doctor Hat | 3 | health 7 -> 8 | health 50 -> 62 | **Better**: health only |
| Witch Doctor Vest | 3 | health 11 -> 12 | health 72 -> 90 | **Better**: health only |
| Witch Doctor Jeans | 3 | health 9 -> 11 | health 63 -> 79 | **Better**: health only |
| Chieftain Headdress | 5 | health 13 -> 15 | health 50 -> 63 | **Better**: health only |
| Chieftain Tunic | 5 | health 15 -> 18 | health 61 -> 76 | **Better**: health only |
| Chieftain Shorts | 5 | health 15 -> 17 | health 58 -> 73 | **Better**: health only |
| Corrupt Warden Mask | 10 | health 38 -> 46 | health 76 -> 96 | **Better**: health only |
| Corrupt Warden Tunic | 10 | health 45 -> 54 | health 90 -> 113 | **Better**: health only |
| Scholar's Hood | 13 | health 32 -> 39; barrier 44 -> 57; minion attack speed 21.1% -> 23.2% | health 49 -> 61; barrier 67 -> 87; minion attack speed 32.4% -> 35.7% | **Better** |
| Scholar's Cloak | 13 | health 46 -> 56 | health 70 -> 88 | **Better**: health only |
| Grim Hood | 16 | health 42 -> 52; barrier 27 -> 32; magic damage 6.8% -> 8.1%; minion damage 6% -> 7.1% | health 53 -> 66; barrier 33 -> 40; magic damage 8.4% -> 10%; minion damage 7.3% -> 8.8% | **Better** |
| Desert Guardian Mask | 18 | health 43 -> 53 | health 48 -> 60 | **Better**: health only |
| Desert Guardian Tunic | 18 | health 56 -> 69; gains minion crit damage 18% | health 62 -> 77; gains minion crit damage 20% | **Better** |
| Desert Guardian Pants | 18 | health 55 -> 68 | health 61 -> 77 | **Better**: health only |
| Orb Necklace | 3 | loses minion attack speed 6.9%; less mana reserved 6% -> 7%; gains minion crit chance 3% | loses minion attack speed 45.9%; less mana reserved 20% -> 22%; gains minion crit chance 10% | **Worse** once upgraded |
| Gold Crystal Necklace | 8 | magic damage 8% -> 8.8%; minion damage 8.3% -> 9.2% | magic damage 18.2% -> 20%; minion damage 19% -> 20.9% | **Better** |
| Codex Necklace | 12 | same | same | Unchanged |
| Soul Medallion | 17 | minion crit chance 9% -> 11% | minion crit chance 10% -> 12% | **Better** |
| Hourglass Ring | 7 | same | same | Unchanged |
| Puppet Ring | 10 | same | same | Unchanged |
| Jailor's Ring | 18 | less mana reserved 20% -> 18%; gains minion crit damage 18% | less mana reserved 21% -> 20%; gains minion crit damage 20% | **Better** |
| Wooden Shield | 2 | same | same | Unchanged |
| Iron Shield | 7 | health 14 -> 16 | health 39 -> 48 | **Better**: health only |
| Scratched Stone | 8 | minion damage 8.1% -> 9% | minion damage 18.6% -> 20.4% | **Better** |
| Minion Detonator | 18 | same | same | Unchanged |
| Nocturnal Egg | 3 | Earie at level 7: minion damage 7.2% -> 7.9% | pets do not use item levels | **Better**, slightly |
| Oozy Egg | 3 | same | same | Unchanged |
| Lunacorn | 15 | cooked: blue glow 4 -> 5 | - | Unchanged (glow only) |
| Golden Lunacorn | 16 | cooked: blue glow 4 -> 7 | - | Unchanged (glow only) |
| Greenhorn Pico | 17 | cooked: loses minion attack speed 36.8%; minion crit chance 12% -> 14%; gains minion damage 52.4% | - | **Better** |
| Pinkhorn Pico | 17 | cooked: health a second 9.5 -> 6.3; loses minion damage 52.1%; gains crit damage 44%; gains thorns 65 | - | **Worse**: no minion stat left |
| Pact of Power Potion | 5 | same | same | Unchanged |

#### Drill items

| Item | Level | At its own level | At level 20 | Verdict |
|---|---|---|---|---|
| Copper Sword | 2 | damage 50 -> 51 | damage 349 -> 360 | **Better** |
| Iron Sword | 7 | damage 132 -> 136; melee attack speed 4.7% -> 7.8% | damage 347 -> 358; melee attack speed 9.9% -> 16.3% | **Better** |
| Battle Axe | 7 | damage 191 -> 202 | damage 500 -> 530 | **Better** |
| Scarlet Sword | 9 | damage 163 -> 168; crit chance 8% -> 6%; gains crit damage 10% | damage 341 -> 352; crit chance 16% -> 12%; gains crit damage 18% | Mixed: crit chance swapped for crit damage |
| Rune Song | 13 | damage 259 -> 267; life on hit 10 -> 12 | damage 388 -> 400; life on hit 17 -> 21 | **Better** |
| Solarite Sword | 16 | damage 280 -> 288; melee attack speed 4.5% -> 8.1% | damage 346 -> 356; crit chance 8% -> 9%; melee attack speed 5.3% -> 9.6% | **Better** |
| Octarine Bow | 12 | damage 174 -> 186; ranged attack speed 6.2% -> 10.3% | damage 280 -> 301; ranged attack speed 9.1% -> 15.1% | **Better** |
| Hand Drill | 4 | same | same | Unchanged |
| Scarlet Hand Drill | 9 | same | same | Unchanged |
| Obliteration Ray | 17 | same | same | Unchanged |
| Stormbringer | 19 | same | same | Unchanged |
| Warrior Helmet | 3 | health 8 -> 9 | health 51 -> 64 | **Better**: health only |
| Iron Helm | 7 | health 15 -> 18 | health 44 -> 55 | **Better**: health only |
| Scarlet Breastplate | 10 | health 31 -> 37 | health 62 -> 77; crit chance 10% -> 11% | **Better** |
| Octarine Breastplate | 12 | health 37 -> 45; loses melee attack speed 7.5%; gains attack speed 7% | health 61 -> 76; loses melee attack speed 11%; gains attack speed 10.8% | **Better**: speed now counts for all attacks |
| Galaxite Torso | 14 | health 42 -> 52 | health 61 -> 76 | **Better**: health only |
| Solarite Cuirass | 16 | health 52 -> 64; life on hit 6 -> 7 | health 65 -> 81; life on hit 7 -> 9 | **Better** |
| Solarite Tassets | 16 | health 51 -> 63; life on hit 5 -> 6 | health 64 -> 80; life on hit 7 -> 8 | **Better** |
| Core Commander Brigandine | 17 | health 56 -> 70 | health 66 -> 83 | **Better**: health only |
| Core Commander Greaves | 17 | health 49 -> 61 | health 58 -> 73 | **Better**: health only |
| Atlantean Worm Helmet | 17 | health 39 -> 48 | health 46 -> 57 | **Better**: health only |
| Void-Fused Helmet | 18 | health 40 -> 49; armour 23 -> 26; melee damage 21.7% -> 16.6%; gains crit chance 5% | health 44 -> 55; armour 25 -> 29; melee damage 23.9% -> 18.3%; gains crit chance 6% | Mixed: less melee damage |
| Pandorium Helm | 17 | health 46 -> 57; gains melee attack speed 4.8% | health 54 -> 68; gains melee attack speed 5.5% | **Better** |
| Copper Cross Necklace | 2 | same | same | Unchanged |
| Ring of Stone | 3 | same | same | Unchanged |
| Fang Necklace | 5 | same | life on hit 9 -> 12 | **Better** |
| Clot Ring | 6 | life on hit 3 -> 4 | life on hit 10 -> 14 | **Better** |
| Ancient Gem Necklace | 11 | melee attack speed 3.3% -> 6%; mining speed 3.3% -> 4.5% | melee attack speed 5.1% -> 9.3%; mining speed 5.1% -> 7.1% | **Better** |
| Ancient Gem Ring | 13 | crit damage 17% -> 19%; mining damage 62 -> 68 | crit damage 24% -> 26%; mining damage 133 -> 146 | **Better** |
| Topaz Ring | 11 | same | same | Unchanged |
| Spine Ring | 13 | same | same | Unchanged |
| Fusioned Chunk Necklace | 15 | health 21 -> 25; life on hit 7 -> 8 | health 28 -> 35; life on hit 9 -> 11 | **Better** |
| Omoroth's Beak | 14 | same | same | Unchanged |
| Trinity Heart | 17 | heal over time percentage 2% -> 1.5% | heal over time percentage 2.3% -> 1.7% | **Worse** |
| Orb Lantern | 9 | same | same | Unchanged |
| Morpha's Bubble Backpack | 12 | move speed 4.7% -> 5.1%; mining percentage increase 12 -> 14 | move speed 6.5% -> 7.2%; mining percentage increase 20 -> 22 | **Better** |
| Lively Egg | 3 | Owlux at level 7: all damage 6.5% -> 7.8% | pets do not use item levels | **Better**, slightly |
| Pinegrapple | 11 | same | same | Unchanged |
| Golden Pinegrapple | 12 | same | same | Unchanged |
| Terra Trilobite | 16 | cooked: health 103 -> 134 | - | **Better** |
| Enrage Potion | 5 | same | same | Unchanged |

#### Magic items

| Item | Level | At its own level | At level 20 | Verdict |
|---|---|---|---|---|
| Simple Staff | 2 | damage 68 -> 76 | damage 479 -> 535 | **Better** |
| Arcane Staff | 8 | damage 67 -> 68 | damage 157 -> 159 | **Better** |
| Fireball Staff | 8 | damage 207 -> 232 | damage 484 -> 541 | **Better** |
| Sun Caller | 13 | damage 326 -> 365 | damage 490 -> 547 | **Better** |
| Scholar's Staff | 13 | damage 319 -> 356; magic damage 25.7% -> 30.9% | damage 478 -> 534; magic damage 38.2% -> 45.9% | **Better** |
| Chaos Staff | 17 | damage 448 -> 500 | damage 522 -> 583 | **Better** |
| Titan Breath | 18 | same | same | Unchanged |
| Coiled Branch | 0 | same | same | Unchanged |
| Magma Rod | 0 | same | same | Unchanged |
| Frozen Orb | 0 | same | same | Unchanged |
| Apprentice Hat | 3 | health 8 -> 9 | health 53 -> 66 | **Better**: health only |
| Apprentice Robe | 3 | health 9 -> 10 | health 60 -> 75 | **Better**: health only |
| Apprentice Pants | 3 | health 10 -> 11 | health 63 -> 80 | **Better**: health only |
| Soaring Headgear | 7 | health 17 -> 20 | health 49 -> 62 | **Better**: health only |
| Soaring Poncho | 7 | health 24 -> 28 | health 69 -> 86 | **Better**: health only |
| Soaring Pants | 7 | health 23 -> 27 | health 65 -> 81 | **Better**: health only |
| Sorcerer Hood | 13 | health 46 -> 51; barrier 60 -> 54; max mana 44 -> 39; magic damage 15.5% -> 14% | health 71 -> 80; barrier 93 -> 84; max mana 67 -> 60; magic damage 23.1% -> 20.8% | **Worse** by about 10%, more health |
| Sorcerer Robe | 13 | health 40 -> 49 | health 61 -> 77 | **Better**: health only |
| Sorcerer Pants | 13 | health 39 -> 47 | health 60 -> 75 | **Better**: health only |
| Arcane Monk Blindfold | 17 | health 57 -> 70 | health 67 -> 83 | **Better**: health only |
| Arcane Monk Cloak | 17 | health 55 -> 69; max mana 54 -> 57; magic damage 13.3% -> 14%; crit damage 16% -> 17% | health 65 -> 81; dodge 6% -> 7%; max mana 64 -> 67; magic damage 15.5% -> 16.2%; crit damage 19% -> 20% | **Better** |
| Arcane Monk Leggings | 17 | health 53 -> 66; dodge 5% -> 6%; mana a second 7 -> 7.4; magic damage 11.2% -> 11.8% | health 63 -> 78; mana a second 8.2 -> 8.7; magic damage 13% -> 13.7% | **Better** |
| Crescent Ring | 5 | max mana 14 -> 17 | max mana 58 -> 69 | **Better** |
| Glow Tulip Ring | 5 | same | same | Unchanged |
| Boundary Ring | 7 | same | same | Unchanged |
| Sacred Ring | 14 | same | same | Unchanged |
| Enigmatic Necklace | 14 | magic damage 13.3% -> 14.6%; crit chance 6% -> 7% | magic damage 18.4% -> 20.3%; crit chance 8% -> 9% | **Better** |
| Warped Necklace | 16 | magic damage 10% -> 11%; max mana 15 -> 20; barrier 23 -> 33 | magic damage 12.3% -> 13.6%; max mana 19 -> 25; barrier 29 -> 41 | **Better** |
| Warped Ring | 16 | barrier 68 -> 54; gains move speed 4.6% | barrier 85 -> 68; gains move speed 5.4% | **Worse** for barrier |
| Rift Lens | 8 | same | same | Unchanged |
| Blue Leather Tome | 9 | same | same | Unchanged |
| Moonstone | 14 | max mana 22 -> 26 | max mana 31 -> 37 | **Better** |
| Octarine Backpack | 12 | barrier 22 -> 24; blue glow 3 -> 4 | barrier 37 -> 41 | **Better** |
| Scholar Backpack | 16 | max mana 25 -> 32; magic damage 15.4% -> 16.9% | max mana 31 -> 40; magic damage 18.9% -> 20.8% | **Better** |
| Pearl Lantern | 12 | same | same | Unchanged |
| Arcane Egg | 3 | same | same | Unchanged |
| Glow Tulip | 5 | same | same | Unchanged |
| Sunrice | 15 | same | same | Unchanged |
| Golden Sunrice | 16 | same | same | Unchanged |
| Litho Trilobite | 16 | cooked: loses max mana 69; loses barrier 79; gains life on hit 8; gains melee damage 41.5% | - | **Worse** here: no mana or barrier left |
| Arcane Potion | 5 | same | same | Unchanged |


## 6. Picks to change in build-plans.md

Judged from the numbers above, not from play. **(Inf)** marks reasoning. Stages not listed keep their picks.

### Summoner

| Stage | Change | Why |
|---|---|---|
| Start | Keep the Orb Necklace, but do not upgrade it | It loses its minion attack speed: 6.9% at level 3, 45.9% at level 20 |
| Malugaz | Move to the Gold Crystal Necklace as soon as it can be crafted; still skip the Skull Necklace | Gold Crystal: minion damage 8.3% -> 9.2%. Skull: 37.5% -> 30.9%, and it now costs 31 health instead of 26 |
| Azeos on | Cook **Azure Feather Fish** with Glow Tulip (later Lunacorn) | It gains 36% minion attack speed. The Fishing Merchant sells it |
| After Ra-Akar | Wear the **Soul Lantern** if it drops (4.87% of his rolls) | The plan lists no lantern. It drops from 32.1% to 19.8% minion attack speed but gains 8.6% minion damage |
| Omoroth to the Core Commander | Scholar's Hood is a stronger bridge to the Grim Hood | Barrier 44 -> 57, minion attack speed 21.1% -> 23.2% |
| Passage | **Drop Pinkhorn Pico. Use Greenhorn Pico** | Pinkhorn loses its 52.1% minion damage. Greenhorn gains 52.4% |
| Passage | Desert Guardian Tunic is a better armour option | Adds 18% minion critical damage |
| Breaker's Reach, Final | Keep Golden Lunacorn + Greenhorn Pico | Now 52.4% minion damage, 55.2% attack speed and 14% critical chance. In vanilla the two attack speeds overlapped and damage was 39.5% |
| Final | Keep Grim Hood, Chieftain Tunic and Shorts, Soul Medallion, Puppet Ring, Jailor's Ring | All equal or better. Jailor's: mana saving 21% -> 20% at level 20, plus 20% minion critical damage |

Minion counts do not change.

### Stormbringer drill

| Stage | Change | Why |
|---|---|---|
| Azeos | Prefer the Scarlet Sword a little longer | Sword 163 -> 168 damage, drill unchanged. The sword trades 2 points of critical chance for 10% critical damage |
| Omoroth and Ra-Akar | Galaxite set is a better choice | 8% triple damage works at any health; the old 12.7% needed full health |
| Hydras on | Keep the Ancient Gem pair, not the Miner set | 11% from two pieces still beats 10% from five. The gems themselves improve |
| Core Commander | Use Omoroth's Beak; take Trinity Heart only for armour | Beak unchanged. Trinity Heart's healing falls from 2% to 1.5% |
| Passage | Keep Golden Pinegrapple + Terra Trilobite for damage. **Add Golden Pinegrapple + Litho Trilobite for safety** | Litho now gives 41.5% melee damage and 8 life on hit. Terra's 344 mining still gives more per hit (Inf) |
| Breaker's Reach | Drop the Void-Fused set as a damage option | Helmet melee damage 21.7% -> 16.6%, leggings 19.7% -> 15.1%. More armour and critical stats instead |
| Safer setting | Start with it; it improves most | At level 20: Clot Ring 10 -> 14, Fusioned Chunk 9 -> 11, Solarite Cuirass 7 -> 9, Tassets 7 -> 8, helm 5 -> 7 life on hit |

- **Golden Pinegrapple is unchanged:** 28.2% melee damage and 8.4% melee attack speed when cooked. The golden crops that lose a melee bonus are **Golden Heart Berry** and **Golden Bomb Pepper**. Any note that says otherwise about Golden Pinegrapple is wrong.
- **Net effect at level 20:** the plan's own rough sum goes from about 394 to 371 a hit, or 6% less, because of the smaller gem bonus (Inf). Stronger melee attack speed on the necklace may win some back. Whether attack speed affects a drill was not established.

### Magic barrier

| Stage | Change | Why |
|---|---|---|
| Malugaz, Azeos | Lean towards the Fireball Staff | It gains 12% (207 -> 232 damage). The Arcane Staff gains under 2% (67 -> 68) |
| Omoroth and Ra-Akar | **Keep the Sorcerer Hood** | The cut is about 10%, not sharp. At level 20 it still has 84 barrier, 60 mana and 20.8% magic damage. The Soaring Headgear has 73 barrier, no magic damage, and breaks the set |
| Omoroth and Ra-Akar | Scholar's Staff gains ground on Sun Caller | Magic damage 25.7% -> 30.9%, own damage 319 -> 356 |
| Hydras, Core Commander | Cook Sunrice with **Pink Coralotl** | 50 max mana, and it gains 3.2 mana a second |
| Hydras on | **Boundary Ring instead of the Warped Ring** if barrier matters more than mana | At level 20: Boundary 85, Warped 85 -> 68. Breaking the Warped pair loses 1% of barrier as mana. The Warped Necklace improves and stays either way |
| Passage on | **Replace Litho Trilobite with Riftian Lampfish**, or Jasper Angle Fish for safety | Litho loses its 69 max mana and 79 barrier. Lampfish: 69 max mana, 3.8 mana a second. Jasper: 119 barrier and 45 armour |
| Final | Chaos Staff is a closer rival to Titan Breath | Chaos 522 -> 583 damage, Titan Breath unchanged |
| Option | Polished Glow Tulip Ring | Magic damage doubles: 11.6% -> 23.1% at level 20. No source is in the decode; Core Codex III says jewelry crafting can produce polished versions |

- **Barrier from the Sorcerer set at level 20:** 275 -> 266. The hood also gives 7 less mana, so Mental defense turns less into barrier.
- Bottom Tracer gains 66 barrier, but Golden Sunrice already gives 91 and only the higher counts. Do not pair them.

## Viability

No build's outlook changes on paper. All three gain about 10% to 25% health from armour. Summoner is slightly better. The drill hits about 6% softer but heals more. Magic barrier trades a little barrier for health and stronger slow staffs. No source tests a solo Hard clear with or without the mod.

## Corrections for build-plans.md

- "With MiniBalance the Sorcerer Hood is cut sharply" should say about 10%, and the Soaring swap is not worth it.
- "Not listed" and the accessory and slow-weapon rules can be replaced by section 5.
