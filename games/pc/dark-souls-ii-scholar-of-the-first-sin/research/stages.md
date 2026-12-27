# Stages: areas, unlocks, bosses, endings, route

Edition: Scholar of the First Sin (64-bit PC), unmodded. Written 2026-12-26.

Marks: **DATA** = decoded game files (`source-notes/data/van/`). **W1**, **W2** = the two walkthroughs read whole. **FX** = darksouls2.wiki.fextralife.com, **WD** = darksouls2.wikidot.com. **INFERRED** = my reasoning, no source. In the area and boss tables, anything without a mark is W1 and/or W2. FX and WD mix the 2014 edition with Scholar; their facts are used only where the page names Scholar or where nothing suggests an edition difference (boss HP, weaknesses).

## 1. Sources

| Id | Source | Edition | Coverage | Read |
|---|---|---|---|---|
| W1 | "JJ" cheat sheet, https://raw.githack.com/JonathanJTech/dark-souls-2-sotfs-cheat-sheet/master/index.html | Scholar | Step checklist for every area, three DLCs, NG+, NG++, spells, gestures | Completely |
| W2 | movieinspired, https://movieinspired.blogspot.com/p/dark-souls-2-scholar-of-first-sin.html | Scholar (Xbox One) | Prose walkthrough, every area and boss, three DLCs, NG+ differences | Completely |
| - | movieinspired companion page, same site, `..._7.html` | Scholar | Achievements, covenants, spells, NPCs | Not read |
| FX | Pages: Bosses and most single boss pages, Shrine of Winter, Fragrant Branch, Pharros' Lockstone, Contraptions, Game Progress Route, Endings, Aldia, Bonfire Ascetic, Bastille Key, Estus Flask Shard, Sublime Bone Dust, Soul Memory | Mixed | Reference | Through a page summariser, not raw text |
| WD | /bosses, /shrine-of-winter | Mixed | Reference | Through a page summariser |
| - | gamepressure.com, TrueAchievements walkthrough 1300 | 2014 game | - | Rejected: wrong edition |
| - | dtgre.com, ludo.guide | Scholar claimed | Short main path / headings only | Not used |

Tools added: `source-notes/tools/bosses.mjs` (boss souls and the bonfire tied to each boss), `source-notes/tools/lotrefs.mjs <regex>` (which map holds a treasure lot).

## 2. Route-shaping facts

1. **Shrine of Winter** opens with the four great souls (Lost Sinner, Old Iron King, Rotten, Duke's Dear Freja) or with souls earned in the current cycle: 1,000,000 in NG, +1,000,000 per cycle, cap 8,000,000 (WD, FX; the 1,000,000 value is in DATA `EventCommonParam` 14, its use is INFERRED). For 100% all four bosses are killed anyway, so the alternative does not matter.
2. **King's Ring** (behind Vendrick in the Undead Crypt) must be worn to open the King's doors: Aldia's Keep, Throne of Want, and the door in the Forest that leads to Memory of Jeigh.
3. **Kill Vendrick before Nashandra** and talk to Aldia at all three of his appearances (last primal bonfire lit, Undead Crypt Entrance, Shrine Entrance). Otherwise the Aldia fight and the second ending are missed for that cycle (FX).
4. **The Old souls do not need NG+.** The four great bosses have a second reward lot that adds the Old soul (DATA lots 326001, 603001, 607001, 626001). FX states for Freja that a Bonfire Ascetic also gives it, and W1/W2 place them in NG+. `find.mjs` marks all four Old souls the same way: from intensity NG+1, at The Saltfort, Hidden Chamber, Eygil's Idol and Lower Brightstone Cove (DATA). That the ascetic raises the area to that intensity in NG rests on FX.
5. **Never give a spell boss soul away.** Straid and Ornifex both take Velstadt's soul; Straid's spell (Sacred Oath) is needed for the spell achievements. See section 7.
6. **Keys and Fragrant Branches are lost on NG+**; level, gear, spells, Estus, covenant ranks and giant souls stay (W1, W2).
7. **Twelve Estus shards, eleven needed** (12 lots in DATA; FX), so one may be missed.

## 3. Unlock graph

```
Things Betwixt -> Majula
Majula -> Forest of Fallen Giants (gate lever) ........ open from the start
Majula -> Heide's Tower of Flame (stairs) ............. open from the start
Majula -> Huntsman's Copse ........ pay Licia 2,000 (she moves after the Dragonrider and her Heide dialogue)
Majula -> Shaded Woods ............ 1 Fragrant Branch on Rosabeth
Majula -> Pit / Grave of Saints ... Silvercat Ring (13,400, DATA) or Gilligan's ladders
Forest: Pursuer -> eagle nest -> Lost Bastille (The Tower Apart)
Heide: Dragonrider -> No-man's Wharf: Flexile Sentry -> ship -> Lost Bastille (Exile Holding Cells)
Lost Bastille -> Sinners' Rise: LOST SINNER ................................. great soul 1
                 (Belfry Luna: 1 Lockstone)
Huntsman's Copse: Skeleton Lords -> Harvest Valley: Covetous Demon
  -> Earthen Peak: Mytha -> Iron Keep: OLD IRON KING ........................ great soul 2
                 (Undead Purgatory: side area; Belfry Sol: 1 Lockstone)
Shaded Woods: Najka -> Doors of Pharros -> Tseldora: DUKE'S DEAR FREJA ...... great soul 3
Grave of Saints -> Gutter -> Black Gulch: THE ROTTEN ........................ great soul 4
4 great souls (or souls earned) -> Shrine of Winter -> Drangleic Castle: Twin Dragonriders
  -> King's Passage: Looking Glass Knight -> Shrine of Amana: Demon of Song
  -> Undead Crypt: Velstadt -> KING'S RING
King's Ring -> Aldia's Keep: Guardian Dragon -> Dragon Aerie -> Dragon Shrine -> ASHEN MIST HEART
King's Ring -> Forest King's door -> The Place Unbeknownst
King's Ring -> Throne of Want: Watcher and Defender
Ashen Mist Heart -> Memories of Vammar, Orro, Jeigh, the Ancient Dragon, the King, the Old Iron King
Memory of Jeigh: Giant Lord -> GIANT'S KINSHIP -> Nashandra -> (Aldia) -> ending
Vendrick dead -> human-only door in Amana -> Soul of the King, King's Set
```

- DLC 1 (Sunken King): Dragon Talon, behind the Forgotten Key door in the Pit (DATA: the lot is on Majula's map `m10_04`); altar past the Rotten's primal bonfire. Forgotten Key: Black Gulch giants, with a Soul of a Giant (DATA lot 60001000).
- DLC 2 (Old Iron King): Heavy Iron Key, with Rebel's Greatshield, in the Forest's salamander pit (DATA `m10_10`); altar past the Old Iron King's primal bonfire. The pit door needs the Iron Key from Iron Keep (DATA `m10_19`); the Silvercat Ring allows an earlier drop.
- DLC 3 (Ivory King): Frozen Flower in Drangleic Castle (DATA `m20_21`); altar at the Shrine of Winter.
- Memory of the Old Iron King: Ashen Mist Heart and the Fume Knight dead.
- The Watcher and Defender can be fought with only the King's Ring. W2 does so to avoid back-to-back finales.

### Keys

| Key | Where | Opens |
|---|---|---|
| Soldier Key | Last Giant (DATA lot 309600) | Forest doors, way to the Pursuer |
| Lenigrast's Key | Melentia, 1,000 (DATA) | Majula blacksmith |
| House Key | Cale, Forest | Majula mansion |
| Antiquated Key | Lost Bastille chest near Lucatiel's tower (DATA `m10_16`) | Bastille door near the well |
| Bastille Key | Boxes at the edge of the broken bridge by Servants' Quarters (W1, FX; see Conflicts) | Lost Sinner oil rooms, Sinners' Rise door, McDuff side door, cell by Straid |
| Undead Lockaway Key | Huntsman's Copse (DATA `m10_23`) | Copse cell |
| Rotunda Lockstone | Licia, when killed (DATA lots 60006000, 60045000) | Rotunda |
| Iron Key | Iron Keep (DATA `m10_19`) | Forest salamander pit |
| Fang Key | Shaded Ruins, petrified enemy (DATA event `m10_32`) | Ornifex's room |
| Brightstone Key | Duke Tseldora (DATA lot 1140300) | Tseldora door |
| Tseldora Den Key | Pate or Creighton after their fight | Tseldora den |
| Forgotten Key | Black Gulch giants | Pit door, Gulch door to Grandahl |
| Key to King's Passage | Drangleic Castle, lift top (DATA `m20_21`) | King's Passage |
| Key to the Embedded | Demon of Song (DATA lot 602000) | Third Milfanito |
| Crushed Eye Orb | Undead Crypt (DATA `m20_24`) | Invasion of Licia |
| Aldia Key | Event in Aldia's Keep (DATA lot 60050000) | Aldia's Keep side door |
| Eternal Sanctum Key | Shulva (DATA `m50_35`) | Sanctum, Cave of the Dead side |
| Dragon Stone | Dragon's Sanctum chest (DATA) | Way to Dragon's Rest |
| Scorching Iron Scepter | Brume Tower event (DATA lot 60014000) | Tower lifts |
| Tower Key | Ash field below Foyer, three Iron Warriors (DATA `m50_36`) | Iron Passage, cursed area, memory lift |
| Eye of the Priestess | Frozen Eleum Loyce (DATA `m50_37`) | Makes Aava visible |
| Garrison Ward Key | Corpse in Eleum Loyce, nearest bonfire Abandoned Dwelling (DATA). A lot with Aava's soul also holds one, but no script refers to it | Expulsion Chamber |

## 4. Areas

Bonfire names are DATA (`text.json`); order inside an area follows W1/W2.

| Area (map) | Enter with | Bonfires | Hazards and notes |
|---|---|---|---|
| Things Betwixt (m10_02) | Start | Fire Keepers' Dwelling | Two ogres; Pursuer on the beach after both die. Branch statue: Estus shard |
| Majula (m10_04), Rosabeth side (m10_29) | From Betwixt | The Far Fire; Old Akelarre | Pit fall; mansion cellar skeleton |
| Forest of Fallen Giants (m10_10) | Open | The Crestfallen's Retreat, Cardinal Tower, Soldiers' Rest, The Place Unbeknownst | Salamander pit, ballistas, Pursuer |
| Heide's Tower of Flame (m10_31), passage to the Wharf (m10_30, INFERRED) | Open | Heide's Ruin, Tower of Flame, The Blue Cathedral | Drops into water; more knights turn hostile as you clear; dragon on the Cathedral bridge |
| No-man's Wharf (m10_18) | Dragonrider | Unseen Path to Heide | Darkdwellers fear light; archers; poison jars |
| Lost Bastille, Sinners' Rise, Belfry Luna (m10_16) | Eagle or ship | The Tower Apart, McDuff's Workshop, Exile Holding Cells, Servants' Quarters, Straid's Cell, Upper Ramparts, The Saltfort, Sinners' Rise (primal) | Exploding hollows, dogs, three to four Pursuers |
| Huntsman's Copse, Undead Purgatory (m10_23) | Licia | Undead Refuge, Bridge Approach, Undead Lockaway, Undead Purgatory | Dark, poison moths, reviving skeletons until the necromancer dies |
| Harvest Valley, Earthen Peak (m10_17) | Skeleton Lords | Poison Pool, The Mines; Lower, Central, Upper Earthen Peak | Poison mist and pools. Burn the windmill with a torch |
| Iron Keep, Belfry Sol (m10_19) | Mytha | Threshold Bridge, Ironhearth Hall, Belfry Sol Approach, Eygil's Idol, Eygil's Altar (primal) | Lava, fire jets, crowds of Alonne Knights |
| Shaded Woods, Shaded Ruins (m10_32) | Rosabeth | Ruined Fork Road, Shaded Ruins | Fog phantoms cannot be locked on; curse jars; acid; basilisks |
| Doors of Pharros (m10_33) | Najka | Gyrm's Respite, Ordeal's End | Lockstone traps, toxic rats, mastodon guards |
| Brightstone Cove Tseldora (m10_14) | Doors of Pharros | Royal Army Campsite, Chapel Threshold, Lower Brightstone Cove, Lord's Private Chamber (primal) | Spiders (torch scares them), one-way drops |
| Grave of Saints (m10_34) | Pit | Grave Entrance, Harval's Resting Place | Rats, fall damage |
| The Gutter, Black Gulch (m10_25) | Grave of Saints | Upper Gutter, Central Gutter, Black Gulch Mouth, Hidden Chamber, Sanctum of the Scorned (primal, INFERRED) | Darkness, collapsing floors, poison statues, tar worms |
| Shrine of Winter (m10_32) | Four great souls | none named | Way to the castle and DLC 3 altar |
| Drangleic Castle, King's Passage, Throne of Want (m20_21) | Shrine | King's Gate, Under Castle Drangleic, Forgotten Chamber, Central Castle Drangleic | Golem doors open when a soul-bearing enemy dies beside them; acid room; two Pursuers in NG+ |
| Shrine of Amana (m20_11) | Looking Glass Knight | Tower of Prayer, Crumbled Ruins, Rhoy's Resting Place, Rise of the Dead | Hidden drops, long-range casters |
| Undead Crypt (m20_24) | Demon of Song | Undead Crypt Entrance, Undead Ditch | A lit torch makes Agdayne and wardens hostile; bells raise phantoms |
| Aldia's Keep (m10_15) | King's Ring | Foregarden, Ritual Site | Mirrors, acid pit, basilisk, mimic |
| Dragon Aerie, Dragon Shrine (m10_27) | Guardian Dragon | Dragon Aerie, Shrine Entrance | Eggs, zip lines, drops; Drakekeepers. Do not hit the Ancient Dragon before it gives the Ashen Mist Heart |
| Memories of Vammar, Orro, Jeigh (m20_10) | Ashen Mist Heart | none | Time limit about 5 minutes, repeatable |
| Memory of the King (m50_38), Dragon Memories (m20_26) | Ashen Mist Heart | none | Dragon Memories: Ancient Dragon Soul |
| Dark Chasm of Old (m40_03) | Pilgrims of Dark, 1 Human Effigy per entry | none | Do not warp out |
| DLC 1: Shulva, Dragon's Sanctum, Dragon's Rest, Cave of the Dead (m50_35) | Dragon Talon | Sanctum Walk, Tower of Prayer, Hidden Sanctum Chamber, Priestess' Chamber, Sanctum Interior, Lair of the Imperfect, Sanctum Nadir | Switches, spikes, ghosts until their armour is broken, poison and petrify |
| DLC 2: Brume Tower, Iron Passage, Memory of the Old Iron King (m50_36) | Heavy Iron Key | Throne Floor, Upper Floor, Foyer, Lowermost Floor, The Smelter Throne, Iron Hallway Entrance | Ashen Idols (Smelter Wedges), explosive barrels, curse |
| DLC 3: Frozen Eleum Loyce, Frigid Outskirts, Old Chaos (m50_37) | Frozen Flower | Outer Wall, Abandoned Dwelling, Inner Wall, Lower Garrison, Garrison Entrance, Garrison Underground, Grand Cathedral, Expulsion Chamber | Ice golems, packs; much is frozen until Alsanna stops the storm; Outskirts blizzard and horses |

Not placed: "Last Rest of the Giants" (id 10665, Forest) and "Alva's Resting Place" (30650) exist in DATA but neither walkthrough names them.

## 5. Fragrant Branches of Yore

17 per cycle: 15 found, 2 bought (FX count; DATA gives 12 treasure or gift lots, 3 enemy lots and 2 shop rows).

| Map (DATA) | Place |
|---|---|
| m10_18 | Wharf chest, house with poison jars |
| m10_16 | Lost Bastille chest by The Tower Apart / Lucatiel's tower |
| m10_16 | Chest after the Lost Sinner |
| m10_17 | Harvest Valley, cave in the first poison pit |
| m10_25 (two) | Gutter corpse on a plank; ledge at the drop into Black Gulch |
| m10_32 (two) | Ornifex's room; Lion Mage Set chest |
| gift, lot 1502000 | Manscorpion Tark after Najka (Ring of Whispers) |
| enemy 1140300 | Duke Tseldora |
| enemy 2240100 | Undead Crypt, Insolent Spirit with the Leydia witches |
| m20_24 | Undead Crypt chest before Velstadt |
| m10_10 | Forest, ledge behind the King's door |
| enemy 1153100 | Aldia's Keep mimic |
| m10_27 | Dragon Shrine ledge chest |
| shops | Melentia 12,000 (one); Magerold 7,500 (one) (DATA) |

Corpse pick-ups belong to a bonfire that resets them, so an ascetic there should bring back that Branch (`find.mjs`; INFERRED for Branches): Poison Pool, Black Gulch Mouth, Upper Gutter, Shaded Ruins, The Place Unbeknownst. Branches in metal chests do not return.

Uses, in spending order (order INFERRED, close to W2):
1. Rosabeth (required).
2. Shaded Ruins Fang Key lion and Lion Mage lion: each leads to another Branch, so they pay for themselves.
3. Straid (boss soul spells, bonfire).
4. Heide passage and Things Betwixt: one Estus shard each.
5. Repair sorcery lion, Shaded Ruins (needed for all sorceries).
6. Vengarl's body lion, Shaded Ruins.
7. Lost Bastille statue to the Ruin Sentinels: the way in on this route. The other way once noted here has no source.
8. Black Gulch Hidden Chamber (Lucatiel's sign for the Rotten).
9. Amana, Rise of the Dead side.
10. Aldia's Keep: ogre (Dragon Acolyte Mask), two side statues (2 Ascetics; herbs and mushrooms).
11. Dragon Aerie bridge: avoidable by zip line (W1/W2).
12. Remaining Shaded Ruins statues: Bone Dust shortcut, Warlock Mask (FX).

## 6. Pharros' Lockstones, Estus shards, Bone Dust, Soul Vessels

**Lockstones placed (DATA, 20 lots):** Majula map 2 (mansion library, Pit beam), Tseldora 2, Aldia's Keep 1, Lost Bastille/Sinners' Rise 1, Earthen Peak 2, Iron Keep 1, Huntsman's Copse 1 (with a Token of Fidelity), Gutter/Gulch 2, Dragon Aerie 1, Shaded Woods 3, Doors of Pharros 1, Grave of Saints 1, Drangleic Castle 1, Eleum Loyce 1. Also Melentia 4,000 (one), and small rats, 8% (DATA drop table 22300000).

| Worth it | Reward |
|---|---|
| Forest, cellar under the ballista | Titanite Slab, Chloranthy Ring |
| Bastille, below Servants' Quarters | Belfry Luna (boss, covenant) |
| Bastille, second | Soul Vessel |
| Iron Keep, third | Belfry Sol |
| Earthen Peak, poison floor before Covetous Demon | Poisonbite Ring |
| Doors of Pharros, underwater middle face | Santier's Spear without waking the guard |
| Grave of Saints bridge (one of the two) | Whisper of Despair |
| Shrine of Amana, past Crumbled Ruins | Helix Halberd |
| Undead Crypt | Great Lightning Spear, Olenford's Staff |
| Dragon Shrine, under the stairs | Judgment Set |
| Memory of Orro, first only | Steel Armour area, hero souls; the second is a trap |
| Eleum Loyce, ballista bridge | Durgo's Hat |

Skip: Earthen Peak and Iron Keep water, Wharf light, Aldia light, other faces in Doors of Pharros and Grave of Saints (traps). The table spends 12 against 21 guaranteed.

**Estus shards (12, map from DATA, place from FX):** Things Betwixt statue; Majula well; mansion cellar; Forest early Pursuer platform; Lost Bastille chest behind McDuff's Workshop; Heide to Wharf passage statue; Huntsman's Copse lever; room opposite Old Akelarre; Gutter, top of a long ladder; Tseldora small room; Drangleic Castle, desert sorceress room; Amana walkway between bonfires two and three.

**Sublime Bone Dust (5 placed, DATA):** Heide to Wharf passage chest, Huntsman's Copse hut, Shaded Ruins chest, Grave of Saints, nearest bonfire Harval's Resting Place (FX words it as a Gutter chest), Drangleic Castle. A sixth is in the drops of enemy id 1310500, which I could not place. FX gives a flask maximum of +5.

**Soul Vessels (DATA):** Majula, Bastille lockstone room, castle, Undead Crypt, Memory of Orro, Shulva, Brume Tower (two), Eleum Loyce; one is a dialogue gift in Majula.

## 7. Bosses

**Weak and resist below are web claims and partly wrong. data/bosses.json (decoded 2026-12-26) wins**: Flexile Sentry weak to fire; Magus weak to lightning; Burnt Ivory King lightning only, resists dark; Darklurker lightning only; Looking Glass Knight strike only; Ancient Dragon no weakness.


41 encounters: 32 base, 9 DLC. Souls are DATA (`BossBattleParam`). "Ascetic at" is the bonfire id stored in the same row; its meaning is INFERRED, and it matches the bonfires FX names for the Skeleton Lords and Mytha. HP is NG (FX). S = Straid, O = Ornifex; soul uses and prices are DATA (`ShopLineupParam`). Req = needed for the ending.

| # | Boss, place | Req | Souls | HP | Weak / strong | How it fights, what to do | NPC summons | Reward and soul use | Ascetic at |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Last Giant, Forest | Yes | 10,000 | 2,530 | Dark | Stomps and sweeps; stay at the legs. At half health swings its own arm | Pate, Luet | Soldier Key. S: Giant Stone Axe | Cardinal Tower |
| 2 | Pursuer, Forest | No | 17,000 | 3,110 | Lightning, strike / dark; no bleed | Long combos, cursed thrust; circle his shield side, use the ballistas. Killing him early at Cardinal Tower removes this fight | Aflis | Ring of Blades. S: Pursuer's Ultra Greatsword or Greatshield | Cardinal Tower |
| 3 | Dragonrider, Heide | Yes | 12,000 | - | - | Pull both levers first for a full floor; slow halberd | Glencour | S: halberd, bow, twinblade or greatshield | Heide's Ruin |
| 4 | Old Dragonslayer, Cathedral of Blue | No | 20,000 | 2,880 | / dark | Spear thrusts, leap, dark burst; roll sideways | None (W1/W2), Scarlett (FX) | Old Leo Ring, Blue Sentinels. O: Dragonslayer Spear | The Blue Cathedral |
| 5 | Flexile Sentry, Wharf | For the ship; the eagle avoids it | 14,000 | 3,150 | Lightning / fire | Weapons on both sides; keep the mast between you; water slows you if you wait | Lucatiel*, Bradley | S: Warped Sword, Barbed Club or Arced Sword | Unseen Path to Heide |
| 6 | Ruin Sentinels, Bastille | No (WD) | 33,000 | - | - | Kill the first on the ledge, then two together | Bellclaire, Felicia | S: Heavy Homing Soul Arrow | McDuff's Workshop |
| 7 | Belfry Gargoyles, Luna | No | 25,000 | - | Strike, lightning (W1/W2) | Up to several at once; thin them quickly | Glencour | S: Gargoyle Bident | Upper Ramparts |
| 8 | Lost Sinner, Sinners' Rise | Yes | 45,000 | - | - | Fast greatsword; light the oil rooms (Bastille Key) or lock-on fails at range. Later intensity adds two pyromancers | Lucatiel*, Luet | Great soul. O: Lost Sinner's Sword | The Saltfort |
| 9 | Royal Rat Vanguard, Grave of Saints | No | 11,000 | 1,410 | Fire / poison | Rat swarm; the one with the mohawk is the boss | None | Rat Tail. S: Toxic Mist | Grave Entrance |
| 10 | The Rotten, Black Gulch | Yes | 47,000 | - | Thrust, lightning, bleed / strike, dark, poison | Slow cleaver, grab, burst; arms can be cut; fire pools in the arena | Lucatiel*, Schmidt, Ray | Great soul. O: Butcher's Knife | Hidden Chamber |
| 11 | Skeleton Lords, Copse | Yes | 15,000 | 780, 780, 520 | Strike, fire / thrust, magic; no poison or bleed | Each death releases small skeletons; kill one lord at a time | Creighton | S: Roaring Halberd | Undead Lockaway |
| 12 | Executioner's Chariot, Purgatory | No | 19,000 | 4,140 | Lightning, fire, bleed / strike, dark | Run between alcoves, kill two necromancers, pull the lever, then fight the horse | None (W1) | S: Chariot Lance or Shield Crossbow. NG+: Chloranthy Ring+2 | Undead Purgatory |
| 13 | Covetous Demon, Earthen Peak | Yes | 13,000 | 4,440 | Thrust, magic, fire, bleed / strike, lightning | Slow; roll-over; swallow strips your gear | None | S: Bone Scythe | The Mines |
| 14 | Mytha, Earthen Peak | Yes | 20,000 | 3,570 | Thrust, fire / slash, magic, lightning; no poison | Burn the windmill first or the floor heals her and poisons you | Thomas, Scarlett | S: Mytha's Bent Blade | Upper Earthen Peak |
| 15 | Smelter Demon, Iron Keep | No in run 1 (a bypass is described by one wiki only; no ladder found) | 32,000 | 5,970 | Strike / fire; no bleed | Burning aura; high fire block, slow combos | Lucatiel*, O'Harrah (FX) | S: Smelter Sword | Threshold Bridge |
| 16 | Old Iron King, Iron Keep | Yes | 48,000 | 6,070 | Lightning / fire, poison; no bleed | Beam and hand slams; the edge holes kill | O'Harrah | Great soul. O: Iron King Hammer | Eygil's Idol |
| 17 | Scorpioness Najka, Shaded Woods | Yes | 23,000 | 5,911 | Thrust, fire / magic; no poison | Tail stabs, burrows (leave open sand), soul spears | Tark (Ring of Whispers), Bradley | S: Soul Shower | Shaded Ruins |
| 18 | Royal Rat Authority, Doors of Pharros | No | 14,000 | - | Fire / poison | Kill the four toxic rats first, then the big one's flanks | None | Rat Tail. S: Acid Surge | Ordeal's End |
| 19 | Prowling Magus and Congregation, Tseldora | Yes | 7,000 | group | Fire, slash | Crowd; kill the casters | Benhart* | Titanite Slab, no boss soul | Royal Army Campsite |
| 20 | Duke's Dear Freja, Tseldora | Yes | 42,000 | 4,220 | Strike, fire, bleed / magic, lightning, dark; no poison | Only the two heads take real damage; beam; torch scares small spiders | Boyd, O'Harrah, Ray | Great soul, **picked up by hand** in the arena. O: Spider's Silk or Spider Fang | Lower Brightstone Cove |
| 21 | Twin Dragonriders, castle | Yes | 26,000 | - | - | Kill the archer first | Bellclaire, Ray | Dragonrider Soul again (DATA): a second weapon from Straid | Forgotten Chamber |
| 22 | Looking Glass Knight, King's Passage | Yes | 34,000 | 6,540 | Strike, magic, fire, dark / lightning; no bleed | Lightning; mirror calls a phantom, interrupt or kill it | Benhart*, Boyd, Luet | O: Thorned Greatsword or King's Mirror | Central Castle Drangleic |
| 23 | Demon of Song, Amana | Yes | 26,000 | 6,180 | Bleed, magic, dark / poison | Hit the face or arms when exposed; back away from lunges | Felicia, Schmidt | Key to the Embedded. S: Spotted Whip | Rhoy's Resting Place |
| 24 | Velstadt, Undead Crypt | Yes | 50,000 | 6,290 | Strike, lightning / dark, poison, bleed | Long hammer reach; dark buff near half health | Agdayne (no torch), Scarlett | **S: Sacred Oath**; O: Sacred Chime Hammer | Undead Ditch |
| 25 | Vendrick, Undead Crypt | For Aldia | 90,000 | 11,450 | Bleed / dark; no poison | Passive until hit. Damage divided by 32/16/8/4/2/1 with 0 to 5 giant souls held (FX). Circle his left leg | None | Opens the Soul of the King. O: Ruler's Sword, King's Ultra Greatsword or King's Shield | Undead Ditch |
| 26 | Guardian Dragon, Aldia's Keep | Yes | 37,000 | 5,270 | Magic, dark / fire | Stay at the back legs; stomp and flying fire | Luet | O: Spitfire Spear or Drakewing Ultra Greatsword | Ritual Site |
| 27 | Ancient Dragon, Dragon Shrine | No | 120,000 | 19,840 | Lightning / fire, poison, bleed, physical | Flying flame kills outright; run to the tail when it takes off | Vengarl, Melinda, Ray | Soul of a Giant, Petrified Dragon Bone | Shrine Entrance |
| 28 | Giant Lord, Memory of Jeigh | Yes | 75,000 | 5,970 | Dark / physical | As the Last Giant, harder; run straight in, the memory is timed | Benhart*, Drummond | Giant's Kinship. S: Repel | The Place Unbeknownst |
| 29 | Throne Watcher and Defender | Yes | 68,000 | - | - | Kill both within about 30 seconds or one revives the other | Benhart, Vengarl | O: Defender or Watcher greatswords and shields | King's Gate |
| 30 | Nashandra | Yes | 90,000 | 8,770 | Strike, lightning / dark, poison; no bleed | Destroy or avoid curse orbs, then stay close; beam | Benhart*, Vengarl, Ray, Bellclaire, Bradley (FX) | O: Scythe, Chime or Bow of Want | King's Gate |
| 31 | Aldia, after Nashandra | Second ending | 0 | 6,800 | Slash, lightning, magic / fire, dark, poison; no bleed | Fire aura: hit only when it drops; roots, homing fire, teleport blast | Benhart, Vengarl, Bradley (FX) | Second ending | King's Gate |
| 32 | Darklurker, Dark Chasm | No | 35,000 | 5,770 | Fire, lightning, magic / dark; no poison or bleed | Splits in two near half; keep both in view | None | S: Lifedrain Patch | Under Castle Drangleic |
| D1 | Elana, Dragon's Rest | DLC | 72,000 | - | - | Summons helpers, sometimes Velstadt; rush her | Ellie, Benhart* | O: Wrathful Axe | Sanctum Interior |
| D2 | Sinh, Dragon's Rest | DLC | 96,000 | - | - | Hitting it wears weapons fast, bring a spare; poison fire | Edde, Feeva | Crown of the Sunken King. O: Yorgh's Spear | Sanctum Nadir |
| D3 | Graverobber, Varg and Cerah, Cave of the Dead | DLC side | 60,000 | - | - | Three humans; archer first | Andrei, Aflis | Titanite Slab, Petrified Dragon Bone, Twinkling Titanite; no boss soul (DATA lot 862000) | Priestess' Chamber |
| D4 | Fume Knight, Brume Tower | DLC | 84,000 | 10,100 | None / fire; no poison or bleed | Break the four Ashen Idols first; Velstadt's Helm triggers phase two at once | Ellie, Carhillion; both make it tougher | Nadalia fragment. O: Fume Sword or Ultra Greatsword | Lowermost Floor |
| D5 | Sir Alonne, memory | DLC | 80,000 | 10,140 | Strike / thrust, fire, bleed, poison | Fast dashes; roll through | Aidel, Lorrie | O: Bewitched Alonne Sword | The Smelter Throne |
| D6 | Smelter Demon (blue), Iron Passage | DLC side | 75,000 | - | - | Magic instead of fire, delayed swings | See unknowns | O: Aged Smelter Sword | Iron Hallway Entrance |
| D7 | Aava, Eleum Loyce | DLC | 78,000 | - | - | Invisible without the Eye of the Priestess | Ellie, Glencour | O: Ivory Straight Sword | Outer Wall |
| D8 | Burnt Ivory King, Old Chaos | DLC | 92,000 | 8,040 | Dark, lightning / poison, bleed, fire | Bring all four Loyce Knights; three seal the portals, one fights with you | Lucatiel*, Shei | O: Ivory King Ultra Greatsword. Alsanna's soul, O: Eleum Loyce | Grand Cathedral |
| D9 | Lud and Zallen, Frigid Outskirts | DLC side | 56,000 | - | - | Two Aavas, the second joins mid-fight | Vengarl, Feeva, O'Harrah | O: Loyce Greatsword or Loyce Shield | Expulsion Chamber |

\* counts towards that companion's three survivals.

**Other trades (DATA).** S: Old Witch Soul, Flame Weapon 10,000; Old King Soul, Blinding Bolt 10,000; Old Dead One Soul, Numbness 5,000; Old Paledrake Soul, Crystal Soul Spear 10,000; Soul of Nadalia, Outcry 45,000. O takes the same souls for Chaos Blade, Dragonslayer Greatbow, Crypt Blacksword and Moonlight Greatsword (10,000 each) and Chime of Screams (20,000), and the Ancient Dragon Soul for Curved Dragon Greatsword. **Spells come first; weapons need a second copy of the soul.**

**Pursuer extras in Scholar:** Things Betwixt beach, Lost Bastille (three to four), Iron Keep (Ring of Blades+1), a pair in Drangleic Castle in NG+ (Ring of Blades+2).

## 8. Companions and invaders

| Companion | Meet | Survive | Result |
|---|---|---|---|
| Lucatiel | Wharf, Bastille tower, Earthen Peak, Black Gulch, Aldia's Keep | Any three of Flexile Sentry, Lost Sinner, Smelter Demon, Rotten; W2 adds the Ivory King | Set and Mirrah Greatsword, achievement |
| Benhart | Majula side of Shaded Woods after Rosabeth, castle, Memory of Orro | Any three of Prowling Magus, Looking Glass Knight, Giant Lord, Nashandra; W2 adds Elana | Bluemoon Greatsword and set |
| Pate and Creighton | Forest, Copse, then Tseldora | Choose a side | Tseldora Den Key |

She or he must be alive when the boss dies, and Lucatiel's story ends at her last talk: fill the count first. NPC phantoms work offline, but summoning needs human form.

| Invader | Where | Why it matters |
|---|---|---|
| Nameless Usurper | Castle, Undead Crypt | W2: needed before the Crushed Eye Orb works on Licia (Soothing Sunlight, needed for miracles) |
| Vorgol | Belfry Luna | Same condition (W2) |
| Armorer Dennis | Forest, Iron Keep | Early and strong for a beginner |
| Gutter Denizen | Gutter, all sconces lit | Black Witch pieces |
| Forlorn | Several; Aldia sconces | Random; scythe and set |
| Aslatiel | Aldia's Keep | Strong duel |
| Dragonfang Villard | Dragon Shrine | Near the Branch chest |
| Maldron | Brume Tower; Loyce, disguised as a helper | Do not trust the Loyce phantom |
| Woodland Child Gully, Melinda, Roenna, Sharron, Oliver, Guthry, Kindalur | Gulch, Gutter, Copse, Copse/Iron Keep, Iron Keep, Doors/Tseldora, Amana | Gear only |
| Jester Thomas, Baldyr; Rachel; Nicholai, Donna, Aurheim | DLC 1; DLC 2; DLC 3 | Gear only |

## 9. Side unlocks

- **Dark Chasm:** talk to Grandahl in three places in one cycle: Black Gulch ledge (Forgotten Key), Shaded Ruins floor hole, Under Castle Drangleic. Join the Pilgrims of Dark, clear all three, light each brazier. The Darklurker follows. Each entry costs a Human Effigy.
- **Vendrick's Blessing:** three DLC crowns and the King's Crown, shown to Vendrick in his memory; wearing one then stops hollowing. W1 says this holds for the current cycle only.
- **Soul of a Giant, five:** Black Gulch, Ancient Dragon, Memories of Vammar, Orro and Jeigh. Keep them; using one removes its effect.

## 10. Endings

| Ending | Condition |
|---|---|
| Take the throne | Giant's Kinship, Watcher and Defender, Nashandra; also offered after Aldia |
| Walk away | Vendrick dead and Aldia met three times, then beat Aldia after Nashandra and leave through the fog |

After the credits the character returns to Majula with everything open. NG+ starts only at The Far Fire.

## 11. NG+ and ascetics

- An ascetic raises one bonfire area for good, respawns its bosses and ordinary loot, and unlocks NG+ items; metal chests and Estus shards do not come back (FX).
- Old souls: burn at The Saltfort, Hidden Chamber, Eygil's Idol and Lower Brightstone Cove (bonfires from DATA, INFERRED use). This also gives the second copies for Ornifex.
- NG++: Wellager sells Bountiful Sunlight, Wrath of the Gods and Great Chaos Fireball. Covenant ranks give the same items instead (W1/W2: Blue Sentinels, Brotherhood of Blood 3). The offline cost of those ranks belongs to the covenant file; it decides whether NG+ cycles are needed at all.

## 12. Recommended first playthrough

Order from W1 and W2, which agree except where noted. **All hours are INFERRED** for a first-time player; no source gave times, and HowLongToBeat could not be read.

| # | Leg | Why here | Hours |
|---|---|---|---|
| 1 | Things Betwixt, Majula | Tutorials, Estus | 1.5 |
| 2 | Forest: Last Giant, Pursuer | Easiest first area; Melentia and Lenigrast's Key | 5 |
| 3 | Heide: Dragonrider, then Old Dragonslayer | Moves Licia; the second is optional and can wait | 3 |
| 4 | No-man's Wharf | Lucatiel, Gavlan, first Branch | 2.5 |
| 5 | Lost Bastille, Belfry Luna, Sinners' Rise | McDuff, Straid, great soul 1 | 7 |
| 6 | Huntsman's Copse, Purgatory | Two bosses, steady step up | 4 |
| 7 | Harvest Valley, Earthen Peak | Leads straight on | 5 |
| 8 | Iron Keep, Belfry Sol | Great soul 2; Iron Key | 6 |
| 9 | Shaded Woods, Doors of Pharros, Tseldora | Great soul 3; Ornifex | 9 |
| 10 | Pit, Grave of Saints, Gutter, Black Gulch | Great soul 4; Dragon Talon. W1 does this after leg 5; W2 here, when health and poison cures are better | 6 |
| 11 | Shrine of Winter, Drangleic Castle | Frozen Flower | 5 |
| 12 | Amana, Undead Crypt, King's Ring | Leave Vendrick alone for now | 7 |
| 13 | Dark Chasm and Darklurker | All three portals are open after leg 11 | 3 |
| 14 | Aldia's Keep, Aerie, Shrine | Ashen Mist Heart. Ancient Dragon now or after leg 15 | 6 |
| 15 | Giant memories, Giant Lord | Giant souls, Giant's Kinship | 2 |
| 16 | DLC 1, 2, 3 | Ashen Mist Heart is needed inside DLC 2; crowns for the Blessing | 28 |
| 17 | Vendrick with five giant souls, Soul of the King | Before Nashandra, for Aldia | 1.5 |
| 18 | Watcher and Defender, Nashandra, Aldia | Ending; the other ending needs another clear | 2 |
| 19 | Ascetics, covenants, remaining spells, further cycles | Depends on the achievement file | 25 to 60 |

About 104 hours to the first ending with all DLC, plus leg 19.

Difference from both walkthroughs: W1 puts the DLCs before Vendrick and the throne, as here; W2 allows either side of the ending.

## 13. Conflicts

| Topic | Versions | Decision |
|---|---|---|
| Bastille Key | W1, FX: by Servants' Quarters. W2: below the Saltfort ladder | W1/FX. `find.mjs` agrees: its nearest bonfire is Upper Ramparts and it resets with Servants' Quarters, not The Saltfort |
| Old Dragonslayer souls | W1 15,000; FX and DATA 20,000 | DATA |
| Looking Glass Knight souls | W1 25,500; FX and DATA 34,000 | DATA |
| Flame Weapon price | W1 10,000; W2 5,000 | DATA 10,000 |
| Estus shard at Earthen Peak | In my notes from the walkthroughs; FX does not list it | DATA: no shard on `m10_17`. The twelfth is opposite Old Akelarre |
| Gilligan's longest ladder | 12,000 or 11,000 (W2 text) | Open; check shop or dialogue data |
| Shrine of Winter count | Souls earned this cycle (WD, FX text); FX's own example contradicts its table | Souls earned this cycle |
| Old Dragonslayer, Chariot, Guardian Dragon summons | Sources disagree | Do not rely on one |
| Benhart at the throne | W1 counts Watcher and Defender; W2 does not | Do not rely on it |
| Bone Dust, Grave of Saints or Gutter | DATA: `m10_34` | Grave of Saints map |

## 14. Unknown

- A page that states outright that an ascetic gives the Old souls of the Lost Sinner, Rotten and Old Iron King in NG. DATA gives all four the same rule, and FX confirms it for Freja.
- What the bonfire id in `BossBattleParam` does, beyond the two matches.
- Aldia's exact flags. Only FX lists the three meetings; W2 says he comes if you answered him.
- Weaknesses and HP for the Dragonrider, Ruin Sentinels, Lost Sinner, Belfry Gargoyles (FX addresses tried returned 404), and for the bosses with "-" whose pages were not opened. The enemy tables should hold them.
- Summons for the blue Smelter Demon; reward of the Cave of the Dead trio.
- Locations of "Last Rest of the Giants", "Alva's Resting Place" and the Bone Dust from enemy 1310500.
- Item places inside maps rest on W1, W2 and FX; DATA confirms the map and count. `source-notes/tools/find.mjs item "<name>"` appeared at the end: it gives the nearest bonfire and the bonfire that resets each pick-up. I used it for the Branches, Lockstones, shards, Bone Dust and the keys in the conflict list, not for every item here.
- Real playing times.
