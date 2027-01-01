# The Convergence 2.2.1 data (PC, Mod Engine 1, both DLCs)

Everything is DATA (this mod's files, read 2026-12-31) unless marked WEB or INFERRED. The unmodded `games/pc/dark-souls-iii/research/data.md` explains the base tools; this file says what changes. Map, door and boss-gate facts are in `gates.md`.

## What the mod replaces

- Folder `The Convergence` inside the game folder overrides the packed game. The title screen text says "ver 2.2.1".
- **Replaced**: all stats tables (`param/gameparam`, read as loose files, `loadLooseParams=1`), all item and menu text (13 languages), 19 event files, 16 dialogue files, 16 map layouts (m30_00, m30_01, m31, m32, m33, m34_01, m35, m37, m38, m39, m40, m41, m45, m50, m51_00, m51_01), plus models, armour, effects, menus and animations.
- **From the packed game**: map layouts and events of m34_00, m36, m46, m53, m54; layout of m47. m36_00 (a spare copy of an arena) has two boss fights in it, but its event file is the original and nothing warps there: treat all m36 rows as unused.
- `modengine.ini`: network blocked (`blockNetworkAccess=1`), so the mod runs offline only. **`useAlternateSaveFile=0`: the mod writes to the normal Dark Souls III save file.** An unmodded character and a Convergence character share one file; setup has to deal with this before the first launch.
- `HoodiePatcher.ini`: `DifficultyLevel=0`, so its difficulty module is off. It is chained from dinput8.dll and points to a `debug.dll` that isn't installed.

## Tools (source-notes/tools, run from the repo root)

New for this mod (all read-only, all take a second or two):

| Tool | Use |
|---|---|
| names.mjs | `<Table> ["<text or id>"]`: **the authors' own row names** for any stats table, e.g. `ItemLotParam "Eden"`, `NpcParam 511000`, `BonfireWarpParam`. The best way to identify enemies, lots and effects. `build` rewrites rownames.json |
| class.mjs | `["<name>"]`: starting classes with stats, gear, spells, covenant item, and gear they can't wield yet; also starting gifts |
| shops.mjs | no argument = all sellers; `"<seller>"` = full stock with price, traded item and unlock flag; `item "<name>"` = who sells it |
| avail.mjs | `item "<name>"` = every source (ground, drop, script, dialogue, shop, class); `new|none|ng|all [weapon|armour|ring|goods|spell]` |
| lot.mjs | `<id>`, `<from>-<to>` or `"<text>"`: contents, chances and authors' name of an item lot |
| bossbars.mjs | The real boss list: name on the health bar, health in NG and NG+, position, event |
| evdiff.mjs | no argument = which event scripts changed; `<map> <event>` = both versions; `calls <map> <event>` = who calls a common event |
| mapdiff.mjs | `<map> [kind]`: doors, ladders, bonfires and other objects against the original map (see gates.md) |
| mapparts.mjs | Rebuilds data/con/mapparts.json (all placed objects, start points, object actions and areas of both games). Input for the map tools |
| evread.mjs | `<map> <event> [van]`: an event script in words; `calls <map> [<common event>]` with arguments filled in; `warps` = every script warp. Instruction names are from memory (INFERRED) |
| keydoors.mjs | every door that needs a key, both games, with the alternative key; `rows` = changed door settings |
| deadcalls.mjs | `[map]`: objects a script names that are no longer placed |
| nearest.mjs | `<map> <x> <y> <z>`: nearest bonfires |
| talkfind.mjs | `<number> ...`: dialogue commands and files holding a number |

Faults in the shared tools (not edited):
- `find.mjs item` and items.json label **every shop row from 200000 up as "Patches"** and call covenant trades "transpose" or plain shop. Use shops.mjs or avail.mjs for anything sold.
- `find.mjs class` prints ten rows with the old class names. Use class.mjs.
- `bosses.mjs` guesses names from a text number and has fixed labels for the unmodded game: it calls the Beheaded Knight "Watchdog of Firelink", Archdruid Caimar "Faraam", Euclus "Storm King Allant". Its health and absorption numbers are fine. Names: bossbars.mjs.
- `find.mjs` flag notes such as "Champion Gundyr dead" keep unmodded names (flag 9320 is Lilianne here).
- `base.mjs` cuts row names to one letter: use names.mjs.
- "near undefined" in find.mjs = a treasure entry with no object to pick it up from. avail.mjs calls these UNATTACHED and doesn't count them.

## Do the unmodded columns still hold?

Every table has the same row size as in the unmodded game (delta.mjs reports none different), so no column can have shifted. Spot-checks:

| Table | Verdict | Check |
|---|---|---|
| ItemLotParam | holds | The boss-soul lots pair with the authors' row names; covenant lots read 90% nothing / 10% item as named |
| ShopLineupParam | holds, new uses | The traded item (material set at 08) is now used by covenants, crafting and teachers, not only Ludleth. Price = base price x factor at 20 |
| NpcParam, SpEffectParam | holds | Boss values are round numbers and match the authors' names (Vordt 1,500, Pontiff 11,250, Midir 24,376); 999 = immune |
| ClearCountCorrectParam | holds, new values | See New Game Plus below |
| EquipParamWeapon | holds | 28 of 30 classes can wield all their own gear when tested against these needs columns. Attack and weight plausible, not compared with the web |
| Magic | holds, new scale | FP at 0c is far higher (Soul Arrow 200, Crystal Soul Spear 500) because FP itself is far larger; needs plausible (15, 40) |
| CharaInitParam | holds, **other rows** | Classes are 3000-3029 and 3099, order changed |
| CalcCorrectGraph | holds, new values | See below |
| EquipParamAccessory group 47 | holds | 13 on 111 rings; covenant items and nearly all new rings 255 |
| EquipParamGoods group 32 | holds | 36 sorceries, 48 pyromancies, 52 miracles marked, 176 spells not marked |
| Bonfire names | fixed by the tool | From menu text "FDP - Text 2" |

Stat curves (rows 100, 101): health 500 at vigor 5, 1,000 at 20, 1,400 at 40, 2,000 at 99. FP 500 at attunement 1, 1,000 at 20, 1,400 at 40, 1,800 at 60, 2,000 at 99.

New Game Plus: from the bosses' own NG+ effect, early bosses get x3.1 to x3.4 health in the second playthrough, middle ones x1.45 to x2.9, late ones exactly x1.5; souls x2 for every boss. ClearCountCorrectParam health factors for the eight later cycles: 1.2, 1.5, 1.7, 1.9, 2.1, 2.3, 2.5, 2.7 (unmodded 1.0 to 1.4), damage 1.0, 1.3, 1.5 ... 2.5. Which row belongs to which cycle is INFERRED from the unmodded order (row 0 = first repeat).

## Starting classes (generated)

There are 30 classes in the menu text and 30 full rows; "Lost Soul" (3099) has a class name and description too, but all stats 0, level 1, no armour, Soul Fists only. Every class also starts with 3 Estus Flask charges, the **Coiled Sword** and a covenant item already in the bag. Stats: vig/att/end/vit/str/dex/int/fth/luck.

| Class | Lv | Stats | Weapons (right / left) | Spells and items | Ring | Covenant item |
|---|---|---|---|---|---|---|
| Boletarian Survivor | 1 | 10/10/10/10/10/10/10/10/10 | Infectious Dagger / - | - | Ring of Manipulation | Unkindled Warriors |
| Knight | 14 | 14/8/12/16/14/14/8/9/8 | Refined Lothric Sword + Knight's Crossbow / Knight Shield | Standard Bolt, Heavy Bolt | Ring of Manipulation | Unkindled Warriors |
| Assassin | 13 | 10/10/14/10/10/18/10/8/12 | Sharp Bandit's Knife / Buckler + Composite Bow | Standard Arrow, Wood Arrow | Ring of Manipulation | Unkindled Warriors |
| Deranged Hermit | 13 | 7/14/11/11/10/10/16/16/7 | Thorn-Wrapped Cudgel / Verdant Bough | Carapace, Regrowth | Young Dragon Ring | Students of the Dragon |
| Oolacile Vanguard | 12 | 10/14/12/12/11/11/15/8/8 | Eagle of Light / Pilgrim Staff | Light Channel, Cast Light | Morne's Ring | Oolacile Survivors |
| Death Knight | 23 | 10/14/13/10/18/12/7/18/5 | Maul of the Dead / Necromancer's Talisman | Wither, Putrid Fumes | Young Dragon Ring | Students of the Dragon |
| Arcane Infiltrator | 15 | 15/14/10/9/10/16/15/5/10 | Moonlight Straight Sword / Sorcerer's Staff | Spook, Magic Weapon | Young Dragon Ring | Students of the Dragon |
| Paladin | 27 | 10/14/10/24/15/12/5/18/8 | Mallum Mortis + Cleric's Sacred Chime / Paladin's Aegis | Divine Reprisal, Heal Aid | Ring of Manipulation | Way of White |
| Warrior | 14 | 14/7/12/14/18/10/8/9/11 | Heavy Battle Axe / Round Shield | - | Ring of Manipulation | Unkindled Warriors |
| Izalith Legionnaire | 16 | 10/14/10/10/8/15/15/15/8 | Legionnaire’s Cutlass / Pyromancy Flame | Flame Dash, Fire Surge | Great Swamp Ring | Followers of Flame |
| Ranger | 17 | 10/10/14/8/19/19/11/10/9 | Refined Shortsword / Buckler + Composite Bow | Standard Arrow, Feather Arrow | Hawk Ring | Unkindled Warriors |
| Blade of Gwyn | 16 | 12/14/10/5/10/18/8/18/10 | Astora Straight Sword / Canvas Talisman | Lightning Arrow, Lightning Touch | Morne's Ring | Seekers of Sunlight |
| Battlemage | 18 | 10/14/12/10/18/10/18/5/10 | Lion Knight Axe / Forossan Drake Staff | Cloud Form, Repulse | Ring of Manipulation | Forossan Survivors |
| Forlorn Soldier | 18 | 11/14/10/12/8/18/13/13/8 | Pontiff Knight Great Scythe / Dark Flame | Frost Form | Deep Ring | Children of Velka |
| Witch Hunter | 15 | 11/14/12/8/13/13/16/10/6 | Torturer's Catchpole / Heretic's Staff | Shadow Form, Pestilent Mist | Deep Ring | Children of Velka |
| Dreadnought | 15 | 10/14/10/20/25/5/10/10/0 | Stone Hammer / Doused Flame | Stone Form, Warmth | Havel's Ring | Stray Wanderers |
| Alchemist | 10 | 14/8/12/8/10/10/13/9/15 | Alchemical Blades / Torch | Firebomb x30, Fire Throwing Knife x30, Poison Urn x30, Alluring Skull x10, Magic Urn x30, Dark Throwing Knife x30, Homeward Bone x5, Concussion Urn x25 | Covetous Gold Serpent Ring | Apprentice Alchemist |
| Sorcerer | 15 | 10/16/12/10/8/10/20/8/10 | Blue Flame / Sorcerer's Staff | Farron Dart, Farron Flashsword | Young Dragon Ring | Students of the Dragon |
| Aeromancer | 9 | 7/14/11/5/10/15/16/5/5 | Forossan Scimitar / Forossan Drake Staff | Gust, Forossan Windsword | Ring of Manipulation | Forossan Survivors |
| Warlock | 13 | 9/15/10/8/10/11/17/14/8 | Threaded Hexed Sword / Heretic's Staff | Dreg Dart, Dark Affliction | Deep Ring | Children of Velka |
| Light Sorcerer | 8 | 7/14/11/5/7/12/18/5/5 | Light Rapier / Pilgrim Staff | Flash, Cast Light | Morne's Ring | Oolacile Survivors |
| Priest of Gwyn | 17 | 9/16/12/9/12/12/8/20/8 | Lothric Priest Sword / Canvas Talisman | Lightning Touch, Lightning Spear | Morne's Ring | Seekers of Sunlight |
| Holy Cleric | 16 | 12/16/10/11/11/10/7/20/8 | Glaive of Antiquity / Cleric's Sacred Chime | Holy Arrow, Force | Ring of Manipulation | Way of White |
| Blood Priest | 16 | 8/14/10/9/12/12/14/16/10 | Dark Corvian Greatblade / Corrupted Priest's Chime | Bite, Gnaw | Deep Ring | Children of Velka |
| Pyromancer | 15 | 9/15/10/8/10/10/16/16/10 | Chaos Iklwa / Pyromancy Flame | Fireball, Flame Dart | Great Swamp Ring | Followers of Flame |
| Geomancer | 7 | 9/18/10/5/18/10/12/12/2 | Earthsplitter Hatchet / Doused Flame | Boulder Throw, Poison Mist | Ring of Manipulation | Stray Wanderers |
| Cryomancer | 7 | 8/18/8/7/8/8/16/16/3 | Irithyll Dagger / Dark Flame | Dark Flare, Ice Burst | Deep Ring | Children of Velka |
| Druid | 15 | 10/16/12/10/8/10/14/14/10 | Jade Dagger / Verdant Bough | Essence Strike, Call Hound-Rat; Green Separation Crystal x1, Targeting Crystal x1 | Young Dragon Ring | Students of the Dragon |
| Necromancer | 7 | 5/14/10/10/8/10/10/20/5 | Necromancer's Dagger / Necromancer's Talisman | Skull Throw, Call Skeleton; Green Separation Crystal x1, Targeting Crystal x1 | Young Dragon Ring | Students of the Dragon |
| Blood Guard | 16 | 8/14/10/9/9/16/14/16/10 | Evangelist's Axe / Sacrificial Blade | Lifehunt Blade, Vampirism | Deep Ring | Children of Velka |
| Lost Soul | 1 | 0/0/0/0/0/0/0/1/0 | Soul Fists / - | - | - | - |

- Can't wield yet: Assassin's Composite Bow (needs 12 strength), Paladin's Paladin's Aegis (needs 18 strength).
- Armour is in class.mjs. The Boletarian Survivor starts at level 1 with 10 in everything.
- Gifts: Young White Branch, 10 Firebombs, 3 Alluring Skulls, 3 Homeward Bones, 20 Throwing Knives, 3 Alchemy Reagents, Ashen Pendant (no passive FP regain), brightbug set (7), Vulnerability Pendant (health down 75%), Impairing Pendant (damage down 75%). The three pendants are challenge items and are also sold by the Handmaid. The menu text also lists 3 of each spell-tool upgrade material, but no gift row gives them.

## Where items come from

| Kind | Named | With a source | New names | New with a source |
|---|---|---|---|---|
| Weapons, shields, catalysts | 427 | 416 | 147 | 138 |
| Armour pieces | 606 | 526 | 172 | 167 |
| Rings and covenant items | 174 | 137 | 56 | 54 |
| Goods | 442 | 351 | 181 | 178 |
| Spells | 312 | 301 | 210 | 205 |

"Named" leaves out duplicates of a name that has a source elsewhere. Ground pickups: 1,359 always there, 20 only from the second playthrough, 12 only from the third.

### Scripted awards
- `event .../20008100 [entity, lot]` is a new common event: the lot is handed over once when that character or enemy dies. This is how the many named invaders, champions and special enemies give their gear.
- `common/872`: **every worn covenant item gives a chance at a covenant or upgrade material on a kill** (10%; alchemist items 35%; Unkindled Warriors 20.5% titanite). Condition is an effect the covenant item puts on the player (INFERRED: checked on killing an enemy); it is not checked while the player stands in six regions (three in m35, one each in m31, m39 and m50; places not identified). `lot.mjs 800010000-800012990` lists all 28. So every covenant material can be farmed offline anywhere by wearing the matching covenant item.
- Covenant materials (what the covenant altars take): Proof of a Concord Kept, Filianore's Spear Ornament, Wolf's Blood Swordgrass, Human Dregs, Sunlight Medal, Vertebra Shackle, Pale Tongue, Storm Debris, Frozen Tear, Chaos Remnant, Divine Relic, Essence Shard, Gravelord Relic, Broken Manacle, Bloody Coin. Each altar also sells its own material for souls plus 3 of a common upgrade material.

### Shops and trades
- 22 people and altars: `shops.mjs` lists them with their dialogue file. Trades cost souls **and** an item.
- **Spell teachers at Firelink**: Orbeck, Cornyx, Karla, Irina, plus new ones: Morax (geomancy), Vyasa (blood), Volaris (aeromancy; authors' label "Volantis"), Einar (cryomancy; label "Ymir"), Edyrem (lightning), Halflight (light), Olek (druid), Brazius (necromancy). Every spell has stock 1. Better lists open with one scroll or tome each (table below).
- **Covenant altars** that trade gear: Clan of Giants (m33), Mound-makers (m33), Warrior of Sunlight (m33 and m30_01), Spears of the Church (m33 and m51), Watchdogs of Farron (m33), Conclave, Assassin's Brotherhood and Forossan Sages (m31), Rosaria's Fingers, Lloyd's Devout and Aldrich Faithful (m35; Aldrich also m37), Darkmoon Faithful (Yorshka, m37), Gravelord and Izalith Disciples (m38), Forlorn Dissenters (m45).
- **Alchemy at every bonfire** (rows 270000-270099): resins, urns, potions, knives from Alchemy Reagents.
- **Aedan, the Travelling Merchant**: placed in Irithyll and the Grand Archives. His Ringed City stock (421000-421303) has a dialogue file but no placed character; all of it is also in his Archives stock except where shops.mjs shows otherwise.
- **Ludleth's boss-soul trades** need the boss's flag as before. "Soul of a Greater Foe" (dropped by the seven demon champions and others, `avail.mjs item "Greater Foe"`) buys one of 14 Shell rings or a Titanite Slab each.
- Firelink crow: 18 trades, all repeatable by script (no "already done" flag), each a covenant or alchemy item for an upgrade material or consumable (`lot.mjs "[Crow]"`). The unmodded crow trades are gone.
- Rows 900000-900065, 2000-2011 and 0-1 are opened by nothing.

### Scrolls and tomes (one copy each)

| Item | Opens at | Where |
|---|---|---|
| Sage's Scroll | Orbeck | m33 Sage's Ruins (46 m) |
| Logan's Scroll | Orbeck | m37 Distant Manor (34 m) |
| Crystal Scroll | Orbeck | m34_01, scripted drop of the Crystal Sage |
| Great Swamp Pyromancy Tome | Cornyx | m33 Farron Keep (51 m) |
| Carthus Pyromancy Tome | Cornyx | m38 Catacombs of Carthus (75 m) |
| Izalith Pyromancy Tome | Cornyx | m38 Demon Ruins (111 m), Chaos Citadel (105 m) |
| Tome of Darkness | Karla | m31 Undead Settlement (113 m), chest |
| Tome of Dregs | Karla | m33 Farron Keep Perimeter (63 m) |
| Tome of Manus | Karla | m39 Irithyll Dungeon (50 m) |
| Holy Tome of Carim | Irina | m31 Dilapidated Bridge (95 m) |
| Holy Tome of the Righteous | Irina | m37 Water Reserve (149 m), chest |
| Holy Tome of Mystery | Irina | m33 Farron Keep (73 m) |
| Quelana Geomancy Tome | Morax | m38 Chaos Citadel (47 m) |
| Forbidden Geomancy Tome | Morax | m39 Profaned Capital (29 m) |
| Earthen Geomancy Tome | Morax | m31 Church of Sacrifices (123 m) |
| Dark Miracle Tome of the Deep | Vyasa | m37, scripted drop (lot 12300003) |
| Dark Miracle Tome of Londor | Vyasa | m30_00 Consumed King's Garden (218 m), chest |
| Dark Miracle Tome of Blood | Vyasa | m35 Rosaria's Bed Chamber (13 m) |
| Forossan Scroll | Volaris | m31 Dilapidated Bridge (131 m) |
| Tempest Scroll | Volaris | m39 Irithyll Dungeon (89 m) |
| Grave Warden Cryomancy Tome | Einar | m38 High Lord's Antechamber (48 m) |
| Frozen Cryomancy Tome | Einar | m45 Champion's Grave (61 m) |
| Lordran Lightning Tome | Edyrem | m37 Realm of Moonlight (14 m) |
| Blessed Lightning Tome | Edyrem | m33 Road of Sacrifices (94 m) |
| Golden Scroll | Halflight | m33 Farron Keep (22 m) |
| Oolacile Scroll | Halflight | m38 Smouldering Lake (89 m) |
| Scroll of Dusk | Halflight | m50 The Dreg Heap (33 m) |
| Tome of the Conclave | Olek | m31 Undead Settlement (87 m) |
| Verdant Tome | Olek | m35 Upper Cathedral (107 m) |
| Tome of Nature | Olek | m37 Merchant's Caravan (34 m) |
| Necromancer's Tome | Brazius | m31 Undead Settlement (44 m) |
| Tome of the Dead | Brazius | m38 Chaos Citadel (47 m) |
| Tome of the Immortal | Brazius | m39 Profaned Labyrinth (107 m) |

Which teacher takes a tome is from the shop sections' unlock flags and names; whether a second teacher would also accept it wasn't checked.

### Handmaid's ashes
Mortician's (m31 Church of Sacrifices 43 m), Dreamchaser's (m33 Depths of the Swamp 78 m), Paladin's (m35 Cathedral of the Deep 17 m), Grave Warden's (m38 Catacombs of Carthus 30 m), Excrement-covered (m37 Central Irithyll 42 m), Prisoner Chief's (m39 Irithyll Dungeon 57 m), Xanthous (m39 Irithyll Dungeon 91 m), Alchemist's (scripted drop of the invader Gianni, m34_01), Dragon Chaser's (m32 Dragon-Kin Mausoleum 89 m), Easterner's (m37 Water Reserve 69 m), Captain's (m45 Rope Bridge Cave 139 m). Orbeck's Ashes drop if he dies; no ashes exist in the files for Greirat, Cornyx, Karla, Irina, Yuria or Patches, nor Old Woman's Ashes. All four coals are sold by the Handmaid from the start.

## Facts that shape the route

- **The ring achievement can't be completed from these files.** 111 rings are in its group, and 35 of them (most +1, +2 and +3 rings) have no source: their pickups were removed. avail.mjs `none ring` lists them. Life Ring+1 and Ring of Steel Protection+1 are the only upgraded rings behind New Game Plus. Whether the game checks this group or a fixed number is not in the files.
- **Spell achievements**: marked spells with no source are Great Farron Dart, Soul Geyser and Hidden Weapon (sorcery), Firestorm (pyromancy), Dead Again (miracle). So all three "all spells" achievements look blocked the same way.
- 176 spells aren't in any achievement group, including most new ones.
- The gesture event (6099, 26 flags) is identical to the unmodded one.
- Achievements granted by scripts: the same list as unmodded, with the same boss flags. Which boss now stands behind each flag is in gates.md.
- **Estus Shard, 12**: m30_00 Lothric Castle (72 m); m31 Undead Settlement (91 m); m33 Sage's Ruins (75 m), Farron Keep (64 m); m34_01 Grand Archives (132 m); m35 Upper Cathedral (87 m); m37 chest near Anor Londo (108 m) and one enemy (c2120) once; m38 Catacombs of Carthus (27 m); m39 one enemy (c2120) once; m40 chest, Untended Graves (123 m); one scripted object in m30_00. m30_00 or m37 may hold one more than is needed.
- **Undead Bone Shard, 12 in the files, 11 to be had** (the scripted drop in m38 needs an enemy that isn't placed; 10 are needed) (`avail.mjs item "Undead Bone Shard"`): m30_01, m31, m33 (2), m34_01, m35, m37, m38 (3), m40, and one scripted drop in m38.
- **Divine Blade** (new weapon): needs 6 Divine Fragments, exactly the 6 that exist per playthrough, traded at the Forossan Sages altar in m31: High Wall, Archdragon Peak, Irithyll, Profaned Capital, Painted World, Filianore's Rest. So it needs both DLCs.
- **Northern Regalia** (new weapon): the script gives it when the player holds both Demonbrandt and Soulbrandt, and neither has a source. Not obtainable as far as the files show.
- **Kindled Cinders of the Lords** (Soul of Cinder's reward) also comes from two events in the Grand Archives.

## Named things with no source

Tested against lots, shops, dialogue, events and class gear. New names in bold.

- Weapons: **Evangelist's Sacred Libram, Essence Curved Sword, Demonbrandt, Soulbrandt, Smouldering Broken Greatsword, Glaive of Judgment, Lycanthrope Claws, Firecracker Fists, Blades of Disparity**, Crucifix of the Mad King (only an unused lot).
- Armour: **Dreadnought set (4), Debug Armor**; the Grotto, Footman, Black Sorcerer, Elite Cleric, Giant, Man Serpent, Ornstein and other never-finished unmodded sets; the dragon body parts.
- Rings: **Undead Hunter Band**; **Ring of the Unscathed** (a lot exists, but event common/891 only sets its flag); 35 upgraded rings (above).
- Spells: Great Farron Dart, Hidden Weapon, Firestorm, Flame Fan, Snap Freeze, Dead Again, **Soul Geyser, Air Spike, Pacify, Terror, Carthus Orb**.
- Goods: **Soul of the Dragonkin Beast, Pacifying Urn, Holy Tome of Lothric**, Forked Pale Tongue, Proof of a Concord Well Kept, Twinkling Dragon Head Stone and Torso Stone, Ritual Spear Fragment.
- Keys and quest items: **Small Doll, Tower Key, Grand Archives Key, Small Lothric Banner, Dungeon Ground Floor Key**, Champion's Bones, Loretta's Bone, Transposing Kiln, and the ashes named above. What these used to open: gates.md.

## Added while writing gates.md

- **Skeleton Key** opens every Irithyll Dungeon cell door that takes the Jailer's Key Ring, Jailbreaker's Key or Old Cell Key (second key field of ObjActParam, offset 24), not the Dungeon Bridge Key door. **Correction 2026-12-31: no source, its carrier Hob is not placed on any map.**
- **The Oceiros achievement (id 37) can't fire**: common/0 waits for flag 13010830, which nothing sets; the original waits for 13000830.
- Fifth cinder: Pontiff Sulyvahn's (goods 2136, lot 2120).

## Added with the last try at the open items (2027-01-01)

- **Map layers**: the Ceremony table gives each map state its layer; a map part's 32-bit mask at +0x48 says in which layers it exists. Ordinary Irithyll is layer 0, the moonlit city layer 20.
- **Who a collision part stops**: the first byte of its type data in the map file. 8 is an ordinary floor or wall. 9, 11, 13 to 17, 19 and 20 are for the camera, enemies, falls or the water surface: leave them out of a walk.
- **Ground material**: in each `l*` or `h*` collision file, the list at +0xa8 of the mesh shape gives a shape key per triangle (key in the top bits, bit count at +0x12). The same triangle's entry in fsnpCustomMeshParameter (20 bytes) names a part record (56 bytes) with the HitMtrlParam row at +48. 23 is shallow poison mud, 24 and 25 deep.
- **Coarse and fine files**: some stairs exist only in the `h*` file. Try both.

## Not settled

- Whether the ring and spell achievements check the group column or a count (the program decides). Looked for scripts that grant them: none.
- How a covenant kill reward is triggered exactly, and which regions block it.
- Achievement-blocking list needs a second source: the mod's page or players.

## Obtainable only in this mod (generated)

Grouped by the first source. In brackets: distance to the nearest bonfire on the same map file (straight line), or what a trade costs besides souls; "also" = further sources. Armour sets are named by their first piece, with the number of pieces; a set trade costs 10 / 15 / 5 / 5 of the item for head / body / hands / legs. "Drops and scripted awards" show map/event and the authors' label. Full detail for any item: `avail.mjs item "<name>"`.

### Weapons, shields, catalysts: 138

- **Aeden - Irithyll**: Marrowstrike (also Aeden - Archives, Aeden - Ringed City)
- **Assassin's Brotherhood**: Dragon's Blood Blades (10 Bloody Coin)
- **Brazius**: Necromancer's Talisman (also class Death Knight, class Necromancer)
- **Clan of Giants**: Axe of Rust (10 Broken Manacle), Giant's Greatbow (10 Broken Manacle), Giant Berserker's Clubs (15 Broken Manacle)
- **Darkmoon Faithful**: Moonlight Swordspear (10 Proof of a Concord Kept)
- **Drops and scripted awards**: Irithyll Dagger (m30_00/20005341 lot 50451; also class Cryomancer), Sacrificial Blade (m31_00/20008100 [Schiyo]; also Drops and scripted awards, class Blood Guard), Gravelord's Khopesh (m38_00/20008100 lot 90003), Forossan Scimitar (m31_00/20008100 [Eden]; also class Aeromancer), Rekindled Farron Greatsword (m33_00/13305820 [Boss - Rekindled Abyss Watcher]), Rekindled Yhorm's Machete (m39_00/13904947 [Boss - Rekindled Yhorm]), Northern Regalia (common/890 lot 9500), Greatwood Hammer (m31_00/20005341 lot 52000030; also Drops and scripted awards), Forossan Drake Staff (m31_00/20008100 [Eden]; also class Battlemage, class Aeromancer), Gold Leaf Wand (m35_00/20005525 [Cathedral of the Deep])
- **Forlorn Dissenters**: White Mist (10 Frozen Tear), Leviathan Axe (10 Frozen Tear)
- **Forossan Sages - Divine Quest**: Divine Blade (6 Divine Fragment)
- **Forossan Sages**: Whirlwind Twinblades (20 Storm Debris)
- **Greirat - Curse-rotted Greatwood**: Corrupted Priest's Chime (also class Blood Priest)
- **Ground m30_00**: Galvanic Quickblade (Lothric Castle Courtyard (53 m)), Moonlight Straight Sword (Lothric Castle (50 m); also class Arcane Infiltrator), Threaded Falchion (Lothric Castle Courtyard (108 m)), Miasmic Scepter (Lothric Castle (94 m)), Living Flame (The Consumed King's Garden (39 m)), Alchemical Blades (Fallen Wyvern (44 m); also class Alchemist), Paladin's Aegis (The Consumed King's Garden (212 m); also class Paladin)
- **Ground m30_01**: Lothric Priest Sword (Dragon Barracks (67 m); also class Priest of Gwyn), Lothric Knight Ultra Greatsword (Dragon Barracks (59 m); also Greirat - Pontiff Sulyvahn), High Priestess' Spear (Royal Treasure Room (59 m)), Pilgrim's Crook (Dragon Barracks (50 m)), Chime of Gwyn’s Conquest (Royal Treasure Room (10 m))
- **Ground m31_00**: Etched Spellblade (Church of Sacrifices (70 m)), Necromancer's Dagger (Undead Settlement (74 m); also class Necromancer), Sidesword of the Crusader (Church of Sacrifices (83 m)), Bloodoath Rapier (Undead Settlement (24 m)), Harald Curved Sword (Undead Settlement (61 m)), Evangelist's Axe (Foot of the High Wall (84 m); also class Blood Guard), Maul of the Dead (Church of Sacrifices (24 m); also class Death Knight), Iklwa (Dilapidated Bridge (40 m); also class Pyromancer), Demon's Spear (Foot of the High Wall (80 m); also Ground m31_00)
- **Ground m32_00**: Maelstrom Razor (Archdragon Peak (28 m)), Lion Knight Axe (Dragon-Kin Mausoleum (85 m); also class Battlemage), Dragon Fists (Dragon-Kin Mausoleum (82 m)), Tempest Staff (Archdragon Peak (83 m)), Man Serpent Twinaxes (Archdragon Peak (84 m))
- **Ground m33_00**: Arched Ebony Blade (Sage's Ruins (55 m)), Corvian Greatblade (Halfway Fortress (96 m); also class Blood Priest), Sword of Apocrypha (Farron Keep (108 m)), Jade Sword (Sage's Ruins (53 m)), Earthsplitter Hatchet (The Great Bridge (92 m); also class Geomancer), Bronze Axe (Halfway Fortress (58 m)), Hammer of the Great Swamp (Farron Keep (28 m); also Ground m33_00), Azure Spear (Sage's Ruins (44 m)), Glaive of Antiquity (Farron Keep (14 m); also class Holy Cleric), Jagged Willow Staff (Halfway Fortress (42 m)), Soul Fists (Farron Keep (121 m); also Ground m33_00), Corrupted Talisman (Sage's Ruins (63 m); also Shrine Handmaid), Vinheim Battlestaff (Farron Keep (148 m)), Bramble Horn (Depths of the Swamp (86 m); also Ground m33_00), Sceptre of Shadows (Abyss Watchers (67 m)), Azal's Staff (The Great Bridge (100 m)), Windswept Bow (The Great Bridge (27 m)), Crossbow of Oolacile (Depths of the Swamp (59 m)), Crossbow of the Conclave (Sage's Ruins (47 m)), Hermit's Buckler (Farron Keep (41 m)), Shield of Alacrity (Farron Keep (23 m))
- **Ground m34_01**: Elementalist Flame (Grand Archives (66 m)), Bow of the Scaleless (Grand Archives (67 m) chest), Lorian's Shield (Twin Princes (26 m))
- **Ground m35_00**: Quickening Shank (Cathedral of the Deep (99 m)), Threaded Hexed Sword (Upper Cathedral (96 m); also class Warlock), Mallum Mortis (Cathedral of the Deep (74 m); also class Paladin), Essence Bloom (Cathedral of the Deep (48 m)), Grave Soil Root (Sacrificial Chamber (104 m); also Ground m35_00), Entombed Flame (Upper Cathedral (149 m)), Blood Talisman (Upper Cathedral (52 m)), Sanguine Bow (Upper Cathedral (117 m))
- **Ground m37_00**: Blue Flame (Distant Manor (12 m); also class Sorcerer), Silver Knight Sword (Distant Manor (57 m) chest), Returning Axe (Central Irithyll (16 m)), Silver Knight Spear (Distant Manor (16 m) chest), Arachnid Spear (Distant Manor (50 m)), Star of Despair (Realm of Moonlight (48 m)), Lion's Fury (Distant Manor (14 m) NG+2 only)
- **Ground m38_00**: Molten Dagger (Chaos Citadel (84 m)), Blade of the Fallen Prince (Demon Ruins (107 m)), Gravelord Sword (High Lord's Antechamber (53 m)), Chaos Flame (Chaos Citadel (48 m)), Stifled Flame (Demon Ruins (11 m) chest), Gravelord's Talisman (Catacombs of Carthus (61 m) chest), Carthus Crossbow (Catacombs of Carthus (45 m)), Capra's Paired Machetes (Demon Ruins (27 m); also Ground m38_00)
- **Ground m39_00**: Infectious Dagger (Irithyll Dungeon (92 m); also class Boletarian Survivor), Torturer's Catchpole (Profaned Capital (59 m); also class Witch Hunter), Void Flame (Irithyll Dungeon (60 m))
- **Ground m40_00**: Morion Greatsword (Firelink Shrine (27 m)), Toralad’s Axe (Cemetery of Flame (37 m)), Black Birch Wand (Kindled Coliseum (27 m))
- **Ground m45_00**: Priscilla's Dagger (Ariandel Chapel (20 m)), Frozen Flame (Rope Bridge Cave (74 m))
- **Ground m50_00**: Golden Censer (Earthen Peak Ruins (160 m)), Ashen Flame (Within the Earthen Peak Ruins (52 m))
- **Ground m51_00**: Ringed Knight Greatsword (Ringed Inner Wall (10 m)), Stone Hammer (Ringed City Streets (83 m); also class Dreadnought)
- **Halflight**: Eagle of Light (also Drops and scripted awards, class Oolacile Vanguard), Pilgrim Staff (also class Oolacile Vanguard, class Light Sorcerer)
- **Izalith Disciples**: Chaos Bow (10 Chaos Remnant), Demonic Dual Swords (10 Chaos Remnant)
- **Ludleth - Abyss Watcher**: Wolf Knight's Sword (Soul of the Undead Legion)
- **Ludleth - Caimar**: Caimar's Greatstaff (Soul of Archdruid Caimar)
- **Ludleth - Consumed King**: Consumed King's Halberd (Soul of the Consumed King)
- **Ludleth - Darkeater Midir**: Tail of the Darkeater (Soul of Darkeater Midir)
- **Ludleth - Euclus**: Scythe of Oolacile (Soul of Euclus)
- **Ludleth - Frigid Wyvern**: Frigid Curved Greatsword (Soul of the Frigid Wyvern)
- **Ludleth - Lilianne**: Morion Spear (Soul of Lilianne)
- **Ludleth - Ponitff Sulyvahn**: Blades of the Tyrant (Soul of Pontiff Sulyvahn)
- **Ludleth - Royal Darkwraith**: Royal Dark Sword (Soul of a Royal Darkwraith), Abyssal Flame (Soul of a Royal Darkwraith)
- **Ludleth - Watchdog**: Legionnaire’s Cutlass (Soul of the Watchdog; also class Izalith Legionnaire)
- **Minions of the Gravelord**: Sarcophagal Swordspear (10 Gravelord Relic), Gravelord's Scythe (10 Gravelord Relic)
- **Morax - Shop**: Doused Flame (also class Dreadnought, class Geomancer)
- **Mound-makers**: Bow of the Ancients (10 Vertebra Shackle)
- **Olek**: Jade Dagger (also class Druid), Thorn-Wrapped Cudgel (also class Deranged Hermit), Verdant Bough (also class Deranged Hermit, class Druid)
- **Shrine Handmaid**: Dark Flame (also class Forlorn Soldier, class Cryomancer), Soldier's Crossbow (also Greirat), Temple Knight's Crossbow (also Drops and scripted awards)
- **Spears of the Church**: Sword of Guiding Light (10 Filianore's Spear Ornament)
- **The Conclave**: Living Crystal Bardiche (10 Essence Shard)
- **Warrior of Sunlight**: Twin Tails of the Penitent (10 Sunlight Medal), Dragonslayer Paired Greatswords (10 Sunlight Medal)
- **Watchdogs of Farron**: Sword of the Evil Eye (5 Wolf's Blood Swordgrass; also Drops and scripted awards), Black Lotus (10 Wolf's Blood Swordgrass)

### Armour: 167

- **Aeden - Irithyll**: Cursebearer Hood set (4) (also Aeden - Archives, Aeden - Ringed City)
- **Aldrich Faithful**: Umbral Mask set (4) (10 Human Dregs)
- **Assassin's Brotherhood**: Brotherhood Retainer Mask set (4) (10 Bloody Coin), Marksman Hood set (4) (10 Bloody Coin)
- **Brazius**: Necromancer's Hood set (4) (also class Necromancer)
- **Clan of Giants**: Giant's Helm (10 Broken Manacle)
- **Cryomancer Ymir - Shop**: Northern Savage Mask set (4) (also Drops and scripted awards, class Cryomancer)
- **Darkmoon Faithful**: Vinheim Archmage Hat set (4) (10 Proof of a Concord Kept), Infiltrator Hat set (4) (10 Proof of a Concord Kept)
- **Drops and scripted awards**: Head Cage (m31_00 c3090 100%), Crown of Courland (m40_00 Ludleth of Courland 100% once)
- **Edyrem - Shop**: Penitent Hood set (4) (also Drops and scripted awards, class Priest of Gwyn), Pious Crown set (4) (also Drops and scripted awards, class Blade of Gwyn)
- **Forlorn Dissenters**: Glacial Helm set (4) (10 Frozen Tear)
- **Ground m30_00**: Alchemist's Hat set (4) (Fallen Wyvern (42 m); also class Alchemist)
- **Ground m33_00**: Hunting Hat (Halfway Fortress (64 m)), Toadstool Cap (Depths of the Swamp (59 m))
- **Ground m35_00**: Warlock's Hat set (4) (Sacrificial Chamber (88 m); also Karla - Shop, class Warlock)
- **Ground m37_00**: Old Big Hat set (4) (Distant Manor (22 m))
- **Ground m38_00**: Capra Demon Skull (Demon Ruins (34 m); also Ground m38_00), Legionnaire's Blindfold set (4) (Chaos Citadel (78 m); also Cornyx - Shop, class Izalith Legionnaire)
- **Ground m39_00**: Grand Alchemist's Hat set (4) (Profaned Capital (21 m))
- **Ground m40_00**: Lilianne's Mask set (2) (Kindled Coliseum (0 m)), Fire Keeper Mask (Firelink Shrine (51 m))
- **Halflight**: Oolacile Vanguard Helm set (4) (also class Oolacile Vanguard)
- **Irina - Shop**: Undead Hunter Helm set (4) (also class Paladin), Shroud of the Old Gods set (4) (also class Holy Cleric)
- **Izalith Disciples**: Chaos Servant Blindfold set (4) (10 Chaos Remnant), Smouldering Hood set (4) (10 Chaos Remnant)
- **Karla - Shop**: Witch Hunter Hat set (4) (also class Witch Hunter)
- **Lloyd's Devout**: Hood of Mystery set (4) (10 Divine Relic)
- **Minions of the Gravelord**: Mask of the Lich set (4) (10 Gravelord Relic)
- **Morax - Shop**: Geomancer's Blindfold set (4) (also class Geomancer)
- **Olek**: Druid Crown set (4) (also class Druid), Hermit's Hood set (4) (also class Deranged Hermit)
- **Rosaria's Fingers**: Lifeblood Helm set (4) (10 Pale Tongue), Vampiric Hood set (4) (10 Pale Tongue)
- **Shrine Handmaid - Caimar**: Caimar's Horns set (4)
- **Shrine Handmaid - Champion Gundyr**: Consumed King's Helm set (4)
- **Shrine Handmaid - Dancer**: High Priestess Hood set (2)
- **Spears of the Church**: Gold Mask set (4) (10 Filianore's Spear Ornament)
- **The Conclave**: Crown of the Conclave set (4) (10 Essence Shard), Living Crystal Helm set (4) (10 Essence Shard)
- **Volantis - Shop**: Forossan Survivor Mask set (4) (also class Aeromancer), Battlemage Helm set (4) (also class Battlemage)
- **Vyasa - Shop**: Blood Guard Hood set (4) (also class Blood Guard), Apostate Hood set (4) (also Drops and scripted awards, class Blood Priest)
- **Warrior of Sunlight**: Crown of the Chosen set (4) (10 Sunlight Medal)

### Rings and covenant items: 54

- **Aeden - Irithyll**: Ring of the Lost (also Aeden - Archives, Aeden - Ringed City)
- **Assassin's Brotherhood**: Assassin’s Insignia (10 Bloody Coin)
- **Clan of Giants**: Ring of Valor (5 Broken Manacle)
- **Cornyx - Shop**: Followers of Flame (also class Izalith Legionnaire, class Pyromancer)
- **Darkmoon Faithful**: Infiltrator's Signet (5 Proof of a Concord Kept)
- **Drops and scripted awards**: Darkmoon Faithful (m37_00/20006030 [Company Captain Yorshka]; also Drops and scripted awards)
- **Edyrem - Shop**: Seekers of Sunlight (also class Blade of Gwyn, class Priest of Gwyn)
- **Ground m30_00**: Apprentice Alchemist (Fallen Wyvern (43 m); also class Alchemist), Laggard's Ring (Lothric Castle Courtyard (98 m)), Ring of Manipulation (Lothric Castle (63 m); also class Boletarian Survivor, class Knight, class Assassin)
- **Ground m30_01**: Battlemage Band (Dragon Barracks (23 m))
- **Ground m31_00**: Assassin's Brotherhood (Dilapidated Bridge (24 m)), Forossan Sages (Church of Sacrifices (103 m)), The Conclave (Great Spirit-Tree (9 m)), Charred Band (Undead Settlement (51 m))
- **Ground m32_00**: Band of Quickening (Dragon-Kin Mausoleum (85 m))
- **Ground m33_00**: Clan of Giants (Halfway Fortress (9 m)), Redeye Ring (Depths of the Swamp (64 m); also Ground m33_00), Telekinetic Band (The Great Bridge (86 m)), Static Ring (The Great Bridge (77 m)), Crystalline Loop (The Great Bridge (131 m))
- **Ground m34_01**: Master Alchemist (Grand Archives (95 m))
- **Ground m35_00**: Lloyd's Devout (Upper Cathedral (98 m); also Ground m35_00, Drops and scripted awards)
- **Ground m37_00**: Ring of Manus (Merchant's Caravan (61 m))
- **Ground m38_00**: Izalith Disciples (Demon Ruins (17 m)), Minions of the Gravelord (Catacombs of Carthus (63 m)), Nether Ring (High Lord's Antechamber (8 m))
- **Ground m39_00**: Journeyman Alchemist (Profaned Capital (25 m)), Toxicbite Ring (Profaned Capital (23 m)), Stone Clutch Ring (Profaned Labyrinth (51 m))
- **Ground m40_00**: Unkindled Warriors (Untended Shrine (45 m); also class Boletarian Survivor, class Knight, class Assassin)
- **Ground m45_00**: Forlorn Dissenters (Snowfield (41 m))
- **Halflight**: Oolacile Survivors (also class Oolacile Vanguard, class Light Sorcerer)
- **Irina - Shop**: Way of White (also class Paladin, class Holy Cleric)
- **Karla - Shop**: Children of Velka (also Vyasa - Shop, Cryomancer Ymir - Shop, class Forlorn Soldier)
- **Lloyd's Devout**: Ring of Devotion (5 Divine Relic)
- **Ludleth - Soul of a Greater Foe**: Shell of Anse Syen (Soul of a Greater Foe), Shell of Graz'zt (Soul of a Greater Foe), Shell of Orcus (Soul of a Greater Foe), Shell of Gamosh-Ra (Soul of a Greater Foe), Shell of Zuggtmoy (Soul of a Greater Foe), Shell of Polarri (Soul of a Greater Foe), Shell of Asmodeus (Soul of a Greater Foe), Shell of Focalor (Soul of a Greater Foe), Shell of Cathbad (Soul of a Greater Foe), Shell of Rad'Noj (Soul of a Greater Foe), Shell of Sabnock (Soul of a Greater Foe), Shell of Abaddon (Soul of a Greater Foe), Shell of Malphas (Soul of a Greater Foe), Shell of Vepar (Soul of a Greater Foe)
- **Morax - Shop**: Stray Wanderers (also class Dreadnought, class Geomancer)
- **Orbeck - Shop**: Students of the Dragon (also Olek, Brazius, class Deranged Hermit)
- **Rosaria's Fingers**: Loop of the Leech (5 Pale Tongue)
- **Volantis - Shop**: Forossan Survivors (also class Battlemage, class Aeromancer)

### Spells: 205

- **Aldrich Faithful**: Dark Pact (15 Human Dregs), Umbral Bead (15 Human Dregs), Nightfall (15 Human Dregs), Abyssal Genesis (10 Human Dregs), Umbral Edge (10 Human Dregs)
- **Brazius - Dead**: Call Warden Skeleton, Bone Spike, Weight of the Dead
- **Brazius - Immortal**: Call Lycanthrope, Call Darkwraith, Gravelord Dance, Creeping Rot, Lich Form
- **Brazius - Necromancer**: Call Thrall, Wither (also class Death Knight), Turn Undead, Putrid Fumes (also class Death Knight), Call Hollow Manservant, Plague Strike, Knit
- **Brazius**: Call Hollow Soldier, Call Skeleton (also class Necromancer), Skull Throw (also class Necromancer), Putrefied Blade
- **Cornyx - Spells - Carthus**: Flame Dash (also class Izalith Legionnaire)
- **Cornyx - Spells - Great Swamp**: Flame Mortar
- **Cornyx - Spells**: Flame Wisps, Flame Dart (also class Pyromancer)
- **Cryomancer Ymir - Spells - Frozen Tome**: Ice Rush, Seething Frost, Ice Spear, Frostfire Flowers, Priscilla's Benediction
- **Cryomancer Ymir - Spells - Grave Warden**: Dark Storm, Oblivion
- **Cryomancer Ymir - Spells**: Frost Orb, Ice Burst (also class Cryomancer), Black Flame Arc, Dark Flare (also class Cryomancer)
- **Darkmoon Faithful**: Gwyndolin's Retribution (15 Proof of a Concord Kept), Moon Orb (10 Proof of a Concord Kept), Moon Hail (15 Proof of a Concord Kept), Moon Wave (10 Proof of a Concord Kept), Homing Darkmoon Soulmass (15 Proof of a Concord Kept), Crystal Moon Storm (20 Proof of a Concord Kept), Moon Stream (10 Proof of a Concord Kept), Moon Blast (20 Proof of a Concord Kept)
- **Drops and scripted awards**: Divine Displacement (m30_01 c2120 100% once), Call Writhing Corpse (m39_00/20008100 lot 20605000)
- **Edyrem - Spells - Lordran**: Great Lightning Arrow, Ball Lightning
- **Edyrem - Spells**: Lightning Touch (also class Blade of Gwyn, class Priest of Gwyn)
- **Forlorn Dissenters**: Call Outrider Knight (15 Frozen Tear), Glacial Sphere (10 Frozen Tear), Abyssal Comet (15 Frozen Tear), Avalanche (10 Frozen Tear)
- **Forossan Sages**: Storm of Swords (20 Storm Debris), Tempest Lance (15 Storm Debris), Storm's Eye (20 Storm Debris), Storm Front (10 Storm Debris)
- **Ground m30_01**: Static Charge (Dragon Barracks (5 m) chest)
- **Ground m31_00**: Blood Orb (Foot of the High Wall (37 m)), Blood Mass (Dilapidated Bridge (114 m))
- **Ground m39_00**: Erupting Flames (Profaned Labyrinth (66 m))
- **Ground m50_00**: Demon Breath (Within the Earthen Peak Ruins (30 m)), Filianore's Reproach (Earthen Peak Ruins (152 m))
- **Halflight - Spells - Golden Scroll**: Twisted Sphere of Light, Coruscation, Light Beam, Lightfall, Luminous Blade
- **Halflight - Spells - Oolacile Scroll**: Final Flash, Enfeeble, Light Channel (also class Oolacile Vanguard), Teleport, Parallax Weapon
- **Halflight - Spells - Scroll of Dusk**: Ritual Spears, Light Shell
- **Halflight - Spells**: Flash (also class Light Sorcerer)
- **Irina - Spells - Carim**: Holy Arrow (also class Holy Cleric), Lloyd's Favor, Divine Hammer, Lloyd's Protection
- **Irina - Spells - Mystery**: Smite, Lloyd's Pilgrimage
- **Irina - Spells - Righteous**: Divine Spear, Force Field, Lloyd's Wisdom, Angelic Reprieve
- **Irina - Spells**: Divine Reprisal (also class Paladin)
- **Izalith Disciples**: Apocalyptic Flames (15 Chaos Remnant), Detonation (10 Chaos Remnant), Chaos Beam (10 Chaos Remnant)
- **Karla - Spells - Tome of Darkness**: Shadow Form (also class Witch Hunter), Mind Corruption, Dreg Burst
- **Karla - Spells - Tome of Dregs**: Dreg Swarm, Curse of the Abyss
- **Karla - Spells - Tome of Manus**: Dreg Bolt, Void, Curse of Mortality
- **Karla - Spells**: Dreg Dart (also class Warlock), Dark Affliction (also class Warlock)
- **Lloyd's Devout**: Vindicate (15 Divine Relic), Divine Ascension (20 Divine Relic), Angelic Wrath (10 Divine Relic), Judgment of the Gods (15 Divine Relic), Entreat the Light (10 Divine Relic), Retribution (15 Divine Relic), Allfather's Blessing (10 Divine Relic)
- **Ludleth - Abyss Watcher**: Siphon (Soul of the Undead Legion)
- **Ludleth - Aldrich**: Call Deep Accursed (Soul of Aldrich)
- **Ludleth - Beheaded Knight**: Lightning Conduit (Soul of the Beheaded Knight)
- **Ludleth - Caimar**: Essence Wisps (Soul of Archdruid Caimar), Essence Storm (Soul of Archdruid Caimar)
- **Ludleth - Demon Prince**: Forbidden Sun (Soul of the Demon Prince)
- **Ludleth - Euclus**: Homing Light Soulmass (Soul of Euclus)
- **Ludleth - Frigid Wyvern**: Hoar Frost (Soul of the Frigid Wyvern)
- **Ludleth - High Lord Wolnir**: Black Ice Burst (Soul of High Lord Wolnir), Call Bonewheel Skeleton (Soul of High Lord Wolnir)
- **Ludleth - Master Corvian Knight**: Frozen Memory (Soul of the Master of the Depths)
- **Ludleth - Nameless King**: Faraam's Fury (Soul of Faraam the First Born)
- **Ludleth - Old Demon King**: Meteor Shower (Soul of the Old Demon King)
- **Ludleth - Ponitff Sulyvahn**: Moon Lance (Soul of Pontiff Sulyvahn)
- **Ludleth - Stray Demon**: Gravel Spray (Soul of a Stray Demon)
- **Ludleth - Vordt**: Frost Form (Soul of Boreal Valley Vordt; also class Forlorn Soldier)
- **Ludleth - Watchdog**: Fire Breath (Soul of the Watchdog)
- **Minions of the Gravelord**: Miasma (15 Gravelord Relic), Soul Devouring (10 Gravelord Relic), Sacrifice (15 Gravelord Relic), Call Pus of Man (15 Gravelord Relic), Living Death (10 Gravelord Relic)
- **Morax - Spells - Earthen Tome**: Stone Form (also class Dreadnought), Boulder Throw (also class Geomancer), Poison Orb
- **Morax - Spells - Forbidden**: Bombardment, Earth Missile, Noxious Swarm, Aspect of the Ancients
- **Morax - Spells - Quelana**: Great Boulder Throw, Earthen Restoration
- **Morax - Spells**: Mud Throw
- **Mound-makers**: Seismic Crack (10 Vertebra Shackle), Stone Rain (10 Vertebra Shackle), Orogeny (15 Vertebra Shackle)
- **Olek - Conclave**: Call Sewer Centipede, Call Rock Lizard, Water Dart, Regrowth (also class Deranged Hermit)
- **Olek - Nature**: Call Giant Crab, Verdant Rage, Life Force, Waterspout
- **Olek - Verdant**: Call Giant Rat, Call Ghru, Virulent Strike, Carapace (also class Deranged Hermit), Water Orb, Deluge, Call Wretch
- **Olek**: Call Hound, Call Hound-Rat (also class Druid), Essence Strike (also class Druid), Living Flame Arc
- **Orbeck - Spells - Crystal Scroll**: Soul Instability, Soul Stability
- **Orbeck - Spells - Logan's Scroll**: Soul Blade
- **Orbeck - Spells - Sage's Scroll**: Soul Burst, Counterspell
- **Rosaria's Fingers**: Rain of Blood (15 Pale Tongue), Exsanguinate (10 Pale Tongue)
- **Spears of the Church**: Light Sentry (10 Filianore's Spear Ornament), Light Storm (15 Filianore's Spear Ornament), Solar Zenith (10 Filianore's Spear Ornament)
- **The Conclave**: Call Ravenous Lizard (10 Essence Shard), Call Elder Ghru (10 Essence Shard), Water Surge (10 Essence Shard), Essence Shatter (15 Essence Shard), Life Weaving (15 Essence Shard)
- **Volantis - Spells - Forossan Scroll**: Air Blade, Vortex, Cloud Form (also class Battlemage), Repulse (also class Battlemage)
- **Volantis - Spells - Tempest Scroll**: Hurricane, Storm Strike, Cyclone Blast, Asphyxiate, Lion Knight's Gambit, Tornado
- **Volantis - Spells**: Gust (also class Aeromancer), Forossan Windsword (also class Aeromancer)
- **Vyasa - Blood Tome**: Blood Feast, Vampirism (also class Blood Guard), Lifehunt Blade (also class Blood Guard)
- **Vyasa - Spells - Deep**: Vampiric Grasp
- **Vyasa - Spells - Londor**: Blood Blade, Wrathful Spirits, Blood Assault, Rise Again
- **Vyasa - Spells**: Bite (also class Blood Priest)
- **Warrior of Sunlight**: Sunlight Arrow (15 Sunlight Medal), Sunlight Rift (15 Sunlight Medal), Sunlight Clash (10 Sunlight Medal), Gwyn's Vengeance (15 Sunlight Medal), Lightning Strike (10 Sunlight Medal)

### Goods: 178

- **Aeden - Archives**: Mana Potion (also Alchemist's Guild)
- **Aeden - Irithyll**: Hollow's Remains (also Aeden - Archives, Aeden - Ringed City, Drops and scripted awards)
- **Alchemist's Guild**: Fire Throwing Knife (Alchemy Reagent), Dark Throwing Knife (Alchemy Reagent), Lightning Throwing Knife (Alchemy Reagent), Alchemy Reagent Bundle (Greater Alchemy Reagent), Greater Alchemy Reagent Bundle (Master Alchemy Reagent), Infectious Urn (Greater Alchemy Reagent), Toxic Urn (Greater Alchemy Reagent), Divine Urn (Greater Alchemy Reagent), Sunlight Urn (Greater Alchemy Reagent), Oil Urn (Greater Alchemy Reagent), Quickening Potion (Alchemy Reagent), Stealth Potion (2 Alchemy Reagent), Inner Light Potion (Greater Alchemy Reagent), Immortality Elixir (Master Alchemy Reagent), Crystal Storm Urn (Master Alchemy Reagent), Inferno Urn (Master Alchemy Reagent), Urn of Sun's Wrath (Master Alchemy Reagent), Umbral Urn (Master Alchemy Reagent), Maelstrom Urn (Master Alchemy Reagent)
- **Brazius**: Lich's Phylactery
- **Cornyx - Shop**: Molten Titanite Shard (Hollow's Remains; also Drops and scripted awards), Large Molten Titanite Shard (Soldier's Remains; also Drops and scripted awards), Molten Titanite Chunk (Knight's Remains; also Drops and scripted awards)
- **Cryomancer Ymir - Shop**: Lock of the Crossbreed
- **Drops and scripted awards**: Soul of the Watchdog (common/970 [Boss - Enraged beast]), Soul of the Dragonslayer Armour (common/970 [Boss - DSA]), Soul of the Master of the Depths (common/970 [Boss - ...]), Soul of the Frigid Wyvern (m35_00/20008100 lot 2410; also Drops and scripted awards), Soul of Lilianne (common/970 [Boss - Lilianne]), Soul of a Royal Darkwraith (m33_00/13305830 lot 2420), Soul of the Undead Legion (common/970 [Boss - Abyss Watchers]), Soul of the Consumed King (common/970 [Boss - Oceiros]), Soul of the Beheaded Knight (common/970 [Boss - Beheaded Knight]), Soul of Faraam the First Born (common/970 [Boss - Nameless King]), Soul of Archdruid Caimar (common/970 [Boss - Caimar]), Soul of a Greater Foe (m38_00/20005341 [Demon - Catacombs of Carthus]; also Drops and scripted awards), Soul of Euclus (common/970 [Boss - Euclus]), Master Alchemy Reagent (common/872 [Master Alchemist]), Skeleton Key (m33_00/20008100 lot 33700; also Drops and scripted awards), Kindled Cinders of the Lords (m34_01/20008100 [Boss - Soul of Cinder]; also Drops and scripted awards), Dark Miracle Tome of the Deep (m37_00/20008100 lot 12300003), Alchemist's Ashes (m34_01/20008100 [Gianni])
- **Edyrem - Shop**: Galvanic Titanite Shard (Hollow's Remains; also Halflight, Spears of the Church, Drops and scripted awards), Large Galvanic Titanite Shard (Soldier's Remains; also Halflight, Spears of the Church, Drops and scripted awards), Galvanic Titanite Chunk (Knight's Remains; also Halflight, Spears of the Church, Drops and scripted awards)
- **Greirat**: Large Metallic Titanite Shard (Soldier's Remains; also Clan of Giants, Watchdogs of Farron, Assassin's Brotherhood), Metallic Titanite Chunk (Knight's Remains; also Clan of Giants, Watchdogs of Farron, Assassin's Brotherhood)
- **Ground m30_00**: Alchemy Reagent (Fallen Wyvern (43 m); also Ground m30_00, Ground m37_00, Ground m38_00), Luck Elixir (Fallen Wyvern (63 m) NG+1 only; also Ground m31_00, Ground m35_00, Ground m40_00), Smoldering Stone (Fallen Wyvern (22 m); also Ground m33_00, Ground m34_01, Ground m38_00), Arcane Crystal (Fallen Wyvern (51 m); also Ground m33_00, Ground m34_01, Ground m37_00), Murky Sediment (Fallen Wyvern (58 m); also Ground m30_00, Ground m33_00, Ground m35_00), Sacred Idol (Lothric Castle Courtyard (65 m); also Ground m30_01, Ground m33_00, Ground m35_00), Bloody Coin (High Wall of Lothric (25 m); also Ground m30_01, Ground m31_00, Ground m33_00), Broken Manacle (High Wall of Lothric (21 m); also Ground m30_01, Ground m31_00, Ground m33_00), Storm Debris (High Wall of Lothric (96 m); also Ground m31_00, Ground m32_00, Ground m39_00), Glimmering Dust (High Wall of Lothric (37 m); also Ground m30_00, Ground m31_00, Ground m32_00), Divine Fragment (Fallen Wyvern (61 m); also Ground m32_00, Ground m37_00, Ground m39_00), Dark Miracle Tome of Londor (The Consumed King's Garden (218 m) chest)
- **Ground m30_01**: Chaos Remnant (Royal Treasure Room (31 m); also Ground m32_00, Ground m38_00, Ground m39_00), Divine Relic (Dragon Barracks (59 m); also Ground m30_01, Ground m34_01, Ground m35_00), Metallic Titanite Shard (Royal Treasure Room (29 m); also Greirat, Clan of Giants, Watchdogs of Farron), Knight's Remains (Royal Treasure Room (22 m); also Ground m34_01, Ground m37_00, Ground m39_00)
- **Ground m31_00**: Essence Shard (Dilapidated Bridge (81 m); also Ground m31_00, Ground m33_00, Ground m35_00), Holy Tome of Carim (Dilapidated Bridge (95 m)), Tome of Darkness (Undead Settlement (113 m) chest), Forossan Scroll (Dilapidated Bridge (131 m)), Earthen Geomancy Tome (Church of Sacrifices (123 m)), Tome of the Conclave (Undead Settlement (87 m)), Necromancer's Tome (Undead Settlement (44 m))
- **Ground m32_00**: Blooming Red Blossom (Great Belfry (92 m) NG+1 only; also Ground m39_00, Shrine Handmaid), Blue Blossom (Dragon-Kin Mausoleum (85 m); also Ground m37_00, Shrine Handmaid), White Blossom (Dragon-Kin Mausoleum (114 m); also Shrine Handmaid), Greater Alchemy Reagent (Dragon-Kin Courtyard (63 m); also Drops and scripted awards), Healing Potion (Dragon-Kin Mausoleum (84 m); also Ground m39_00, Aeden - Archives, Alchemist's Guild)
- **Ground m33_00**: Chaos Brightbug (Road of Sacrifices (35 m); also Ground m39_00, Stone-humped Hag, Alchemist's Guild), Tome of Dregs (Farron Keep Perimeter (63 m)), Blessed Lightning Tome (Road of Sacrifices (94 m)), Holy Tome of Mystery (Farron Keep (73 m))
- **Ground m34_01**: Smoke Bomb (Grand Archives (34 m); also Alchemist's Guild), Fleet-footed Potion (Grand Archives (83 m); also Ground m38_00, Alchemist's Guild), Crystal Brightbug (Grand Archives (41 m); also Ground m39_00, Stone-humped Hag, Alchemist's Guild), Large Crystal Titanite Shard (Grand Archives (76 m); also Orbeck - Shop, Olek, Brazius), Crystal Titanite Chunk (Grand Archives (51 m); also Orbeck - Shop, Olek, Brazius), Crystal Titanite Slab (Grand Archives (115 m) chest; also Orbeck - Shop, Olek, Brazius), Ebony Titanite Slab (Grand Archives (67 m) chest; also Ground m50_00, Karla - Shop, Vyasa - Shop), Molten Titanite Slab (Grand Archives (100 m); also Ground m50_00, Cornyx - Shop, Drops and scripted awards), Galvanic Titanite Slab (Grand Archives (113 m); also Edyrem - Shop, Halflight, Spears of the Church), Etched Titanite Slab (Grand Archives (70 m); also Irina - Shop, Morax - Shop, Volantis - Shop), Metallic Titanite Slab (Grand Archives (36 m); also Greirat, Clan of Giants, Watchdogs of Farron)
- **Ground m35_00**: Shadow Potion (Cathedral of the Deep (120 m); also Ground m39_00, Alchemist's Guild), Dark Miracle Tome of Blood (Rosaria's Bed Chamber (13 m)), Verdant Tome (Upper Cathedral (107 m))
- **Ground m37_00**: Magic Throwing Knife (Betrothal Chamber (33 m); also Alchemist's Guild), Frostfire Pine Resin (Distant Manor (17 m); also Shrine Handmaid - Mortician's Ashes, Alchemist's Guild), Blooming Blue Blossom (Central Irithyll (79 m); also Ground m51_00, Shrine Handmaid), Magic Urn (Central Irithyll (44 m); also Ground m39_00, Ground m40_00, Shrine Handmaid - Alchemist's Ashes), Dark Urn (Merchant's Caravan (52 m); also Ground m50_00, Shrine Handmaid - Alchemist's Ashes, Alchemist's Guild), Poison Urn (Central Irithyll (75 m); also Ground m39_00, Shrine Handmaid - Alchemist's Ashes, Alchemist's Guild), Crystal Urn (Distant Manor (76 m); also Alchemist's Guild), Abyssal Urn (Realm of Moonlight (96 m); also Ground m39_00, Ground m40_00, Alchemist's Guild), Glacial Urn (Irithyll Cathedral (53 m); also Alchemist's Guild), Essence Urn (Distant Manor (15 m); also Alchemist's Guild), Greed Elixir (Irithyll of the Boreal Valley (54 m); also Alchemist's Guild), Estus Elixir (Realm of Moonlight (28 m); also Alchemist's Guild), Agility Elixir (Central Irithyll (64 m); also Alchemist's Guild), Mind Elixir (Water Reserve (53 m); also Alchemist's Guild), Regeneration Elixir (Realm of Moonlight (50 m); also Alchemist's Guild), Shadow Brightbug (Anor Londo (49 m); also Ground m39_00, Ground m45_00, Stone-humped Hag), Frozen Tear (Central Irithyll (58 m); also Ground m37_00, Ground m45_00, Forlorn Dissenters), Lordran Lightning Tome (Realm of Moonlight (14 m)), Soldier's Remains (Merchant's Caravan (102 m); also Aeden - Irithyll, Aeden - Archives, Aeden - Ringed City), Holy Tome of the Righteous (Water Reserve (149 m) chest), Tome of Nature (Merchant's Caravan (34 m))
- **Ground m38_00**: Gravelord Relic (Catacombs of Carthus (38 m); also Ground m38_00, Minions of the Gravelord, Drops and scripted awards), Quelana Geomancy Tome (Chaos Citadel (47 m)), Grave Warden Cryomancy Tome (High Lord's Antechamber (48 m)), Oolacile Scroll (Smouldering Lake (89 m)), Tome of the Dead (Chaos Citadel (47 m))
- **Ground m39_00**: Blood Urn (Irithyll Dungeon (79 m); also Ground m45_00, Shrine Handmaid - Alchemist's Ashes, Alchemist's Guild), Mind Control Urn (Irithyll Dungeon (74 m); also Alchemist's Guild), Rejuvenation Potion (Irithyll Dungeon (50 m); also Aeden - Archives, Alchemist's Guild, Drops and scripted awards), Stamina Potion (Irithyll Dungeon (60 m); also Alchemist's Guild), Corrosive Urn (Profaned Labyrinth (24 m); also Alchemist's Guild), Fall Control Potion (Irithyll Dungeon (88 m); also Ground m40_00, Aeden - Archives, Alchemist's Guild), Inner Flame Potion (Irithyll Dungeon (46 m); also Ground m39_00, Alchemist's Guild), Petrifying Potion (Profaned Labyrinth (5 m); also Alchemist's Guild), Pale Brightbug (Profaned Labyrinth (8 m) chest; also Stone-humped Hag, Alchemist's Guild), Golden Brightbug (Profaned Labyrinth (8 m) chest; also Stone-humped Hag, Alchemist's Guild), Large Ebony Titanite Shard (Irithyll Dungeon (57 m); also Karla - Shop, Vyasa - Shop, Cryomancer Ymir - Shop), Dungeon Bridge Key (Irithyll Dungeon (50 m)), Forbidden Geomancy Tome (Profaned Capital (29 m)), Tome of Manus (Irithyll Dungeon (50 m)), Tempest Scroll (Irithyll Dungeon (89 m)), Tome of the Immortal (Profaned Labyrinth (107 m))
- **Ground m40_00**: Concussion Urn (Untended Graves (122 m); also Shrine Handmaid - Alchemist's Ashes, Alchemist's Guild)
- **Ground m45_00**: Frost Urn (Corvian Settlement (33 m); also Shrine Handmaid - Alchemist's Ashes, Alchemist's Guild), Frozen Cryomancy Tome (Champion's Grave (61 m))
- **Ground m50_00**: Scroll of Dusk (The Dreg Heap (33 m))
- **Ground m51_00**: Red Blossom (Mausoleum Lookout (70 m); also Shrine Handmaid), Champion's Remains (Ringed City Streets (77 m); also Drops and scripted awards)
- **Irina - Shop**: Etched Titanite Shard (Hollow's Remains; also Morax - Shop, Volantis - Shop, Drops and scripted awards), Large Etched Titanite Shard (Soldier's Remains; also Morax - Shop, Volantis - Shop, Drops and scripted awards), Etched Titanite Chunk (Knight's Remains; also Morax - Shop, Volantis - Shop, Drops and scripted awards)
- **Karla - Shop**: Rune of Severance, Ebony Titanite Shard (Hollow's Remains; also Vyasa - Shop, Cryomancer Ymir - Shop, Drops and scripted awards), Ebony Titanite Chunk (Knight's Remains; also Vyasa - Shop, Cryomancer Ymir - Shop, Drops and scripted awards)
- **Ludleth**: Fragment of the Abyss (also Drops and scripted awards)
- **Morax - Shop**: Rune of Disparity
- **Orbeck - Shop**: Grounding Crystal (also Darkmoon Faithful), Crystal Titanite Shard (Hollow's Remains; also Olek, Brazius, Drops and scripted awards)
- **Shrine Handmaid - Alchemist's Ashes**: Holy Urn (also Alchemist's Guild)
- **Shrine Handmaid - Dragon Chaser's Ashes**: Draconic Urn (also Alchemist's Guild)
- **Shrine Handmaid - Dreamchaser Ashes**: Stone Gem (also Drops and scripted awards), Air Gem (also Drops and scripted awards), Light Gem (also Drops and scripted awards), Essence Gem (also Drops and scripted awards), Luck Gem (also Drops and scripted awards), Divine Gem (also Drops and scripted awards), Grave Gem (also Drops and scripted awards)
- **Shrine Handmaid - Excrement-covered Ashes**: Corrupted Pine Resin (also Alchemist's Guild)
- **Shrine Handmaid - Grave Warden's Ashes**: Undeadslayer Potion (also Alchemist's Guild), Hollowslayer Potion (also Alchemist's Guild), Demonslayer Potion (also Alchemist's Guild), Abyssalslayer Potion (also Alchemist's Guild)
- **Shrine Handmaid - Mortician's Ashes**: Windswept Pine Resin (also Alchemist's Guild, Drops and scripted awards)
- **Shrine Handmaid - Paladin's Ashes**: Lloyd's Talisman (also Patches, Alchemist's Guild, Drops and scripted awards)
- **Shrine Handmaid - Prisoner Chief's Ashes**: Ailing Pine Resin (also Alchemist's Guild)
- **Shrine Handmaid**: Ritual Bloodletter, Ashen Pendant, Vulnerability Pendant, Impairing Pendant, Blooming White Blossom, Green Separation Crystal (also Olek, Brazius), Targeting Crystal (also Olek, Brazius)
- **Volantis - Shop**: Rune of Resubstantiation
