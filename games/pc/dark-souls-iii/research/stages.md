# Stages: areas, unlocks, bosses, endings, route

> **Correction 2026-12-31:** the Cemetery of Ash and the dark Untended Graves share one map file. In the dark version: Life Ring+3 (behind the throne) and Ring of Steel Protection+1 (behind the tower). In the ordinary one: Speckled Stoneplate Ring+1 (crystal lizard) and Wolf Ring+2 (outside the first arena). data/rings.json is right; places below for these four are not.

Edition: Dark Souls III on PC with Ashes of Ariandel and The Ringed City, unmodded. Written 2026-12-31.

Marks: **DATA** = decoded game files (`source-notes/data/van/`). **W1**, **W2** = the two walkthroughs (section 1). **FX** = darksouls3.wiki.fextralife.com. **INFERRED** = my reasoning. In the area and boss tables, anything without a mark is W1, W2 and/or FX. All web pages were read through a page summariser, not as raw text, so small details (which side, which corner) need a second look when a step is written.

## 1. Sources

Full source table with links and coverage per area: section 14.

Tool added: `source-notes/tools/bosses.mjs` (souls, HP for NG and NG+, damage taken, status limits). `node bosses.mjs trades` lists every soul transposition with its price. Item places come from `find.mjs`.

## 2. Route-shaping facts

1. **Main spine:** Gundyr, Vordt, Crystal Sage, Deacons, Abyss Watchers, Wolnir, Pontiff, then Yhorm and Aldrich in either order. Killing the third Lord moves you to Emma at the High Wall: Dancer, Lothric Castle, Dragonslayer Armour, Grand Archives, Twin Princes, Kiln.
2. **Two gates need a boss item:** the Small Doll (Deacons; DATA lot 2110) for Irithyll's barrier, and the Basin of Vows (Emma) for the Dancer.
3. **Cathedral before Farron Keep.** Both walkthroughs do it that way, and enemy scaling agrees: Cathedral HP x1.60, Farron Keep x1.87 (DATA, section 5). The Abyss Watchers also close several quests, so they are the first big deadline.
4. **First deadline block, before the Abyss Watchers:** Yoel's five level-ups, Orbeck's first scroll and the Golden Scroll, Eygon's sign at the Crystal Sage. W1 also warns that entering the Catacombs of Carthus is the last moment for Yoel. Finish Yoel before both.
5. **Ashes of Ariandel before the Demon Prince.** Gael cannot be summoned against Friede once the Demon Prince is dead (W2, FX).
6. **Nothing here closes the world.** The only irreversible action is choosing to start the next journey; section 11 lists the smaller doors that close.
7. **Each boss gives one soul per cycle and there are no Bonfire Ascetics** (FX). Most souls have two trades, the Nameless King's has three. Owning every trade therefore needs three cycles, which fits the NG+2 needed for the rings (section 12).
8. **37 upgraded rings exist only in later cycles:** 21 appear in NG+, 16 more in NG+2 (DATA). The +3 rings in the DLCs carry no cycle condition; the only +3 with one is Life Ring+3.

## 3. Unlock graph

```
Cemetery of Ash: IUDEX GUNDYR -> Firelink Shrine (hub)
Firelink -> High Wall of Lothric: Emma gives the Small Lothric Banner -> VORDT
  -> cliff behind Vordt -> Undead Settlement: CURSE-ROTTED GREATWOOD (optional, Transposing Kiln)
     (lift in the giant's tower) -> Road of Sacrifices -> Crucifixion Woods
Crucifixion Woods -> CRYSTAL SAGE -> Cathedral of the Deep: DEACONS ... Small Doll
Crucifixion Woods -> Farron Keep (put out 3 flames) -> ABYSS WATCHERS ... Lord 1
  -> Catacombs of Carthus -> rope bridge -> WOLNIR -> Irithyll bridge [Small Doll]
       \-> cut the bridge, climb down -> Smouldering Lake, Demon Ruins: OLD DEMON KING (optional)
Irithyll -> PONTIFF SULYVAHN -> rotating stair -> Anor Londo: ALDRICH ... Lord 2 or 3
Irithyll (Distant Manor) -> Irithyll Dungeon -> Profaned Capital: YHORM ... Lord 2 or 3
Third Lord dead -> moved to Emma: Basin of Vows -> DANCER -> ladder
  -> Lothric Castle -> DRAGONSLAYER ARMOUR -> Grand Archives [key] -> TWIN PRINCES ... Lord 4
  \-> left at the ladder: Consumed King's Garden (optional) -> OCEIROS
        -> Path of the Dragon gesture, and illusory wall -> Untended Graves -> CHAMPION GUNDYR
             -> dark Firelink: Eyes of a Fire Keeper
Path of the Dragon at the statue in Irithyll Dungeon -> Archdragon Peak (optional)
  -> ANCIENT WYVERN -> ring the bell -> NAMELESS KING
4 Cinders on the thrones -> Fire Keeper -> Flameless Shrine -> Kiln: SOUL OF CINDER -> ending

DLC 1: Gael, Cleansing Chapel -> Painted World of Ariandel -> SISTER FRIEDE
         \-> cut the rope bridge -> Depths -> CHAMPION'S GRAVETENDER (optional)
DLC 2: bonfire after Friede, or bonfire at the Kiln before Soul of Cinder
  -> Dreg Heap -> DEMON PRINCE -> Small Envoy Banner -> Ringed City
     -> knock Midir off the bridge -> MIDIR (optional)
     -> church: HALFLIGHT -> Filianore's egg -> Filianore's Rest -> SLAVE KNIGHT GAEL
```

- **Early Dancer.** Killing Emma also gives the Basin of Vows (DATA lot 52302), so the Dancer and Lothric Castle can be opened from the High Wall. It is an intended option, not a glitch, but the Dancer has 5,111 HP and hits at x2.16 (DATA). Not for a first run.
- **Emma's banner** also drops if she dies (DATA lot 52300), so it cannot be lost.

### Keys and gate items

Places are DATA (`find.mjs`) unless marked.

| Item | Where | Opens |
|---|---|---|
| Tower Key | Shrine Handmaid, 20,000 souls | Tower behind Firelink: Fire Keeper Soul, Estus Ring, way to the rafters. A tree jump reaches the roof without it (W2, FX) |
| Cell Key | High Wall, room next to the Estus Shard | Greirat's cell below Tower on the Wall |
| Small Lothric Banner | Emma, by talking | Cliff behind Vordt |
| Lift Chamber Key | Ringfinger Leonhard, by talking (after a Pale Tongue, W1) | Door below Tower on the Wall, Darkwraith |
| Grave Key | Shrine Handmaid, 1,500 souls, after Mortician's Ashes | Settlement sewer: Irina, Velka's statue |
| Transposing Kiln | Greatwood | Ludleth's soul trades |
| Small Doll | Deacons | Irithyll barrier |
| Jailbreaker's Key | Irithyll Dungeon, last cell of the first floor | Dungeon doors, shortcut |
| Old Cell Key | Irithyll Dungeon, chest near the sleeping giant | Siegward's cell |
| Jailer's Key Ring | Profaned Capital roof side | Karla's cell, Prisoner Chief's Ashes |
| Basin of Vows | Emma, after three Lords | Altar behind her: Dancer |
| Grand Archives Key | Gotthard's body beside the Archives door, after three Lords (W1) | Grand Archives |
| Path of the Dragon | Beside the dragon body past Oceiros (WEB) | Archdragon Peak |
| Eyes of a Fire Keeper | Untended Graves, dark Firelink, illusory wall | Second ending |
| Contraption Key | Sir Vilhelm, Corvian Settlement | Attic stair to the Painter, Snowy Mountain Pass |
| Small Envoy Banner | Beside The Demon Prince bonfire | Ringed City |

"Bridge Key" and "Dungeon Ground Floor Key" exist as names, but no source gives them (DATA). Ignore them.

## 4. Areas

Bonfire names are DATA (`BonfireWarpParam`, 78 different ones). Order inside an area follows W1, W2 and FX.

| Area (map) | Enter with | Bonfires | Shortcuts | Hazards and notes |
|---|---|---|---|---|
| Cemetery of Ash (m40) | Start | Cemetery of Ash, Iudex Gundyr | None | Crystal lizard on the right-hand path: come back later. Five Firebombs near the boss |
| Firelink Shrine (m40) | Gundyr | Firelink Shrine | Ladder kicked down from the roof | Sword Master outside; Estus Shard in the rafters |
| High Wall of Lothric (m30_00) | Firelink | High Wall of Lothric, Tower on the Wall, Vordt of the Boreal Valley, Dancer of the Boreal Valley | Lift from the plaza to the first bonfire | Wyvern fire, two Pus of Man, mimic, Winged Knight, Lothric Knights |
| Undead Settlement (m31) | Banner | Foot of the High Wall, Undead Settlement, Dilapidated Bridge, Cliff Underside, Pit of Hollows | Sewer door to Dilapidated Bridge (Grave Key); giant's tower lift | Giant archer (make peace), Evangelists, fire demon with Siegward |
| Road of Sacrifices, Crucifixion Woods (m33) | Lift under the giant's tower | Road of Sacrifices, Halfway Fortress, Crucifixion Woods, Crystal Sage | Farron Keep Perimeter lift back to the Road | Great crabs, two Exile Watchdogs, Black Knight, lycanthropes |
| Cathedral of the Deep (m35) | Crystal Sage | Cathedral of the Deep, Cleansing Chapel, Rosaria's Bed Chamber, Deacons of the Deep | Two doors and a lift that open towards Cleansing Chapel | Two giants, maggot bleed (hold a torch), Patches' trap bridge, mimics |
| Farron Keep (m33) | Crucifixion Woods, past the two watchdogs | Farron Keep, Keep Ruins, Old Wolf of Farron, Farron Keep Perimeter, Abyss Watchers | Perimeter to Road of Sacrifices | Poison swamp, slow walking, basilisks, Elder Ghrus; Stray Demon above the keep |
| Catacombs of Carthus (m38) | Abyss Watchers | Catacombs of Carthus, High Lord Wolnir | Lever door near the bridge | Rolling skeleton ball, reviving skeletons, arrow traps, Tsorig |
| Smouldering Lake, Demon Ruins (m38) | Cut the rope bridge and climb down | Abandoned Tomb, Old King's Antechamber, Demon Ruins, Old Demon King | Ballista can break the floor in the middle of the lake | Ballista, Carthus Sandworm, lava, basilisks, Black Knights, illusory walls |
| Irithyll of the Boreal Valley (m37) | Small Doll | Irithyll of the Boreal Valley, Central Irithyll, Church of Yorshka, Distant Manor, Water Reserve, Pontiff Sulyvahn | Gate to Central Irithyll | Bridge beast, Pontiff Knights (frost), Silver Knights, two more beasts in the Water Reserve |
| Irithyll Dungeon (m39) | Distant Manor | Irithyll Dungeon | Jailbreaker's Key door; lift to the bottom | Jailers cut your maximum HP; pull them one at a time. Basilisks, mimics, sleeping giant |
| Profaned Capital (m39) | Dungeon, over the bridge | Profaned Capital, Yhorm the Giant | None needed | Gargoyles, toxic swamp, Monstrosities of Sin, headless sorceresses |
| Anor Londo (m37) | Pontiff; turn the round stair with its lever | Anor Londo, Prison Tower, Aldrich, Devourer of Gods | Stair turn; lift after Aldrich to Gwynevere's room | Silver Knight archers, Deacons and slime in the hall; invisible bridge to Yorshka |
| Consumed King's Garden (m30_00) | Dancer, left at the top of the ladder | Oceiros, the Consumed King | Door to the lift near Lothric Castle | Toxic pool, Pus of Man, rotten slugs, two Cathedral Knights. The Estus Shard needs a jump off the moving lift |
| Untended Graves (m40) | Illusory wall behind the chest past Oceiros | Untended Graves, Champion Gundyr | None | Dark; Black Knights, Grave Wardens (bleed), Kriemhild invades |
| Lothric Castle (m30_01) | Dancer, straight ahead | Lothric Castle, Dragon Barracks, Dragonslayer Armour | Lifts back towards the castle start | Two wyverns: killing the Pus of Man at their feet removes them. Lothric Knights, mimics, Boreal Outrider |
| Grand Archives (m34_01) | Dragonslayer Armour, Grand Archives Key | Grand Archives, Twin Princes | Main entrance lever; lift from the roofs; long lift to the boss | Curse hands (dip your head in wax), Crystal Sage, Gertrude's Knights, three hostile NPCs |
| Archdragon Peak (m32) | Path of the Dragon | Archdragon Peak, Dragon-Kin Mausoleum, Great Belfry, Nameless King | None needed | Man-serpents, summoner of Drakeblood and Havel phantoms, second wyvern, rock lizards |
| Kiln of the First Flame (m41) | Four Cinders | Flameless Shrine, Kiln of the First Flame, The First Flame | None | DLC 2 bonfire is here too |
| Painted World of Ariandel (m45) | Gael | Snowfield, Rope Bridge Cave, Ariandel Chapel, Corvian Settlement, Snowy Mountain Pass, Sister Friede, Depths of the Painting, Champion's Gravetender | Pass lift to the attic; fallen trees; cut rope bridge as a ladder | Wolf packs, Millwood Knights, Corvian Knights (bleed), Birch Women, frost crabs. Leave the Gravetender room by warp or Homeward Bone |
| The Dreg Heap (m50) | Friede or Kiln | The Dreg Heap, Earthen Peak Ruins, Within the Earthen Peak Ruins, The Demon Prince | Mostly one-way drops: warp back for what you skip | Three angels; each stops for good when its summoner dies. Murkmen, Harald knights, poison pool, Zoey |
| The Ringed City (m51_00) | Small Envoy Banner | Mausoleum Lookout, Ringed Inner Wall, Ringed City Streets, Shared Grave, Church of Filianore, Darkeater Midir | Swamp gate and tower lift, both back to Ringed Inner Wall | Two Judicator giants with phantom archers, Ringed Knights, cursed clerics, Dragonslayer Armour copy, Midir on the bridge |
| Filianore's Rest (m51_01) | Halflight, then touch the egg | Filianore's Rest, Slave Knight Gael | None | Shira (if left alive), one Ringed Knight |

**Purging Monument, Ringed City:** the ladder needs the "Show Your Humanity" puzzle near Ringed City Streets. Stand in the dark swamp water, use Chameleon or a Young White Branch until you become a humanity sprite, then walk back to the inscribed wall: a ladder drops. The branch form cycles, so carry about three; FX notes three on bodies by a tree near the swamp (WEB: search extracts of FX, Fandom, Eurogamer and others, pages not opened).

### Estus Shards and Undead Bone Shards (DATA)

- **Estus Shards, 11:** High Wall, Undead Settlement, Crucifixion Woods, Farron Keep, Cathedral (outside Cleansing Chapel), Smouldering Lake, Irithyll Dungeon (mimic), Anor Londo chest before Aldrich, Consumed King's Garden (lift ledge), Grand Archives roof, Firelink rafters. `find.mjs` lists 10; the eleventh is lot 3000650, called from the High Wall/Garden map's start-up event instead of a fixed corpse (DATA); FX gives the lift ledge. Flask maximum 15.
- **Undead Bone Shards, 10:** Settlement (by the white birch), Farron Keep (below the Old Wolf), Cathedral, Carthus (skeleton ball), Sandworm, Demon Ruins, Irithyll (below Yorshka), Profaned Capital bonfire, Lothric Castle (under the wyvern bridge), Grand Archives roof. Flask maximum +10. The Sandworm shard is lot 22000001: `find.mjs` shows it as a talk gift from Greirat, but its flag 53800941 belongs to the Smouldering Lake map, which fits FX.

## 5. Level and weapon level per area

**Enemy scaling is DATA** (`SpEffectParam`: multiplier on HP and attack for nearly every enemy in the area). It is the best objective order. Levels: FX's route page; DLC levels: FX for DLC 2, INFERRED for DLC 1. Weapon level: W2's targets where it gives one, otherwise INFERRED from which stones the area holds.

| Area | HP x | Attack x | Level | Weapon | Upgrade stones (DATA) |
|---|---|---|---|---|---|
| Cemetery of Ash | 1.00 | 1.00 | start | +0 | 1 shard |
| High Wall | 1.12 | 1.11 | 10 to 22 | +1 | 3 shards |
| Undead Settlement | 1.27 | 1.26 | 22 to 35 | +2 | 6 shards |
| Road, Crucifixion Woods | 1.55 | 1.35 | 30 to 45 | +2 to +3 | 12 shards with Farron Keep |
| Cathedral of the Deep | 1.60 | 1.43 | 30 to 45 | +3 | 7 shards; giants drop large ones (W2) |
| Farron Keep | 1.87 | 1.57 | 35 to 45 | +4 | Unlimited shards from Dreamchaser's Ashes, 800 each |
| Catacombs of Carthus | 2.13 | 1.69 | 40 to 50 | +4 | 14 large shards with the lake |
| Smouldering Lake | 2.72 | 2.05 | 45 to 55 | +5 | - |
| Irithyll | 2.62 | 1.82 | 50 to 60 | +5 | Unlimited large shards from Easterner's Ashes, 4,000 each |
| Dungeon, Profaned Capital | 2.68 | 1.95 | 55 to 65 | +5 to +6 | 9 large shards |
| Anor Londo | 3.10 | 2.16 | 55 to 65 | +6 | - |
| Dancer | 3.10 | 2.16 | 60 to 70 | +6 | - |
| Consumed King's Garden | 3.43 | 2.20 | 65 to 75 | +6 to +7 | 4 chunks |
| Untended Graves | 3.42 | 2.24 | 70 to 85 | +7 to +8 | 2 chunks |
| Lothric Castle | 3.68 | 2.26 | 70 to 90 | +8 | 9 chunks, 1 slab |
| Grand Archives | 4.40 | 2.31 | 75 to 90 | +9 to +10 | 11 chunks, slabs |
| Archdragon Peak | 4.47 | 2.37 | 80 to 100 | +10 | Unlimited chunks from Dragon Chaser's Ashes, 13,000 each |
| Kiln | 4.52 | 2.28 | 85 to 110 | +10 | - |
| Painted World | 4.47 | 2.37 | 80 to 100 | +9 to +10 | 1 slab placed, 2 more from events |
| Dreg Heap | 5.25 | 2.49 | 100 to 120 | +10 | 1 slab |
| Ringed City | 5.42 | 2.54 | 100 to 125 | +10 | 10 chunks, slabs |

- FX asks 95 to 120 for Archdragon Peak and the Kiln. The scaling puts the Peak level with DLC 1, so 80 to 100 is my lower figure for a careful player with a +10 weapon.
- **The Painted World can be entered from the Cathedral on, but its enemies are scaled like Archdragon Peak.** Wait until after the Grand Archives.
- **Smouldering Lake hits harder than Irithyll** although it opens first. Enter it after lighting Central Irithyll, as W2 does.

## 6. Bosses

25 encounters: 19 base, 2 in DLC 1, 4 in DLC 2. HP, souls, damage taken and status limits are **DATA**. HP and absorption were checked against FX for Gundyr and Vordt (exact), and HP for Pontiff, Yhorm, Friede, Midir and Gael (exact).

Rows with several values list the parts in fight order.

**Damage taken** in percent, 100 = normal; higher = weaker. Order: slash / strike / thrust, then magic / fire / lightning / dark. **Status** = build-up needed for poison / bleed / frost; "-" = immune (999); toxic equals poison. Req = needed for the ending.

| # | Boss, place | Req | Souls | HP NG (NG+) | Slash/strike/thrust | Mag/fire/ltn/dark | Pois/bleed/frost | Best damage |
|---|---|---|---|---|---|---|---|---|
| 1 | Iudex Gundyr, Cemetery | Yes | 3,000 | 1,037 (3,561) | 82/88/84 | 95/98/**114**/62 | -/200/63 | Lightning, frost |
| 2 | Vordt, High Wall | Yes | 3,000 | 1,328 (4,146) | 62/82/64 | 76/82/85/**127** | -/-/- | Dark, strike |
| 3 | Curse-rotted Greatwood, Settlement | No | 7,000 | 5,405 (15,444) | **175**/120/**175** | 114/**210**/120/120 | -/-/- | Fire on the sacs |
| 4 | Crystal Sage, Crucifixion Woods | Yes | 8,000 | 2,723 (6,413) | 122/119/120 | 60/100/98/100 | 84/112/154 | Any physical; poison and bleed work |
| 5 | Deacons of the Deep, Cathedral | Yes | 13,000 | 4,099 (8,796) | 123/119/121 | 54/100/102/56 | 252/252/112 | Physical, wide swings |
| 6 | Abyss Watchers, Farron Keep | Yes, Lord | 18,000 | 1,548 per bar (3,250) | 82/86/84 | 90/92/**112**/65 | -/542/112 | Lightning, frost |
| 7 | High Lord Wolnir, Carthus | Yes | 22,000 | 7,052 (13,010) | 66/91/64 | 76/72/60/30 | -/-/- | Break the bracelets; strike |
| 8 | Old Demon King, Demon Ruins | No | 25,000 | 5,301 (7,745) | 98/102/100 | 95/**22**/96/100 | 542/-/- | Anything but fire |
| 9 | Pontiff Sulyvahn, Irithyll | Yes | 28,000 | 5,106 (7,777) | 103/98/**120** | 88/92/95/95 | 252/252/252 | Thrust |
| 10 | Yhorm, Profaned Capital | Yes, Lord | 36,000 | 27,822 (41,149) | 83/95/85 | 95/**0**/112/100 | -/-/- | Storm Ruler |
| 11 | Aldrich, Anor Londo | Yes, Lord | 50,000 | 4,727 (6,126) | 102/98/103 | 35/**112**/100/25 | -/252/252 | Fire |
| 12 | Dancer, High Wall | Yes | 60,000 | 5,111 (6,625) | 78/81/80 | 81/82/83/**126** | -/252/- | Dark |
| 13 | Oceiros, Garden | No | 58,000 | 8,087 (9,632) | 78/82/85 | 60/80/**140**/78 | -/252/112 | Lightning |
| 14 | Champion Gundyr, Untended Graves | No | 60,000 | 4,956 (6,265) | 79/85/81 | 88/90/**112**/95 | 252/252/112 | Lightning, parry |
| 15 | Dragonslayer Armour, Lothric Castle | Yes | 64,000 | 4,581 (5,456) | 65/75/65 | 76/80/28/32 | -/-/84 | Frost, fire, strike |
| 16 | Lorian, then Lothric, Archives | Yes, Lord | 85,000 | Lorian 4,294, later 3,436; Lothric 5,799 | Lorian 78/82/80; Lothric 122/118/120 | Lorian 95/98/**120**/30; Lothric 53/98/96/27 | -/252/84 and 252 | Lightning, then physical on Lothric |
| 17 | Ancient Wyvern, Archdragon Peak | For the Peak | 70,000 | 7,873 (7,881) | 32/34/44 | 46/20/**95**/52 | 542/542/63 | One plunge on the head |
| 18 | King of the Storm, then Nameless King | No | 80,000 | 4,577 (4,582), then 7,100 (7,108) | 79/82/98, then 78/81/80 | 90/65/**131**/100, then 76/77/**17**/**108** | 252/252/154, then -/252/252 | Lightning on the dragon, dark on the king |
| 19 | Soul of Cinder, Kiln | Yes | 100,000 | 6,557 (6,655); phase 2 heals to about 4,209 (FX) | 83/88/83 | 81/65/**95**/85 | -/252/542 | Lightning; avoid fire |
| A1 | Gravetender and wolves, then Greatwolf | No | 60,000 | 2,791 (FX), Greatwolf 4,193 | Greatwolf 98/90/102 | 95/**116**/93/93 | 154/112/252 | Fire, bleed |
| A2 | Sister Friede, 3 phases | DLC 1 | 72,000 | 4,863; 7,150 (pair); 6,864 | Friede 108/102/108; Ariandel 130/126/134 | Friede 61/84/97/95; Ariandel 98/119/**127**/**127** | Friede 542/252/-; Ariandel 112/154/154 | Bleed and frost on Ariandel; bleed on Friede |
| R1 | Demon in Pain and Demon from Below, then Demon Prince | DLC 2 | 100,000 | 7,045 each; Prince see section 13 | **118**/99/102 | 80/**22**/78/83; Prince fire 0 | -/252/-; Prince immune | Slash |
| R2 | Halflight, Spear of the Church | DLC 2 | 80,000 | 3,350 (FX) | NPC with armour | FX: lightning | FX: frost | Kill the guardian first |
| R3 | Darkeater Midir | No | 150,000 | 15,860 (16,098) | 47/48/55 | 25/24/39/**11** | -/-/- | Physical on the head |
| R4 | Slave Knight Gael | DLC 2 | 120,000 | 15,037 (15,263) | 62/66/66 | 56/58/59/28 | 252/252/154 | Frost, poison |

**Where wikis and data disagree, data wins:** the FX boss list calls Gundyr weak to fire (98: normal), Wolnir weak to dark (30: strongly resists), Champion Gundyr resistant to bleed (252, average) and the Demon Prince weak to dark (83).

### How each fight goes

| Boss | Phases and what to do | Offline helpers |
|---|---|---|
| Iudex Gundyr | Halberd sweeps. At half health a black mass grows from him; throw the five Firebombs then | None |
| Vordt | Stay under or behind him. At half health: three or four charges, then ice breath | Sword Master (kill him at Firelink first), Lion Knight Albert |
| Greatwood | Hit the pale sacs, not the bark. The floor collapses, then a white arm joins; stay behind it | None found |
| Crystal Sage | Stay close and interrupt. At half health copies appear: they cast blue and fall in one hit, the real one casts purple | Eygon (after freeing Irina; gone after the Abyss Watchers) |
| Deacons | Kill whoever glows red; then the Archdeacon. Kill the blue-robed healers, leave the curse fog | Anri, Horace, Sirris |
| Abyss Watchers | Extra Watchers join and one of them fights the others: let them. Second health bar: burning sword and fire trails | Sirris, Gotthard, Londor Pale Shade; Heysel only through Rosaria |
| Wolnir | Break three bracelets. Run towards him out of the dark breath; skeletons and sword get worse per bracelet | None |
| Old Demon King | Medium range, attack after slow swings. Late burst leaves him exhausted | Cuculus, Tsorig |
| Pontiff | Fast fire and magic swords; his first strike can be parried. Around half health he grows wings and calls a copy that shows his next move: kill it as it forms | Gotthard, Londor Pale Shade, Anri |
| Yhorm | Run to the throne, take the Storm Ruler, hold its skill until charged, hit him. Phase 2 adds fire | Siegward arrives by himself if his quest is up to date |
| Aldrich | Stay on his body, not the tail. After about 70% his fire trails and arrow rain start: run sideways, use pillars | None in your own world |
| Dancer | Stay behind her or near a pillar, roll left against the grab. At half health second sword and long spins: back off | None reliable (section 13) |
| Oceiros | Phase 2 after the baby's cry: charges and curse breath. Stay by the rear legs in the middle of the room | Hawkwood |
| Champion Gundyr | Gundyr without the mass. From about 65% health he chains and kicks; parry the halberd | Sword Master |
| Dragonslayer Armour | Shield bashes and lightning slams; from phase 2 butterflies fire from above. Railings break | Eygon, Sirris |
| Twin Princes | Lorian teleports: listen and roll. Then Lothric rides on his back: hit Lothric from behind. If Lorian falls first he is revived; the fight ends when Lothric dies | Orbeck, Sirris |
| Ancient Wyvern | Run past it, climb, plunge onto the head: dies in one hit | None |
| Nameless King | Phase 1: hit the dragon's head, but keep the lock on the king. On foot: delayed swings, roll late, stay close | None; summons need Hawkwood out of the way (FX) |
| Soul of Cinder | Sword, sorcery, pyromancy and spear styles, then a second bar with a five-hit combo that ends in a blast | Yuria, Londor Pale Shade |
| Gravetender | Wolves first, then the man, then the Greatwolf at about half his health. Beating the Greatwolf twice in the field lowers its bar (W2) | None |
| Friede | 1: ice and invisibility, wait for the leap. 2: attack Ariandel. 3: black flame, punish the end of long combos | Gael from phase 2, no extra boss HP (FX) |
| Demon Prince | Fight one at a time and stay near its legs. The last one killed decides phase 2: from Below last = chasing fireballs; in Pain last = laser sweep | Gael, Lapp |
| Halflight | Offline an NPC. A church guardian heals him: kill it, a second comes at half health | Patches (after Lapp's quest) |
| Midir | Drive him off the bridge first. In the arena stay in front, hit the head; phase 2 adds dark beams and homing orbs | Shira; FX and W2 advise against her |
| Gael | 1: beast-like leaps, until about a third is gone. 2: cape and crossbow. 3: lightning on the skull marks, stay mobile | None in FX |

### Boss souls and trades (DATA: `ShopLineupParam`, prices in souls)

| Soul | Trades at Ludleth (needs the Transposing Kiln) |
|---|---|
| Vordt | Vordt's Great Hammer 0; **ring** Pontiff's Left Eye 0 |
| Rotted Greatwood | Hollowslayer Greatsword 1,000; Arstor's Spear 1,000 |
| Crystal Sage | Crystal Sage's Rapier 0; **spell** Crystal Hail 1,500 |
| Deacons | Cleric's Candlestick 0; **spell** Deep Soul 0 |
| Blood of the Wolf (Watchers) | Farron Greatsword 0; Wolf Knight's Greatsword 10,000 |
| Wolnir | Wolnir's Holy Sword 0; **spell** Black Serpent 0 |
| Old Demon King | Old King's Great Hammer 0; **spell** Chaos Bed Vestiges 5,000 |
| Pontiff | Greatsword of Judgment 3,000; Profaned Greatsword 3,000 |
| Yhorm | Yhorm's Great Machete 0; Yhorm's Greatshield 0 |
| Aldrich | Darkmoon Longbow 5,000; **spell** Lifehunt Scythe 5,000 |
| Dancer | Dancer's Enchanted Swords 0; **spell** Soothing Sunlight 5,000 |
| Oceiros | Moonlight Greatsword 10,000; **spell** White Dragon Breath 10,000 |
| Champion Gundyr | Gundyr's Halberd 0; **ring** Prisoner's Chain 0 |
| Dragonslayer Armour | Dragonslayer Greataxe 0; Dragonslayer Greatshield 0 |
| Twin Princes | Lorian's Greatsword 0; Lothric's Holy Sword 5,000 |
| Nameless King | Dragonslayer Swordspear 10,000; Storm Curved Sword 5,000; **spell** Lightning Storm 5,000 |
| Soul of the Lords (Cinder) | Firelink Greatsword 15,000; **spell** Sunlight Spear 10,000 |
| Friede | Friede's Great Scythe 10,000; Rose of Ariandel 3,000 |
| Demon Prince | Demon's Scar 10,000; **spell** Seething Chaos 10,000 |
| Midir | Frayed Blade 5,000; **spell** Old Moonlight 15,000 |
| Gael | Gael's Greatsword 20,000; Repeating Crossbow 5,000 |
| Soul of a Demon (fire demon in the Catacombs of Carthus, DATA) | Demon's Greataxe 0; Demon's Fist 0 |
| Soul of a Stray Demon (Farron Keep) | **spell** Boulder Heave 0; **ring** Havel's Ring 5,000 |
| Soul of Rosaria (Leonhard's invasion, Anor Londo) | **spell** Bountiful Sunlight 0 |

- **Spells and rings first:** 13 spells and 3 rings come only from this list as far as the shop table shows. Take them in NG, the weapons in NG+ and NG+2.
- Iudex Gundyr, the Ancient Wyvern, the Gravetender and Halflight give no soul. Their rewards (DATA): Coiled Sword; Dragon Head Stone; Champion's Bones and Valorheart; Titanite Slab and Filianore's Spear Ornament. Midir also gives the Spears of the Church, Gael the Blood of the Dark Soul.
- Keep every boss soul. Never consume one.

## 7. Optional areas and what they are for

| Area | Why 100% needs it |
|---|---|
| Greatwood, Pit of Hollows | Transposing Kiln; Mound-makers; Hodrick in Sirris's quest |
| Smouldering Lake, Demon Ruins | Boss, Horace, two pyromancy tomes, Estus Shard, two Bone Shards. Take the Speckled Stoneplate Ring while the ballista still fires (W2) |
| Water Reserve | Two beasts, Aldrich Faithful covenant |
| Consumed King's Garden | Oceiros, Path of the Dragon, Estus Shard |
| Untended Graves | Champion Gundyr, Eyes of a Fire Keeper, Coiled Sword Fragment |
| Archdragon Peak | Two bosses, Hawkwood's end, unlimited chunks |
| Firelink tower | Fire Keeper Soul, Estus Ring |
| Profaned Capital swamp building | Tome and scroll items |
| Depths of the Painting | Gravetender |
| Ringed City: Midir, Purging Monument, Dragonslayer copy, Shira's shrine | Boss, covenant, Lapp |

## 8. Quest deadlines that affect area order

Details belong in `missables.md`. Only the ordering pressure is listed.

| Before this | Do this |
|---|---|
| Greatwood | Ride the cage carrier to Hodrick, or he is only reachable later through Sirris (W1) |
| Offering a Pale Tongue to Rosaria | Finish Sirris. Rosaria's bonfire itself is safe |
| Crystal Sage and Abyss Watchers | Eygon's sign, Orbeck's first scroll (W1: before the fourth boss) |
| Abyss Watchers and the Catacombs | Yoel's five level-ups; Golden Scroll to Orbeck; Anri and Horace at Firelink after the Deacons |
| Wolnir | Anri in the Catacombs; Horace in Smouldering Lake with the report to Anri (W1) |
| Pontiff | Anri at the Church of Yorshka; Siegward in the Irithyll kitchen; Sirris against Creighton |
| Aldrich | Anri's ceremony for the usurpation ending; Yuria's dialogue |
| Yhorm | Free Siegward with the Old Cell Key |
| Third Lord | Any High Wall business with Emma, who then dies |
| Dragonslayer Armour, Twin Princes | Greirat's last errand with Patches sent after him; all four scrolls to Orbeck |
| Demon Prince | Friede with Gael; Lapp's talks and slab at Earthen Peak Ruins |
| Halflight | Lapp's last scene, which turns his helper sign into Patches' |
| Gael | Shira |
| Soul of Cinder | Decide the ending: Fire Keeper's eyes, Dark Sigils |

## 9. Side unlocks

- **Greirat's three errands** (Settlement, Irithyll, Lothric Castle) change shop stock. W2 sends him to Irithyll before the Old Demon King, whose death brings him back.
- **Ashes that decide upgrade supply** (DATA): Dreamchaser's (shards), Easterner's (large shards), Dragon Chaser's (chunks, scales, Twinkling Titanite).
- **Coals** (DATA maps): Farron Coal (Road of Sacrifices), Sage's Coal (Farron Keep), Profaned Coal (Profaned Capital), Giant's Coal (Anor Londo). Lost on NG+ (FX).

## 10. Endings

| Ending | Condition | Trigger after Soul of Cinder |
|---|---|---|
| To Link the First Flame | None; no eight Dark Sigils | Touch the bonfire |
| The End of Fire | Give the Eyes to the Fire Keeper | Use her sign beside the bonfire and do not attack her |
| Unkindled variant | As above | Attack her at the last moment. No achievement |
| The Usurpation of Fire | Eight Dark Sigils: five from Yoel, three from Anri's ceremony | Touch the bonfire |

One ending per clear. FX suggests copying the save to see all in one run; that breaks the project's save rule. Three endings mean three clears, which NG, NG+ and NG+2 supply.

## 11. Points of no return

| Point | What closes |
|---|---|
| Touching the bonfire or sign after Soul of Cinder | Ends the cycle's story. You are asked whether to start the next journey: **decline**, and the world stays open (W2, FX). W2 leaves the bonfire untouched until everything is done |
| Starting the next journey | See section 12 |
| Abyss Watchers | Yoel, Hawkwood at Firelink, Eygon's sign, possibly Orbeck |
| Third Lord | Emma dies |
| Demon Prince | Gael's help against Friede |
| Filianore's egg | You land in Filianore's Rest. Sources describe warping back to the Dreg Heap afterwards, so bonfires keep working. That the Ringed City itself stays unchanged is not stated anywhere I read |

## 12. What changes in NG+ and NG+2

**Start:** after an ending, or later from the Firelink bonfire (FX).

**Strength (DATA).** NG+ multiplies the NG values per area. Early areas change most:

| Area | HP | Attack | Souls |
|---|---|---|---|
| Cemetery | x3.4 | x1.9 | x5 |
| High Wall, Settlement, Road | x3.1, x2.9, x2.4 | x2.0, x1.8, x1.7 | x5 |
| Cathedral, Farron, Carthus | x2.1, x2.1, x1.8 | x1.6, x1.5, x1.4 | x4 |
| Irithyll, Dungeon, Lake, Anor Londo, Dancer | x1.3 to x1.5 | x1.15 to x1.3 | x3 |
| Garden | x1.25 | x1.1 | x3 |
| Lothric Castle, Untended Graves | x1.2 to x1.3 | x1.1 | x2 |
| Archives, Peak, Kiln, both DLCs | about x1.0 | x1.1 | x2 |

So NG+ is close to flat at late-game strength: a character who finished both DLCs is ahead of it until the end. NG+2 adds a further x1.1 to HP, attack and souls; NG+7, the last step, x1.4 HP (`ClearCountCorrectParam`; the HP and souls columns match FX's Vordt figures, the attack column is INFERRED).

**Kept:** level, gear, spells, Estus and Bone Shard upgrades, covenant ranks, hollowing, Coiled Sword Fragment, Champion's Bones. **Lost:** tomes, scrolls, umbral ashes, coals, keys, shortcuts, bonfires, Dark Sigils, all quest progress (FX).

**New items: upgraded rings (DATA, `find.mjs`; nearest bonfire in brackets)**

| Area | NG+ | NG+2 |
|---|---|---|
| Firelink, Cemetery | Ring of Steel Protection+1 (Firelink) | Life Ring+3 (Firelink) |
| Untended Graves | Speckled Stoneplate Ring+1 (Untended Graves) | Wolf Ring+2 (Champion Gundyr) |
| High Wall, Garden | Fleshbite Ring+1 (High Wall), Wood Grain Ring+1 (Dancer) | Ring of the Evil Eye+2, Sage Ring+2 (Dancer) |
| Undead Settlement | Life Ring+1, Poisonbite Ring+1 (Cliff Underside) | Covetous Silver Serpent Ring+2 (Cliff Underside) |
| Road, Farron Keep | Lingering Dragoncrest Ring+1 (Crucifixion Woods), Magic Stoneplate Ring+1 (Farron Keep), Wolf Ring+1 (Keep Ruins) | Chloranthy Ring+2 (Road of Sacrifices), Dark Stoneplate Ring+2 (Keep Ruins) |
| Cathedral | Ring of the Evil Eye+1 (Deacons) | Ring of Favor+2 (Cleansing Chapel) |
| Carthus, Lake | Thunder Stoneplate Ring+1 (Catacombs), Bloodbite Ring+1 (Old King's Antechamber) | Ring of Steel Protection+2 (Catacombs), Flame Stoneplate Ring+2 (Demon Ruins) |
| Irithyll, Anor Londo | Chloranthy Ring+1, Ring of Favor+1 (Pontiff), Covetous Gold Serpent Ring+1 (Central Irithyll) | Havel's Ring+2 (Prison Tower), Wood Grain Ring+2 (Distant Manor) |
| Dungeon, Capital | Covetous Silver Serpent Ring+1 (Irithyll Dungeon), Flame Stoneplate Ring+1 (Profaned Capital) | Magic Stoneplate Ring+2 (Profaned Capital) |
| Lothric Castle | Dark Stoneplate Ring+1 (Dragon Barracks), Life Ring+2 (Lothric Castle) | Thunder Stoneplate Ring+2 (Dragonslayer Armour) |
| Grand Archives | Sage Ring+1 | Lingering Dragoncrest Ring+2 |
| Archdragon Peak | Havel's Ring+1 (Great Belfry) | Covetous Gold Serpent Ring+2 (Nameless King) |

- **Both later cycles need every optional base area, including Untended Graves and Archdragon Peak**, so Oceiros is required each time. They need no DLC visit for rings.
- Smouldering Lake is needed in NG+ and NG+2, the Greatwood is not.
- I found no source for new enemy placements in NG+. Not checked in DATA.

## 13. Recommended first playthrough

Order from W1 and W2. Difference: W2 does Dungeon and Capital before Anor Londo. I follow W2, because the scaling rises that way (x2.68, then x3.10) and Siegward and Greirat stay on schedule. **All hours are INFERRED** budgets for a first-time player. The only outside figures are HowLongToBeat numbers quoted by other sites: about 32 hours main story, 47 with extras, 97 completionist.

| # | Leg | Why here | Hours |
|---|---|---|---|
| 1 | Cemetery of Ash, Firelink | Tutorial; rafters shard | 1.5 |
| 2 | High Wall, Vordt | Greirat; first shard | 4 |
| 3 | Undead Settlement, Greatwood | Yoel, Cornyx, Irina, Kiln | 6 |
| 4 | Road of Sacrifices, Crystal Sage | Anri, Orbeck | 4 |
| 5 | Cathedral of the Deep | Lower scaling than Farron; Small Doll | 5.5 |
| 6 | Farron Keep, Abyss Watchers | After the deadline block of section 8 | 5 |
| 7 | Catacombs, Wolnir, light Central Irithyll | Sends Greirat on his second errand | 3 |
| 8 | Smouldering Lake, Old Demon King | Brings Greirat back; report to Anri. W1's reading wants Horace done before Wolnir; settle in `missables.md` | 4 |
| 9 | Irithyll, Pontiff | Large shards | 5 |
| 10 | Irithyll Dungeon, Profaned Capital, Yhorm | Siegward, Karla | 5 |
| 11 | Anor Londo, Aldrich, Water Reserve | Third Lord: be ready to be moved to Emma | 3.5 |
| 12 | Dancer | Directly after the move | 1.5 |
| 13 | Consumed King's Garden, Untended Graves | Path of the Dragon, Eyes, chunks | 4 |
| 14 | Lothric Castle, Dragonslayer Armour | After Greirat's last errand | 3.5 |
| 15 | Grand Archives, Twin Princes | Slabs | 4.5 |
| 16 | Archdragon Peak, Nameless King | Unlimited chunks; king can wait until after leg 17 | 5 |
| 17 | Painted World, Friede, Gravetender | Before the Demon Prince | 9 |
| 18 | Dreg Heap, Demon Prince | - | 5 |
| 19 | Ringed City, Midir, Halflight, Gael | Shira before Gael | 10 |
| 20 | Clean-up, Kiln, first ending | Stay in the cycle until lists are done | 3 |
| 21 | NG+ and NG+2, base game only | Rings, second trades, endings | 25 to 35 |

About 92 hours to the first ending with both DLCs, plus leg 21 and any covenant farming (other file).

### Conflicts

| Topic | Versions | Decision |
|---|---|---|
| Dungeon or Anor Londo first | W1 treats Yhorm as the third Lord; W2 Aldrich | Either works. W2's order |
| Last moment for Yoel | FX: Abyss Watchers. W1: entering the Catacombs | Finish before the Watchers |
| Horace and Wolnir | W1: Horace dead and reported while Wolnir lives. W2: Smouldering Lake after Wolnir, still third talk with Anri | Open; `missables.md` decides |
| Dancer helpers | FX lists the Sword Master, but describes his sign at Vordt's door. W2 says a late boss, which is Champion Gundyr | Do not rely on one |
| Greatwolf joins the Gravetender | FX: about half health on the boss page, a quarter on the area page | Say "when he is worn down" |
| Demon Prince HP | DATA body entry 16,012 (NG+ 16,252). FX 7,045, which is DATA's value for each demon of phase 1 | FX probably shows the demon's row. The Prince may start with part of his bar; not decoded |
| Tenth Undead Bone Shard | `find.mjs` shows a talk gift from Greirat, FX the Sandworm | Sandworm: the pick-up flag is in the lake's range. `find.mjs` label looks wrong |
| Emma after Vordt | FX's route page repeats a claim that killing Emma is needed for early access | DATA: her drop includes the Basin, so it works, but is not needed |
| Boss weaknesses | FX list against DATA | DATA |

### Unknown

- Demon Prince's real starting HP; Halflight's and the Gravetender's own damage values (built like players, not in `NpcParam`).
- Whether the Ringed City is unchanged after the egg. Tried two Filianore pages (404) and the FX location page.
- The exact DATA conditions for the Grand Archives Key body and the move to Emma: I searched the event scripts for the four Lord flags and found them only in their own maps; the check is probably in the talk scripts.
- New enemies in NG+. Real playing times per area.
- Exact spots of the rings in section 12 beyond the nearest bonfire.

## 14. Source table

| Id | Source | Edition | How complete, by area |
|---|---|---|---|
| W1 | Dark Souls 3 Cheat Sheet, https://zkjellberg.github.io/dark-souls-3-cheat-sheet/ | Base game and both DLCs; patch not stated | Step checklist for all areas. **Full:** every base area from Cemetery to Kiln, Painted World, Dreg Heap, Ringed City, with items, quests and warnings. **Thin:** boss tactics, levels. It has an NG+ filter, but the summariser returned no cycle-specific entries. Whole page read in four parts |
| W2 | quacksouls walkthrough, https://quacksouls.github.io/ds3-walkthrough/ (chapters under `/doc/`) | Base game and both DLCs; patch not stated | 26 chapters, every area and boss. **Good:** order, preparation, weapon levels, boss methods, quest wrap-up. **Partial:** item lists, bonfires, maps, shortcuts; several fights rest on videos. Some advice is not usable here (save backups, cheese spots). All chapters read except the introduction |
| FX route | https://darksouls3.wiki.fextralife.com/Game+Progress+Route | Base game | **Full** order with items and levels for all base areas; **no DLC** |
| FX areas | Same site: Painted+World+of+Ariandel, The+Dreg+Heap, The+Ringed+City+(Location), Untended+Graves, Ashes+of+Ariandel, The+Ringed+City | DLC | Painted World **full**. Dreg Heap **good**, but no summoner places. Ringed City **partial**: giants and the humanity puzzle missing (the puzzle has its own page, /Show+Your+Humanity, not opened) |
| FX bosses | Same site: Bosses and the page of every boss | Current | HP tables and tactics; weaknesses partly wrong (section 6) |
| FX other | Same site: New+Game+Plus, Endings, Bonfires, Estus+Shard, Undead+Bone+Shard | Current | Reference |
| - | https://www.gamerguides.com/dark-souls-iii/guide/basics/introduction/foreword | Base game | Contents only: 91 pages, every base area, **no DLC**. Usable as a third opinion |
| - | https://www.gamepressure.com/darksouls3/ | Base game | Contents only: all base areas, no DLC listed |
| - | Prima, Escapist, Gameranx DLC guides (search results) | DLC | Not read. Spare sources for the Dreg Heap and Ringed City |
| - | https://darksouls3.wikidot.com/ | - | Banner says the site is locked; not used |
| - | ludo.guide Ringed City walkthrough | - | 404 |
