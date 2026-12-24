# Stages B: Ch 15 to Ch 22

Sources: decoded US data (digest, rom/scripts) and the Fire Emblem Wiki text. Coordinates are x,y from the data. "Not stated" means neither source says it.

General for all eight chapters:
- No arena appears in either source.
- No clear bonus on Difficult (the wiki gives it to Easy and Normal only).
- Forced deployment: Ike in every map read. Others not stated unless noted.
- "Area" reinforcement triggers are confirmed in the scripts: entering the area sets a flag, and the group appears at the start of a later player phase.

## Ch.15 The Feral Frontier (C16)

**Objective:** Defeat Muarim. Lose if Ike dies. No turn limit. Deploy 1-14 (wiki shows +1, unit not stated).

**Join**
- Stefan (Swordmaster, Vague Katti): end a unit's action on the hidden tile, data (27,3) (26,2 on the wiki, which counts from 0: same tile). The wiki says Lethe or Mordecai must be the first unit there. The script has a second branch where the visitor gets the Vague Katti and Stefan leaves without joining. The unit test itself is not readable. Deadline: before Muarim falls.
- Muarim and Tormod join automatically at the end.

**Items**
- 10,000G before preparations (the script grants it at the end of Ch.14).
- Desert items. The wiki says ending an action in the area gives a random chance and a thief always finds it. The script agrees: Thief and Assassin always find it. All are lost when the map ends.

| Area (x1,y1 - x2,y2) | Item |
|---|---|
| 12,2 - 14,4 | Boots |
| 2,8 - 2,11 | Coin |
| 3,19 - 6,19 | Guard (skill) |
| 29,4 - 29,5 | White Gem |
| 27,15 - 29,17 | Statue Frag |
| 17,9 - 19,11 | Physic |
| 4,11 - 6,13 | Silver Blade |
| 8,8 - 11,10 | Shine |
| 13,14 - 15,16 | Coin |

- Steal: Vulneraries from beast enemies (Laguz Stones are Maniac only).
- Muarim carries a Demi Band (and a Vulnerary per wiki).

**Bonus EXP:** 7 turns or fewer 300 (-30 per extra turn); 40 per enemy left alive; 300 more if every enemy but Muarim survives.

**Enemies:** 19 rebels (beast and bird) plus Muarim. No reinforcements.

**Strategy**
- Sand cripples cavalry and armour. Fliers and mages move freely.
- Bring Lethe or Mordecai for Stefan (upper right) and a thief for the items.
- Muarim (Lv9, HP45, Str 20, Skl 15, Spd 17, Def 14, Res 7, Lck 11; after the wiki's listed penalties) does not move and does not counter at range. Burn him with fire magic, or use laguz-effective weapons.
- A full clear is reasonable if you want items and Stefan; the turn bonus is hard to get at the same time.

**Shop:** Iron Sword, Steel Sword, Iron Lance, Steel Lance, Javelin, Iron Axe, Iron Bow, Dagger, Fire, Elfire, Wind, Elwind, Heal, Mend, Vulnerary.

## Ch.16 The Atonement (C17)

**Objective:** Seize (Kimaarsi's tile, 14,6). Lose if Ike dies. No turn limit. Deploy 1-11 (wiki shows one other-faction unit: Devdan).

**Join:** Devdan (at 4,12). Talk with Mist, Rolf, Soren, Tormod or Sothe before seizing. He does not attack those five on enemy phase. Do not kill him.

**Base conversation before the map:** "Stefan" (Stefan alive) offers Occult. It is a yes/no prompt and the flag is set either way, so accept.

**Chests**

| Tile | Item |
|---|---|
| 22,8 | Ashera Icon |
| 23,8 | Silver Lance |
| 13,19 | Dracoshield |
| 14,18 | Full Guard |
| 5,7 | Bolting |
| 6,7 | Physic |

Doors at (12,17), (24,10), (3,9). Unopened chests are lost on seize or to the thief.

**Drops:** Spear (Kimaarsi), Chest Key (Halberdier at 23,7), Gamble (mage at 22,16).
**Steal:** Mend from priests, Steel Axe from a fighter.
**After the chapter:** script adds 25,000G.

**Bonus EXP:** 8 turns or fewer 400 (-30).

**Enemies:** 31 plus Devdan.

**Reinforcements**
- Thief (Lv9) at (2,17): turn 6 per S005. The event covers turns 6 to 9 and skips turn 6 or turn 9 depending on difficulty; be ready from turn 6.
- Turns 7 and 8: 2 soldiers each time (wiki: from the south).
- Turn 9: soldier and archer (wiki: from the west).

**Strategy**
- Easy map, good for feeding weak units such as Astrid or Tormod.
- The throne-room mages and Kimaarsi stay put.
- Pull the Killer Lance halberdier out of the top-right room with a sturdy unit.
- Intercept the thief early. While a route to closed central chests exists, he heads there, where you can catch him.
- Kimaarsi (General Lv6, HP38, Str 15, Skl 12, Spd 11, Def 16, Res 10): armour-effective weapons or magic (inference from his stats).

**Shop:** Iron Sword, Iron Blade, Iron Lance, Iron Axe, Steel Axe, Iron Bow, Steel Bow, Elthunder, Light, Heal, Mend, Vulnerary, Pure Water.

## Ch.17 Day Breaks (C18), four stages

**Whole chapter**
- Lose if Ike dies.
- Bonus EXP: 30 turns or fewer, summed over all four stages, 700 (-40), paid after stage 4.
- Shop only before stage 1: Iron Sword, Steel Sword, Iron Lance, Steel Lance, Javelin, Iron Axe, Hand Axe, Iron Bow, Knife, Fire, Wind, Thunder, Light, Heal, Mend, Restore, Vulnerary, Antitoxin, Pure Water. Stock up for all four.
- Ike promotes to Lord at the end.
- Extra units can arrive mid-chapter from those not deployed (2 on turn 3 of stages 2 and 4 per wiki; the data also has a version for stage 3). Selection rule not stated.
- The wiki has no strategy text for any stage, so strategy lines here are inference from the data.
- Chests, recruits, villages: none.

### Stage 1
**Objective:** Rout. Deploy 1-10. Enemies 14 + 11.
**Drops:** Antitoxin (Venin Axe fighter, 2,38), Killer Lance (halberdier, 9,29), Hand Axe (turn-6 fighter, 13,31).
**Steal:** Vulneraries (halberdier, mage, myrmidon).
**Reinforcements:** turn 3: 3 myrmidons (south). Turn 4: 5 units (west, north, south-west). Turn 6: 3 units (north).
**Strategy:** Venin Axe poisons. Hold a tight formation; waves come from several sides.

### Stage 2
**Objective:** Arrive, data tile (27,9); wiki: ruins in the north-east. Deploy 1-10 (+2). Enemies 20 + 4.
**Drop:** Poleax (axe knight, 22,5). **Steal:** Mend x2, Physic (priests).
**Reinforcements (area):**
- Lance Knight + Sword Knight: areas (19,0-27,11), (9,0-18,4), (6,5-13,10). Wiki says turn 5.
- 2 soldiers: areas (14,0-27,14), (15,15-27,15). Wiki says turn 6.
**Strategy:** Mounted enemies and wyverns, so keep bows and horse-effective weapons ready. You only need to reach the tile.

### Stage 3
**Objective:** Survive 10 turns. Deploy 1-12 (+2). Enemies 25 + 21 (wiki).
**Drops:** Elfire (Sage, 44,25), Mend (priest, 49,24). **Steal:** Mend.
**Turn reinforcements (data):** T2: mage + soldier. T3: 2 myrmidons + soldier. T5: 3 lance knights. T7: archer + 2 soldiers. T8 and T9: 2 soldiers each.
**Area reinforcements:**
- Mage + soldier group again: (30,9-35,13), (36,9-39,11).
- 1 myrmidon: (39,6-46,11).
- 2 mages: (38,19-45,26).
- 2 fighters: (28,4-37,9).
**Strategy:** Hold a choke point and do not advance into the trigger areas. Enemy AI changes on turns 8 and 9 (script), so expect a late rush.

### Stage 4
**Objective:** Defeat Oliver (33,33). Deploy 1-14 (+2). Enemies 30 + 8. Four allied units (wiki).
**Allies:** Tibarn, Reyson, Ulki and Janaff appear in the south (around 39,43) when trigger areas near x31-44, y32-46 are entered. One unit receives a Laguz Band in that event.
**Drops:** Iron Blade (Sword Knight, 43,43), Adept (halberdier, 32,33), Armorslayer (turn-6 Sword Knight, 37,35), Nosferatu (Oliver).
**Steal:** Mend (priest); unequipped General weapons and mage tomes; Vulnerary and spare weapons from reinforcement paladins.
**Reinforcements:**
- Turn 6: Paladin, 2 Sword Knights, Lance Knight (south-west).
- Paladin + 3 Bow Knights (48,31, north-east): data triggers by area (31,32-37,46), (38,36-40,46), (41,37-41,46). Wiki says turn 8.
**Boss:** Oliver (Bishop Lv2, HP32, Str 6, Mag 9, Skl 14, Spd 12, Lck 25, Def 10, Res 20, Lumina, Nosferatu). Aim to finish him with physical attackers in one turn. High Res resists magic.

## Ch.18 Crimea Marches (C19)

**Objective:** Rout. Lose if Ike dies. No turn limit. Deploy 1-13.

**Choice before preparations:** accept Reyson's request. Accept: Reyson, Ulki and Janaff join. Refuse: Renewal scroll only, all three are lost, and so is the Knight Ring in Ch.19. Tanith joins at preparations.

**Shinon** (only if he survived from earlier; at 33,21):
- Rolf talks to him, then Ike lands the defeating blow, any time before the last enemy dies. He rejoins after the map.
- Mist and Rhys also have talks (flavour in the script). He will not attack Rolf, Mist or Rhys on enemy phase.
- Script confirmed: he joins only if both flags are set (Rolf talked, Ike defeated him).

**Chests:** (10,18) Recover; (30,19) Silence; (31,19) Wrath. Lost when the rout completes.
**Drops:** Knight Killer (knight, 29,22), Shade (Sage at 30,20), Brave Bow (Shinon), Tornado (Kayachey).
**Steal:** Blizzard and Bolting (sages), Steel Axe/Iron Bow (warrior), Mend (bishops), lance/javelin (wyverns), Coin and Vulnerary from reinforcement ravens, plus assorted weapons and Vulneraries.

**Bonus EXP:** 10 turns or fewer 300 (-30).

**Enemies:** 24 + 12.

**Reinforcements**
- Turn 7: 2 lance knights.
- Turn 8: lance knight, axe knight, and a paladin at (16,31), next to your start.
- 3 ravens: trigger areas (22,8-29,19), (24,20-29,25).
- 4 ravens: trigger area (30,8-36,23).

**Strategy**
- Long-range tomes are the main danger (inference): Bolting at (23,17) and (30,20), Blizzard at (30,17). Do not leave frail units alone in range.
- Keep Reyson out of every attack range (frail; weak to bows, wind and anti-laguz weapons). Use him to refresh.
- Do not leave the rear empty on turn 8.
- Laguz Lance general and Knight Killer knight punish laguz and cavalry.
- Kayachey (Sage Lv8, HP32, Str 6, Mag 18, Skl 15, Spd 15, Lck 17, Def 10, Res 16, Nihil, Tornado, Elixir): weak to physical attacks; Tornado is effective on fliers.

**Shop:** Iron Sword, Iron Lance, Iron Axe, Steel Axe, Iron Bow, Steel Bow, Dagger, Fire, Heal, Mend, Vulnerary, Pure Water.

## Ch.19 Entrusted (C20)

**Objective:** Defeat Homasa (16,10). Lose if Ike dies. No turn limit. Deploy 1-13.

**Naesala and the Knight Ring**
1. Ulki or Janaff talks to Naesala (12,12).
2. Naesala then moves to talk to Reyson, who must be in his reach. Reyson cannot start this talk.
3. The ring is given only if no raven has been killed. Ravens then retreat.
- Wiki: possible on turn 1, with Naesala's talk on turn 2 enemy phase. The south-east raven (near 20,31) transforms on turn 1 and is the easiest to kill by accident. Keep out of its range or block it with units that cannot kill it.

**Items:** Killer Axe (warrior, 15,21), Laguz Bow (sniper, 17,15), Longsword (myrmidon, 16,11). Data also marks Coin drops on ravens at (11,11) and (20,31). Killing a raven for the Coin forfeits the Knight Ring.
**Steal:** Elixir and Vulnerary from ravens, Mend (priest), lances and Vulneraries. Homasa and Naesala cannot be stolen from.
**After the chapter:** 70,000G, then the option to hire Volke (he becomes an Assassin). Choose Hire. Cost not stated.

**Bonus EXP:** 9 turns or fewer 300 (-30); 30 per raven that escapes.

**Enemies:** 32 including ravens (22 + 10). No reinforcements.

**Strategy**
- Longarch ballistae at (14,20), (11,16), (22,13). The wiki mentions two. They fire before Naesala acts, so give them a sturdier target or stay out; they are very dangerous to fliers and Reyson.
- Naesala at 2 range must use the weaker Vortex; a sturdy flier with Full Guard and Pure Water can draw him.
- Move north while he is untransformed if struggling.
- Killing him is optional and very hard.
- Crossing y=16, y=20 and y=24 within x6-25 wakes enemy groups. Advance in stages.
- Homasa (Swordmaster Lv11, HP37, Str 13, Mag 12, Skl 16, Spd 20, Lck 12, Def 11, Res 12, Adept, Sonic Sword, Silver Sword, Elixir): use accurate, hard hitters.

**Shop:** Iron Sword, Steel Sword, Iron Lance, Steel Lance, Iron Axe, Hand Axe, Iron Bow, Wind, Heal, Mend, Vulnerary.

## Ch.20 Defending Talrega (C21)

**Objective:** Arrive at (24,7), where Shiharam stands, within 20 turns on Difficult (15 on Normal and Maniac). Lose if Ike dies or time runs out. Deploy 1-11 (wiki shows -1 and one other unit; identities not stated).

**Base conversation:** "Woman" recruits Calill (yes/no prompt). Missable if not viewed or declined.

**Jill warning**
- Jill and Shiharam talking, from either side, can turn Jill into an enemy permanently.
- She stays only with an A support with Mist **or** Lethe (script). S005 names only Mist.
- Safe route: keep Jill away from Shiharam, including on enemy phase, or leave her undeployed.

**Villages** (visit before arriving): (11,5) Smite, northern; (17,17) Rescue, southern. No enemy that destroys villages is listed.
**Drops:** Shine (Bishop at 22,17), Provoke (Sniper at 20,12), Tomahawk (Shiharam).
**Steal:** Mend and Physic (bishop), Heal/Mend (sages), Blizzard, Elwind, Killer Bow, Steel Sword, Elixir (Shiharam), Vulneraries.

**Bonus EXP:** 10 turns or fewer 400 (-30).

**Enemies:** 32 plus 15 reinforcements.

**Reinforcements**
- Turn 3: 2 wyverns. Turn 5: 1 knight. Turns 8 and 10: 3 wyverns each.
- Area (17,3-26,21): myrmidon + 2 wyverns.
- Area (19,3-26,13): the knight (same group as turn 5).
- Area (15,3-26,21): 2 units (sage with Elwind at 15,5 and a mage).
- Entering (21,6-26,12) switches bishops to staff support and others to all-out attack.

**Strategy** (wiki has none; from data)
- Long-range tomes: Blizzard sage (23,12), Bolganone sage (24,9), Longbow sniper (20,12). Physic bishop supports them.
- Many wyverns: bring bows and thunder magic (inference).
- Visit both villages before pushing past x=15.
- Shiharam (Wyvern Lord Lv10, HP45, Str 20, Skl 17, Spd 14, Lck 1, Def 21, Res 13, Stun, Tomahawk, Full Guard, Elixir): you may only need to move him off the tile; killing him gets the Tomahawk. He carries Full Guard, so do not count on effective damage (inference).

**Shop:** Iron Sword, Iron Lance, Iron Axe, Steel Axe, Iron Bow, Steel Bow, Javelin, Knife, Wind, Elwind, Heal, Mend, Vulnerary.

## Ch.21 Without a King (C22)

**Objective:** Seize (10,16), Ena's tile. Lose if Ike dies. No turn limit. Deploy 1-13 (+1).

**Join:** Tauroneo (10,26, General Lv14; Spear, Silver Blade/Silver Lance, Occult). Ike talks to him before the seize. Do not kill him.

**Chests**

| Tile | Item |
|---|---|
| 7,6 | Thoron |
| 9,6 | Corrosion |
| 14,3 | Talisman |
| 24,3 | Energy Drop |
| 30,14 | Stiletto |
| 30,15 | Parity |
| 16,28 | Brave Sword |
| 18,28 | Master Seal |

Door tiles in the script: (14,6), (17,26), (8,9), (24,6), (29,17); the last three are tagged for Difficult.

**Drop:** Killing Edge (Swordmaster, 10,20).
**Steal:** Sleep and Mend (bishop), Elixir (Ena), Vulneraries.

**Bonus EXP:** 18 turns or fewer 400 (-40).

**Enemies:** 42 plus Tauroneo; 13 reinforcements.

**Reinforcements**
- Area (2,15-18,29): 2 myrmidons + swordmaster.
- Area (2,2-10,29): 2 halberdiers + sniper.
- Area (2,2-13,29): 2 fighters + warrior.
- Turn 6: 2 fighters + warrior.
- Turn 19: thief at (2,23). Open the chests before then.

**Strategy**
- Kasatai (19,7, General Lv9, HP36, Def 14, Res 16, Brave Lance, Wrath): low Def for a general. Kill him in one turn so Wrath and the double strike matter less. Tanith's Reinforce can do it.
- Ena (Red Dragon Lv10, HP52, Str 25, Skl 20, Spd 18, Def 25, Res 25, after listed penalties; Renewal, Miracle, Boon, Demi Band, Elixir). Very tanky and heals. Use dragon-effective or very strong weapons; seizing needs her tile cleared.
- Anger/Wrath and Brave weapons can kill weak units quickly.

**Shop:** Iron Sword, Steel Sword, Iron Lance, Steel Lance, Steel Axe, Steel Bow, Steel Blade, Hand Axe, Thunder, Elthunder, Dagger, Heal, Mend, Restore, Vulnerary, Pure Water.

## Ch.22 Solo (C23)

**Objective:** Defeat Schaeffer (11,4). Lose if Ike dies. No turn limit. Deploy 1-11.

**Ashera Staff:** given at the end only if no Priest or Bishop (including Tomenami) dies.

**Chests**

| Tile | Item |
|---|---|
| 6,9 | Spirit Dust |
| 6,11 | Nosferatu |
| 6,13 | Sleep |
| 16,9 | Bolganone |
| 16,11 | Tomahawk |
| 16,13 | Silver Bow |

Enemy thieves: one on the map from the start (3,14), another on turn 5 (19,8). Deadline: before they reach the chests, and before Schaeffer dies.

**Drops:** Bolting (Sage, 11,9), Chest Key (Warrior 16,10; Swordmaster 5,9), Killer Bow (Schaeffer).
**Steal:** Venin Axe, Steel Axe, Mend, Physic. Stealing does not kill, so take the priests' staves once enemies are cleared.

**Bonus EXP:** 12 turns or fewer 300 (-20); 20 per surviving priest.

**Enemies:** 47 including 15 priests/bishops and the thief; 11 reinforcements.

**Reinforcements** (only while Schaeffer lives)
- Turn 6: 2 fighters + cat.
- Turn 10: 2 wind sages + 2 tigers.
- Area (3,7-8,15): 2 swordmasters and tiger group near (3,10).
- Area (14,7-19,15): 2 snipers and cat group near (19,10).

**Strategy**
- Unequip 1-2 range weapons near bishops so their attacks on you are not countered and cannot get them killed.
- Shove priests out of the way; bring infantry.
- Feral laguz are permanently transformed. The Sage at (11,9) has Bolting.
- Schaeffer (Warrior Lv12, HP51, Str 21, Skl 16, Spd 18, Lck 8, Def 19, Res 9, Colossus, Killer Axe, Killer Bow): high crit and 2-range. Attack with magic (low Res); keep weak units out of reach.

**Shop:** Steel Sword, Steel Lance, Javelin, Iron Axe, Steel Axe, Iron Bow, Steel Bow, Fire, Elfire, Light, Shine, Heal, Mend, Restore, Vulnerary, Antitoxin, Pure Water.

## Conflicts between wiki and data

1. Ch.15: hidden items, settled: Thieves and Assassins always find them.
2. Ch.15: Stefan tile, settled: same tile, different origin. Joining level 8 (`data.md` DAT-11).
3. Ch.15: script gives the Vague Katti to a non-qualifying visitor at (27,3); the wiki does not mention this.
4. Ch.16: Chest Key on a reinforcement archer (wiki) has no drop flag in data; data has one Chest Key drop, halberdier (23,7).
5. Ch.16: 25,000G after the chapter is in the script only.
6. Ch.17-2: wiki gives turn 5 and turn 6 reinforcements; data spawns those groups by area (19,0-27,11 etc. and 14,0-27,14 etc.).
7. Ch.17-3: wiki turn 2 "2 mages"; data turn 2 group is a mage (Lv11) + soldier (Lv16). Wiki puts a myrmidon on turn 4 and mages in turn waves; data spawns these by area (39,6-46,11 and 38,19-45,26). Wiki turns 8-9 "1 soldier"; data group has 2.
8. Ch.17-4: wiki puts the north-east paladin group at turn 8; data triggers it by area (31,32-41,46).
9. Ch.17-4: Iron Blade drop is "Maniac only" in the wiki; data Difficult marks it on the Sword Knight (43,43).
10. Ch.18: wiki sells Javelin on Difficult; data shop list does not.
11. Ch.19: wiki mentions two ballistae; script places three, (14,20), (11,16), (22,13).
12. Ch.19: data has Coin drops on ravens (11,11) and (20,31); wiki lists none.
13. Ch.20, settled: the script accepts an A support with Mist or Lethe.
14. Ch.20: wiki shop list lacks Javelin; data sells it.
15. Ch.21: data sells Hand Axe; wiki marks it Easy/Normal only.

Not a conflict: the digest header "Arrive 15 turns" for Ch.20 is the Normal value; the script sets 20 on Difficult, matching the wiki.

## Gaps

- Wiki has no strategy for Ch.17 (all stages), Ch.20, and only a note on Kasatai for Ch.21.
- Forced units beyond Ike, and the identity of the wiki's extra/removed deployment slots: not stated.
- Volke hire cost: not stated.
- Ch.16 thief: whether Difficult skips turn 6 or turn 9.
- Who receives the Laguz Band in Ch.17-4: not stated.
