# Stages 2: chapters 2-3 to 3-3

Evidence tags: [D] disc data and scripts, [W] Fire Emblem Wiki, [L] Let's Play parts 24 to 31 (not Hard), [S5] Serenes Forest, [S14] the Hard-mode walkthrough, (inf.) my inference.

**Reading this file**
- Coordinates are x,y. x grows to the east, y grows to the **south**, on all six maps. Low y = north edge. [D positions against W/L compass words]
- Reinforcements marked "turn N" appear at the start of the **player** phase of turn N, so you act before them. The exceptions, which appear in the enemy phase and can act at once, are named. [D, W]
- In the data, a foe with attack type ALLUNIT and move type NOMOVE is **not** fixed: it waits until someone is inside its move + attack reach, then comes. Only NOMOVEATTACK foes never leave their tile. The wiki calls the same foes "will not move until provoked", and in [L] Istvan flies out. Below, "waits" = the first kind, "fixed" = the second.
- Levels in the data are Normal's. Hard generics are +2; bosses are the same.
- Hidden items: end a move on the tile; chance rule in `systems.md` SYS-16. The scripts only close the spot on success, so another unit or a later turn can try again [D].
- Enemies killed by a partner or allied unit: a drop goes to the convoy [L, single source].

## What crosses between armies here (read before 2-3)

| Moment | Gear | Gold | Bonus EXP |
|---|---|---|---|
| 2-P to 2-Endgame | One Crimean convoy | One Crimean purse (set to 20,000 at 2-P [D]) | One Crimean pool |
| After 2-Endgame | **Haar, Nephenee, Brom, Heather** walk into Ike's army at 3-2 with what they are holding. Lethe and Mordecai keep theirs too (Lethe appears as a partner in 3-1, both playable from 3-4) | Stays in Crimea | Stays in Crimea |
| 3-P | Ike's army has a new convoy. Path of Radiance Coins, if transferred, are in it [W, S5] | Set to **5,000** [D] | Starts at zero |
| 3-2 | **Ilyana** also brings what she held at the end of Part 1 [L, S14] | No grant | |
| 3-9 | The Crimean convoy, gold and pool are usable again (Geoffrey's side) | | |
| 3-11 | Crimean and Greil convoys and gold merge [W]. Elincia's items go to a convoy and Amiti is taken off her [D] | | |

So: (a) spend the Crimean Bonus EXP in the 2-Endgame base on Haar, Nephenee and Brom, because the pool itself does not follow them; (b) in the 2-Endgame preparations load those four with sellable valuables, spare scrolls and good weapons, leaving one free slot each for drops (inf.); (c) anything left in the convoy is only parked until 3-9. Ike is short of money in 3-2, the half-price shop, which is why this matters [S14, L].

## 2-3: Geoffrey's Charge (C0204)

1. **Rules.** Win: Geoffrey seizes the boss's tile (20,13) at the north end. Lose: Geoffrey or Kieran dies. No turn limit. Same on Normal and Hard. Up to 6 units: Geoffrey and Kieran forced, on fixed tiles; Marcia, Astrid, Makalov, Danved optional. Joining: Geoffrey (Lance Paladin L15, Paragon, 3 authority stars), Kieran (Axe Paladin L11), Astrid (Bow Paladin L2, Paragon), Makalov (Blade Paladin L7) automatically; **Danved (Halberdier L9) only through the base conversation**. Marcia returns if alive. Twelve blue-side partner knights and bishops take army orders. No heron, thief or flyer besides Marcia.
2. **Base.** Three conversations, all needed:
   - "Calill's Shop" (3 stars): Danved joins. Achievement 23. Missable recruit.
   - "Elincia" (3 stars): Brave Lance for Geoffrey. Achievement 24.
   - "Kieran" (3 stars): Silver Axe for Kieran.
   - Shop is open again; no forge. Bargains, one each: Killing Edge 3,600; Killer Lance 4,320; Horseslayer 1,300; Killer Axe 2,880; Hammer 800; Steel Longbow 4,000; Killer Bow 2,000. Buy the **Horseslayer** (most foes here ride) and the **Hammer** (2-Endgame is full of armour); Killer Bow for Astrid. Keep gold for 2-Endgame.
   - No skill changes in Part 2 [L; S14 says so for Hard].
3. **Items.**
   - Drops: Vulnerary (Lance Knight 14,28); Steel Blade (Sword Knight 21,23); Steel Lance (Lance Knight 24,25); **Speedwing** (Halberdier with Short Spear 24,15, just east of the keep); **Wo Dao** (Tashoria).
   - Hidden: **Arms Scroll** (19,28), on the left side of the gap in the middle fence; Coin (25,30), between three trees in the east; Coin (13,20), left of the keep's west door. All missable at the seize.
4. **Events.** Boss talk with Geoffrey only. Devdan's Path of Radiance caps go to Danved [W, L]. If Danved is skipped he is absent from all later chapters.
5. **Bonus EXP** (Normal / Hard): clear 2,500 / 1,250; within 11 turns 1,750 / 875, within 14 turns 875 / 437; **200 / 100 for every enemy still alive at the end**, capped at 10,000 / 5,000, which is 50 enemies [D]. Some EXP earned by partners is also paid [W]. There are 50 foes at the start and up to 23 more, so once reinforcements are in you can kill some and still hit the cap: by turn 11 at most about 16 kills (18 if the door pair has appeared), by turn 14 about 23 (inf., arithmetic on [D]; partner kills count against you).
6. **Enemies.** 50 + 23. Reinforcements stop if Tashoria is dead.
   - Turn 4, keep's north-east (26,13): Fire Sage with Elfire, Sword Armor, 2 Soldiers.
   - Turns 6 and 12, west edge by the fences (13,29): 4 riders. Turns 7, 8 and 13, same place: 3 riders.
   - Once, the turn after someone stands near the main door (x17-22, y14-20): 2 Javelin Soldiers from the north-east.
   - Tashoria: Swordmaster L8, HP 37, Str 17, Skl 24, Spd 24, Def 17, Res 12, Wo Dao with a high critical. Comes out once his door is open and someone is in reach [W].
   - Dangers: three **Onagers** (18,16), (22,16), (24,21), 4 shots each in the data ([L] counted 5); 2 Bowgun Warriors (19,21), (21,21) and a Bow Paladin (27,27) that can kill Marcia; Snipers with Steel Longbow (18,14), (22,14), Hard L6 and L5; a Horseslayer Lance Paladin (15,22), deadly to every rider here; Axe Paladin with Short Axe (14,29).
   - Doors: main (20,16) 60 HP, west (15,19) 40 HP. No key exists here, so break them.
7. **Hard plan** (inf. unless tagged).
   - Turns 1-3: stay near the south start. Geoffrey and Kieran stand forward **with weapons unequipped** if you want living enemies: [L] held the whole army this way and barely took damage. On Hard check each reach by hand and heal at half HP.
   - Order the partners to keep away or stay put, or they thin the Bonus EXP.
   - Feed the kills you allow to Marcia (she fights turn 1 of the next map; about L9 is a good target [S14]) and Astrid. Geoffrey and Kieran gain little.
   - Hold the fence gap at (19,28) with Geoffrey facing west before turn 6. West riders jam behind it [L].
   - Lure the Horseslayer Paladin onto Marcia or Danved. Never leave Geoffrey in his reach with other damage pending.
   - Marcia kills an Onager archer only after both Bowguns are dead. The east castle side is thick with ranged foes that do climb down on Hard [S14].
   - Take the Speedwing Halberdier with Kieran plus Astrid. Break the main door from the side, back off, let Tashoria come, finish him at range or with the Brave Lance on a unit that survives a critical.
   - **Before seizing:** Marcia, Geoffrey, Kieran, Astrid, Makalov and Danved arrive mid-map in 2-Endgame and cannot be re-equipped there [W]. Give Marcia the Hammer or a strong lance and healing, and put a ranged weapon on each rider now.
   - Normal: same, with Battle Saves; Paragon Astrid can take her time, there is no limit.
8. **Achievements.** 23 "Who Is This Strange Man?": view "Calill's Shop". 24 "The Brave Lance": view "Elincia". 25: clear on Normal.
9. **Notes.** Wiki and data agree on counts. The best Onager figure is the data's 4.

## 2-Endgame: Elincia's Gambit (C0205)

1. **Rules.** Win: hold through turn 15 (it ends as turn 16 begins) **or** defeat Ludveck. Lose: Elincia dies, any enemy stands on the throne tile (24,15) where she starts, or, once he has arrived, **Geoffrey dies** [D; the wiki's box omits it]. 10 slots: Elincia (forced, fixed), Nephenee, Brom, Heather, Leanne, Nealuchi, Mordecai, Lethe, Haar and **Calill** (Fire Sage L6, Nihil; only through the base). Marcia arrives turn 1 at (15,21), in the west. Turn 8, north-east corridor (35,17): Geoffrey, Kieran, Astrid, Makalov, Danved, plus 2 partner Lance Paladins. Lucia is captured by the story. 9 partners.
2. **Base.** "Calill" (3 stars): she joins, achievement 26. "Haar" (3 stars, needs Haar alive): **Physic** for Elincia. Free convoy stock: Steel Sword, Steel Axe, Hand Axe, 2 Steel Lances, Javelin, Steel Bow, Steel Knife, Herb, 2 Vulneraries. Bargains: Slim Sword 560, Killing Edge 3,600, Killer Lance 4,320, Killer Axe 2,880, Recover 2,250, Elixir 3,000 twice. Mend and Heal also on sale. No forge. Buy healing for the wall units, and a Killer Axe or Recover to hand to Haar or Brom for Ike's army. Elincia gets Amiti (strikes twice, never breaks).
3. **Items.**
   - Drops: **Energy Drop** (Axe Armor 30,34, south; walks to you from turn 2); **Silver Greatlance** (Lance General 35,27, east corridor); **Nullify** (Axe General with Short Axe 19,28, foot of the west stairs); **Tomahawk** (Ludveck).
   - Steal with Heather: **Dracoshield** (Axe General 22,34, beside Ludveck); Reaper Card (Thunder Sage 15,28); Coins from the Bowgun Warrior (20,24), Soldier (27,25), Hand Axe Armor (29,34), Priest (24,35); Vulneraries from the Priest (29,35), Soldier (20,26), Energy Drop Armor.
   - Hidden: **Arms Scroll**, script area (36,27) to (36,29), east corridor by the crates; Olivi Grass (18,21), left of the cart in the north-west; Olivi Grass (21,29); Coin (15,30).
   - Everything ends the moment Ludveck falls. Whoever lands the kill holds the item, so **let Haar, Nephenee, Brom or Heather finish the four droppers with a free slot**: it then reaches Ike [W for three of them, inf. for the Tomahawk].
4. **Events.** Talks: Marcia to Makalov; Elincia to Geoffrey. Dialogue only. Boss talks: Elincia, Geoffrey, Lethe, Mordecai, Nealuchi, Leanne. If Calill is not recruited here she is missing later. [W] says a fallen Leanne returns in 3-11; still a loss under zero-loss rules.
5. **Bonus EXP.** Clear 3,000 / 1,500. No turn bonus. Partner EXP adds a little [W].
6. **Enemies.** 46 + 47.
   - South edge near (27,35): turns 2, 8, 10, 11 = Sniper with Steel Bow, Javelin Halberdier, Greatlance Halberdier, Thunder Sage. Turns 4, 6, 13 = Lance General, 2 Sword Generals (one with Wind Edge).
   - South-west near (17,34): turns 3, 12 = 2 Warriors (one Bowgun), 3 Halberdiers. Turns 5, 7, 9 = 2 Swordmasters (one with a poison Venin Edge), Thunder Sage, Bowgun Sniper.
   - **Ludveck**: Axe General L11, HP 45, Str 25, Skl 22, Spd 18, Def 26, Res 16, Tomahawk 1-2 range, **Vantage**, 2 authority stars. Waits at (23,35).
   - One-shot risk to Elincia, Marcia, Leanne and Nealuchi: Bowgun Warriors (20,24), (36,30); Crossbow Snipers (18,28), (22,35), (18,35); Longbow Snipers (23,29), (26,29); bow Archers (16,26), (26,26). Elthunder for Haar: (15,28), (19,29), (23,30) and four more waves. Hammer General (30,35) for Brom. Swordmasters with Steel Blade.
   - Breakable: wall (26,23) 40 HP in the middle, door (30,30) 70 HP in the south-east.
7. **Hard plan.** You hold the high north terrace. Three ways up: west stairs, middle ledge, east stairs.
   - West: Haar [L], or Mordecai with Brom and Calill [S14]. East: Nephenee with Brom behind. Middle ledge: Calill throwing fire down; the height bonus protects her. Leanne stays beside Elincia, out of all bow reach. Mordecai is the relief wall; save his Olivi Grass. Heather picks up leavings. (positions [L], confirmed as sensible against the data)
   - Turn 1: Marcia is alone in the west with a Bowgun near. Attack only from a tile no bow can reach, or fly her straight to the terrace. [L] nearly lost her to a miscounted reach.
   - Elincia: heal with Physic every turn (large EXP [L]), strike only when no crossbow, bowgun or bow can answer. Keep somebody on or beside (24,15) if she leaves it.
   - Turns 5-9 are the worst. Kill thunder sages before Haar goes near; never fight poison users with a unit you can't cure or rest.
   - Turn 8: keep Geoffrey and Kieran shoulder to shoulder across the corridor, Astrid and Makalov behind. On Hard they don't need to advance; a dead Geoffrey is a loss.
   - From about turn 9 clear the stairs, take Nullify and the Silver Greatlance, then go south. Nullify can't be equipped until Part 3.
   - Dracoshield: the holder and Ludveck wake together. [S14] baits both, kills the Sniper (22,35), then flies Heather in, sings her a second action, steals and rescues her out. On Hard treat it as optional: Heather needs more attack speed than his (Spd 16, slowed by a Steel Poleax).
   - Kill Ludveck on turn 14 or 15 to use all the EXP. Vantage means he strikes first even at 1 HP: only units that survive a hit. Magic or the Hammer works. If he can't be reached safely, just hold; you lose only the Tomahawk.
   - Normal: same with saves; kill him earlier if you like.
8. **Achievements.** 26 "Everyone Knows Her Name": view "Calill". 27: clear on Normal. 75 "Castle Under Siege": clear on Hard.
9. **Conflicts.** Wiki lists 3 Vulneraries in the free stock; the script gives 1 Herb and 2 Vulneraries. [S14]'s "Skillfulness" scroll is this game's Nullify by its position (inf.).

## 3-Prologue: The Great Advance (C0301)

1. **Rules.** Win when **Skrimir** reaches (23,5), the boss's tile in the north-east. Lose: Ike, Ranulf or Skrimir dies. No turn limit. Fog. All 11 mercenaries deploy, no choice: Ike Hero L11, Titania Axe Paladin L16, Soren Wind Sage L5, Mist Cleric L1, Rolf Sniper L1, Boyd Warrior L8, Oscar Lance Paladin L12, Shinon Sniper L13, Gatrie Lance General L10, Rhys Bishop L3, Mia Swordmaster L7. Skrimir (Lion L25), Ranulf (Cat L26) and 11 Gallians are uncontrolled allies.
2. **Base.** Exists, but no shop, no forge and no supports yet [D, L]. Conversations: Ranulf, Mist, Skrimir, "Feast or Famine" (needs Lethe and Mordecai alive). None gives anything. Skills can be moved from here: useful swaps are Shinon's Provoke to Gatrie, Titania's Counter to Boyd, Soren's Adept to Mia [L]. The free cost of a character's own skill is lost once it is taken off.
3. **Items.** Drops: Coin (Sniper 5,7, north-west; he comes to you); **Crossbow** (Silvano). Hidden: Coin (18,5), just west of the goal, east of some trees. Missable at the end.
4. **Events.** When a player or allied unit nears the goal, General Septimus flees and Silvano steps onto (23,5). He has to be dead before Skrimir can arrive. Boss talk: Ike. No recruits.
5. **Bonus EXP.** Clear 1,500 / 750; within 7 turns 750 / 375, within 10 turns 375 / 187; 200 / 100 per surviving Gallian (cap 4,800 / 2,400 = 24, counting Skrimir and Ranulf) [D]. The EXP the allies earn is also paid [W, L].
6. **Enemies.** 46. No enemy reinforcements. Allies arrive from the south-east: 4 on turn 2, 3 on turn 4, 4 on turn 6. Silvano: Sniper L8, HP 39, Str 21, Skl 23, Spd 21, Def 18, Res 13, Crossbow 1-2 range, fixed. Fire Sages hurt beasts most: (18,17), (15,15), (14,12), (9,10), (9,7), (20,11), and three together at (14,6), (15,6), (15,7), all fixed until the goal area is entered. Horseslayer General (12,7), fixed: keep Titania and Oscar off him. Axe Generals (14,13), (15,13) on thickets.
7. **Hard plan** (inf. from the layout, [L] order).
   - Two lanes. You start south-west and take the west lane north; the Gallians take the east lane.
   - Turns 1-2: Ike, Gatrie, Titania in a line, healers and archers behind. Boyd and Mia finish. Mist and Rolf start weak (L1): never on the edge in fog.
   - Two empty **Killer Ballistae** in your lane: (10,16) and (11,12), 2 shots each in the data. Put Rolf on the first and Shinon on the second and shoot **Fire Sages** in the allied lane. This protects Skrimir and gives Rolf levels.
   - Fire Sages are the only real risk to Skrimir, who walks forward whatever happens. Ranulf rarely gets hit.
   - From turn 4 send Titania or Oscar ahead along the north edge: pick up the Coin at (18,5), then hit Silvano. A mercenary kill puts the Crossbow in your hands; if an ally kills him it should still reach the convoy.
   - Skrimir can pause to transform, so the 7-turn bonus is not fully yours to control. Ten is realistic.
   - Normal: the same and easy.
8. **Achievements.** 28: clear on Normal. 76 "Alliances Forged": clear on Hard.
9. **Conflicts.** Serenes caps survivors at 23 on Normal; the script's cap is 4,800, so 24.

## 3-1: Laguz and Beorc (C0302)

1. **Rules.** Rout **within 12 turns**; turn 13 is a loss. Ike's death loses. Same on Normal and Hard. Fog. The same 11 deploy, no choice, Ike fixed. Lethe (with her own level and items from Part 2) and Lyre (Cat L17) are partners at (15,28) and (14,27): orders only.
2. **Base.** No shop. "Balance" and "Challenging" give nothing; **"Kitten Smitten"** (needs Shinon and Gatrie) is achievement 29. Supports open: start pairs now.
3. **Items.** No drops.
   - South house (21,27): **Blue Gem** (sells 5,000).
   - Middle house (22,22): **Seraph Robe**, or the brothers' flag, never both (point 4).
   - Hidden: Torch (26,22), just north of the eastern watch fire; Coin (26,14), north-east between two trees.
   - All lost when the last enemy dies or turn 12 ends.
4. **The middle house decides achievement 31.** If **Oscar, Boyd or Rolf** visits, they get no item, and "The Three Brothers" appears in the 3-2 base. Anyone else gets the Seraph Robe and the conversation never appears. One visit only [D, W]. The achievement text names no difficulty, so: **run 1 send a brother; run 2 send somebody else and take the Robe.**
5. **Bonus EXP.** Clear 2,000 / 1,000; within 10 turns 1,000 / 500, within 12 turns 500 / 250.
6. **Enemies.** 24 at the start [D; wiki says 23] + 9.
   - Turn 4, north gate (17,14): Sniper, Fire Sage, Horseslayer General, Hand Axe General.
   - Turn 5, **west door (13,27), right behind your start**: 2 Halberdiers. Turn 6, same door: Sniper, Warrior, Swordmaster. One in each group ignores you at first and puts out watch fires at (18,24), (21,17), (26,23), which shrinks your sight.
   - Rommit: Halberdier L9, HP 40, Str 22, Skl 23, Spd 21, Def 20, Res 15, **Killer Lance**, Concoction, at (17,15); comes when approached.
   - Dangers: Swordmaster with **Killing Edge** (23,22), charges turn 1; Hammer Warrior (28,24) for Gatrie; Crossbow Sniper (28,16); Longbow Sniper (19,17); Thunder Sages (28,21), (29,20).
   - The ones that make you miss the limit because they wait: Greatlance Halberdier in the far south-east (29,27); both Thunder Sages; Crossbow Sniper; fixed Axe General (26,20) and Halberdier (25,14); Sword General (15,19) and Fire Sage (15,17) near the boss.
7. **Hard plan** (inf. on [L]).
   - Turn 1 stay compact by the start fire. Ike and Gatrie face east, Oscar on the thickets by the north path. Only units that survive a Killing Edge critical go in front: Ike or Gatrie, not Mia, Boyd or the healers.
   - Turn 1 or 2: Titania or Oscar takes the Blue Gem.
   - By the start of turn 5 leave **Boyd, Mia and Soren** on the west door. Order Lethe and Lyre east, behind your line: they stand beside that door and Lyre dies to one round.
   - Turns 5-8: main group east and north through (22,22), clearing the south-east corner first with one strong unit.
   - Turns 9-10: Rommit with Gatrie or Ike, full HP. Mia is only for foes that can't answer.
   - In fog, move a sturdy unit first and cancel if the way is clear: it still shows who is there [L].
   - Count kills against 33. If more than five remain on turn 9, split the team.
   - Normal: same limit; [L] took 11 turns.
8. **Achievements.** 29: view "Kitten Smitten". 30: clear on Normal. Set up 31 here.
9. **Conflicts.** [S14] says both cats merely retreat if beaten here. Lyre has her own defeat scene in the script, but Lethe has none. Protect both; not proven either way.

## 3-2: Stormclouds (C0303)

1. **Rules.** Win: defeat Istvan. Lose: Ike dies. No limit. 16 slots for 16 units: the 11 plus **Ilyana, Nephenee, Brom, Heather, Haar** (all automatic if alive). First free deployment for Ike.
2. **Base: the best shopping of Part 3.**
   - "Item Shop" (3 stars): Soren gets a **Silver Card**: everything half price in shops **and the forge**, until you leave the base. The script then deletes it everywhere, so **sell it last for 2,000**. View it before buying anything. While you own it, selling weapons earns no forge points [L, S5].
   - "The Three Brothers" (point 4 of 3-1): achievement 31. "What Goes Around" (Ilyana, Heather): nothing.
   - Forge opens: Iron and Steel swords, lances, axes, bows and knives, Thunder, Wind.
   - Bargains, full price: **Wyrmslayer** 3,600 (Istvan, seven other Dragonmasters at the start and three later); Concoction 1,200; Arms Scroll 8,000 (costs 4,000 with the card and sells for 4,000, so no risk).
   - Money: 5,000, the Blue Gem's 5,000, and what Ilyana and the Part 2 four carried. Sell gems first. Stock Mend, 1-2 range weapons and a forged Steel Bow or Sword.
   - Skills: Nullify on Haar ends his thunder weakness [L]. Disarm comes with Brom.
3. **Items.**
   - Drop: **Recover** (Bishop 32,27, by the boss).
   - Steal: **Statue Frag** (Bishop 27,27; sells for 4,000); Elixir (Istvan); Coin (Hammer General 24,30); Reaper Card (Axe Paladin 20,29). After Disarm, or while unequipped: Hammer (24,30), Storm Sword (31,26), Bolting (31,11). Those need real Strength on Heather, so skip them (inf.).
   - Hidden: Coin (21,26), low centre; Coin (31,24), south-east, just north of the Storm Sword General.
   - Killing Istvan ends the map at once: collect first.
4. **Events.** Boss talk with Ike only. Nothing here affects later chapters.
5. **Bonus EXP.** Clear 2,500 / 1,250; within 15 turns 1,250 / 625, within 20 turns 625 / 312.
6. **Enemies.** 37 + 14.
   - Turn 6 north (15,5): 2 riders. Turn 7 north-east (28,7): Bow Paladin, 4 Blade Paladins. Turn 8 south-west (9,31): 2 riders. Turn 9 east (32,19): 2 riders.
   - **3 Dragonmasters** from the south-west (11,30), once, the turn after any unit enters the boss's quarter (roughly x25+ and y23+, or x29+ and y18-22, or the bank from (20,30) to (22,28)). The wiki prints "turn 10"; the script is position-based.
   - Istvan: Dragonmaster L11, HP 46, Str 26, Skl 23, Spd 20, Def 24, Res 9, Short Axe, Elixir, 1 star, at (31,30). Flies out at anyone in reach, with the two L8 riders beside him.
   - Dangers: **Bolting** Thunder Sage (31,11), fixed, long range; Horseslayer General (24,13); Hammer General (24,30); Thunder Sages (13,30), (25,20), (28,28).
7. **Hard plan** ([L] and [S14], checked against positions).
   - You start in the north-west. Turns 1-3 hold there: foes come from the south (Swordmasters, Wind Sages, Axe Paladins) and north (2 Axe Paladins, Bow Paladin). Wall with Ike, Gatrie, Haar, Boyd; healers and Ilyana inside.
   - Then a strong group goes east, a smaller one holds the trees in the north-east. Haar with Nullify kills the Bolting sage. Titania and Oscar avoid (24,13).
   - Have everyone gathered by turn 7 for the five riders.
   - Do not step into the boss's quarter until the group is ready: it brings three flyers behind you.
   - Carry Heather in for the Statue Frag and out again. Kill the Recover Bishop. Then bait Istvan with Gatrie or Haar (high Def), finish with Wyrmslayer or Soren (Res 9).
   - Finishing by turn 15 is comfortable. EXP to Mia, Soren, Boyd, Gatrie, Haar, Nephenee; Mist by staff.
   - Normal: same.
8. **Achievements.** 31 "The Three Brothers": view it in this base. 32: clear on Normal.
9. **Open.** None.

## 3-3: River Crossing (C0304)

1. **Rules.** Win: burn all **six** supply piles. Lose: Ike dies, or turn 15 ends (turn 16 starts). Fog. **11 slots** for 16 units, Ike forced and fixed. No joins; anyone benched keeps items.
2. **Base.** One conversation, "Strategist", no reward. Forge as before, full prices. Bargains: **Dracoshield** 8,000; Arms Scroll 8,000; Concoction 1,200; Flourish 3,000 (half-damage skill, skip). Buy the Dracoshield only if gold is loose.
3. **Items.**
   - Tents (stand at the open door and Visit): **Blossom** (9,27), south-west; **Master Crown** (7,11), north-west; **Hammerne** (12,9), north. Hammerne is the only one in the game [L].
   - Drops: **Shade** (Veyona). **Ashera Icon** and **White Gem** (sells 10,000) from the two senators, also stealable.
   - Steal: Coin (Swordmaster that appears near 8,14); Vulnerary (Wind Sage 5,8); Mend or Ellight, whichever is unequipped (Bishop 18,8).
   - Hidden: Coin (5,20), inside the west stable. Skip it when protecting horses, unless Haar can land there without opening the door (inf.).
   - All missable when the last pile burns.
4. **Horses and senators.**
   - 8 horses, 4 per stable. Stable doors: west (6,15), east (18,20). Enemies ignore horses.
   - Senator 1 leaves a tent at (15,25) on turn 2 with a Halberdier; Senator 2 at (15,17) on turn 4 with a Fire Sage. Neither fights. They walk to the north-west exit (7-8,5).
   - **Steal, don't kill**: Heather takes both items and you keep the Bonus EXP. She needs more attack speed than theirs (Hard Spd 17). Body-block with Haar or Oscar until she arrives.
5. **Bonus EXP.** Clear 3,000 / 1,500; within 10 turns 1,500 / 750, **within 12 turns** 750 / 375; 200 / 100 per horse (max 1,600 / 800); 500 / 250 per senator (max 1,000 / 500). **Horses and senators that leave the map count as survivors** [D].
6. **Enemies.** 22 + up to 22.
   - Turn 1, **enemy phase, may act at once**: west (6-8,13-14) Sniper and 2 Swordmasters; Thunder Sage beside Veyona; east (20,14) Swordmaster; north-east Bishop.
   - Turns 3 and 9 south-west (5,22): 2 Halberdiers. Turn 11 east (20,21): Sword and Axe Generals. Turn 14 south-west: 2 Generals.
   - Once, the turn after you enter Veyona's yard (x7-16, y5-12): 2 Halberdiers in the north-west (7,6) and 2 in the east (20,13).
   - Veyona: Druid L9, HP 34, Mag 25, Skl 24, Spd 23, Def 13, Res 24, Worm, at (10,8). Physical attackers only.
   - Dangers: Killer Bow Sniper (17,10); Longbow Sniper (11,9); Silver Sword General (13,9), Hard L12; Storm Sword General (18,11); Thunder Sages (19,28), (11,16), (9,8).
7. **Hard plan** (inf. on [L]).
   - Team: Ike, Gatrie, Haar, Heather, Soren, Mia, Boyd, Oscar or Titania, Shinon or Rolf, Mist, Nephenee.
   - Gate (12,30) has 20 HP. Turns 1-2: hold it with Gatrie and Ike; the first Halberdiers come to you.
   - Piles, south to north: by (9,30); by (20,25); by (10,20); by (20,7); by (6,6); by (10,5). Any unit next to a pile picks Burn.
   - Turn 3: Haar visits Blossom while others burn (9,30) and (20,25). Heather meets Senator 1 in the middle about turns 3-4 and Senator 2 about turns 5-6.
   - Turns 5-8: up both sides, pile (10,20). **Leave both stable doors shut.** Leave one sturdy rear guard for the south-west and, from turn 11, the east.
   - Turns 8-10: enter the north yard together. Haar with Nullify can go in front of the mages; not Mist or Soren into Worm. Visit the two north tents, kill Veyona for Shade.
   - **Burn the last pile only after** three tents, both senator items and Shade are in hand. With everything collected, 12 turns is the target; on Hard, losing the turn bonus is cheaper than losing a unit.
   - Normal: same, plus the achievement below.
8. **Achievements.** 33 "Now You're Just Horsin' Around": clear on Normal with no horse lost. Exact method: never open or break a stable door and never use an area where a horse could be hit. Whether an escaped horse breaks the achievement can't be read from the disc, so keep them in. 34: clear on Normal.
9. **Conflicts.**
   - Second turn bonus: wiki and Serenes say 14 turns. The script says 12 for Normal and Hard (15 for Easy). [L] cleared after turn 12 and got no turn bonus, and [S14]'s 4,600 total for a 13-turn clear leaves none. **12 is right.**
   - The wiki says escaped horses don't pay. The script adds them in; [L] agrees.
   - Opening text mentions freeing the horses as extra confusion. No reward exists for it.

## Item check against the scripts

Every drop marker, visit and hidden-item call in the six digests is listed above: 2-3 has 5 drops and 3 hidden; 2-Endgame 4 drops and 4 hidden; 3-Prologue 2 drops and 1 hidden; 3-1 has 2 houses and 2 hidden; 3-2 has 1 drop and 2 hidden; 3-3 has 3 drops, 3 tents and 1 hidden. No chests exist in these chapters.

## To settle later

- Lethe and Lyre defeated in 3-1: retreat or death.
- Achievement 33 with escaped horses.
- Onager and ballista shot counts (data 4 and 2; [L] saw 5 on an Onager).
