# Stage notes c2: Revelation C018-C028 and castle invasions CY01-CY03

Tags: [D] decoded game data, [W] wiki, [T] Thonky, [M] mod data or notes, (inf.) my inference.
Stats are HP/Str/Mag/Skl/Spd/Lck/Def/Res on Lunatic, without weapon or terrain. "Spd N" is the enemy's own speed; your unit needs N-4 or more to avoid being doubled. Tiles are x,y; y grows southward.

How enemies act [D]:
- **Hunters** walk towards you from turn 1.
- **Holders** stand still until someone is inside the area they can move to and attack this turn. They strike, then hold again.
- **Triggered** enemies wait the same way, but hunt once woken.
- **Fixed** enemies never leave their tile.

Reinforcements "on turn N", and those set off by entering an area on turn N, appear at the end of enemy phase N and first act in enemy phase N+1, so you always get player turn N+1 to answer. 

Blocking [D, stages-blocking.md]: some arrivals are cancelled, enemy by enemy, if one of your units stands on the tile where that enemy appears. Others cannot be blocked and take the nearest free tile. Point 6 says which. Blocking also gives up that enemy's EXP.

### Points that cross maps
- **Joins in this range:** nobody joins on a map. Two castle joins remain [D][W]:
  - **Fuga:** Chapter 18 cleared, Hot Spring raised to level 3 (level 3 is itself unlocked by Chapter 18), then castle time must pass. Level 10, higher if later [W].
  - **Flora:** Chapter 22 cleared, any one of Ballista, Fire Orb or Launcher at level 3 (unlocked by Chapter 18), then castle time must pass. Level 5, higher if later [W].
  - Mod: neither needs a building. Flora comes after Chapter 17, Fuga after Chapter 23 [M data].
- **Leaves:** Scarlet is lost at the end of Chapter 18 (see there). Gunter cannot be deployed in Chapter 26 because he is its boss.
- **Gunter's fate:** fixed. He has no support conversations in Revelation [W], and the Chapter 26 script checks no support, level or conversation [D]. Nothing the player does changes it.
- **Saving and unit changes near the end:**
  - Between Chapters 18 and 27 the normal castle and save are available. Chapter 27 can also be saved from its preparation screen [W].
  - Chapter 27 leads straight into the Endgame: no save, no castle, no supports in between [D: skip-castle flag][W]. A death in the Endgame therefore costs both maps.
  - The Endgame still has a preparation screen, where items can be arranged [T]. It has 13 slots against 16 in Chapter 27, so the team should be chosen again there [D slots] (inf.).
  - Original game: Save and Back are switched off on that screen [D]. Mod: that switch is removed for the Revelation Endgame [M script]. For the other two routes the mod notes describe the same change as allowing a save and a castle visit from the preparation screen. To be confirmed on Revelation.
  - Nothing can be carried out of the Endgame [W].
  - The same pairing exists earlier: Chapter 16 leads straight into Chapter 17 with no save between [D][W].

## Chapter 18: Veiled Kingdom (C018)
1. Goal: defeat the boss, Arete (shown without a name). Loss: Corrin falls. 12 slots, start on the centre-south isle (10-16, 22-25) [D].
   - **Scarlet leaves.** She cannot be deployed here. After the map her items go to the convoy and she is removed for good [D]. Finish her supports before starting this map.
2. Items: no chests or villages. Drops [D]:
   - Rabbit Spirit, boss
   - Tiger Spirit, south-west fort guard (4,20)
   - Steel Axe, south-east fort guard (23,21)
   - Steel Bow, Adventurer (10,11)
   - Sun Festal, Onmyoji (14,12)
   - Steel Naginata, Spear Master (3,6)
   - Mend, Maid (18,12)
   - All are lost if you win before killing the holder.
3. Dragon Veins: eight, one on each fort, each under a fixed guard: (4,3), (2,12), (4,20), (9,12), (16,12), (23,5), (23,14), (23,21). Using all eight opens the central warp (13,21), which leads to the boss isle (13,5). Each one used also stops that fort's reinforcements [D].
   - One-way warps from the start: (11,20) to the north-west, (10,22) centre-west, (10,24) south-west, (15,20) north-east, (16,22) centre-east, (16,24) south-east.
   - Warps back: (1,11), (11,2), (24,13), (15,2).
4. Talks and captures: none that change anything.
5. Enemies: 34 [D].
   - Hunters: Onmyoji (7,10), Spear Master (3,6), Merchant (3,15), Berserker (23,9), Master of Arms (24,16). Everyone else holds; fort guards and the boss are fixed.
   - Boss: Strategist L7, 42/0/25/16/17/18/12/24. Seven holders around her: 2 Generals, 2 Snipers, 3 Heroes. One must die before she can be reached on Lunatic [W].
   - Spear Master Str 28, Seal Defense. General Def 28-29, Res 12. Berserker 48/29. Swordmaster and Master Ninja Spd 23. Onmyoji Mag 26.
6. Reinforcements, all hunters, only from forts whose vein is unused [D]:
   - Turns 6, 12, 18, 24, 30: Sniper south-west, Swordmaster centre-west, Sniper centre-east, Onmyoji north-east
   - Turns 9, 15, 21, 27: Basara north-west, Swordmaster far west, Master Ninja east, General south-east
   - Blockable: each arrival appears on its fort tile (point 3). Once the guard is dead, a unit on that tile cancels it.
7. Plan: promote the team first; from here nearly all enemies are promoted [W]. Warp paired up and as one body [W]. Take the north-west or north-east isle first, block its one-tile pass with a sturdy unit [W], and let that isle's hunter come to you. Step one tank into a holder's reach at a time. Use the vein, move on. Mages for Generals. Before the central warp, heal and regroup; kill one guard, then the boss from range.
8. Mod:
   - **Scarlet survives if she is alive and at least level 2** when the map ends. She joins at level 1, so one level-up is enough. She then stays in the army [M script].
   - Boss L8 45/0/28/22/27/18/21/24, Rabbit Spirit+, Fenrir, Wane Festal, Strong Riposte; drops a **Talisman** instead of Rabbit Spirit. No ordinary enemy drops anything.
   - Reinforcements never stop and give no EXP. Adventurers have Counter; Maids can Lunge you out of place. Master Ninja Spd 29. Same hunters and holders.
9. Conflict: the wiki counts six boss guards, the data seven.

## Chapter 19: Hidden Strings (C019)
1. Goal: defeat the boss, or get everyone out by the east edge: (30,5-7) and (30,11-14). Limit 20 turns. 8 slots, start north-west of centre (12-16, 4-6) [D].
2. Items: no chests. Every drop is in the sealed southern half [D]:
   - Boss (3,22): Bolt Naginata
   - Gold: 10,000 General (5,21); 5,000 Sorcerer (24,20); 5,000 Paladin (11,19)
   - Dual Naginata, General (5,23); Practice Katana, Swordmaster (1,19); Killer Axe, Hero (1,27); **Friendship Seal**, Paladin (6,26); Beast Killer, Great Knight (7,27); Dual Yumi, Bow Knight (5,27)
   - Ragnarok, Sorcerer (22,20); Bolt Axe (17,23) and Hammer (17,25), Berserkers; Killing Edge, Great Knight (13,19); **Heart Seal**, Bow Knight (12,20)
   - Dual Club (10,21) and Steel Club (10,22), Oni Chieftains; Steel Yumi (21,28) and Illusory Yumi (21,30), Snipers; Mend, Adventurer (23,29); Soldier's Knife, Maid (19,30)
   - Steel Axe, Hero (2,29); Thunder, Dark Knight (7,28); Steel Katana, Swordmaster (3,17); Steel Sword, Dark Knight (11,17)
   - Escaping, or killing the boss early, forfeits the rest.
3. Dragon Vein (7,5), west of the start. It creates a copy of each of your units in the south-east (26-30, 23-27). A unit and its copy share HP, including healing. Azura's copy cannot sing [T].
4. Talks and captures: none.
5. Enemies: 45, 20 of them north [D].
   - North: **no hunters.** Holders: Adventurer (23,4), Dark Knight (29,13), Swordmasters (19,8)(17,9), Heroes (24,15)(22,16), Berserkers (22,12)(20,13), Maid (27,5). The other eleven are triggered.
   - Stepping into (27-30, 4-15) turns everyone in x17-29, y2-16 into hunters.
   - South hunters: Hero (2,29), Dark Knights (7,28)(11,17), Swordmaster (3,17). Holders: both Oni Chieftains, both Snipers, Adventurer, Maid. The rest are triggered.
   - Swordmaster Spd 25. Berserker 52/34, Spd 22. General Def 32, Res 13. Sorcerer Mag 30.
   - Boss, fixed: Dark Knight L9 45/25/17/18/15/15/23/21, Seal Magic, Malefic Aura.
6. Reinforcements, hunters, only after the vein, on the south's west edge (1,21-23) [D]: turns 3 and 12 Paladin and 2 Great Knights; turns 6 and 15 Dark Knight and 2 Sorcerers; turn 9 Berserker and 2 Heroes.
   - Cannot be blocked.
7. Plan: kill the four western guards by turn 2 and use the vein [W]. Nothing in the north chases you, so draw it out in small groups and stay out of the eastern strip until few are left. Then the originals stand safe and heal the copies through shared HP [W]. In the south, meet the four hunters in the south-east corner, then pull the triggered groups one at a time. Keep mounted units from the Beast Killer and armour from the Hammer. Treat a unit and its copy as one life (inf.). Boss last, by turn 20.
8. Mod: only gold drops: boss 10,000, Berserker (17,25) 5,000, Paladin (11,19) 5,000. Boss 50/25/26/22/22/15/25/25, Ragnarok+, Wary Fighter. Breaker skills throughout, Counter on Adventurers, a Wyrmslayer Hero (2,29). Same waiting behaviour.
9. Open: a unit already using a Replicate copy gets none here [W only].

## Chapter 20: Seeds of Doubt (C020)
1. Goal: defeat the boss in the north-west corner (1,1). 12 slots in two groups: south-east (20-23, 25-28) and centre-south (10-13, 24-27) [D].
2. Items [D]:
   - Chests: Wakizashi (23,1) and Dragonstone+ (24,1), north-east; Master Seal (1,10), west; Waterwheel (1,25), south-west
   - Drops: Silver Naginata, boss; Silver Axe, Malig Knight (2,4); Sun Festal, Onmyoji (9,15); Chest Keys from Generals (2,10)(3,25) and Berserker (22,2)
   - Four chests, three keys: bring a Locktouch unit.
3. Dragon Veins: eight moving bridges, reusable, each carrying whoever stands on it [D]. Bridge ends: north-west (2,6)-(6,2); north (12,3)-(10,6); north-east (22,6)-(17,6); east (19,12)-(15,16); centre (10,13)-(10,21); west (5,16)-(2,13); south-west (3,20)-(6,25); south-east (15,26)-(20,20). Each has veins on a fort and at both landings.
4. Talks and captures: none.
5. Enemies: 42 [D].
   - Hunters: General (5,1), Kinshi (2,17), Great Master (11,16), Sorcerer (18,5), Swordmaster (18,8). Walkers are still held up by the bridges (inf.), so the Kinshi comes first.
   - Holders: Falcon Knights (9,1)(11,2)(9,5), Onmyoji (9,15)(10,20), Great Masters (8,18)(13,18). The boss and the three key holders are fixed. The rest are triggered.
   - Master Ninja Spd 27, on the east isle. Swordmaster Spd 26. Falcon Knight Spd 24, Res 25. Sorcerer Mag 32. General Str 32, Def 32, Res 13; one has a Killer Lance (3,23), one a Hammer (5,25).
   - Wane Festals on (9,5) and (8,18) hit from afar. Malig Knights Lunge units off safe tiles.
   - Boss: Kinshi Knight L10 45/22/13/17/18/17/24/19.
6. Reinforcements: none in the original game [D].
7. Plan: hold both start isles for the first turns; only the hunters come. Then clear one isle at a time: call the bridge, let one tank wake the nearest group, and pull back onto your isle. Never send one unit alone across (inf.). Bows for flyers, magic for Generals. Collect the south-west, west and north-east chests before the boss. There is no time pressure.
8. Mod:
   - West chest is a **Beastcrystal**, not a Master Seal. Boss drops a **Secret Book**: 50/27/13/25/29/17/24/25, Winged Shield. Chest Keys still drop; Silver Axe and Sun Festal do not.
   - Going north of row 12 brings, at the end of that enemy phase, 2 Falcon Knights and a Kinshi on each side edge (1 and 24, 21-22). Going north of row 5 brings Malig Knights and Wyvern Lords there. All hunt and none can be blocked. Leave a rear guard.
9. Conflict: one south-west vein is at (3,25) in the data, row 26 on the wiki.

## Chapter 21: Going Forward (C021)
1. Goal: defeat Anthony. 14 slots in the north-east hall (20-26, 1-5) [D].
2. Items [D]:
   - Chests: **Boots** (2,8), north-west; **Arms Scroll** (25,14), east; Aurgelmir (2,24), south-west; Barb Shuriken (26,19) and Master Seal (26,25), Anthony's hall
   - Drops: Silver Lance, General (21,20); Shining Bow and Chest Key, Adventurer (3,8); Chest Keys from Sniper (23,22) and one arriving Maid
   - **Deadline: turn 13.** At the end of turn 12, two Master Ninja thieves enter at (26,8-9). From enemy phase 13 they run for the Master Seal and Aurgelmir, then escape.
3. Dragon Veins (1,15) and (26,15), reusable: swap red and blue rooms. Enemies ending a move in a red room promote; in a blue room they demote. Your units are unaffected.
   - Red at the start: x6-9 y1-4; x1-4 y6-9; x11-16 y6-9; x22-26 y7-10; x6-9 y11-15; x18-20 y11-15; x8-13 y18-21; x21-26 y17-26; x1-8 y24-27
   - Blue: x1-4 y1-4; x11-16 y1-4; x6-9 y6-9; x18-20 y7-9; x1-4 y11-15; x11-16 y11-15; x22-26 y12-15; x9-13 y23-26
   - The start hall has no colour.
4. **Why the wiki gives stat ranges:** the person file holds each generic once, in its promoted class, with one level, no personal growths and flat Lunatic bonuses. The start script demotes those standing in blue rooms, and room colour changes the class again after enemy moves. Stats are rebuilt from the current class. The low figure is the base class, the high one the promoted class. It is the same unit in two states, not a random roll [D].
5. Enemies: 35 [D].
   - Hunters: Merchant (24,19), Sniper (10,26), Sorcerer (14,14), Maid (3,6). Holders: Swordmasters (7,2)(8,7)(2,7)(11,20)(2,20), Maids (3,10)(4,18), Adventurers (3,8)(5,20). The rest are triggered.
   - Demoted to promoted [W]: Sniper Str 21-26, Spd 19-23; Sorcerer Mag 24-32; Berserker Str 25-34; General Def 26-32; Master Ninja Spd 24-27; Swordmaster Spd 24-27
   - Anthony: L25 54/26/4/15/16/0/29/22, at (26,22). Hunts once you enter his hall. Colour does not affect him, only his guards.
6. Reinforcements [D]: turn 5 Swordmaster (13,8); 8 two Masters of Arms (3-4,1); 10 Sniper (7,13); 12 thieves; 15 General (10,19); 16 two Basaras (26,13-14); 20 three Berserkers (1,18-20); 25 Swordmaster and Sniper; 30 Sniper and General. Entering the south-west room (1-7, 23-26): 2 Maids. Entering (17-26, 21-26): 2 Sorcerers (26,21-22). New arrivals stay promoted until they end a move on blue [W].
   - Blockable: the lone arrivals at (13,8) on turns 5 and 25, (7,13) on turns 10, 25 and 30, (10,19) on turns 15 and 30. **Not blockable:** the thieves, the Masters of Arms, Basaras, Berserkers and both room groups.
7. Plan: hold the start hall; attackers pass a blue room and arrive demoted [T]. Wake the triggered rooms next to you one at a time, and fight them from the blue side. Take the east chest. By the end of player turn 12 have a strong group round (26,8-9), but do not stand on those tiles: the thieves cannot be blocked and would only appear beside them. Kill both on turn 13. Then sweep west. Before Anthony, use the east vein so his guards stand on blue; this turns the east room red.
8. Mod: Anthony is a Lost Dragon, 55/32/2/24/26/4/31/24, drops a **Seraph Robe**. Chest (26,25) holds a **Shining Bow**. Only Chest Keys drop from others. No hunters at the start. **Thieves enter at the end of turn 8**; waves on 4, 6, 8, 10, 12, 14, 16, 18, 22; those on 6, 10, 14, 18 and 22 use the three blockable tiles. The Merchants and Sniper in Anthony's hall wake with him. Swordmasters carry Wyrmslayers: guard Corrin.
9. Open: none.

## Chapter 22: Memories (C022)
1. Goal: Corrin seizes Arete's fort on the east edge (24,13). 14 slots on the west side (1-5, 3-9) [D]. Clearing it is one half of Flora's condition.
2. Items [D]:
   - Chests: Beastrune (10,9), Silver Dagger (10,15), Recover (15,12), Excalibur (20,6)
   - Drops: Dragon Spirit, Onmyoji (18,19); Silver Katana, Swordmaster (8,3); Chest Keys, Great Master (9,10) and Falcon Knight (14,12)
   - Four chests, two keys: bring Locktouch.
3. Dragon Veins: 20, each burns nearby thicket. West side: (3,4), (5,6), (3,9), (2,12), (2,15). They open paths for the enemy as well, so burn only the lane you want (inf.). Three sit on forts: (6,14), (16,15), (19,10).
4. Azura has a battle talk with Arete; no effect.
5. Enemies: 34 [D].
   - Hunters, six: Swordmaster (9,2), Sniper (3,19), Spear Master (14,4), Oni Chieftain (21,18), Falcon Knights (14,20)(14,12). All others hold their place.
   - Closest holders: Sniper (7,2), Swordmaster (8,3), Masters of Arms (6,11)(6,13).
   - Master Ninja and Swordmaster Spd 29. Falcon Knight Spd 25, Res 27. Spear Master Str 31, Spd 23. Oni Chieftain Def 29, Res 16.
   - Spy's Yumi Snipers at (19,6) and (9,15) shoot from 3 tiles.
   - Arete, fixed: L10 40/17/24/20/18/12/21/25, Rabbit Spirit, Great Festal, **Silence**.
6. Reinforcements, hunters [D]: Master Ninja on turn 8 (19,10), 12 (16,15), 14 (6,14). **Turns 10 and 18: 2 Basaras on the west edge (1,5-6), behind your start.** Turn 24: a Kinshi at each of the three forts.
   - Blockable: the Master Ninjas and the turn 24 Kinshi, on the forts (19,10), (16,15), (6,14). The Basaras cannot be blocked.
7. Plan: stay outside the marked reach of (7,2), (8,3) and (6,11), and kill the six hunters as they arrive, flyers with bows. Then open one lane and pull holders out in ones and twos with a tank. On turns 10 and 18 keep two fighters near (1,5-6) to kill the Basaras on your next turn; they cannot be blocked. A unit on a captured fort cancels its arrival. Keep healers outside Arete's Silence reach until the killing turn.
8. Mod: chests hold **Beastjewel, Spy's Yumi, Fortify, Excalibur**. Arete L13 50/17/30/25/29/18/22/26, Dragonskin, Purge (range 1-10), drops a **Goddess Icon**. Chest Keys still drop.
   - No hunters on turn 1. Groups start hunting on turn 3 (north-west: two Swordmasters, Sniper), 6 (south-west: Faceless, Sniper, two Spear Masters), 9 (north) and 12 (south-east flyers and Onmyoji), or sooner if you enter their reach.
   - Lost Dragons, 46/29/0/24/25/8/29/22, no EXP, hunters: turns 3, 5, 7 one at (1,11); 9, 11, 13 three, at (1,11), (8,2), (7,19); **from turn 15 three every turn**. They cannot be blocked. Finish by about turn 14.
9. Open: none.

## Chapter 23: Arete Undone (C023)
1. Goal: seize (1,1), north-west corner. Start south-east (17-20, 20-26). Slots: 12 start tiles in the data, 14 on the wiki; use 12.
2. Items [D]:
   - Chests: 10,000 gold (1,12) and Ragnarok (1,15), west isle; Chakram (1,28), south-west isle. **No keys on the map: bring Locktouch.**
   - Drops: Silver Yumi, Sniper (4,3); Spy's Yumi, Sniper (2,12); Swordcatcher, Spear Master (12,20); Silver Shuriken, Master Ninja (16,13); Snake Spirit, Onmyoji (3,5)
3. No Dragon Veins. Five floating blocks shift from turn 2 at the start of your phase and carry everyone on them: (18,4)-(18,11), (14,23)-(14,20), (10,5)-(10,1), (5,13)-(5,19), (4,24)-(10,24) [D].
   - The first links the centre to the north-east. (14,23)-(14,20) links your isle to the centre. From the centre, the north-east dock is the only way to Arete; the north-west and south docks lead to the chests [T].
4. Talks: Ryoma or Corrin with undead Scarlet, Azura with Arete. She cannot be recruited [D].
5. Enemies: 38 [D].
   - Hunters: Scarlet (17,7), Kinshi (15,6), Oni Chieftain (9,13), Basara (8,14), Mechanist (12,1), Great Master (7,1), Sniper (4,3), Swordmaster (2,20). Walkers need a block to reach you; the two flyers do not.
   - Holders: Master of Arms (14,3), Falcon Knight (6,6), Onmyoji (3,5). The rest are triggered.
   - Scarlet: Wyvern Lord L8 39/27/4/20/19/14/29/8, Lunge. Use bows or magic.
   - Swordmaster and Master Ninja Spd 29. Spear Master 48/33. Oni Chieftain Def 31, Res 18.
   - Arete, fixed: L12 44/17/27/21/18/10/23/30, Ragnarok, Fortify, **Enfeeble**. Attack her physically.
6. Reinforcements, hunters [D]: turn 10 Basara (1,6), Master Ninja (2,14); 13 Basara (2,26), Mechanist (2,28); 16 Master Ninja (16,1), Master of Arms (17,14); 19 Merchant (9,16), Master Ninja (11,16); 22 two Falcon Knights (10-11,8).
   - Blockable: all of them, on the tiles listed.
7. Plan: defend the start isle until Scarlet, the Kinshi and the first walkers are dead. Cross to the centre with pairs filling the block, and wake the centre's triggered enemies a few at a time. Then send a small escorted thief group west for three chests while the main group holds the centre. Rejoin before going north-east. Do not leave a lone unit on a block at the end of a turn: it is carried away.
8. Mod: chest (1,15) holds **Mire**. Arete 50/17/32/28/30/20/23/28, drops **Spirit Dust**; no other drops. Undead Scarlet appears only if she died in Chapter 18 (50/31/4/24/26/14/30/15); if she lives, a Malig Knight stands in. Either one and the Kinshi wait until turn 3. The centre and south-west groups now hunt from turn 1, so expect a much larger first wave. Waves on turns 8, 11, 14, 17, 20. Fuga joins afterwards.
9. Settled: 12 slots; the game data has 12 start places, so the wiki's 14 is wrong.

## Chapter 24: Days Lost (C024)
1. Goal: find and defeat Mikoto. 12 slots, south-west corner (1-4, 23-27). Dark map with locked doors [D].
2. Items [D]:
   - Chests: Enfeeble (11,13), middle room; Flame Shuriken (3,2) and Surefire Yumi (2,2), top-left; Lightning (23,10), top right. No Chest Keys: bring Locktouch.
   - **Stealth reward, given at the end if you were never seen: Boots, Master Seal, 10,000 gold.** Missable.
   - Drops: Pursuer, Mikoto; Spy's Shuriken, Master Ninja (23,2); Silver Club, Oni Chieftain (18,1); Door Keys from five patrollers and the trap-room Merchant (7,3)
3. No Dragon Veins. **Doors:** open only blue: (18,21), then (3,12), then the right-hand door (16,2). Red: (21,21), (6,12). The left-hand top door (13,2) is a trap, although Mikoto recommends it. Red and trap doors cut everyone in view to 1 HP.
4. Being seen: a patroller is able to attack one of your units. On Lunatic this is checked during the enemy's moves as well as after its phase. Fighting a patroller or opening a wrong door also counts. After (16,2) opens it no longer matters [D].
5. Enemies [D]:
   - Patrollers are weak and unpromoted, but killing them ends stealth. Once you are seen they hunt.
     - First room: one Samurai loops (14,22)-(9,22)-(9,28)-(23,28)-(23,25)-(21,22)
     - Middle: two Spear Fighters, one on each half
     - Top: two Ninjas, west loop and centre-east loop
   - Boss room, all holders: Mikoto (22,1) L13 46/23/30/21/20/11/22/26, Silver Bow, Wane Festal, Countermagic; 2 Master Ninjas Spd 30, Oni Chieftain, Great Master. They do not leave until someone is in their reach.
6. Reinforcements, at the end of an enemy phase:
   - If seen: one set per room you have opened, seven or eight promoted hunters from the edges. A second set of five or six comes when you enter the far part of that room (script); the wiki says when the first set dies.
   - After (16,2) opens, seen or not: Merchant (20,1) and Master of Arms (21,1), inside the boss room.
   - Cannot be blocked.
7. Plan: leave the army in the start corner, out of the Samurai's loop [W]. Send Corrin paired with a Locktouch unit [W]. Follow each patroller from behind, just outside its marked reach, and check that reach before every end of turn. Take all chests, then open (16,2). From then on stealth is safe: the boss group holds, so bring the whole army up through the opened blue doors before fighting (inf.). Pull the guards to the doorway one or two at a time. Treat the remaining patrollers as normal enemies.
8. Mod: 14 slots. Chests **Silence** (11,13), **Spy's Shuriken**, Surefire Yumi, **Speedwing**. Reward has an **Arms Scroll** instead of the Master Seal. Only fighting a patroller or a red door breaks stealth [M]. The same three rewards can be won by killing the trap room's Oni Chieftain, Onmyoji and Merchant. Mikoto 55/29/31/28/32/11/24/28 is fixed at (23,1), bow range 1-4, still drops Pursuer; two fixed Lost Dragons guard her. Nothing arrives after the last door.
9. Conflict: trigger of the second set (script preferred).

## Chapter 25: Blades Drawn (C025)
1. Goal: defeat Sumeragi. 14 slots, seven in each of two moving rooms: upper-left (1-4, 6-9) and lower-left (1-4, 18-21, Corrin here) [D].
2. Items: no chests. Drops [D]: Hagakure Blade, Sumeragi; Great Festal, Great Master (28,11); Venge Katana, Swordmaster (10,12); Venge Naginata, Spear Master (13,1); Moon Festal, Falcon Knight (27,2); Silver Club, Oni Chieftain (26,2).
3. Rooms and Dragon Veins:
   - Both rooms move right, then back, one stop at a turn from turn 1. They stay if anyone stands in a doorway [T].
   - Upper room exits: (14,5-6) to the north hall, (18,9-10) to the centre. Lower room: (13,17-18) to the centre, (19,21-22) to the south hall.
   - Veins: north (6,1), centre (7,13), south (6,25). All three are needed. The boss room then moves every turn, opening north (26-28, 6-7) first, then south (26-28, 19-20), and so on.
4. Corrin and Ryoma have battle talks with Sumeragi; no effect.
5. Enemies: 39 [D].
   - Hunters: Swordmaster (12,13), Onmyoji (16,14), Master Ninja (8,2), Falcon Knight (27,4), Oni Chieftain (10,24), Kinshi (28,22). Holders: Kinshi (26,22), Spear Masters (19,1)(21,1). Most others are triggered.
   - Six vein guards have no start condition in the data: Master of Arms (8,13), Swordmaster (10,12), Master Ninjas (9,1)(10,2), Oni Chieftain (8,24), Onmyoji (7,25). Treat them as hunters until seen.
   - Master Ninja and Swordmaster Spd 29. Falcon Knight Spd 28, Res 32. Spear Master Str 33. Onmyoji Mag 32.
   - Sumeragi, holder: L14 45/28/8/25/23/10/27/17, Vantage, Astra, ranged Ganglari. With him, triggered: 2 Great Masters, 2 Snipers (Str 28, Spd 26), 2 Masters of Arms.
6. Reinforcements, hunters, at the end of the enemy phase [D]:
   - After entering (7-12, 1-2): 2 Onmyoji and Merchant at (13-15,1), behind you
   - After entering (7-12, 24-25): 2 Master Ninjas and Oni Chieftain at (17-19,25)
   - After the third vein, once each: 2 Mechanists and Basara north-east (29,1-3) on an even turn; 2 Basaras and Mechanist south-east (29,23-25) on an odd turn
   - Cannot be blocked.
7. Plan: balance the two groups, each with a healer, a tank and a Dragon Vein user. The upper group clears the north; the lower clears the centre, then rides on to the south. When you step into a vein approach, leave a tank facing east; the arrivals can be hit first on your next turn. Before the last vein, put everyone outside the reach of the boss room's doors and away from the two eastern corners. When the room opens, step one tank into the Snipers' reach: the escort comes out, Sumeragi stays until someone is close. Magic suits him: Res 17.
8. Mod: Sumeragi 55/30/8/29/35/10/25/23, Vengeance, Countermagic, Vantage, a sword effective on mounted units. Triggered Lost Dragons guard the vein approaches (7,1), (7,25) and (8,13); the central one, (8,13), drops an **Energy Drop**. Great Festal and Hagakure Blade still drop, nothing else. Wyrmslayers appear.
9. Open: how the six vein guards behave.

## Chapter 26: The Vallite King (C026)
1. Goal: defeat **Gunter**. 16 slots, centre-south (10-16, 21-26), Corrin at (13,24). Gunter cannot be deployed: move any item you want off him beforehand [D] (inf.).
2. Items [D]:
   - Chests, west hall north to south: Brave Sword (2,1), Brave Lance (2,10), Brave Axe (3,18), Blessed Bow (2,28)
   - East hall: Nosferatu (24,1), Fortify (24,11), Beaststone+ (24,19), Rescue (24,28)
   - Main hall: Calamity Gate (7,8), Crescent Bow (19,8)
   - Ten chests, **no keys: bring two Locktouch units**, one a side.
   - Drops: Bifrost, Gunter; Ginnungagap, Sorcerer (1,26); Silver Bow, Adventurer (2,6)
3. Dragon Veins freeze the pools that produce reinforcements: north-west (3,5), south-west (2,21), centre-south (13,26), north-east (24,5), south-east (24,24). Ice lasts about 6 player turns by the script, five on Thonky; then freeze again.
   - Corrin and Azura each carry a 3x3 ward for your side: +40 avoid and 20 HP healed. It moves when they end their turn.
4. No talk, support or level changes Gunter's fate. He is freed in the story afterwards.
5. Enemies: 41 [D].
   - Hunters, 13: Generals (11,15)(15,4)(2,2), Paladins (23,6)(25,6)(24,7), Bow Knights (4,10)(5,12), Dark Knight (9,17), Wyvern Lords (6,4)(20,4), Sorcerer (1,26), Hero (23,27).
   - All others hold. Nearest to you: Dark Knight (17,17), General (11,13), Wyvern Lord (13,14).
   - **Stepping into the main hall's north part (6-20, 1-8) makes all of them hunt.**
   - Berserker 61/40, Spd 26. General Str 38, Def 39, Res 18. Hero Str 30, Spd 26. Adventurer Spd 29, Res 32. Sorcerer Mag 35. Wyvern Lord Def 34, Res 11.
   - Gunter, fixed on the throne (13,4): Great Knight L15 47/27/5/23/17/13/27/22, Dragonskin (half damage), status staves fail. Weak to Beast Killer and Armorslayer.
6. Reinforcements, hunters, endless, four at a time unless that pool is frozen [D]: turn 6 Great Knights north-west; **8 Malig Knights centre-south, at your start**; 10 Heroes south-east; 12 Sorcerers south-west; 14 Berserkers north-east; then the cycle repeats every 10 turns.
   - Blockable too, enemy by enemy, on the four tiles of each pool: (2-3,4-5), (13-14,26-27), (24-25,23-24), (1-2,20-21), (24-25,4-5). Freezing is simpler, as it stops all four.
7. Plan: form a ring round Corrin and Azura and fight inside both wards until the 13 hunters are dead. Freeze (13,26) by player turn 8. Then clear one side hall at a time with a thief and a vein user, waking holders singly, and freeze each pool no later than the player turn its wave is due. Stay out of the main hall's north until all side chests are open and the side halls are empty. The two main-hall chests at row 8 are inside the trigger area, so take them last. Finish Gunter with Beast Killers or Armorslayers.
8. Mod:
   - Chests changed: (2,28) **10,000 gold**, (24,1) **Dracoshield**, (24,11) **Freeze**, (24,19) **Beastcore**, (7,8) **Dragon Spirit**
   - Gunter 60/35/5/28/26/13/30/24, Abyss Lance (range 1-3), Armor Shield and Beast Shield, so effective weapons gain nothing. Only Bifrost drops. 45 enemies, with 4 triggered Lost Dragons by the throne. Bow Knights and two Wyvern Lords start on turn 5. Reinforcements give no EXP. Scarlet, if alive, has a battle talk with him.
9. Open: whether Gunter can be deployed again in Chapter 27. The script sets the block and no later script lifts it [D]; the wiki is silent. Assume he is gone. (Settled 2026-12-25: the program lifts it at the end of Chapter 26, code 419bc4.)

## Chapter 27: Hear My Cry (C027)
1. Goal: defeat Anankos's mask. 16 slots in the middle of the hall (11-15, 12-22), Corrin (13,16) [D]. Corrin's sword becomes the **Omega Yato** before preparations. **Last save of the original game is on this preparation screen**; the Endgame follows directly [W]. Pack for two maps.
2. Items: none beyond the Omega Yato.
3. Dragon Veins: 17, one at each pool. Using one removes the pool, stops its reinforcements and leaves a healing area [D].
   - Four corner pools (four enemies each): north-west (3,5), south-west (2,21), north-east (24,5), south-east (24,24)
   - Thirteen single pools in the hall: (6,6), (7,8), (11,8), (14,10), (16,6), (18,5), (19,8), (20,11), (8,12), (6,14), (19,14), (7,18), (20,18)
   - Conflict: the wiki gives the south-west vein as (2,20).
4. Corrin has a battle talk; no effect.
5. Enemies: 29 [D].
   - Hunters, 16: every Paladin, Great Knight, Bow Knight, Dark Knight, Malig Knight, Wyvern Lord, Hero and Berserker (two each).
   - Holders: Generals (12,5)(13,7)(14,5), Sorcerers (9,6)(17,6)(19,3), Adventurers (12,9)(16,9)(3,20)(23,19), Maids (3,23)(23,22).
   - Anankos, fixed at (13,1): L37 80/27/15/24/24/18/26/18, Dragonskin, status staves fail.
   - Generals Def 40, Res 19. Sorcerers Mag 35. Berserkers Str 40, Spd 27. Heroes Spd 27. Adventurers Spd 29, Silver Bow. Wyvern Lords and Malig Knights Lunge.
6. Reinforcements from turn 9, hunters, every third turn, endless in a 15-turn cycle, each only while its pool remains [D]:
   - 9: south-west four, plus (8,12)
   - 12: south-east four, plus (14,10), (20,18)
   - 15: seven singles, northern pools
   - 18: north-west four, plus (6,14)
   - 21: north-east four, plus (7,18), (19,14)
   - Blockable too: a unit on a pool tile cancels the enemy due there. Corner pools have four tiles: (2-3,4-5), (1-2,20-21), (24-25,4-5), (24-25,23-24).
7. Plan: gather in the south-centre round two or three used pools and break the 16 hunters there; you have until turn 9 before more arrive. Use the south-west pool by player turn 9 and the south-east by turn 12, or be out of their way. Then walk north closing pools and pull the holders singly, Generals with magic. Corrin needs Spd 24 and about 53 attack (Omega Yato equipped) to finish Anankos in two rounds; the Yato adds 5 speed on top [W]. Tonics, Azura's song and a pair-up partner help. Save strong staves and unused tonics for the Endgame; tonics taken here run out before it [W, from the matching Birthright map].
8. Mod: 16 starts in the south (11-16, 25-28), 45 enemies. Anankos L40 80/30/15/26/28/18/31/24, Wary Fighter (no one doubles), Strong Riposte.
   - Hunters on turn 1: six riders and flyers just north of you (8-9, 22-23) and (18-19, 22-23). Next groups start on turn 3 (row 13-15, both sides), 5 (centre, with a Lost Dragon) and 7 (9-10 and 17, 10-12).
   - Lost Dragons 56/33/0/29/30/10/33/25: two by Anankos hold, two at (7,19) and (20,19) are fixed.
   - Four fixed Priestesses in the corners, (1,1), (25,1), (1,24), (25,28), heal Anankos from afar.
   - **Reinforcements every second turn from turn 6**, 10-turn cycle, no EXP. Vein tiles unchanged.
9. Open: none beyond the vein tile.

## Endgame: Anankos (C028)
1. Goal: destroy both claws, then the head, then the core; the core's fall wins the game [D]. 13 slots (6-14, 13-19), Corrin (10,17). No save, castle or supports [D][W]. Any death means Chapter 27 again.
2. Items: none, and nothing carries over. Use everything.
3. No Dragon Veins.
4. Talks: story only.
5. Boss parts, all fixed [D]:
   - Two claws (5,6) and (15,6): 63/29/16/22/22/19/27/19
   - Head (10,11), when both claws are gone: 80/33/20/26/26/23/31/23
   - Core (10,11), after the head: 80/38/25/31/31/28/36/28. Its breath is magical with longer reach [W].
   - All have Dragonskin. Head and core do not act on the turn they appear [W]. Anankos does not double [W].
   - To double them Corrin needs Spd 22, 26 and 31 before the Omega Yato's +5 [W].
6. Reinforcements, all hunters, endless [D].
   - **At the start of your turn 1**, so they act in that enemy phase: eight in a ring: General (5,8), Berserker (1,12), Sorcerer (1,16), Adventurer (5,20), Paladin (15,20), Dark Knight (19,16), Wyvern Lord (19,12), Bow Knight (15,8)
   - Afterwards, at the end of each enemy phase: up to two fallen ones return [W], never more than eight at once
   - Head phase: they come from the north corners (1-2,4-6) and (18-19,4-6): Spear Master, Master of Arms, Master Ninja Spd 33, Oni Chieftain, Swordmaster Spd 33, Sniper, Falcon Knight, Onmyoji
   - Core phase, same corners: Hero, Great Knight, Dark Knight, Malig Knight; Mechanist, Merchant, Great Master, Basara
   - Blockable: every ordinary enemy, on its own tile. Claw phase: the eight ring tiles above. Head and core phases: (1,4), (2,4), (1,5), (1,6), (18,4), (19,4), (19,5), (19,6). The head and core themselves cannot be blocked.
7. Plan: turn 1, kill the near four (Sorcerer, Adventurer, Paladin, Dark Knight), send mounted units at Berserker and Wyvern Lord, and Freeze the General and Bow Knight, who stand within claw reach [W]. After that at most two arrive a turn, and you always strike them first: stand pairs on the arrival tiles to cancel them, or beside them to earn the EXP. Corrin takes one claw, a royal weapon user the other. Attack Anankos only at high HP with a full guard gauge, and heal by Physic; few units survive two hits [W]. **Finish the head on your own phase**, so everyone gets a free turn. For the core use high-Resistance units.
8. Mod: 16 slots. Claws 70/31/16/28/31/19/32/26; left has Quick Draw, right has Counter and Countermagic, which return damage. Head 80/34/20/31/34/23/34/30. Core 99/38/36/34/37/28/38/34 with Vantage. **On Lunatic four Lost Dragons** (56/33, Spd 30) start at (3,10), (17,10), (3,18), (17,18) and new ones come each turn unless one of your units stands on that tile [D][M]: holding those four tiles is the main defence. Each new phase brings a full ring of eight, now spread down both sides and blockable at (2,4), (1,9), (1,15), (2,20), (18,20), (19,15), (19,9), (18,4). Save and Back appear to be allowed on the preparation screen (see top).
9. Open: that mod save option on Revelation.

## Invasion 1: Castle (CY01)
1. Goal: rout, while holding your throne. Loss: throne seized, Corrin falls while deployed, or army gone. Optional; opens after Chapter 8 [W]. Up to 10 units; Corrin is not required. **Deaths are permanent here in Classic** [W].
2. Items: none [D].
3. No Dragon Veins. Your castle layout is the map; up to 7 helpers built there may fight [W].
4. Talks and captures: none known.
5. Enemies: 11. All make for your throne or buildings once started [D].
   - East (29,8-12), from turn 1: Ninja L6 (Spd 11), Samurai L7 (Spd 14), Diviner (Mag 15)
   - West (1,8-12), from turn 2: Archer, 2 Oni Savages (Str 17, Def 13)
   - South (13-17,24-25): one Sky Knight from turn 1; Sky Knight, 2 Spear Fighters and boss from turn 4. Boss: Samurai L10 37/16/0/15/13/15/8/6
6. Reinforcements: none.
7. Plan: stay by the throne. East arrives first, then west, then south, so beat each in turn. Magic for the Oni, bows for the flyers.
8. Mod: boss drops **5,000 gold**; Spd 18, Vantage, Wyrmslayer. Sky Knights carry Beast Killers; both start on turn 1.
9. Open: none.

## Invasion 2: Castle (CY02)
1. Goal and rules as Invasion 1. Opens after Chapter 17 [W].
2. Items: none [D].
3. No Dragon Veins; own castle.
4. Talks and captures: none known.
5. Enemies: 20 promoted [D].
   - West, from turn 1: 2 Snipers, 2 Great Masters. East, from turn 1: 2 Adventurers, 2 Heroes.
   - South, from turn 1: Berserker 45/26, 2 Strategists, a Sorcerer. Turn 4: Sorcerer, 2 Generals (Def 27, Res 12). Turn 6: 2 Bow Knights, 2 Great Knights and the boss.
   - Boss: Paladin L6 43/23/1/17/17/17/22/18, Javelin.
   - Fastest: Adventurers Spd 21. Sorcerers Mag 27.
6. Reinforcements, 12 bodies in all [D]: turns 3 and 6 Great Master and Master Ninja, west; 4 and 7 Hero and Berserker, east; 5 two Great Knights and two Sorcerers, south. They act from the turn after.
   - Cannot be blocked.
7. Plan: hold a tight ring by the throne with tanks west and east and mages inside. The two sides meet you first, the heavy south later. Do not chase.
8. Mod: boss drops **5,000 gold**. Heroes have Counter: hit them from range. All a level or so stronger.
9. Conflict: the wiki lists 10 reinforcements and omits the Berserker; the data has him in both eastern waves. He is placed at (30,10), outside the playable columns, so he may not appear in the original game (inf.). The mod moves him to (29,10).

## Invasion 3: Castle (CY03)
1. Goal and rules as Invasion 1. Opens after Chapter 26 [W], so play it before starting Chapter 27.
2. Items: none [D].
3. No Dragon Veins; own castle.
4. Talks and captures: none known.
5. Enemies: 20 [D].
   - East, from turn 1: 2 Kinshi Knights, 2 Oni Chieftains (Str 33, Def 33, Res 20), Master of Arms
   - South: 2 Swordmasters (Spd 32) from turn 1; 2 Spear Masters (Str 33) and 2 Master Ninjas (Spd 31) from turn 5; Sniper turn 7; Sniper, Mechanist and boss turn 8
   - West, from turn 3: 2 Dark Knights, 2 Maids, Malig Knight
   - Boss: Basara L15 43/21/15/24/18/15/25/21, Seal Defense
6. Reinforcements, 12 in all, acting from the turn after [D]: turn 6 Malig Knight, Dark Knight, 2 Maids, west; 9 two Masters of Arms, Kinshi, Oni Chieftain, east; 11 Onmyoji, Swordmaster, Spear Master, Sniper, south.
   - Cannot be blocked.
7. Plan: same ring by the throne. Break the eastern group first, turn west for the riders, then face south. Pair up fully against Swordmasters and Master Ninjas.
8. Mod: boss drops **10,000 gold and a Divinestone**, 60/31/28/26/28/15/29/27, waits until turn 10. Others about level 19. West starts on turn 1, southern spears and ninjas on turn 3, waves on 5, 6 and 9. With the mod this map is part of item completion.
9. Open: none.

## Coverage check
Checked against the digests. "None" means the digest shows no such entry.
- C018: 7 drops. No chests, gifts, gold. Leaves: Scarlet (mod: conditional).
- C019: 25 drops, 3 of them gold. No chests.
- C020: 4 chests, 6 drops (3 are Chest Keys).
- C021: 5 chests; drops: Silver Lance, Shining Bow, 3 Chest Keys.
- C022: 4 chests, 4 drops.
- C023: 3 chests (one is 10,000 gold), 5 drops.
- C024: 4 chests; 3 stealth gifts (Boots, Master Seal, 10,000 gold); Pursuer, Spy's Shuriken, Silver Club, 6 Door Keys.
- C025: 6 drops. No chests.
- C026: 10 chests, 3 drops.
- C027: Omega Yato (story). No chests or drops.
- C028: none.
- CY01, CY02, CY03: none in the original game; mod boss drops 5,000 gold, 5,000 gold, and 10,000 gold with a Divinestone.
- Villages: none on any of these maps.
- Joining units: none on the maps; Fuga and Flora through the castle.
