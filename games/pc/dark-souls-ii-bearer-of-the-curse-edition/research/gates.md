# Gates, keys and movement: Bearer of the Curse Edition 1.5.1 against the unmodded game

Read 2026-12-30. A difference report against `../../dark-souls-ii-scholar-of-the-first-sin/phases/`. Anything not listed is unchanged as far as the check in its section reaches.

**Labels.** DATA = read from the mod's tables, scripts or map placements. WEB = videos (1.0.x) and mod page. INFERRED = my reading. Positions are x, height, z in metres.
**Sure (S), medium (M), low (L)** rate a way worked out from map models. S = a placement, lock or script says it, or DATA and video agree. M = the walking test over the models says it. L = the walking test is known to be weak there.

# 1. What changes the route most

1. **All three DLC keys and one Fragrant Branch lie on one corpse in the Majula mansion's cellar** (-102,5,-5), by the big map. Lock: House Key, from Cale in the Forest, as before. DATA, WEB. All three can be held before the second boss area.
2. **The Shrine of Winter stands open from the start**, in every playthrough. One door half is sunk under the floor, the other pushed aside. DATA, WEB. Four great souls no longer gate Drangleic Castle, and Eleum Loyce needs only the Frozen Flower.
3. **The Forest needs no Soldier Key for the door in the small room at the foot of the fallen tree, and no Iron Key for the pit door beside the Last Giant.** The Iron Key (now "Basement Key") can't be found anywhere, and nothing needs it. DATA, WEB.
4. **The Ruin Sentinels' door in the Lost Bastille needs no Branch.** Its statue moved, and the door lost its lock. DATA.
5. **The first bonfire of Black Gulch, Black Gulch Mouth, now stands behind a statue: carry 1 Branch.** Hidden Chamber, further on, is free instead. DATA, WEB.
6. **Fang Key lies on a corpse** near the Shaded Ruins bonfire. No Branch, no lion fight. DATA, WEB. The lion now pays an Estus Flask Shard, so it is still worth 1 Branch.
7. **Repair and Vengarl's body need no Branch.** Those lions are gone. DATA.
8. **Memory of the Old Iron King (Sir Alonne) opens after the Old Iron King with the Heavy Iron Key.** The Ashen Mist Heart and the Fume Knight are no longer asked for. DATA, WEB. Its time limit, and that of the three giants' memories, is gone (script; one video agrees).
9. **The door to the King's old treasure in the Shrine of Amana is open.** It used to need Vendrick dead and the player human. Loot changed: section 6, phase 55.
10. **The Gutter's second Branch moved behind the Forgotten Key door** in the upper Gutter (-18,-143,-30). DATA, WEB.
11. **New way back from the Lost Bastille to the Forest**: drop off the ledge beside The Tower Apart. Optional; section 3.
12. **No other lock, key or Lockstone face changed.** The lock table is the same in every map except the one new row for that warp. DATA.

# 2. Method, and corrections to other files

- Compared for all 27 changed maps: object placements, object tables, event rows, event scripts, enemy spawns, terrain placements. The mod ships no map models, so the walking test uses the installed game's models at the mod's positions. It followed the corrected rules in the Seeker of Fire 2 recheck: ladders joined by their real height, doors read by model, breakable doors open.
- **Correction to `data.md`:** object types 120, 121 and 130 are wooden chests, metal chests and corpses, not doors, gates and levers. So `obj-120/121/130.txt` are item moves. Doors are 200, 210, 211 and 230; ladders 195; bonfires 100; fog doors 110; breakable walls 370, 1561, 1562; torch stands 260.
- **How the author removes a lock:** the real door is dropped 4 to 13 m under the floor or deleted, and usually a copy with no object number stands in its place. A copy has no lock and no script. Nothing in the files says it swings open. Both videos passed the Forest's copy, and wooden copies break when hit, so I read all copies as passable (INFERRED, S for wood and the Forest, M for metal ones).
- `source-notes/tools/walk/` still points at Seeker of Fire 2. I used a corrected copy outside the repo. Change the paths before trusting it. New tool saved: `source-notes/tools/statues.mjs` lists every petrified person, old against mod.

# 3. Doors, gates, walls, levers and warps

| Where, in player's words | Old lock or trigger | Now | Way | Sure |
|---|---|---|---|---|
| **Forest**, small room at the foot of the fallen tree: door towards Soldiers' Rest (54.6,-9.2,-198.5) | Soldier Key | Lock gone, copy in place | Opens the locked wing from the first visit | S, both videos |
| **Forest**, metal door beside the Last Giant's arena, salamander pit (89.9,-39.7,-161.8) | Iron Key | Lock gone, copy in place | Opens the pit. Loot is now a Greatsword, Bonfire Ascetic, 2 Effigies and small items | S, video took the Greatsword |
| **Forest**, three other Soldier Key doors | Soldier Key | Unchanged. Two bound to fixed doors, near Cardinal Tower (75,-9,-175) and near the courtyard (140,-8,-209) | Still need the key | S |
| **Things Betwixt**, small wooden door added at (-194,18,-154) | none | Breakable | Decoration or a small room | M |
| **Majula**, wooden panels added inside the town's houses | none | Breakable | No way gained or lost | M |
| **Lost Bastille**, door to the Ruin Sentinels, over the stone bridge (-99.7,11.9,528.1) | Woke the statue in front | Lock gone, metal copy in place, statue moved away | **Opens the way without a Branch** | S for no lock, M for the copy swinging |
| **Lost Bastille**, wooden door close by (-108.1,11.3,531.4) | plain door | Wooden copy; the real one sits under the floor | Hit it | S |
| **Lost Bastille**, cracked wall to McDuff (-150.5,0.8,576.1) | Barrel or a heavy hit | Wall still stands, but its object number is gone, so the script no longer finds it | Video CA still reached McDuff by blowing it up; the yard gate also leads there | M, see unknowns |
| **Brightstone Tseldora**, locked room below Chapel Threshold (-667.6,95.8,-4.7) | Opened from one side by script | Lock gone, metal copy | Rooms are joined by a new ladder anyway | M |
| **Brightstone Tseldora**, door by Chapel Threshold (-656.9,95.9,-16.7) | Wooden, breakable | Metal model, same plain door | Open it, don't hit it | M |
| **Aldia's Keep**, lever that lowers the hanging cages | On the laboratory floor (-702,79,-234) | In the rafters, up a new ladder (-608,93,-249) | Needed for the caged mimics and their Branch. The laboratory door still needs the Aldia Key | S, both videos |
| **Old Akelarre**, two wooden doors upstairs (-167,23,-124) and (-159,23,-125) | Opened with Rosabeth's lever | Wooden copies | Hit them. Rosabeth's gate itself is unchanged and needs its Branch | S |
| **No-man's Wharf**, metal door added at (-87.5,-61.3,520.8) | none before | Copy without a lock | Stands before two chests: Bandit Axe and Brigand set, and Repair Powder with a Titanite Shard | L: the test calls it shut |
| **Huntsman's Copse**, drawbridge behind the Skeleton Lords | Lever | Bridge placed 7 m lower, lever under the floor | **Already down.** No lever | S, both videos |
| **Shrine of Winter**, Shaded Woods | Four great souls or enough soul memory | Halves moved | **Open** | S |
| **Shrine of Amana**, vine door past Crumbled Ruins (-1091.5,-29,-410.8) | Vendrick dead and player human | Sunk 30 m, nothing in its place | **Open** | S |
| **Memory of Vammar**, chest room (53 to 58,-21,-155) | Lockstone face and hidden wall | Wall and barrier sunk about 20 m, face moved to (100,-20,-216) | **Open**: Steel set, 3 Divine Blessings, Fire Seed. The moved face guards Simpleton's and Skeptic's Spice | S |
| **Brume Tower**, upper door (-149.9,121.9,413.5) | Tower Key | Sunk 9 m, nothing in its place | **Open**: Dispelling Ring+1 side | S |
| **Brume Tower**, three walls (-205,62,418), (-212,62,398), (-159,127,418) | Break with an explosion | Same models without object numbers | May no longer break | L, see unknowns |
| **Brume Tower**, two other Tower Key doors, and the lift stone | Tower Key; Scorching Iron Scepter | Unchanged | | S |
| **Eleum Loyce**, metal panels added near Lower Garrison and the Grand Cathedral | none before | Decoration without locks | The test says one closes the direct side way at (26.8,-80.4,-280); other ways not proven. A video crossed the area without trouble | L |
| **Shulva**, wall switch by Tower of Prayer | Same | Moved 8 m to (8,28,23) | No change of way | S |

**Scripted warps** (DATA)

| Warp | Now |
|---|---|
| **Lost Bastille to the Forest, new** | A 2 m trigger low on the outer side of The Tower Apart (-152,-3,477), about 15 m below the bonfire. Entering it moves the player to (149,13,-147) in the Forest, beside the nest and the Pursuer's roof. No prompt or condition in the script. The only way my test found is a **13 m drop** from the ledge by the bonfire (-153,12,491). That should hurt a lot and may kill (M). Bonfire travel does the same job, so never require it |
| Forest nest to the Bastille | Unchanged |
| Ashen shape by The Smelter Throne to Memory of the Old Iron King | Needs the Old Iron King beaten and the Heavy Iron Key |
| All DLC altars, giants' memories, Dragon Memories, Dark Chasm exits | Unchanged. A giant's memory still needs the Ashen Mist Heart |

**Fog doors.** All fog doors are quicker to walk through (DATA column, WEB). One moved out of use: the fog into Black Gulch (-119.8,-197.8,-92.3) sits 19 m lower, so expect no fog there (S). A few in the Bastille are doubled back to back; nothing closes.

**Checked with no door, gate or lever change:** Doors of Pharros, Heide's Tower, the Blue Cathedral, Dragon Shrine, Undead Crypt, Dragon Memories, Dark Chasm, Frigid Outskirts, Harvest Valley and Earthen Peak (one ladder swapped), Iron Keep.

# 4. Ladders and bridges

All are additions unless noted. Nothing was taken away without a replacement. Heights are from the ladder models (DATA); what they join is the walking test (M).

| Map | New | Effect |
|---|---|---|
| Majula, the Pit | Gilligan's middle ladder place holds a permanent ladder at (-46,-46,-6), plus one below it at (-46,-55,-8) | The Forgotten Key door's ledge can be climbed to from below without paying for the longest ladder |
| Grave of Saints | Longer permanent ladders at (-88,-92,25), (-91,-120,31), (-102,-85,-16) | Former one-way drops can be climbed back |
| Gutter, Black Gulch | About fifteen, mostly beside former drops. (-78,-186,-97) joins the bottom, Black Gulch Mouth and Hidden Chamber back up to the huts; (-49,-148,-75) goes to the Wicked Eye Greatshield; three join the lower Black Gulch ledges | No longer a one-way descent. WEB, both videos |
| Lost Bastille | (-137,7,507) by The Tower Apart joins the lower room with the shard chest to the walkway; (-163,-1,593) joins the inner locked yard to the outer yard | Two shortcuts. The Antiquated Key door can probably be bypassed |
| Upper Ramparts | A walkway piece at (-232,9,511) | Joins the bonfire to the Southern Ritual Band side and the belfry side |
| Huntsman's Copse | Bridge piece at (-246,28,31) and ladder (-246,27,20) by Bridge Approach | **Walk to the Token of Fidelity and Lockstone pillar.** No jump. WEB |
| Harvest Valley | One ladder swapped for a like one | None |
| Brightstone Tseldora | Ladders at (-675,103,-14), (-664,102,-46), (-661,97,-61), (-603,79,-126) | The locked rooms below Chapel Threshold, the web floors, and Lower Brightstone Cove down to the camp are joined both ways |
| Aldia's Keep | Two long ladders, (-621,79,-245) and (-698,79,-254) | Up to the rafters at one end, down at the other: cage lever, Soul Geyser, way back to the start. WEB |
| Dragon Shrine | (-895,294,-520) and (-894,291,-525) | Way back down towards Shrine Entrance; joins the side with Havel's set and the Slab. May have to be kicked down from above (WEB) |
| Drangleic Castle | (-461,86,-410), from near King's Gate up to the ledge with the Hunter's Blackbow | Skips the acid room on return. May have to be kicked down from above (WEB) |
| Old Akelarre | Four short ladders in the houses | Ground floor and upper floor joined |
| Shulva, Sanctum | Nine ladders in the great shaft from (-72,-72,-46) up to (-48,3,-38), and a second lift platform (-35,-26,-49) | The one-way drop to Elana can be climbed back. WEB |
| Brume Tower | (-170,-9,456) at Iron Hallway Entrance; (-122,64,591) in the Iron Passage; seven in a chain from the tower base (-109,-5,435) to about height 25 | Ways back up. WEB |
| Eleum Loyce | (26,-86,-273) at Lower Garrison; (-66,-37,-274) at Abandoned Dwelling | Shortcuts. WEB |

# 5. Bonfires moved

| Bonfire | Now stands | Effect on the route |
|---|---|---|
| Lower Brightstone Cove | 130 m away, (-606,96,-126), above the lower end of the camp | No longer at the bottom by Ornifex. See phases 26 and 27 |
| Chapel Threshold | 18 m along the same level | None |
| Ritual Site | 55 m away (-713,79,-249), on the ground floor by the laboratory | No hidden wall on the stairs. Close to the skeleton and the laboratory |
| **The Saltfort** | From the top of Sinners' Rise to the bottom (-134,-75,633), by the cells and oil rooms | Short run to the Lost Sinner. Not at the archers any more |
| The Mines | (-606,43,467), by the Sunlight Altar | Not beside the valley gate |
| Eygil's Idol | 50 m on (-668,166,711), lower and nearer the king | Shorter run |
| Belfry Sol Approach | 23 m on (-770,197,630), same rooms | None |
| The Blue Cathedral | From below the arena to (-134,9,174), by the boss side | Light it before or beside the Old Dragonslayer. WEB saw it by the boss door |
| Forgotten Chamber | Gone from the false wall; now "Castle Drangleic Steps" (-270,47,-371), before the castle's front | **Rest and travel point outside the castle**, by the soul statues |
| Sanctum Interior | Down the shaft (-58,-40,-43), by the new ladders | Hidden wall not needed |
| Expulsion Chamber | (-303,-57,164), another part of the map | Rest elsewhere in Eleum phase 50 |
| Harval's Resting Place | Same place, renamed Knight's Resting Place | Name only |

All are DATA (S). The effects are INFERRED from the position and the unmodded steps.

# 6. Keys and progress items

| Item | Now | Reachable before its lock? |
|---|---|---|
| House Key | Cale, Forest | Yes, unchanged. Opens the mansion |
| Dragon Talon, Heavy Iron Key, Frozen Flower | Mansion cellar, with a Fragrant Branch | Yes |
| Basement Key (old Iron Key) | **No source left** | Its only lock is gone. Not needed |
| Lenigrast's Key | Shalquoir 2,000, Melentia 1,000, Chloanne 500 | Yes |
| Soldier Key | Last Giant | Yes. Fewer doors need it |
| Antiquated Key | Chest in Lucatiel's tower, unchanged | Yes |
| Bastille Key | (-165,7,567), 45 m from the old corpse, still on the Servants' Quarters side | Yes |
| Undead Lockaway Key | Unchanged | Yes |
| Fang Key | Corpse (-426,65,-199), one floor over Shaded Ruins | Yes, no Branch |
| Forgotten Key | Black Gulch giants as before, and also a metal chest near Hidden Chamber (-233,-219,-106) | Yes. Now it also guards a Branch |
| Tseldora Den Key, Brightstone Key | Unchanged | Yes |
| Token of Fidelity | Dragonrider as well as the Copse pillar | Yes, much earlier |
| Key to King's Passage, Key to the Embedded, King's Ring, Crushed Eye Orb, Aldia Key | Unchanged | Yes |
| Ashen Mist Heart | Ancient Dragon, unchanged | Yes. Still needed for the giants, Dragon Memories and Vendrick's armour |
| Rotunda Lockstone | Unchanged; also a starting gift | Yes. The gift opens the Copse side without paying Licia |
| Dragon Stone, Eternal Sanctum Key, Tower Key, Scorching Iron Scepter, Smelter Wedges (10 on finds, rest awarded), Eye of the Priestess, Garrison Ward Key | Unchanged | Yes |
| King's Crown, Soul of Vendrick | Vendrick drops both. The rest of the set lies with the King's Ring | Yes |

**The mod page's claim is right**: all DLC keys are in the mansion. Its lock is the plain House Key.

# 7. Petrified people

One rule in the spawn tables marks them, so this list is complete (DATA, S). It shows 17 in the unmodded game and **14 in the mod**.

| Where | Change | What it is worth | Spend |
|---|---|---|---|
| Things Betwixt | Moved from the third fog door to (-238,10,-163), on the way to the big ogre. That fog door is free, and the shard behind it is now a Ring of Binding | Ogre side: Bonfire Ascetic from the ogre, Rouge Water, Gold Pine Resin | Optional. Needed for the "ogre" step |
| Lost Bastille, Straid | Same | Trades, bonfire | **Yes** |
| Lost Bastille, second | From the Sentinels' door to the yard below Straid's tower (-113,4,586) | Stands by a ladder; I found nothing it closes | No |
| Shaded Woods, Rosabeth | Same | Only way to the woods | **Yes** |
| Shaded Ruins, lion by the bonfire | Same place | **Estus Flask Shard** | **Yes** |
| Shaded Ruins, Lion Mage's lion | Same place | Lion Mage set. **No Branch behind it now** | For the set |
| Shaded Ruins, lion near the pots (-421,66,-284) | Same place | Unmodded: guards minor loot | Optional |
| Shaded Ruins: Bone Dust side, Vengarl's body, Repair | **All three gone** | Free | None |
| Black Gulch | From Hidden Chamber to **Black Gulch Mouth** | The bonfire | **Yes** |
| Heide passage | Same | The shard is gone. Elite Knight set and Heide Knight set instead | For the sets |
| Dragon Aerie | From the egg bridge to (-926,284,-349) | Near the Drakekeeper's Ultra Greatsword and bones | Test found nothing closed; carry 1 |
| Shrine of Amana | From Rise of the Dead to (-937,-26,-152) | Near two chests: Manslayer, Bonfire Ascetic. **Rise of the Dead is free** | Test found nothing closed; carry 1 |
| Aldia's Keep, three | Same | One drops Forbidden Sun; the old two-Ascetic drop is gone (`items.md`) | 1 to 3 |

# 8. Branch and Lockstone counts per playthrough

**Fragrant Branches: 17 to be had, 14 statues, 4 that the route must spend** (Straid, Rosabeth, the shard lion, Black Gulch Mouth). Nothing runs short, and no Branch has to be bought.

| Order | Found | Running total if none is spent |
|---|---|---|
| Majula mansion | 1 | 1 |
| Wharf | 1 | 2 |
| Bastille, by McDuff's Workshop (-94,8,587); it was in the Pursuer's room | 1 | 3 |
| Behind the Lost Sinner | 1 | 4 |
| Harvest Valley | 1 | 5 |
| Shaded Ruins, smith's room; and a high ledge (-438,90,-316) | 2 | 7 |
| Duke in Tseldora | 1 | 8 |
| Gutter bottom (-71,-186,-99); behind the Forgotten Key door | 2 | 10 |
| Undead Crypt chest and one enemy | 2 | 12 |
| Aldia mimic | 1 | 13 |
| Dragon Shrine ledge | 1 | 14 |
| Forest king's door | 1 | 15 |
| Melentia 12,000, Magerold 7,500 | 2 | 17 |

Gone: the Lion Mage chest's Branch and Tark's reward.
By the Shaded Woods the player has 5 and must have spent 1 (Straid) and then 1 (Rosabeth).

**Pharros' Lockstones: about 20 on finds, 1 from Melentia, plus rare drops and nest trades.** All 24 faces in the Doors of Pharros, 8 in the Grave and 14 elsewhere are the same faces in the same places, except two in the Memory of Vammar.

| Found | Count |
|---|---|
| Majula mansion | 1 |
| Forest (85,-7,-142), new | 1 |
| Bastille, flooded cells | 1 |
| Copse pillar | 1 |
| Earthen Peak | 3 |
| Iron Keep | 1 |
| Shaded Woods | 3 |
| Doors of Pharros, one corpse | 3 |
| Tseldora camp side | 1 |
| Grave of Saints | 1 |
| Drangleic Castle | 1 |
| Aldia's Keep | 1 |
| Dragon Aerie | 1 |
| Eleum Loyce | 1 |

Gone: the one on the Pit beams (its corpse has no position), Ornifex's shop, both in Black Gulch.

| Face the unmodded route opens | Behind it now |
|---|---|
| Forest ballista cellar | Faraam set, First Dragon Ring, Titanite. **Not** the Chloranthy Ring |
| Belfry Luna | The belfry |
| Bastille well rooms | Soul Vessel |
| Earthen Peak bottom | Lightning Spear. The Poisonbite Ring's chest moved outside, to (-536,43,414) |
| Belfry Sol | Red Tearstone Ring and Thunder Quartz Ring+1 near by |
| Grave bridge | Same bridge |
| Optional: Santier's Spear, Crypt, Dragon Shrine armour, Amana halberd, Eleum chest (now also the **Hawk Ring**), second Iron Keep face (Flame Quartz Ring+1), Vammar spices | |

Six required faces against 7 stones by the end of Earthen Peak. **Enough at every point, if the first three go to the Forest, Belfry Luna and the well rooms.** INFERRED from the order.

# 9. The unmodded route, phase by phase

"OK" means its ways, keys and bonfires still work. Loot, enemies and shops are in `items.md` and `systems.md`.

## First playthrough

| Phase | Verdict |
|---|---|
| 00, 02 | OK |
| 01 Betwixt | Path OK. No early ogre: he is behind the statue. The third fog door is free now |
| 03 Forest 1 | Works. The Lockstone face pays other loot. The door to Soldiers' Rest is already open from the small room |
| 04 Forest 2 | Works. `restoration` and `soldiers-rest`: no Soldier Key for the fallen-tree door. The other door by the small bridge still wants it, but its chest now holds only Torches and a Large Titanite Shard: the Ring of Restoration is by The Blue Cathedral. Mansion: **also take the cellar corpse** (3 DLC keys, 1 Branch) |
| 05 Heide | OK. Dragonrider gives a Token of Fidelity |
| 06 Wharf | OK. One extra metal door in the lower houses |
| 07 Cathedral | The dragon outside is gone (WEB, `items.md`); the bridge lever is unchanged in the files. Bonfire moved up by the boss side |
| 08 Town 1 | OK |
| 09 Pursuer | OK, Soldier Key still needed by Cardinal Tower. Drangleic armour moved near the nest |
| 10 Bastille 1 | The Pursuer-room chest now holds an **Estus shard**; its Branch is by McDuff's Workshop. New ladder there. Lucatiel, barrel and gate steps stay |
| 11 Bastille 2 | **`statue`: no statue, no Branch; go straight in.** `key`: corpse moved. `straid`: OK |
| 12 Belfry Luna | OK. New walkway at Upper Ramparts |
| 13 Sinners' Rise | **`saltfort`: the bonfire is no longer up there but at the bottom, by the oil rooms.** The run to the boss is short |
| 14 Copse 1 | **`token`: walk over the new bridge or ladder, no jump** |
| 15 Purgatory | OK |
| 16 Skeleton Lords | `bridge`: already down, no lever |
| 17 Harvest | `gate`: The Mines is not on the right behind the gate; it is by the Sunlight Altar. Light it at the `altar` step |
| 18 Earthen Peak | OK |
| 19 Iron Keep 1 | OK |
| 20 Iron Keep 2 | **`key`: skip, no Iron Key exists.** Eygil's Idol is nearer the boss. The sealed door behind him can be opened at once with the Heavy Iron Key |
| 21 Town 2 | **`salamanders`, `pit-loot`: no key, no DLC key there.** Optional, can be done after the Last Giant. Buy neither spare Branch |
| 22 Shaded Woods | OK. The Shrine of Winter and Drangleic Castle can be entered from here on |
| 23 Shaded Ruins | **`fang`: take the key from the corpse; wake the lion for the shard. `repair`, `body`: no Branch. `mage`: pays no Branch back. `tark-reward`: no Branch** |
| 24 Rosabeth | `branch`, both statues: **no shards there now.** Heide's statue is for two armour sets; Betwixt's is for the ogre |
| 25 Pharros | OK, no map change at all |
| 26 Tseldora 1 | **`bottom`: Lower Brightstone Cove is elsewhere, reached from the camp's lower end by the new ladder.** Ornifex is not next door. Rewrite this phase's walks with the new ladders |
| 27 Tseldora 2 | Doors OK. Starts from the moved bonfire; use Chapel Threshold and the new ladders if shorter |
| 28 Grave | OK, and climbable back |
| 29 Gutter | OK, many ladders. **`branch`: that Branch is behind the Forgotten Key door**; come back after phase 30 |
| 30 Black Gulch | **Bring 1 Branch for Black Gulch Mouth. `hidden`: Hidden Chamber is free.** Forgotten Key also in the chest near it |
| 31 Exiles | OK. The Gutter door holds the Xanthous set, Dark Pyromancy Flame and a Branch. **Required now for the Branch count only if short.** Havel's set is in the Dragon Shrine |
| 32 Castle 1 | **`shrine`: open. New bonfire before the castle.** `acid`: no hidden bonfire behind the false wall; open the new ladder to King's Gate instead |
| 33 Castle 2 | OK |
| 34 Amana | **`gate`: Rise of the Dead needs no Branch** |
| 35 Crypt | OK |
| 36 Captive | OK |
| 37 Aldia | `upper`: Ritual Site is on the ground floor by the laboratory. `geyser`: up the new ladder. `lab`: the cage lever is in the rafters |
| 38 Dragon Shrine | Egg bridge: no statue on it. Way back by new ladders |
| 39 Throne guards | OK |
| 40 Memories | No time limit. Vammar: chest room open, face moved. Skip nothing |
| 41 Dark Chasm | OK |
| 42 Borrowed stats | OK |
| 43 to 45 Shulva | Locks OK. Can start as soon as The Rotten is beaten. New ladders back up from the bottom; Sanctum Interior stands in the shaft. The walk of `rest` and `drop` changes |
| 46, 47, 48 Brume | Can start straight after the Old Iron King. One Tower Key door less. New ladders. **`memory` and Sir Alonne: no Ashen Mist Heart, no Fume Knight, no 18 minutes** |
| 49, 50, 51 Eleum | Can start once Rosabeth's gate is open. Expulsion Chamber moved. Lower Garrison's surroundings changed; see unknowns |
| 52 Frigid | OK, no map change |
| 53, 54 Bell watch | OK |
| 55 Dragon and king | **`kings-soul`: skip. Vendrick drops his soul himself.** The open vine door holds a Soul of a Great Hero and a Titanite Slab, free any time |
| 56, 57, 58 | OK. King's Gate unchanged |
| 59 Before the next | `branches`: Aldia's statues no longer pay two Ascetics; see `items.md`. `stone`: the ogre needs the Betwixt statue woken (1 Branch) |

## Second playthrough

| Phase | Verdict |
|---|---|
| 60 Start | Works. Soldier Key again for the way up to the Pursuer |
| 61 Wharf, Straid | `branch`: second Branch is by McDuff's Workshop, not in the Pursuer's room. `key`: corpse moved |
| 62 Sinner | Saltfort at the bottom |
| 63 Copse | Bridge to the valley already down |
| 64 Peak | The Mines by the altar |
| 65 Keep | OK, shorter run to the king |
| 66 Woods | **Only Rosabeth needs a Branch.** Fang Key from the corpse. Tseldora walks as phase 26 |
| 67 Gutter | **Black Gulch Mouth costs 1 Branch.** One of the two Gutter Branches is behind the Forgotten Key door |
| 68 Castle | **No great souls needed to pass.** New bonfire outside |
| 69 Crypt | `kings-soul`: skip as above |
| 70 Aldia | Ritual Site on the ground floor |
| 71 Giant Lord | OK, no time limit |
| 71 Tower, Tower depths | **`ironkey`, `heavykey`: skip; take the mansion corpse again.** `check`: no Ashen Mist Heart needed for the memory |
| 72 Throne | OK |

## Third playthrough

| Phase | Verdict |
|---|---|
| 73 Coast | OK. The Sentinels' door also needs no Branch |
| 74 Sinner | Saltfort at the bottom. Oil rooms still want the Bastille Key |
| 75, 76 Keep | Bridge down, The Mines by the altar |
| 77 Woods | Fang Key from the corpse: no Branch, no lion |
| 78 Gutter | `gulch`: Black Gulch Mouth costs 1 Branch, Hidden Chamber none |
| 79 Castle | **`shrine` is open; the 66,600-soul or four-soul condition no longer bars the way** |
| 80, 81 Medals | OK. The altar is beside The Mines now |
| 82 King's road, King | Ways OK. **`shield`: skip the walk to the vine door; Vendrick drops the soul himself** |
| 83, 84 | OK. Harval's Resting Place has a new name |
| 85 Dragon scales | `keep`: no hidden wall; Ritual Site is on the ground floor by the laboratory. The King's Ring is still needed |

## What resets
- Unmodded rule, no change found in the tables: all keys, Branches, lit bonfires and opened doors reset. Lockstones, Ascetics and the five giants' souls stay.
- Everything the mod opened by **moving** objects is open again in each playthrough: Shrine of Winter, Sentinels' door, the two Forest doors, the Copse bridge, Amana's vine door, all added ladders. INFERRED, S: no flag is involved. Ladders that must be kicked down may be up again.
- The mansion corpse has to be collected again, so **the DLCs cost only Cale and the House Key in each playthrough**.

# 10. The objects 10236300 to 10236346 in the Copse

- **Not a room, and the player can't find them.** They exist only as table rows. No placement in the map, no position, no script and no lock names them (searched every script and object table). DATA, S.
- 10236280 and 10236290 are the same: rows without a placement.
- INFERRED: leftovers of the same author's kit as in Seeker of Fire 2, where they are placed. Never use items listed for them as a source.

# 11. Conflicts

| Point | Sources | Taken |
|---|---|---|
| Mansion key | One video summary says it comes from Shalquoir. DATA: House Key from Cale; Shalquoir sells Lenigrast's Key | DATA |
| Fang Key's place | Author: a floor above Ruined Fork Road. DATA: 19 m from the Shaded Ruins bonfire, one floor up | DATA |
| Object types 120, 121, 130 | `data.md` calls them doors, gates, levers. The items on them prove chests and corpses | This file |

# 12. Unknown, and what was tried

**Corrections after the reviews, 2026-12-30:** metal copies without a number do swing open (Tseldora and Wharf doors seen open in recordings). The open chest room is in the Memory of Orro, not Vammar. The ladder in Drangleic Castle starts raised. The Branch by McDuff's Workshop lies behind a stone figure. Older recordings show fire or a barrel carrier breaking the three walls in Brume Tower; not seen on 1.5.1. The current list of open points is to-confirm.md.

| Open | Tried | How to settle |
|---|---|---|
| Do metal copies without a number swing open: Sentinels' door, the Tseldora door, the added Wharf door | Tables, scripts, rotation compared, videos. Only the Forest's two are shown open. Both videos beat the Sentinels | In play. Fallback at the Bastille: none needed if it opens; otherwise the Belfry side |
| McDuff's cracked wall without its number | Script, table, video CA (1.0.x) blew it up | In play. Fallback: the yard gate lever from Exile Holding Cells, unchanged |
| Three explosive walls in Brume Tower | Tables only | In play; loot only |
| Does the 13 m drop to the new warp kill | Walking test, script | In play; optional |
| Which of the new ladders must be kicked down first | Tables give no difference | In play |
| Lower Garrison's side ways | Walking test split four neighbouring areas; video 13 passed | In play, or a video of 1.5 |
| What the moved statues in the Bastille yard, Dragon Aerie and Amana close | Walking test with the statue as a wall: nothing | In play |
| Whether the Betwixt statue closes the ogre side fully | A Nexus player says a statue blocks the ogre; the walking test can't reach the ogre side either way | Settled enough: 1 Branch |
| The Copse, Tseldora and Shulva walks in detail | Joins only, not each step | Per-phase pass before writing |
| Player report (1 Nov 2026) of a tree without collision by the Forest bonfire | Placement only; the files can't show it | In play |
