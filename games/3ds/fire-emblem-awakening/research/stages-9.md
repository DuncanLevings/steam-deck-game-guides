# Stage research 9: paid DLC, the hard maps (E018, E017, E016, E025 to E027, E019)

Tags: [D] decoded data, [W] Fire Emblem Wiki, (inf.) own inference. Tiles are (x right, y down) from the digest map. Stats are HP/Str/Mag/Skl/Spd/Lck/Def/Res. "Atk" = Str or Mag + weapon with forge + a "faire" skill, before weapon triangle, rank and activated skills. PP = your phase, EP = enemy phase. Mod facts are [D]; every tactic here is (inf.) unless tagged, because the wiki has almost no strategy for these maps outside Apotheosis.

## Shared by these maps

- **When**: the gate opens after Chapter 4, but these enemies are level 20 promoted with 80 HP from the start and do not scale down. Treat all seven as end-of-run content: promoted, reclassed units near their stat caps, S-rank pairs, 5 good skills each (inf.). Order by difficulty (inf.): Future Past 1, Roster Rescue, Five-Anna Firefight, Death's Embrace, Future Past 2 and 3, Apotheosis normal, Apotheosis secret.
- **Typical Lunatic enemy** (all but Apotheosis): 80 HP, Spd 35 to 46, Def 30 to 50, Res 18 to 45, weapons forged +8 Mt / +20 Hit. Atk: Berserker 78, Warrior 76, General 66 to 71, Wyvern Lord 69, Sniper 67, Hero 61 to 65, Assassin 59, Swordmaster 57 to 62, Mire Sorcerer 54 at range 3 to 10. Speed 42 stops all of them from doubling you except the Risen Chief of Death's Embrace (Spd 50); 50 or 51 doubles nearly everything.
- **Lunatic+** adds random skills only where a slot is free (inf.). Many bosses already carry five. Counter returns adjacent damage only. Read every enemy before the first move and restart for a better roll.
- **Reinforcements appear at the start of an enemy phase and act at once** unless noted.
- **Bonus characters** are offered after the battle; say yes. Miss the condition and you simply replay the map.
- **Upgraded Brave Axes are forged Silver Axes** (23 Mt, one strike) on Hard and up. The Brave Axe shares its upgrade group and tier with the Silver Axe, and [W] agrees. Brave Swords, Lances and Bows stay as they are.
- **Mod, all seven**: placements and scripts are identical. Enemies follow the mod's lower class caps: usually 55 to 70 HP, Spd 23 to 36, Def 24 to 40. Your own caps are lower too, so the gap is similar (inf.).

## Death's Embrace (E018)

1. **Goal**: rout. Lose: Chrom or the Avatar falls. 12 slots, Chrom forced, start in the north hall. Rescue staves work.
2. **Reward: Est** (Pegasus Knight L5, Galeforce, Aptitude, Underdog, Luck +4, Luna). **Condition**: Algol must be *defeated*, not merely gone. In-game wording: defeat the enemy commander "within 10 turns" [D]. No items, no chests.
3. **Deadline settled**: the script removes Algol on turn 10 at the second (enemy side) turn-start event, so your turn 10 is the last chance. The wiki gives "less than 10 turns", "leaves on turn 10" and "start of turn 11" in three places. **Plan for turn 9 at the latest.** If he leaves, the rout still wins the map, without Est.
4. **Spikes**: at the start of every player phase, from turn 1, everyone on the spiked floor (columns 4 to 22, rows 5 to 18), **friend and enemy**, drops to 1 HP. The 3x3 square in the centre (12 to 14, 11 to 13) then restores everyone on it fully [D][W]. Seven of your twelve start tiles are on spikes; the five in the north alcove (row 4 and up) are not.
5. **Enemies: 38** (37 plus one on turn 1). **Algol**, Berserker 80/50/0/35/44/28/34/30, Atk 78, Vengeance, Vantage, Sol, Swordbreaker, at (12,23) in the south hall. **Risen Chief**, Soldier 80/50/10/50/50/28/50/34, Brave Lance (Atk 73, two strikes), Counter, Luna, beside him at (13,22), waits until provoked. Six enemies walk from turn 1: Longbow Snipers (1,13) and (22,2), Warriors (2,8) and (25,12), Swordmaster (6,2), Mire Sorcerer (8,1). All others wait for you to enter reach.
6. **Reinforcements, 30**: EP2 and EP3: six each from the sigils (west pair, east pair, two centre south). EP4: Longbow Sniper from the north-west stairs, Nosferatu Sorcerer from the north-east stairs, Swordmaster and Mire Sorcerer from the centre sigils. EP5 and EP6: the same four with Nosferatu instead of Mire. EP7: six from the sigils. Then none.
7. **Plan**: about 20 of the starting Risen stand on spikes, so in your phase they have 1 HP and any hit kills. But 1 HP also switches on Vantage and full Vengeance: strike from a range they cannot answer (bows and tomes at 2 on melee units, adjacent on Snipers). Never end a turn on spikes within enemy reach at 1 HP; Mire and Longbows are the killers. End turns outside the zone or in the centre square, which heals. The south hall is reached only by the corridors at the far west (columns 4 to 5) and far east (20 to 21), about 30 tiles from the start, so be moving by turn 2 and at Algol by turn 7. Kill him without a sword (Swordbreaker), in one round, since Vantage and Sol punish a half kill. Then take the Chief from two tiles away with magic (Res 34).
   **Team**: two or three pairs with Spd 49+ and Atk 90+, Res 35+ on the runners.
   **Lunatic+**: Pass lets melee through any plug; Pavise+ on Snipers and Heroes calls for tomes.
8. **Mod**: Algol 70/40/0/32/33/22/27/25; Chief 60/51/10/49/49/24/51/37, now far faster than anything near him; others 55 to 70 HP.

## Five-Anna Firefight (E017)

1. **Goal**: rout. Lose: Chrom or the Avatar. 12 slots, start in the south of the central path. **Rescue staves are disabled.**
2. **Reward: Catria** (Dark Flier L20, 58/31/24/34/44/34/24/18, Galeforce, Dual Strike+, Lancefaire, Tomefaire, Astra). **Condition**: rout with **all five Annas alive**. One dead Anna loses the reward, not the map. No items.
3. **The Annas**: 60/20/20/20/20/25/20/20, unarmed, do not move, at (7,1), (10,1), (14,1), (12,2), (9,3) in the north. All five stand on hazard tiles, which take 10 HP at the start of their phase (the damage figure is from the wiki's text on the same terrain in Sibling Blades). So they are worn down even if nobody touches them: **healing staves are part of the plan**. Any flier that reaches one can kill her in one round.
4. **Enemies: 19**. Path guards: five Generals 80/50/0/41/35/42/50/30 (Atk 66 to 71, Pavise, Aegis) and two Silver Bow Snipers with Galeforce between rows 8 and 13. East: Griffon Rider and two Dark Fliers around (18,8), waiting for reach. South-east four (Falcon Knight, two Dark Fliers, Wyvern Lord) fly at the Annas from **turn 2**. South-west four (two Wyvern Lords, two Griffon Riders) go from **turn 3**. Boss: Wyvern Lord 80/46/25/38/38/20/46/30, Hauteclere (Atk 67), Vantage, Renewal, at (1,8), comes on turn 8.
5. **Reinforcements, 38**, nearly all hunting a named Anna: EP4: three from the west edge (row 13 to 16), three from the south-east edge, three Tricksters from the south. EP5: three Wyvern Lords from the east (rows 6 to 8), three Griffon Riders from the west (rows 9 to 11), two Mire Sorcerers from the south. EP6: the same six fliers and three Tricksters. EP7 and EP8: the six fliers each time.
6. **Plan**: first contact with an Anna is about EP4 (south-east group), EP5 (south-west group), EP6 onward (edge waves). Turn 1: fliers carry your best fighters straight north over the lava; the walkers cut through the Generals with magic. By turn 3 have three strong units around the Annas (one west near (7,2), one east near (15,2), one south near (12,4)) plus a healer with Physic or Fortify. Kill fliers at range before they touch down; bows are effective but Wyvern Lords, Dark Fliers and the Falcon Knight carry Bowbreaker, so use wind magic on them (Griffon Riders have Tomebreaker: use bows or lances). Leave two strong units on the south path for the Tricksters and Mire.
   **Team**: at least three fighters who one-round 80 HP / Def 46 / Res 27, two fliers, two staff users.
   **Lunatic+**: restart if Pass, Hawkeye and Luna+ fall together on the turn 2 group.
7. **Mod**: Annas 45/24/15/19/19/21/24/20, so they last about one hazard tick less. Enemies 50 to 70 HP, Spd 27 to 36. Boss 60/33/25/33/29/16/35/26.

## Roster Rescue (E016)

1. **Goal**: rout. Lose: Chrom or the Avatar. 14 slots in two rooms, seven in the north-west, seven in the north-east. Rescue works.
2. **Reward: Palla** (Falcon Knight L20, 60/38/27/45/40/25/27/22, Galeforce, Counter, Rally Strength, Rally Speed, Sol). **Condition**: rout "without letting any revenants escape" [D]: **all seven**, five at the start and two late. One escape loses only Palla.
3. **Items**: each Revenant drops **Bullion (S)**: 7 x 1,000 = 7,000 G per clean run. Two chests in the south-west room, (2,28) and (3,28): one random item each, never a legendary weapon, Boots, Naga's Tear, Bullion or a DLC item [W]. Needs Chest Keys or Locktouch.
4. **Moving walls**: horizontal walls open and close at the start of player phases on a fixed timetable. You can pass a breach but not stop in it. Open sets by turn (left tile of each two-wide gap): the middle column (x 14, rows 5 to 25) is open most of the time. The way south from your two rooms opens one wall at a time: row 5 on turn 1, row 10 on turn 2, the inner walls (x 8 and 20) at row 7 on turn 3, row 15 on turn 4 (east) and 5 (west), row 20 on turn 5 (east) and 6 (west). Row 25 on both outer sides is open throughout. From turn 7 nearly everything is open.
5. **The Revenants** (move 6 in all, Pass):

| Start | Runs to | Earliest escape (own path calculation, nobody in the way) |
|---|---|---|
| (27,17) | south-east nook (27,30) | EP5 |
| (8,15) | south-east | EP6 |
| (21,10) | south-east | EP7 |
| (14,7) | south-west nook (2,30) | EP6 (recomputed in review) |
| (14,27) | south-west | EP7 |
| two from the far south stairs (14,28), (15,28), at the **start of a player phase** from turn 7 | north nook (14,1) | about EP11 |

   First five: 80/27/0/25/25/30/30/25 to 30, harmless. Last two: 80/50/0/36/45/30/41 to 50/35 to 45, **Counter**, one with Tomebreaker, one with Lancebreaker. The script places them on turn 7 only if the unit count is below a limit (49), otherwise on a later turn: do not think the map is over early.
6. **Other enemies: 43**, ten of which hunt you from turn 1 and most of the rest from turn 7. Boss Swordmaster 80/38/17/44/46/26/33/32, Brave Sword (Atk 60, two strikes), Astra, Luna, at (27,28) beside the south-east exit. Fourteen or more Generals with Spears, eight Snipers who carry Longbows, healers with Fortify. **Reinforcements**: EP3 Swordmaster, Sniper (north-west stairs), two Tricksters (north stairs); EP4 and EP5 the same plus General and Sniper (north-east stairs); EP6 and EP7 two Generals (south-east stairs), two Tricksters (south-west stairs).
7. **Plan**: the exits are single dead-end tiles. A unit standing on one should stop the escape, since even Pass cannot end on an occupied tile; untested, so kill as well. The danger is (27,17): the east team sends its fastest pair down the east column at once. Use Longbows and Mire over the one-tile walls. The west team cannot reach (14,7) before about turn 4 to 6 (wall timetable worked out 2026-12-25), so intercept at the south exits, then heads for the south-west. Keep one strong pair with a bow near the north stairs for the last two.
   **Team**: two independent squads, each with a Galeforce unit and a Rescue user. **Lunatic+**: Counter on a fleeing Revenant is harmless at range 2.
8. **Mod**: Revenants have only 5 HP (computed from the new class table), so any hit works. Bullion (S) sells for 500 instead of 1,000. Boss 55/30/17/34/36/24/27/31.

## The Future Past 1 (E025)

1. **Goal**: rout. Lose: Chrom or the Avatar. 14 slots, start in the south-east. **Rescue disabled.** No bonus character. Saving all four girls only gives the good ending scenes; there is no material reward.
2. **Items**: two chests in the north-west room, (2,2) and (3,2), one random item each, same limits as Roster Rescue.
3. **The girls**: each is locked, unarmed, in a cell with two weak Risen that attack from turn 1: **Nah** (south-east cell, door (12,15)), **Noire** (south-west, door (7,15)), **Kjelle** (north-east, door (13,5)), **Cynthia** (north-west, door (8,5)). They copy your own daughters' inheritance: parents' stats and passed skills, fixed when preparations open [W]. Marry Sumia, Sully, Tharja and Nowi first. Bring Door Keys or Locktouch; all doors open by themselves at the start of turn 8 [D][W].
4. **Conversations** (a unit ends its move next to the girl, on one of the two tiles her attackers start on, so kill those first): mother, father and your own daughter. Written: Cynthia: Sumia, self, 5 fathers (Chrom, Frederick, Gaius, Henry, male Avatar). Kjelle: Sully, self, 14 fathers (every husband, Chrom included). Noire: Tharja, self, 13 (all but Chrom). Nah: Nowi, self, 13 (all but Chrom). One file shows up to 12.
5. **Enemies: 41**. Boss "???", Sorcerer 80/12/44/37/39/21/37/44, Goetia (Atk 63, range 1 to 2), Counter, Tomebreaker, Anathema, at (1,1). **If the Avatar ends a move next to him and your own Morgan is on the file, he talks and leaves**, which counts towards the rout [D; the wiki mentions only the talk]. He, three Generals and two War Monks move on turn 8; the rest only strike what enters reach. Cell guards L15, 38 to 42 HP, Spd 11 to 19, all with Tomebreaker, Knights and Barbarians with Vengeance.
6. **Reinforcements, 24**, each aimed at one girl: EP2 and EP3 two Sages (south stairs, Noire); EP3 and EP6 Sorcerer with Mire and Trickster with Door Key (south-west, Noire); EP3, EP4, EP6 two Sages (north-east, Kjelle); EP5 Trickster with key and Mire Sorcerer (north, Cynthia); EP7 and EP8 two Silver Bow Warriors (west, Cynthia), Swordmaster and Trickster with key (east, Nah).
7. **Plan**: the cell walls are one tile thick. From the southern hall a bow at range 2 hits (8,14) and (13,14); from the northern hall (8,6) and (12,6); a Longbow at range 3 reaches the others. Kill in one hit, or Vengeance goes into the girl [W warns about this]. Turn 1: free Nah and Noire. Send a fast second team up the east side for Kjelle, then Cynthia. Leave a guard on the south stairs until EP6 and block the doors. Clear the north-west by turn 7.
   **Team**: the mildest of the seven, still full caps for the outer 34. **Lunatic+**: Hawkeye and Luna+ Sages kill a girl in one round: catch them on the stairs.
8. **Mod**: girls slightly stronger; Revenants in Nah's cell have 5 HP; boss 60/10/35/26/29/16/29/33.

## The Future Past 2 (E026)

1. **Goal**: rout. Lose: Chrom or the Avatar. 12 slots, start in the south-west corner. **Rescue disabled.** No reward beyond the ending. No items.
2. **The boys**: **Brady** and **Yarne** (16,9) and (17,9) in the middle strip walk by themselves over the south-east bridge and back west to (1,20), inside your start area, then leave safely. **Inigo** (16,4) and **Owain** (17,4) hold a spot in the north and never move. Inheritance as in part 1 (mothers Olivia, Lissa, Maribelle, Panne).
3. **Conversations** (end a move next to them): Inigo: Olivia, self, 14 fathers with Chrom. Owain: Lissa, self, 13. Brady: Maribelle, self, 14 with Chrom. Yarne: Panne, self, 13. Talk to Brady and Yarne before they leave.
4. **Enemies: 37**. Boss "???", Wyvern Lord 80/46/25/38/38/20/46/30, Hauteclere (Atk 67), Vantage, Pavise, Bowbreaker, at (1,1), comes on turn 8. The Avatar's talk removes her under the same rule. From turn 1 three Great Knights (Luna, Atk 69) and three Snipers from the west of the middle strip and one Trickster chase Yarne and Brady; from turn 2 and 3 nine more horsemen follow. Inigo and Owain face only weak L20 Cavaliers and Archers (Str 9 to 10), which their Concoctions and good skills can handle for a while.
5. **Reinforcements, 44 on Lunatic**, from the north-west edges: EP3 and EP5: two Cavaliers, two Dark Fliers, two Griffon Riders. EP4 and EP6: two Falcon Knights, two Wyvern Lords. EP7: all eight fliers. **EP8: eight fliers that now hunt you, plus four Generals and four Snipers from the west edge of the middle strip.**
6. **Plan**: Fliers from (5,18) to the middle strip on turn 1 and place two tanks west of Brady and Yarne, near column 12 to 14, to meet the Great Knights and Snipers. A second group waits at the southern bridge (9 to 11, 18) and clears the south-east. Once the pair is out (about turn 5 or 6), swing two fliers to Inigo and Owain. By turn 7 pull everyone together and take the EP8 wave on one side of a bridge.
   **Team**: four fliers or flier pairs is the comfortable number. **Lunatic+**: Bowbreaker is common on the fliers here; use magic, except on Griffon Riders and Dark Knights (Tomebreaker).
7. **Mod**: boss 60/33/25/33/29/16/35/26; Great Knights 65/35/0/29/27/19/37/28.

## The Future Past 3 (E027)

1. **Goal**: defeat **Grima** (the map ends at once) on Hard and up; Normal's wiki entry says the same. Lose: Chrom, the Avatar **or the green Lucina** falls. 14 slots, start in the centre south. No item reward. **Best ending**: Laurent, Severa and Gerome alive too [D]. Rescue is not disabled here.
2. **The children start with 1 HP** and carry a Concoction each. They walk to the southern stairs and stand on them: Gerome (2,19), Severa (3,19), Lucina (17,19), Laurent (18,19). Those are the exact tiles where the worst reinforcements appear, so they are plugs: a dead child opens a stair.
3. **Conversations**: Gerome: Cherche, self, 13 fathers. Severa: Cordelia, self, 13. Laurent: Miriel, self, 13. Lucina: Chrom, self, and one mother of Olivia, Sumia, Sully, Maribelle or the female Avatar.
4. **Enemies: 49**. Grima 99/50/40/50/45/45/50/50, Expiration (20 Mt, **range 1 to 5**), Dragonskin (Counter and Lethality do nothing, damage at least halved), Hawkeye, Pavise, Aegis, Rightful God, at (10,1), stays until you enter reach. On Lunatic+ Pavise and Aegis become the always-on versions [W]. Eight fliers go straight for the children on turn 1. Two Mire Sorcerers sit in the north corners.
5. **Reinforcements without end**: EP2 four fliers (north sigils); EP3 eight on foot (west and east sigils); EP4 four Dark Fliers plus the stairs (Assassin with Brave Sword and Berserker south-west, General with Brave Lance and Goetia Sorcerer south-east); EP6 twelve. **From EP8 the stairs every turn, and every second turn (8, 10, 12...) twelve more**, with Brave weapons.
6. **Plan**: win by turn 6 or 7. Turn 1: heal the four (Fortify), kill what can reach them, and put one strong pair beside each stair group. A strike team of three pairs goes straight north; it is about 14 tiles. Kill Grima in a single turn from outside his neighbours' reach. With Dragonskin plus Pavise or Aegis at 80% (50 Skill + 30), Atk 90 does about 10 to 20 a hit: count on eight or more hits with Galeforce, a Dancer and Dual Strikes.
7. **Mod**: Grima 99/45/38/33/38/38/38/38, clearly softer. Children a little stronger.
8. **Conflict**: the wiki's DLC overview says rout; the chapter page and the win rule in the script say defeat the commander. Data wins.

## Apotheosis (E019)

1. **Goal**: five battles in a row on one map, no saving in between. Lose: Chrom or the Avatar. **20 slots**, Chrom forced, start in the south field. After each battle Anna offers to stop: **stopping, or running out of time, ends the map without a reward** [D]. When a wave falls, use the rest of that turn to heal and reposition: the next one appears at the start of your next turn, and you move first.
2. **Rewards** [D][W]: **normal route: Katarina** (Grandmaster L20, 56/12/37/36/35/34/24/25, Shadowgift, Rally Strength, Magic, Speed, Spectrum). **Secret route: Supreme Emblem**, a trophy with no listed effect. The secret route does not give Katarina, so 100% needs **two clears**.
3. **Opening the secret route**: beat wave 1 by the end of **turn 2**. Anna reacts differently, asks whether you want to stop (**No**), then asks whether to try the secret battles (**Yes**). The check reads the turn number when the last enemy is gone; a last kill during the *enemy* phase of turn 2 would be read on turn 3, so finish in your own phase. It replaces waves 2 to 5.
4. **Every enemy** has Dragonskin (your Counter and Lethality do nothing, all damage at least halved) and most have **Pavise+** (sword, lance, axe, beaststone halved again) or **Aegis+** (bow, tome, dragonstone halved again). Hit Pavise+ with bows and tomes, Aegis+ with steel. Weapons +8 Mt / +20 Hit. The only change between difficulties is one Warrior's bow [W], since nearly all skill slots are full.

**Wave 1 (7)**: General 80/75/55/66/50/60/65/50 (Atk 96) and four Generals 80/60/40/51/40/45/50/35 (Spear, Atk 76), Vengeance, Pavise+, Rally Defense, in the castle yard (14 to 17, 16 to 18), charge at once. Two War Clerics with Fortify and no weapon at (4,27) and (27,27), level with your start on either flank. Tomes and bows. For turn 2: one Galeforce pair to each cleric, the rest let the Generals come and finish them all on turn 2.

**Normal route** (77 enemies with wave 1)

| Wave | Enemies and place | Notes |
|---|---|---|
| 2, monks | War Monk 80/65/65/63/56/60/53/58 and four 80/50/50/48/46/45/38/43 (Bolt Axe, Atk 72 magic) west edge; five Wyvern Lords 80/56/40/48/43/45/46/30 (Atk 79) east edge | wait until you enter reach |
| 2, pegasus | Falcon Knight 80/63/60/70/59/60/48/55 and four 80/48/45/55/49/45/33/40, Hawkeye, west; five Berserkers 80/60/40/45/49/45/34/30 (Atk 88) east | wait; frailer but faster and harder hitting |
| 3 | Snipers north-west: 80/66/55/73/55/60/55/46 (Atk 88) and four 80/51/40/58/45/45/40/31, all Longbows, Hawkeye; five Generals north; five Bow Knights 80/50/40/53/46/45/35/30 north-east | wait. Clear one group at a time |
| 4, fliers | Dark Flier 80/61/67/66/57/60/47/56 and four; five Griffon Riders; five Falcon Knights; five Wyvern Lords | **all charge at once from all four corners** |
| 4, cavalry | Paladin 80/67/55/65/55/60/57/57 and four; five Dark Knights 80/48/51/50/45/45/42/38; five Valkyries 80/40/52/48/48/45/30/45; five Great Knights 80/58/30/44/42/45/48/30 | same, but slower and bound to the ground |
| 5 | 25: Hero 80/72/60/76/57/60/55/51 (Atk 95), six lesser Heroes with Armorslayer, Wyrmslayer, Hammer and "Superior" weapons, five Longbow Snipers, three Generals, three Falcon Knights, three Paladins, a Dark Flier, a War Monk, two War Clerics | they land **on the southern start field** (rows 26 to 30). Be in the castle before you finish wave 4. They wait for reach |

   Suggested choices: monks (no Hawkeye, lower damage), then cavalry. No turn limit.

**Secret route** (90 with wave 1)

| Wave | Enemies and place | Notes |
|---|---|---|
| S1 (18) | Warrior 80/78/60/72/55/60/55/50 (Atk 101) and five Warriors 80/68/50/62/50/55/50/45, all **Counter** and Pavise+; six Berserkers 80/70/50/55/54/55/44/40 (Atk 98); six Griffon Riders 80/60/50/63/51/55/50/40, four with Bolt Axes. North-west, north, north-east, both on the east side | wait. Tomes and bows from range 2 |
| S2 (15) | Sniper 80/76/55/83/**70**/60/70/46, Brave Bow (Atk 94 twice), Luna+, Vantage+, **both** Pavise+ and Aegis+; four Snipers 80/66/55/73/55/60/55/46, Counter, Luna+, Vantage+; five Great Knights with Wrath and Gamble; five Tricksters with staves. All in the south-west | all bows are range 2 only: attack the boss from an adjacent tile; the four with Counter from range 3 (Longbow), or adjacent only for a small enough hit |
| S3 (13) | Sorcerer 80/55/74/68/60/99/56/64, two more 80/50/69/58/55/70/51/54, Nosferatu, Vantage, **Miracle**, in the castle yard; five Paladins with Rightful God north, leader with Ragnell and Aether; five Falcon Knights with Ignis or Aether on the east side | be out of the yard when S2 ends. Kill Sorcerers from range 3 or in one turn: they heal and survive on Miracle |
| S4 (23), **10 turns** | Three Berserkers with **99 HP**, Counter, Luna+, Hawkeye, Aegis+: leader /80/50/65/64/65/59/55 with Helswath (range 1 to 2, Atk 98, +5 Def) fixed on the throne (15,6). Ten Soldiers, Snipers and Tricksters with Pass in front of the yard; five Dark Fliers with **Galeforce** and Mire north-west; five Sages with Luna+ north-east (Celica's Gale strikes twice; the leader has Forseti, Spd 62) | your army is moved to preset tiles first. The Dark Fliers and Sages wait for reach, so pull one group at a time |
| S5 (14), **7 turns** | **Anna** 99/60/50/70/**70**/65/55/55, Spear and Brave Lance, Vantage+, Counter, Aether, Rightful God, on the throne; two Helswath Berserkers as above; three Sorcerers west and three east as in S3; the five Snipers of S2 in the south | moved to preset tiles again. All must die in time, not only Anna |

   The timer counts the turn on which the wave appears. When it runs out Anna calls a draw.

5. **Team** [W, checked against the data]: Speed **75** doubles everything; 69 all but Anna and the S2 Sniper; **66** also avoids being doubled by anything; 60 doubles most ordinary enemies. Limit Breaker on every fighter; Galeforce on the front line; hard-hitting partners behind (Aggressor, a "faire" skill); Olivia to dance; two Falcon Knights with all the Rally skills; a Sniper with 75 Speed and a Longbow for Counter and Vantage+ targets (Anna's Spear stops at range 2). Second-generation units fill the rest: Lucina, Cynthia, Severa, Morgan, Brady, Noire, Inigo, Owain in front, Yarne, Gerome, Laurent and Nah as partners.
6. **Zero loss on Lunatic+** (inf.): enemies double anyone under 66 Speed at worst and hit for 70 to 100, so no unit survives focus fire. Win on your own phases: kill whole groups, then end every turn outside the reach of the rest. Only waves 1 and 4 (normal) chase you; the others stand still until provoked, which gives time to heal and rally. Keep dancers and Rally units out of Mire (range 3 to 10) and Longbow range. If a wave goes badly, stop at Anna's question rather than lose someone. Do the normal route first, then the secret one. Bring spare Longbows, Fortify, Physic, Rescue and forged tomes.
7. **Mod** [D]: HP 50 to 70 (S4 Berserkers about 89, Anna about 84), Spd mostly 32 to 49. The top is less reduced: Anna 64/45/69/**69**/56/59/55, S2 Sniper 66/50/70/63/45/61/43, S5 Berserkers Spd 53. So the 75 Speed goal is much harder against the lower caps, and Anna will double almost anyone. **Superior Jolt becomes Purge** (range 1 to 5, drains HP) on the Dark Flier leader, the wave 4 and 5 casters; **Celica's Gale becomes Tornado** (range 3 to 10, effective on fliers): stay out of the S4 Sages' much larger reach. Your Longbow has 12 Mt instead of 9.
8. **Conflicts and open points**: the digest shows 80 HP for the S4 and S5 Berserkers and 60 for Anna; the raw entries hold a cap bonus of +19 and +39, which gives the wiki's 99. The wave 5 Hero has Pavise+ in the data, Aegis+ in one wiki table: data wins. Open: the preset tiles used before S4 and S5 (computed at run time), and whether the Supreme Emblem or a bonus character can be earned again.

## Coverage check

| Map | Drops, items, chests, joins in the digest | Reported |
|---|---|---|
| E018 | no drops, no ItemGain; Est [W] | yes |
| E017 | no drops, no ItemGain; Catria [W] | yes |
| E016 | 7 x Bullion (S); chests (2,28), (3,28); Palla [W] | yes |
| E025 | chests (2,2), (3,2); 4 doors; talks for 4 girls and the boss | yes |
| E026 | none; talks for 4 boys and the boss | yes |
| E027 | none; talks for 4 children | yes |
| E019 | ItemGain Supreme Emblem (secret); CompleteJoin Katarina (normal) | yes |
