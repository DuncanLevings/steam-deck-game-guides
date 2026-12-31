# Dark Souls III data (PC install, unmodded, both DLCs)

Everything here is DATA unless marked WEB or INFERRED. Tables marked "generated" come from the tools below.

## Tools (source-notes/tools)

Run from the repo root, in this order after `base.mjs`: `world.mjs`, `talk.mjs`, `items.mjs`, `bosses.mjs`. Output is in `source-notes/data/van/`. Each takes a few seconds.

| Tool | Output or use |
|---|---|
| reg.mjs, ebl.mjs, base.mjs | Archive readers, texts, raw tables |
| maps.mjs, lib.mjs | Map list, shared table readers and area names |
| world.mjs | world.json (enemies, treasures, objects, regions, bonfires after items.mjs), events.json (every event instruction), awards.json (item lots, boss defeats, achievements) |
| talk.mjs | talk.json (dialogue commands with literal arguments), talk-ints.json (numbers each dialogue file mentions) |
| items.mjs | items.json: every source per item; lots-unreached.json: lots with no source found |
| bosses.mjs | bosses.json |
| peek.mjs | Hex, integer and float dump of a row: `peek.mjs NpcParam:224000` |
| find.mjs | `item "<name>" [exact]`, `map m31`, `npc "<name or id>"`, `flag <id>`, `weapon "<name>"`, `spell "<name>"`, `class` |

Reading find.mjs:
- "near X (40 m, -8 high)" is straight-line distance to the closest bonfire on the same map file. It is not a walking distance and the bonfire can be in another section.
- One map file can hold several areas: m30_00 has High Wall and Consumed King's Garden, m33 Road of Sacrifices and Farron Keep, m37 Irithyll and Anor Londo, m38 Catacombs and Smouldering Lake, m39 Dungeon and Profaned Capital, m40 Cemetery, Firelink and Untended Graves. m36_00 has no bonfire and holds a copy of Oceiros; treat its rows as unused (INFERRED).
- "talk" rows are number matches in a dialogue file: strong evidence of who, not of the condition. "drop ... 100% once" on a named character means killing them.
- Drop chances are the lot's base weights before item discovery. Several placements of one enemy type are listed as "count placed", and some appear only in quest states.
- An npc or flag condition is not decoded into words. Use `flag <id>` to see where it is set.

## Validated columns

| Table | Offsets (hex) | Checked against |
|---|---|---|
| ItemLotParam | item 00+4n, type 20+4n, weight 40+2n, flag 60+4n and 80, amount 8a+n, discovery bits 92 | Boss soul lots (event 970 pairs boss flag and soul), Estus Shard and Life Ring placements, Proof of a Concord Kept 1%. Discovery bits: INFERRED |
| ShopLineupParam | item 00, price 04 (-1 = item's own price), material 08, stock flag 0c, unlock flag 10, stock 14, kind 17, price factor 20 | Ember 2,500, Life Ring 1,500, Soul Arrow 1,000 at the teachers; stock 1 on every spell |
| Item prices | weapon 22c, armour 128, ring 40, goods 70 | Dagger 300, Long Sword 1,000, Estoc 3,000, Uchigatana 5,000; Ember 2,000, Titanite Shard 800, Homeward Bone 500; Life Ring 1,500. Armour: only plausibility across 149 shop pieces |
| NpcParam | name 08, health 20, souls 28, lot 2c-40, area effect 54, NG+ effect 68, poison/toxic/bleed/curse 104-10a, absorption 19c-1b8 (standard, slash, strike, thrust, magic, fire, lightning, dark), frost 1d8 | Health, souls, all 8 absorptions and resistance words for Vordt, Nameless King, King of the Storm, Pontiff, Dancer (WEB: Fextralife pages). 999 = immune |
| SpEffectParam | health 10, attack 48-54, defence 68-74, souls f4 | The NG and NG+ health of the same five bosses, exact to the point; NG+ souls of Vordt, Nameless King, Pontiff, Dancer |
| GameAreaParam | boss souls 00 | Vordt 3,000, Pontiff 28,000, Dancer 60,000, Nameless King 80,000 |
| ClearCountCorrectParam | health 00 (extra factor on top of NG+) | Vordt NG+2 4,560 = 4,146 x 1.10, NG+3 x 1.15, NG+4 x 1.20, up to NG+7 x 1.40 |
| EquipParamWeapon | weight 0c, scaling 20-2c, material set 58, attack c4-ca and 188 (dark), needs ee-f1 | Long Sword, Claymore, Uchigatana, Moonlight Greatsword (remembered values, not re-read on the web); dark on Dark Claymore only |
| Magic | FP 0c, slots 1d, int 1e, faith 1f | Soul Arrow 7/10, Soul Spear 32/32, Crystal Soul Spear 48 int, Sunlight Spear 40 faith (remembered) |
| CharaInitParam | rows 3000-3009, level c0, vig att end str dex int fth luck c2-c9, vit cb | All ten classes match WEB (Fextralife) |
| CalcCorrectGraph | stat steps 00-10, results 14-24 | Row 100 health: vigor 27 = 1,000, 50 = 1,300, 99 = 1,400. Row 101 FP: attunement 35 = 280, 60 = 350, 99 = 450 |
| EquipParamAccessory | achievement group 47 (13 = counts) | Splits exactly 107 rings from the covenant items, DLC rings and +3 DLC rings |
| EquipParamGoods | spell group 32 (10 sorcery, 11 pyromancy, 12 miracle, 255 none) | 34 / 26 / 35, and 11 are left out: ten DLC spells and Fire Whip (counts not compared with a guide) |

Partly read: ReinforceParamWeapon (standard damage factor at 00: +1 = 1.10, +10 = 2.00; scaling factors around 1c). EquipParamProtector defences, poise and weapon skill values: not decoded.

## Facts that shape the route

### Rings: the third playthrough is required
- 107 rings count (group 13). They include every base ring, every +1 and +2 version **and Life Ring+3**. Not counted: covenant items, all other +3 rings, Chillbite Ring (all DLC).
- 37 ground rings are switched off by one shared event (common_func 20005523) until enough playthroughs are finished. "NG+" = second playthrough or later, "NG+2" = third or later. So the ring achievement needs a third playthrough, and most +1 and +2 rings cannot be found earlier. The +3 rings in the DLC have no gate.

Second playthrough or later (generated):

| Ring | Map | Position |
|---|---|---|
| Fleshbite Ring+1 | m30_00 | High Wall of Lothric (65 m, -26 high) |
| Wood Grain Ring+1 | m30_00 | Dancer of the Boreal Valley (80 m, -35 high) |
| Life Ring+2 | m30_01 | Lothric Castle (39 m, +32 high) |
| Dark Stoneplate Ring+1 | m30_01 | Dragon Barracks (66 m, +22 high) |
| Life Ring+1 | m31_00 | Cliff Underside (144 m, +34 high) |
| Poisonbite Ring+1 | m31_00 | Cliff Underside (86 m, -6 high) |
| Havel's Ring+1 | m32_00 | Great Belfry (92 m, +5 high) |
| Lingering Dragoncrest Ring+1 | m33_00 | Crucifixion Woods (36 m, -5 high) |
| Magic Stoneplate Ring+1 | m33_00 | Farron Keep (77 m, -1 high) |
| Wolf Ring+1 | m33_00 | Keep Ruins (7 m, +0 high) |
| Sage Ring+1 | m34_01 | Grand Archives (77 m, +60 high) |
| Ring of the Evil Eye+1 | m35_00 | Deacons of the Deep (62 m, +9 high) |
| Chloranthy Ring+1 | m37_00 | Pontiff Sulyvahn (90 m, -12 high) |
| Ring of Favor+1 | m37_00 | Pontiff Sulyvahn (38 m, +13 high) |
| Covetous Gold Serpent Ring+1 | m37_00 | Central Irithyll (55 m, -1 high) |
| Thunder Stoneplate Ring+1 | m38_00 | Catacombs of Carthus (25 m, +0 high) |
| Bloodbite Ring+1 | m38_00 | Old King's Antechamber (124 m, +42 high) |
| Flame Stoneplate Ring+1 | m39_00 | Profaned Capital (87 m, -16 high) |
| Covetous Silver Serpent Ring+1 | m39_00 | Irithyll Dungeon (33 m, -29 high) |
| Ring of Steel Protection+1 | m40_00 | Firelink Shrine (50 m, +23 high) |
| Speckled Stoneplate Ring+1 | m40_00 | Untended Graves (64 m, +6 high) |

Third playthrough or later (generated):

| Ring | Map | Position |
|---|---|---|
| Ring of the Evil Eye+2 | m30_00 | Dancer of the Boreal Valley (75 m, +10 high) |
| Sage Ring+2 | m30_00 | Dancer of the Boreal Valley (95 m, -28 high) |
| Thunder Stoneplate Ring+2 | m30_01 | Dragonslayer Armour (75 m, -12 high) |
| Covetous Silver Serpent Ring+2 | m31_00 | Cliff Underside (74 m, +22 high) |
| Covetous Gold Serpent Ring+2 | m32_00 | Nameless King (86 m, +3 high) |
| Dark Stoneplate Ring+2 | m33_00 | Keep Ruins (67 m, +5 high) |
| Chloranthy Ring+2 | m33_00 | Road of Sacrifices (77 m, -14 high) |
| Lingering Dragoncrest Ring+2 | m34_01 | Grand Archives (103 m, +89 high) |
| Ring of Favor+2 | m35_00 | Cleansing Chapel (84 m, +45 high) |
| Havel's Ring+2 | m37_00 | Prison Tower (26 m, -25 high) |
| Wood Grain Ring+2 | m37_00 | Distant Manor (89 m, +12 high) |
| Ring of Steel Protection+2 | m38_00 | Catacombs of Carthus (78 m, +21 high) |
| Flame Stoneplate Ring+2 | m38_00 | Demon Ruins (98 m, -16 high) |
| Magic Stoneplate Ring+2 | m39_00 | Profaned Capital (41 m, -29 high) |
| Life Ring+3 | m40_00 | Firelink Shrine (23 m, +10 high) |
| Wolf Ring+2 | m40_00 | Champion Gundyr (36 m, +2 high) |

- Soul of a Stray Demon gives either Havel's Ring (5,000 souls) or Boulder Heave, and both count. One soul per playthrough, so take one each time. No other boss soul has two items that count for the ring or spell achievements.
- Boss-soul rings: Pontiff's Left Eye (Vordt), Prisoner's Chain (Champion Gundyr), Havel's Ring (Stray Demon).

### Spells
- Counted: 34 sorceries, 26 pyromancies, 35 miracles (95). Not counted (group 255): ten DLC spells (Frozen Weapon, Old Moonlight, Great Soul Dregs, Snap Freeze, Floating Chaos, Flame Fan, Seething Chaos, Lightning Arrow, Way of White Corona, Projected Heal) **and Fire Whip**, a base-game spell Karla sells. Buy Fire Whip anyway: the exclusion is only what the column shows and wasn't checked against a guide.
- Covenant spells (dialogue lots): Great Lightning Spear and Sacred Oath (Altar of Sunlight), Great Deep Soul (Archdeacon McDonnell), Warmth (Sacrificial Altar, Mound-makers), Darkmoon Blade (Yorshka).
- Covenant rings: Wolf Ring (Old Wolf of Farron, same reward as Wolf Knight's Greatshield), Obscuring Ring (Rosaria, second reward), Darkmoon Ring (Yorshka).
- Tome spells: Karla and Irina both sell the dark miracles, so a dark tome given to either keeps the spells available.

### Gestures: 26 must be learned
Event 6099 grants achievement 14 when 26 flags are all set. The seven starting gestures (Point forward, Point up, Point down, Wave, Bow, Jump for joy, Joy) aren't checked.

| Gesture | Source in the data |
|---|---|
| Beckon | Yoel |
| Praise the Sun | Altar of Sunlight, Lothric Castle |
| Welcome | Cornyx |
| Prostration | Patches (Cathedral or Firelink) |
| Prayer | Irina, in the Undead Settlement dialogue file |
| Hurrah! | Andre |
| Rejoice | Siegward (dialogue file m35 t350310) |
| Rest | Any bonfire |
| Dignified bow | Yuria |
| Curl up | Greirat at Firelink |
| Call over | Crow on the Firelink roof |
| Collapse | Hawkwood |
| Quiet Resolve | Anri, Irithyll |
| Patches Squat | Patches at Firelink, or Lapp/Patches in the DLC |
| Applause | Leonhard |
| Path of the Dragon | Corpse in m30_00 (past Oceiros) |
| Legion Etiquette | Old Wolf of Farron; also dialogue file m40 t400172 |
| Darkmoon Loyalty | Sirris at Firelink |
| Sleep | Siegward, Undead Settlement or Irithyll |
| Toast | Siegward (Undead Settlement, Irithyll, Dungeon) or Lapp/Patches in the DLC |
| Silent Ally | Orbeck |
| Stretch out | Corpse in m39_00 (event 13900900, also gives an Undead Bone Shard) |
| Proper bow | Event 9520, summoned phantom in m33 |
| Duel bow | Event 9525, summoned phantoms in m33, m37 and m41 |
| By my sword | Event 9530, summoned phantoms in m33 and m37 |
| My thanks! | Event 9540, m38: conditions involve entities 3800196 and 3800198 |

Phantom names (WEB, Fextralife): Yellowfinger Heysel, Londor Pale Shade, Black Hand Gotthard, Knight Slayer Tsorig.

### Achievements granted by scripts
- Boss achievements 4-7 and 27-40 follow boss defeat flags; covenant achievements 17-24 follow covenant flags 6700-6770 (tens); 25 and 26 follow reaching Untended Graves and Archdragon Peak; 1, 2 and 3 are set in the Kiln (endings).
- No script or map grants the ring, spell, reinforcement, infusion or Estus achievements, so the program itself does (INFERRED). The group columns above are the evidence for what counts.
- None of the boss achievements uses a DLC boss.

### Counts per playthrough (generated)

**Estus Shard, 11**
- m30_00: Dancer of the Boreal Valley (72 m, -25 high)
- m31_00: Undead Settlement (94 m, -10 high)
- m33_00: Crucifixion Woods (79 m, -5 high)
- m33_00: Farron Keep (62 m, -2 high)
- m34_01: Grand Archives (132 m, +74 high)
- m35_00: Cleansing Chapel (56 m, +2 high)
- m37_00: chest, Aldrich, Devourer of Gods (99 m, -7 high)
- m38_00: Old King's Antechamber (60 m, +0 high)
- m39_00: c2120 100% once, Irithyll Dungeon (73 m, -18 high)
- m40_00: Firelink Shrine (26 m, +25 high)
- m30_00 event 20005525

**Undead Bone Shard, 10** (event 13900900 is the Stretch out corpse; event 20005341 in m38 shares its lot number with Greirat's dialogue file)
- m30_01: Dragon Barracks (41 m, +4 high)
- m31_00: Cliff Underside (81 m, -14 high)
- m33_00: Old Wolf of Farron (41 m, -24 high)
- m34_01: Grand Archives (117 m, +47 high)
- m35_00: Cleansing Chapel (96 m, +15 high)
- m37_00: Church of Yorshka (51 m, -4 high)
- m38_00: Catacombs of Carthus (11 m, +0 high)
- m38_00: Old King's Antechamber (55 m, -8 high)
- m38_00 event 20005341
- m39_00 event 13900900

**Ember**: 54 ground pickups. Shops, some rows sharing stock between sellers:
- Shrine Handmaid, 2500 souls
- Shrine Handmaid, 2500 souls, needs 70000100 Mortician's Ashes
- Shrine Handmaid, 2500 souls, needs 70000103 Grave Warden's Ashes
- Shrine Handmaid, 2500 souls, needs 70000108 Dragon Chaser's Ashes
- Shrine Handmaid, 2000 souls, needs 70000110 Greirat's Ashes
- Shrine Handmaid, 2000 souls, needs 70000175
- Shrine Handmaid, 2000 souls, needs 70000177
- Shrine Handmaid, 5000 souls, needs 70000425
- Shrine Handmaid, 2500 souls, needs 70000121 Old Woman's Ashes
- Handmaid (Untended Graves), 2500 souls
- Greirat, 2000 souls
- Greirat, 2000 souls, needs 70000150
- Greirat, 2000 souls, needs 70000152
- Patches, 5000 souls, needs 70000400
- Stone-humped Hag, 2500 souls

**Titanite Slab** sources. Rows for Siegward, Lapp and Shira are one slab each, by dialogue, by quest event or by killing them:
- m30_01: Dragonslayer Armour (109 m, -53 high)
- m32_00: Nameless King (44 m, +21 high)
- m32_00: Nameless King (32 m, +0 high)
- m34_01: chest, Grand Archives (67 m, +14 high)
- m39_00: Siegward of Catarina 100% once, Irithyll Dungeon (74 m, -38 high)
- m39_00: Siegward of Catarina 100% once, Yhorm the Giant (41 m, -1 high)
- m45_00: Rope Bridge Cave (22 m, +2 high)
- m50_00: Within the Earthen Peak Ruins (101 m, +11 high)
- m50_00: Amnesiac Lapp 100% once, Earthen Peak Ruins (6 m, -2 high)
- m51_00: Shira, Knight of Filianore 100% once, Ringed City Streets (75 m, +35 high)
- m51_01: Shira, Knight of Filianore 100% once, Filianore's Rest (151 m, -37 high)
- common event 970
- m51_01 event 20005351
- m39_00 event 20006030
- m45_00 event 20006030
- m34_01 event 13410300
- m45_00 event 14505812
- talk: Siegward of Catarina m39_00/t390310
- talk: t450540 m45_00/t450540
- talk: Amnesiac Lapp m50_00/t500730
- talk: Shira, Knight of Filianore m51_00/t510740
- Shrine Handmaid, 30000 souls, needs 9210
- m34_01 event 13410300: awarded once entities 3410500, 3410501 and 3410502 are all dead (a trio in the Grand Archives). m45_00 event 14505812: awarded when Father Ariandel (4500802) dies in the Friede fight. The shop flag 9210 isn't decoded. The Firelink crow has a slab lot (4311), so it can trade for one.

**Dark Sigil**: event 13705644 in Irithyll gives 3. Yoel's own sigils are not item lots.

### Covenant items offline
Chance is per kill before item discovery. "Placed" counts enemies with that drop, so it is an upper limit per rest.

| Item | Who | Chance | Placed | Ground pickups |
|---|---|---|---|---|
| Sunlight Medal | Lothric Knights (c1281) in Lothric Castle | 2% | 9 | 1 |
| Proof of a Concord Kept | Silver Knights (c1410) in Anor Londo and Irithyll | 1% | 9 | 2 |
| Wolf's Blood Swordgrass | Ghrus (c1210), Farron Keep | 1% (19), 2% (5) | 24 | 1 |
| Human Dregs | Deacons in Irithyll | 1% (9), 2% (8) | 17 | 1 |
| Human Dregs | Dreg Heap c6230 and c6231 | 0.3% (29), 1% (4) | 33 | - |
| Vertebra Shackle | Carthus skeletons (c1170, c1180) | 1% | 14 | - |
| Pale Tongue | Darkwraiths (c3170), High Wall 1, Farron 3 | 5% | 4 | 4 lots |
| Filianore's Spear Ornament | Ringed Knights (c6260) | 1% | 15 | 1, plus 1 with event 970 (Halflight) |

- Enemy names in this table come from their areas and models (INFERRED); the data has only model numbers.
- Forked Pale Tongue has no source at all in lots or shops.
- Event 13105173 (Undead Settlement) gives 1 Vertebra Shackle, event 9570 gives 2 Pale Tongues or 2 Proofs. Conditions not decoded.
- Rewards by covenant, first then second: Sunlight Great Lightning Spear, Sacred Oath; Mound-makers Warmth, Bloodlust; Farron Wolf Knight's Greatshield with Wolf Ring, then Old Wolf Curved Sword; Aldrich Archdeacon's Great Staff, Great Deep Soul; Rosaria Man-grub's Staff, Obscuring Ring. The amounts needed (10 and 30 is the usual figure) are not in these tables.

### Boss health, NG and NG+ (generated)
Absorption in percent, negative = extra damage: standard / slash / strike / thrust / magic / fire / lightning / dark. Resistance: poison / toxic / bleed / frost, lower = easier. From the third playthrough, multiply NG+ health by 1.10, 1.15, 1.20, 1.30, 1.35, 1.40.

| Boss | NG | NG+ | Souls NG | Souls NG+ | Absorption | Resistance |
|---|---|---|---|---|---|---|
| Iudex Gundyr | 1037 | 3561 | 3000 | 15000 | 15 / 18 / 12 / 16 / 5 / 2 / -14 / 38 | immune / immune / 200 / 63 |
| Vordt of the Boreal Valley | 1328 | 4146 | 3000 | 15000 | 35 / 38 / 18 / 36 / 24 / 18 / 15 / -27 | immune / immune / immune / immune |
| Curse-rotted Greatwood | 5405 | 15444 | 7000 | 35000 | -40 / -75 / -20 / -75 / -14 / -110 / -20 / -20 | immune / immune / immune / immune |
| Crystal Sage | 2723 | 6413 | 8000 | 40000 | -20 / -22 / -19 / -20 / 40 / 0 / 2 / 0 | 84 / 84 / 112 / 154 |
| Abyss Watchers (first body) | 1548 | 3250 | 18000 | 72000 | 15 / 18 / 14 / 16 / 10 / 8 / -12 / 35 | immune / immune / 542 / 112 |
| Deacons of the Deep | 4099 | 8796 | 13000 | 52000 | -20 / -23 / -19 / -21 / 46 / 0 / -2 / 44 | 252 / 252 / 252 / 112 |
| High Lord Wolnir | 7052 | 13010 | 22000 | 88000 | 32 / 34 / 9 / 36 / 24 / 28 / 40 / 70 | immune / immune / immune / immune |
| Old Demon King | 5301 | 7745 | 25000 | 75000 | 0 / 2 / -2 / 0 / 5 / 78 / 4 / 0 | 542 / 542 / immune / immune |
| Pontiff Sulyvahn | 5106 | 7777 | 28000 | 84000 | 0 / -3 / 2 / -20 / 12 / 8 / 5 / 5 | 252 / 252 / 252 / 252 |
| Aldrich, Devourer of Gods | 4727 | 6126 | 50000 | 150000 | 0 / -2 / 2 / -3 / 65 / -12 / 0 / 75 | immune / immune / 252 / 252 |
| Yhorm the Giant | 27822 | 41149 | 36000 | 108000 | 15 / 17 / 5 / 15 / 5 / 100 / -12 / 0 | immune / immune / immune / immune |
| Dancer of the Boreal Valley | 5111 | 6625 | 60000 | 180000 | 20 / 22 / 19 / 20 / 19 / 18 / 17 / -26 | immune / immune / 252 / immune |
| Oceiros, the Consumed King | 8087 | 9632 | 58000 | 116000 | 20 / 22 / 18 / 15 / 40 / 20 / -40 / 22 | immune / immune / 252 / 112 |
| Champion Gundyr | 4956 | 6265 | 60000 | 120000 | 18 / 21 / 15 / 19 / 12 / 10 / -12 / 5 | 252 / 252 / 252 / 112 |
| Dragonslayer Armour | 4581 | 5456 | 64000 | 128000 | 32 / 35 / 25 / 35 / 24 / 20 / 72 / 68 | immune / immune / immune / 84 |
| Lorian (phase 1) | 4294 | 4328 | - | - | 20 / 22 / 18 / 20 / 5 / 2 / -20 / 70 | immune / immune / 252 / 84 |
| Lorian (phase 2) | 3436 | 3463 | 85000 | 170000 | 20 / 22 / 18 / 20 / 5 / 2 / -20 / 70 | immune / immune / 252 / 84 |
| Lothric (phase 2) | 5799 | 5845 | - | - | -20 / -22 / -18 / -20 / 47 / 2 / 4 / 73 | immune / immune / 252 / 252 |
| King of the Storm | 4577 | 4582 | - | - | 20 / 21 / 18 / 2 / 10 / 35 / -31 / 0 | 252 / 252 / 252 / 154 |
| Nameless King | 7100 | 7108 | 80000 | 160000 | 21 / 22 / 19 / 20 / 24 / 23 / 83 / -8 | immune / immune / 252 / 252 |
| Soul of Cinder | 6557 | 6655 | 100000 | 200000 | 15 / 17 / 12 / 17 / 19 / 35 / 5 / 15 | immune / immune / 252 / 542 |
| Gravetender Greatwolf | 4193 | 4197 | - | - | 5 / 2 / 10 / -2 / 5 / -16 / 7 / 7 | 154 / 154 / 112 / 252 |
| Sister Friede (phase 1) | 4863 | 4868 | - | - | -5 / -8 / -2 / -8 / 39 / 16 / 3 / 5 | 542 / 542 / 252 / immune |
| Father Ariandel (npc 601000) | 6274 | 6281 | - | - | -28 / -30 / -26 / -34 / 2 / -19 / -27 / -27 | 112 / 112 / 154 / 154 |
| Father Ariandel (npc 601001, the one whose death ends phase 2) | 7150 | 7157 | - | - | -28 / -30 / -26 / -34 / 2 / -19 / -27 / -27 | 112 / 112 / 154 / 154 |
| Sister Friede (phase 3) | 6864 | 6871 | 72000 | 144000 | -5 / -8 / -2 / -8 / 39 / 16 / 3 / 5 | 542 / 542 / 252 / immune |
| Demon in Pain / Demon from Below (each) | 7045 | 7151 | 100000 | 200000 | 0 / -18 / 1 / -2 / 20 / 78 / 22 / 17 | immune / immune / 252 / immune |
| Demon Prince | 16012 | 16252 | - | - | 0 / 0 / 0 / 0 / 0 / 100 / 0 / 0 | immune / immune / immune / immune |
| Ringed City c6280 (role not identified) | 3331 | 3381 | - | - | 16 / 17 / 14 / 4 / 22 / 37 / 8 / 23 | immune / immune / immune / immune |
| Darkeater Midir | 15860 | 16098 | 150000 | 300000 | 52 / 53 / 52 / 45 / 75 / 76 / 61 / 89 | immune / immune / immune / immune |
| Slave Knight Gael (npc 620100) | 5584 | 5668 | - | - | 35 / 38 / 34 / 34 / 44 / 42 / 41 / 46 | 252 / 252 / 252 / 154 |
| Slave Knight Gael (npc 620000) | 15037 | 15263 | 120000 | 240000 | 35 / 38 / 34 / 34 / 44 / 42 / 41 / 72 | 252 / 252 / 252 / 154 |

- NG+ jumps a lot early and barely at all late: Vordt x3.1, Gundyr x3.4, but Nameless King and Friede x1.001.
- The Curse-rotted Greatwood, Yhorm and Wolnir have weak points or a special weapon that body health doesn't show.
- Halflight and other human opponents have no health in NpcParam (it comes from their character stats).

## Not decoded
- Crow trades on the Firelink roof: lots 4300-4330 list the rewards, but no event or dialogue argument pairs them with the offered item. Searched events and the crow's dialogue file t400390.
- Shop unlock flags 70000117 (Hidden Blessing), 70000119 (Exile set) and 9210 (Titanite Slab) at the Handmaid: `flag` shows where they are used, not why.
- Lots with no source found: Saint's Talisman 61600, Sunless Talisman 60800 and 60804, Crucifix of the Mad King 59300, White Birch Bow 59400, Darkmoon Blade 60620, Watchdogs of Farron 60705, Heavy Gem 60700. Several of these items have another source; check with find.mjs.
- Quest steps: talk conditions are compiled expressions and were not translated.
- Lots numbered 200000000 + a ground lot are bigger soul items that replace the normal ones, probably in later playthroughs (INFERRED).
