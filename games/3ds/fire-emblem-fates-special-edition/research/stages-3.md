# Birthright Chapters 22 to 28 and the castle invasions: map notes

Same conventions as `stages-2.md`: y counts down (low y = north), stats HP/Str/Mag/Skl/Spd/Lck/Def/Res, bare, Lunatic. Scripted reinforcements appear at the **end** of the enemy phase of the stated turn and first act one enemy phase later. "Hunts" = comes for you; "holds" = keeps its place, steps out only to hit a target in reach, never follows; "wakes" = waits for someone in reach, then hunts; "still" = never leaves its tile; "turn n" groups also wake early if reached; (inf.) = my inference.

## Last chance to save, shop and change the army

| Moment | Original game | With the mod |
|---|---|---|
| After Chapter 26 | Normal save and castle | Same |
| Chapter 27 preparations | **Save works, castle works. This is the last of both.** [W][T] | Save and castle work |
| Between Chapter 27 and the Endgame | No save prompt, no castle, no other maps [W][T] | No save prompt, not sent to the castle [M] |
| Endgame preparations | The preparation screen appears, but **saving, returning to the castle and reading supports are switched off** [D][W] | **Saving and returning to the castle work from this screen** [M][D] |

- The Endgame script calls one function that disables "save and back" on the preparation screen; the mod removes that call. This settles the point from the game's own data.
- Changing units: the Endgame has its own 16 deployment slots and preparation screen, so units, order, pairs, held items and convoy can still be changed there from what the army already owns. The script blocks only save and return. (That the swap menu itself stays open is read from the script and the mod author's wording, not seen on screen.)
- Therefore, in the original: **a death in the Endgame costs Chapter 27 as well.** Before Chapter 27: buy all weapons, staves and tonics for two maps (tonics drunk in 27 wear off before the Endgame [W]), finish every paralogue, child, support and the third invasion, spend stat boosters, and save on the preparation screen.

## Chapter 22: Hidden Capital (A022)

1. **Goal**: rout. 15 slots, Corrin forced. Start surrounded in the middle of the plaza (x11-15, y15-19). **Shura** (Adventurer L10, 34/20/11/23/27/15/14/24, Locktouch) joins by himself after the map. Yukimura (Mechanist L10) unlocks on reaching Chapter 23: raise any Puppet to level 3, fight one battle, meet him in the castle [W].
2. **Drops** (no chests) [D]: Dracoshield (Berserker, 18,9); Venge Club (Berserker, north, 10,3); Bloom Festal (Maid, south-west, 8,23); 5000G (Adventurer, west, 2,12); Dragon Spirit (Dark Mage, south, 13,22); Silver Shuriken (Maid, north, 13,5); 3000G (Outlaw, east, 25,11).
3. **Dragon Veins**: four at the plaza's inner corners (10,10; 16,10; 10,15; 16,15), one use each. Each fully heals **everyone** in the plaza, enemies too [D][T]. Use one straight after your own phase has cleared the plaza.
4. **Talks/captures**: none. Shura is the boss and joins anyway.
5. **Enemies**: 45. Berserkers 51/29/0/21/22/4/13/6. Sorcerers Mag 26, Spd 17. Fighters Str 20, Spd 15. Shura L8 40/22/19/23/29/14/16/28 on the north gate (13,1). Five Maids with Fortify stand north. Turn 1: the west, east and south groups and four Dark Mages from the north corners hunt. Holding for the whole map: the southern trio and its mage, the 5000G Adventurer (2,12), the 3000G Outlaw (25,11) and the five Maids. **The north force (Shura, four Berserkers, four Fighters, four Adventurers) waits until T7 or until reached, then walks to fixed posts along the plaza's north edge and up the road; it does not chase further.** Ballistas north (9,5; 17,5), a Launcher south-west (9,22), a Fire Orb south-east (17,22), range 3-8.
6. **Reinforcements** (end of enemy phase): T2, T4 two Maids at the south corners, which hold there. T3, T5 one Sorcerer and two Dark Mages from the south, which hunt. T7 four pairs at the plaza's north corners and road, which hold until reached. None after.
7. **Safe plan (inf.)**: do not go north before the sides are dead. T1-3 form a square with paired tanks on the four faces and healers inside; Ryoma holds one side alone. T4-6 clear the south and take its Launcher and Fire Orb. Be back in formation by T7 with a vein in hand. The north force stops at its posts, so keep the southern half of the plaza, let it settle, and bait it one or two at a time, killing Berserkers from range 2 or with swords.
8. **Mod**: drops only Dracoshield (18,9), Brave Axe (10,3), Mire (Sorcerer 13,22). Shura L13 50/26/24/26/32, Killer Bow, Point Blank. Southern groups are upgraded to Berserkers and Sorcerers. The southern mages and the side Adventurers hunt from T7, the T7 pairs hunt at once, the T2 and T4 Maids hunt too, and Shura hunts once reached: hold the square through T9. Shura joins with a Killer Bow. Yukimura joins at once, no building needed.
9. **Conflict**: Thonky says beating the boss ends the map; script and wiki say rout, so rout.

## Chapter 23: Camilla (A023)

1. **Goal**: rout. 15 slots, Corrin forced. Start south-east (x24-29, y21-25).
2. **Drops** (no chests) [D]: Dragonstone+ (Camilla, 3,1); Talisman (Beruka, 5,2); Moon Festal (Dark Knight, south-west, 4,24); 10000G (Strategist, west, 4,16); Sun Festal (Wyvern Lord, centre, 17,10).
3. **Dragon Veins are Camilla's**: each enemy phase she burns whichever of the three north-south canals holds most of your units, for 10 damage (never lethal). The fire also burns the crates and opens side routes. It stops when she starts moving.
4. **Talk**: Corrin with Effie (20,7) or Arthur (16,12) turns **both** into green allies if both live [D]. They do not join. No sourced capture worth having.
5. **Enemies**: 42. Camilla Malig Knight L12 43/21/20/17/19/12/18/15, Bowbreaker, Tomebreaker. Beruka Wyvern Lord L9 paired with Selena. Paladins 44/21, Spd 19, Def 21. Great Knights Def 26, Res 12. Wyvern Lords Def 26, Res 9. Bow Knights Spd 23. Turn 1: the south-west cavalry, the three groups of the centre canal (north, middle, south) and a Wyvern Lord from the north-east hunt. Turn 2: the group due north of you. Beruka with Selena, Arthur and Effie wake when reached. The other mages and fliers, Camilla included, hold until the corner is entered.
6. **Reinforcements** (end of enemy phase): T5, T6 a Dark Knight (upper east passage) and a Paladin (30,22, **right beside your start**). T7-T10 two Wyvern Lords (north centre) and two Malig Knights (south centre) every turn. T11, T12 two Sorcerers (west). **Entering the north-west corner brings four fliers and a Sorcerer at once, in your own phase, and Camilla's whole circle charges.**
7. **Safe plan (inf.)**: hold the one-tile alleys beside the start, keeping few units in the canal itself so the fire hits little. For the talk, let Arthur or Effie wake on a sturdy unit and come to Corrin; do not kill either first. T1-4 break the charges with magic and Beast Killers. Keep a tank on the east passage mouth for T5-6. Move to the centre canal by T7 with archers to shoot down T7-10. After T10 clear the west and collect the drops. Send the bait in last, then fight the five new arrivals at your line. Kill Camilla with swords, shuriken or lances, never bows or tomes.
8. **Mod**: **defeat Camilla** (55/30/28/27/28/12/28/25; no longer weak to bows). 32 enemies. Drops Dragonstone+, Talisman, Moon Festal, 10000G and Selena's Crescent Bow; no Sun Festal. Corrin's talk with Effie or Arthur also hands over a **Bifrost** staff: missable. Endless Faceless from T7 near the east passages. The corner ambush arrives at the end of the enemy phase.
9. **Conflict**: mod notes credit Elise with the talk; the script attaches the staff to Corrin's talk. Script used.

## Chapter 24: Tears of a Dragon (A024)

1. **Goal**: defeat Hans. 15 slots, Corrin forced. Start just south of the central statue (x10-16, y19-21), in a round hall with bridges north, west, east and south.
2. **Drops** (no chests) [D]: Chakram (Hans, 13,1); Venge Naginata (General, south bridge, 13,26); 10000G (Sorcerer, far south end, 13,30); Wyrmslayer (Hero, east bridge, 22,14). Three are away from Hans and lost if he dies first.
3. **Dragon Veins**: south-west (7,21), south-east (19,21), west (10,15) and east (16,15) of the statue. Each slows fliers in its own corner of the map: use a corner's vein the turn before its fliers come.
4. **Talks/captures**: none.
5. **Enemies**: 34. Hans L13 70/34/0/23/24/1/18/10, Gamble, Pavise, Brave Axe, still at the north end. Berserkers 55/32, Spd 24, Def 15, Res 7. Generals Def 31, Res 15, Spd 10. Great Knights Def 28, Res 13. Sorcerers Mag 28, Spd 18, Res 23. Heroes 47/22, Spd 23. Turn 1: three Heroes, a Berserker and a Sorcerer from the west; a Berserker and Sorcerer from the east; three Great Knights from the north, two from the south. The other 21 hold and never follow, so the four General groups and the mages can be baited in turn. Fire Orbs (range 3-10, 25 Mt): south bridge, and either side of the north entrance.
6. **Reinforcements** (end of enemy phase): T3 and T5 two Berserkers (north), three Heroes (west), four Wyvern Lords (south-west). T4 three Sorcerers (east), three Great Knights (south). T7 four Malig Knights (south-east). T8 three Heroes, three Sorcerers. T9, T11 two Berserkers, four Malig Knights (south-east). T10, T12 Heroes, Sorcerers, four Wyvern Lords (north-east). T13-T20 four fliers every turn, alternating north-west and north-east. They stop after T20.
7. **Safe plan (inf.)**: use the statue as your north wall. T1-2 kill the western and eastern movers. T3 strike the three still-waiting southern Generals with magic and take the Venge Naginata, then the 10000G by T4 before the Great Knights arrive. Take the Hero with the Wyrmslayer by drawing the eastern three together. Hold the south arc through T5, archers on the south-west side. From T6 move north past the statue, bait the two General pairs, and cross the bridge. Hans cannot move, holds range 1-2: finish him by T8-9 with magic (Res 10) or swords in one phase.
8. **Mod**: beat Hans **and** last 15 turns; the map ends at the end of turn 15 if he is already dead, otherwise when he falls later. Hans 65/38/0/30/30/14/26/22, paired, starts walking on T16 and drops Aurgelmir. Holders advance on fixed turns: Berserkers and Great Knights T3, south Generals T5, east Heroes T8, north Generals T10, Sorcerers T18. Waves are about half size but Spd +4. Drops: Brave Lance (General 13,26), 10000G, Wyrmslayer, Aurgelmir. Plan: defend one bridge mouth for 15 turns, then take Hans as he comes.
9. **Conflict**: the wiki says provoking one of the three eastern Heroes sets the others moving; their data has a plain hold order. Bait them as if all three may come.

## Chapter 25: Traitor Revealed (A025)

1. **Goal**: defeat Iago. 15 slots, Corrin forced. Start at the south edge, centre (x10-16, y28-30).
2. **Chests** [D]: north-west room, Pursuer (4,7) and Great Festal (5,7); north-east room, Boots (21,7) and Waterwheel (22,7). No thieves. **Four chests, three keys**: bring a Locktouch unit.
   **Drops**: Hagakure Blade (Iago); 10000G (Strategist 14,6); Sun Festal (Berserker, plaza, 15,13); Chest Keys (Sorcerers at 7,6; 7,12; 19,10).
3. **Dragon Vein**: south edge of the central plaza (13,16), one use. Strips all equipment from every enemy standing in the plaza (x7-19, y12-16) [D][W]. **It may also destroy the Sun Festal and one Chest Key carried there (inf.): kill those two first, or skip it.**
4. **Talks/captures**: none. Leo and Elise appear only in the closing scenes.
5. **Enemies**: 48. Iago L15 50/2/34/24/22/21/22/28, Vengeance, Bowbreaker, still at the top (13,3), with a rock-throwing Stoneborn, a General and an **Entrap** Strategist beside him. Three more Strategists have Entrap. Generals Def 32, Res 16, Spd 10. Heroes Spd 25. Berserkers Str 33, Spd 26. Great Knights Def 29. Turn 1: six riders from the west and six from the east along your own starting corridor, plus one Sorcerer and one Maid from the far north. The three southern Generals, their Strategist and Iago's inner guard are still. All others hold and never follow.
6. **Reinforcements** (end of enemy phase): the west six again T1, T3, T5; the east six T2, T4. T5, T7 a Sorcerer and Hero in the north-west chest room, two Berserkers and two Generals at the top. T6, T8 two Maids in the north-east room. T9, T11 the four at the top again. None later.
7. **Safe plan (inf.)**: spend T1-6 in the start corridor. Two paired tanks close the west side and two the east, healers and archers between; Beast Killers and magic. Nobody steps north: the three Generals and their Strategist never leave their tiles, though the Strategist's Entrap reaches far, so keep fragile units out of it. After T6 clear the side halls, west then east, for the chests. Come into the plaza from both stairs, kill the key Sorcerer and Sun Festal Berserker, then use the vein on what is left. Kill Entrap staves first at the top; take Iago in one phase with physical attacks, not bows.
8. **Mod**: **no Dragon Vein.** 45 enemies. Iago L18 50/2/35/29/28/21/24/30 with Enfeeble, paired with a Counter and Countermagic Faceless; drops Excalibur (no Hagakure Blade here, no Sun Festal). Waves are half size. Southern side groups come on T5 and the southern Generals at once. A still Maid with Enfeeble guards each chest room. Expect the three southern Generals in your line from T1-2 and fight with the south wall behind you.
9. **Conflict**: Thonky lists an Arms Scroll in the north-west; the script gives Great Festal on every difficulty. Script used.

## Chapter 26: Xander (A026)

1. **Goal**: defeat Xander. 16 slots. Corrin starts alone inside the duel room (12,11), **not paired**; everyone else starts in the south (x13-17, y17-20). Corrin cannot pair before turn 1 begins.
2. **Drops** [D]: Sun Festal (Maid, south-east corner, 27,20). No chests. Lost if Xander dies first.
3. **Dragon Veins**: none.
4. **Talks/captures**: none.
5. **Enemies**: 46. Xander L18 60/23/4/27/15/20/23/17, Siegfried, Aegis, stands at the room's east side (18,11) until attacked or T8. Laslow and four Heroes (north-west) march T3; Peri and four Great Knights (north-east) T4; four more Great Knights T2. Turn 1: four Bow Knights (north-west), three Malig Knights (south-west), three Dark Knights beside your start. T7: southern Heroes, Berserkers, Maids and Generals. Three Generals north of your start never move; the middle one blocks the south door (15,13). Every timed group wakes early if you enter its reach. On T8 the two northern Strategists run for an exit.
6. **Reinforcements**: none [D][W].
7. **Safe plan (inf.)**: Xander does not act before T8 if left alone, so Corrin simply waits out of his reach in the west of the room. T1-2 kill the Dark Knights and Malig Knights with the south group. T3-6 hold the southern corridor against Laslow's and Peri's groups; then the southern corners when they move at T7, taking the Sun Festal. Meanwhile kill the middle General, open the door with Locktouch and bring in mages. Finish Xander by T7 with magic (Res 17, Spd 15), Bolt Naginata or Beast Killer. A one-turn finish is easy but forfeits the Sun Festal: get it first.
8. **Mod**: reworked. Xander 60/34/4/32/30/20/32/30 attacks Corrin from T1 but always leaves at least 1 HP; the room's floor heals. The **south door cannot be opened**, so Corrin duels alone. Only his hit combined with another enemy's can kill. Two enemies from alternating corners arrive T5-T12. On T25 the northern General opens the north door for Wyrmslayer Heroes: win before that. Drops: Beastcore (Xander), a Dracoshield as well if Corrin lands the kill, Hagakure Blade (Laslow, 7,3), Chakram (Peri, 23,3), Door Key (General 15,5). Laslow and Peri wait until T25, so go and beat them first.
9. **After**: the third castle invasion unlocks. Do it before Chapter 27.

## Chapter 27: King Garon (A027)

1. **Goal**: defeat Garon. 16 slots, Corrin forced. Start at the south wall (x11-15, y27-30). Corrin's sword becomes the Blazing Yato before preparations. **Last save and last castle visit** (table above).
2. **Items**: no drops, chests or gold.
3. **Dragon Veins**: none.
4. **Talks/captures**: none.
5. **Enemies**: 49, no reinforcements. Garon L40 73/33/16/28/20/22/28/26, Dragonskin, Draconic Hex, on the throne (13,7), which heals him. **He is still**: he never leaves it, and strikes only what stands in weapon range. Beside him: a still General (Counter, Pavise, Aegis), a Sorcerer (Vantage, Lifetaker), a Maid (Countermagic, Recover, Fortify). Turn 1: four Berserkers from the south-west alcove (Str 35, Spd 27) and four Heroes from the south-east (Spd 27). T2 eight Bow Knights from the mid-side alcoves. T3 five Malig Knights (north-west). T4 and T6 two **Entrap** Strategists. T5 five Dark Knights (north-east). Holding for good, never following: three Generals north of the start, three more before the throne, four Great Knights, four Wyvern Lords, three Counter Berserkers in the centre (12-14,16), each with a different breaker.
6. **Reinforcements**: none.
7. **Safe plan (inf.)**: keep to the south wall, whole army paired, outside the three Generals' reach. T1 set one strong pair toward each alcove: a sword user against the Berserkers, a lance or shuriken user against the Heroes. T2-3 the Bow Knights arrive, T4-5 the Malig Knights: archers and mages behind the line. Keep only sturdy units within Entrap range. After T7 everything left is waiting: bait Generals, Great Knights, Wyvern Lords and Berserkers one group at a time, hitting the Counter Berserkers from range 2. Spy's Shuriken or Spy's Yumi can kill Garon's General and Maid without reply [W]. Then all-in on Garon. Heal fully and keep weapon uses for the Endgame.
8. **Mod**: 41 enemies. Garon 70/35/20/28/32/22/30/26 adds Vantage and Strong Riposte. The three southern Generals **advance on T1**, and both Strategists come on T4, the Dark Knights on T3. All Spd up about 4. You can still use the castle after this map, from the Endgame preparations.
9. **Conflicts**: none.

## Endgame: Dawn Breaks (A028)

1. **Goal**: defeat the Blight Dragon Garon. 16 slots, Corrin forced. Start in the middle (x10-17, y16-24). **No save, no castle** in the original; units and items can still be arranged.
2. **Items**: none. Nothing gained here carries over. After the credits the game offers to register five units as Einherjar [T].
3. **Dragon Veins are Garon's**: around him at 12,11 (T4), 14,11 (T5), 14,9 (T7), 12,9 (T8). Each blights a quarter of the hall: 10 damage as the enemy phase begins, on both sides, and Garon heals from it.
4. **Talks/captures**: none.
5. **Enemies**: 50. Garon L40 80/28/26/25/32/22/30/30, Dark Breath, Dragonskin, at 13,9; does not attack before about T8-9. General in front (13,11): 59 HP, Def 37, Res 19, Spd 12. Turn 1: Great Knights from the south, Bow Knights from the south-east, a Berserker, Malig Knights from the north, Wyvern Lords from the north corners. T2 Dark Knights (south-west). T4-5 more from both lower corners. The rest hold and never follow, including the General in front of Garon. Heroes Spd 28, Berserkers Str 37 Spd 29.
   **Entering the 3x3 block round Garon (12-14, 9-11) before T9 makes him and every enemy charge**, though he then uses no more veins.
6. **Reinforcements** (end of enemy phase) from the glowing sigils at the edges, **endless on Lunatic**: from T5, three on odd turns (west, south-west, south); from T6 three on even turns (east, south-east, south); from T7 two more on odd turns (north-east, east); from T8 three more on even turns (north-west, north, west).
7. **Safe plan (inf.)**: this map rewards speed. T1 pull everyone into the neck of the hall just south of Garon, paired, ranged units inside; kill whatever is adjacent. T2 heal, and remove the General at 13,11 with magic or a hammer from outside the block. T3 all-in: a debuff first (he is open to the Hexing Rod [W]), then Corrin with the Blazing Yato, Ryoma, Takumi and the mages, Azura repeating the best hitter. Start only if the previewed damage kills him that phase; otherwise hold one turn more, but not past T5.
8. **Mod**: full rework. Start at the bottom in three groups (south centre, south-west, south-east). 45 enemies, coming in waves at T1, T2, T4, T6. Garon 80/30/26/30/36/22/34/32, Vantage, Heartseeker, immune to status, so no Hexing Rod. Veins T8, T12, T16, T20. Waves cycle over four turns from T5. Only enemies cross sigils. Five still Maids carry **Entrap**. **Save from the preparation screen first.** Plan: join the three groups at the south centre on T1-2, break the waves, advance behind them after T6, and avoid ending in Entrap range with anyone frail.
9. **Conflict**: script lists the first sigil wave from turn 4 but only on odd turns, so it starts T5, matching the wiki. Thonky says Wyrmslayers do little to Garon.

## Castle invasion 1 (AY01)

1. Optional; opens after Chapter 8 [W]. Rout while holding the throne. 10 slots plus up to 4 others. Lost if an enemy takes the throne or Corrin falls. Unlike other castle battles, **deaths here are permanent** [W].
2. No items. Mod: boss drops 5000G.
3. In all three invasions every enemy heads for the throne from the turn it starts moving, attacking and breaking what is in its way.
5. **Enemies** 15, from west (Cavaliers, Lancers, Fighter), east (Sky Knights, Lancers, Fighter) and south (one Fighter at once; boss and three Wyvern Riders from T4). Boss Wyvern Rider L10 30/12/0/12/9/6/12/5, Quick Draw, Elbow Room.
6. No reinforcements.
7. **Plan (inf.)**: three small groups, one per entrance, strongest at the south; archers for the riders. Go with a few chapters' levels in hand.
8. Mod: enemies gain about 7 HP and 4 Str, Skl and Spd.

## Castle invasion 2 (AY02)

1. Opens after Chapter 17 [W]. Same rules.
2. No items. Mod: boss drops 5000G.
5. **Enemies** 22. South: Great Knights, Bow Knights and Adventurers at once; boss Kinshi Knight L5 42/18/1/22/18/15/16/18 (Bowbreaker) with five Falcon Knights from T6. West and east: Wyvern Lords, Malig Knights, Dark Knights, Adventurers at once (Spd 11-22).
6. **Reinforcements** (end of enemy phase): T3 and T5 three west and three east; T4 two Dark and two Bow Knights south.
7. **Plan (inf.)**: hold the approach near the throne rather than the gates; archers and Beast Killers; expect fliers at T6 while the last ground wave is still alive.
8. Mod: boss 45/22/1/25/25; more skills, same turns.

## Castle invasion 3 (AY03)

1. Opens after Chapter 26 [W]. **Only chance is before Chapter 27 in the original**, since no castle follows. Same rules.
2. No items. **Mod: boss drops a Divinestone and 10000G.**
5. **Enemies** 22. Boss Swordmaster L18 55/24/5/27/32/16/25/25, Astra, Vantage, with an Onmyoji and Sniper from T7. Others at once from all three sides: Berserkers 57/35 Spd 27, Swordmasters Spd 32, Sorcerers Mag 32, Heroes with Sol, Stoneborn with Counter.
6. **Reinforcements** (end of enemy phase), five each: T2 south, T3 west, T4 east, T6 all three.
7. **Plan (inf.)**: one ring near the throne with Ryoma and the best tanks outside; ranged units against Counter Stoneborn; kill Sorcerers first.
8. Mod: waves T4 south, T5 west, T6 east, T9 all three. Master Ninjas (Spd 35, Res 32) replace Stoneborn. Boss Spd 35.
9. **Open**: no source gives the enemy routes through a player-built castle; the approach lanes depend on the player's own buildings.

## Coverage check

- **A022**: Dracoshield, Venge Club, Bloom Festal, 5000G, Dragon Spirit, Silver Shuriken, 3000G. Shura joins; Yukimura unlock. Confirmed.
- **A023**: Dragonstone+, Talisman, Moon Festal, 10000G, Sun Festal. Mod: Crescent Bow, Bifrost. Confirmed.
- **A024**: Chakram, Venge Naginata, 10000G, Wyrmslayer. Confirmed.
- **A025**: chests Pursuer, Great Festal, Boots, Waterwheel. Drops Hagakure Blade, 10000G, Sun Festal, 3 Chest Keys. Confirmed.
- **A026**: Sun Festal. Confirmed.
- **A027**: Blazing Yato only. No drops, chests or gold. Confirmed.
- **A028**: nothing in the digest. Confirmed.
- **AY01-AY03**: nothing in the original. Mod: 5000G; 5000G; Divinestone and 10000G. Confirmed.
