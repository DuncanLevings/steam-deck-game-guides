# Base-game stages — Vampire Survivors 1.17

Researched 2026-12-30. Unmodded Steam build, fresh save. DLC stages are not covered here.

**Tags.** [data] = the owner's build (`source-notes/data/`: `STAGE_DATA`, `ITEM_DATA`, `SECRET_DATA`, `unlocks.json`). [wiki] = vampire.survivors.wiki, page named after the stage, relic or character. [other: X] = an independent page, listed at the end. A tag at the end of a bullet covers the whole bullet.

**Confidence.** Map positions come from the wiki alone unless a second source is named, because the map files have not been decoded. Wiki pages were read through a summarising fetch tool, so spot-check a position before making it a hard step. Distances are in tilesets from the start.

## Rules shared by most stages

- **Hyper**: the five normal stages earn it from their 25:00 boss. Every other stage unlocked by an achievement gets Hyper in the same unlock, except Eudaimonia M. and Room 1665, which have no Hyper to earn. [data]
- **Inverse**: there is no per-stage unlock. Gracia's Mirror opens it (Eudaimonia M.). It adds +200% gold, +200% enemy health and +20% Luck; health then grows 5% and speed 0.5% per minute. Whiteout and The Coop have steeper inverse scaling. Eudaimonia M. and Holy Forbidden have no inverse block; DEVILROOM's block changes nothing. [data]
- **Reaper**: arrives at the time limit in every timed stage's wave table except Eudaimonia M. and Treasury. [data] One more follows each minute. [wiki]
- **Coffins**: a ring of enemies closes around the coffin. Kill the ring, then touch the coffin. [wiki]
- **Yellow Sign items**: Silver Ring, Gold Ring, Metaglio Left and Metaglio Right appear only after the Yellow Sign. They are absent from Bat Country (except its nine-ring secret), Tiny Bridge, Astral Stair, Room 1665, Carlo Cart, The Coop and Eudaimonia M. Laborratory can give them without the Sign. [wiki]
- **Arcana chest minutes**: 11 and 21 in the normal stages, Il Molise and The Bone Zone; 11 in Moongolow; 5 and 10 in most later stages. Whiteout and The Coop use 7 and 14, Lycaeum 6 and 13, Space 54 6 and 11, Biggus Discus 6 and 10. Green Acres has none in its table. [data] They need Randomazzo and Arcanas switched on. [wiki]

## Unlock order at a glance [data]

| # | ID | Stage | Unlock | Limit |
|---|---|---|---|---|
| 1 | FOREST | Mad Forest | Start | 30:00 |
| 2 | LIBRARY | Inlaid Library | Level 20 in Mad Forest | 30:00 |
| 3 | WAREHOUSE | Dairy Plant | Level 40 in Inlaid Library | 30:00 |
| 4 | TOWER | Gallo Tower | Level 60 in Dairy Plant | 30:00 |
| 5 | CHAPEL | Cappella Magna | Level 80 in Gallo Tower | 30:00 |
| 6 | MOLISE | Il Molise | Hyper on 1 normal stage | 15:00 |
| 7 | GREENACRES | Green Acres | Hyper on 2 | 30:00 |
| 8 | BONEZONE | The Bone Zone | Hyper on 3 | 30:00 |
| 9 | SINKING | Moongolow | Hyper on 4 | 15:00 |
| 10 | RASH | Boss Rash | Hyper on all 5 | 15:00 |
| 11 | STAGEX | Holy Forbidden | Moongolow eclipse event [wiki] | 2:00 |
| 12 | MACHINE | Eudaimonia M. | All standard relics | 99:00 |
| 13 | DEVILROOM | Room 1665 | Spell `forbiddenbox` | 30:00 |
| any | WHITEOUT | Whiteout | 20 Orologions | 20:00 |
| any | EX_LYCAEUM | Lycaeum | 50 Vacuums | 20:00 |
| any | EX_WESTWOODS | Westwoods | 23 Little Clovers (text says 20) | 20:00 |
| any | LABORRATORY | Laborratory | 33 Rosaries | 20:00 |
| any | COOP | The Coop | 500 Floor Chickens | 20:00 |
| any | EX_SCUTUM | Biggus Discus | 40 Gilded Clovers | 20:00 |
| any | SPAZIE | Space 54 | 5 Gold Fingers | 20:00 |
| after Laborratory | CARLOCART | Carlo Cart | Train total in Laborratory | 15:00 |
| after Inverse | BATCOUNTRY | Bat Country | Level 80 in Inverse Mad Forest | 20:00 |
| after Inverse | ASTRALSTAIR | Astral Stair | Level 80 in Inverse Inlaid Library | 20:00 |
| after Inverse | EX_MAZERELLA | Mazerella | Level 80 in Inverse Dairy Plant | 20:00 |
| after Inverse | TOWERBRIDGE | Tiny Bridge | Level 80 in Inverse Gallo Tower | 20:00 |
| after 4 Chaos relics | EX_TREASURY | Treasury | Inside Inverse Moongolow [wiki] | 5:00 |

Pickup totals add up across runs [wiki]. The first four level gates are also given by [other: Kotaku] and [other: Seinanities].

## Normal stages

### FOREST — Mad Forest

- **Hyper**: kill the Giant Blue Venus at 25:00. [data] [wiki] See conflict C1: the 21:00 Venus may count.
- **Coffin**: Pugnala, about 6 NE. [wiki]
- **Relics**: none. [data]
- **Map items**: Spinach around 2-3 E/NE, Clover around 3-4 SW, Hollow Heart 4-5 N, Pummarola 5 S, Skull O'Maniac 6 NW. With the Yellow Sign, 7 out: Silver Ring N, Metaglio Right E, Gold Ring S, Metaglio Left W. [wiki]
- **Bosses**: 10 Mantichana, 15 Werewolf, 20 Mummy, 25 Giant Blue Venus, 30 Reaper. [data] [wiki]
- **Also unlocks**: Inlaid Library (level 20); Arcana 8 (minute 31, Randomazzo held); Bat Country (level 80, Inverse). [data]
- **Boon Marrabbio**: needs the Yellow Sign. Take Skull O'Maniac and Pummarola, follow the pies, kill the shadow. [wiki]
- **Bat Dragon**: needs Green Eyes Vizard. [data] About 1.5 NW. [wiki] Killing it unlocks weapon EX_FLIK1. [data]
- **Before it**: nothing.

### LIBRARY — Inlaid Library

- **Hyper**: kill the Hag at 25:00. [data] [wiki]
- **Coffin**: Giovanna, 6 E. [wiki]
- **Relic**: Grim Grimoire [data], 4 W [wiki].
- **Map items**: Stone Mask 5 E, Empty Tome 5 W (more may appear at 6-8 W). With the Yellow Sign: Silver Ring 7 E, Metaglio Right 9 E, Gold Ring 7 W, Metaglio Left 9 W. [wiki]
- **Bosses**: 15 Queen Medusa, 25 Hag, 26-28 Medusas, 30 Reaper. [data]
- **Also unlocks**: Dairy Plant (level 40); Arcana 15 (minute 31, Randomazzo held); Astral Stair (level 80, Inverse); Greed from the Stone Mask. [data]
- **Avatar Infernas**: needs Inverse and a cleared Eudaimonia M. Go right past the Gold Ring, beat the Trickster, play D, A, A#, G, C# on the piano, open the right one of nine coffins, beat him. [wiki]
- **Before it**: level 20 in Mad Forest. [data]

### WAREHOUSE — Dairy Plant

- **Hyper**: kill the Sword Guardian at 25:00. [data] [wiki]
- **Coffin**: Poppea, 3 SE. [wiki]
- **Relics**: Milky Way Map and Ars Gouda [data]; due south, 3 and 6 [wiki].
- **Map items**: Armor 2 NE, Wings 2 SW, Attractorb 4 NW, Candelabrador 4 SE, and three Vacuums (start, 2 S, 4 S). With the Yellow Sign, 7 out: Silver Ring N, Metaglio Right E, Gold Ring S, Metaglio Left W. [wiki]
- **Bosses**: 16 King Triton, 18 Axe Guardian, 20 and 22 Big Golems, 25 Sword Guardian, 27 Gallotrice, 30 Reaper. [data] [wiki]
- **Also unlocks**: Gallo Tower (level 60); Arcana 20 (minute 31, Randomazzo held); Mazerella (level 80, Inverse). [data] The three Vacuums count toward Lycaeum's 50 [inference].
- **Minnah Mannarah**: needs the Yellow Sign. Take the Cheese, kill the seven werewolves. [wiki]
- **Before it**: level 40 in Inlaid Library. [data]

### TOWER — Gallo Tower

- **Hyper**: kill the Giant Enemy Crab at 25:00. [data] [wiki] Standing below it can make it call a Drowner. [wiki]
- **Coffin**: Concetta, in a hidden room on the left, entered through a rune-ringed mirror south-west of the coffin's map mark. [wiki] The mirror entrance is confirmed by [other: Seinanities].
- **Relics**: Randomazzo and Sorceress' Tears [data]; north and south [wiki].
- **Map items**: Bracer N, Spellbinder S. With the Yellow Sign: Silver Ring and Metaglio Left N, Gold Ring and Metaglio Right S. [wiki]
- **Bosses**: 13 and 20 dragons, 15 Gallo, 18 armour, 23 and 26 Gallotrice, 25 Giant Enemy Crab, 27-28 Chimera, 30 Reaper with a Drowner. [data]
- **Also unlocks**: Cappella Magna (level 80); Arcana 6 (Randomazzo itself); Arcana 12 (minute 31, Randomazzo held); Tiny Bridge (level 80, Inverse). [data]
- **Leda**: beat her about 43-44 S. Use Hyper or a fast character. [wiki]
- **Before it**: level 60 in Dairy Plant. [data]

### CHAPEL — Cappella Magna

- **Hyper**: kill Trinacria at 25:00. [data] [wiki]
- **Coffin**: Zi'Assunta, south. [wiki]
- **Relic**: Great Gospel, flagged as a Yellow Sign relic [data]; dropped by The Ender [wiki].
- **Map items**: Crown and Tirajisú N, Duplicator S, three Rosaries in a line S. After The Ender is beaten, with the Yellow Sign: Metaglios W, rings E. [wiki]
- **Bosses**: 10 Succubus, 15 and 18 armours, 20 Archdemon, 25 Trinacria, 30 the ending. [data]
- **Ending**: with the Yellow Sign, reaching 30:00 clears the field and, after about 30 seconds, starts The Ender. A 90-second shield stores damage and then deals it all at once. Its health scales with your level. Collecting the Great Gospel ends the run. [wiki] The Yellow Sign requirement is confirmed by [other: Seinanities].
- **Yellow Sign side effects**: a hand removes the rings and Metaglios, the Maddener arrives 10 seconds in, and Golden Egg bonuses are stripped at 4:00, until The Ender is beaten. [wiki]
- **Also unlocks**: Arcana 0 from The Ender. [data]
- **Cosmo Pavone**: needs the Yellow Sign, Zi'Assunta's coffin, a character with no Golden Eggs, and both Peachone and Ebony Wings unevolved. Go north to the balcony, take the Nduja, touch Cosmo. [wiki]
- **Before it**: level 80 in Gallo Tower. [data] The Yellow Sign no longer unlocks this stage (December 2025). [wiki]

## Bonus and challenge stages from Hyper

### MOLISE — Il Molise

- **Relics, coffin**: none. [data]
- **Map items**: Yellow Sign set only: Silver Ring N, Metaglio Right E, Gold Ring S, Metaglio Left W. [wiki]
- **Waves**: enemies do not move. Large plants most minutes from 1 to 13; Reaper at 15 and each minute to 22. [data]
- **Also unlocks**: a Skip rank for 15 minutes. [data]
- **Peppino**: heal the plants for 100,000 in total with Celestial Dusting. O'Sole Meeo suits it. [wiki]
- **Bat Dragon**: needs Green Eyes Vizard [data]; about 5-6 NE [wiki].
- **Before it**: Hyper on one normal stage. [data]

### GREENACRES — Green Acres

- **Relic**: Magic Banger [data], north-east [wiki].
- **Map items**: Yellow Sign set in the same N/E/S/W pattern as Il Molise. [wiki]
- **Waves**: random waves from normal stages; enemy health +50%; Reaper at 30. [data] No fixed boss before that. [data]
- **Also unlocks**: a Skip rank for 30 minutes. [data]
- **missingN**: needs the Yellow Sign, Hyper and Hurry. Go exactly 10 SW, then 10 W, then keep SW and kill 128 winged eyes. [wiki] See C10 about Curse.
- **Before it**: Hyper on two normal stages. [data]

### BONEZONE — The Bone Zone

- **Relic**: Forbidden Scrolls of Morbane, flagged as a Yellow Sign relic [data]. Dropped by Sketamari, a "?" moving side to side due south [wiki]; the moving "?" boss is confirmed by [other: Seinanities].
- **Map items**: Yellow Sign set in the same N/E/S/W pattern. [wiki]
- **Rules**: no normal item drops, light sources give coins, and enemies gain health and speed each minute. [data]
- **Bosses**: giant skeletons at 10 and 20, a Stalker at 10, a Drowner at 20, Reaper at 30. [data]
- **Also unlocks**: a Skip rank for 30 minutes. [data]
- **Gains Boros**: about 10 N, past the Silver Ring, stand in the flower ring for 10 seconds. [wiki]
- **Before it**: Hyper on three normal stages; the Yellow Sign for the Scrolls. [data]

### SINKING — Moongolow

- **Relic**: Glass Vizard [data], sold by the Merchant for 10,000 [data] [wiki].
- **Map items**: SW Hollow Heart, Pummarola, Armor, Wings; NE Spinach, Bracer, Spellbinder, Candelabrador; SE Empty Tome, Duplicator, Tirajisú, Attractorb; NW Clover, Crown, Stone Mask, Skull O'Maniac; E Karoma's Mana. Yellow Sign set in the N/E/S/W pattern. [wiki]
- **Bosses**: crabs at 3, 5, 8 and 10; Nightshade at 11; eyes at 12-13; Reaper at 15. [data]
- **Eclipse event**: pick a character whose title card shows a red moon. It starts at 12:00; Moon Trinacria appears at 14:00. Kill it and wait for the forced move to Holy Forbidden. [wiki] A boss fight late in the run with a standard character is confirmed by [other: Pocket Gamer].
- **Eligible**: Antonio, Imelda, Pasqualina, Gennaro, Arca, Porta, Lama, Poe, Clerici, Dommario, Krochi, Christine, Pugnala, Giovanna, Poppea, Concetta, Mortaccio, Yatta Cavallo, Bianca Ramba, O'Sole Meeo. [wiki]
- **Also unlocks**: a Skip rank for 15 minutes. [data]
- **Big Trouser**: max all 16 standard accessories, then leave alive. [wiki]
- **Before it**: Hyper on four normal stages [data]; 10,000 gold in hand.

### RASH — Boss Rash

- **Relic**: Atlas Gate, flagged as a Yellow Sign relic [data]; centre of the arena at 7:00 [wiki].
- **Map items**: nearly every passive lies outside the arena; Mad Groove (Arcana 8) pulls them in. [wiki]
- **Bosses**: new groups every minute. The Ender at 10, four Reaper variants at 11, Tri-Anchors at 14, Reaper at 15. Enemy health +50%. [data]
- **Also unlocks**: a Skip rank for 15 minutes; Arcana 41 (15 minutes in Inverse with Random Events and Random Level Ups). [data]
- **Gyorunton**: pass 15:00 with a single weapon. [wiki]
- **Before it**: Hyper on all five normal stages; the Yellow Sign for the relic. [data]

## Hidden stages

### STAGEX — Holy Forbidden

- **Entry**: beat Moon Trinacria in Moongolow's eclipse event. [wiki]
- **Hyper, Inverse, coffin**: none to earn. [data]
- **Relic**: Yellow Sign, at the east end past a false wall and an invisible bridge. [wiki] Follow the corridor to its end and take the Rosary; the Sign then appears ahead [other: Pocket Gamer].
- **Threats**: bats, bell angels, reapers; the Maddener closes in at 1:35 and kills on contact. Keep moving. [wiki]
- **Also unlocks**: the four hidden passives, and with them Infinite Corridor and Crimson Shroud. [wiki]
- **Afterwards**: the stage and the event go away. The spell `iwanttoseeitagain` returns. [wiki]

### MACHINE — Eudaimonia M.

- **Entry relics** as read from the wiki: Grim Grimoire, Ars Gouda, Milky Way Map, Magic Banger, Sorceress' Tears, Glass Vizard, Mindbender, Forbidden Scrolls, Great Gospel, Yellow Sign. The data only says "all standard relics". Collect Randomazzo too; see U1.
- **Relics**: Gracia's Mirror and Seventh Trumpet. [data] Answer "too easy" for the Mirror (Inverse) or "too hard" for the Trumpet (Endless). Start a run in the new mode, return, and take the other. [wiki] Re-entering for the second is confirmed by [other: Seinanities].
- **Third visit**: The Directer. He cannot be damaged. Phases open at levels 7, 14, 19 and 22 after set times; break the heads, eyes and clusters. In phase 3 remaining Revivals are used up. [wiki] The finale unlocks Greatest Jubilee. [data]
- **Rules**: no Merchant and no speed-up. [data] Golden Eggs are removed on entry. [wiki]
- **Before it**: Mindbender needs 50 Collection entries. [data]

### DEVILROOM — Room 1665

- **Entry**: cast `forbiddenbox` [data], so the Forbidden Scrolls come first [wiki].
- **Relic**: Darkasso [data], in the last room, opened at 1,665 kills [wiki].
- **Rules**: no Merchant or Survarots; base player and enemy speed 1.9. [data] Most modifiers are off except Arcanas and Limit Break. Enemies do not despawn. The first Arcana is a chest behind the 100-kill door. [wiki]
- **Bosses**: only the Reaper at 30 in the wave table. [data]
- **Also unlocks**: Arcana 28 and the Darkana set. [data]

### EX_TREASURY — Treasury ("Haunted Treasury" on the wiki)

- **Entry**: Inverse Moongolow, right of the start by Karoma's Mana, once Chaos Malachite, Rosalia, Lazulia and Altemanna are owned. Weapons and Arcanas carry over. [wiki]
- **Rules**: 5:00 limit, base gold x10. [data] From 4:00 on the countdown a Stalker spawns each minute; touching one throws you out. [wiki]
- **Also unlocks**: Arcana 37 for 1,000,000 coins in one Treasury run [data], with Darkasso owned [wiki].

## Stages opened by pickups

### WHITEOUT — Whiteout

- **Relic**: Antidote [data], south [wiki]. Opens the Defang PowerUp. [data]
- **Map items**: Glass Fandango, Skull O'Maniac, Spinach, Wings, Sorbetto; positions not found. [wiki]
- **Bosses**: Kizzune at 15 and 16, Reaper at 20. Enemies are slow and weak to fire. [data]
- **Also unlocks**: She-Moon Eeta for 20 minutes. [data]

### EX_LYCAEUM — Lycaeum

- **Relics**: Green Eyes Vizard 60,000 and Survarocchi 120,000; Enemahs 180,000 stays hidden at first. [data] Big Troubler sells them at the top. [wiki] Enemahs appears after two different Bat Dragons are beaten. [wiki]
- **Map items**: Attractorb W, Spellbinder E, Penshin Fatcha and Wings at the bottom of the vertical part. Yellow Sign set by coffin counted from the bottom: Gold Ring 4th, Metaglio Left 7th, Metaglio Right 17th, Silver Ring 18th. [wiki]
- **Bosses**: pink jellyfish at 3-12, Deep Seasphynx at 15 and 17, Reaper at 20. [data]
- **Also unlocks**: Para Coolio for 20 minutes. [data]

### EX_WESTWOODS — Westwoods

- **Relic**: Masquerade (Party Mode) [data], at the far end after winning the wheel twice [wiki].
- **Map items**: Magi-Stone at the start; Gatti Amari and Pentagram after one win; Karoma's Mana after two. [wiki]
- **Bosses**: Dandybrine 1-5, Daimon 7-12, Knight of Spades 16, Valentine 18, Reaper 20. [data]
- **Also unlocks**: Chula-Reh for 20 minutes; Karoma's Mana, which must be found here. [data]
- **Secretino**: with Masquerade and Chula-Reh, buy "Preorder Me!" for 49,999. [wiki] The character then costs 50,000. [data]

### LABORRATORY — Laborratory

- **Relics, coffin**: none. [data]
- **Map items**: levers in the big central room just north of the start give Arma Dio, Santa Javelin or a Metaglio. Railway levers in the south call the train. Cross, King Bible, Santa Water, Clover, Attractorb and Spellbinder also appear. [wiki]
- **Bosses**: Merman 1, 7, 9; Tri-Blunder 3, 5, 18; Reaper 20. [data]
- **Also unlocks**: Santa Ladonna for 20 minutes; Arma Dio when found here; Carlo Cart from train hits. [data]

### CARLOCART — Carlo Cart

- **Unlock**: train total in Laborratory; see C3.
- **Rules**: the stage scrolls right and speed-up is disabled. [data] Checkpoints add stats and move missed chests ahead. [wiki]
- **Relics**: none. [data]
- **Bosses**: racers through 12, four Reaper variants at 14, Reaper at 15. [data]
- **Gyoruntin**: travel against the scroll, beat six Tri-Anchors, open the coffin. [wiki]

### COOP — The Coop

- **Relic**: Roast Chicken with a Clock in the Middle (game speed) [data], at the east end when the last fence opens at 15:00 [wiki].
- **Map items**: Parm Aegis one fence east (after 1:00), Fire Wand five fences east (after 5:00). [wiki]
- **Bosses**: Abraxas from 3, stronger forms from 10 and 15, Reaper 20. XP is only 35% of normal and enemy health grows 25% a minute. [data]
- **Also unlocks**: Gazebo for 20 minutes; Parm Aegis when found here; Gaze of Gaea for zero kills. [data] For zero kills, go one minute without a kill; the run then ends as a completion. [wiki]
- **Baron Husker**: bring Ebony Wings, go far left, let the bird eat the corn. Low Magnet. [wiki]

### EX_SCUTUM — Biggus Discus

- **Relics**: Biggus Discus Map, MP Shout, Antipyretic. [data] Map in the north-west shop tent and MP Shout in the north-east, 1,000 gold each. [wiki] Antipyretic for 1,000,000 damage to the Wall of Greed [data], which is north of the Battle Arena and opens after an arena boss [wiki].
- **Map items**: Mart-Hello south of the start; Clover (SW) and Armor (SE) at the tents; Parm Aegis at the nearest Yeetene Plaza; Karoma's Mana at the nearest Haunted Plaza; a Stone Mask in each of the two nearest Danger Zones; Amimic from Chest'Ello. Rings from the left Moon Zone and right Sun Zone need the Yellow Sign. [wiki]
- **Bosses**: Taurus 3 and 5, Archons 8-19, Gorgonzola 15, Reaper 20. [data]
- **Also unlocks**: Amberborne for 20 minutes. [data]
- **Real Trio**: beat Sir Tristevere, then beat Cicova in a race. [wiki] The data calls this character Trio Invictus. [data]
- **Chaos Jet**: with Real Trio and Green Eyes Vizard, kill the Bat Dragon in the nearest arena on the right. [wiki] The relic is flagged hidden. [data]

### SPAZIE — Space 54

- **Relic**: Brave Story (Random LevelUp) [data], north or south of you with a green arrow [wiki]. Minute disputed; see C2.
- **Map items**: Phas3r, five Candelabradors, five Empty Tomes; positions not found. [wiki]
- **Bosses**: giant aliens at 2, 5, 8, 12, 14 and 17; Reaper 20. [data]
- **Also unlocks**: Space Dude for 20 minutes. [data]
- **Space Dette**: needs Space Dude. Reach the Pummarola pillar just SE of the start, behind the wall, before it goes at 11:00. Gyoruntin ignores walls. [wiki]

## Stages opened by Inverse

All four need Gracia's Mirror first. Enemy health grows 10% a minute in each. [data]

### BATCOUNTRY — Bat Country

- **Relics**: Apoplexy at 9:00 and Chaos Malachite at 18:00 [data], each in the middle of a square of diamonds [wiki]. Apoplexy opens the Charm PowerUp. [data]
- **Rules**: XP is 25% of normal. [data]
- **Bosses**: bats through 18, Reaper 20. [data]
- **Bats Bats Bats**: after owning both relics, collect the nine Gold Rings; Sun Atlanteans guard them. Follow the arrows, since the wiki disagrees with itself on NE or SE. [wiki]

### ASTRALSTAIR — Astral Stair

- **Relics**: Chaos Rosalia, Trisection, Astral Stair Map [data]; top, bottom and middle room [wiki] [other: Rogue Ranker, search extract only].
- **Map items**: Phiera Der Tuphello upper middle, Eight The Sparrow lower middle, one Gold Finger on each of five rows. [wiki]
- **Rules**: enemies turn red or blue and take damage only from the matching colour. [wiki]
- **Bosses**: stardust bosses through 16, Cosmic Eggs at 15 and 18, Reaper 20. [data]
- **Rose De Infernas**: open her coffin behind the 46th door; the count carries over between runs. [wiki]

### EX_MAZERELLA — Mazerella

- **Relics**: Chaos Lazulia and Wax Fetish (Recycle PowerUp). [data] Dancers carry items away. Chase one into the far left side room for Lazulia and one into the far right for the Fetish, then kill it. [wiki]
- **Map items**: Axe, Knife, Clock Lancet, Laurel, Arma Dio, Armor, Carréllo, Wings, Attractorb, Candelabrador; positions not found. [wiki]
- **Bosses**: minotaurs through 13, armour 12 and 16, Chimera 15 and 18, Reaper 20. [data]
- **Torino**: wake the 17th Colossus by taking it to 90% health, never below 75%, and follow it past the south edge. Avoid Inverse. [wiki]

### TOWERBRIDGE — Tiny Bridge

- **Relic**: Chaos Altemanna [data], far left past Wings and Vento Sacro [wiki].
- **Map items**: Wings and Vento Sacro left, Attractorb and Lightning Ring right. [wiki]
- **Bosses**: giant Swordians through 18, Reaper 20. [data]
- **Scorej-Oni**: kill it about 20 to the right. [wiki]

## Conflicts

- **C1, Mad Forest Hyper.** Text and wiki say the 25:00 Giant Blue Venus. The achievement condition lists enemy `XLFLOWER`, which the wave table also uses as the boss at 21 and 24; the 25:00 boss is `BOSS_XLFLOWER`. An earlier Venus may count. Route the 25:00 kill, which satisfies every reading.
- **C2, Brave Story.** Achievement text: 21:00. Wiki: 18:00. The stage ends at 20:00, so 21:00 cannot be reached normally. Be ready from 18:00.
- **C3, Carlo Cart.** Achievement text: hit 2,512 enemies with a train. Wiki: deal 25,120 train damage. The data condition is empty, so code decides.
- **C4, Westwoods.** Achievement text: 20 Little Clovers. Data condition and wiki: 23. Use 23.
- **C5, Holy Forbidden limit.** Data and the wiki stage list: 2:00. The wiki stage page: 5:00. Plan for 2:00.
- **C6, Boss Rash.** The wiki page says clear all five normal stages on Hyper. Data and the wiki stage list say unlock Hyper on all five. Use the data.
- **C7, Moon Trinacria.** Wiki: 14:00. Pocket Gamer and Seinanities: around 15:00. Plan for 14:00.
- **C8, Hyper at 30 minutes.** Seinanities says surviving to 30:00 also unlocks Hyper. The data has only the boss kill.
- **C9, Bone Zone scaling.** Data: +15% health and +2.5% speed a minute. Wiki: double that. Use the data.
- **C10, missingN.** The wiki character page asks for Hyper and Hurry; the secret's hint speaks of the "most adverse fate", which could include Curse. No source confirms a Curse need.

## Unconfirmed

- **U1**: whether Randomazzo counts toward Eudaimonia M. The list as read leaves it out; the achievement condition is empty.
- **U2, settled 2026-12-30**: with the Yellow Sign and before The Ender is beaten, map events bring the Maddener at 0:10, Drowner at 5:00, Stalker at 10:00 and Trickster at 15:00 [wiki: Cappella Magna]. Rosaries kill them [G01].
- **U3**: item positions in Whiteout, Space 54 and Mazerella, and exact distances in Gallo Tower and Cappella Magna.
- **U4**: whether the Forbidden Scrolls are strictly required for `forbiddenbox`. The wiki also describes opening the spell menu by clicking a Yellow Sign icon seven times. Not tested on this build.
- **U5**: every secret-character method above rests on the wiki alone.

## Sources

- [data] tables listed in `data.md`, read 2026-12-30.
- [wiki] https://vampire.survivors.wiki, pages for each stage plus Stages, Relics, Secrets, Coffin, Merchant, Inverse Mode, The Ender, The Directer, Yellow Sign, Great Gospel, Darkasso, Haunted Treasury, Brave Story and the secret characters.
- [other: Seinanities] https://en.seinanities.com/2026/06/vampire-survivors-beginners-guide.html (June 2026)
- [other: Pocket Gamer] https://www.pocketgamer.com/vampire-survivors/yellow-sign (February 2023)
- [other: Kotaku] https://kotaku.com/vampire-survivors-10-guide-tips-roguelite-steam-pc-1849723815 (October 2022)
- [other: Rogue Ranker] https://rogueranker.com/vampire-survivors-astral-stair/ (search extract only, page not opened)
- Blocked: see `route-notes.md`.
