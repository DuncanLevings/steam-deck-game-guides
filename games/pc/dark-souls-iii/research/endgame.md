# Endgame: achievements, collections, covenants, cycles and farms

> **Correction 2026-12-31:** the Cemetery of Ash and the dark Untended Graves share one map file. In the dark version: Life Ring+3 (behind the throne) and Ring of Steel Protection+1 (behind the tower). In the ordinary one: Speckled Stoneplate Ring+1 (crystal lizard) and Wolf Ring+2 (outside the first arena). data/rings.json is right; places below for these four are not.

Edition: Dark Souls III on PC with Ashes of Ariandel and The Ringed City, unmodded. Written 2026-12-31.

Marks: **DATA** = decoded game files (`data.md`; look items up with `source-notes/tools/find.mjs`, raw lots and prices with `eg.mjs src "<name>"`). **FX** = darksouls3.wiki.fextralife.com, **MI** = movieinspired achievement guide, **GN** = gosunoob covenant page, **SN** = segmentnext pyromancy page, **ST** = Steam; all WEB and read through a page summariser. **INFERRED** = my reasoning. Prices and drop chances are DATA unless marked.

## 1. What shapes the route

1. **Three full playthroughs, each ended.** One for each ending, and 17 counted rings exist only from the third (section 3).
2. **The DLC adds no achievement.** No DLC boss, ring or spell counts (DATA). It is worth doing in NG anyway: Covetous Gold Serpent Ring+3 is the best farming ring and has no cycle gate.
3. **Six covenants must be ranked**: four to rank 2 (30 items), two to rank 1 (10 items). All can be farmed offline. This is the longest job: about 11 to 13 hours on average with good item discovery (section 9).
4. **Never consume a boss soul.** Fourteen trades give a counted ring or spell (section 8).
5. **Crystal Sage's soul: take the Rapier in NG, Crystal Hail in NG+.** The Rapier gives +50 item discovery for every farm.
6. **Soul of a Stray Demon: Boulder Heave one cycle, Havel's Ring another.** Both count.
7. **Sirris and Heysel pull apart.** Heysel's gesture needs a Pale Tongue offered before the Abyss Watchers; that offering ends Sirris's quest (`missables.md`, DATA). Use two cycles.
8. **Dark tomes (Deep, Londor) go to Karla, not Irina** (FX: they spoil Irina's quest). Both teach the same five miracles (DATA).
9. **Key items are lost between cycles** (FX): coals, tomes, scrolls and ashes. Buy a teacher's spells before finishing the cycle. Spells, rings, gestures, covenant ranks and Estus upgrades stay.

## 2. The 43 achievements

Steam lists 43 (ST), matching FX and MI. Exact names and texts belong in `coverage.json`; 31 of them are hidden on the Steam page. MI: all possible offline.

| Achievement | Needs | Where |
|---|---|---|
| The Dark Soul | The other 42 | |
| Embrace the Flame | Become a Host of Embers | Automatic early |
| Enkindle | Light a bonfire | Automatic |
| Iudex Gundyr, Vordt, Curse-rotted Greatwood, Crystal Sage, Deacons of the Deep, High Lord Wolnir, Pontiff Sulyvahn, Dancer, Dragonslayer Armour, Old Demon King, Oceiros, Champion Gundyr, Ancient Wyvern, Nameless King (14) | Beat the boss | `stages.md`. Greatwood, Old Demon King, Oceiros, Champion Gundyr, Wyvern and Nameless King are optional bosses |
| Lords of Cinder: Abyss Watchers, Yhorm the Giant, Aldrich, Lothric (4) | Beat the Lord | Story |
| Untended Graves; Archdragon Peak (2) | Reach the area | Past Oceiros; Path of the Dragon gesture |
| Covenant: Way of Blue, Blue Sentinels, Blade of the Darkmoon, Warrior of Sunlight, Mound-makers, Rosaria's Fingers, Watchdogs of Farron, Aldrich Faithful (8) | **Own the covenant item** | DATA: each is granted by the item's flag. No rank or equipping needed |
| To Link the First Flame; The End of Fire; The Usurpation of Fire (3) | The three endings | One per cycle |
| Supreme Weapon Reinforcement | Any weapon at maximum | +10: 12 shards, 12 large, 12 chunks, 1 slab. A +5 weapon costs 15 twinkling titanite or scales and 1 slab |
| Master of Infusion | All 15 infusions | Section 6 |
| Ultimate Bonfire | Burn 10 Undead Bone Shards | Section 7 |
| Ultimate Estus | Give Andre 11 Estus Shards | Section 7 |
| Master of Sorceries / Pyromancies / Miracles (3) | 34 / 26 / 35 counted spells | Section 5 |
| Master of Rings | 107 rings | Section 4 |
| Master of Expression | All gestures | Section 10 |

- Rarest on Steam (ST): The Dark Soul 5.2%, Rings 6.2%, Expression 6.3%, Miracles 6.7%, Pyromancies 7.1%, Sorceries 7.7%, Infusion 8.7%.
- A fourth ending (attack the Fire Keeper in the End of Fire scene) has no achievement (DATA: only three endings grant one).

## 3. Playthroughs: three is the minimum

Main evidence, all DATA:

| Reason | Cycles needed |
|---|---|
| The achievement marker is set on exactly 107 rings, 16 "+2" rings and Life Ring+3 among them. Sixteen ground rings (15 of the +2 rings plus Life Ring+3; see note) are switched off until two cycles are finished | **3** |
| Three endings grant three achievements and a cycle has one ending. No save restores are allowed | **3** |
| Soul of a Stray Demon: one per cycle, two counted items | 2 |
| Darkmoon Loyalty (Sirris) against Proper bow (Heysel, a tongue offered before the Abyss Watchers) | 2 |

- Note: Life Ring+2 is the one +2 ring that already appears in NG+. So 15 +2 rings and Life Ring+3 make the 16 of the third cycle.
- MI also says at least three. FX's guide says two; it doesn't account for the third-cycle rings, so **three stands**.
- The third cycle must reach every area that holds a third-cycle ring, Archdragon Peak and Untended Graves included, and must then be finished if it holds the third ending.
- Three cycles also cover every boss soul trade, since no soul has more than three.

**Suggested split (INFERRED):**

| Cycle | Ending | Do here |
|---|---|---|
| NG | The Usurpation of Fire or To Link the First Flame | Both DLCs, all infusions, all shop and tome spells, Estus and bone upgrades, one maximum weapon, Rapier, Gold Serpent+3, begin covenants. Sirris's quest |
| NG+ | A second one | 21 rings, Crystal Hail, the other Stray Demon item, Rosaria's 10 Tongues and Heysel, missed quests |
| NG++ | The last one | 16 rings, remaining souls, finish covenant ranks |

- The Usurpation needs Yoel, Yuria and Anri's line, the easiest to break. Trying it in NG leaves two more chances. `missables.md` owns the steps.
- **Sirris against Rosaria**: `missables.md` settles the trigger from DATA: **offering a tongue** ends her quest; respec and wearing the covenant item are safe. MI blames joining, one FX comment equipping. After Sirris is finished the ten tongues can be offered in the same cycle; only Heysel needs another one.

## 4. Rings: 107 count (DATA)

70 base + 20 "+1" + 16 "+2" + Life Ring+3. MI and FX agree on 107.

**Don't count:** covenant items, Chillbite Ring and the DLC's +3 rings (Chloranthy, Havel's, Favor, Steel Protection, Wolf, Gold Serpent, Silver Serpent, Evil Eye).

### Base rings (70)

| Source | Rings |
|---|---|
| Shrine Handmaid | Life (1,500, or burial gift), Priestess (Untended Graves Handmaid, 1,000), Lloyd's Shield (Paladin's Ashes), Wood Grain (Easterner's Ashes) |
| Firelink | Covetous Silver Serpent (chest), Estus (tower), Skull (kill Ludleth: `missables.md` says he comes back) |
| Undead Settlement | Chloranthy, Flame Stoneplate, Fire Clutch, Flynn's, Bloodbite, Hawk (giant archer) |
| Road, Farron Keep | Sage, Morne's, Lingering Dragoncrest and Great Swamp (great crabs) |
| Cathedral | Aldrich's Sapphire (Deep Accursed), Deep (deacon), Poisonbite, Lloyd's Sword |
| Catacombs, Smouldering Lake | Speckled Stoneplate, Witch's, Carthus Milkring, Carthus Bloodring, Knight Slayer's (Tsorig) |
| Irithyll, Anor Londo | Dark Stoneplate, Magic Clutch, Sun's First Born, Leo, Reversal, Sun Princess, Pontiff's Right Eye (beast), Aldrich's Ruby (Deep Accursed), Favor |
| Dungeon, Profaned Capital | Bellowing Dragoncrest, Cursebite, Dusk Crown, Covetous Gold Serpent, Dark Clutch (mimic) |
| High Wall, Consumed King's Garden | Magic Stoneplate (Consumed King's Knight), Dragonscale |
| Lothric Castle, Archives | Knight's, Red Tearstone; Fleshbite, Hunter's, Scholar |
| Untended Graves | Hornet, Ashen Estus |
| Archdragon Peak | Steel Protection, Thunder Stoneplate, Lightning Clutch, Calamity (Path of the Dragon gesture) |
| Boss souls | Pontiff's Left Eye (Vordt), Prisoner's Chain (Champion Gundyr), Havel's (Stray Demon) |
| People | Saint's (Irina, 300); Young Dragon and Slumbering Dragoncrest (Orbeck); Untrue White and Untrue Dark (Yuria); Evil Eye (Anri); Horsehoof (Patches); Farron (Hawkwood); Silvercat (Sirris); Blue Tearstone (Greirat) |
| Covenants | Darkmoon (10 Proofs), Obscuring (10 Tongues), Wolf (30 Swordgrass) |
| General | Ring of Sacrifice (several) |

Exact place of each: `find.mjs item "<name>" exact`.

### Second playthrough or later (21)

| Ring | Place (area DATA, detail FX) |
|---|---|
| Fleshbite+1 | High Wall: rooftop after Tower on the Wall |
| Wood Grain+1 | Consumed King's Garden map |
| Life+2 | Lothric Castle: ledge outside the back exit of the Pus of Man room |
| Dark Stoneplate+1 | Lothric Castle: balcony by the wyvern and Pus of Man room |
| Life+1 | Undead Settlement: behind Siegward's waiting spot at the Fire Demon |
| Poisonbite+1 | Undead Settlement: graveyard by the white birch |
| Havel's+1 | Archdragon Peak: by the Twinkling Dragon Torso Stone altar |
| Lingering Dragoncrest+1 | Below Crucifixion Woods, beside the great crab |
| Magic Stoneplate+1 | Farron Keep: from the bonfire toward the basilisks |
| Wolf+1 | Outside the Keep Ruins building |
| Sage+1 | Grand Archives: rafters |
| Evil Eye+1 | Cathedral: behind the altar before the Deacons |
| Chloranthy+1 | Irithyll: behind the pedestal of the Sun's First Born ring |
| Favor+1 | Pontiff Sulyvahn's room, upstairs |
| Gold Serpent+1 | Irithyll: dark room with a broken railing, toward Yorshka |
| Thunder Stoneplate+1 | Catacombs: pots near the Carthus Milkring |
| Bloodbite+1 | Smouldering Lake: by the ballista |
| Flame Stoneplate+1 | Profaned Capital: ledge over the toxic swamp |
| Silver Serpent+1 | Irithyll Dungeon: lift ledge |
| Steel Protection+1 | Firelink: behind the tower that needs the Tower Key |
| Speckled Stoneplate+1 | Untended Graves: arena of the first crystal lizard |

### Third playthrough or later (16)

| Ring | Place (area DATA, detail FX) |
|---|---|
| Evil Eye+2 | High Wall: behind a barrel after the second bonfire |
| Sage+2 | Consumed King's Garden: broken stairs past the lift |
| Thunder Stoneplate+2 | Lothric Castle: rooftop before Dragonslayer Armour |
| Silver Serpent+2 | Undead Settlement: shack roof behind Siegward's spot |
| Gold Serpent+2 | Archdragon Peak: stairway after the Nameless King |
| Dark Stoneplate+2 | Keep Ruins: behind the wall |
| Chloranthy+2 | Road of Sacrifices: past the wagon, ledge near the crow mage |
| Lingering Dragoncrest+2 | Grand Archives: ledge alcove around the dome |
| Favor+2 | Cathedral: behind an axe hollow near Cleansing Chapel |
| Havel's+2 | Irithyll: beam below the Prison Tower bonfire |
| Wood Grain+2 | Irithyll: near Distant Manor |
| Steel Protection+2 | Catacombs: drop onto a pillar |
| Flame Stoneplate+2 | Demon Ruins: illusory wall |
| Magic Stoneplate+2 | Profaned Capital: below the tower stairs |
| Life+3 | Firelink Shrine map: behind the throne |
| Wolf+2 | Untended Graves: behind the doors past Champion Gundyr (DATA: 36 m from his arena) |

- FX and ST report the ring achievement failing to appear with all rings owned. Reported cure: move rings into and out of the storage box, or drop and pick one up. **Never sell or discard a ring.**

## 5. Spells: 95 count

**Settled: the ten DLC spells don't count, and neither does Fire Whip as far as the game's own marker shows.** The spell group marker is on 34 sorceries, 26 pyromancies and 35 miracles (DATA).

- **DLC spells:** Frozen Weapon, Snap Freeze, Great Soul Dregs, Old Moonlight; Floating Chaos, Flame Fan, Seething Chaos; Way of White Corona, Projected Heal, Lightning Arrow. FX's lists (38, 30 and 38) minus these are 34, 27 and 35. That equals the marker counts except for one pyromancy.
- **Fire Whip:** the odd one. SN and MI list 27 pyromancies with it; DATA marks 26 without it. No page says it was tested. **Buy it** (Karla, 10,000 with the Quelana tome): the cost is small and covers both readings.
- Owning a spell is enough; stat needs don't matter (INFERRED from "acquire"). ST and FX: if an achievement fails to appear, move the spells into storage, quit, then take them out.
- One copy per teacher per cycle. Buying everything from the four teachers and Heal Aid costs about 319,000 souls (Orbeck 104,000, Cornyx 64,500, Karla 111,000 with the five dark miracles and Fire Whip, Irina 39,000 without them, Heal Aid 500).
- If a teacher dies or leaves, bring their ashes to the Handmaid; she sells their stock.

### Sorceries (34)

| Source | Spells |
|---|---|
| Orbeck, no scroll | Farron Dart 500, Soul Arrow 1,000, Great Soul Arrow 3,000, Heavy Soul Arrow 2,000, Great Heavy Soul Arrow 4,000, Magic Weapon 3,000, Magic Shield 3,000, Soul Greatsword 5,000, Farron Flashsword 3,000, Spook 2,000, Aural Decoy 2,000, Pestilent Mist 1,000 (own unlock flag) |
| Orbeck, Sage's Scroll (Farron Keep) | Great Farron Dart 2,000, Farron Hail 5,000 |
| Orbeck, Golden Scroll (Farron Keep) | Cast Light 1,000, Repair 2,000, Hidden Weapon 1,500, Hidden Body 3,000, Twisted Wall of Light 6,000 |
| Orbeck, Logan's Scroll (a sorcerer in the Profaned Capital map) | Homing Soulmass 6,000, Soul Spear 5,000 |
| Orbeck, Crystal Scroll (Crystal Sage in the Archives) | Homing Crystal Soulmass 18,000, Crystal Soul Spear 15,000, Crystal Magic Weapon 10,000 |
| Karla | Affinity 15,000, Dark Edge 8,000 |
| World | Great Magic Weapon (near Farron Keep Perimeter), Great Magic Shield (Irithyll Dungeon map), Soul Stream (Archives, hidden room) |
| Quest | Chameleon (the assassin in Irithyll, Anri's line) |
| Boss souls | Crystal Hail (Sage), Deep Soul (Deacons), White Dragon Breath (Oceiros) |
| Covenant | Great Deep Soul (Aldrich Faithful, 10 Dregs) |

Orbeck needs 10 Intelligence to recruit (MI) and leaves after several boss defeats without a scroll: `missables.md`.

### Pyromancies (26, plus Fire Whip)

| Source | Spells |
|---|---|
| Cornyx, no tome | Fireball 1,000, Fire Surge 1,000, Great Combustion 3,000, Flash Sweat 1,500 |
| Cornyx, Great Swamp Tome (Farron Keep map) | Fire Orb 3,000, Bursting Fireball 5,000, Poison Mist 2,000, Profuse Sweat 2,000 |
| Cornyx, Carthus Tome (Catacombs) | Acid Surge 6,000, Carthus Flame Arc 10,000, Carthus Beacon 8,000 |
| Cornyx, Izalith Tome (Smouldering Lake) | Great Chaos Fire Orb 10,000, Chaos Storm 12,000 |
| Karla, Quelana Tome (Demon Ruins) | Firestorm 15,000, Rapport 7,000, *Fire Whip 10,000* |
| Karla, Grave Warden Tome (Catacombs map, beside Wolnir) | Black Flame 10,000, Black Fire Orb 10,000 |
| World | Toxic Mist and Sacred Flame (Smouldering Lake), Iron Flesh (Farron Keep), Power Within (Archives, hidden wall), Profaned Flame (Dungeon or Profaned Capital map) |
| Boss souls | Black Serpent (Wolnir), Chaos Bed Vestiges (Old Demon King), Boulder Heave (Stray Demon) |
| Covenant | Warmth (Mound-makers, 30 Shackles) |

### Miracles (35)

| Source | Spells |
|---|---|
| Handmaid | Heal Aid 500 |
| Irina, no tome | Heal 1,000, Replenishment 1,000, Caressing Tears 1,500, Homeward 3,000 |
| Irina, Tome of Carim (Road of Sacrifices) | Force 1,000, Med Heal 3,500, Tears of Denial 10,000 |
| Irina, Tome of Lothric (Lothric Castle) | Bountiful Light 5,000, Magic Barrier 5,000, Blessed Weapon 8,000 |
| Karla, Deep Tome (Cathedral mimic) | Gnaw 2,000, Deep Protection 4,000 |
| Karla, Londor Tome (Yuria sells it for 50) | Dead Again 5,000, Dark Blade 10,000, Vow of Silence 15,000 |
| World | Seek Guidance (Cathedral), Atonement and Lightning Spear (Farron Keep), Great Heal (Irithyll), Dorhys' Gnawing (Irithyll: evangelist behind an illusory wall), Lightning Blade and Wrath of the Gods (Dungeon, Profaned Capital), Lightning Stake (giant worm, Smouldering Lake), Great Magic Barrier (Archdragon Peak), Divine Pillars of Light (Archives) |
| Quest | Emit Force (Siegward, Irithyll kitchen) |
| Boss souls | Soothing Sunlight (Dancer), Lifehunt Scythe (Aldrich), Lightning Storm (Nameless King), Sunlight Spear (Lords), Bountiful Sunlight (Rosaria, through Leonhard) |
| Covenants | Sacred Oath (10 Medals), Great Lightning Spear (30 Medals), Darkmoon Blade (30 Proofs) |

## 6. Infusions: 15, all possible in NG without farming

| Coal | Opens | Coal's place (DATA) |
|---|---|---|
| None | Refined, Raw, Fire | |
| Farron Coal | Heavy, Sharp, Poison | Farron Keep map, 24 m from the Farron Keep bonfire, 14 m higher |
| Sage's Coal | Crystal, Blessed, Deep | Farron Keep swamp |
| Giant's Coal | Lightning, Simple, Chaos | Anor Londo |
| Profaned Coal | Dark, Blood, Hollow | Irithyll Dungeon, 30 m below the bonfire |

One guaranteed base-game gem of each (DATA; "lizard" = event lot, crystal lizard INFERRED):

| Gem | Place | Gem | Place |
|---|---|---|---|
| Heavy | Undead Settlement lizard, or Hawkwood | Lightning | Irithyll; Archdragon Peak |
| Sharp | Undead Settlement lizard; Catacombs | Simple | Irithyll lizard; Irithyll Dungeon |
| Refined | High Wall event; Lothric Castle | Chaos | Smouldering Lake, two |
| Raw | High Wall lizard; Lothric Castle | Dark | Garden side of the High Wall map; Catacombs |
| Fire | Undead Settlement; burial gift | Blood | Irithyll |
| Poison | Farron Keep; Profaned Capital | Hollow | Farron Keep; Archives |
| Crystal | Farron Keep and Archives lizards | Deep | Cathedral; Irithyll |
| Blessed | Cathedral; Archives | | |

- Andre needs the coal in the same cycle. Do all 15 in NG: a player reported (ST) that infusions spread over cycles didn't unlock it.
- One cheap weapon can take all 15 in turn (INFERRED: a new infusion replaces the old one). Shriving Stones aren't needed.
- **Keep one gem of every kind** until its infusion is done.

## 7. Estus, bones, titanite

- **11 Estus Shards, all in the base game** (DATA): High Wall (1 on the ground, 1 by event 20005525), Undead Settlement, Road of Sacrifices, Farron Keep, Cathedral, Smouldering Lake, Irithyll Dungeon (mimic), Anor Londo (chest), Archives, Firelink rafters (Tower Key). 15 flasks in total (FX).
- **10 Undead Bone Shards, all in the base game** (DATA): Undead Settlement, Cathedral, Farron Keep near the Old Wolf, Catacombs, Smouldering Lake 2, Irithyll, Profaned Capital (the Stretch out corpse), Lothric Castle, Archives.
- Both sets finish at the Archives, near the end of NG, and carry over.
- **Titanite Slabs, base game per cycle: 8** (DATA): Lothric Castle 1, Archdragon Peak 2, Archives chest 1, Archives trio of knights 1, Siegward 1, Firelink crow trade 1, Handmaid 1 for 30,000 (its unlock isn't decoded). The DLCs add more; FX counts 15 per run. The achievement needs one.

## 8. Boss souls: 48 trades with Ludleth

He needs the Transposing Kiln from the Curse-rotted Greatwood. One soul per boss per cycle. **Bold = counts for an achievement.**

| Soul | Trades (souls) |
|---|---|
| Vordt | **Pontiff's Left Eye** 0; Vordt's Great Hammer 0 |
| Curse-rotted Greatwood | Hollowslayer Greatsword 1,000; Arstor's Spear 1,000 |
| Crystal Sage | **Crystal Hail** 1,500; Crystal Sage's Rapier 0 |
| Deacons | **Deep Soul** 0; Cleric's Candlestick 0 |
| Abyss Watchers | Farron Greatsword 0; Wolf Knight's Greatsword 10,000 |
| Wolnir | **Black Serpent** 0; Wolnir's Holy Sword 0 |
| Old Demon King | **Chaos Bed Vestiges** 5,000; Old King's Great Hammer 0 |
| Pontiff Sulyvahn | Greatsword of Judgment 3,000; Profaned Greatsword 3,000 |
| Aldrich | **Lifehunt Scythe** 5,000; Darkmoon Longbow 5,000 |
| Yhorm | Yhorm's Great Machete 0; Yhorm's Greatshield 0 |
| Dancer | **Soothing Sunlight** 5,000; Dancer's Enchanted Swords 0 |
| Dragonslayer Armour | Dragonslayer Greataxe 0; Dragonslayer Greatshield 0 |
| Oceiros | **White Dragon Breath** 10,000; Moonlight Greatsword 10,000 |
| Champion Gundyr | **Prisoner's Chain** 0; Gundyr's Halberd 0 |
| Nameless King | **Lightning Storm** 5,000; Dragonslayer Swordspear 10,000; Storm Curved Sword 5,000 |
| Twin Princes | Lorian's Greatsword 0; Lothric's Holy Sword 5,000 (both make the Twin Princes' Greatsword) |
| Soul of the Lords | **Sunlight Spear** 10,000; Firelink Greatsword 15,000 |
| Rosaria | **Bountiful Sunlight** 0 |
| Stray Demon | **Boulder Heave** 0; **Havel's Ring** 5,000 |
| Demon (Catacombs map) | Demon's Greataxe 0; Demon's Fist 0 |
| DLC: Friede | Friede's Great Scythe 10,000; Rose of Ariandel 3,000 |
| DLC: Demon Prince | Demon's Scar 10,000; Seething Chaos 10,000 |
| DLC: Midir | Frayed Blade 5,000; Old Moonlight 15,000 |
| DLC: Gael | Gael's Greatsword 20,000; Repeating Crossbow 5,000 |

- Counted: 11 spells and 3 rings, 14 trades. All 48 cost 192,500 souls and need three cycles.
- Two cycles are enough for the counted ones.

## 9. Covenants and farms

### Rank amounts: 10 and 30

FX gives 10 items for rank 1 and 30 for rank 2 for every covenant; GN gives the same with each reward. The game tables don't hold the amounts. 30 is a running total: FX, page Warrior of Sunlight (INFERRED for the other covenants).

| Covenant | Offering, to whom | 10 | 30 | Needed for achievements |
|---|---|---|---|---|
| Warrior of Sunlight | Sunlight Medal, altar in Lothric Castle | **Sacred Oath** | **Great Lightning Spear** | **30** |
| Blue Sentinels, Blade of the Darkmoon (shared) | Proof of a Concord Kept, Yorshka | **Darkmoon Ring** | **Darkmoon Blade** | **30** |
| Mound-makers | Vertebra Shackle, altar in the pit below the Undead Settlement | Bloodlust | **Warmth** | **30** |
| Watchdogs of Farron | Wolf's Blood Swordgrass, Old Wolf | Old Wolf Curved Sword | **Wolf Ring** and Wolf Knight's Greatshield | **30** |
| Aldrich Faithful | Human Dregs, Archdeacon McDonnell | **Great Deep Soul** | Archdeacon's Great Staff | **10** |
| Rosaria's Fingers | Pale Tongue, Rosaria | **Obscuring Ring** | Man-grub's Staff | **10** |
| Spears of the Church (DLC) | Filianore's Spear Ornament | Young Grass Dew | Divine Spear Fragment | 0 |
| Way of Blue | None | - | - | 0 |

- `data.md` lists these rewards in lot order, which is not rank order. The order above is GN's; FX's spell pages agree for the medals, Proofs, Warmth and Great Deep Soul.
- **There are no Ears in this game**; that is Dark Souls 1. The blue covenants use Proofs.
- Ranks and offerings carry over (FX), so the farm can be split over cycles.
- Killing Yorshka gives only her chime, so there is no shortcut to the Darkmoon rewards (DATA).

### Item discovery

Formula (FX, matching the DATA discovery bit): chance = w x D/100 ÷ (w x D/100 + the other weights). It is read when the enemy **dies**, not when you loot.

| Source | Discovery |
|---|---|
| Base, plus Luck | 100 + 1 per point |
| Covetous Gold Serpent Ring, +1, +2, +3 | +50, +75, +100, **+115** (Ringed City, any cycle) |
| Crystal Sage's Rapier | +50 while equipped; a second one adds 50 more |
| Symbol of Avarice (head) | +100, drains HP. 5% from each mimic |
| Rusted Coin / Rusted Gold Coin | +50 / +100 for a short time (about a minute, FX unclear). Patches sells Rusted Coins without limit; gold coins are few |

Useful totals with 10 Luck: ring+3 only **225**; with Rapier **275**; with Symbol of Avarice **375**; with a gold coin **475**. Theoretical ceiling with 99 Luck and two Rapiers: FX prints 614, but its own values add up to 614 only if the base 100 is included (514 + 100), which fits.

### Farms, recomputed

Fixed pickups per cycle (DATA): Medal 1, Proof 2, Shackle 1, Swordgrass 1, Dregs 1, Tongues 3. "Kills" = average still needed after those pickups in three cycles.

| Item | Enemy, base chance | Chance at 275 / 375 / 475 | Kills at 275 / 375 / 475 |
|---|---|---|---|
| Sunlight Medal (30) | Lothric Knights, Lothric Castle, 2% | 5.3 / 7.1 / 8.8% | 510 / 380 / 305 |
| Proof (30) | Silver Knights, Anor Londo, 1% | 2.7 / 3.7 / 4.6% | 890 / 660 / 525 |
| Vertebra Shackle (30) | Carthus skeletons, Catacombs, 1% (they also drop Embers) | 2.6 / 3.4 / 4.1% | 1,050 / 800 / 655 |
| Swordgrass (30) | Ghrus, Farron Keep: most 1%, five 2% | 2.7 / 3.7 / 4.6% (double for the 2% ones) | 1,000 / 740 / 590; less where a 2% ghru is in the loop |
| Human Dregs (10) | Deacons, Anor Londo: nine 1%, eight 2% | mixed 4.0 / 5.4 / 6.8% | 175 / 130 / 105 |
| Pale Tongue (10) | Darkwraiths, 5% | 12.6 / 16.5 / 20% | 8 / 6 / 5 for the one left |

| Item | Loop | Kills a minute | Average time at 375 |
|---|---|---|---|
| Medal | Lothric Castle bonfire; the nearest knight is 18 m away | 3 to 4 (ST, a sorcerer) | 1.6 to 2.1 h |
| Proof | Anor Londo bonfire; the knights near it, rest, repeat | about 3.3 (35 to 40 s per loop) | about 3.3 h |
| Shackle | First Catacombs bonfire; skeletons nearby | 3 to 4 (INFERRED) | 3.3 to 4.4 h |
| Swordgrass | Keep Ruins bonfire; ghrus on the bridge. A 2% ghru stands 17 m away | 4 to 6 (INFERRED; ST best case 12) | 2 to 3 h |
| Dregs | Pontiff's bonfire and the lift to the deacons' hall | 4 to 5 (INFERRED) | about 0.5 h |
| Tongue | Farron Keep Perimeter; two Darkwraiths | 1 to 2 | under 10 min; over 1 h if all ten must drop |

- **Total: about 11 to 13 hours on average at 375**, about a third more at 275. Luck varies: one player in ten needs roughly 25% more kills than the average (INFERRED).
- Farming all of it in NG costs the later pickups: the four 30-item sets then need 10 to 22% more kills. Best plan: farm at the end of each cycle, or do the bulk in NG after Gold Serpent+3 and finish later.
- Other routes: Dregs also drop in the Dreg Heap, at only 0.1 to 1% (DATA). Tongues are also the respec fee, so don't spend them before the ten are offered.
- Event lots give 2 Tongues or 2 Proofs (common event 9570) and 1 Shackle (Undead Settlement event 13105173). FX ties the Shackle to Hodrick's invasion, which needs an ember. The conditions aren't decoded; only the Shackle is counted above.
- Human invasions and co-op are the online way and are never needed.

Optional: 20 more Dregs (Archdeacon's Great Staff) are about 370 kills at 375; 20 more Tongues (Man-grub's Staff) about 120.

## 10. Gestures: 33

Seven are known from the start: Point forward, Point up, Point down, Wave, Bow, Jump for joy, Joy. The achievement checks the **other 26** (DATA event 6099).

| Gesture | Source (DATA; condition FX or MI) |
|---|---|
| Rest | First bonfire |
| Welcome | Cornyx |
| Hurrah! | Andre, talk twice |
| Beckon | Yoel |
| Call over | Firelink crow, trade a Homeward Bone |
| Collapse | Hawkwood |
| Applause | Leonhard |
| Prayer | Irina |
| Silent Ally | Orbeck: buy Aural Decoy, Farron Flashsword, Pestilent Mist and Spook |
| Curl up | Greirat |
| Patches Squat, Prostration | Patches: talk; and refuse to forgive him |
| Toast, Sleep | Siegward, after the Fire Demon or in the Irithyll kitchen |
| Rejoice | Siegward, give his armour back at the Cathedral well |
| Quiet Resolve | Anri, Church of Yorshka |
| Dignified bow | Yuria |
| Darkmoon Loyalty | Sirris at Firelink |
| Legion Etiquette | Old Wolf of Farron |
| Praise the Sun | Altar of Sunlight |
| Path of the Dragon | Corpse past Oceiros |
| Stretch out | Corpse in the Profaned Capital |
| My thanks! | Knight Slayer Tsorig, Smouldering Lake: beat him or fall to him |
| By my sword | Summon Black Hand Gotthard: before the Abyss Watchers or Pontiff |
| Duel bow | Summon Londor Pale Shade: needs five Dark Sigils and Yuria friendly |
| Proper bow | Summon Yellowfinger Heysel in Farron Keep: needs a Pale Tongue offered to Rosaria first |

- The last three need the ember state and the area's boss alive. A missed one waits a cycle.
- Heysel and Sirris need opposite treatment of Rosaria: use different cycles (section 3).

## 11. Unique weapons and shields (optional collection)

177 weapons, shields and catalysts have only one-time sources (DATA: no repeatable drop and no unlimited shop row). 32 of them are the boss soul weapons in section 8. The rest, by area:

| Area | Items |
|---|---|
| Cemetery, Firelink, Untended Graves | Uchigatana, Darkdrift, Blacksmith Hammer, Chaos Blade, Black Knight Glaive, East-West Shield, Hawkwood's Shield, Sunset Shield |
| High Wall, Garden | Broadsword, Mail Breaker, Rapier, Club, Lucerne, Claw, Battle Axe (mimic), Astora Straight Sword, Silver Eagle Kite Shield |
| Undead Settlement | Reinforced Club, Large Club, Partizan, Great Scythe, Red Hilted Halberd, Caestus, Whip, Spotted Whip, Irithyll Straight Sword (event), Saint's Talisman, Sunless Talisman, Morne's Great Hammer, Moaning Shield, Pierce Shield, and seven shields: Caduceus Round, Red and White Round, Plank, Blue Wooden, Wargod Wooden, Dragon Crest, Hand Axe also here |
| Road, Farron Keep | Greatsword, Brigand Axe, Brigand Twindaggers, Sellsword Twinblades, Exile Greatsword, Butcher Knife, Great Club, Heretic's Staff, Sunlight Talisman, Black Bow of Pharis, Golden Falcon, Grass Crest, Stone Parma, Twin Dragon, Llewellyn Shield, Heysel Pick, Manikin Claws |
| Cathedral | Executioner's Greatsword, Astora Greatsword, Notched Whip, Drang Hammers, Curse Ward Greatshield, Spider Shield, Barbed Straight Sword, Spiked Shield, Saint Bident, Saint-tree Bellvine, Crest Shield |
| Catacombs, Smouldering Lake | Black Knight Sword, Izalith Staff, White Hair Talisman, Dragonrider Bow, Shield of Want, Black Blade (mimic), Fume Ultra Greatsword, Black Iron Greatshield |
| Irithyll, Anor Londo | Smough's Great Hammer, Yorshka's Spear, Yorshka's Chime, Drang Twinspears, Golden Ritual Spear (mimic), Painting Guardian's Curved Sword, Witchtree Branch, Crescent Moon Sword, Dragonslayer's Axe, Anri's Straight Sword |
| Dungeon, Profaned Capital | Pickaxe, Onislayer Greatbow, Court Sorcerer's Staff, Greatshield of Glory, Murakumo, Eleonora |
| Lothric Castle, Archives | Greatlance, Caitha's Chime, Sniper Crossbow, Sacred Bloom Shield, Spirit Tree Crest Shield, Sunlight Straight Sword (mimic), Irithyll Rapier; Witch's Locks, Sage's Crystal Staff, Onikiri and Ubadachi, Golden Wing Crest Shield, Crystal Chime, Avelyn, Gotthard Twinswords |
| Archdragon Peak | Dragon Tooth, Havel's Greatshield, Ancient Dragon Greatshield, Ricard's Rapier, Drakeblood Greatsword, Dragonslayer Spear |
| Shops, one copy | Washing Pole, Shotel, Splitleaf Greatsword, Dark Hand |
| Painted World | Follower Sabre, Javelin, Shield and Torch, Millwood Battle Axe and Greatbow, Earth Seeker, Quakestone Hammer, Crow Talons, Crow Quills, Pyromancer's Parting Flame, Ethereal Oak Shield, Onyx Blade, Valorheart |
| Dreg Heap, Ringed City | Aquamarine Dagger, Murky Hand Scythe, Murky Longstaff, Harald Curved Greatsword, Lothric War Banner, Giant Door Shield; Ringed Knight Straight Sword, Spear and Paired Greatswords, Preacher's Right Arm, White Birch Bow, Dragonhead Shield, Dragonhead Greatshield, Ledo's Great Hammer, Crucifix of the Mad King, Sacred Chime of Filianore |

- Covenant rewards on top: Bloodlust, Old Wolf Curved Sword, Wolf Knight's Greatshield, Archdeacon's Great Staff, Man-grub's Staff.
- Named people's weapons usually need their death or the end of their quest. Mark those as a choice, not a loss.
- Everything else drops again or is sold without limit. Slow examples: Black Knight, Pontiff Knight and Lothric Knight gear 4% per piece before discovery.
- An achievement never needs this list.

## 12. Proposed 100% checklist

| Group | Count | Required |
|---|---|---|
| Achievements | 43 | Yes |
| Endings | 3 (+1 without an achievement, optional) | Yes |
| Bosses, base game | 19 (18 have an achievement; Soul of Cinder is part of the endings) | Yes |
| Bosses, DLC | 6: Friede, Gravetender, Demon Prince, Halflight, Midir, Gael | Guide's 100%, no achievement |
| Rings | 107: 70 base, 21 from NG+, 16 from NG++ | Yes |
| Rings, DLC | 9 | Optional |
| Sorceries | 34 | Yes |
| Pyromancies | 26 + Fire Whip | Yes |
| Miracles | 35 | Yes |
| Spells, DLC | 10 | Optional |
| Gestures | 26 to learn (33 in all) | Yes |
| Infusions | 15 | Yes |
| Estus Shards / Undead Bone Shards | 11 / 10 | Yes |
| Covenant items | 8 (+ Spears of the Church) | Yes |
| Covenant ranks | 4 at 30, 2 at 10 | Yes, through spells and rings |
| Weapon at maximum | 1 | Yes |
| Boss soul trades | 14 counted, 48 in all | 14 yes, 34 optional |
| Unique weapons and shields | 177 + 5 covenant rewards | Optional |

Checklists for the app: rings (three groups by cycle), spells (three schools by teacher), gestures, infusions with gem and coal, shards and bones by area, covenant counters, boss soul trades by cycle.

## 13. Conflicts

| Point | Sides | Used here |
|---|---|---|
| Playthroughs | FX 2; MI 3; DATA rings and endings 3 | **3** |
| Pyromancies | SN, MI 27 with Fire Whip; DATA 26 | Buy all 27 |
| Life Ring+2 | FX: third cycle; DATA and MI: second | **Second** |
| Rank order of rewards | `data.md` lot order; GN and FX rank order | GN and FX |
| What ends Sirris's quest | Joining (MI); equipping (one FX comment); offering tongues (FX, DATA) | **Offering** |

## 14. Unknown

- **Whether Fire Whip is really unneeded.** Tried the marker, FX, SN, MI, GamerGuides and two searches. No player test found. Buying it removes the risk.
- **Conditions of event 9570** (2 Tongues or 2 Proofs).
- **How long coins last**, and whether Rusted and Gold Coins add together.
- **Kill rates** marked INFERRED weren't timed by anyone I found.
- **Pestilent Mist's unlock flag** at Orbeck (70000200) and the Handmaid's slab flag (9210).
- **When the Grand Archives Key appears** at the Archives door.
- **Infusion achievement across cycles**: one ST report, nothing against it.

## Correction (2026-12-31): shackle farming time
The 3.3 to 4.4 hours for all shackles assumed 3 to 4 kills a minute. The guide now uses about 2.4 minutes a round of six (phases 65 and 88): about 110 minutes for the first nine, about 4 hours for the 20 after that. Both are estimates.
