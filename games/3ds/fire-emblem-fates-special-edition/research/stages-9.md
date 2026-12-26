# Paralogues 1 to 11 (X001 to X011)

Tags: [D] digest, [W] wiki, [T] Thonky, [M] mod changelog, [L] one Conquest Lunatic Classic playthrough (late, grown units), (inf.) my inference. Stats are HP/Str/Mag/Skl/Spd/Lck/Def/Res, bare.

## Shared rules (apply to every child paralogue in x1 and x2)

1. **Unlock**: the named parent must reach S support, and the listed chapter must be cleared [W]. The chapter table itself asks only for Chapter 7 (Paralogue 6 on Birthright: Chapter 15) plus the marriage [D]; the later chapters in the wiki match the point where the parent is in the army and can be married (inf.). A same-sex Corrin marriage gives no Kana (male Corrin + Niles, which also loses Nina; female Corrin + Rhajat) [W][T].
2. **Scaling**: enemies use the last main chapter cleared [D]. Unpromoted enemies: L10 baseline, L14 after Ch 13, L20 after Ch 17, promoted from the Chapter 19 position (after clearing Ch 18), L8 promoted after Ch 21, L18 after Ch 26 [D][W]. Promoted ones: L1 baseline, L6 after Ch 17, L14 after Ch 21, L20 near the end [D]. Enemies placed as promoted are promoted however early you come [D][L].
3. **Child**: level follows the same schedule (L10, L14, L20). Recruited at the Chapter 19 position or later, the child holds an **Offspring Seal**: one use, straight to an advanced class at a level matching progress. Recruited earlier, no seal [W].
4. **Timing rule (inf.)**: the maps are softest as soon as they open; the big jump is the clear of Ch 18. If the child is only for completion, play it before clearing Ch 18. If the child will fight and there is no time to train it, play it just after Ch 18 (seal in hand, enemies only just promoted). Never leave a set for after Ch 21 on Lunatic.
5. **Losing a child**: on Classic a dead child is lost for the file. An NPC child who dies cannot be recruited [W, Paralogue 4]; the end scripts hand the child over only if alive [D]. Exception: Kana, original game.
6. **Reinforcements** "T n" appear at the **end of enemy phase n** and first act in enemy phase n+1, so there is always one full player turn to answer [D, corrected reading]. Dragon Vein, village and area arrivals follow the text of each map. **Blocking** (settled in `stages-blocking.md`): only some groups can be blocked. One of your units on the fort, stairs or gate where an enemy APPEARS cancels that enemy; other groups take the nearest free tile. Each map says which.
   **Enemy movement words**: "hunts" = moves from the turn given; "holds" = attacks only what it can reach this turn; "still" = never leaves its tile.
7. Unspawned `Reinforce` groups are ignored. The visit tiles in the terrain scripts belong to skirmishes and give nothing during these battles [W].

## Paralogue 1: Tragic Start (X001)

1. Goal rout. Lose if Corrin dies. 8 slots, Corrin forced [D][W]. Routes B, C, R; opens after Chapter 7 [W]. No parent. **Mozu** (Villager L1, 16/6/0/5/7/3/4/1, Aptitude, Forager; Brass Naginata, Vulnerary) stands still at the south centre (12,19). Corrin talks to her; if she is alive but not talked to when the map ends, the script hands her over anyway [D]. If she dies she is gone.
2. Items: none beyond what Mozu carries [D][W].
3. Dragon Veins: none.
4. Mozu is Conquest's only source of Archer apart from Corrin's talent [W]. She can marry.
5. Enemies: 19 Faceless, no scaling. Eighteen are L6 25/11/2/7/9/0/11/8, melee only: Spd 14 doubles them, Spd 5 avoids being doubled. Boss Faceless L10 35/15/4/11/13/0/17/12, north-west (4,4), never moves; use magic [D]. Four hunt from turn 1: (12,4) north centre, (4,1) north-west, (19,10) east centre, (21,15) south-east. The two on the west edge (1,15), (1,20) set off on turn 5. The rest act only at reach [D][W].
6. Reinforcements: **none**. Five groups exist in the data but no script calls them [D]; the wiki lists none.
7. Plan: you start in the north-east. Mozu is attacked from turn 6 or 7 [W][L]. Turn 1: kill the hunter from (19,10) with the whole group. Turns 2 to 4: go south, take the one from (21,15), then the southern Faceless one at a time at the edge of their reach. Corrin rides behind a flier or Silas [T][L]; Azura dances (B, R). Two others hold a bridge and let Faceless come to them [L]. Reach Mozu by turn 5, talk, then keep her behind a sturdy partner; she takes last hits only, and never stands in reach (inf.). Bows and tomes are safe everywhere: nothing here hits at range. Boss last, with magic; [L] finished it that way, slowly. Best moment: at once; nothing scales and Mozu needs the time.
8. Mod: same goal and positions. Generics 28/11/2/11/12/0/11/8, so 17 Spd to double and 8 to avoid it; some carry Seal Defense, Grisly Wound or Poison Strike. The boss has a Gauntlet, Seal Speed, Grisly Wound and **can now move** at reach. Mozu also has Paragon and brings a **Heart Seal** [D][M].
9. Settled: phantom reinforcements, see 6.

## Paralogue 2: Dragon Blood (X002)

1. Goal rout. Lose on Corrin's death. 12 slots, Corrin forced. Routes B, C, R. Corrin married to the other gender, and Chapter 7 cleared [W]. **Kana** (female for a male Corrin, male for a female Corrin) joins automatically at the end, L10+, with a Dragonstone, **even if defeated** in the original game [W]; the join is a separate spawn in the script, which agrees [D]. Stats and inherited skills are fixed when the map ends, so a skill a parent learns during it counts [L].
2. Items: none [D][W].
3. Dragon Veins fill or drain three moats; each use toggles. Inner moat: (8,3), (14,3), either side of Kana. Outer: (5,2), (17,5). South: (8,14), (16,14) [D]. A filled moat leaves only bridges, which holds back ground troops but not fliers, and holds you too [W][L]. The south moat starts in the opposite state to the other two [D]; probably inner and outer filled, south dry (inf.).
4. Capture: Lloyd and Llewelyn (Berserkers, turn 8) can be captured and persuaded [W]; hard to land on them [L].
5. Enemies: 27. Turn 1: three Sky Knights (25/14/0/10/12/8/10/11) from the south; two Shrine Maidens heal. **Turn 2: three Falcon Knights** (35/18/16/16/21/13/14/23, Darting Blow: 22 Spd needed when they attack). Turn 3: west group, three Samurai and a Swordmaster (36/20, Spd 23, Vantage), stronger than the boss. Turn 4: three Diviners, west side. Turn 5: east group, three Spear Fighters and a Spear Master (37/25). Turn 6: three Archers, north-east. Turn 7: the boss's southern group [D]. Boss Swordmaster L2 36/17/6/11/13/11/13/9, Vantage, Duelist's Blow, Silver Katana [D]. No status staves.
6. Reinforcements (end of the enemy phase): T8 Lloyd and Llewelyn (38/23/0/16/18/3/14/5, Gamble) from the east edge, rows 10 and 11; T10 and again T14 three from the south-west corner (2 Spear Fighters, Onmyoji) and three from the south-east (Sniper, 2 Samurai); T11 Onmyoji and 2 Samurai, east edge, rows 6 to 8; T13 Sniper and 2 Spear Fighters, north-west corner [D]. 20 in all, on fixed turns. None can be blocked: keep clear of the edges and corners.
7. Plan: hold the inner court. Turn 1: a bow unit starts on the north-east Archers and their healer, a high-Res tome user on the western Diviners, standing outside the Samurai's range [L]. Two or three bow users or tomes ready for the Falcon Knights [W]; keep frail units out of their marked range on turn 1. Kana stays put until an enemy comes near, then attacks the easiest target [L]: keep enemies off Kana so the crowding and lost experience do not happen. West on turns 3 to 5, east on 5 to 6. [L] was done in 10 turns, seeing only the T8 pair and perhaps the first T10 arrivals; aim for the same. Kill the Berserkers at range. Best moment: right after the wedding, before Ch 13. Late, Kana's capped stats fall behind the enemies [L], which matters with the mod.
8. Mod: "rout and protect Kana": **Kana's death is a game over**. Boss 38/22/6/21/23/11/15/18, Elbow Room, Heartseeker, Vengeance, Resist Status, and a **Wyrmslayer (drops)**, deadly to Corrin and to Kana in dragon form. Lloyd and Llewelyn each **drop a Friendship Seal**; Llewelyn has Counter and Countermagic, so kill him in one round. Diviners have Counter, Samurai Darting Blow, Archers Air Superiority. Same timetable. Clear the two northern groups beside Kana first.
9. Thonky says Kana must survive: wrong for the original [W][D], right for the mod. [L] doubted it and did not test.

## Paralogue 3: Surprise Duet (X003)

1. Goal: defeat the boss. 12 slots, Corrin and **Azura forced**. Routes B, C, R. Azura married, and Ch 7 (B, R) or Ch 9 (C) cleared [W]. **Shigure** (Sky Knight L10+, Darting Blow, Camaraderie, Iron Naginata) joins automatically at the end; he is not on the map, so cannot be lost [D][W][L].
2. Items: none [D][W].
3. No Dragon Vein. Ships move at the start of each player turn: the **north ship touches yours on odd turns (1, 3, 5...), the south ship on even turns (2, 4, 6...)** [D]. A unit that boards is cut off for the next turn [L].
4. No talks or captures of named units.
5. Enemies: 20. North ship: boss Adventurer L2 33/15/9/13/16/11/14/19, Silver Bow and Physic, east end (23,2); 2 Outlaws; 5 Fighters (28/16/0/11/10); 2 Berserkers with Gamble and Hand Axe (38/20). South ship: Adventurer with Physic, 2 Outlaws, 5 Dark Mages (23/0/15, two with Fimbulvetr), 2 Sorcerers (Heartseeker, Malefic Aura) [D]. Ten hunt from turn 1: 3 Fighters in the north, all 5 Dark Mages and both Sorcerers in the south. The 4 Outlaws and the south Adventurer hold. The boss, two Fighters and two Berserkers wait for turn 5 or your approach. **Entering the northern part of the map wakes the north crew** [D].
6. Reinforcements from stairs (end of the enemy phase): north ship T8, T16, T20 Berserker and Fighter (12,3), (12,6); T12 Sorcerer and Dark Mage (25,3), (25,6). South ship T7, T15, T19 Berserker and Fighter (5,23), (5,26); T11 Sorcerer and Dark Mage (18,23), (18,26) [D]. Every one can be blocked by standing on its stairs, but that means holding a ship.
7. Plan: north rail: a bulky sword or tome unit holds it alone against the axes [L]. South rail: the harder side, magic and bows together, so do **not** board it; let them come over a few at a time and kill them once their ship has left [L]. Frail units mid-deck out of bow range. After clearing the boarders, on an odd turn before the T8 wave, send a strong pair across the north side at the boss; he cannot answer in melee (inf.). A flier can cross between ships at any time [L]. [L] nearly lost a mage here by treating the map as easy: check every range. Best moment: early.
8. Mod: goal becomes **rout**. Killing the boss stops further reinforcements [M]. **Shigure is deployed with you from the start** (15,12, with a Blessed Lance), so his death counts. Boss 38/18/9/17/24, Seal Speed, Evenhanded, **drops a Heart Seal**. Fighters have Lunge and can drag you out of line; Sorcerers Mag 21, Vantage, Warding Blow. Kill the boss by about turn 7, then clear up.
9. None; the wiki's timetable equals the script.

## Paralogue 4: Fight or Flight (X004)

1. Goal: defeat the boss. 12 slots, Corrin and **Jakob forced**. Routes B, C, R. Jakob married, and Ch 7 cleared (female Corrin) or Ch 15 cleared (male Corrin) [W]. **Dwyer** (Troubadour L10+, 23/7/10/9/11/8/7/11; Mend, Sun Festal, Physic) is an NPC in the far north (10,1). Jakob talks to him, or he joins at the end if alive [D][W]. If he dies he is lost.
2. Items at the end, by how many of the 5 green Knights die: **0 or 1 dead: Friendship Seal and Talisman; 2 or 3: Talisman only; 4 or 5: nothing** [D]. No chests.
3. No Dragon Vein. Doors at (12,19) just west of your start and at (18,13) on the way north [D]; a Door Key or Locktouch opens them.
4. Talk: Jakob and Dwyer. Dwyer spends his staves on anyone hurt, and early on may lack the rank for Physic [L]; recruit him quickly to keep the uses.
5. Enemies: 19. Turn 1: only the 2 Samurai in the middle, (11,13) and (10,10), hunt. A Master Ninja (30/16/0/19/20/7/13/20, Poison Strike) at (13,13) and 2 Ninjas with Locktouch at (16,12), (16,13) hold until someone is in reach. Turn 3: north-west spear group (Spear Master 38/25), deadly to the Knights [L]. Turn 5: west Oni group (Oni Chieftain 37/24/14, also Ox Spirit). Turn 7: Sniper (39/22) and 2 Archers, centre-west. Turn 9: boss room. Boss Onmyoji L2 32/0/20/13/13/11/13/16, Tiger Spirit, Sun Festal, at (5,20), 8 tiles from the start; with him 2 Swordmasters (37/20, Spd 23, Vantage) and 2 Diviners [D].
6. Reinforcements: T11 Diviner, Sniper, Oni Savage, Spear Fighter on the south edge just east of the boss; T14 Archer, Swordmaster, Samurai, Oni Savage, south-west corner; T17 Ninja and Master Ninja, north-west corner [D]. None can be blocked.
7. Plan. **Fast, and safest for the rewards**: turn 1 open the west door (Kaze, Niles or a key) and kill the boss with a strong lance, dagger or bow unit plus Azura's dance. No Knight has died, Dwyer joins, both rewards [W][D]; [L] judged the same rush easy. The boss also comes out to hit anyone he can reach over the wall [L]. Read the forecast before opening the door; if the kill is not certain, keep it shut, for two Swordmasters stand behind it.
   Slow, for experience: turn 1 leave the **east** door shut and let the Samurai and Ninjas come to it [L]; the Ninjas start only once someone is in their reach [D], so offer a sturdy unit; a flier carries Jakob and a healer north. The Knights survive one round each, then need help [L]. Expect the Sniper group to sit between your army and Dwyer. The boss group may not come out in time; walk to it [L].
   Best moment: once a turn-1 kill is certain on the numbers shown.
8. Mod: the **west door is gone, so no turn-1 rush**. Boss at (2,19), cannot move, 34/0/22/17/17/11/13/16, Vantage, Seal Strength, Malefic Aura, Rabbit Spirit. Waves at **T7, T9, T11**. **Partner Seal** instead of the Friendship Seal. Ninjas faster with Poison Strike, Pass on the Master Ninja; Archers have Counter. Plan: hold the east door turns 1 and 2, go north through (18,13), back up the Knights, collect Dwyer, then sweep west and south.
9. [L] reports a Partner Seal and a defensive booster on an original Conquest file; the original digest says Friendship Seal and Talisman, so the digest stands.

## Paralogue 5: Bold Approach (X005)

1. Goal: defeat Nichol. 12 slots, Corrin and **Silas forced**. Routes B, C, R. Silas married, and Ch 7 (B, C) or Ch 14 (R) [W]. **Sophie** (Cavalier L10+, 25/12/2/12/11/10/9/9; Iron Lance, Iron Sword, Vulnerary) appears in the north-east corner (25,1) and rides at once towards the fighting. Silas talks to her (turn 2 is possible [L]), or she joins at the end if alive [D]; the wiki gives only the talk. Dead = lost.
2. Items at the end, by villagers lost out of 6: **0 or 1 lost: Partner Seal and Energy Drop; 2 or 3 lost: Energy Drop only; more: nothing** [D][L].
3. No Dragon Vein.
4. Capture: Nichol (Malig Knight) can be captured and persuaded [W]; that ends the map too.
5. Enemies: 27. Nichol L5 36/20/13/16/17/11/18/15, Lunge, Silver Axe, Thunder, still, north-west (3,3); a Strategist and 2 Fighters near him. Centre island: General on the north fort (10,8) and Berserker with Gamble on the south fort (10,10), neither ever moves; Dark Mages, Outlaws, Fighters. East wood: Paladin (36/18), 2 Cavaliers with Javelins, Fighters, a Dark Mage, an Outlaw. Two horse groups, west (2 to 4, 10 to 15) and north (8 to 10, 1 to 2), start on turn 4 [D].
6. Reinforcements: T6 and T14 Dark Mage and Outlaw from the two island forts; T8 Berserker and 2 Fighters, north-east corner; T10 and T16 Wyvern Lord and Wyvern Rider, north edge near (8,1); T12 Paladin and 2 Cavaliers, south-west corner [D]. Only the island forts (10,8), (10,10) can be blocked, once their guards are dead; the edge and corner groups cannot.
7. Plan: you start south-east (23,18). The villagers start in the far **south-west** (4 to 6, 19 to 20), unarmed, and walk towards Nichol from turn 1; reaching him helps nobody [L]. Turn 1: Silas with a partner goes north for Sophie; the main group breaks the east wood, whose Paladin and Cavaliers sit just out of easy range [L]. Turns 2 to 4: your sturdiest unit and the fliers race west. On the island stand at the very edge so only one mage reaches you; the mages are spaced to be fought singly [L]. Kill the west horse group, or stand on the bridges and in the villagers' path to slow them [W][L]. One villager may be lost at no cost. When the next one is about to die, kill Nichol: bows (he flies), or a fast sword or tome [L]. Best moment: early.
8. Mod: villagers wait until **turn 5**, which makes full rewards realistic. The fort guards can move. Nichol has Savage Blow and Gamble, no Lunge. Paladins have Lunge and some a Beast Killer: keep riders away. Fighters Poison Strike. Same waves.
9. The count event is labelled "ESCAPE" in the digest; the same event is used for boss deaths elsewhere, so it counts deaths, matching [W] and [L]. [L] recalls the wyverns on turn 12; the script says 10.

## Paralogue 6: Herbal Remedy (X006)

1. Goal: defeat Candace. **Also lost if Candace leaves by the north-east corner (20,1)**. 13 units: Corrin, **Kaze forced**, **Midori with you from turn 1** (Apothecary L10+, Iron Yumi), 10 free [D][W]. Routes B, C, R. Kaze married, and Ch 15 (B, and he must have survived its events), Ch 11 (C), or Ch 8 (R) [W]. Midori's death here is permanent.
2. Items: **Dragon Herbs**, dropped by Candace: +1 to every stat except HP [D][W][L]. Thonky says nothing drops: wrong.
3. Dragon Veins burn thick wood: (5,12) opens (6 to 7, 11 to 12) towards Candace's glade; (12,17) opens (13 to 14, 17 to 18) eastwards; (16,17) opens (15 to 16, 13 to 16), the lane north on the east side [D].
4. Capture: Candace [W]. She can be boxed in at one-tile gaps, having a bow and no Pass [W].
5. Enemies: 30. Candace L3 32/19/9/16/13/11/13/15, Silver Bow, starts north-centre (9,6) and runs from turn 1 with 2 Fighters, 2 Dark Mages, an Outlaw and a healer. Two Generals sit on the exit forts (17,2), (19,2), 2 Dark Mages near. A Fighter near the exit (18,3) walks at you from turn 1 [D][L]. Turn 3: Malig Knight (35/20/19) and 2 Cavaliers from the north-west. Waiting groups: 2 Knights (9 and 11, 18), south-east Berserker and Fighters, east Wyvern Rider and Outlaw, north Berserker, Wyvern Rider and Fighter [D].
6. Reinforcements: T7 Berserker and 2 Fighters at the west edge, **on your start area**; T10 Paladin (north-west fort 5,5) and Fighter (centre fort 10,18); T12 Dark Mage (18,23) and Outlaw (18,10) on forts; T15 Sorcerer and 2 Dark Mages, north-east corner [D]. The four fort arrivals can be blocked, one unit per fort; T7 and T15 cannot.
7. Plan: her road runs south, east, then north to the corner. A small tough team with Corrin takes the first vein (5,12): the Fighter (5,13), Outlaw (4,11) and others overlap it, so send a tank or kill them first; later veins are easy [L]. The rest pair onto your fliers and cross the wood to the east to cut her off [L]. Close a one-tile gap ahead of her [W]. Escorts attack; she herself goes for the exit, though she could kill Azura in a shot [L]. Bait the escort one by one, Outlaw and mages first. Be clear of the start area by the end of turn 7, or stand ready for three units there. Best moment: as soon as open; on Birthright that means after Ch 15 and before clearing Ch 18.
8. Mod: fliers **cannot cross thick wood**; veins moved to (8,12) and (15,18) (the third stays). Candace moves only 4, but has Pass, so **cannot be boxed in**, plus Counter, Darting Blow, Spd 17 and a Steel Shortbow. Waves at **T5, T8, T10, T13**. Kill her from range 2 to avoid Counter. Head east along the southern road and meet her there (inf.).
9. Drop conflict settled by the digest and [L].

## Paralogue 7: Father & Liege (X007)

1. Goal rout. 12 slots, Corrin and **Ryoma forced**. Routes B, R. Ryoma married, and Ch 13 (B) or Ch 17 (R) [W]. **Shiro** (Spear Fighter L10+, 25/13/0/11/9/8/13/7) fights alone in the middle (14,10) from turn 1. Ryoma talks to him; the end script also hands him over if still an ally [D] (the wiki lists only the talk). Dead = lost.
2. Items: none [D][W].
3. Eleven Dragon Veins each turn a block of desert to plain: near the start (6,18), (8,19); then (7,12), (5,6), (11,13), (11,7), (15,11) by Shiro, (16,4), (16,18), (22,8), (22,16) [D]. They speed up the enemy as well [W]: use only those by the start and behind you.
4. Capture: Tarba (Berserker) [W].
5. Enemies: 33. Tarba L2 49/20/0/17/12/5/11/6, Killer Axe, far north-east (25,1), with four guards; they act at reach. From turn 1 the Mercenary beside Shiro (17,7) and a Ninja and an Archer from the north-west hunt. Turn 2: thirteen near and west of you (4 Oni Savages, 3 Diviners, 2 Fighters, 2 Mercenaries, Archer, Dark Mage). Turn 4: seven (3 Ninjas, 2 Archers, Diviner, Outlaw). Turn 6: five in the east [D]. Weak singly (Mercenary 23/10, Ninja 21/8 Spd 15).
6. Reinforcements: none; a Fighter pair in the data is never called [D].
7. Plan: turn 1 Ryoma behind a flier (Hinoka, Subaki) flies to the centre and Azura dances the pair on [T], or a flier brings a Rescue staff and pulls Shiro out [W][T]. Turn 2: talk, fly both back west. Everyone else holds the green patch at the start (4 to 7, 18 to 20) for the turn-2 wave: Oni and axes to swords and tomes, Ninjas to bulky units. Then clear slowly eastwards; fliers and mages ignore sand, though some promotions lose that [W]. Tarba last, from range or with Ryoma; keep low-Luck units from the Killer Axe. Best moment: straight after opening. On R that leaves one chapter before enemies promote.
8. Mod: goal **defeat Tarba**. Shiro waits until **turn 5** with a Guard Naginata; the Mercenary beside him wakes on turn 4. Turn-1 hunters: the Ninja and Archer from the north-west and a Diviner at (3,15) in the west. Tarba: Spd 15, Seal Speed, Lunge, Death Blow, **drops a Tomahawk**. Ninjas Spd 17, Poison Strike.
9. Shiro's transfer at the end is my reading of the script.

## Paralogue 8: A Great Hunt (X008)

1. Goal rout. 13 units: Corrin, **Takumi forced**, **Kiragi with you from turn 1**, 10 free. Routes B, R. Takumi married, and Ch 10 cleared [W]. **Kiragi** (Archer L10+, Iron Yumi, Vulnerary) starts **apart from the army, centre-east (13,7)**. His death is permanent.
2. Items: none in the original [D][W].
3. No Dragon Vein.
4. Takumi and Kiragi can talk; it gives nothing [D].
5. Enemies: 29, **all fliers**. 8 Wyvern Riders (23/11/0/10/8, Res 1), 9 Sky Knights (21/7/0/10/12), 4 Malig Knights (32/17/16, Fimbulvetr at range), 3 Kinshi Knights with Steel Yumi (31/13, Spd 18, hurt your fliers), 4 Falcon Knights (32/14/12, Spd 21). Boss Falcon Knight L2 40/15/14/16/20/15/20/24, Silver Naginata, Wane Festal, far south-east (20,20) [D]. **Nobody moves on turn 1** unless you enter reach. Turn 2: Sky Knights (18,4), (12,18). Turn 3: four from the south-west. Turn 4: three from the south. Turn 5: three from the south-east. Turn 6: six down the east side. Turn 7: all others, west side and boss included [D].
6. Reinforcements: none; two Wyvern Riders in the data are never called [D].
7. Plan: turn 1 bring Kiragi to the army (7,3), or meet him with a bulky pair; Rescue works [W]. Kill Sky Knights (10,1), (11,2) near the start, one group at a time. Then a tight block against the northern wood: Takumi, Kiragi, Setsuna, Reina and tomes inside, sword and armoured units outside. Let each wave come and shoot it down. Keep your fliers out of the west Kinshi pair's range until those are dead [W]. Be at full HP for turns 6 and 7. Best moment: right when open; after Ch 18 every Sky Knight is a Falcon Knight.
8. Mod: the boss **drops the Wane Festal**, Spd 23, Darting Blow, Pass, Air Superiority. Falcon Knights have Pass (they fly through the line: protect the inside too); Malig Knights Vantage and Seal Defense; Kinshi Air Superiority. Kiragi adds a Mini Bow.
9. None.

## Paralogue 9: Saizo vs. Saizo (X009)

1. Goal: defeat Funke **before Asugi escapes** (escape = game over). 12 slots, Corrin and **Saizo forced**. Routes B, R. Saizo married, and Ch 7 (B) or Ch 11 (R) [W]. **Asugi** (Ninja L10+, 22/10/4/15/14/10/7/12, Locktouch) joins automatically at the end. He walks north through the east rooms from (20,18), out by about **turn 9** [W]. Enemies ignore him [D][W]. Do not use Rescue on him: he may leave by another exit [W].
2. Items: four **Door Keys**, dropped by the Ninja (4,7), the Ninja (5,17), the Diviner (13,11) and the Fighter (3,14) [D]. Killing Funke ends the map, so collect before.
3. Dragon Veins open walls: (15,17) opens the wall north of the start (needed); (9,11) opens (8 to 9, 9 to 10), centre room to the north; (10,6) opens (9 to 10, 4 to 5) to the top corridor. The 2nd and 3rd call reinforcements [D].
4. Capture: Funke (Adventurer) [W]; that also wins.
5. Enemies: 35. Funke L2 38/12/6/16/13/12/12/12, Silver Bow only, starts north-west (4,2) and **hunts you from turn 1** with a Ninja, Mercenary, 2 Oni Savages and a Fighter. Also hunting: a north-east group (Outlaw, Fighter, Dark Mage, Diviner, Archer) and a south-west group (Ninja, Diviner, Outlaw, 2 Mercenaries, Archer, Dark Mage, Fighter). Room guards act at reach; second room: Diviner, Oni Savage, Ninja, Mercenary [D].
6. Reinforcements: after vein (9,11): Outlaw at the south-west edge (4,20) and Oni Savage on the second room's stairs (15,13). After vein (10,6): Fighter and Mercenary at the north-west stairs (2,2), (2,3), Dark Mage and Ninja on (15,7), (16,7). They appear at the end of the enemy phase after the vein is used and act one turn later. On Lunatic each set seems to come on **two successive enemy phases** (inf., script counter plus the wiki's Lunatic-only lines). A unit on (15,13), (2,2), (2,3), (15,7) or (16,7) cancels the enemy of that tile; the Outlaw at (4,20) cannot be blocked.
7. Plan: turn 1 Corrin opens the north wall; Azura dances for him or Saizo. Clear the second room from the doorway by turn 3. Use (9,11) on turn 3 or 4 and push north-west. Funke comes to you, so he may arrive in the centre; hit him in melee, where he cannot answer. Two sturdy units face the west rooms. Leave (10,6) shut unless Funke is behind it [W]. Watch Asugi: past the middle of the east side, go for Funke only. Best moment: early.
8. Mod: Funke 38/17/6/16/19, Seal Strength, Savage Blow, adds a **Mini Bow** and **drops the Silver Bow**. Mercenaries Strong Riposte, one with a Wyrmslayer; Diviners Counter; Fimbulvetr on Dark Mages. Same clock.
9. The wiki puts the Lunatic-only second spawn of the first pair under the third vein. The script ties each set to its own vein.

## Paralogue 10: Hunter & Prey (X010)

1. Goal rout. 14 slots, Corrin and **Kaden forced**. Routes B, R. Kaden married, and Ch 12 (B) or Ch 13 (R) [W]. **Selkie** (Kitsune L10+, 23/9/4/12/15/14/7/15; Beaststone, Concoction) starts in the middle (12,15) and attacks from turn 1. Kaden talks to her; the end script also transfers her if still an ally [D]. Dead = lost.
2. Items: none in the original [D][W].
3. No Dragon Vein.
4. Capture: Daichi (Basara) [W].
5. Enemies: 29. Daichi L2 42/13/5/15/10/0/12/10, Tiger Spirit, north-east (17,5), waits until turn 14 or reach. **Eight Archers never leave their tiles** in the woods (21/10, Def 3). Twelve hunt from turn 1 out of the west, south and east: 2 Mercenaries, 2 Oni Savages, 2 Diviners, 2 Archers, Ninja, Outlaw, Fighter, Dark Mage. Turn 2: six from the north-west. Turn 3: a Fighter and a Ninja, east [D]. Low base stats (Spd 6 to 15).
6. Reinforcements: none; the Fighters in the data are never called [D].
7. Plan: you start in the south-west corner (2,25). First contact is the Ninja (4,20) and Diviner (2,19), then the southern line. Make a corner: sturdy units north and east, healers inside. Turn 1 to 2: Kaden behind Takumi, whose Fujin Yumi ignores the woods [W], or a flier, goes to Selkie; fliers keep out of the Archers' range by the south. She is not in instant danger [W]. After turn 4 split north and east and kill the standing Archers in melee. Daichi before turn 14. Best moment: early.
8. Mod: Daichi 42/17/13/15/16/5/15/13, Beast Killer (deadly to Kaden and Selkie), Poison Strike, Heartseeker, **drops a Beaststone+**; he and the Archers wake at **turn 10**. Archers Def 8, Quick Draw. Mercenaries Seal Speed, one Wyrmslayer; Diviners Counter. Selkie has a Beastrune.
9. None.

## Paralogue 11: A Long Grudge (X011)

1. Goal rout. 14 slots, Corrin and **Hinata forced**. Routes B, R. Hinata married, and Ch 9 (B) or Ch 10 (R) [W]. **Hisame** (Samurai L10+, 23/10/1/12/13/7/8/7, Iron Katana) stands still on waste at the centre (10,9). Hinata talks to him; the end script also transfers him if still an ally [D]. Dead = lost.
2. Items: none in the original [D][W].
3. No Dragon Vein. Waste slows walkers.
4. No named captures.
5. Enemies: 29 Faceless, never promoted but levelled up to 38. Generic L10 27/10/2/9/11/0/12/10, melee only. **Read the skills**: Swordbreaker (17,6) and Axebreaker (15,2) near the start, Tomebreaker (20,8), Lancebreaker (7,9) beside Hisame; Life and Death (2,16) and Vengeance (4,14) in the west; Countermagic (13,6); Vantage (3,19). Boss L10 48/13/4/15/16/0/10/7, **Counter**, Vantage, Inspiration, Gauntlet, south-west (2,19). Hunting from turn 1: (4,20), (14,20), (17,18), (3,4), (1,2), (7,2). The rest at reach [D].
6. Reinforcements from stairs: T6 and T7 four each (north-west 3,7 and 5,7; north 14,5 and 12,7). T8 and T9 four each (centre 9,13 and 11,15; south-east 18,17 and 16,19). 16 in all; the T7 and T9 sets are Lunatic only. No skills [D]. All can be blocked: one unit on a staircase cancels its Faceless each time.
7. Plan: start in the north-east corner (20,1). Turns 1 to 3: kill each breaker with a weapon it does not break. Turns 3 to 5: a sturdy group with Hinata goes west to Hisame and brings him back by turn 6: the first set appears at the end of that turn, and stairs lie on both sides of him. Turns 6 and 7: end the turn with strong units on the north stairs (14,5), (12,7), which cancels those two each time; turns 8 and 9 likewise on the centre stairs (9,13), (11,15). Fight as a block. Then south-west. Boss: from range 2 with a tome or bow, because Counter throws melee damage back; kill his companions first [W]. Best moment: as soon as open.
8. Mod: goal **defeat the boss** (48/15/4/15/16/0/13/7, Resist Status, **drops a Practice Katana**). The first fight with him wakes the map [D], so strike when he can be finished that turn. Generics 29/13/2/12/13; several have Caustic Bracers. Hisame adds a Spirit Katana. Same waves; an early win skips them.
9. The wiki header counts 8 reinforcements (below Lunatic); its own list and the script give 16 on Lunatic.

## Coverage check

- X001: no drops, gifts or gold. Joins: Mozu. Mod: her Heart Seal. Reported.
- X002: none. Mod drops: Wyrmslayer, Friendship Seal x2. Joins: Kana. The scripted Draconic Rage is Kana's NPC weapon, not a reward.
- X003: none. Mod drop: Heart Seal. Joins: Shigure.
- X004: gifts Friendship Seal (mod: Partner Seal), Talisman. Joins: Dwyer.
- X005: gifts Partner Seal, Energy Drop. Joins: Sophie.
- X006: drop Dragon Herbs. Joins: Midori.
- X007: none. Mod drop: Tomahawk. Joins: Shiro.
- X008: none. Mod drop: Wane Festal. Joins: Kiragi.
- X009: drops Door Key x4. Mod drop: Silver Bow. Joins: Asugi.
- X010: none. Mod drop: Beaststone+. Joins: Selkie.
- X011: none. Mod drop: Practice Katana. Joins: Hisame.
- No chests, villages or gold on any of these maps in the scripts.
