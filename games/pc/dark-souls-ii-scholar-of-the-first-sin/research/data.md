# Game data: Dark Souls II: Scholar of the First Sin

DATA = decoded from the owner's install (vanilla files; `data/sof/` ignored). WEB = the named site. INFERRED = reading of the data that nothing outside confirms. NG+k = Bonfire Intensity k+1, reached by a new playthrough or by Bonfire Ascetics. fextralife pages mostly cover both editions; wikidot is mostly the 2014 edition.

## Facts that shape the route

- **Pick-up reset rule (DATA, WEB agrees).** Of 1,300 item pick-ups, all 257 in metal chests are tied to no bonfire; all 100 in wooden chests and 913 of 918 on corpses are tied to one named bonfire. fextralife (Bonfire Ascetic) states the same rule, and adds that Estus Flask Shards do not come back. So a later version in a metal chest needs a new playthrough; one on a corpse or in a wooden chest needs an Ascetic at that bonfire.
- **Items whose first normal source needs intensity 2 or more** (`ngplus.mjs`):

| What | Source | Cheapest unlock |
|---|---|---|
| Old Witch, Old King, Old Dead One, Old Paledrake Soul | Lost Sinner, Old Iron King, Rotten, Freja at intensity 2+ | Ascetic: The Saltfort, Eygil's Idol, Hidden Chamber, Lower Brightstone Cove |
| Crystal Soul Spear, Blinding Bolt, Flame Weapon, Numbness | Straid, for Old Paledrake, Old King, Old Witch, Old Dead One Soul | as above |
| Moonlight Greatsword, Dragonslayer Greatbow, Chaos Blade, Crypt Blacksword | Ornifex, for the same four souls in the same order | as above; **each soul makes a spell or a weapon, so two of each are needed** |
| Chloranthy +2, Royal Soldier's +2, Steel Protection +2, Southern Ritual Band +2, Covetous Gold +2, Covetous Silver +2, Evil Eye +2 | Chariot, Velstadt, Looking Glass Knight, Najka, Gargoyles, Mytha, Throne pair at intensity 2+ | Ascetic at that boss's bonfire (`find.mjs boss`) |
| Ring of Blades+2 | one of two Pursuers placed only at intensity 2+ in Drangleic Castle, 100% | Ascetic: Central Castle Drangleic |
| Heide Greatlance 20%; Monastery set and scimitar 20%; Dingy set 100% | extra enemies in The Gutter, Aldia's Keep, Grave of Saints | intensity 2+ there |
| Moon Butterfly wings, cuffs, skirt; then hat | Maughlin, when The Far Fire is at 2+; then 3+ | Ascetics at The Far Fire |
| Moon Butterfly Shield | Majula wooden chest, version for intensity 3 | see Conflicts |
| Dragonrider set | Magerold, after the Drangleic Dragonriders, with Threshold Bridge at 2+ | Ascetic: Threshold Bridge |

- Wellager's Wrath of the Gods, Bountiful Sunlight and Great Chaos Fireball need the New Game Plus 2 flag, not a bonfire level. All three are also covenant rewards (Blue Sentinels ranks 2 and 3, Brotherhood of Blood rank 3).
- Flag 100100 (New Game Plus) lets Straid and Ornifex trade boss souls without that boss dead again (INFERRED from paired shop rows).
- **Spell achievements**: ItemParam 0x51 groups 31 sorceries, 28 miracles, 24 pyromancies, 23 hexes and 20 gestures. The spell groups contain every spell, **including the DLC ones** (Soul Flash, Focus Souls, Denial, Splintering Lightning Spear, Fire Snake, Dance of Fire, Outcry, Dark Greatsword, Recollection, Promised Walk of Peace, Dark Dance). Link to the achievements INFERRED; WEB (fextralife trophy guide) also counts DLC spells, and its Miracles page also totals 28.
- Covenant-only spells: Sunlight Spear (Heirs of the Sun rank 3), Hidden Weapon (Bell Keepers rank 2), Climax (Pilgrims of Dark rank 3). Award-only: Unleash Magic and Forbidden Sun (Navlaan), Soothing Sunlight (Majula event).
- 12 Estus Flask Shards (11 needed, WEB fextralife) and 5 Sublime Bone Dust; none depends on New Game Plus.
- Awestone: no placed enemy carries it. It has a generic 12.5% drop lot (6000000) that no decoded table points to; WEB (fextralife) says covenant members get it from enemies. INFERRED: that lot is the Company of Champions drop.

## Files

`<n>` = `source-notes/`. Everything in it is private and git-ignored.

| Path | Holds |
|---|---|
| `<n>/data/van/param/*.json` | tables as `{type, size, rows: [[id, hex, name]]}`, little-endian, no column names |
| `<n>/data/van/map/` | per-map tables, `.msb` (objects, positions), `.esd` (event and talk scripts) |
| `<n>/data/van/text.json` | English names |
| `<n>/data/van/items.json` | 1,273 items (1,233 named) with sources |
| `<n>/data/van/enemies.json` | 2,458 spawns: map, enemy, conditions, lots, nearest bonfire |
| `<n>/data/van/{bosses,enemy-stats,classes,weapons,spells,rings,levels,covenants,achievement-items}.json` | from `db.mjs` |

## Tools

Run from `<n>/tools/` with `node`. Each finishes in seconds.

| Command | Gives |
|---|---|
| `items.mjs`, then `db.mjs` | rebuilds the JSON above |
| `find.mjs item "<name>"` | every source: place, chance, price, unlock, reset bonfire |
| `find.mjs map m10_16` | everything obtainable in a map |
| `find.mjs lot <id>`, `enemy "<name or id>"`, `bonfire "<name>"`, `ng` | one lot; spawns; what an Ascetic there resets; all intensity 2+ versions |
| `find.mjs boss`, `weapon`, `spell`, `ring`, `class`, `stats` `"<name>"` | raw stat records |
| `ngplus.mjs` | only items with no earlier source (automatic and online lots left out) |
| `db/cols.mjs`, `db/hist.mjs`, `db/lots.mjs`, `db/gen.mjs`, `db/obj.mjs`, `db/off2.mjs` | raw columns, value counts, lots, spawns, objects, map offsets |

`lib.mjs` is shared; don't change its exports. The other scripts in the folder came from other helpers.

## Decoded tables and checks

| Table | Columns (hex offset) | Checked against |
|---|---|---|
| ItemLotParam2_Chr, _Other, _SvrEvent | 00 type (3 = all, 0 = one weighted roll), 01 rolls, 04 quantity x10, 0e reinforcement, 18 infusion, 2c item x10, 54 chance x10. **Lot id + k = version at intensity k+1**; the last existing version stays in use | fextralife New Game Plus: 11 versions, e.g. Rusted Coin x5, Smooth & Silky Stone x3, Radiant Lifegem x8, Large Titanite Shard x5, Iron Arrow x30 |
| mapobjectinstanceparam + MSB | 14 object model (120 wooden chest, 121 metal chest, 130 corpse), 24 item lot; MSB id+4 = bonfire that resets it | fextralife Things Betwixt pick-ups; Ascetic pick-ups in 12 areas; Ascetic reset rule |
| generatorparam, generatorregistparam, generatorlocation | spawns, own lot 88/8c, conditions 0c-18. Condition 22,N = placed only at intensity N+ | Majula mansion skeletons, one more per cycle; fextralife New Game Plus enemy lists |
| EnemyParam | 28 health, 140-158 health at intensity 2-8, 9c defence, a0 magic, a4 lightning, a8 fire, ac dark, b0 poison, b4 bleed (100 = immune), d0 souls, 134/138 lots | health: Smelter Demon, Skeleton Lords (wikidot), Looking Glass Knight, Last Giant (fextralife); resistance tiers of all bosses on wikidot; souls of 5 enemies |
| EnemyCommonParam | 270 slash, 274 thrust, 278 strike damage multiplier | wikidot: Skeleton Lords 1/0.6/1.5, Smelter Demon 0.93/0.93/1.1. **Only two checks** |
| BossBattleParam | 00 souls, 08/0c lot, 14 kill flag, 2c name, 3c reset bonfire | web souls for 7 bosses, reward list on wikidot's NG+ page |
| ChrRoundDropSoulParam | boss souls x1, 2, 2.5, 2.75, 3, 3.25, 3.5, 4 at intensity 1-8 | wikidot |
| ShopLineupParam | 00 item, 08 on flag, 0c off flag, 10 soul traded, 1c multiplier on ItemParam 30 (price), 20 stock (255 = unlimited) | fextralife Melentia: about 60 rows agree on price, stock and unlock |
| PlayerStatusParam | level and stats as shorts from 04; kit | all 8 classes on fextralife |
| PlayerLevelUpSoulsParam | 08 cost; use `levels.json` `from`/`to` | fextralife: 2-3 500, 10-11 767, 50-51 4,255, 100-101 13,545; 200-201 differs |
| WeaponParam, WeaponReinforceParam | 18-1e requirements, 20 weight, 28 durability; damage base and maximum | fextralife: Dagger, Club, Heide Knight Sword. **Three weapons only** |
| ReinforceCostParam | cost, material, count per level | fextralife Upgrades (material order) |
| CustomAttrCostParam | infusion: 1,000 souls with Palestone, 2,000 with the other nine stones | not compared with the web |
| SpellParam | 00 class, 08/0a INT/FTH, f0 slots, f1-fa casts by attunement | fextralife: 4 sorceries, 5 miracles, 5 hexes; one cast count differs |
| RingParam | 00 weight, 04 durability | fextralife: 9 ring weights; durability only for Third Dragon Ring (20) |
| VowParam | covenant ranks | fextralife: Rat King 10/20/35, Bell Keepers 10/30/100, Dragon Remnants 10/20/30, Champions 10/25/50 |

### Reinforcement

- Normal: Titanite Shard 1, 2, 3; Large 1, 2, 3; Chunk 1, 2, 3; Slab 1 (+10). Special weapons: 1, 2, 3, 4, 5 of one material (+5). Totals: 6, 6, 6, 1 or 15.
- Each weapon has two cost tables. `weapons.json` keeps both (`costTableF0`, `costTableE8`); which applies when is not settled, so quote materials, not souls.

### Covenant ranks (DATA)

| Covenant | Ranks | Rewards 1 / 2 / 3 |
|---|---|---|
| Heirs of the Sun | 10/20/30 (row INFERRED) | Sunlight Parma / Sun Sword / Sunlight Spear |
| Blue Sentinels | 50/150/500 | Spirit Tree Shield / Wrath of the Gods / Bountiful Sunlight |
| Brotherhood of Blood | 50/150/500 | Curved Twinblade / Crescent Sickle / Great Chaos Fireball |
| Way of the Blue | 1/5/10 (row INFERRED) | Bloodbite Ring / Hush / Blue Tearstone Ring |
| Rat King | 10/20/35 | Small Smooth & Silky Stone x10 / Smooth & Silky Stone x10 / Slumbering Dragoncrest Ring |
| Bell Keepers | 10/30/100 | Titanite Slab / Hidden Weapon / Bell Keeper set |
| Dragon Remnants | 10/20/30 | Dragon Head Stone / Dragon Torso Stone / Black Dragon Greatsword |
| Company of Champions | 10/25/50 | Great Magic Weapon / First Dragon Ring / Vanquisher's Seal |
| Pilgrims of Dark | 1/2/3 | Resonant Soul / Great Resonant Soul / Climax and Xanthous set |

### Bosses

`find.mjs boss "<name>"` gives health for each member at intensity 1-8, souls, damage taken and reset bonfire. `absorb` values are resistances: higher means less damage, 100 = immune. Health rises most at intensity 2 (about x1.2 for late bosses, x2.1 for early ones).

- Battles whose name id is not the enemy id were matched by map and health (INFERRED): Ruin Sentinels, both Dragonrider fights, Royal Rat Authority, the three Shulva explorers, the Brume Tower Smelter Demon. The second Drangleic Dragonrider listed (1,470 health) is matched by name only.
- The Belfry Gargoyles record counts 10 spawns. Aldia has no BossBattleParam row; his enemy record shows 6,800 health.
- Company of Champions: DamageAdjustParam holds 0.8 and 1.5. INFERRED link to fextralife's "deal 20% less, take 50% more".

### Nest trades (Things Betwixt)

Weights are relative. Small Smooth & Silky Stone totals 100; Smooth & Silky Stone and Petrified Something total less because low tiers drop out. If normalised (INFERRED), Petrified Something gives a Titanite Slab, Twinkling Titanite or Petrified Dragon Bone about 19% each, White Ring 17.5%, and Demon's Great Hammer, Channeler's Trident or Old Whip about 9% each. The item lists match fextralife (Dyna and Tillo). The fourth group is probably Prism Stone.

## Conflicts

| Topic | DATA | WEB |
|---|---|---|
| Moon Butterfly Shield | intensity 3 version of a wooden chest tied to The Far Fire, so Ascetics should do it | fextralife: not by Ascetic |
| Estus Flask Shard | one in m10_30, far below Heide's Tower; none in the Wharf map | fextralife: No-man's Wharf, by a petrified hollow. Possibly the same spot |
| Estus Flask Shards on corpses | carry a reset bonfire | fextralife: never return. Follow WEB |
| Level 200-201 | 52,736 | fextralife 53,157 |
| Sunlight Spear casts | 2-6 | fextralife 3-6 |
| Hand Axe at Melentia | 700 | fextralife 1,000 |
| Awestone | 12.5% | fextralife 5% base |
| Bonfire Ascetic from Dark Chasm phantoms | 20%, then 50% at intensity 2+ | fextralife: 1 per phantom |

## Not settled, and what was tried

- **Enemy attack scaling by intensity**: ChrRoundDamageParam has rows of percentages, but no link from an enemy to its row was found.
- **Weapon scaling letters**: WeaponReinforceParam 4c points to WeaponStatsAffectParam; its values were not turned into letters.
- **Enemy names**: 481 of 759 placed types have no name in the text files. They show by number, some with the armour they drop.
- Spawn conditions 2, 4, 11, 13, 20, 31; lot flag 22; ShopLineupParam 04; petrify and curse columns.
- Conditions 23 (first intensity only) and 25/26 (New Game Plus or first playthrough only) are INFERRED.
- Maps m10_30, m20_26, m40_03, m50_38 have no coordinate offset, so nearest bonfires there are missing or unreliable.
- 96 item entries sit in lots nothing points to. Treat `unplaced` as "not obtainable as far as known".
- 18 named item ids have no source. 11 are duplicates of an item that has one (Longsword, Rapier, Murakumo, Greataxe, Great Club, Caestus, Majestic Greatsword, Santier's Spear, Blacksteel Katana, both dragon stones). The rest: Black Dragon set, Darksign, Rubbish, Black Separation Crystal.
- Achievement conditions are not in the tables apart from the item groups.
- Whether item discovery changes the listed chances was not checked.
- fextralife's "Bosses Comparison Table" page returned 404.

## Sources read

`https://darksouls2.wiki.fextralife.com/`: New Game Plus, Bonfire Ascetic, Classes, Rings, Third Dragon Ring, Miracles, Hexes, Sorceries, Upgrades, Merchant Hag Melentia, Things Betwixt, Dyna and Tillo, Estus Flask Shard, Awestone. `http://darksouls2.wikidot.com/`: bosses, resistance, NG+ page. A Steam discussion search on chest resets agreed with the reset rule.
