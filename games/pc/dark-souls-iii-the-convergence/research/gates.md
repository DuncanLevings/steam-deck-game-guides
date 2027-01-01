# Gates, bonfires, warps and keys: The Convergence 2.2.1 against the unmodded game

Everything is DATA (event scripts, map layouts, ObjActParam of both games, compared by script) unless marked. INFERRED = my reading. WIKI = the-convergence-mod.wikidot.com, pages for **2.0**, older than these files. convergencemod.com is the Elden Ring mod's site and only links to Nexus. Positions are x,y,z; "m" is a straight line, not a walk.

Tools: `evread.mjs` (event scripts in words, `van` = original, `warps` = every script warp), `evdiff.mjs start <map>`, `keydoors.mjs`, `mapdiff.mjs`, `deadcalls.mjs`, `nearest.mjs`, `talkfind.mjs`.

## What shapes the route

1. **Firelink starts without the sword ritual.** The Watchdog of Firelink fights as soon as you enter the arena; beating it opens the shrine door. The Coiled Sword is never asked for or taken.
2. **High Wall to Undead Settlement needs no banner.** Use the spot behind Vordt's arena.
3. **Lothric Castle doesn't wait for the Lords.** Emma dead, then her spirit dead, gives the Basin of Vows; the Dancer follows. The unmodded trip to Emma after enough Lords is an empty event.
4. **Five cinders open the Kiln**: Abyss Watchers, Aldrich, Yhorm, the Princes and Pontiff Sulyvahn. Pontiff stands in the **Realm of Moonlight**, whose Firelink portal needs the other four dead.
5. **Catacombs open from Undead Settlement** (Church of Sacrifices) with no condition, or from the Watchers' arena after them.
6. **Irithyll opens twice**: past Wolnir, or by a portal behind the Deacons.
7. **The Grand Archives door needs no key.** Its key field is empty.
8. **Several portals to late areas have no condition**: Archdragon Peak, Untended Graves, Corvian Settlement, Dreg Heap (table below). Open does not mean survivable.
9. **Old Demon King's door is shut by three Chaos Pillars** you must destroy.
10. **Water Reserve bonfire looks sealed off** by a Small Doll barrier nobody can open (below). Leave it off any bonfire list.
11. **One achievement can't fire**: Oceiros (id 37) waits for flag 13010830, which no event, dialogue or reward sets. The Consumed King sets 13000830.

## How a playthrough begins

| Step | What happens | Evidence |
|---|---|---|
| Wake | "Cemetery of Flame", the original Cemetery of Ash position and bonfire (104.8,-49.7,507.3) | 14000100, same start point 4002110 |
| Flask | Ashen Estus at the fountain (116,-50,499), same script as the original | 14000130 |
| Boss | Watchdog of Firelink (4000800) at 143,-69,596, original Iudex spot. Starts when you walk in; the "pull the sword" wait is gone | 14005810 |
| After it | flag 14000800: bonfire **Kindled Coliseum**, shrine door 4001262 (171.7,-67,614) disappears, about 26 boss statues appear | 14005800, 14005801, 20005501 |
| Shrine | Firelink bonfire works at once. The script registers flag 14000101 itself and also sets the High Wall bonfire flag (13000000), so the first warp is ready | 14005101, 20006041 |

The class's Coiled Sword stays in the bag as a keepsake (INFERRED: nothing checks or takes it except a new journey).

## Portals and warps

"Free" = the script has no condition. A return warp is named where one exists.

| From (position, nearest bonfire) | To | Condition | Event or entity |
|---|---|---|---|
| High Wall, behind Vordt (28,-28,-42) | Undead Settlement, Foot of the High Wall | none in the script; the arena itself is the gate | 13005550 |
| Settlement, 23 m from Church of Sacrifices | Catacombs, 7 m from its bonfire; **both ways** | free | 13106297 / 13805090 |
| Settlement, top of the giant's tower (6,-110,-761), 102 m above Church of Sacrifices | Archdragon Peak start (53,-12,85), 110 m from the bonfire | free | 3100015 |
| Farron Keep, Watchers' arena (347,-254,-499) | Catacombs (respawn point 3801321) | Watchers dead | 13305836 |
| Cathedral (-390,-187,-614), 53 m from Upper Cathedral | Untended Graves (0,-57,564); **both ways** | free | 13505918 / 14005919 |
| Cathedral, Deacons' room (-478,-196,-634) | Irithyll, 22 m from its first bonfire | Deacons dead | 13505919 |
| Irithyll (508,-224,-1029), 73 m from Merchant's Caravan | top of the prison tower (Yorshka) | free | 3700011 |
| Irithyll (493,-225,-1149), beside a Corvian Knight | Corvian Settlement (24,-67,-397), 60 m from its bonfire | free | 3700013 |
| Smouldering Lake (109,-301,-648), 71 m from Chaos Citadel | Irithyll Dungeon (201,-311,-897), 58 m from its bonfire; **both ways** | free | 3800011 / 3900015 |
| Lothric Castle (75,21,130), 42 m from its bonfire | Dreg Heap start | free | 3010011 |
| Firelink (277,-55,607) | Realm of Moonlight (492,-229,-1122) | Watchers, Aldrich, Yhorm and Princes dead (flag 14001800, stays set) | 14000123, 14000124 |
| Firelink (300,-45,613) | Greirat's cell, High Wall (-81,11,29) | flag 690011 off | 20008201 |
| Firelink (277,-61,599) | Cornyx, Settlement (34,-158,-829) | flag 690026 off | 14005918 |
| Firelink (272,-61,615) | Karla, Irithyll Dungeon (108,-354,-860) | flag 690027 off | 14005918 |
| Firelink (280,-61,602) | Irina, Settlement tower (2,-111,-751) | flag 690028 off | 14005918 |
| Statues in the Coliseum | the beaten boss's arena, boss alive again | Watchdog and that boss dead | 20008202-09, 14000200-225 |

- **Irina's portal lands about 10 m from the Archdragon portal**, so both are open from the first visit to the shrine if the floor between them is walkable (INFERRED from positions).
- Flags 690011 and 690025-690029 are set by **no** event, dialogue, shop or item row I can read. By the files these portals never close (`stages.md` guesses dialogue; the dialogue files don't hold the numbers).
- Greirat's and Karla's portals land inside or beside key-locked cells: Cell Key door 3003310 (-80,11,32), Jailer's Key Ring door 3903550 (106,-354,-861). Every person portal sets the respawn point to Firelink.
- **Dead scripts, no object placed**: Settlement to Irithyll Dungeon (3100011), Firelink to Divine Spear Monument (4000029). Menu names also exist for other trips; only the table above has a script.
- **Unchanged, checked by identical scripts**: Gael's painting at the Cathedral to Ariandel (13505100), Ariandel's and the Kiln's trips to Dreg Heap (14505160; 14105510), banner to the Ringed City (15005100), egg to Filianore's Rest (15105500), the settlement cage (13105320), the dragon gesture on the Dungeon bridge to Archdragon (13905900; `stages.md` found no source for the gesture).
- **Removed scene warps**: the two "enough Lords" trips to Emma (common/710), the banner flight, the ride after the Ancient Wyvern's old spot (13200811; you now walk on), Wolnir's cup and exit scenes (13805809, 13800800).
- WIKI says the Chaos Citadel portal needs "Beheaded Knight". The files have no such check.

## Which boss or flag opens what

| Trigger | Opens |
|---|---|
| Watchdog 14000800 | shrine door, Coliseum bonfire, statues (flag 9801) |
| Vordt 13000800 | bridge side of his arena, so the Settlement trip |
| Emma dead, then her spirit (13000721) | Basin of Vows (lot 52400). The spirit appears about 10 s after she dies with you nearby |
| Basin held and set at the statue | the Dancer |
| Dancer 13000890 | statue takes the Basin; ladder to Lothric Castle (13005880) |
| Consumed King 13000830 | exit door 3001813 and its copy 3001814 (-92,-58,441), towards Untended Graves |
| Dragonslayer Armour 13200800 (Archdragon) | both exits of its arena, fogs 3201801 and 3201802 |
| Crystal Sage 13300850, Deacons 13500800, Aldrich, Yhorm, Princes | arena fogs, as before |
| Royal Darkwraith 13300830 | the **third flame** of Farron Keep can be put out (13300413). So this new boss is needed for the Watchers' gate |
| Abyss Watchers 13300800 | Catacombs portal in the arena; one of four Moonlight flags |
| Wolnir 13800800 | exit 3801561 (355,-268,-724), towards Irithyll |
| Three Chaos Pillars 13800840-842 | Old Demon King's door 3801560 (293,-326,-924) |
| Champion Gargoyle with hammer, Labyrinth | gate 3903200 (78,-432,-733) (13904945) |
| Lilianne 14000830 | Untended door 4001263 to the Untended Shrine |
| Deep Accursed 3500292 | the **Sacrificial Chamber** bonfire appears |
| Five cinders placed (9211-9214, 9216) | the Kiln (14000120) |
| Kindled Cinders of the Lords (Soul of Cinder) | "Ritual of Rekindling" for Rekindled Watchers and Rekindled Yhorm in their old arenas; needs that Lord dead |
| Fragment of the Abyss held, Soul of Cinder dead | third ending prompt at the First Flame |
| Demon Prince; Friede; Midir; Euclus | as in the original |

Chaos Pillars: 178,-287,-676 (57 m from Chaos Citadel); 122,-321,-785 (77 m, same bonfire); 277,-321,-853 (73 m from Demon Ruins). The first has a guard, 3803840, next to it.

**Beheaded Knight** (13010800) replaces the Dragonslayer Armour in Lothric Castle. No script ties the Archives to the Consumed King, although WIKI lists him as the gate.

## Bonfires

**New**: The Sanctum (m40, 530,128,682). Nothing warps there and WIKI's list omits it: treat as unreachable.
**Removed as a place**: none loses its slot, but most boss bonfires were moved to walkable ground and renamed. A flag is the same bonfire slot in both games.

| Map | Flag | Original | Now (position) | Moved |
|---|---|---|---|---|
| m30_00 | 13000009 | High Wall of Lothric | same name (-44,35,-26) | 28 m |
| | 13000005 | Tower on the Wall | **Fallen Wyvern** (-85,25,66) | 28 m |
| | 13000002 | Vordt | **Lothric Castle Courtyard** (40,-26,57) | 56 m |
| | 13000004 | Dancer | **Lothric Castle** (27,-2,171) | 17 m |
| | 13000001 | Oceiros | **The Consumed King's Garden** (-57,-40,282) | 151 m |
| m30_01 | 13010002 | Dragon Barracks | **Royal Treasure Room** (4,21,186) | 53 m |
| | 13010001 | Dragonslayer Armour | **Dragon Barracks** (5,57,211) | 109 m |
| m31 | 13100000 | Undead Settlement | same name (116,-175,-703) | 125 m |
| | 13100002 | Cliff Underside | **Church of Sacrifices** (-14,-212,-735) | 161 m |
| | 13100001 | Pit of Hollows | **Great Spirit-Tree** (150,-241,-958) | 17 m |
| m32 | 13200000 | Archdragon Peak | same name (-38,14,141) | 58 m |
| | 13200001 | Nameless King | **Dragon-Kin Courtyard** | 0 |
| m33 | 13300007 | Crucifixion Woods | **Sage's Ruins** (-107,-258,-450) | 55 m |
| | 13300004 | Keep Ruins | **Depths of the Swamp** (191,-278,-271) | 49 m |
| | 13300005 | Old Wolf of Farron | **The Great Bridge** (123,-169,-323) | 88 m |
| m35 | 13500000 | Cleansing Chapel | **Sacrificial Chamber** (-382,-197,-508) | 152 m |
| | 13500001 | Deacons | **Upper Cathedral** (-340,-172,-609) | 133 m |
| m37 | 13700004 | Central Irithyll | same name (384,-256,-982) | 71 m |
| | 13700000 | Church of Yorshka | **Merchant's Caravan** (463,-239,-974) | 56 m |
| | 13700005 | Distant Manor | same name (278,-270,-1019) | 85 m |
| | 13700001 | Pontiff Sulyvahn | **Irithyll Cathedral** (400,-222,-1239) | 52 m |
| | 13700006 | Water Reserve | same name (578,-248,-1171), sealed | 52 m |
| | 13700008 | Prison Tower | **Betrothal Chamber** (398,-226,-1107) | 134 m |
| | 13700002 | Aldrich | **Realm of Moonlight** (398,-226,-1106) | 352 m |
| m38 | 13800000 | High Lord Wolnir | **Catacombs of Carthus** (379,-255,-502) | 198 m |
| | 13800006 | Catacombs of Carthus | **High Lord's Antechamber** (325,-291,-578) | 86 m |
| | 13800003 | Demon Ruins | **Smouldering Lake** (306,-326,-769) | 136 m |
| | 13800002 | Old King's Antechamber | **Demon Ruins** (208,-346,-857) | 79 m |
| | 13800001 | Abandoned Tomb | **Chaos Citadel** (141,-314,-710) | 198 m |
| m39 | 13900002 | Profaned Capital | same name (192,-377,-784) | 78 m |
| | 13900001 | Yhorm | **Profaned Labyrinth** (66,-407,-737) | 194 m |
| m40 | 14000001 | Cemetery of Ash | **Cemetery of Flame** | 0 |
| | 14000002 | Iudex Gundyr | **Kindled Coliseum** | 0 |
| | 14000003 | Untended Graves | same name (105,-50,507) | 117 m |
| | 14000004 | Champion Gundyr | **Untended Shrine** (271,-56,606) | 129 m |
| m45 | 14500006 | Champion's Gravetender | **Champion's Grave** | 0 |

- **Fourteen of these can't be lit** (full table: phase-notes/bonfires.md). Sunk under their own floor: Road of Sacrifices, Crystal Sage, Abyss Watchers, the second Lothric Castle (13010000), Royal Treasure Room, Dragon-Kin Mausoleum, Twin Princes, Old Demon King, Sister Friede, The Demon Prince, Slave Knight Gael. Never registered: Betrothal Chamber. Walled off: Water Reserve. Out of reach: The Sanctum.
- Shifts under 17 m are left out (mostly the resting figure's height). All other bonfires keep name and place.
- **Now lit without a boss kill**: Courtyard, Lothric Castle, Consumed King's Garden, Dragon Barracks, Upper Cathedral, Irithyll Cathedral, Realm of Moonlight, Catacombs, Profaned Labyrinth, Untended Shrine.
- **Still appear only after a boss**: Great Spirit-Tree, Dragon-Kin Courtyard (King of the Storm), Kindled Coliseum, Champion's Grave, Darkeater Midir. The scripts of Abyss Watchers, Crystal Sage, Twin Princes, Old Demon King, Sister Friede, Demon Prince and Slave Knight Gael still run, but those bonfires are sunk. Sacrificial Chamber waits for the Deep Accursed.
- **No bonfire right after**: the seven just named, Vordt, Dancer, Consumed King, Beheaded Knight, Wolnir, Deacons, Pontiff, Aldrich, Yhorm, Lilianne.

## Doors, gates, lifts, ladders, walls

Copies of an object with no number may block the way, stand open or be decoration. The files don't say which.

### High Wall and Lothric Castle (m30)
- Lift Chamber Key door 3003309 is now 5 m lower (-126,13,63). Cell Key door unchanged.
- Consumed King's exit door 10 m lower, with a new boss fog 3001831 in front.
- New kick-down ladder 3001426 (47,3,170), 20 m from the Lothric Castle bonfire.
- One-way wooden door to the garden shortcut (3011420) moved from x -1 to x 12, 7 m from Dragon Barracks.
- Illusory walls 3001550 and 3011390 and the lifts are unchanged.

### Undead Settlement (m31)
- New one-way doors: 3103253 (-12,-211,-724) at Church of Sacrifices, with an extra unnumbered copy 3 m below it; 3103251 (35,-163,-826) near Cornyx; 3103241 moved to the tower (0,-106,-751).
- Gone: 3101251 (49,-193,-774) and 3101252 by Dilapidated Bridge (176,-195,-709). Those openings no longer have a door.
- Four new ladders registered (3101410-413). The tower lift 3101300 is unchanged.
- Boss fog 3101780 16 m lower; new large unnumbered fog at the Spirit-Tree (164,-241,-965). The holy knight invasion script (13105171-172) is empty.

### Archdragon Peak (m32)
- Second one-way lift lever 3201412 (110,76,359) with its gate 3201413 (107,76,362); the first lever 3201411 moved to -79,34,164.
- The bell's flags are set on every load (13205440), and flag 13200446 with them (13205441), so **the bell isn't needed** for the King of the Storm.
- About 16 unnumbered fogs around the Dragonslayer Armour's arena.

### Road of Sacrifices and Farron Keep (m33)
- One-way doors moved: 3303432 to 172,-260,-479, 3303430 to -153,-259,-452 near Sage's Ruins.
- New ladders 3301483 (119,-264,-373) and 3301484 (99,-267,-460).
- Gone: illusory wall 3301440 (155,-250,-334). 12 unnumbered copies of that wall stand elsewhere; with no number they can't dissolve.
- The Watchers' exit fog is gone; new fogs for the Royal Darkwraith (230,-279,-311) and the Rekindled Watcher.

### Cathedral (m35)
- Main door 3501481 lost its opening script and its shortcut action; a script holds it and bridge 3501400 in one pose (INFERRED: open).
- Bridge lever 3501410 no longer works a bridge; the other two bridges do.
- Door 3501483 lost its number. New one-way doors 3501464 (-356,-172,-613) and 3501466 (-335,-178,-580), both by Upper Cathedral.
- Three unnumbered small fogs at Upper Cathedral.

### Irithyll and Anor Londo (m37)
- **Water Reserve**: barrier 3701540, named for a cut druid boss, crosses the room at x 568 between the chest side and the bonfire. It opens only with the Small Doll, whose reward script was removed. The ladder on the bonfire side leads up to an illusory wall (574,-209,-1179) that lost its number, so it can't dissolve. The bonfire also waits for two beasts that are no longer placed. WIKI's bonfire list omits it. INFERRED: unreachable, nothing lost but the bonfire.
- The original Doll barrier on the bridge is gone, so nothing asks for the doll there.
- New door 3703445 (332,-284,-905), 28 m below Central Irithyll: opens with the **Iron Seal of the Wolf**.
- New kick-down ladder 3701426 (386,-256,-969) and seven more ladders between Distant Manor and the rooftops.
- New unnumbered illusory-wall copies at 330,-246,-1036, 326,-246,-1036 and 400,-224,-1223; unnumbered fogs near 610-618,-203,-1180 and 280,-279,-924.
- Church lifts and Anor Londo's rotating lift: same scripts.

### Catacombs, Smouldering Lake (m38)
- Five illusory walls of the Demon Ruins are gone (3801531-535). One is new: 3801537 (319,-288,-547), 32 m from High Lord's Antechamber. 3801530 and 3801536 are unchanged.
- New ladder 3801529 (477,-260,-476). About 40 unnumbered wall blocks form Chaos Citadel.
- The breakable floor 3801548 (189,-331,-759) is gone.
- Wolnir fights in the hall at 361,-274,-696, not in his cup.

### Dungeon and Profaned Capital (m39)
- Cell doors moved with the new layout: 3903551 (112,-326,-845), 3903440 (78,-326,-834). 3903445 (83,-326,-843) is now locked by the Dungeon Bridge Key.
- 12 unnumbered fogs in cells (74 to 103,-326,-850 to -878) and at the Labyrinth.
- In one zone (13904943) falls do no damage. WIKI (2.0): no walk back from the Capital to the Dungeon.

### Firelink and Untended Graves (m40)
- **The Tower Key door is gone**, so the tower is open. The lift, kick-down ladder and inner one-way doors remain.
- Three illusory walls 4001430-432 moved about 30 m to around 288,-73,622; 4001433-435 are gone. Eight unnumbered copies stand in the shrine and tower.

### No gate changes
Archives (m34; one moved object 3411392, now -179,110,198), Kiln, Ariandel, Dreg Heap, Filianore's Rest. Ringed City: one new one-way door 5101615 (-491,-118,-429), 5 m from Ringed City Streets, and two ladders.

## Keys

| Key | Source | Opens |
|---|---|---|
| Cell Key | High Wall | Greirat's cell |
| Lift Chamber Key | only a 42.86% drop from one c2040 enemy, 21 m from the Profaned Capital bonfire | Darkwraith lift on the High Wall, so much later than in the original |
| Basin of Vows | spirit of Emma | Dancer |
| Grave Key | Shrine Handmaid, with the Mortician's Ashes | Settlement door 3103240 (156,-199,-719) |
| Iron Seal of the Wolf | two pickups: 368,-280,-789 and 327,-280,-931 | Irithyll door 3703445, about 26 m from the second pickup |
| Dungeon Bridge Key | 50 m from the Irithyll Dungeon bonfire | door 3903445 to the second half of the Dungeon. Nothing else opens it |
| Jailbreaker's Key | Dungeon cell | shortcut door 3903450 |
| Old Cell Key | Dungeon chest | Siegward's cell 3903425 |
| Jailer's Key Ring | the Gargoyle champion in the Profaned Labyrinth | six cell doors, Karla's included |
| **Skeleton Key** | **no source**: its script needs the invader Hob, who is not placed on any map (found while writing 31) | **every** Dungeon door in the three rows above, but not the bridge door |
| Contraption Key | Vilhelm | lift to Snowy Mountain Pass |
| Small Envoy Banner | after the Demon Prince | Ringed City |
| Tower, Grand Archives, Dungeon Ground Floor Key, Small Doll, Small Lothric Banner | **no source** | only the doll still blocks something (Water Reserve) |

Cell, Grave and Lift Chamber doors also accept item 2100, which has no name or text: unused.

## Original route: closed or bypassed

| Original step | Now |
|---|---|
| Tower Key purchase, roof jump | not needed |
| Banner on the bridge | not needed |
| Doll for the Irithyll barrier | not needed |
| Three Lords, then Emma's summons and the Dancer | Emma's spirit, any time |
| Dragonslayer Armour before the Archives, Archives Key | Beheaded Knight there; no key |
| Watchers before the Catacombs | bypassed by Church of Sacrifices |
| Three flames at Farron Keep | third flame needs the Royal Darkwraith |
| Pontiff in Irithyll | hall is empty of him; now the last Lord |
| Demon Ruins illusory walls | five gone |
| Untended Graves behind Oceiros | also from the Cathedral |

## New Game Plus and boss statues

- Same mechanism as the original: the bonfire offer after an ending starts the next journey (14005480, unchanged). "Advance Journey" text exists; no event or dialogue file holds its number, so it is the game's own menu.
- After an ending (flag 6400), common/50 runs once at the start of the next journey and removes the original's list **plus** the Dungeon Bridge Key, Skeleton Key, six Divine Fragments and 19 new tomes and scrolls. So **hand in every tome before moving on**, and expect every key, barrier, pillar and portal condition to start again.
- **Statues** (after the Watchdog): clear that boss's defeat flag, raise its health and attack (effect 8000) and send you to its arena. Respawn moves there too.
  - Reviving a Lord clears its flag. Before flag 14001800 is set that undoes the Moonlight count until you win again.
  - Reviving the Watchdog clears 9800 and 9801, so all statues go dark until it is beaten.
  - Reviving the Soul of Cinder **takes the Fragment of the Abyss**.

## Conflicts

| Point | Sources | Used |
|---|---|---|
| Chaos Citadel portal | WIKI 2.0: Beheaded Knight; files: free | files |
| Archives gate | WIKI 2.0: Consumed King; files: no check found | Settled: the **Beheaded Knight** on the bridge, both fogs hang on him (13010800) |
| Anor Londo bonfire list | WIKI 2.0 has "Aldrich"; files call that slot Realm of Moonlight, 352 m away | files |
| Person portals | `stages.md`: dialogue probably closes them; files: nothing does | files |

## The files cannot settle

- Whether each unnumbered fog, wall or door copy blocks a path. Tried: positions, numbers, event calls; needs a walk or footage.
- Whether the Water Reserve bonfire can be reached another way. Tried: barrier, ladder, wall and beast scripts, WIKI.
- How far you can walk from each person portal without a key, and whether Irina's tower top connects to the Archdragon portal.
- Whether Emma is meant to be struck by you. The script only asks that she is dead.
- How to reach The Sanctum.
- Whether bonfires stay lit in New Game Plus: handled by the game, not by scripts.
- Nexus page 672 refused the page reader (403); its changelog was not read here.
