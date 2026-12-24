# Stages A: Prologue to Ch 14

Sources: `txt/wiki_*.txt` (names and alt text also checked in `cap/few/*.html`), `digest/stages-raw.md`, `digest/CNN.txt`, `rom/scripts/CNN.cmb.txt`.
Tags: [D] game data, [W] wiki. Coordinates are data x,y, 1-based; the wiki counts from 0. The game never shows them, so steps describe places by terrain.
No map has an arena in either source. The wiki lists no shop before Ch 8 (the data holds default shop lists for C01-C07). Ch 8-14 wiki Difficult shops match the data exactly.
"Clear bonus" BEXP is awarded on Normal only, not Difficult ([D] `Ms_ach_bonus` is gated on `Normal()`).

## General corrections to how stages-raw reads
- Not every `_h` group is used. Never dispatched by any script, so ignore: C02 `z01`, C04 `zoen1/zoen2`, C07 `dispos_z01-z04`, C08 `z02/z03`.
- C13 turn 13 (both Ravens) and turn 7 (one Raven) do happen on Difficult, despite the `Normal()`/`Maniac()` notes.
- C14 turns "4-6": on Difficult the wave is turn 5 only.
- C09 turn 9 group cannot arrive (the map is won at turn 8).

## Prologue: Mercenaries (C01)
1. Win: beat Greil. Lose: Ike falls. No turn limit. Deploy: Ike only.
2. Vulnerary after beating Boyd [W]. Trainer handed back if Ike discards his sword [W]. [D] gives 5,000G and an Iron Sword in this script.
3. BEXP: not stated.
4. Boyd (Lv 2, Practice Axe) approaches if Ike is in reach; Greil enters from the west after Boyd falls and starts moving a turn later [W]. Difficult behaviour: see the wiki's per-difficulty table; on Maniac he moves at once.
5. Attack Boyd (two hits), heal with the Vulnerary, then fight Greil (about three hits). Without healing Greil wins. Optional: reset for an HP/Def level-up.

## Ch 1: The Battle Begins (C02)
1. Win: seize (8,5). Lose: Ike. No turn limit. Deploy 4: Ike (forced), Titania, Oscar, Boyd.
2. Houses: Steel Sword (12,15), southeast near the start; Seraph Robe (4,11), west. A third, northeast house is destroyed by a scripted bandit on turn 1. A looting bandit (Lv 2) starts at (4,4), so visit the Robe house early (wiki line: turn 2). Drops: Iron Sword (Myrmidon at 12,6), Iron Axe (Zawana). Replay only: Paladin and Fighter Bands.
3. BEXP: 4 turns or fewer, 200 (-10 per extra turn). Spendable from Ch 8.
4. 10 enemies; no reinforcements.
5. Titania can solo, but feed Oscar and Boyd. Zawana (Lv 5 Bandit, HP 29, Iron Axe, range 1, Def 5) never leaves the seize tile. Wiki 4-turn plan: Titania takes the near house on turn 1, then heads for the west house unarmed on turn 2; Boyd clears the south.

## Ch 2: Rescue (C03)
1. Win: rout. Lose: Ike. Deploy Ike, Oscar, Boyd, Rhys (joins here). Titania arrives turn 3 at (17,24) [D]. Talking Ike to Titania is flavour only.
2. No houses or chests. Drops: Steel Axe (Fighter at 17,12), Vulnerary (Myrmidon at 9,15), Speedwing (Ikanau).
3. BEXP: 5 turns, 200 (-10).
4. 13 enemies. No reinforcements (a Shinon/Gatrie scene fires if under 2 enemies remain).
5. Rhys cannot fight; keep him covered. Thickets and heal hedges help. Ikanau (Lv 7, HP 31, Str 8, Def 6, Iron Axe) is at (18,9). Wiki 5-turn plan: Ike (with Seraph Robe) goes north alone to the three-enemy group, the rest push northeast and reach the boss at the end of turn 4.

## Ch 3: Pirates Aground (C04)
1. Win: beat Havetti (20,8). Lose: Ike. Deploy 4, all forced: Ike, Titania, Shinon, Gatrie. Oscar, Boyd, Rhys unavailable (take their items first).
2. Marcia: after a party unit enters the area x8-23, y8-17 (past the fence), she appears on the ship's west side (11,9). Talk Ike to Marcia before she dies; she leaves and can join in Ch 9. Missable.
   Elixir house (20,20); bandits never target it [W]. Drops: Hand Axe (12,11), Vulnerary (15,11), Vulnerary (12,15), Thief Band (Havetti, replay only). 2,500G at chapter end [D][W]. Drops are lost if Havetti dies first.
3. BEXP: 6 turns, 200 (-10).
4. 15 enemies, placed differently from lower modes, plus one extra bandit near the house. Havetti uses a Hand Axe (range 1-2) on Difficult.
5. Move as a group; Ike dies quickly if swarmed. Titania and Gatrie tank, Shinon baits. Havetti: HP 33, Str 10, Spd 9, Def 7; he advances on units in range. Alternative for Marcia's safety: clear the early enemies before crossing her trigger line (costs turns).

## Ch 4: Roadside Battle (C05)
1. Win: beat Maijin (5,6). Lose: Ike. Deploy 6, all forced: Ike, Titania, Rhys, Soren (joins), Shinon, Gatrie.
2. Regal Sword at the start. Drops: Vulnerary (Soldier at 4,7), Javelin (Maijin). No houses or chests.
3. BEXP: 4 turns, 300 (-10).
4. 22 enemies, all on the map at the start. [D] Entering areas near Maijin (around x4-12, y4-11) makes nearby guards turn aggressive.
5. Outnumbered: form a line in the northern thickets and use trees to limit approaches. Keep Soren and Rhys behind; Soren does not die permanently but becomes unusable in battle [W]. Maijin: Lv 10 Knight, HP 32, Def 11, Javelin (range 1-2), Vulnerary; needs several hits. A Knight Killer soldier is present.

## Ch 5: Flight! (C06)
1. Win: survive 6 turns. Lose: Ike, or an enemy on the defend tile (16,10). Deploy 8, all forced: Ike, Titania, Oscar, Boyd, Rhys, Soren, Shinon, Gatrie.
2. Drops, all to be taken before turn 6 ends: Torch (16,18), Hammer (10,19), Vulnerary (8,20), Iron Blade (15,25), Ashera Icon (Dakova, 16,25; killing him also changes later scenes).
3. BEXP: none.
4. Fog of war [W]. 26 enemies, plus 5 reinforcements on turn 4 and 5 again on turn 5 (south and west edges). Dakova starts moving on turn 4 (script C06 fn14; the wiki says 5) or when a unit gets two or more tiles south of the gap in the south fences.
5. Hold the two fort entrances (south, west) with Titania and Gatrie; feed Boyd and Oscar. Dakova: Lv 13 Knight, HP 33, Str 11, Def 11, Iron Lance and Javelin (range 1-2).

## Ch 6: A Brief Diversion (C07)
1. Win: Ike escapes (13,26). Lose: Ike. Deploy 6, all forced: Ike, Titania, Oscar, Boyd, Rhys, Soren.
2. Drops: Short Spear (Emil), Steel Sword myrmidon's Vulnerary (18,25), Poleax (21,20). Mend at chapter end if Rhys survived [W only]. All drops must be taken before Ike leaves.
3. BEXP: 9 turns, 300 (-20); 10 per unit that escapes (send others out before Ike).
4. 23 enemies [D] (wiki: 24); no reinforcements used. They wait until the party leaves the thickets [W]. [D] A unit entering x8-18, y20-26 makes the remaining enemies charge (priests keep healing).
5. Two bridges; take one or both. Watch for Poleax, Javelins (two stationary javelin soldiers) and two priests. Emil: Halberdier Lv 2, HP 32, Spd 12, Def 10, Short Spear (range 1-2), stationary on the exit, has Serenity.

## Ch 7: Shades of Evil (C08)
1. Win: rout. Lose: Ike. Deploy: Ike, Titania, Oscar, Boyd, Rhys, Soren (forced). Shinon and Gatrie (with Greil) arrive when a unit reaches the north: x3-20, y3-11 or x21-22, y4-5.
   Mia: appears enemy phase of turn 1 at (22,10) from the east; talk Ike to Mia (she also walks to Ike). Recruit before the last enemy dies (deadline inferred from the rout win, not stated).
2. Chests: Miracle (7,8) and Ward (9,8) in the west room, Armorslayer (17,8) east. Chest Keys drop from soldiers at (8,10) and (17,10). Difficult: a Thief enters at the southwest stairs on turn 2, loots and flees; kill or block him. Fire drops from a mage at (4,18) (northern wave). Mage Band from Balmer (replay only). Sword Band on Mia (replay only).
3. BEXP: 10 turns, 300 (-20).
4. Start: 20 enemies (18 + 2). Northern trigger: 3 units from the north stairs (2 Myrmidons, 1 Soldier; one has an Armorslayer) plus 9 more including Balmer (12,2), from north, west and south stairs. Thief turn 2. Wiki totals 21+13 (includes a stationary soldier who leaves when the wave comes).
5. Deal with the thief using Titania; take keys early. Do not trigger the north until the south is clear. Shinon and Gatrie are attacked from both sides and can shelter in a chest room. Balmer: Sage Lv 1, HP 29, Mag 9, Res 14, weak Def, Elfire (range 1-2), does not move.

## Ch 8: Despair and Hope (C09)
1. Win: survive 8 turns. Lose: Ike, or enemy on (12,11). Ike forced, up to 6 others (Titania, Oscar, Boyd, Rhys, Soren, Mia). Shinon and Gatrie leave; their gear goes to the convoy.
   Ilyana (Mage Lv 6, at 10,2): talk Ike to Ilyana before turn 8 ends. She does not attack and walks toward Ike [W]. Missable.
2. Drops: Longbow (archer 21,11), Pure Water (priest 9,4), Red Gem (priest 18,20), Soldier Band (Kamura, 21,20; replay only). First base and shop from here.
3. BEXP: 50 per unit left undeployed.
4. 29 enemies plus Ilyana. Reinforcements: T5 2 Soldiers (southeast) and 2 Knights (north stairs); T6 3 Soldiers (2 west, 1 east); T7 2 Lance Knights (southeast), 1 Mage and 1 Soldier (west); T8 1 Myrmidon and 1 Soldier (east). Kamura moves from turn 6 (or when a unit is in range).
5. Three chokepoints: left (Knights, Myrmidons), right (archers including a Longbow, mages, lances), bottom (cavalry with priests; give it to Titania with a Hand Axe). Protect Rhys and Soren on the right. Keep Ike off the bottom so Ilyana can reach him. Kamura: Knight Lv 18, HP 35, Str 13, Def 13, Res 8, Steel Lance and Short Spear (range 1-2).

## Ch 9: Gallia (C10)
1. Win: seize (6,23). Lose: Ike. Ike forced plus up to 7 (Titania, Oscar, Boyd, Rhys, Soren, Mia, Ilyana). Mist and Rolf join turn 1 as extras.
   Marcia: only if Ike talked to her in Ch 3. Appears turn 4 on the east side (26,10) and heads for Ike; talk Ike to Marcia. Enemies can kill her. Missable.
   Lethe and Mordecai: partner units; join at the end only if they survive. Missable. Boyd or Oscar talking to Rolf is flavour.
2. Houses (west): Talisman (3,5), Restore (4,9). A looting pirate starts at (15,3); wiki: first house looted on enemy phase of turn 4, second on turn 7, killing it in time matters. The first is very hard to save. Kotaff drops Arms Scroll.
3. BEXP: 8 turns, 300 (-20).
4. 23 at start. Reinforcements: T5 Nedata (Lv 17) and 2 looting Lv 10 bandits from the north. [D] area triggers, not in the wiki, each once: entering x3-13, y24-27 spawns 4 Myrmidons and 2 Soldiers at about (6-7, 24-26); entering x3-7, y3-10 (the house area) spawns 2 Lv 9 bandits at (10-11,1).
5. Venin Axes can kill: heal poisoned units. Mages and archers punish low Res/Def. Nedata: HP 40, Str 15, Spd 12, Def 9, Venin Axe. Kotaff: Halberdier Lv 3, HP 37, Str 14, Spd 14, Def 12, Knight Killer and Javelin, has Counter; stays on the seize tile. Do not attack him with a unit that only barely survives.

## Ch 10: Prisoner Release (C11)
1. Win: Ike escapes (6,2)/(7,2). Lose: Ike. Ike forced, up to 9 total [W]. Volke joins from preparations if hired at the start.
   Prisoners (join at chapter end if the cell was opened and they survive): Nephenee, cell door (11,7), talk Ike; Brom (talk Ike) and Kieran (talk Oscar) share the door at (19,14). Talking makes them partner units. Missable. Sephiran (door 8,14) has no effect; leave him.
2. 20,000G at start. West chests: Javelin (2,3), Short Axe (3,3), Steel Lance (4,3), Counter (2,5). East chest: Statue Frag (19,3). Chest-room door (19,5). Door Keys drop from watchmen (11,19), (12,11); Chest Key from watchman (14,2) and archer (2,8); a second archer's Chest Key (4,8) can only be stolen. Master Seal from Danomill (General Lv 3, first Master Seal). Everything missable on escape.
3. BEXP: 12 turns, 300 (-30); undetected 700; 10 per player/partner escaper. The wiki says all of turns, prisoners and stealth cannot be had at once.
4. 6 enemies at start. Detection: a unit inside a watchman's move/attack range at enemy phase, attacking a watchman, or breaking a door. Alarm spawns 16: from the exit (with a stationary Short Spear Halberdier and 2 Javelin Knights), near the start, and the east side. Danomill and his two myrmidons do not raise the alarm. Archers at about (6-8,4) become aggressive once a unit enters the north area (x2-21, y2-9).
5. Use Volke (50G per action) or keys, Canto/Rescue with Titania, Oscar, Marcia. Brom is too heavy to shove or rescue and stands close to a patrol. Danomill: HP 42, Str 17, Def 17, Res 10, Spd 10, Steel Blade and Steel Lance (range 1).

## Ch 11: Blood Runs Red (C12)
1. Win: any unit arrives (6,7). Lose: Ike. Ike forced [W] (the script has no forced-deploy call); up to 13.
   Zihark (27,11, enemy): talk with Lethe or Mordecai, either direction. A laguz left in his range lets him come to talk, but the Vigilante beside him may attack him. Missable.
   Jill must survive (do not kill her) to join in Ch 12.
2. Base conversation "Man": Laguzslayer. Houses, beorc visitors only: Killer Lance north (26,6), Elwind centre (15,16), Dracoshield south (14,24). Two thieves head for the centre house first and reach it on turn 2 if unimpeded; houses can be destroyed. Master Seal from Mackoya. Two Heal staves can be stolen from priests.
3. BEXP: 7 turns, 300 (-30); 50 per surviving Vigilante (5 of them).
4. 33 units at start including vigilantes, thieves and Zihark. Turn 5: Jill and 2 Wyvern Riders from the southeast (they wait until provoked). Black Knight (24,13, centre-east house): [D] triggered by the first combat with Mackoya by anyone (appears at a following enemy phase); wiki says entering Mackoya's range. He cannot be damaged and will not move until provoked.
5. Keep clear of the Black Knight. Block the centre with Titania; Ward helps low-Res units against mages. Mackoya: Paladin Lv 5, HP 35, Def 14, Res 12, Spd 13, Laguzslayer and Iron Bow (keep Lethe/Mordecai away). Sit at the edge of his range so he equips the bow, then hit him in melee. Arrive can end the map before the enemy phase, saving vigilantes.

## Ch 12: A Strange Land (C13)
1. Win: rout. Lose: Ike. Ike forced, up to 10 total.
   Sothe: view base conversation "Boy". Missable.
   Jill: if alive after Ch 11, appears turn 2 from the southwest and walks to Ike; talk. Leave a free tile next to Ike.
2. Raven drops: Arms Scroll (12,11), Laguz Stone (28,27); reinforcement drops: Secret Book (turn 3 and again turn 11), Dagger (turn 5 and 13), Seraph Robe (turn 5 and 13), Coin (turns 7 and 9). Seeker drops a Blue Gem; Elixir can be stolen (very hard). Coin also stealable. Routing early forfeits later drops.
3. BEXP: 9 turns, 200 (-20). Conflicts with the turn 11 and 13 drops.
4. 6 enemies at start including Seeker. Ravens: T3 1 (near Seeker), T5 2 (northeast and near Jill's start), T7 1 (southwest), T9 1 (east), T11 1 (near Seeker), T13 2. They arrive at the start of enemy phase. Seeker moves from turn 5.
5. Ravens cannot attack from uneven terrain; hold the ship and lure them aboard. Use fast or sturdy units, Rolf, Wind. Seeker: Raven Lv 8, HP 36, transformed Str 17, Spd 18, Def 12 (wiki), has Miracle and Corrosion, Demi Band (stays transformed).

## Ch 13: A Guiding Wind (C14)
1. Win: [D] turn 10 is reached, or no enemies remain once past turn 7 (an earlier rout does not end the map before turn 8). Lose: Ike, or enemy on (31,29). Ike forced, up to 12; partners Astrid and Gatrie.
   Astrid (35,29): talk Ike to Astrid. Gatrie (35,28): then Astrid talks to Gatrie. Gatrie appears only if he is alive on the save; keeps his Ch 7 stats. Both missable. Astrid is very frail.
2. Lower ship chests: Laguz Axe (29,28), Killer Bow (29,30), Longsword (39,28), Elfire (39,30). Upper ship: Occult (28,21), Energy Drop (32,22), Speedwing (36,22). Ravens steal from them and flee (exit 20-21,20). Longbow drops from Norris; his Steel Bow can be stolen. Coins on some Ravens.
3. BEXP: 50 per undeployed unit.
4. 28 enemies. Difficult: thieving Ravens 2 at turn 5 (plus 2 more on the enemy phase), 2 at turn 7, 2 at turn 9 [D][W].
5. Turn-1 Astrid: Shove Ike right, step a unit up, Smite Ike forward with Mordecai, talk. Hold the gangplanks with Titania/Mordecai; keep a unit on the defend tile against flyers. Flyers need Javelin or Short Spear. Leave a bottom-right chest closed to steer Ravens toward it. Ward against the right-side mages. Norris: Sniper Lv 5, HP 35, Skl 18, Def 13, Longbow and Steel Bow (no melee counter), Adept; stationary until attacked, may roam late.

## Ch 14: Training (C15)
1. Win: beat Gashilama (22,4). Lose: Ike. Ike forced, up to 13.
   Makalov (3,4): talk Marcia to Makalov. He is aggressive and will not come to talk. Missable.
2. Villages: Vantage (5,4), Secret Book (2,3), Spirit Dust (7,23, south). [D] they have destroy events and four looter bandits start on the map (24,14), (8,18), (16,7), (16,14); wiki does not warn of this. Drops: Laguz Lance (6,6), Laguz Bow (19,3), Red Gem (Makalov), Killer Axe (Gashilama). Steals: Antitoxins, Vulneraries (including Gashilama's). All drops must precede Gashilama's death.
3. BEXP: 5 turns, 300 (-30).
4. Fog of war [W]. 23 enemies including Makalov. Two Feral tigers at (21,3), (22,3) once a unit enters x16-25, y2-11 (or Ike fights the boss); they stay put.
5. Thieves see further in fog. A hidden enemy lurks bottom right. Burn tigers with fire or use the dropped Laguz weapons. Gashilama: Berserker Lv 4, HP 39, Str 16, Spd 14, Def 11, Res 5, Killer Axe (high crit), Vulnerary; does not move except to heal. Chip at range 2, then finish.

## Conflicts (data wins unless noted)
1. Ch 13: rout before turn 8 does not win (31,29 map; script fn53). Wiki says defend or rout.
2. Ch 11: Black Knight trigger is combat with Mackoya (24,13), wiki says entering his range.
3. Ch 9: area reinforcements x3-13,y24-27 and x3-7,y3-10 missing from wiki's reinforcement triggers.
4. Ch 9: Nedata (10,3) Lv 17 in data, 18 in wiki.
5. Ch 14: villages (5,4), (2,3), (7,23) destructible; wiki silent.
6. Ch 12: Dagger drop (32,12) not in wiki.
7. Ch 6: wiki lists 24 enemies (one more Lv 7 Soldier) vs 23.
8. Ch 6: Mend reward not found in decoded scripts (wiki only).
9. Prologue: 5,000G in data, not on the wiki page.
10. Guest levels, settled: joining levels come from the character record (`data.md` DAT-11), so Marcia is 5, Jill 8 and Greil 10, as the wiki says. The placement level is not used for them.

## Gaps (not stated or not checked)
- BEXP values come from the wiki only; the numbers were not decoded from data.
- Prologue BEXP; whether Volke can be refused and what follows.
- Exact turn each looter reaches a house in Ch 1, 11, 14.
- Ch 6 detection scene (`fn15`) trigger not fully decoded.
- Gatrie/Astrid outcome if alive but not talked to at chapter end.
- Base-conversation gifts checked against the wiki pages and Serenes Forest (`cap/sf`): only Laguzslayer and Sothe for Ch 8-14.
