# Systems: how the game works, with numbers

Edition: Scholar of the First Sin (64-bit PC), all DLC, unmodded. Written 2026-12-26.

Marks: **DATA** = decoded game files (`source-notes/data/van/`). **FX** = darksouls2.wiki.fextralife.com, **WD** = darksouls2.wikidot.com, **ST** = Steam forum threads, **QS** = quacksouls walkthrough; all four are WEB. FX and WD mix the 2014 edition with Scholar. **INFERRED** = my reasoning. Pages were read through a summariser, not as raw text.

## 1. What shapes a first character

1. **Raise Agility early.** Dodge invincibility comes from Agility, which comes from Adaptability (75%) and Attunement (25%). Starting classes have 5 to 8 invincible frames; AGL 99 has 12, AGL 105 has 13 (section 4).
2. **Stay under 70% equip load.** Above it the roll is slow (DATA threshold, WEB effect).
3. **Every death while hollowing removes maximum HP** until a Human Effigy is used. Ring of Binding (Heide) stops the loss at 75%.
4. **Souls spent are never wasted.** Soul Memory only matters online and at the Shrine of Winter.
5. **Enemies stop respawning after about 12 kills**, so an area can be emptied, and soul farming is finite.
6. **Bonfire Ascetics are permanent** per bonfire area and carry into later cycles.
7. **Infusion costs 2,000 souls** and McDuff's quest needs 14,000 (DATA): 7 infusions.

## 2. Controls (pad)

The Fextralife Xbox and PC pages would not load. The table converts its PlayStation list by button position and is INFERRED for Xbox labels, except rows marked X, which a search result gave for Xbox. Confirm in the game's own controls menu.

| Action | Xbox layout |
|---|---|
| Move / camera | Left stick / right stick |
| Lock on, change target | Click right stick; flick right stick |
| Roll, backstep, run (X) | B with stick; B alone; hold B |
| Jump | Click left stick while running. An option moves it to B |
| Act, talk, pick up (X) | A |
| Use item (X) | X |
| Two-hand right weapon | Tap Y |
| Two-hand left weapon, or power stance | Hold Y |
| Right hand light / strong (X) | RB / RT |
| Left hand attack or guard (X) | LB |
| Left hand strong or parry (X) | LT |
| Guard break (X) | Stick forward + RB |
| Falling attack | RB while falling |
| Spells, items, left and right weapon | D-pad |

DATA (`win32onlymessage` 10308 to 10324) confirms the action list: dash/backstep/roll share one input and jump is separate.

## 3. Attributes

### Derived stats (DATA per-level table, checked against FX)

| Level of the attribute | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 99 |
|---|---|---|---|---|---|---|---|---|---|---|
| HP from Vigor | 800 | 1100 | 1300 | 1500 | 1700 | 1750 | 1800 | 1850 | 1900 | 1945 |
| Equip load from Vitality | 53.5 | 68.5 | 83 | 93 | 102.5 | 107.5 | 112.5 | 115 | 117.5 | 120 |

- Stamina from Endurance: 100 at 10, 120 at 20, then 10 per ten levels to 160 at 60; about 200 at 99.
- Other attributes also add 2 HP per level to 20 and 1 HP to 50.

| Attribute | Gives | Slows down at |
|---|---|---|
| Vigor | HP | 20, then 50 |
| Endurance | Stamina, some poise | 20 |
| Vitality | Equip load, physical defence | 29, 49, 70 |
| Attunement | Spell slots, casts, a quarter of Agility | slots at 30 |
| Strength, Dexterity | Weapon damage, power stance | 40, 50 |
| Adaptability | Three quarters of Agility, poise, resistances | see section 4 |
| Intelligence, Faith | Spells, elemental damage; hexes use the lower one | 40, 50; hexes 30/30 |

Level cost (DATA): 500 souls at level 1, 4,115 at 48, 13,319 at 98, 28,993 at 148, 52,317 at 198.

### Starting classes (DATA)

| Class | SL | VGR | END | VIT | ATN | STR | DEX | ADP | INT | FTH | Gear |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Warrior | 12 | 7 | 6 | 6 | 5 | 15 | 11 | 5 | 5 | 5 | Broken Straight Sword, Iron Parma |
| Knight | 13 | 12 | 6 | 7 | 4 | 11 | 8 | 9 | 3 | 6 | Broadsword, Falconer set |
| Swordsman | 12 | 4 | 8 | 4 | 6 | 9 | 16 | 6 | 7 | 5 | Scimitar, Shortsword |
| Bandit | 11 | 9 | 7 | 11 | 2 | 9 | 14 | 3 | 1 | 8 | Hand Axe, Short Bow |
| Cleric | 14 | 10 | 3 | 8 | 10 | 11 | 5 | 4 | 4 | 12 | Mace, Sacred Chime, Heal |
| Sorcerer | 11 | 5 | 6 | 5 | 12 | 3 | 7 | 8 | 14 | 4 | Dagger, staff, Soul Arrow |
| Explorer | 10 | 7 | 6 | 9 | 7 | 6 | 6 | 12 | 5 | 5 | Dagger, Spell Quartz Ring, seven item types |
| Deprived | 1 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | Nothing |

- All but the Deprived start with 10 Lifegems.
- QS recommends the Knight for a first run: best HP, good Adaptability, usable weapon.
- The Bandit's 1 Intelligence is below Straid's 3 INT and 3 FTH gate; Carhillion needs 8 INT for everyone (DATA).

### Starting gifts (DATA)

Life Ring; 1 Human Effigy; Healing Wares (10 Lifegems, Poison Moss, Radiant and Old Radiant Lifegem); Homeward Bone; Seed of a Tree of Giants; 1 Bonfire Ascetic; Petrified Something (trade at Dyna and Tillo).
- Healing Wares is QS's beginner choice. The Bonfire Ascetic is bought for 7,500 later, so nothing is missed (DATA shops). The Life Ring also lies in the Forest of Fallen Giants (DATA lot 10105030).

## 4. Stamina, rolling and Agility

Agility points = Adaptability x 0.75 + Attunement x 0.25, rounded down (FX).

| AGL shown | Points | Roll frames | Example with ATN 4 | Example with ATN 10 |
|---|---|---|---|---|
| 85 | 1 to 7 | 6 to 8 | | |
| 88 | 8 | 9 | ADP 10 | ADP 8 |
| 92 | 12 | 10 | ADP 15 | ADP 13 |
| 96 | 16 | 11 | ADP 20 | ADP 18 |
| 99 | 19 | 12 | ADP 24 | ADP 22 |
| 105 | 25 | 13 | ADP 32 | ADP 30 |
| 110 | 33 | 14 | ADP 43 | ADP 41 |
| 113 | 53 | 15 | | |
| 116 | 72 | 16 | | |
| 120 | 99 | 17 | | |

- Frames are at 30 per second. ADP examples are my arithmetic from the formula.
- Backstep: 7 frames at AGL 100, 8 at 108.
- **Drinking Estus also speeds up** (FX): 97% at 85 to 90, 101% at 92, 112% at 96, 117% at 99, 120% from 100. DATA agrees: a per-point column reads 0.98 at 1, 0.97 at 10, 1.20 at 20 and stays there.
- Milestones: 96 before the first hard bosses, 99 to 100 mid-game, 105 for the DLC (INFERRED).
- QS advises at least 16 Adaptability.

## 5. Equip load and poise

- Thresholds in DATA (`ChrEquipLoadParam`): 30, 70, 100, 120%.

| Load | Effect (WEB) |
|---|---|
| under 70% | Same roll speed; roll distance and stamina recovery worsen as load rises |
| over 70% | Slow, short roll |
| over 100% | Slow walking |
| 120% | Cannot run or evade |

- Poise comes from the lower of Endurance and Adaptability plus armour, and refills about 0.56 per second (FX). Hyper armour during heavy swings halves poise damage taken. The Stone Ring adds 30 poise damage to your hits.

## 6. Hollowing, effigies and Soul Memory

- Each death removes 5% of maximum HP down to 50%. FX's Status page says 10% and 30% instead; not settled.
- Ring of Binding: floor of 75%. High sin lowers the floor to 5% (FX).
- Being petrified removes 20% on death (FX).
- **Human Effigy** restores humanity, full maximum HP and lifts curse; it doesn't heal.
  - Shops (DATA): Melentia 5 at 1,500; Agdayne 13, Grandahl 3 and Magerold 1 at 3,000.
  - Strowen's group gives more after the King's Ring (FX). Also low-rate drops.
  - Uses: summoning, the door to the Soul of the King, each Dark Chasm entry.
  - Burning one at a bonfire blocks invasions and most summoning for 30 minutes (FX). Offline it does nothing useful (INFERRED).
- **Being hollow is required** for Navlaan's quest (`endgame.md`).
- **Soul Memory** is every soul ever gained. It sets online matchmaking. Offline it only opens the Shrine of Winter without the four great souls: 1M in NG, 2M in NG+, 3M in NG++, up to 8M (WD, FX). FX adds that souls from earlier cycles don't count.

## 7. Respec

- Give a **Soul Vessel** to Strowen's fire keepers in Things Betwixt. No attribute can go under its class base.
- DATA lots per cycle: 9 places, 10 vessels.

| Vessels | Where |
|---|---|
| 1 | Saulden, once four people live in Majula (lot 1741010) |
| 1 | Majula mansion chest |
| 1 | Lost Bastille, Pharros chest (wooden: don't hit it) |
| 1 | Memories of the Giants, with a Great Hero soul |
| 1 | Drangleic Castle, with a Fire Seed |
| 1 | Undead Crypt |
| 1 / 2 / 1 | Shulva / Brume Tower / Eleum Loyce |

- Chests that a Bonfire Ascetic refills make this repeatable, for example Exile Holding Cells and The Place Unbeknownst (WEB).
- Owning a spell never needs the stats to cast it, so the spell collection needs no respec, apart from the shop gates in `endgame.md`.

## 8. Upgrades

| Level | Normal weapon | Count per level |
|---|---|---|
| +1 to +3 | Titanite Shard | 1, 2, 3 |
| +4 to +6 | Large Titanite Shard | 1, 2, 3 |
| +7 to +9 | Titanite Chunk | 1, 2, 3 |
| +10 | Titanite Slab | 1 |

- Special weapons take Twinkling Titanite to +5. Boss weapons take Petrified Dragon Bone: 1, 2, 3, 4, 5, so 15 in all, for 470, 590, 710, 940 and 1,060 souls (DATA).
- Chloanne after Velstadt (DATA): Slab 1 at 13,000; Twinkling 3 at 15,000; Dragon Bone 3 at 17,500; Chunks 10 at 6,000, unlimited after Nashandra.

| Smith | Where | Opens with | Service |
|---|---|---|---|
| Lenigrast | Majula | His key, sold by Melentia; then rest | Upgrades |
| McDuff | Lost Bastille | Dull Ember (Lost Bastille, metal chest near The Tower Apart) for infusion | Upgrades, infusion |
| Ornifex | Shaded Woods | Fang Key, then her own shop | Upgrades, boss soul weapons |

The Dull Ember is lost at each new cycle and must be fetched again (FX).

### Infusion

- DATA (`CustomAttrCostParam`): 2,000 souls and a stone; removing one costs 1,000 and a Palestone.

| Stone | Result | Best for |
|---|---|---|
| Firedrake | Fire | INT and FTH |
| Faintstone | Magic | INT |
| Boltstone | Lightning | FTH |
| Darknight Stone | Dark | Lower of INT and FTH |
| Poison Stone / Bleed Stone | Status build-up | Status weapons |
| Raw Stone | Higher base, little scaling | Low stats |
| Magic Stone | Enchanted: adds INT scaling to physical | INT |
| Old Mundane Stone | Scales on the lowest attribute | Even builds |

- Size of the effect: one 2014 article gives 70% physical plus 70% elemental of the old base with reduced scaling; another says physical falls 30.5%. The Scholar values were not decoded.
- So a fire, lightning or dark infusion pays on weapons with high base damage (INFERRED).

## 9. Durability

- Resting restores durability unless the weapon is fully broken; a smith repairs those (WEB, repair cost not found).
- Repair Powder and the Repair sorcery fix gear in the field.
- The bug that wore weapons twice as fast at 60 fps was patched in 2015. One outlet describes the fix as covering hits on corpses and allies. Weapons still wear fast, so carry a second (INFERRED).

## 10. Two weapons and power stance

- Hold the two-hand button with compatible weapon classes and **1.5 times** the Strength and Dexterity of both (FX). Pairs decoded 2026-12-27 (phase-notes/factcheck-builds.md).
- LB then swings both weapons at once: high damage, high stamina cost.
- Two-handing one weapon counts Strength as higher in this series; the Dark Souls II factor wasn't checked.

## 11. Magic

| Attunement | 10 | 13 | 16 | 20 | 25 | 30 | 40 | 50 | 60 | 75 |
|---|---|---|---|---|---|---|---|---|---|---|
| Slots | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |

- DATA `SpellParam` holds each spell's slots, requirement and ten cast tiers. Examples at the first and last tier: Soul Arrow 30 to 40, Great Heavy Soul Arrow 10 to 15, Lightning Spear 3 to 15, Heal 3 to 6, Dark Orb 20 to 30.
- Casts first rise near 30 Attunement, then to 94.
- Extra slots: Southern Ritual Band +1/+2/+3, Black Witch Hat +1. Extra casts: Northern Ritual Band 10/20/30%, Hexer's Hood 10%.
- Resting refills casts. Some herbs refill them in the field.

| School | Tool | Needs |
|---|---|---|
| Sorcery | Staff | INT |
| Miracle | Sacred Chime | FTH |
| Pyromancy | Pyromancy Flame | No requirement (DATA) |
| Hex | Staff if the spell needs more INT, chime if more FTH | Both |

- Hex damage follows the lower of INT and FTH, slowing at 30/30 (FX). Sunset Staff and other dark-infused tools suit them. Resonant hexes and Climax spend souls.
- DLC enemies resist elements more (FX).

## 12. Status effects (FX)

| Effect | What happens |
|---|---|
| Poison | About 15 HP every 0.28 s, about 1,050 in total |
| Toxic | Same, faster |
| Bleed | About 200 damage and reduced stamina for 5 to 10 s |
| Petrify | Death, with a 20% maximum HP loss |
| Curse | Same loss as one death; effigy lifts it |

Pots, statues' breath and black liquid cause the last two; Shaded Woods, the Gutter and Aldia's Keep are the main places (INFERRED).

## 13. Torches, Lockstones, Branches

- **Torch**: 5 minutes per torch, added to one timer (FX; DATA `TorchCtrlParam` lists 300). Light at a bonfire, sconce or with a Flame Butterfly. Deep water puts it out. Uses the left hand. Spiders avoid it. **Never carry one in the Undead Crypt**: Agdayne turns hostile.
- **Pharros' Lockstones** (DATA): 20 fixed places with 1 each across the base game and Eleum Loyce, 1 sold by Melentia (4,000), and an 8% drop from the small rats in the Doors of Pharros. Contraptions lock again each cycle. Best uses (FX): Bastille Soul Vessel and Belfry Luna, Forest Titanite Slab and Chloranthy Ring, Grave of Saints Whisper of Despair, Doors of Pharros Santier's Spear (three stones), Undead Crypt Great Lightning Spear, Memory of Orro.
- **Fragrant Branches of Yore**: FX counts 17 branches and 17 statues per cycle in Scholar. Unused ones are lost at NG+. DATA shops: Melentia 12,000, Magerold 7,500. First uses: Rosabeth (Shaded Woods path), Straid, then the statue behind the Repair chest. Full list belongs to `stages.md`.

## 14. Estus

- Starts at 1 use, up to 12: **11 shards needed, 12 placed** (DATA).
- Bone Dust: 5 for +5; 6 sources (DATA). FX: 550 HP per drink, +50 each, 800 at +5. Burn it at the Far Fire in Majula.
- Shards and dust are not returned by Bonfire Ascetics. Lifegems heal slowly and are sold without limit by Melentia (WEB).

## 15. Phantoms offline

- NPC signs appear offline but only when **human**, at fixed places, once per bonfire rest. The caller must reach them alive.
- Bosses' HP rises with phantoms; Smelter Demon's defence does too (FX).
- Quests need three wins with the same NPC: Lucatiel, Benhart (see `endgame.md`).
- **None can be summoned in the Company of Champions.**
- NPC invaders appear offline. Their list belongs to `stages.md`.

## 16. Despawning

- Enemies vanish after about 12 kills each (WEB range 10 to 15; no DATA value found). Bosses are not affected.
- Restored by: a Bonfire Ascetic, the next cycle, or while in the Company of Champions (ST; one page disagrees).
- Whether the count is only paused there, or cleared, is disputed.
- Use: clear a run-back by killing its enemies 12 times.

## 17. Bonfire Ascetics and New Game Plus

**Ascetic, burned at a lit bonfire** (WD, FX):
- That bonfire's area goes up one intensity for good and carries into later cycles. Cap 99, enemy strength stops at 8 (NG+7).
- Back: enemies, the boss (if already dead), ground items, wooden chests. Not back: metal chests, Estus shards, NPCs, opened shortcuts, Giant Souls.
- Pick up everything in the area **before** burning. Loot is replaced, not added.
- Souls per kill: x1 at intensity 1 to x4 at 8.

**Enemy souls by cycle** (DATA `ChrRoundDropSoulParam`, NG to NG+7):

| Class | Percent of NG |
|---|---|
| Ordinary | 100, 200, 250, 275, 300, 325, 350, 400 |
| Second class | 100, 150, 175, 187, 200, 212, 225, 250 |
| Third class | 100, 200, 210, 220, 230, 240, 250, 260 |

**Boss HP by cycle** (DATA `EnemyParam`: base value and seven cycle values; INFERRED reading, the jump at NG+ fits FX):

| Boss | NG | NG+ | NG+2 | NG+7 |
|---|---|---|---|---|
| Last Giant | 2,530 | 5,313 | 6,376 | 10,095 |
| Pursuer | 3,110 | 6,220 | see data/bosses.json | - |
| Lost Sinner | 3,560 | 6,408 | 7,690 | 12,176 |
| Old Iron King | 6,070 | 10,319 | 12,383 | 19,607 |
| Smelter Demon | 5,970 | 8,358 | 10,030 | 15,881 |
| Freja | 4,220 | 6,752 | 8,103 | 12,829 |
| Rotten | 7,080 | 10,620 | 12,744 | 20,178 |
| Looking Glass Knight | 6,540 | 9,156 | 10,988 | 17,397 |
| Velstadt | 6,290 | 8,177 | 9,813 | 15,537 |
| Vendrick | 11,450 | 14,885 | 17,862 | 28,282 |
| Ancient Dragon | 19,840 | 23,808 | 28,570 | 45,236 |
| Nashandra | 8,770 | 10,524 | 12,629 | 19,996 |
| Fume Knight | 10,100 | 14,140 | 15,655 | 30,300 |
| Sir Alonne | 10,140 | 14,196 | 15,717 | 30,420 |
| Sinh | 10,030 | 14,042 | 15,547 | 30,090 |

**A new cycle** (FX):
- Kept: level, souls, gear, spells, Estus, covenants and ranks, Giant Souls, ascetic levels, Lockstones.
- Lost: keys, King's Ring, Ashen Mist Heart, Dull Ember, Fragrant Branches, open doors, Pharros devices.
- Added: more enemies, mostly red phantoms; new boss helpers such as the Lost Sinner's pyromancers; +2 rings and Old souls from bosses.
- Start it when ready at the Majula bonfire, after the credits.

## 18. Company of Champions (optional)

- Join at the Victor's Stone on Majula's coastal path to Heide. Leave through Sweet Shalquoir, or by joining another covenant (ST).
- Enemies deal about 50% more, you deal about 20% less (WEB); no summons; ordinary enemies return without limit.
- Ranks: 10, 25, 50 Awestones. Rewards in `endgame.md`.
- Offline, Rhoy is the dependable Awestone source (WEB).
- **Conflicts with Lucatiel and Benhart**: leave it before their fights.

## 19. Falling (FX)

- No damage to 5 m; up to 97 HP at 7 m; 584 at 10 m; death near 19.5 m (1,945).
- Equip load raises it: up to +10% height at 100% load.
- Silvercat Ring counts as 4 m less, Flying Feline Boots 3, Jester's Tights 2. Fall Control removes damage but not lethal falls (search summary).
- The Majula pit: about 1,357 HP bare, about 800 with the Silvercat Ring and nothing else worn. Gilligan's ladder avoids it.

## 20. Conflicts

| Topic | Versions | Used |
|---|---|---|
| HP lost per death | 5% to 50%; 10% to 30% | 5% to 50% |
| Despawn count | 10 to 13, 12, 15 | about 12 |
| Champions and the despawn count | Unlimited respawns; "no effect" | Unlimited while a member |
| Infusion size | 70/70; minus 30.5% | Neither, until decoded |
| Shrine of Winter souls | Total Soul Memory; souls earned this cycle | Not settled; killing the four bosses avoids it |

## 21. Unknown, and what was tried

- Xbox button names: FX sub-pages wouldn't load; only a PlayStation list and partial search results.
- Infusion values for Scholar: `WeaponReinforceParam` (374 rows, 244 bytes) holds them but its columns were not worked out. Fandom refused the page (402).
- Repair cost and durability loss per hit: FX page missing (404).
- Damage taken per cycle: `ChrRoundDamageParam` found, columns not named.
- AGL as displayed: no DATA column found; only the Estus speed column matches.
- Power stance pairs and infusion of staffs and chimes: settled, see phase-notes/factcheck-builds.md.
- Resonant hex soul costs: `SpellSoulConsumeParam` present, not read.
