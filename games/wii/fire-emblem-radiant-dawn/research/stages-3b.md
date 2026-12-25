# Stage research: Part 3, 3-10 to 3-Endgame

Tags: [D] disc data, [W] Fire Emblem Wiki, [S] Serenes Forest, [L] Let's Play, (inf.) = my inference. Data wins where sources disagree.

**Reading the map.** Coordinates are (x,y): x grows to the east, **y grows to the south** (small y = north). The game shows no coordinates, so each place also has a compass or terrain description. Levels are the Normal ones; ordinary Hard enemies are about 2 levels higher.

**Decoding [D].** Two faults in the script decoder were found while reading these chapters (local calls missing, comparisons mislabelled). Both are fixed and every script was decoded again on 2026-12-24. The second-run test is `GameGetRound() >= 2`; 3-12 needs exactly 40 defeats.

**Deaths across the two armies**
- A unit **you control** at 0 HP is dead for good.
- A unit of your other army met as an **enemy** at 0 HP retreats and is back later. [W] says so for 3-6, 3-7 and 3-13. For 3-Endgame see its point 4.
- Computer-run allies of 3-10 also retreat.

**Gear carries over between armies [W].** Enemy or allied copies of your units use the class, level, skills and bag they had when you last controlled them. Two points matter:
- **Before ending 3-9**: take rare weapons off the Crimean Royal Knights. They spend uses in 3-10, where you can't control them.
- **Before ending 3-11**: take strong weapons and skills off Ike, the Greil Mercenaries, Ranulf, Sigrun, Tanith and Kieran. Sigrun, Tanith and Kieran fight you in 3-12, the rest in 3-13. Put the gear in the convoy (inf.).
- The reverse holds before ending 3-13: the Dawn Brigade are the enemies of 3-Endgame.

---

## 3-10: The Heart of Crimea (C0311)

1. **Win / lose.** Rout on both. Game over if Ike, Ranulf or Elincia dies. No turn limit. 14 slots, with Ike and Ranulf forced. Party: Greil Mercenaries plus the laguz: Titania, Soren, Mist, Rolf, Boyd, Oscar, Shinon, Gatrie, Rhys, Mia, Ilyana, Nephenee, Brom, Heather, Haar, Lethe, Mordecai, Kyza, Lyre, Reyson, Janaff, Ulki. Jill and Zihark only if they defected. Start: west-south-west (x11-14, y22-27). Water map.
2. **Base.**
   - Talk "Giffca" (Ranulf, Skrimir, Giffca): **Satori Sign**.
   - Bargains: 6 Olivi Grass (1,600 each), Daemon Card (5,000). Olivi Grass is the useful one, for the laguz (inf.).
   - Shop: iron and steel, El-tier tomes, Ellight, Bowgun, Mend, Recover, Restore, Concoction. Forge: iron, steel, Javelin, Hand Axe, basic tomes.
3. **Items.** All missable once the map ends.
   - Drop: **Silver Bow** from the boss Sergei.
   - Hidden **Coin** (34,16): east side, just above a cliff, south of the group of axe generals.
   - Hidden **Coin** (32,27): south-east corner, south of the bishops.
   - Steals, only while unequipped: Purge and Ellight, bishop (30,25); Mend or Ellight, bishops (31,24), (31,23), (30,22); Physic and Ellight, bishop (39,12) beside the boss; Vulnerary, axe general (34,13).
   - The digest's drop flags on Geoffrey, Lucia, Astrid, Makalov, Marcia, Calill, Danved and Kieran are not loot. They are allies carrying your own saved bags [W].
4. **Events.** Ike talking to Elincia is flavour. Elincia fights unarmed: the script takes Amiti, returns it at the end, and sends her other items to the convoy. No epilogue or second-run flag.
5. **Bonus EXP.** Clear 6,500 (Hard 3,250). Within 10 turns 3,250, within 15 turns 1,625 (Hard 1,625 / 812). Each surviving green unit 200 (Hard 100), at most 17 units = 3,400 (Hard 1,700). Other units' experience adds a varying amount.
6. **Enemies.** 48, plus 2 Steel Lance paladins from the south border at turns 3 and 4.
   - From the start: halberdiers, swordmasters, warriors and some paladins head for Elincia, who stands in the centre (20,19).
   - Turn 2: 3 axe paladins from the east (35-36,18-20). Turn 3: 3 sword paladins from the south-east.
   - Turn 4: 4 paladins from the far east, one with a **Killing Edge** (39,20).
   - Turn 5: 2 dragonmasters, only at Elincia; the southern armour block, including a **Wyrmslayer** paladin (danger to Haar) and a bow paladin.
   - Turn 6: the centre-east block: snipers and axe generals, one with a Hammer (34,13). The dragonmasters now attack anyone.
   - Turn 7: Sergei and his guard.
   - **Sergei**, Bow Paladin L17, north-east (38,11): HP 43, Str 22, Skl 25, Spd 24, Def 23, Res 16, Silver Bow. Valtome never fights; he leaves when 7 or fewer enemies remain.
7. **Winning safely.**
   - Turn 1: fly Haar to the centre carrying Gatrie, and set Gatrie beside Elincia [L]. An unarmed Gatrie blocks without killing, so the enemy stays in front of him [L].
   - Elincia flies toward the enemy. **Bows are what kill her**: Haar and the hawks kill archers first [L].
   - Main body moves east along the south of her position, taking each wave on armour or Ike, and using the turn list above to be set one turn early (inf.).
   - Turn 5: have two strong units between Elincia and the east for the dragonmasters (inf.).
   - Keep Mist, Rhys and Reyson away from the Purge bishop in the south-east until he is dead or robbed (inf.).
   - Haar stays off the Wyrmslayer paladin and the snipers.
   - Pick up both Coins with Heather before the last kill. Leave Sergei or one harmless enemy for that (inf.).
   - The LP finished in about 7 to 8 turns with Reyson's help, so the 10-turn bonus is realistic.
   - Normal: same waves, lower levels.
8. **Achievement.** 42 In Defense: clear on Normal.
9. **Open.** None.

---

## 3-11: Just Cause (C0312)

1. **Win / lose.** Seize the tile under the boss at the east end (53,10). Game over if Ike, Ranulf, Sigrun or Tanith dies, and Tibarn once he arrives. 12 slots: Ike, Ranulf, Sigrun and Tanith forced, 8 free. No turn limit. Fire map.
   - Joins: Sigrun (Falconknight L19: Silver Lance, Spear, Elixir), Tanith (Falconknight L16: Storm Sword, Silver Lance).
   - The Crimean Royal Knights merge in with their funds and convoy: Marcia, Kieran, Astrid, Makalov, Calill, Danved. Reyson, Geoffrey and Lucia can't be deployed.
   - Leanne (Heron L5, Vulnerary) arrives mid-map under your control.
2. **Base.**
   - Sanaki talk: **Master Crown** (Ike). Sigrun talk: **20,000 G**. "Rivals" (Oscar and Kieran): **Imbue** (Kieran).
   - After the base Ike gets **Ragnell**. It can't be removed from him.
   - Bargains: 3 Olivi Grass, Thoron. Shop adds Silver Sword, Lance, Axe, Bow and Dagger, Iron Longbow, Crossbow, Pure Water.
3. **Items.** All missable once you seize.
   - Drops: **Aqqar**, the boss Goran. **Horseslayer**, dragonmaster (44,9). The Rescue staff on the bishop (31,8) is locked in the data and can't be won.
   - Hidden **Coin** (53,12): south-east corner, two tiles south of the boss.
   - Steals: Shine Barrier x4, halberdiers (29,7) and (38,8), fire sage (26,5), wind sage (34,12), before they place them. Physic, bishop (31,7) and bishop (50,11), who also has Ellight. Mend or Ellight, bishop (31,9). Vulneraries, warrior (23,11), lance paladin (43,7) and three swordmasters. Concoction, Goran.
4. **Events.** No recruit talk, no epilogue or second-run flag. See the gear rule at the top.
5. **Bonus EXP.** Clear 7,000 (Hard 3,500). Within 10 turns 3,500, within 15 turns 1,750 (Hard 1,750 / 875). Partner experience adds more.
6. **Enemies and terrain.** 51, plus 6. The map is one bridge, west to east, 8 rows deep (y5-12, row 1 = north edge). You start at the west end.
   - **Nine pits.** "Column" counts from the west end of the bridge as [W] does (x minus 4); row = y minus 4.

     | Column | Row(s) |
     |---|---|
     | 17 | 1 |
     | 18 | 8 |
     | 21 | 6 |
     | 24 | 6 |
     | 25 | 1 and 2 |
     | 29 | 6 and 7 |
     | 33 | 2 |

   - A walking unit that steps on one stops and is stuck for a turn, and the tile is then impassable. Fliers are immune, and a flier hovering over a pit lets others cross. Enemies never step on them. Restore, then Leanne's Vigor, gets a stuck unit moving again.
   - Onagers at (36,8), (42,6), (42,11), (48,9).
   - Triggers by how far east any of your units has gone: column 18, Tibarn L31 and 2 hawks arrive in the south-west with Leanne, and enemies start placing barriers; column 31, 2 dragonmasters from the north-east next turn; column 36, the far Physic bishop turns to attack; column 38, a halberdier, 2 warriors and a Silver Bow sniper from the east tent next turn.
   - Dangers: Killer Lance general (24,12), Silver Sword paladin (37,9), Hammer dragonmaster (44,8), Horseslayer dragonmaster (44,9), Crossbow sniper (41,7), wind sages (34,10) and (34,12), Wo Dao swordmaster (48,11).
   - **Goran**, Warrior L17, never moves: HP 50, Str 28, Skl 24, Spd 25, Def 22, Res 13. Aqqar is a strong crossbow, deadly to Tibarn, Leanne and the pegasus knights.
7. **Winning safely.**
   - Advance as one block with Ike, Haar and an armoured unit in front. Walk only on tiles an enemy has just left, or have a flier cover the pit (inf.).
   - Don't let anyone cross column 18 until the west third is clear: that brings Leanne in, often within enemy reach. Leave a guard and a free path for her (inf.).
   - **Tibarn's death is a game over and he attacks recklessly.** Pick him up with Haar or Ranulf as soon as he arrives [L].
   - Sigrun, Tanith and Marcia stay behind the front until the wind sages, snipers and crossbow are dead (inf.).
   - Clear each half before crossing columns 31 and 38, so reinforcements arrive alone (inf.).
   - Onagers: only a unit that can take a hit stands in range; keep Leanne and Heather out [L].
   - Kill Goran with Ike's Ragnell from two tiles, or a sage. No flier near him.
   - The LP took about 15 turns. On Hard take the 15-turn bonus only if it comes naturally.
   - Normal: same layout, lower levels.
   - **Before seizing**: Coin found, Horseslayer dropped, then strip the gear as described at the top. Leave Ike with a weak sword equipped [L].
8. **Achievement.** 43: clear on Normal.
9. **Conflict.** None.

---

## 3-12: The Price (C0313)

1. **Win / lose.** 40 enemies defeated on Normal and Hard [D]. Partners' kills count (inf., [L]). Game over if Micaiah, Sothe or Tauroneo dies. No turn limit. 13 slots, those three forced. Tauroneo (Lance General L14) is playable again. Party: Dawn Brigade, with Jill and Zihark unless they defected, plus 23 Daein partners. Heaven map.
2. **Base.**
   - Pelleas: **Master Crown** (Micaiah). Tauroneo, with Sothe: **Boots** (Sothe). Sothe: **10,000 G**. Nolan: **Tomahawk**. Nico: nothing.
   - Bargains: Steel Longbow, **Taksh**, Beast Killer, Elixir, Reaper Card, Daemon Card. Beast Killer suits 3-13 (inf.).
   - Shop: up to Silver, Killer weapons, Kard, Shine.
3. **Items.** Missable at the 40th defeat.
   - Drop: **Steel Poleax**, Crimean axe general (18,19), south of the ledge.
   - Steals: Vulneraries, axe paladin (11,21), swordmaster (17,14), armoured lance (24,18), axe general (24,19). Physic or Ellight, bishops (5,20), (6,20). Mend, bishop (10,22).
   - Sigrun, Tanith and Kieran carry drop flags in the data, but hold your own saved bags and [W] lists no drop from them. Don't plan on one.
4. **Events.** No recruitment and no flag. Beaten, Sigrun, Tanith and Kieran withdraw and are back later.
5. **Bonus EXP.** 7,500 (Hard 3,750), plus partner experience. No turn bonus.
6. **Enemies.** 76, one of whom leaves on turn 1. Start of turn 5: 2 Falconknights from the north-west edge.
   - Daein holds a ledge along the north: Tauroneo at the west end (11,7), Micaiah in the centre (23,6), and an open slope at the east end (x28-35).
   - Falconknights (18,22), (16,18) and (8,14) fly straight for Micaiah and Laura. Swordmasters with a Killing Edge (13,22) and a Steel Blade (17,21) come from turn 3.
   - Boulders on the ledge at (14,8), (18,8), (19,8), (23,10), (24,10), (34,7) roll south when pushed, 10 damage to each unit hit.
   - Leader: Sigrun (7,19), Falconknight L19, with Tanith (7,20) and Kieran (10,21), all waiting in the south-west with the kit you left them.
7. **Winning safely.**
   - Block the eastern slope with three of your best defenders. The LP used Nolan, Aran and Fiona.
   - Hold the west end with Tauroneo, Edward, Sothe and Jill [L].
   - Micaiah and Laura stay on the ledge behind both groups, never within reach of an open cliff edge without a blocker beside them; an archer stands with them for the pegasus knights (inf.).
   - Set partners to Halt at first so they fill the ledge, and release them once the first waves break [L].
   - Push boulders when several enemies stand below (inf.).
   - Don't go down to the south-west: the 40 come to you. Take the Poleax general when he arrives, before the count ends the map.
   - The LP finished in about 10 turns. Experience is poor, so Bonus EXP does the levelling.
   - Normal: also 40; lower levels.
8. **Achievement.** 44: clear on Normal.
9. **Conflict.** [W] puts the north-west Falconknights on turn 4, the data on turn 5.

---

## 3-13: Blood Contract (C0314)

1. **Win / lose.** Hold for 12 turns (the map ends as turn 13 begins) or defeat Ike. Game over if Micaiah, Sothe or Tauroneo dies, or if an enemy enters the marked zone. 13 slots, those three forced. Indoor: mounted units lose 2 movement. Earth map.
2. **The Pelleas choice**, in the scene before the base.
   - **Run 1** offers two answers: "Obey his command" (Micaiah does it) or "Pass the burden to another" (Tauroneo does it). **Both kill Pelleas** and set the same flag. Nothing later differs [D, L].
   - **Run 2** (`GameGetRound() >= 2`) adds a third: **"Refuse his command"**. Pelleas lives. He is not playable here. He is an enemy in 3-Endgame, joins during 4-2 (Dark Sage), and changes later scenes. For full recruitment this answer is required on run 2.
   - The base comes after the choice. Use the save offered at the end of 3-12 and keep it in its own slot, so a wrong answer can be redone (inf.).
3. **Base.**
   - Edward and Leonardo: **Tempest Blade** (Edward). Laura and Aran: **Sleep** staff (Laura).
   - Bargains: **Physic** (buy for Micaiah), Storm Sword, Short Spear, Short Axe, Silver Longbow, Stiletto, Thoron, Tornado, Blizzard, Elixir, Reaper Card, Daemon Card.
   - Micaiah receives **Purge** as the map starts.
4. **Items.** Drop: **Olivi Grass**, cat (24,31), centre-south. Steals: Vulneraries from several tigers and cats. The Greil Mercenaries' drop flags are placement data; [W] lists nothing from them.
5. **Events and Ike.**
   - **Defeating Ike has no lasting effect.** His defeat plays a short talk, then the map completes at once. No flag is set and he is playable again in 3-Endgame [D].
   - Other Greil Mercenaries retreat when beaten [W].
   - Talks are flavour: Sothe or Volug with Nailah or Rafiel. The Micaiah-Soren fight sets a flag here that nothing reads. The one that counts for the epilogue is in **3-7** (see 3-Endgame).
   - Jill and Mist won't fight each other. Ike won't attack Micaiah.
6. **Bonus EXP.** 8,000 (Hard 4,000), plus partner experience. No turn bonus.
7. **Enemies.** 29 at the start, 41 more. The castle is in the north, the laguz come from the south.
   - **Zone that must stay clear**: the strip in front of the castle (x12-34, y12-13) and a bulge in its centre (x20-26, y14-17). A green line marks it. Micaiah can't leave it.
   - Three stairways or ledges lead up: west, centre, east. There is also a **gap on the west side** (9,17-18).
   - Partners work two Killer Ballistae and two Onagers.

   | Turn | Arrivals |
   |---|---|
   | 3 | South-west: 3 tigers, 1 cat |
   | 4 | East: 1 cat, 2 tigers |
   | 5 | South-east: 1 hawk, 2 cats |
   | 6 | South-west: 2 cats, 1 tiger. South-east: 1 tiger, 2 cats |
   | 7 | South-west: 2 tigers, 1 hawk. South-east: 2 cats, 1 tiger, 1 hawk |
   | **8** | **West gap: 1 tiger, 2 cats**, two turns from the zone |
   | 9 | South-east: 1 tiger, 2 cats |
   | 10 | Centre: Ranulf, 2 cats; Ike's guards wake. Nailah and Rafiel appear, harmless |
   | 11 | Titania, Oscar, Boyd, Rolf, Mia, Mist. **Ike and Soren start to advance** |
   | 12 | South-west: Shinon, Gatrie, Rhys |

   - Ike waits in the south centre (23,34), Soren beside him. Hawks fly straight for the zone, so kill them first. Mercenaries who died in your save are replaced by laguz.
8. **Winning safely.**
   - Centre stairs: Fiona and Volug with Zihark; east ledge: Aran and Tauroneo; west ledge: Jill and Edward; Nolan with Beastfoe and a crossbow roams for hawks [L].
   - Micaiah and Laura stay in the back of the zone. Micaiah heals with Physic and uses Purge from there [L].
   - By the end of turn 7 put two blockers at the west gap [L].
   - Turns 10 to 12: pull the lines back to the steps and fill every open tile. Nobody weak stays in reach of Ike, Titania or Mia (inf.).
   - On Hard simply hold; fighting Ike isn't needed.
   - Normal: same schedule, lower levels, and saving during battle is available.
9. **Achievements.**
   - 45 The Future Has Changed: spare Pelleas. **Run 2 only.**
   - 46 Hold the Line: clear on Normal.
   - 47 A Fight Against Friends: **defeat Ike on Normal**. This also ends the map. Method [W, L] with details inferred:
     1. End 3-11 with Ike holding a weak sword and few skills, and don't feed him extra levels.
     2. Hold until about turn 11, when he walks toward you, or clear the centre and go to him.
     3. Laura casts Sleep on him. His Resistance is low.
     4. Hit him with Purge, then every strong unit in the same turn, the hardest hitter first.
     5. If he survives turn 12 the map still clears but the achievement is missed. Reload the base save.
     The clear achievement should come from the same win, but whether 46 also triggers on an Ike-defeat ending isn't documented in our sources. **Open.**
10. **Conflict.** The LP says Soren never moves. The data has him advance from turn 11.

---

## 3-Endgame: From Pain, Awakening (C0315)

1. **Win / lose.** The screen says rout. **It really ends at 80 deaths.** The flashing blue number counts every fallen unit: enemy, partner, third party and your own [D, W, L]. Game over if Ike, Ranulf or Sigrun dies. 15 slots, those three forced. Elincia, Geoffrey, Lucia and Leanne can't be deployed; Reyson can. Water map.
   - At 10, 15, 20 and 25: short scenes. At **30, Micaiah and Sothe leave**. At **80 the chapter ends at once**, so finish talks, steals and Coins before about 70 (the LP went from 47 to 69 in one turn).
2. **Base.**
   - "Protection" (Mist and Boyd): **Spirit Dust** (Mist) and achievement 48. It appears **only if their support is level A**. Build it through Part 3 before this base.
   - "Master and Pupil" (Shinon and Rolf): **Silencer** (Rolf).
   - Bargains: Rolf's Bow, 5 Olivi Grass. Shop as before plus basic and El-tier tomes, Pure Water, Restore.
3. **Items.** All missable at 80.
   - Hidden: **Rescue** staff (23,22), middle of the map, north of the south-western trees and straight south of the black dragon. **Coin** (26,26), a little south-east of it. **Coin** (7,11), far west side in the north. [W] describes its one listed Coin as next to a tree, north of a group of swordmasters, without saying which of the two it is.
   - Steals: **Coin** x2, swordmaster (17,22) with the Storm Sword, and fighter (20,12) with the Hand Axe. **Bolting**, thunder sage (21,15), and **Blizzard**, wind sage (20,5), whichever tome isn't equipped; Bolting needs 20 Strength on the thief [L]. Sleep or Ellight, bishop (16,14). Elixir, Pelleas (run 2). Vulneraries, warrior (9,13) and myrmidon (16,11).
   - No dropped items.
4. **Who can die here.**
   - **Your own units: permanent.** Includes Jill or Zihark from the moment they join you.
   - **The Dawn Brigade as enemies: they retreat.** Micaiah, Sothe, Edward, Leonardo, Nolan, Laura, Aran, Meg, Fiona, Tauroneo, Jill, Zihark and Pelleas each speak a line about falling back [D]. Volug's line is less clear.
   - Proof in play [L]: Nolan, Edward, Aran and Pelleas were beaten in this map, then used in Part 4; Pelleas joined in 4-2 as normal.
   - Partners (Skrimir, Tibarn, Ena) and the royals on Micaiah's side: no permanent loss seen, but no source states it. Don't attack Nailah, Rafiel or Kurthnaga without need. The LP did beat Kurthnaga and the story went on. (inf.)
   - A Dawn Brigade member already dead is replaced by a generic soldier; Volug and Pelleas are simply absent.
5. **Recruits by talking** (the enemy must still be with Daein; keep the talker alive on the way).

   | Who | Talks to | Result |
   |---|---|---|
   | Haar | Jill (31,11), north-east; she flies at you from turn 4 | Joins |
   | Mist | Jill | Joins, only with a transferred Path of Radiance A support |
   | Lethe or Mordecai | Zihark (20,21), centre; he moves from turn 2 | Joins |
   | Brom or Ilyana | Zihark | Joins, only with a transferred Path of Radiance A support |

   Neither is needed: both are in the army for Part 4 anyway. Haar's talk has no cost here and keeps a strong enemy off you. Flavour only: Brom and Meg, Reyson and Micaiah, Tibarn and Rafiel, and Jill's or Zihark's talks with their old friends.
6. **Special fights and flags.**
   - **Soren attacks Pelleas (run 2).** Part of the extra Soren epilogue. All of these: Pelleas spared in 3-13; Micaiah and Soren fought each other in **3-7**; Soren and Pelleas fight here; both alive at the end [D, S]. One exchange is enough, and beating Pelleas is safe (point 4). Pelleas stands at (28,7), in the north-east camp, and never moves. The LP got Soren there with Blizzard's long range on turn 5, after Shoves and Smite.
   - Boyd and Mist at A with Boyd alive changes the closing scene only.
   - Not from this chapter but easy to lose: Lehran needs the Black Knight used in 1-Endgame and an Ike-Black Knight fight in 3-7 that both survive, on run 2 or later.
7. **Bonus EXP.** 10,000 (Hard 5,000). Within 10 turns 5,000, within 15 turns 2,500 (Hard 2,500 / 1,250). Other units' experience adds more. The LP finished in about 6 turns.
8. **Enemies.** 84 at the start on Normal and Hard, 32 more in waves [W, D].
   - You start in the south-west (x6-12, y30-34). Skrimir's beasts are north of you on the west side, Tibarn's hawks in the south centre: partners, 17 in all.
   - Micaiah's camp is in the north, right of centre: Micaiah (25,5), Sothe, Nailah, Rafiel, Volug, Kurthnaga (23,8), Tauroneo (27,8), Pelleas. They hold their places.
   - Waves: turns 3 and 5, 4 lance paladins from the south-east edge and 4 axe paladins from the north-west corner. Turns 4, 6 and 7, 4 axe riders from the north-west corner. Turn 10, 4 paladins from the north centre.
   - Partners gain a cat and a tiger on turns 3 and 5, 3 hawks on turns 4 and 6, and Ena on turn 4.
   - Turn 2: swordmasters and Zihark attack. Turn 4: the dragonmasters and Jill.
   - Dangers: Bolting sage (21,15), Blizzard sage (20,5), Sleep bishop (16,14) who favours Ike [L], Horseslayer halberdier (22,16), Wyrmslayer swordmaster (17,11), Silver Lance generals.
9. **Winning safely.**
   - Turns 1 to 2: stay near the start and form a line facing north-east with Ike, Gatrie, Haar and Oscar. Healers, Reyson and Soren behind (inf.).
   - Keep Restore ready for Ike; the bishop put him to sleep twice in the LP. Sigrun and Ranulf also end the game, so both stay in the second line (inf.).
   - Turns 3 to 5: advance up the middle. A flier takes the Rescue staff and the eastern Coin on the way. The western Coin needs a detour behind Skrimir's group; send it with a second unit by turn 3 (inf.).
   - Jill: end Haar's turn away from the Wyrmslayer and snipers, let her come, talk on turn 5.
   - Run 2: move Soren with the front from turn 1, Blizzard in his bag, and carry him forward. Fight Pelleas by a count of about 60. Then surround Soren with sturdy units, because the camp is around him (inf.).
   - Partners' kills shorten the map. To buy time set them to Halt; to finish, release them (inf.).
   - You don't need to reach the camp otherwise. Pull weak units back and let the count run out.
   - Normal: same counts and waves, lower levels.
10. **Achievements.** 48 Protection: view the Boyd and Mist base talk (support A). 49 The Release: clear on Normal. 78 Judgement: clear on Hard.
11. **Conflicts and open points.**
    - Turn 10 wave: the data has 4 paladins from the north centre. [W] lists a further north-west group on turn 9 instead.
    - [W] lists one hidden Coin, the data has two.
    - Pelleas's level here is 16 in the data, 12 in [W]. The guide can leave it out.
    - Volug's retreat (point 4) rests on the same rule as the others, not on a clear line. To be safe on run 2, don't kill him: he stays in the camp.
