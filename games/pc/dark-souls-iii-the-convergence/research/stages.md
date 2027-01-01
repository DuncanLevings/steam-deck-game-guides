# Stages: The Convergence 2.2.1 area graph, bosses and first-playthrough order

Researched 2026-12-31. Everything is DATA (this mod's own files: events, map layouts, stats) unless marked.

- **DATA**: `source-notes/tools/ev.mjs` (events, warps), `at.mjs` (position and nearest bonfire), `bossbars.mjs`, `bosses.mjs`, `find.mjs`. Distances are straight lines from a bonfire, "+" is higher.
- **WIKI**: the-convergence-mod.wikidot.com. Its progression page is written for **2.0**, so it is older than the files here. Used for connections the files don't show.
- **WEB**: videos and threads, version given each time. **INFERRED**: my reading, not seen in play.
- Item sources and prices: `data.md`. `gates.md` did not exist when this was written; compare doors and locks with it.

## Facts that shape the route

1. **The world is one open graph with few locks.** Hard gates are bosses, five Lord cinders and one item (Basin of Vows). No event was found that closes an area for good.
2. **Boss souls can be farmed offline in one playthrough.** Beating Watchdog of Firelink wakes the statues in the Kindled Coliseum. Each beaten boss can be fought again there for its soul, remains and souls. The soul lots have no one-time flag; the Lord cinders do. So every Ludleth trade is possible without New Game Plus.
3. **Rebeating clears the boss's defeated flag until it dies again.** Finish every refight you start, before doing anything that depends on that boss (INFERRED caution; no failure seen).
4. **There are five Lords' cinders, not four.** The fifth is Pontiff Sulyvahn's, in the Realm of Moonlight. Its portal opens in Firelink once Abyss Watchers, Aldrich, Yhorm and the Twin Princes are all dead. This makes him compulsory and always late.
5. **Several portals lead a new player into areas far above their level**: Archdragon Peak from Undead Settlement, Untended Graves and Ariandel from the Cathedral, the Dreg Heap from Lothric Castle. None has a condition. The guide must say "leave it" at each one.
6. **Catacombs of Carthus opens from Undead Settlement** (Church of Sacrifices), not only through Farron Keep, and its enemies are as strong as Road of Sacrifices.
7. **Irithyll needs Wolnir or the Deacons**, not the Abyss Watchers. The Small Doll has no source.
8. **The Dancer is reached through Emma's death and the Basin of Vows**, with no count of beaten Lords found. Lothric Castle is therefore open very early but its enemies have about 4.1 times the opening health.
9. **The two rekindled bosses exist only between Soul of Cinder and the next journey.**
10. **Three playthroughs are enough by what the files show**: three ending achievements, and the last pickup locked to a cycle (Lion's Fury) is in the third. See New Game Plus.

## Start

Create character, wake in the **Cemetery of Flame** (m40), pass its bonfire, beat **Watchdog of Firelink** in the Kindled Coliseum, walk up to **Firelink Shrine**.

- Level up, Estus split and alchemy work at every bonfire; FP refills slowly by itself (WIKI, new mechanics).
- From Firelink the only sensible exit is the bonfire warp to **High Wall of Lothric**.
- Spell teachers standing in Firelink from the files' placement: Orbeck, Volaris, Morax, Olek, Edyrem, Vyasa, Brazius, Halflight. Cornyx, Karla and Irina have their own flags. Whether all eight talk to you at once is unchecked.
- A Firelink roof area with a champion lizard and the dark mirror version (Untended Shrine) belong to Untended Graves, much later.

### Portals inside Firelink

| Portal | Leads to | Opens |
|---|---|---|
| 4000025, next to the bonfire | Realm of Moonlight | Watchers, Aldrich, Yhorm, Twin Princes dead |
| 4000011 | High Wall (Greirat's side) | flag 690011 |
| 4000026 / 27 / 28 | Undead Settlement (Cornyx) / Irithyll Dungeon (Karla) / Undead Settlement (Irina) | flags 690026 / 27 / 28 |
| 4000029 | Ringed City (Divine Spear Monument) | flag 690029 |
| Statues, Kindled Coliseum | the beaten boss's arena | Watchdog dead, then per boss |

Nothing in the event files sets 690011 or 690026 to 690029; probably dialogue does (INFERRED).

## Area graph

| From | To | Gate | Evidence |
|---|---|---|---|
| Firelink | High Wall | none | DATA |
| High Wall | Undead Settlement | Vordt; interact at the cliff behind him. No banner is checked and the Small Lothric Banner has no source | DATA 13005550; Vordt needed: WIKI |
| High Wall | Lothric Castle, Consumed King's Garden | Dancer (below) | DATA |
| Undead Settlement | Road of Sacrifices | none (lift) | WIKI |
| Undead Settlement, Church of Sacrifices (25 m) | Catacombs of Carthus, both ways | none | DATA 3100500, 3800540 |
| Undead Settlement, tower above Church of Sacrifices (+102 m) | Archdragon Peak | none found | DATA 3100015 |
| Road of Sacrifices | Farron Keep | none | WIKI |
| Road of Sacrifices | Cathedral of the Deep | Crystal Sage | WIKI |
| Farron Keep, Watchers' arena | Catacombs | Abyss Watchers; interact in the arena | DATA 13305836 |
| Catacombs | Irithyll | Wolnir | WIKI |
| Catacombs | Smouldering Lake | bridge; WIKI says firebombs are needed to go back after a reload | WIKI |
| Cathedral, behind the Deacons | Irithyll | Deacons | DATA 13505919 |
| Cathedral, 53 m from Upper Cathedral | Untended Graves, both ways | none: **too strong this early** | DATA 3500510 |
| Cathedral, Gael | Ariandel | none: **too strong this early** | DATA |
| Smouldering Lake, Chaos Citadel (71 m) | Irithyll Dungeon, both ways | DATA has no condition; WIKI says "Beheaded Knight" (conflict, below) | DATA 3800011, 3900015 |
| Irithyll | Irithyll Dungeon, then Profaned Capital | none | WIKI |
| Irithyll | Anor Londo | none | WIKI |
| Irithyll, near Merchant's Caravan (73 m) | top of the prison tower (Yorshka) | none | DATA 3700011 |
| Irithyll, near Water Reserve (89 m) | Ariandel, Corvian Settlement | none: **too strong this early** | DATA 3700013 |
| Irithyll Dungeon | Archdragon Peak | gesture | WIKI; item "Path of the Dragon" has no source, use the tower portal |
| Lothric Castle | Grand Archives | **Beheaded Knight** on the only bridge. The Consumed King isn't checked (the wiki names him). The Archives key has no source and nothing checks it | DATA |
| Consumed King's Garden | Untended Graves | none | WIKI |
| Lothric Castle bonfire (41 m, +20) | Dreg Heap | none: **too strong this early** | DATA 3010011 |
| Ariandel after Friede; Kiln | Dreg Heap | Friede; Soul of Cinder's arena | DATA 14505160, 14105510 |
| Dreg Heap | Ringed City | Demon Prince, then the Small Envoy Banner 20 m from his bonfire | DATA |
| Firelink | Realm of Moonlight | four Lords dead | DATA 14000123 |
| Firelink | Kiln | five cinders placed on the thrones | DATA |

### How the Dancer opens

1. High Priestess Emma stands by the High Wall's Lothric Castle bonfire. She has 5 health and must be dead.
2. About ten seconds later **Spirit of the High Priestess** appears (hostile). Killing it gives the **Basin of Vows**.
3. With Emma dead, the Basin owned and you in the room, the Dancer fight starts.
4. After the win, use the altar statue: it takes the Basin and opens the stairs to Lothric Castle.

The unmodded event that sends you to Emma after enough Lords is not called. **Not confirmed**: whether you strike Emma yourself (likely, INFERRED) or she dies by script. WIKI conflicts with itself: its key-items page has the Dancer drop the Basin, its hostile-NPC page has the spirit drop it. The files agree with the spirit.

## How strong the areas are

Middle value of the enemies' health and attack factor in each area. This is the main basis for the order.

| Area | Health x | Attack x |
|---|---|---|
| Cemetery of Flame, High Wall | 1.00 | 1.11 |
| Undead Settlement | 1.27 | 1.26 |
| Road of Sacrifices; Catacombs | 1.55 | 1.35 |
| Cathedral of the Deep | 1.60 | 1.55 |
| Farron Keep; Smouldering Lake, Demon Ruins | 2.00 | 1.60 |
| Irithyll; Realm of Moonlight's ordinary enemies | 2.62 | 1.82 |
| Irithyll Dungeon, Profaned Capital | 3.00 | 1.95 |
| Anor Londo, Irithyll Cathedral | 3.40 | 2.16 |
| Lothric Castle chapel, Consumed King's Garden | 4.00 | 2.20 |
| Lothric Castle | 4.10 | 2.26 |
| Archdragon Peak | 4.47 | 2.37 |
| Grand Archives | 4.60 | 2.31 |
| Ariandel | 5.00 | 2.40 |
| Dreg Heap | 5.25 | 2.49 |
| Ringed City | 5.42 | 2.54 |

The WIKI difficulty list (2.0) gives the same steps, and puts Untended Graves and the Kiln with the Archives and Ariandel.

## Areas in the recommended order

Pickups are the main kinds only; `find.mjs map <id>` prints every one. "Tome" covers anything that opens a teacher's or the Handmaid's stock. "Covenant" is the covenant item or altar found there. Hours are for a new player clearing the area (INFERRED, see Hour budget).

| # | Area | Entry | Exits | Bonfires | Main pickups | Hours |
|---|---|---|---|---|---|---|
| 1 | Cemetery of Flame | start | Firelink | Cemetery of Flame, Kindled Coliseum, Firelink Shrine | Unkindled Warriors covenant, Morion weapons, first titanite | 1.5-2 |
| 2 | High Wall of Lothric | Firelink | Undead Settlement; Lothric Castle (later) | High Wall of Lothric, Fallen Wyvern, Lothric Castle Courtyard, Lothric Castle | Cell Key (73 m from Courtyard), Estus Shard, 1 Divine Fragment, Claymore, Lothric Knight Greatsword, Ring of Sacrifice | 4-5 |
| 3 | Undead Settlement | behind Vordt | Road, Catacombs, (Archdragon) | Foot of the High Wall, Undead Settlement, Church of Sacrifices, Dilapidated Bridge, Great Spirit-Tree | 7 tomes or scrolls (Darkness, Conclave, Necromancer's, Earthen Geomancy, Forossan, Carim, Mortician's Ashes), Estus Shard, Bone Shard, covenants Conclave, Assassin's Brotherhood, Forossan Sages, Flynn's Ring, Ring of Favor | 5-6 |
| 4 | Road of Sacrifices | lift | Farron, Cathedral | Halfway Fortress, Sage's Ruins | Sage's Scroll, Blessed Lightning Tome, Estus Shard, Bone Shard, Chloranthy Ring, Clan of Giants | 3-4 |
| 5 | Catacombs of Carthus | Church of Sacrifices | Smouldering Lake, Irithyll | Catacombs of Carthus, High Lord's Antechamber | Carthus Pyromancy, Grave Warden Cryomancy, Grave Warden's Ashes, Estus Shard, Bone Shard, Gravelord covenant, Carthus rings | 3-4 |
| 6 | Cathedral of the Deep | past the Sage | Irithyll, (Untended Graves, Ariandel) | Cathedral of the Deep, Sacrificial Chamber, Upper Cathedral, Rosaria's Bed Chamber | Paladin's Ashes, Verdant Tome, Tome of Blood, Estus Shard, Bone Shard, covenants Lloyd's Devout, Aldrich Faithful, Rosaria's Fingers | 4-5 |
| 7 | Farron Keep | Road | Catacombs | Farron Keep, Depths of the Swamp, Farron Keep Perimeter, The Great Bridge | 5 tomes or ashes (Great Swamp, Mystery, Golden, Dregs, Dreamchaser's), Estus Shard, Bone Shard, covenants Spears, Mound-makers, Sunlight, Watchdogs of Farron | 5-6 |
| 8 | Smouldering Lake, Demon Ruins | Catacombs | Irithyll Dungeon | Smouldering Lake, Chaos Citadel, Demon Ruins | Izalith, Quelana and Dead tomes, Oolacile Scroll, black knight weapons, 2 Bone Shards, Izalith Disciples | 3-4 |
| 9 | Irithyll of the Boreal Valley | Catacombs or Cathedral | Dungeon, Anor Londo, (Ariandel) | Irithyll of the Boreal Valley, Central Irithyll, Merchant's Caravan, Distant Manor, Irithyll Cathedral | Logan's Scroll, Tome of Nature, Holy Tome of the Righteous, Excrement-covered and Easterner's Ashes, Divine Fragment, Bone Shard, Aedan the merchant, Yorshka | 5-6 |
| 10 | Irithyll Dungeon, Profaned Capital | Irithyll | Smouldering Lake | Irithyll Dungeon, Profaned Capital, Profaned Labyrinth | Tomes Manus, Immortal, Forbidden Geomancy, Tempest Scroll, Xanthous and Prisoner Chief's Ashes, Dungeon Bridge Key (50 m), Old Cell Key (89 m), Storm Ruler, Divine Fragment | 5-6 |
| 11 | Anor Londo | Irithyll | none | Anor Londo | Estus Shard chest, Dragonslayer Greatbow, armour | 1.5-2 |
| 12 | Consumed King's Garden, Lothric Castle | Dancer | Archives, Untended Graves, (Dreg Heap) | The Consumed King's Garden, Lothric Castle, Dragon Barracks | Tome of Londor, Red Tearstone Ring, Bone Shard, much titanite | 5-6 |
| 13 | Archdragon Peak | tower over Church of Sacrifices | none | Archdragon Peak, Dragon-Kin Courtyard, Great Belfry | Dragon Chaser's Ashes, Divine Fragment, Havel's gear, Dragonslayer Spear | 4-5 |
| 14 | Untended Graves | Consumed King's Garden | none | Untended Graves, Untended Shrine | Eyes of a Fire Keeper (25 m from Untended Shrine), Fragment of the Abyss, Estus Shard, Bone Shard, Chaos Blade | 2-3 |
| 15 | Grand Archives | past the Beheaded Knight | none | Grand Archives | Crystal Scroll, Alchemist's Ashes, Estus Shard, Bone Shard, 23 titanite pickups, Aedan again | 4-5 |
| 16 | Painted World of Ariandel | Gael in the Cathedral, or Irithyll portal | Dreg Heap | Snowfield, Rope Bridge Cave, Corvian Settlement, Snowy Mountain Pass, Ariandel Chapel, Depths of the Painting, Champion's Grave | Captain's Ashes, Frozen Cryomancy Tome, Divine Fragment, Contraption Key (Vilhelm), Forlorn Dissenters | 6-7 |
| 17 | Realm of Moonlight | Firelink portal | none | Realm of Moonlight | Lordran Lightning Tome, Ring of the Sun's First Born, Star of Despair | 2-3 |
| 18 | Dreg Heap | after Friede | Ringed City | The Dreg Heap, Earthen Peak Ruins, Within the Earthen Peak Ruins | Scroll of Dusk, armour, titanite, Small Envoy Banner | 3-4 |
| 19 | Ringed City | banner | none | Mausoleum Lookout, Ringed Inner Wall, Ringed City Streets, Shared Grave, Church of Filianore, Darkeater Midir, Filianore's Rest | Ringed Knight weapons, Chloranthy Ring+3, last Divine Fragment | 7-9 |
| 20 | Kiln of the First Flame | five cinders | next journey | Flameless Shrine, Kiln of the First Flame, The First Flame | the ending | 1.5-2 |

- **The Sanctum** (m40, 530,128,682) has a bonfire and one enemy (c1108). No event warps there and WIKI's bonfire list leaves it out. Treat it as unreachable.
- **Unused**: maps m46, m47, m53, m54 are empty; m36 holds a spare Consumed King arena with no way in. The **Dragonkin Beast** has a fight script in the Archives but isn't placed, and its soul has no source.
- **Small Doll barrier** (3701540) by the Water Reserve bonfire still checks for a doll nobody gives. Neither main road into Irithyll uses it (INFERRED). What is behind it is unchecked.

## Bosses

Health is first playthrough / second. **Weak** and **Resists** are the percent damage change in the boss's own stats (weak -20 = 20% more damage). Std = standard. **Ailments** lists poison/toxic/bleed/frost thresholds; 999 = immune. Souls are for the first playthrough and double in the second.

"S:" is the source of the strategy. Written strategy for this mod is very thin, so **most strategies are INFERRED from the numbers**. Before writing each fight, someone must watch it.

| Boss | Place, unlock | Health | Weak | Resists | Ailments | Souls | Soul | Strategy |
|---|---|---|---|---|---|---|---|---|
| **Watchdog of Firelink** (new, replaces Gundyr) | Kindled Coliseum, start | 960 / 3,296 | magic -10 | fire 15, physical 10 | 542/542/256/112 | 4,000 | Soul of the Watchdog | Any opening class can win on patience: hit after it finishes a string. Magic and frost do best. S: INFERRED |
| **Vordt** (changed stats) | High Wall, below the Courtyard | 1,500 / 4,682 | strike, dark -10 | frost immune | 100/100/150/999 | 4,000 | Soul of Boreal Valley Vordt | Stay close to his hind legs and back off when he winds up a charge. Poison and bleed build fast. S: INFERRED |
| **Archdruid Caimar** (new, replaces the Greatwood) | Undead Settlement, by Great Spirit-Tree. **Optional**: no gate found | 3,798 / 10,850 | dark -15 | magic 25, strike 20 | 999/999/750/750 | 16,000 | Soul of Archdruid Caimar | Endless stamina and heavy nature magic, so don't wait for him to tire; punish single casts. One of the hardest early walls: come back after the Catacombs. S: WEB Steam 3843305519470064347 (2023-25); timing INFERRED |
| **Crystal Sage** | Road of Sacrifices, gates the Cathedral | 3,719 / 8,760 | lightning -20, fire -10 | magic 40 | 150 all | 8,000 | Soul of a Crystal Sage | Reach it and hit before it moves; in the second half three copies cast too, so chase the real one. No magic. S: INFERRED |
| **High Lord Wolnir** (changed) | Catacombs, gates Irithyll | 6,509 / 9,511 | strike, magic -20 | fire 25; std, slash, thrust 20 | 999/999/999/400 | 22,000 | Soul of High Lord Wolnir | Called a standout but not hard. Strike or magic; whether breaking bracelets still works isn't known. S: WEB same thread; rest INFERRED |
| **Deacons of the Deep** | Cathedral, gates a road to Irithyll | 4,800 / 10,300 | fire, lightning -20, thrust -15 | dark 20 | 100 all | 13,000 | Soul of the Deacons of the Deep | Wide swings; a deacon has 400 to 800 health. Fire or lightning on the marked one, then the Archdeacon. S: INFERRED |
| **Royal Darkwraith** (new) | Farron Keep, 78 m from Depths of the Swamp. **Required** for the third flame (gates.md, corrected 2026-12-31) | 3,600 / 7,556 | none | dark 35, magic, lightning 15 | 999/200/500/150 | 8,000 | Soul of a Royal Darkwraith | One human-sized opponent: block or roll, take one hit back. Avoid dark damage. S: INFERRED |
| **Abyss Watchers** (Lord) | Farron Keep | 2,500 / 5,247; helpers 700 / 1,469 | magic -20, thrust -10, lightning -5 | dark 50 | 100/100/150/100 | 18,000 | Soul of the Undead Legion | Low health and low ailment limits: frost, bleed or magic end it quickly. Separate the helpers. S: INFERRED |
| **Old Demon King** | Demon Ruins, door opens when the **three Demon Clerics** are dead | 4,400 / 6,428 | magic -20 | fire 70, std, dark 20 | 150/150/999/200 | 25,000 | Soul of the Old Demon King | No fire damage at all; wear fire defence. Magic or frost. S: INFERRED |
| **Aldrich** (Lord, changed) | Anor Londo | 8,160 / 12,240 | thrust, lightning -15, fire -10 | magic, dark 40 | 999/999/500/500 | 50,000 | Soul of Aldrich | He no longer casts and fights in melee. Keep to his tail end, lightning or fire. S: WEB same thread; rest INFERRED |
| **Yhorm** (Lord) | Profaned Capital | 22,500 / 33,277 | lightning, dark -20 | fire 60; slash, thrust 40 | 999/999/250/999 | 36,000 | Soul of Yhorm the Giant | Hit the hand that reaches the floor, then the head for a critical. Storm Ruler lies 46 m from the Profaned Capital bonfire. S: WEB same thread (the stagger advice is for the unmodded game) |
| **Dancer** | High Wall chapel, see above | 8,500 / 12,750 | dark -20, strike, lightning -10 | magic, fire 30 | 300/300/300/999 | 60,000 | Soul of the Dancer | Stay near her back, dark or a hammer. Don't try her early. S: INFERRED |
| **The Consumed King** | Consumed King's Garden, gates the Untended Graves | 8,199 / 12,299 | none | dark 40; physical, magic 20; fire and lightning 0 | 500/500/100/250 | 58,000 | Soul of the Consumed King | Bleed: his limit is only 100. Lightning isn't resisted. WIKI calls him weak to lightning; the stats say 0. S: numbers, WIKI 2.0 |
| **Beheaded Knight** (new) | Lothric Castle, 3 m below and 44 m from Dragon Barracks. **Optional** | 12,649 / 18,974 | dark -15, magic, fire -10 | slash 20, strike, lightning 15 | 300/300/750/750 | 64,000 | Soul of the Beheaded Knight | A wall for one player ("Headless Knight", 2.1 series). Dark, magic or fire, thrust or standard hits. S: WEB Great Mighty p0 ep. 12; rest INFERRED | **Corrected: he holds the only bridge to the Grand Archives and both fogs hang on his defeat, so he is required.**
| **Dragonslayer Armour** (moved) | Archdragon Peak | 10,048 / 15,072 | magic -15 | std, slash, strike 40, thrust, lightning, dark 20 | 999/999/999/100 | 70,000 | Soul of the Dragonslayer Armour | Magic or fire, and frost (limit 100). Weapons lose 40%. S: INFERRED |
| **King of the Storm**, then **Faraam, First Born** (replaces the Nameless King) | Archdragon Peak. **Optional** | 8,932 / 13,398, then 11,165 / 16,747 | ph1 lightning -15; ph2 dark -15, fire -10 | ph1 fire 50; ph2 lightning 40 | 500/500/500/100, then 200/200/400/400 | 80,000 | Soul of Faraam the First Born | Stay under the dragon's head in part one, then swap lightning for dark or fire. S: INFERRED |
| **Lilianne, Martyr of Londor** with **Vessel of Kaathe** (replaces Champion Gundyr) | Untended Graves arena. **Optional** | 10,000 / 15,000 and 6,899 / 10,349 | Lilianne fire -10; Vessel magic -10 | dark 80 and 90; Vessel fire 50 | 200/200/300-375/500-999 | 60,000 | Soul of Lilianne | One after the other: the Vessel first, Lilianne wakes 2 s after his death (event 14005840). No dark. S: FILES |
| **Lorian and Lothric** (Lord) | Grand Archives | Lorian 5,749 / 8,624, then 4,599 / 6,899; Lothric 6,899 / 10,349 | Lorian lightning -15; Lothric thrust -10 | Lothric magic 40, lightning 20 | 200/200/250/200 | 85,000 | Soul of the Twin Princes | In part two hit from behind so both take damage; Lothric's death ends it, he can raise Lorian. S: INFERRED |
| **Pontiff Sulyvahn** (Lord, moved) | Realm of Moonlight | 11,250 / 16,875; clone 1,379 | thrust, fire, lightning -10 | magic 30, strike 20 | immune | 100,000 | Soul of Pontiff Sulyvahn | He heals to full in his third part, so save Estus. Kill the clone when it appears. S: WIKI 2.0; clone INFERRED |
| **Soul of Cinder** | Kiln | 14,099 / 21,149 | dark -15, lightning -10 | fire 40 | 999/999/500/150 | 100,000 | Soul of the Lords | Heals to full for part two: keep at least half your Estus. S: WIKI 2.0 |
| **Rekindled Abyss Watcher** (new) | Watchers' arena, with the Kindled Cinders of the Lords | 16,449 / 24,674 | magic -20, thrust -10, lightning -5 | dark 50 | 100/100/150/100 | 130,000 | gives Rekindled Farron Greatsword | One opponent with a Lord's late health; go after both DLCs. S: INFERRED |
| **Rekindled Yhorm** (new) | Yhorm's arena, same item | 22,500 / 33,750 | lightning, dark -20 | fire 60; slash, thrust 40 | 999/999/250/999 | 130,000 | gives Rekindled Yhorm's Machete | As Yhorm: hand, then head. S: INFERRED |
| **Master of the Depths** with **Greatwolf** (new) | Ariandel, Champion's Grave. **Optional** | 7,500 / 11,250 and 6,250 / 9,375 | fire -10 | std, strike, dark 30 | 400/400/100/999 | 60,000 | Soul of the Master of the Depths | Slash, thrust or bleed (limit 100). Hurt the Master before the wolf joins. S: INFERRED |
| **Sister Friede** | Ariandel Chapel | 6,750, then 10,000 with Ariandel, then 8,750 / x1.5 each | ph1, ph3 dark -15, thrust -10, lightning -15 / -10; ph2 strike -20, thrust -10 | ph2 fire 10 | ph1, ph3 200/200/100/999; ph2 150/150/150/250 | 72,000 | Soul of Sister Friede | Three full health bars in one try; lightning, dark or bleed for parts one and three, a hammer for part two. S: INFERRED |
| **Demon Prince** | Dreg Heap | two at 7,875 / 11,812, then 16,800 / 25,200 | none | pair: fire 50, std, slash, thrust 30-40, strike, magic, dark 20, lightning 0; Prince: fire immune, all else 0 | pair 999/999/250/200; Prince 200/200/250/200 | 100,000 | Soul of the Demon Prince | No fire. Lightning is the one type neither part resists. S: numbers |
| **Euclus, King of Fallen Oolacile** (new, replaces Halflight) | Church of Filianore | 16,250 / 24,376 | none | lightning 60, nearly all else 30-35 | 500 all | 80,000 | Soul of Euclus | Fire is the least resisted at 30. S: INFERRED |
| **Darkeater Midir** | Ringed City, below Shared Grave. **Optional** | 24,376 / 36,564 | lightning 0 | dark 80, fire 70, slash 70, std 60 | 500/500/500/250 | 150,000 | Soul of Darkeater Midir | Hit only the head (about double damage), with lightning. S: numbers |
| **Slave Knight Gael** | Filianore's Rest | 16,250 / 24,376 | none | std, slash 45, others 35 | 400/250/400/400 | 120,000 | Soul of Slave Knight Gael, Blood of the Dark Soul | No damage type stands out: bring your best weapon and full Estus. S: INFERRED |

### Smaller fights with a named soul

| Fight | Place | Health | Notes |
|---|---|---|---|
| Orcus, the Fire Demon | 105 m from High Lord's Antechamber, toward the lake | 3,000 / 6,296 | fire 85; 10,000 souls; Soul of a Stray Demon |
| Stray Demon | above Farron, 102 m from The Great Bridge | not read | Soul of a Stray Demon |
| Frigid Wyvern | Anor Londo, 310 m from the bonfire, +78 | 2,000 / 6,243 (WIKI 2.0: 7,492) | weak fire -20; immune to ailments; 35,000 souls; Soul of the Frigid Wyvern |

**Greater foes** don't come back and give a Soul of a Greater Foe (one Shell ring or a Titanite Slab each at Ludleth): Champion Outrider (Lothric Castle), Pontiff Knight (Distant Manor) and Silver Knight (toward Anor Londo), Elder Ghru (Farron Keep, 38 m), Evangelist (Cathedral), Fiery Black Knight (Chaos Citadel, 45 m), Carthus Swordsman (Catacombs, 37 m, Gravelord's Khopesh), Gargoyle (Profaned Labyrinth, **Jailer's Key Ring**), Lizard and **Dark Black Knight** (Untended Graves; the second on the dark shrine's roof gives the **Fragment of the Abyss**), and others in Archdragon, Ariandel and the Ringed City.

## DLCs

| DLC | First way in | When |
|---|---|---|
| Ashes of Ariandel | Gael in the Cathedral, no condition; or the Irithyll portal, straight into Corvian Settlement | After the Twin Princes. Enemies have 5.0 times the opening health, against 4.6 in the Archives |
| The Ringed City | Lothric Castle portal (no condition), or the bonfire after Friede | After Friede. The Friede exit saves a walk and matches the strength step |

Use Gael: the Irithyll portal skips Snowfield and its bonfires. The Divine Blade needs a fragment from each DLC (data.md).

## Endings

Reach the Kiln by placing all five cinders, use the Flameless Shrine, beat Soul of Cinder. Then:

| Ending | Needs | Achievement flag |
|---|---|---|
| Link the First Flame | nothing more | set |
| End of the fire (Fire Keeper) | Eyes of a Fire Keeper, Untended Shrine, given to her | set |
| "Embrace the Darkness" | **Fragment of the Abyss** from the Champion Dark Black Knight, or Ludleth sells it for 50,000 souls after that kill. Consumed | set (event 14105815) |

- The dark ending needs one kill, not Yuria's or Anri's long quest. The unmodded sword of Londor is not part of it in the events read.
- One ending per playthrough, and the game keeps a single autosave. **So the three endings take three completions.** Suggested: Fire Keeper, darkness, then link the fire last. Order doesn't matter for unlocking.
- Do both rekindled bosses, all statue refights and all buying **before** choosing.

## New Game Plus

- **Boss health** rises unevenly: opening bosses x3.1 to x3.4, middle x1.45 to x2.9, late x1.5. Watchdog and Vordt stop being trivial. Souls double.
- **Later cycles** multiply again: 1.2 to 2.7 for health (data.md).
- **Only from the second playthrough**: Life Ring+1 (High Wall, 18 m from Fallen Wyvern), Ring of Steel Protection+1 (Consumed King's Garden, 28 m), Luck Elixir, one covenant proof, embers and big souls.
- **Only from the third**: Lion's Fury (Irithyll, 14 m from Distant Manor), embers and big souls.
- Most vanilla upgraded rings were removed, so cycles for rings are pointless (data.md: the ring achievement looks impossible from the files).
- Later cycles can run straight through: Vordt, Sage or Wolnir, Watchers, Aldrich, Yhorm, Dancer, Consumed King, Twin Princes, Pontiff, Soul of Cinder. For Irithyll, Undead Settlement to Catacombs to Wolnir is the shortest (INFERRED).

## Full playthroughs compared

| Source | Version | Boss or area order |
|---|---|---|
| A. "All Bosses Showcase", Cell, YouTube 3Y1DeFM3oUc, 25 Apr 2024, chapters | not stated; later than 2.2.1's first videos (Aug 2023) | Watchdog, Vordt, Caimar, Sage, Deacons, Darkwraith, Watchers, Wolnir, Old Demon King, Aldrich, Yhorm, Dancer, Consumed King, Lilianne, Dragonslayer Armour, Faraam, Beheaded Knight, Twin Princes, Master of the Depths, Friede, Demon Prince, Midir, Euclus, Gael, Pontiff, Cinder |
| B. "All Bosses 4k", tuxiedcat, 2 Feb 2024, chapters | not stated, same remark | Watchdog, Vordt, Sage, Deacons, Caimar, Wolnir, Darkwraith, Watchers, Aldrich, Dancer, Consumed King, Lilianne, Beheaded Knight, Twin Princes, Dragonslayer Armour, Faraam, Friede, Yhorm, Euclus, Old Demon King, Demon Prince, Midir, Gael, Pontiff, Cinder |
| C. FightinCowboy, 40 parts, Nov-Dec 2021, part titles | before 2.2 | Vordt, Caimar, Sage, Deacons, Darkwraith, Watchers, Wolnir, Old Demon King, **Yhorm before Irithyll**, Aldrich, Lothric Castle, Twin Princes, Pontiff and Cinder, then Archdragon, Ariandel, Dreg Heap, Ringed City, rekindled fights |
| D. Great Mighty p0, Oct-Nov 2021, episode titles (14 of 18 read) | 2.1 | High Wall, Undead Settlement, Road, Catacombs, Smouldering Lake and Caimar, Irithyll, Dungeon, Watchers, Dancer, Garden and Untended Graves, Lothric Castle, Ariandel, Archdragon, Archives and Pontiff, Ringed City |
| E. Asharpole, lightning only, 19 parts, Aug 2023 | **2.2.1** | titles and descriptions name no areas: used for length only |

- **All agree**: Watchdog, Vordt, then Sage before the middle Lords; Dancer, Consumed King, then the Archives; Pontiff after the four Lords; DLC at the end or after the castle.
- **Caimar**: straight away (A, C), after the Cathedral (B), after Smouldering Lake (D). He is optional and hits a wall early, so the later choice suits a beginner.
- **Catacombs**: after Farron (A, C) or before (B, D). The data supports early: same strength as the Road.
- **Yhorm**: anywhere from right after Smouldering Lake (C) to after Friede (B).
- **Archdragon**: before (A) or after (B) the Twin Princes.
- **Pontiff and Cinder**: before the DLC (C) or after (A, B).
- The order "Euclus" before "Old Demon King" in B is by choice, not a gate.

## Recommended order

| # | Stage | Bosses | Reason |
|---|---|---|---|
| 1 | Cemetery of Flame | Watchdog | Only start |
| 2 | High Wall | Vordt | Only way on; leave Emma alone |
| 3 | Undead Settlement | none yet | Opens both next areas; seven tomes and ashes feed the teachers. Skip the tower portal |
| 4 | Road of Sacrifices | Crystal Sage | Same strength as the Catacombs, and Estus and Bone Shards come first |
| 5 | Catacombs | Wolnir | 1.55, like the Road. Opens Irithyll and the lake early, not to be used yet |
| 6 | Back to Undead Settlement | Caimar | Optional, 3,798 health: fits after two more areas of upgrades |
| 7 | Cathedral | Deacons | 1.60. Leave Gael and the Untended Graves portal |
| 8 | Farron Keep | Royal Darkwraith, Abyss Watchers | 2.00. Poison swamp, long: better with healing from the Cathedral. First Lord |
| 9 | Smouldering Lake | Orcus, Old Demon King | Same 2.00; three clerics open the door |
| 10 | Irithyll | greater foes | 2.62; the big hub for the middle game |
| 11 | Dungeon, Profaned Capital | Yhorm | 3.00; Storm Ruler is on the way |
| 12 | Anor Londo | Frigid Wyvern, Aldrich | 3.40, one step above the Dungeon |
| 13 | High Wall chapel, Garden | Dancer, Consumed King | 4.00; opens the castle and the Untended Graves |
| 14 | Lothric Castle | Beheaded Knight (may wait) | 4.10. Leave the Dreg Heap portal |
| 15 | Untended Graves | Lilianne and Kaathe, Dark Black Knight | Two steps from the Garden; gives the items for two endings |
| 16 | Archdragon Peak | Dragonslayer Armour, Faraam | 4.47, just under the Archives |
| 17 | Grand Archives | Twin Princes | 4.60; fourth Lord, opens the Realm |
| 18 | Realm of Moonlight | Pontiff | Ordinary enemies are only 2.62 and it is a two-bonfire area. If he is too hard, do Ariandel first |
| 19 | Ariandel | Master of the Depths, Friede | 5.00 |
| 20 | Dreg Heap, Ringed City | Demon Prince, Euclus, Midir, Gael | 5.25 to 5.42, the hardest enemies |
| 21 | Statues | any | Buy the remaining boss trades |
| 22 | Kiln | Soul of Cinder | Finishes the journey's normal content. Don't choose an ending yet |
| 23 | Rekindled fights | Watcher, Yhorm | Only possible now |
| 24 | Ending | | See Endings |

Untended Graves sits before Archdragon although WIKI ranks it with the Archives; its strength factor wasn't read, so swap 15 and 16 if it proves too hard.

## Hour budget

Everything here is INFERRED. No playtime figure for this mod was found. Yardsticks: C is 40 parts, **about 24 hours**; E is **about 21 hours** without its unread part 12. Both are experienced players who skip things. A new player reading steps, dying and collecting everything is budgeted at three to four times that.

| Block | Hours |
|---|---|
| Cemetery to Undead Settlement (1-3) | 11-13 |
| Road, Catacombs, Caimar, Cathedral, Farron, Smouldering Lake (4-9) | 19-25 |
| Irithyll, Dungeon, Anor Londo (10-12) | 12-14 |
| Garden, Lothric Castle, Untended Graves, Archdragon, Archives (13-17) | 15-19 |
| Realm of Moonlight (18) | 2-3 |
| Ariandel (19) | 6-7 |
| Dreg Heap, Ringed City (20) | 10-13 |
| Statues, Kiln, rekindled fights (21-24) | 4-6 |
| **First playthrough** | **about 80-100** |
| Second and third, main path only | 12-18 each |

With at most 90 minutes a phase, this first playthrough is about 55 to 65 phases.

## Conflicts

| Point | Sides | Used here |
|---|---|---|
| Boss health | WIKI 2.0 higher (Watchdog 4,351, Vordt 5,619, Frigid Wyvern 7,492); files 960, 1,500, 2,000 | Files. Check one health bar in play |
| Chaos Citadel portal | WIKI: needs "Beheaded Knight"; files: no condition, and that boss stands in Lothric Castle | Files. WIKI may mean the Fiery Black Knight champion nearby (INFERRED) |
| Basin of Vows | WIKI: Dancer / the spirit; files: the spirit | The spirit |
| Consumed King and lightning | WIKI weak; files 0 | Neutral |
| Kindled Cinders in the Archives | data.md lists two Archives events; their owners (3410035, 3410840) are not placed | Soul of Cinder only |
| Path of the Dragon | WIKI: Archdragon by gesture from the Dungeon; the item has no source | Tower portal |

## Still unknown

- **How Emma dies**: read events 13005173, 13005880 and her stats; no text source says it.
- **What sets flags 690011, 690026 to 690029**: searched all event files; dialogue not searched.
- **Way into The Sanctum**, and what the Small Doll barrier hides: searched warps, events, WIKI.
- **Untended Graves strength**, the Stray Demon's health above Farron: in the files, not read here.
- **Boss tactics for this mod**: Steam threads and WIKI give only a few lines. YouTube descriptions and chapters were readable; its transcripts were not.
- **A 2.2.1 order with named areas**: E is the only series that states the version, and it doesn't name them.
- **Blocked, not worked around**: Nexus mods/672 and articles/194 (403), boss-fight-encyclopedia.fandom (402). convergencemod.com and its wiki cover the Elden Ring mod only.
