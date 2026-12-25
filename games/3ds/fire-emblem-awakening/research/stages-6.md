# Stage research 6: Paralogues 9 to 17 (X009 to X017), and 18 to 23 for the mod (X018 to X023)

Tags: [D] game data, [W] Fire Emblem Wiki, [G] Gamer Guides, [L] LP Archive playthrough, (inf.) my inference. Tiles are x,y from the north-west corner, y down. "Atk" = Str or Mag plus the forged weapon. To avoid being doubled, have Speed of at least enemy Speed minus 4.

## Shared rules for the child paralogues (9 to 16)

- **Unlock**: Chapter 13 cleared and the fixed parent married (S support with anyone). The data gives all of them the same story point as Chapter 14 (unlock value 15). [D][W][G]
- **Reaching the map** is a second gate, because the world map has to connect [W]:

| Paralogue | Married parent | Child | Reachable |
|---|---|---|---|
| 9 | Sumia | Cynthia | after Ch 18; or Ch 14 with Paralogue 5 open; or Ch 13 with Paralogue 10 open |
| 10 | Cordelia | Severa | after Ch 13 |
| 11 | Cherche | Gerome | after Ch 16; or Ch 14 with Paralogue 5 open; or Ch 13 with 5, 9 and 10 open |
| 12 | the Avatar | Morgan | after Ch 13 |
| 13 | Panne | Yarne | after Ch 13 |
| 14 | Miriel | Laurent | after Ch 13 |
| 15 | Tharja | Noire | after Ch 13 |
| 16 | Nowi | Nah | after Ch 13 |

- Once open they stay open until played. [W] No deadline before the Endgame was found; doing them before the last chapters is still sensible (inf.).
- The child's base stats come from how far both parents have grown, and each parent passes down one skill: the last active one in its list. [W] They are already fixed when the map starts, so **set the parents' stats, classes and skill order before entering**. [L]
- Each map can be won once. A child who dies (Classic), or whose join condition is missed when the map is won, is gone for that file.
- **Automatic join on victory if merely alive** (script at the victory event) [D]: Gerome, Morgan, Nah, Noire, Yarne (if he is still standing) and Tiki. **No such safety net**: Cynthia, Severa, Laurent.
- All nine maps have 13 slots, Chrom included and forced; defeat = Chrom or the Avatar falls. [D][W]
- Lunatic+ adds two skills per enemy from Luna+, Hawkeye, Vantage+, Pass, Counter, Pavise+, Aegis+. [W]
- **Mod, all nine maps** [D]: enemies are about four levels lower, with much lower HP, Speed and Luck and usually one forge step less. Every reinforcement wave that vanilla spawns at the start of the enemy phase now appears at the start of a **player** phase, so you act before it does. Paralogues 9 to 16 keep their goal. Bullions sell for half (M 2,500, L 5,000).

## Paralogue 9: Wings of Justice (X009)

1. **Goal**: rout [D][W]. Lose: Chrom or the Avatar. 13 slots, start on the south edge. Opens as in the table (Sumia married). **Cynthia**, Pegasus Knight L10, starts as an enemy in the west at 3,14 with a Steel Lance. **Chrom or Sumia** must talk to her; both work, and Chrom's lines change if he is her father. [D][W]
   **Lost for good if** she is killed. Because the goal is rout and she counts as an enemy, winning without the talk means she is dead (inf.).
2. **Items**: drops only [D][W]: Elixir (Warrior, south-west group), Second Seal (Great Knight, south-east group), Arms Scroll (Sage, north-west group), Physic (War Cleric, north-east group), Bullion L (boss Ruger). Event tiles: 4,17 (west) and 18,12 (east). **Missable**: Ruger flees to the north-east corner and can leave with the Bullion. [G]
3. **Mercenaries**: ten neutral riders stand along the north. Ruger talks one per turn over to his side; the turned ones wait. All enemies in the north charge when either (a) one of your units enters rows 1 to 10, or (b) all ten have turned. After that Ruger stops recruiting and runs. [D][W] Mercenaries who were never turned are not enemies and don't count for the rout (inf. from their team).
4. **Enemies (31 Ruffians, Cynthia, up to 10 mercenaries)** [D]: Berserkers 69 HP, Spd 27, Def 14, Atk 57; Heroes 59 HP, Spd 28, Def 19; Snipers 57 HP, Spd 25, Def 20, Atk 39 at range 2; Great Knight 67 HP, Def 28; Sage and War Cleric. Turned mercenaries: Paladins, Great Knights, Bow Knights, Dark Knights L8, 66 to 70 HP, one with a **Beast Killer**. Ruger: Trickster L12, 59/27/24/34/35/21/14/19, Levin Sword (Atk 42 magic, range 1 to 2). Nobody moves on turn 1; both southern groups and Cynthia move on turn 3, or as soon as one of them is provoked.
5. **Reinforcements**: none spawn. The turned mercenaries are the second wave.
6. **Plan (inf., built on [D][G][L])**:
   - Turns 1 and 2: stay on the south edge out of reach, pair up, face west with the woods as cover. Keep your fliers behind; five Snipers wait in the two southern groups.
   - Turn 3 on: let both groups come. Keep **strong units out of Cynthia's range**: a counter can kill her. Offer her a sturdy unit with no weapon equipped, then talk with Chrom or Sumia next turn and pull her back or pair her up.
   - After the south is clear, heal. Then choose: enter row 10 early (fewer turned mercenaries, but Ruger runs), or wait below row 11 for more experience.
   - For the Bullion, send a fast flier round the **east** side only after the Snipers there are dead, and reach the north-east corner before him.
   - Lunatic+: kill Heroes and Berserkers from range (Counter), swap damage type against Pavise+ or Aegis+, and expect Hawkeye to beat dodge tanks. Pass makes a closed line leak, so keep healers paired up.
7. **Mod**: same positions, scripts, drops and shop. Boss L8, 50 HP, Spd 29, unforged Levin Sword. Berserkers 50 HP with Spd 20 and Luck 2; mercenaries L4. Cynthia joins with 35 HP. [D]
8. **Conflicts**: [G]'s "Defeat Enemy" is its wording for rout. Ruger leaving the map comes from [G] only; the data shows him heading for 20,1. Open: whether a fled Ruger still allows the rout to complete ([G] implies yes).

## Paralogue 10: Ambivalence (X010)

1. **Goal**: defeat the commander, Nelson [D][W]. 13 slots, start outside the fortress by the south-west entrance. Opens after Ch 13 (Cordelia married). **Severa**, Mercenary L10, is a green unit at the south-east entrance (17,24).
   **Recruit**: Severa herself must talk to **Holland**, the enemy Villager in the north-east room (21,4). She walks to him on her own. Chrom or Cordelia talking to her only plays a scene; it does **not** recruit her. [D][G][L]
   **Lost for good if** she dies, if Holland dies (she turns enemy and charges the whole map), or if Nelson dies before the talk: the victory script has no automatic join. [D]
2. **Items**: chest 10,14 (centre-west): Bullion M; chest 17,2 (north-east room): Levin Sword. Drops: Master Key (Tomahawk Berserker at 12,6), Talisman (Nelson). Locked door 18,6 leads into Holland's room. Event tiles 22,3 and 21,23. No thieves. Chests are lost when Nelson falls. [D][W]
3. **Event chain**: the Severa and Holland talk sets the general charge flag, so **every enemy still waiting attacks**, and eight reinforcements appear. [D]
4. **Enemies (34 plus Holland)** [D]: Berserkers L6, 74 HP, Spd 29, Def 14, Atk 59, some with **Hammer** or **Killer Axe**; Assassins 57 HP, Spd 34, sword and bow; Tricksters 50 HP, Spd 31, Levin Sword Atk 39 magic; Sages 51 HP, Spd 25, Def 11, Atk about 40 to 44. All have Hit Rate +10. Nelson: Sage L13, 55/1/29/24/28/24/16/24, Thoron, Focus, never moves. Holland doesn't act [W]. Small groups wake when you enter reach; nobody rushes on turn 1. They shoot through walls.
5. **Reinforcements (Lunatic)**, all from indoor stairs at the start of the enemy phase, acting at once [D][W]: turn 2: 5,3 and 7,3 beside Nelson, 18,3 and 20,3 in Holland's room; turn 3: the same four; turn 4: the same four. After the talk: 11,3, 14,3, 11,6, 14,6 plus those four again. 20 in all. Standing on a stair should block it; [G] and [L] both cover the four central stairs before the talk.
6. **Plan**:
   - Bring one or two **Rescue** staves with good range. Turn 1: pull Severa across the wall to your group; repeat every time she walks ahead. [G][L]
   - Hold the south-west courtyard gap at 11,18 and 12,18 (two tiles) and let small groups come through turn 4. Hug the wall with 1 to 2 range units and stay clear of Sage lines (inf.).
   - Clear the central block and the east side, then open 18,6 with the Master Key. Kill everything except Holland and Nelson, take both chests.
   - Put four sturdy units on the central stairs, then let Severa talk. Rescue her out the same turn, finish the last wave, kill Nelson with physical attacks or a high-Res unit.
   - Take **all weapons and automatic counters away from Holland**: he has 46 HP and one counter-kill ruins the recruit. He holds a Silver Lance, so keep fragile units off him too.
   - Lunatic+: fight in the gap with ranged attacks; Vantage+ on Assassins is the main surprise.
7. **Mod**: same placements, drops, chests and goal. Waves at the start of **player turns 3, 4 and 5**, and the post-talk wave on the next player phase. Berserkers 55 HP, Spd 22; Nelson L9, 47 HP; Holland 35 HP, so easier to kill by accident. Reinforcements keep the vanilla forges. [D]
8. **Conflicts**: [W] lists turn-by-turn spawns identical to the data. [W]'s "defeat Nelson" and the data agree; [G]'s label is loose.

## Paralogue 11: Twin Wyverns (X011)

1. **Goal**: rout [D][W]. 13 slots on the central south plateau. Cherche married; see the table for access. **Gerome**, Wyvern Rider L10, green at 19,26 on your own plateau. **Chrom or Cherche** talks to him, turn 1 is possible. If nobody does and he lives, he joins at the end. [D] **Lost if** he dies.
2. **Items**: rewards by number of living villagers, cumulative [D]: 1 Wyrmslayer, 2 Arms Scroll, 3 Recover, 4 Bullion M, 5 **Seraph Robe**. Boss drops Bullion M. Event tiles 2,13 and 28,14 (outer middle plateaus). All rewards missable.
3. **Villagers** (43 HP, Def 11, never move) [D]: 18,24 and 12,26 on your plateau; 3,27 on the south-west one, joined to yours by a bridge at rows 25 and 26; 27,26 and 30,24 on the south-east one, with **no bridge** from yours.
4. **Enemies (39)** [D]: 16 Wyvern Lords, 68 HP, Spd 23, Def 28, Res 11, Atk 50 to 57, some with Swordbreaker; Berserkers 78 HP, Spd 31, Atk 65; Swordmasters 59 HP, Spd 38, Atk 48; Snipers 64 HP, Atk 45. Everything carries the bigger forge and Hit Rate +10. Boss Morristan: Berserker L15, 80/45/0/26/33/22/22/11, Tomahawk Atk 63, Gamble. **Turn 1**: 6 Wyvern Lords and 11 foot soldiers from the middle row move; the foot soldiers hunt villagers. Turn 3: ten more Wyvern Lords. Turn 4: the northern foot soldiers. Turn 5: the boss.
5. **Reinforcements**: enemy phase of turn 4 (Lunatic only) and turn 5: six Wyvern Lords each time from the six northern forts (1,3; 2,2; 13,2; 17,3; 27,3; 30,4), acting at once. Too far north to block safely.
6. **Plan (inf., on [D][G][L])**. [W] rates it among the hardest maps on Lunatic: do it late, with Ch 16 or later levels.
   - Rescue the two south-east villagers and the south-west one onto your plateau (needs three uses and Magic for the range), or station a flier pair with high Def in the south-east. One plateau is far easier to hold than three.
   - Foot soldiers can only arrive by the two-wide bridge at 16,16 to 17,21. Plug its south end with your best tank pair, weapon triangle against axes and swords in mind, and keep bows and wind magic behind to kill Wyvern Lords (Res 11).
   - Put villagers in the south-west part of the plateau with units on every open side.
   - Expect the peak on turns 3 to 7. Heal and rally each turn; don't go north until the skies are empty. Then lure the boss to a magic user.
   - Lunatic+: use tomes and bows, since Counter on a 68 HP flier hurts; Aegis+ fliers need a physical answer. Pass lets fliers slip past your ring.
   - If the villagers can't all be held, the Seraph Robe is the only thing lost with the fifth.
7. **Mod**: Wyvern Lords 46 HP, Spd 16, Res 8, so most units double them; Berserkers 57 HP. Boss L11, 70 HP. Waves at the start of **player turns 4 and 6** (vanilla end of turns 4 and 5). Villagers 35 HP. Same rewards. [D]
8. **Conflicts**: [G] mentions one wave on turn 5; the data and [W] add the turn 4 wave on Lunatic. [W] differs slightly on which fort holds which weapon; no effect.

## Paralogue 12: Disowned by Time (X012)

1. **Goal**: defeat the commander, a Risen Chief that never moves [D][W]. 13 slots in the south-west. Avatar married, after Ch 13. **Morgan** L10, green at 11,16 on the central walkway: a girl for a male Avatar, a boy for a female one. Class follows the other parent [G][W]. **Chrom or the Avatar** talks; if not, joins on victory if alive. [D] **Lost if** killed. Morgan does act alone (heals, then attacks), so danger starts at once.
2. **Items** [D][W]: chest 11,22 (south): Bullion M; chest 4,5 (north-west): **Fortify**; chest 14,7 (north-east): Second Seal. Boss drop Goddess Icon. **Naga's Tear** always, on victory. Event tiles 3,19 and 13,16.
   **Thieves** [D]: one starts at 15,21, opens the south chest almost at once and leaves near 16,20; the other starts at 12,10, goes for Fortify and leaves near 1,7, about turn 6 [W]. Killing one returns the item [L]. No thief aims for the Second Seal.
3. If Chrom married the female Avatar, Morgan is Lucina's brother and the talk changes. [D]
4. **Enemies (34)** [D]: mostly L20 unpromoted: Wyvern Riders 48 HP, Spd 15, Res 1; Myrmidons 43 HP, Spd 25; Mages 40 HP, Atk about 30. Promoted: Swordmasters 51 HP, Spd 32, Atk 39; Sages 48 HP; Griffon Riders 57 HP, Spd 26. Boss: Griffon Rider L10, 63/31/0/28/29/22/22/8 with a Tomahawk (Atk 45, range 1 to 2). Turn 1 movers: both thieves, four Wyvern Riders, two Myrmidons, two Mages by 6,16, and the two Sages and the Swordmaster in the south-east, which can reach Morgan. More wake on turns 4 and 5.
5. **Reinforcements (Lunatic)**, start of enemy phase, from stairs [D][W]: turn 2: Mage at 14,20; turn 4: Swordmaster 12,4, Myrmidon 7,3, Mage 11,9; turn 5: two Wyvern Riders and a Griffon Rider at 7,3, 12,4, 11,9; turn 6: the same three plus a Griffon Rider at 14,20. Keep weak units well away from all four stairs until turn 7.
6. **Plan** (first two points from [W][L], the rest inf.):
   - Turn 1: **Rescue Morgan** beside Chrom, talk, then pair Chrom or Morgan up. Kill the Myrmidon and Mages just north.
   - Turn 2: a flier pair crosses the water to the south-east thief; a second strong flier heads for the north-west exit.
   - Hold the narrow walkway at 3 to 5, 17 to 19 through turn 6, then collect the Second Seal and kill the boss with magic (Res 8) or a bow.
   - Lunatic+: the Wyvern Riders die to magic at range; check Swordmasters for Vantage+.
   - A good first child map: unpromoted enemies, and Morgan is a top unit early.
7. **Mod**: enemies L13 to L16 with Steel and El- weapons, thieves with Steel Swords, boss 53 HP. Waves on **player turns 3, 5, 6 and 7**, still with the stronger vanilla weapons. Morgan's bases are far higher (40 HP, 20 Str, Mag and Skl). Same items. [D]
8. **Conflicts**: none on facts. [W]'s advice to feed kills is optional.

## Paralogue 13: Rival Bands (X013)

1. **Goal**: rout the enemy side(s) [D][W]. 13 slots at the south edge in the middle. Panne married, after Ch 13. **Yarne**, Taguel L10, stands at 12,14 with the Stonewall Knights. **Chrom or Panne** talks to him, whether he is enemy or ally. If he is alive but not recruited at victory he joins. [D] **Lost if** he dies, to anyone.
2. **The turn 1 choice** [D][W]:

| Choice | Fight | Pay | Lose |
|---|---|---|---|
| Side with Gyral (Stonewall, west) | Riders: 11 + 22 | 500 G per living ally | Gyral's Bullion M, both southern villages |
| Side with Dalen (Riders, east) | Knights: 11 + 22, Yarne among them | 500 G per living ally | Dalen's Bullion M, both northern villages |
| Neither | both: 22 + 28 | 10,000 G | nothing |

   The order asked is Gyral, Dalen, then neither with a second confirmation; refusing everything starts the questions again.
3. **Items**: villages in the walled western town: 5,6 Beast Killer; 11,6 **Dracoshield**; 5,12 **Energy Drop**; 11,12 Hammer. Bullion M from each boss you fight. Event tiles 8,7 and 21,8. Nobody attacks villages. **Only "neither" gives everything**, so a full item run must take it.
4. **Enemies** [D]: Generals 72 HP, Def 29, Spd 15, Res 12, Atk 53; Swordmasters 56 HP, Spd 34; Sages 51 HP. Riders: Paladins 64 HP, Spd 26, Def 23; Bow Knights 64 HP with bow and sword; Valkyries 50 HP, Spd 31, Def 10, Atk about 40 magic. Gyral: General L13, 78/38/0/28/20/28/35/16. Dalen: Paladin L13, 70/34/1/31/32/30/28/23, unforged Spear. Most move on turn 1, Yarne and four Generals on turn 2, bosses on turn 4.
5. **Reinforcements**: all arrive during the turn 1 choice, before you act: from the town's four houses (Knights) and the east edge (Riders). None later. [D]
6. **Plan (neither; inf. on [D][G][L])**: both armies target you, not each other.
   - Turn 1: retreat to the south edge around 10 to 13, 18 to 20, with woods 11 to 14, 17 to 18 in front. Keep Chrom or Panne within reach of Yarne, who comes south on turn 2; show him an unarmed tank, then talk and tuck him away. Beware beast-effective weapons on Panne and Yarne: none are listed here except the one you are given.
   - Give the west side to magic and a Hammer user (Generals: Res 12, Spd 15) and the east side to a pair with high Res and Def.
   - Rallies stack on the enemy side; kill the Valkyries and Bow Knights early.
   - Leave Gyral for last if you still need the villages: visit all four **before the final kill**.
   - Short run: side with Gyral. Yarne becomes an ally, joins at the end if alive, and you fight 33 riders. Still talk to him early, because allies die.
   - Lunatic+: "neither" is 50 promoted enemies with two extra skills each. If that fails repeatedly, siding with one costs one stat booster, not the child.
7. **Mod**: script identical, choices and rewards unchanged. Generals 51 HP, Spd 10; Valkyries 38 HP; Gyral 64 HP; Dalen 57 HP. [D]
8. **Conflicts**: none. The closed villages were checked in the script: siding with Gyral shuts 5,12 and 11,12; siding with Dalen shuts 5,6 and 11,6.

## Paralogue 14: Shadow in the Sands (X014)

1. **Goal**: defeat the commander, Nombry, who never moves [D][W]. 13 slots on the south edge. Miriel married, after Ch 13. **Laurent**, Mage L10 with Elwind, joins when **Chrom or Miriel visits the south-west village** (5,18), a few tiles from the start. Others can visit without using it up. [D][G]
   **Lost for good if** the village isn't visited by one of those two before Nombry falls (no automatic join), or if it is destroyed. Go on turn 1.
2. **Mirage chain** [D][W], each step opening the next: north-east village 18,5: Strength Tonic → north-west 3,7: **Speedwing** → south-east 16,16: Bullion L → any unit ends on 9,3: **Goddess Staff** (one use). The staff tile: from the last tree north of the oasis, two steps north and one more. Boss drops Master Seal. Event tiles 8,12 and 5,3. **Missable**: five brigands head for the north-east village from turn 1, and one destroyed village ends the chain [L].
3. Visiting the third village also makes the oasis group charge. [D]
4. **Enemies (29)** [D]: Berserkers 69 HP, Spd 27, Atk 57; Barbarians 54 HP, Def 6; Warriors 64 HP, Spd 20, some with bows; Falcon Knights 53 HP, Spd 31, Res 25; Pegasus Knights 42 HP, Spd 25; Mages 40 HP. Boss: Warrior L10, 70/36/0/29/23/27/19/11, axe and bow. Turn 1 movers: all brigands, both flier wings, the southern Mages, Fighters and Warriors. The oasis group waits for reach or the charge. Desert slows armoured, mounted and most foot units; mages and fliers move freely [G].
5. **Reinforcements**: only after visits, in the same turn's enemy phase, acting at once [D]:
   - after north-east: 5 brigands from the west edge by Laurent's village, 6 more (two Warriors) beside Nombry;
   - after north-west: 5 brigands from the north-east edge, 5 fliers from the south edge below the start;
   - after south-east: 5 axe users from the west edge at rows 7 to 9, 5 Falcon Knights from the east edge at rows 5 to 7.
6. **Plan (inf. on [D][L])**:
   - Turn 1: Chrom or Miriel visits 5,18. Send a strong flier pair north-east to kill the brigands that start at 19,15 and 20,16; they are the closest to 18,5.
   - Hold on the southern plain and break the flier wings with bows and wind magic, then kill the rest of the first wave.
   - Between visits, clear the board and gather everyone on the oasis plains, away from the map edges. Visit with a flier and fly back in with Rescue or a pair-up switch.
   - Before the second visit, guard 3,7 and 16,16 as they appear: new brigands go for them.
   - Take the staff tile, then kill Nombry with magic from range 2, or from three tiles out if you have it.
   - Lunatic+: Falcon Knights with Aegis+ resist bows too; use swords or axes.
   - Run 1 can simply collect Laurent and kill Nombry.
7. **Mod, important** [D]: the script event that opens the later villages and sends reinforcements has been **removed**. The north-west and south-east villages are closed at the start and nothing in the script opens them, so **Speedwing, Bullion L and the staff look unobtainable**, and there are no reinforcements. Only the Strength Tonic, Master Seal and Laurent remain. The staff is renamed Valkyrie with 3 uses. The shop no longer sells Nosferatu. Enemies L16 with Steel and El- weapons; boss 55 HP. Checked in both copies of the mod's script file.
8. **Conflicts**: [W] says reinforcements come the turn after a visit; the data puts them at the start of the enemy phase that follows. **Open (mod)**: confirm in play that no second village appears.

## Paralogue 15: A Shot from the Dark (X015)

1. **Goal**: rout [D][W]. 13 slots in the south-east. Tharja married, after Ch 13. **Noire**, Archer L10, green at 20,7 inside a walled building in the north-east. She becomes yours **automatically at the start of turn 2** and receives a Steel Bow; no talk exists. [D][W] **Lost if** she dies.
2. **Items**: Steel Bow (Noire), Master Seal (Bow Knight that starts at 2,23), Bullion M (Falcon Knight that starts at 13,4), Energy Drop (boss). Event tiles 22,8 (next to Noire) and 5,17 (in the western fort). No chests. [D][W]
3. Noire can't be reached by talk, so any unit may escort her.
4. **Enemies (36)** [D]: all promoted, L7, bigger forge, Hit Rate +10. Paladins 67 HP, Spd 27, Def 26, Atk 52; Bow Knights 67 HP, Spd 28, Atk 48 with bow and sword; Falcon Knights 58 HP, Spd 34, Res 30; Griffon Riders 65 HP, Spd 28, Def 23, Atk 51. Boss Ezra: Bow Knight L14, 70/30/0/34/33/23/22/12, Atk 51; listed as active from turn 1.
   **Movement**: turn 1: the south-west riders (8), four fliers in the middle, and three riders in the far north-west who hunt Noire. Turn 3: five riders just south of her building, also hunting her. Turn 4: eight fliers north-west of her. The seven fliers around Ezra stay until you close in on two of them.
5. **Reinforcements**: none.
6. **Plan (inf. on [D][G][L])**:
   - The building has one opening, on the **east** side at 23,7. Bow and spear users can still hit over the walls.
   - Turn 1: send a fast, sturdy flier pair north along the east edge, plus a Rescue user behind. Turn 2: Noire shoots nothing risky; pair her up or Rescue her south. [L] did this successfully.
   - The main group stays by the start and lets the riders cross the river bridges (9 to 11, row 28, and the crossing at 20 to 23, rows 21 to 23). Hold one bridge end with a tank pair; bows behind for the fliers.
   - The five eastern riders come to you once Noire is out. Fight them with your back to the south-east corner.
   - Last, lure the fliers around Ezra in small bites with a bow or wind user, then Ezra with magic (Res 12).
   - Lunatic+: everything is fast enough to double Speed below about 23 to 30; bring fewer, stronger pairs. Keep Noire paired up all map.
7. **Mod**: same map and script. Enemies L3, about 44 HP, Spd 17 to 24; Ezra L10, 55 HP; one forge step less; Noire 39 HP. [D]
8. **Conflicts**: [G] calls it easy; at Lunatic's stats it isn't. [G] and [L] agree the danger to Noire starts around turn 4, while the data shows riders hunting her from turn 1.

## Paralogue 16: Daughter to Dragons (X016)

1. **Goal**: defeat the commander, a Risen Chief Sorcerer that never moves [D][W]. 13 slots in the **north-east** room. Nowi married, after Ch 13. **Nah**, Manakete L10, green at 24,23 in the south-east room; she can't move until recruited. **Chrom or Nowi** talks, or she joins on victory if alive. [D] **Lost if** killed.
2. **Items** [D][W]: chests 2,2 (north-west): Bullion M; 2,23: Recover; 2,24: Second Seal (both south-west). Drops: Door Key from the General at 3,23, the Dark Knight at 11,13 and the General at 7,9; Chest Key from the Waste Sorcerer at 13,8; Spirit Dust from the boss. Event tiles 24,14 and 2,19. Chests are lost when the boss falls. No thieves.
3. **How the walls work** [D] (this is the map):
   - The house is three long halls stacked north to south, with the boss room on top. Halls join by a real door at one end and four breakable walls. Lower to middle hall: walls at x 6, 10, 14, 18 on row 16. Middle to upper hall: walls at x 2, 6, 10, 14 on row 11.
   - Entering the lower hall (rows 17 to 20) switches on the row 16 walls; entering the middle hall (rows 12 to 15) switches on the row 11 walls. At each enemy phase **one** of the four opens and the others repair. The game scores each four-column section as your units minus enemy units plus a number that rotates by turn; the lowest section opens. So **the wall you crowd stays shut, the empty one opens**.
   - Once any wall of a hall has opened, everyone behind it charges.
   - Opening a hall's **door** opens all four of its walls for good. Doors: 2,16, 18,11 and 2,6 (the last also opens 8,6 and 14,6 to the boss room).
   - Entering the middle hall also releases the closed south room (eight enemies) through 11,21 and 15,21.
   - Nah's wall (19,21) opens at the end of turn 3, or as soon as you enter rows 17 to 20. A Revenant, an Entombed and two Dark Knights then go for her.
4. **Enemies (49)** [D]: all have Hit Rate +10. Dark Knights 70 HP, Def 25, Atk about 49 magic at range 2; Generals 75 HP, Def 32, Res 14, Atk about 52; Warriors 73 HP, Atk 59, axe and bow, Counter possible [G]; Sorcerers 66 HP, Atk about 38 with **Mire (range 3 to 10)**, six of them, never moving; Entombed and Revenants. Boss: Sorcerer L14, 71/2/31/22/22/21/26/29, Waste (Atk 49, strikes twice), Anathema.
   Turn 1: the Mire Sorcerers fire at anything in range, including the west part of your start room from 11,2.
5. **Reinforcements**: none spawn; the walls play that role.
6. **Plan (inf. on [D][L])**:
   - Turn 1: leave the start room by the south exit (24 to 25, 5), staying on its east side. Kill the Nosferatu Sorcerer at 24,19 and the Revenant at 25,18 on turns 2 and 3.
   - Have Chrom or Nowi and a tank at 19 to 20, 19 to 20 when Nah's wall opens; or Rescue her out through the wall [L]. Rescue is the safer answer.
   - Hold the two-tile neck at 21 to 22, 18 to 19 while the lower hall empties itself onto you. Then go west, take the south-west room (Door Key and two chests).
   - From there open 2,16 on your terms: tank in the doorway, nobody else in reach. Repeat with 18,11, then 2,6. Always end the turn away from walls you didn't mean to open.
   - Kill Mire Sorcerers up close, where Mire can't answer. They still carry Nosferatu or Ruin for range 1 to 2, so use high Res or kill in one round.
   - **Fast clear** (run 1): a Dark Mage or Sorcerer with Mire can hit the boss over the wall from the west side of the start room, and he can't answer at that range [L]. It is ordinary weapon range, not a bug. Nah then joins on victory, but every chest is lost, and Mire is needed two or more times because of his Res 29.
   - Lunatic+: Counter on Generals and Warriors at a choke is the main killer; use tomes and 1 to 2 range weapons.
7. **Mod**: wall script identical. Generals 53 HP, Spd 11; Dark Knights 47 HP; boss L10, 56 HP, Res 27. **Revenants have 5 HP, Entombed 80 HP with Def 0** and hit weakly: near-free kills. [D]
8. **Conflicts**: [G] and [L] describe the walls loosely; the rule above is read from the script.

## Paralogue 17: The Threat of Silence (X017)

1. **Goal**: rout in the original [D][W]; **defeat the commander in the mod** [D]. 13 slots, already placed around Tiki. Opens after Chapter 18, no marriage needed. **Tiki**, Manakete L20 (66/31/10/27/29/18/25/21), green at 15,2, can't move and has no weapon. If she is **alive at the end she joins** by herself with a Dragonstone+; no talk. [D][G]
   **Lost for good if** she dies. That is not a game over in the data or [W]; restart anyway.
2. **Items**: Hammerne (boss drop), Dragonstone+ (on Tiki). Event tiles 9,7 and 21,7, both outside the ring of woods. [D][W]
3. Later effect: Tiki is one of a male Avatar's marriage options, so recruit her before settling that if she is planned.
4. **Enemies** [D]: all fliers, all aimed at Tiki, moving from turn 1 at four on the south edge, three west, three east. Griffon Riders 61 HP, Spd 27, Atk 46; Falcon Knights 55 HP, Spd 32, Res 27; Wyvern Lords 63 HP, Spd 22, Def 25, Res 9, Atk 47 to 51; Dark Fliers 52 HP, Spd 29, Atk about 39 magic with **Rexcalibur**, Thoron or Bolganone, Galeforce possible [L]. Boss: Griffon Rider L12, 67/30/0/31/30/25/22/11, moves from turn 5.
5. **Reinforcements (Lunatic)**, start of enemy phase, acting at once [D][W]: turn 2: 8, turn 3: 10, turn 4: 12, turn 5: 14 (Lunatic only), from the south edge beside the boss and both side edges at rows 2 to 6. 44 in all; 54 with the opening ten, plus the boss.
6. **Plan**: a closed wall. Fliers go round anyone in the open, and most carry range 2 weapons, so the wall must stand **two tiles from Tiki** [W].
   - The eight tiles at exactly two steps: 13,2, 17,2, 14,1, 16,1, 14,3, 16,3, 15,0, 15,4 (inf., counted on the map). With all eight held, no enemy can stand within range 2 of her.
   - The four tiles next to her (14,2, 16,2, 15,1, 15,3) hold healers, the dancer and a rally user. That is 12 of 13 slots; the thirteenth pairs up. In [L] the enemies ignored units inside the wall.
   - Strongest units on the south, west and east points. No Wyvern Riders or other fliers opposite Rexcalibur or bows.
   - Fight mostly on the enemy phase. On your phase kill only from the ring tiles, or return to them; never leave a gap.
   - Peak: turns 4 to 7. Lunatic+: **Pass** goes through the ring, so the four inner tiles must be occupied; Luna+ and Hawkeye mean healing every wall unit every turn.
   - Alternative from [G]: meet the waves at the edges with Galeforce units. Riskier.
7. **Mod**: waves at the start of **player turns 2, 3, 4 and 5**. Enemies L3, 42 to 45 HP, unforged. Boss L10, 57 HP: once he comes to you after turn 5, killing him ends the map. Nosferatu gone from the shop. Tiki about the same. [D]
8. **Conflicts**: [G] lists "Tiki must survive" as a condition; the script and [W] make it only the recruit condition. The script gives Tiki a special survival flag at the start whose effect I couldn't read; don't rely on it. [G] says the boss waits for the waves to end; data and [W] say turn 5.

## Paralogues 18 to 23 (mod only, X018 to X023)

Written 2026-12-25. In the original they need SpotPass and stay excluded: unlock value 27 (after Chapter 25), chapter **type 2** there [D], download needed [W][G]. The mod sets all six to **type 1**, and its changelog says they were unlocked and later tuned (S019; C-09, not seen in play). Everything below is the **mod's** digest on Lunatic unless tagged. Attack = stat + weapon + forge, before Defence or Resistance. Armouries and merchants: `data/maps.json`; every merchant pool is Hammerne and the eight stat boosters. Plans are (inf.). "Safe on turn 1" was worked out from Move, range and terrain cost, not seen in play.

All six: Chrom forced (30 places in X023, 15 elsewhere), lost if Chrom or Robin dies, no chests, no thieves.

### Paralogue 18: The Dead King's Lament (X018)

1. **Goal** commander, Zanth at 7,11 on a gate, never moves. Rout is not needed. Start 14 to 22, 26 to 29 in the south.
2. **Gangrel**, enemy Trickster 15 at 11,13, 50/25/31/30/37/24/22/34, Levin Sword attack 41 magic. Chrom talks to him three times. The script sets a "no more talks" flag after each talk and clears it with a check that is not tied to a turn. Plan on one talk a turn. After the third he changes sides at once. The sword drops only if he is killed.
3. **Items**: village 24,15 Seraph Robe; Zanth drops Bullion (L). Event tiles 13,22 and 22,16.
4. **Enemies (40)**, all L18. Turn 1: Berserkers 16,20, 19,21, 23,21, 25,23; Wyvern Lords 9 to 10, 23 to 25 and 29 to 30, 24 to 26. Turn 2 or in reach: 2 Berserkers (one with Hammer), 2 Assassins, 2 Sages, 2 Snipers, 3 Wyvern Lords. Group of 10 round the boss, Gangrel included, comes together. Never unless in reach: 4 Wyvern Lords far west, 4 at the north edge.
   Berserker 70 HP, Spd 31, Def 17, Res 8, attack 59. Assassin 54 HP, Spd 35, Res 34. Sniper Def 25, Longbow range 3. Wyvern Lord 58 HP, Spd 23, Def 35, Res 12, attack 44 to 51.
5. **Zanth** Berserker L18, 70/40/0/32/33/22/23/14, Tomahawk attack 54, Wrath.
6. **Reinforcements** none.
7. **Plan**: rows 29 to 31 between x 16 and 23 are safe on turn 1. Receive both waves there, take the village, wake the boss group from the fort 14,16, kill all but Gangrel, three talks with Chrom unarmed, then Zanth with tomes and bow.

### Paralogue 19: Irreconcilable Paths (X019)

1. **Goal** commander (rout in the original). Walhart, 26,6. Start 5 to 14, 21 to 26 in the south-west.
2. **Walhart** joins after the win if the battle talk between him and Chrom has played, so Chrom must have fought him in person. Conqueror 30, 75/40/18/34/33/30/34/24, with Wolf Berg.
3. **Items**: Walhart drops Elixir, Energy Drop, Dracoshield. Event tiles 6,13 and 20,23.
4. **Enemies (29)**: 16 riders from turn 1, 12 on turn 2 or in reach, Walhart on turn 3 or in reach. Paladin 60 HP, Spd 26, Def 31, Res 25, Aegis, attack 42 to 47. Great Knight 65 HP, Def 37, Res 19, Luna, attack 49 to 54. Bow Knight Spd 33. Valkyrie Spd 31, Def 17, attack 47 to 51 magic. Dark Knight Def 33, Res 23.
5. **Walhart** 58 at range 1 to 2. Conquest (no bonus damage), Renewal, Prescience, Vantage, Luna.
6. **Reinforcements**, start of the player's turn: 4 and 6: the same ten, spread over x 12 to 26, y 6 to 22. 5: three at the west edge (rows 8 to 10), three at the south edge (x 25 to 27). In the original turns 3 to 5 in the enemy phase.
7. **Plan**: the whole start area is out of reach on turn 1. Defend the corner with weapons against riders. Walhart needs about four turns to arrive (29 tiles, 8 Move). Chrom fights him first at full HP, then everyone.

### Paralogue 20: A Hard Miracle (X020)

1. **Goal** commander, Ardri at 20,5, never moves. Start 7 to 14, 22 to 25 in the south.
2. **Emmeryn**, green Sage 10 at 26,18, 55/19/38/31/33/33/23/35, Purge and Physic, never moves. Alive at the end: joins, and Fortify. Talks with Chrom, Lissa and Frederick change nothing. Her death does not end the map.
3. **Items**: village 3,25 Rescue; Bullion (M) from the Dark Flier at 13,14; Talisman from Ardri. Event tiles 6,13 and 22,12.
4. **Enemies (42)**, L18. Turn 1: 3 Assassins and 2 Sorcerers on each arm; Mire Sorcerers at 6,16 and 20,13 that never move. Group of 5 Dark Fliers in the middle. Turn 2: 9 Dark Knights. Turn 3: 3 Dark Fliers. Guards that wait: 3 Assassins, 3 Dark Knights, 6 Dark Fliers.
   Assassin 55 HP, Spd 35, Def 18, Res 34, attack 42 to 47. Dark Flier 55 HP, Spd 34, Def 16, Res 35, Galeforce, attack 46 to 50 magic. Sorcerer Def 25, Res 32. Dark Knight Def 32, Res 23.
5. **Ardri** Sorcerer L18, 60/0/35/26/29/24/29/33. Waste twice 49, Mire 45. Hex, Vengeance, Tomebreaker, Anathema.
6. **Reinforcements** none.
7. **Plan**: the Assassins at 23,8 and 21,10 can hit Emmeryn on enemy turn 2. From the start tile 14,23 she is 17 tiles away, so Rescue with 24 Magic works after five steps east (19,23 is safe on turn 1). Rescue on a green unit is the same method as in Chapter 15. A unit from the west can visit the village on turn 1 in safety. [G] warns too that she dies by turn 2.

### Paralogue 21: Ghost of a Blade (X021)

1. **Goal** commander (rout in the original), Risen Chief at 9,5. Start 2 to 7, 24 to 28, a room in the south-west.
2. **Yen'fay**, green Swordmaster 20 at 14,22, 55/31/7/36/40/33/26/29, moves on his own. Say'ri talks: he joins at once.
3. **Items**: Sol Katti and Speedwing, both from the boss. Event tiles 13,17 and 3,4.
4. **Enemies (40)**, L18: 19 from turn 1, side rooms of 4 at 1 to 2, 7 to 9 and 14 to 17, 8 to 9 that come as groups, 12 guards that wait. Swordmaster 55 HP, Spd 36, Def 20, attack 45, Astra. Hero 60 HP, Def 26, Sol, attack 45 to 50. Assassin Spd 35, Pass. Trickster 50 HP, Def 15, Levin Sword 45 magic, most with Physic.
5. **Boss** 55/30/2/34/36/33/27/30, attack 45, Vantage, Astra, Move 7.
6. **Reinforcements** none.
7. **Plan**: Rescue Yen'fay from the start tile 5,25 (12 tiles, 24 Magic), Say'ri talks. Six tiles close the room, checked by flood fill: 3,23, 4,23, 5,23, 6,24, 7,27, 7,28. Then north. [G] says there are no magic enemies; the Tricksters' Levin Swords are magic [D].

### Paralogue 22: The Wellspring of Truth (X022)

1. **Goal** rout. Start 7 to 12, 21 to 24 in the south.
2. **Aversa**, green Dark Flier 20 at 15,24, 55/26/35/30/35/30/26/35, waits until turn 2 and then hunts the red Aversa. Alive at the end: joins, with Spirit Dust and Bullion (L). The script gives both items only in that case; [W] does not name the condition.
3. **Enemies (16)**: 15 Mirages around the pool at rows 5 to 9 that turn into copies of the deployed units on turn 1, with their skills and silver weapons [W]. Red Aversa at 12,5, same stats, attack 56 magic, moves from turn 1 against the green one. Distance 22, so turn 3. She takes 21 a hit.
4. **Reinforcements** none. Event tiles 7,15 and 13,15.
5. **Plan**: half the team strong, half untrained ([W] and [G] both advise weak units). Gaps two tiles wide on row 17 at x 4 to 5, 9 to 10, 14 to 15. Kill the red Aversa first with a bow. Open: C-24.

### Paralogue 23: The Radiant Hero (X023)

1. **Goal** commander (rout in the original), Priam. 30 places, start 13 to 19, 24 to 28 in the south. Priam joins after the win, without a condition.
2. **Items**, all from Priam: Naga's Tear, Bullion (L), Tornado, Fenrir. In the original Secret Book and Goddess Icon. Event tiles 8,26 and 26,20.
3. **Enemies (50)**, L20, all move on turn 1. West 16: 6 Generals, 3 Swordmasters, 2 Heroes, 2 Snipers, 2 Warriors, 1 Sage. East 18: 5 Warriors, 4 Swordmasters, 3 Snipers, 2 Heroes, 4 Sages. Centre: 3 Generals, 2 each of Warriors, Swordmasters, Heroes, Snipers, 4 Sages and Priam. Totals: General, Swordmaster, Warrior, Sage 9 each, Hero 7 with Priam, Sniper 7.
   General 70 HP, Spd 27, Def 40, Res 30, attack 50 to 58. Swordmaster Spd 36, Def 27. Warrior 65 HP, Spd 31, Def 32. Sage Res 31, attack 47 to 51 magic, Catharsis. Sniper Longbow range 3.
4. **Priam** Hero L20, 60/42/35/45/42/41/40/37. Ragnell 62 with Swordfaire at range 1 to 2, +5 Def while held. Tornado and Fenrir are drops only: Hero has no tome rank. Swordbreaker, Lancebreaker, Axebreaker, Aether, Swordfaire.
5. **Reinforcements** none.
6. **Plan**: only Priam's magic reaches past the ruin's south wall (row 20) on turn 1. Seven tiles close the ruin (9,14, 10,13, 11,12, 10,20, 15,20, 16,19, 17,18), but the north-west side is 13 tiles from the start and the Generals are three away, so holding it is not realistic. Instead a block at the southern edge, and a joint attack on Priam as soon as he is in reach, since his fall ends the map. [W] calls it one of the hardest maps before Apotheosis and builds on Pair Up and Rescue. The map can wait until after the Limit Breaker phase.

## Coverage check

| Map | Drops | Chests, villages, gifts | Talk recruits | Reported |
|---|---|---|---|---|
| X009 | Bullion L, Elixir, Second Seal, Arms Scroll, Physic | none | Chrom or Sumia → Cynthia (ten Ruger talks turn mercenaries) | all |
| X010 | Talisman, Master Key | Levin Sword, Bullion M | Severa → Holland (Chrom or Cordelia → Severa is a scene only) | all |
| X011 | Bullion M | Wyrmslayer, Arms Scroll, Recover, Bullion M, Seraph Robe | Chrom or Cherche → Gerome | all |
| X012 | Goddess Icon | Fortify, Second Seal, Bullion M, Naga's Tear | Chrom or Avatar → Morgan | all |
| X013 | Bullion M twice | Beast Killer, Dracoshield, Energy Drop, Hammer; 10,000 G or 500 G per ally | Chrom or Panne → Yarne | all |
| X014 | Master Seal | Strength Tonic, Speedwing, Bullion L, Goddess Staff | none; Laurent by village visit (Chrom or Miriel) | all |
| X015 | Energy Drop, Master Seal, Bullion M | Steel Bow | none; Noire automatic on turn 2 | all |
| X016 | Spirit Dust, Door Key three times, Chest Key | Bullion M, Recover, Second Seal | Chrom or Nowi → Nah | all |
| X017 | Hammerne | Dragonstone+ | none; Tiki automatic at the end | all |
| X018 mod | Bullion (L). Gangrel's Levin Sword only if he dies | Seraph Robe | Chrom three times → Gangrel | all |
| X019 mod | Elixir, Energy Drop, Dracoshield | none | none; Walhart after the win if Chrom fought him | all |
| X020 mod | Talisman, Bullion M | Rescue; Fortify if Emmeryn lives | none; Emmeryn after the win if alive | all |
| X021 mod | Sol Katti, Speedwing | none | Say'ri → Yen'fay | all |
| X022 mod | none | Spirit Dust, Bullion L, both if the green Aversa lives | none; Aversa after the win if alive | all |
| X023 mod | Naga's Tear, Bullion L, Tornado, Fenrir | none | none; Priam after the win | all |
