# Stage research 8: DLC maps, grinding and Scrambles (E013 to E015, E004 to E006, E024, E022, E023)

Tags: [D] decoded data (scripts, placements, tables, program code), [W] wiki, (inf.) own inference. Tiles are (x right, y down) from the digest map. Stats are HP/Str/Mag/Skl/Spd/Lck/Def/Res. "Atk" = Str or Mag + weapon Mt + forge, before weapon triangle, rank bonus and skills. A unit is doubled by an enemy 5 or more Spd faster. "Turn N" movers also wake earlier if you come in reach, unless noted. Mod facts are [D] from the mod digest; mod tactics and all team strength advice are (inf.).

## Shared by these maps

- **Access**: Outrealm Gate after Chapter 4, any number of times [W]. All are planned for run 2 (Lunatic+). None has a shop [D].
- **Lose**: Chrom or Robin falls [W]. Our rule adds: nobody falls; restart from the save made before the battle.
- **Chrom** is forced on E013 to E015 and the three Scrambles, not on E004 to E006 [W].
- **Bonus characters** (Ephraim, Celica, Ike, Eldigan) are granted in the ending script on every victory. The call follows both the yes and the no answer [D]; the wiki says "if you accept". Answer yes.
- **Lunatic+ skills on DLC maps are unconfirmed.** The general rule gives each enemy two extra skills. Neither the DLC files nor the DLC wiki pages say whether it holds here. Plan as if it does, and read skills on turn 1.
- **EXP formula, from the program code [D]**. P = your level, +20 if promoted, + the hidden level kept from class changes (counted up to 50 on Lunatic). E = enemy level, +20 if promoted, then +2 if P is at least 2 above it, +1 if exactly 1 above.
  - Damage: (31 + E - P) / 3, at least 1. On Lunatic the third and later attacks on one enemy give less each time.
  - A kill adds 20 + 3 x (E - P), at least 7. Bonuses inside that sum: commander +20, Thief/Assassin/Trickster +20, **Entombed +80**, Troubadour/Priest/Cleric -10.
  - Paragon doubles the total. Veteran gives half as much again while paired. One gain is taken as capped at 100 (cap not decoded).
  - On Lunatic, enemies with a certain mark give 1 EXP per attack. This matches the skirmish rule. The one place found that sets the mark builds units from stored records, so DLC enemies should be free of it (inf.). Check it on the first kill.
- **Scramble talks [D]**: every pair has two. One named unit starts the first at any time. The *other* unit starts the second, only after the first and only **from turn 3**. Lists below read "starter > partner". Keep one harmless enemy alive until the talks are done.
- **Weapons**: Blighted Claws Mt 12, hit 75; Blighted Talons Mt 16, hit 65; both range 1. In the mod both have hit 125 [D].

## Rogues & Redeemers 1 (E013)

1. **Goal**: rout. 10 slots, Chrom forced. **Ephraim** (Great Knight L20, 71 HP [W]) joins after victory. No other condition; Sigurd's survival only changes ending text [D].
2. **Items**: none, no event tiles.
3. **Talks**: 10, one each with a green ally: Tiki-Marth, Frederick-Alm, Miriel-Sigurd, Lucina-Seliph, Virion-Leif, Cordelia-Roy, Yen'fay-Eliwood, Say'ri-Ephraim, Kjelle-Ike, Severa-Sothe. Yen'fay is SpotPass only.
4. **Enemies (30)**, nearly all promoted L20, 72 to 80 HP. Generals 80/50/x/41/35/x/50/24: Hardin (14,20) Gradivus Atk 69, Zephiel (8,9) Spear 62, both range 1-2; Black Knight (22,12) Brave Lance 64 x2 with Luna. Sorcerers Mag 44, Atk 60 to 63 at range. Swordmasters Str 38 Spd 46, Astra. Jaffar (8,6) Spd 46, Lethality, Galeforce. Paladins Str 42 Def 42. Wyvern Lords Str 46 Def 46, Res 15 to 30. Jamke (13,5) Killer Bow. Linus (13,20) Counter. Nominal boss Camus (22,20) 80/42/21/40/40/32/42/27, Gradivus, Luna, Galeforce.
   **22 move on turn 1** from every side. From turn 3 or in reach: Gharnef, Arvis, Raydrik, Ashnard, Petrine, Jamke. From turn 5: Camus and Ares in the south-east.
5. **Reinforcements**: none.
6. **Plan (inf.)**: you start in the central courtyard among 10 strong allies. Hold its openings with your two sturdiest pairs, healers in the middle, and let the allies absorb the first wave. Kill mages and Jaffar first. Go for Camus only once the rest are dead.
   **Strength**: capped or nearly capped second-class units with top skills. Spd 42 stops the swordmasters doubling. Not a catch-up map.
   **Lunatic+**: Luna+ on a 60 Atk enemy kills almost anyone; use range against Counter.
7. **Mod**: 50 to 70 HP, main stat 27 to 38, Spd 26 to 36, Def 18 to 40. Hardin's Gradivus is 4 Mt weaker. Clearly easier. Placement and talks unchanged.
8. **Conflicts**: Camus is 80/41/21/42/44/32/42/27 in [W]; the data applies class caps. Use the data.

## Rogues & Redeemers 2 (E014)

1. **Goal**: rout. 10 slots, Chrom forced. **Celica** (Sage L20, 53 HP [W]) joins after victory.
2. **Items**: none, no event tiles.
3. **Talks**: 10, with the green villains: Tiki-Gharnef, Brady-Hardin, Lucina-Arvis, Say'ri-Julius, Walhart-Raydrik, Yarne-Zephiel, Flavia-Nergal, Priam-Lyon, Emmeryn-Ashnard, Gangrel-Black Knight. Walhart, Priam, Emmeryn and Gangrel are SpotPass only.
4. **Enemies (30)**, same stat scale as the first map: heroes with Str around 42, Spd 40 to 46, Def 30 to 45, plus a strong magic group (Celica 71/6/45/41/41/44/26/34 with her own Gale, Julia with Book of Naga, Deirdre, Lilina, Micaiah, Nanna). Lyn, Eirika, Elincia and Caeda bring speed and flight. Nominal boss Katarina (13,12) 79/11/46/43/42/29/29/27.
   **No enemy moves on turn 1.** They sit inside the castle and wake when you enter reach, some as linked groups that charge together. Marth and Roy share a group.
5. **Reinforcements**: none.
6. **Plan (inf.)**: your team starts split: four in the south-east woods around (21,21), three on the west edge around (2,14), three in the north-east around (22,2). The 10 villains charge at once and wake the castle. Two choices: follow close behind them and take weakened targets, or regroup outside first and lose the allies. Regrouping is safer; the allies' survival gives nothing found in the data. Then pull one group at a time with a sturdy unit at the edge of its range. The threat overlay shows the reach.
   **Strength**: as the first map, with more Res because of the mages. Each split group needs its own healer or an Elixir.
   **Lunatic+**: pulling lets you read skills before each fight, so this is the most controllable of the three.
7. **Mod**: the same weaker class tables as the first map. Wake rules unchanged.
8. **Conflicts**: Katarina's Spd is 44 in [W], 42 in the data.

## Rogues & Redeemers 3 (E015)

1. **Goal**: rout. 20 slots, Chrom forced. **Ike** (Hero L20, 76 HP [W]) joins after victory.
2. **Items**: **Limit Breaker on every clear**, given by the script [D][W]. It is said to raise stat caps by 10, but no local source states the figure (verify). No event tiles.
3. **Talks**: none.
4. **Enemies (50)**, no allies. The full cast of the first two maps, same stats. Nominal boss Eldigan (1,7) 80/42/13/40/40/27/42/42, Mystletainn, Aegis. Waves [D]:
   - **Turn 1 (25)**: south (12-16,21-24) Marth, Alm, Seliph, Roy, Deirdre, Navarre, Jamke, Saias, Sephiran; north-east (21-24,1-3) Julia, Lyn, Eirika, Micaiah, Katarina, Marisa; west (1-4,12-14) Gharnef, Arvis, Zephiel, Nergal, Black Knight; east (23-24,14-17) Hardin, Julius, Raydrik, Lyon, Oliver.
   - **Turn 4 (12)**: south-east Sigurd, Eliwood, Ephraim, Ursula, Selena; north-west Leif, Sothe; south-west fliers Caeda, Elincia, Ashnard, Travant, Narcian.
   - **Turn 5 (4)**, east: Celica, Lloyd, Raigh, Jaffar.
   - **Turn 6 (4)**, south-west hill: Ike, Lilina, Ishtar, Linus.
   - **Turn 7 (5)**, west: Nanna, Camus, Petrine, Ares, Eldigan.
5. **Reinforcements**: none; the waves stand on the map from the start.
6. **Plan (inf.)**: you start inside the castle in four spots: eight in the centre court, four north, four west, four north-east. Pull the outer twelve into the centre on turn 1, block the openings with paired tanks and beat the 25 by turn 4. Rest and heal between waves; do not chase, since reach wakes the later groups early.
   **Strength**: ten strong pairs at capped stats, several with Galeforce or a reliable healing skill. It is the hardest of these nine maps. Use Limit Breaker on your main fighters first and replay for more.
   **Lunatic+**: 25 enemies with Luna+ or Hawkeye on turn 1 can break one tank, so keep a second behind each opening.
7. **Mod**: 50 to 70 HP and Spd 26 to 36, as the first map; waves unchanged.
8. **Conflicts**: Eldigan is Str 43, Def 44 in [W]; 42 and 42 in the data.

## The Golden Gaffe (E004)

1. **Goal**: rout; enemies leaving the map count as gone. 1 to 10 units, Chrom optional [W]. Nobody joins.
2. **Items**: every enemy drops gold: 1,000, 3,000, 5,000 or 7,000. Repeats every run. Event tiles (7,18) and (16,11) [W].
   **How the draw works [D]**: 18 separate rolls, each picking one of 24 equally likely entries (12 enemy types x 2 weapons; six entries for each gold value). **Party level, story progress and difficulty play no part.** Average **72,000 gold** if you kill all 18, about two runs in three between 62,000 and 82,000, extremes 18,000 and 126,000. An enemy that escapes keeps its gold.
3. **Events**: none.
4. **Enemies (18)**, same on every difficulty [W]. L1/L10: Barbarian 20/8/0/4/6/2/3/0 and 29/12/0/6/9/4/5/1, Thief 18/6/0/7/11/3/2/0 and 24/8/0/11/15/5/4/1, Dark Mage 18/1/5/4/4/2/3/2 and 26/1/8/6/6/4/6/5. Promoted L5/L20: Berserker 53/27/0/12/21/10/11/5 and 68/36/0/17/27/15/15/7 (Atk up to 51, Vantage), Trickster 36/15/14/21/22/12/9/11 and 46/21/19/28/29/17/13/15 (Atk 32), Sorcerer 44/2/17/11/11/10/15/16 and 58/2/23/16/16/15/20/21 (Bolganone 35, or Waste 33 twice).
   They start in the top rows, run for the south edge from turn 1 and have **no attack behaviour** [D]; they answer when you hit them. All have Pass, so bodies do not block them.
5. **Reinforcements**: none.
6. **Plan (inf.)**: your 10 start down both sides: x 1 and 22 at y 8, 12, 16, 20, plus (6,14) and (17,14). They pass you around turns 2 to 4 and leave about turn 4 or 5. Move inward on turn 1, take the richest targets first, keep one fast unit near the south exits. Hit melee types from range and mages from beside them only if you survive the answer.
   **Weak team**: safe, because you choose every fight. Take only L1 and L10 enemies, about half of the 18; a unit with 25 HP and 10 Def survives an unpromoted one. Leave berserkers alone. The unpromoted half carries 1,000 or 3,000 each, so about 18,000 gold (corrected 2026-12-25).
   **Lunatic+**: Counter punishes melee hits; Vantage+ makes a berserker strike first.
7. **Mod**: same draw and gold. Unpromoted enemies are close to the original. Berserker 50/26/0/19/20/2/11/4 and 64/35/0/26/27/2/15/6, Trickster 37/14/18/12/22/6/8/21 and 47/19/25/16/29/7/11/29, Sorcerer 37/0/24/13/16/3/15/19 and 47/0/33/18/21/3/20/26. Sorcerers hit about 10 harder. Bullion is worth half in the mod; no change to these gold drops was found.
8. **Open**: exact escape turn.

## EXPonential Growth (E005)

1. **Goal**: rout; escapes count as gone. 1 to 6 units, Chrom optional [W]. Nobody joins.
2. **Items**: none. Event tiles (4,11) and (19,14) [W].
3. **Events**: none.
4. **Enemies (17 Entombed)**. **Draw [D]**: each is a separate roll over 64 equal entries: level 1, 10, 20 or 30 (a quarter each), one of eight skills (Even Rhythm, Odd Rhythm, Miracle, Swordbreaker, Lancebreaker, Axebreaker, Bowbreaker, Tomebreaker), Claws or Talons. **Party level and difficulty play no part.** Average level 15.
   HP 20, 33, 48, 65 by level; Str 3, Mag 1, Skl 2, Spd 2, Def 2, Res 1. Atk 15 or 19. All have Underdog; **L30 also has Counter**. They run south from turn 1 with no attack behaviour [D], 6 movement, no Pass.
   **EXP for one unit, computed from the code (hit + kill)**:

| Your P (see formula) | L1 | L10 | L20 | L30 | Average | All 17 kills |
|---|---|---|---|---|---|---|
| 10 | 87 | 100 | 100 | 100 | 97 | about 16 levels |
| 20 | 53 | 83 | 100 | 100 | 84 | about 14 |
| 30 (promoted L10) | 20 | 50 | 83 | 100 | 63 | about 11 |
| 40 (promoted L20) | 8 | 17 | 50 | 83 | 40 | about 7 |
| 50 | 8 | 8 | 17 | 50 | 21 | about 3.5 |
| 60 or more | 8 | 8 | 8 | 17 or 8 | 8 to 10 | under 2 |

   The last column uses the starting P throughout, so it overstates a run where one unit takes many kills. Spread between units, it is close. Each reclass raises the hidden level, so the map fades for units with many class changes. Paragon doubles the gain.
5. **Reinforcements**: none.
6. **Plan (inf.)**: starts are three in the south centre (11-13,23-24), one south-west (4,23), one south-east (20,23), one mid-map (12,12). Enemies come down three walled lanes joined by a cross corridor and are gone after about turn 4. The lanes are 5 to 7 tiles wide, so one unit cannot block one (corrected 2026-12-25); fight as a group in the middle lane. Strong partners in Pair Up help weak ones finish. Give the L20 and L30 enemies to the highest-level trainees and the L1s to the lowest.
   **Weak team**: the safest DLC map found. They do not attack first and hit for 19 at most. Keep trainees above 20 HP. Use range on L30s, because Counter returns a big hit.
   **Lunatic+**: Counter could appear on any level, so prefer range throughout.
7. **Mod**: every Entombed has **80 HP, Str 5 and 0 in everything else**, at the same four levels. Atk 17 or 21, and it nearly always hits. EXP bonus unchanged. Each kill needs 80 damage: about 27 Atk doubling with a partner's help, or brave weapons. Bring trainees with strong finishers, and expect fewer kills.
8. **Open**: the 100 cap, and that DLC enemies are free of the 1 EXP rule. The first kill settles both.

## Infinite Regalia (E006)

1. **Goal**: defeat Mus (13,16); the map ends at once, so loot first. 1 to 12 units, Chrom optional [W]. **Eldigan** (Paladin L14, 54 HP [W]) joins after victory.
2. **Items**: three chests at (7,4), (13,4), (19,4), filled again every run, rolled at the start of turn 1. After victory a **Silver Card** (half prices), only if you do not already hold one [W; the script checks for it]. Event tiles (6,17) and (21,3) [W].
   **Chest pool [D, matches W]: 31 items, equal odds, 1 in 31 per chest**; the chests roll separately and can repeat.
   - Swords: Missiletainn, Sol, Amatsu, Mercurius, Tyrfing, Balmung, Mystletainn, Sol Katti, Ragnell.
   - Lances: Luna, Gradivus, Gáe Bolg, Gungnir.
   - Axes: Vengeance, Wolf Berg, Hauteclere, Helswath, Armads, Bolt Axe.
   - Bows: Astra, Parthia, Yewfelle, Nidhogg, Double Bow.
   - Tomes: Valflame, Mjölnir, Excalibur, Forseti, Book of Naga, Goetia. Staff: Goddess Staff.

   One named item: 9.4% per run with all three chests, so about 11 runs on average.
3. **Events**: none.
4. **Enemies (40)**: Mus, General L18 72/36/2/30/21/25/35/18, Gradivus Atk 55 at range 1-2, Pavise, never moves. 35 Deadlords, each a separate 1 in 12 draw [D], carrying a random regalia they do not drop, Atk roughly 45 to 56. The fastest is Simia, Swordmaster 61/29/5/35/38/34/23/22, Vantage. Others: Tigris (Warrior) Counter, Ovis (Sage) Mag 33, Draco (Sniper) Bowfaire, Gallus (Sorcerer), Lepus (War Cleric) Miracle, Porcus (Assassin) Pass, Bovis, Anguilla, Equus, Canis. No Deadlord moves until you are in reach.
   **Four thieves run from turn 1**: 28/12/0/15/17/9/6/2, Locktouch. From (1,28) and (1,29) in the south-west, (25,28) and (25,29) in the south-east, up the side corridors to the chests, then out by the north doors.
5. **Reinforcements**: none.
6. **Plan (inf.)**: you start in three southern groups: west (6-8), centre (12-14), east (18-20), all y 28-29. Kill both pairs of thieves on turns 1 and 2, then nothing is urgent. Clear Deadlords one group at a time by stepping into reach. Open all three chests, then kill Mus with magic from outside his reach.
   **Strength**: promoted, around L15 with Atk 45 or more; pairs that survive two hits of 55.
   **Lunatic+**: Luna+ regalia users are the danger; never wake two groups.
7. **Mod**: Mus 70/35/2/30/22/29/32/18, others 55 to 65 HP with similar stats, thieves 31/15/1/12/18/7/6/13. About the same difficulty. The pool is the same 31 slots, but Excalibur is Grafcalibur and the Goddess Staff is Valkyrie.
8. **Conflicts**: none.

## Harvest Scramble (E024)

1. **Goal**: rout. 12 slots in the south centre (9-13,19-21), Chrom forced. Nobody joins.
2. **Items**: the boss drops a **Master Seal**, every clear [D]. **18 event tiles** [W]: (11,17), (10,15), (5,20), (1,19), (3,10), (1,6), (3,1), (11,3), (9,7), (12,9), (14,10), (19,1), (20,8), (17,11), (16,13), (21,14), (21,20), (20,21).
3. **Talks: 46 pairs, 92 talks.**
   - First generation (24): Vaike>Chrom, Gaius>Chrom, Chrom>Frederick, Virion>Frederick, Frederick>Henry, Stahl>Kellam, Donnel>Stahl, Donnel>Kellam, Ricken>Henry, Gregor>Ricken, Lon'qu>Vaike, Libra>Gaius, Libra>Virion, Lon'qu>Gregor, Sumia>Cordelia, Sumia>Sully, Maribelle>Lissa, Sully>Miriel, Maribelle>Olivia, Cordelia>Panne, Panne>Olivia, Tharja>Nowi, Cherche>Nowi, Miriel>Cherche.
   - Children and others (22): Inigo>Gerome, Gerome>Laurent, Owain>Inigo, Brady>Owain, Inigo>Brady, Brady>Yarne, Laurent>Yarne, Kjelle>Severa, Cynthia>Severa, Cynthia>Nah, Noire>Severa, Tiki>Nah, Anna>Tiki, Tiki>Say'ri, Tiki>Nowi, Morgan (m)>Owain, Morgan (m)>Yarne, Morgan (f)>Noire, Nah>Morgan (f), Kjelle>Lucina, Cynthia>Lucina, Tiki>Lucina.
   - Morgan pairs are blocked if one is the other's parent; Nah and Morgan also if male Robin is Nah's father.
4. **Enemies (21)**: 20 Revenants L5 47/18/0/11/11/50/8/3, Atk 30 or 34, all with Miracle (50%) and Pass. Boss Entombed (11,3) L20 80/16/1/46/11/65/9/4, Atk 32, Counter, Vantage, Vengeance, Renewal, Miracle (65%). Start turns:
   - Turn 1, Renewal and Swordbreaker: (4,15), (6,9), (14,8), (14,16).
   - Turn 2, **Counter** and Lancebreaker: (4,17), (8,9), (6,15), (21,10).
   - Turn 3, Vantage and Axebreaker: (19,15), (6,11), (7,16), (2,12).
   - Turn 4, Vengeance and Bowbreaker: (17,17), (16,6), (12,15), (19,19).
   - Turn 8: the boss and four beside it.
5. **Reinforcements**: 4 Revenants in enemy phase 5 (Claws) and 4 in phase 8 (Talons), north edge at x 7, 9, 13, 15; they act at once.
6. **Plan (inf.)**: hold a tight block at the start, since Pass defeats walls. Hit the Counter group and the boss from range only: a blow that Miracle survives still returns in full [W]. Use many small hits, not one big one. For talks, keep one Renewal Revenant alive and pinned.
   **Strength**: promoted, about 40 HP and 20 Def; Spd 16 avoids doubles.
   **Lunatic+**: Luna+ with Vengeance is the worst roll; kill it at full HP in one round.
7. **Mod**: Revenants have **5 HP**, Str 10, Luck 20 and zeros; the boss 80/5/0/20/0/20/0/0. The easiest Scramble.
8. **Conflicts**: none.

## Summer Scramble (E022)

1. **Goal**: rout. 10 slots on the north-west beach (1-4,2-5), Chrom forced. Nobody joins.
2. **Items**: **3 Seeds of Trust** every clear: boss (20,13), thief (9,2), thief (14,3) [D]. 15 event tiles [W]: (5,4), (1,8), (3,11), (2,16) flier only, (9,15), (15,16), (18,14), (18,11), (15,8), (17,4), (20,1), (11,4), (10,10), (8,11), (13,11).
3. **Talks: 40 script entries, 80 talks**; male and female Robin count separately, so 36 pairs.
   - Chrom, Gaius, Tharja and Cordelia each > Robin, with extra text if married.
   - Tharja>Olivia, Cherche>Olivia, Henry>Kellam, Henry>Gaius, Virion>Gaius, Stahl>Chrom, Cordelia>Chrom (one extra condition not decoded), Ricken>Chrom, Donnel>Gregor, Maribelle>Sumia, Miriel>Sumia, Lissa>Sumia, Cherche>Sully, Nowi>Sully, Panne>Sully, Gregor>Stahl, Vaike>Stahl, Tharja>Cordelia, Kellam>Frederick, Libra>Frederick, Vaike>Frederick, Cherche>Panne, Nowi>Panne, Cordelia>Maribelle, Miriel>Maribelle, Olivia>Lissa, Vaike>Ricken, Henry>Libra, Lon'qu>Libra, Gaius>Lon'qu, Virion>Lon'qu, Donnel>Virion.
   - **Cabana (7,1)**: a special scene for Chrom, Gaius, Tharja and Cordelia, each as the lead of a pair, once per map.
4. **Enemies (27)**, weapons forged +8 Mt. Boss Assassin L5 61/33/0/31/35/8/22/15, Brave Sword Atk 50 x2, Vengeance. Berserker 74/40/0/21/29/17/19/9 (63), Wyvern Lord 64/36/0/24/23/22/29/11 (59), Warrior 70/34/0/29/21/24/23/14 (57, one with a bow at 55), Trickster 50/25/20/33/31/19/17/18 (44), Sorcerer 63/2/24/20/18/17/23/24 (42 x2), Griffon Rider 62/30/0/28/27/22/24/11, plus Barbarians, Dark Mages, Wyvern Riders and Thieves. 70% chance of one extra class skill.
   Start turns: 1 Thief and Trickster (9-10,2); 2 two mages (8-9,7) and two wyverns from the sea (5-6,20); 3 two axes (10-11,14); 5 Thief and Trickster (14-15,3), two axes (11-12,8); 7 two fliers (11-12,19); 9 two fliers (16-17,19), two mages (19-20,8); 10 eight axes along y 11; 12 the boss.
5. **Reinforcements**: one Wyvern Rider and one Griffon Rider in enemy phases 4 (4-5,21), 6 (10-11,21) and 8 (16-17,21), from the south edge; they act at once.
6. **Plan (inf.)**: stay on the beach and let the waves come. Kill the turn 1 thief before anything else, and the second on turn 5. Bows and wind for the fliers. The gap before turn 10 is the time for talks and event tiles.
   **Strength**: promoted L10 or more, 60 HP and 30 Def on the front pair, Spd 27.
   **Lunatic+**: a Luna+ berserker does over 45 to such a tank, so kill those from range on your own turn.
7. **Mod**: boss 55/27/0/29/35/6/21/32, Berserker 69/39/0/31/29/3/19/8, Warrior 59/28/0/30/24/11/29/13, Wyvern Lord 55/33/0/29/22/9/35/12, Griffon 54/29/7/27/27/15/28/23, Sorcerer 51/0/35/22/23/4/23/30, Trickster 50/22/26/20/32/8/15/34. Wind tomes lose their bonus against fliers except Grafcalibur. Sorcerers hit about 10 harder.
8. **Conflicts**: none.

## Hot-Spring Scramble (E023)

1. **Goal**: rout. 14 slots in the south-east (17-20,17-21), Chrom forced. Nobody joins.
2. **Items**: **3 Seeds of Trust** every clear: boss (4,2), Revenant (13,14), Entombed (13,7) [D]. 20 event tiles [W]: (21,21), (21,14), (20,13), (21,9), (20,4), (17,9), (16,8), (14,7), (15,4), (12,2), (11,1), (13,11), (12,9), (10,6), (1,11), (1,13), (6,14), (7,16), (8,18), (15,21).
3. **Talks: 40 script entries, 80 talks**; Robin's four count twice, by gender.
   - Yarne>Inigo, Laurent>Inigo, Morgan (m)>Inigo, Robin>Inigo, Yarne>Owain, Owain>Laurent, Robin>Owain, Noire>Cynthia, Morgan (f)>Cynthia, Owain>Gerome, Yarne>Gerome, Brady>Gerome, Morgan (f)>Severa, Nah>Severa, Robin>Severa, Cynthia>Kjelle, Noire>Kjelle, Nah>Kjelle, Morgan (m)>Brady, Laurent>Brady, Severa>Lucina, Noire>Lucina, Nah>Lucina, Robin>Lucina, Flavia>Anna, Anna>Say'ri, Flavia>Tiki.
   - Need a SpotPass recruit: Chrom>Emmeryn, Emmeryn>Lissa, Emmeryn>Gangrel, Aversa>Gangrel, Aversa>Tiki, Walhart>Basilio, Walhart>Priam, Yen'fay>Priam, Say'ri>Yen'fay.
   - Morgan pairs are blocked for parent and child; with Inigo and Brady also for siblings.
   - **Tile (3,11)**: a special scene for Owain, Inigo, Lucina and Severa, each as the lead.
4. **Enemies (36)**. Boss Swordmaster L8 70/45/2/44/47/18/28/26, Amatsu Atk 57 at range 1-2, Astra. 14 Swordmasters 56/41/2/41/43/27/22/21, Atk 52, or 54 twice with a Brave Sword. These 15 stay in the water until **turn 8**; their data shows no reach trigger.
   Moving from turn 1 (21): 8 Tricksters 50/17/25/33/31/19/19/15, Levin Sword 43 magic at range; 9 Bow Knights 64/24/0/31/28/19/22/13, Atk 45; 3 Revenants 75/27/0/25/17/10/15/6 with Vantage and Vengeance; the Entombed 72/24/1/32/17/45/15/7 with Counter.
5. **Reinforcements (26 on Hard and up)**, all enemy phase, acting at once. Turn 3: 3 north (11-13,0), 3 west (0,11-13). Turn 4: 3 west, 2 south (9-10,22). Turn 5: 3 north, 3 Tricksters east (22,10-12). Turn 6: 3 west, 3 Tricksters east, and **3 Bow Knights at (16/18/20,22), directly behind your start**. The rest are Myrmidons 46/17/1/26/27/21/18/14 with Counter and Wrath; one Trickster comes from the south.
6. **Plan (inf.)**: fight the first 21 near the start, then face both ways before enemy phase 6; no healer on the southern row. Before turn 8, thin the still Swordmasters with bows and magic, which the map's own hint also suggests [W].
   **Strength**: the hardest Scramble. Promoted L15 or more, Res 20, Spd 39 or 45 HP to spare against Astra.
   **Lunatic+**: any Swordmaster alive on turn 8 with Luna+ is deadly; retreat to a narrow spot by turn 7.
7. **Mod**: boss 55/40/2/44/46/16/27/28, Swordmaster 54/40/2/40/44/17/21/25, Trickster 50/15/31/20/32/8/17/31, Bow Knight 54/15/0/31/29/11/22/28, Myrmidon 40/19/0/23/25/16/18/20. Revenants have 5 HP; the Entombed 80 HP and zeros. Two of the three Seeds become free; the Swordmasters stay deadly.
8. **Open**: whether attacking one Swordmaster wakes the others early.

## Coverage check

"Drops" are [DROP] marks, "gains" ItemGain calls. Every one is reported above.

| Map | Drops | Gains and chests | Talks | Bonus unit |
|---|---|---|---|---|
| E013 | none | none | 10 | Ephraim |
| E014 | none | none | 10 | Celica |
| E015 | none | Limit Breaker | none | Ike |
| E004 | gold on all 18 | none | none | none |
| E005 | none | none | none | none |
| E006 | none | 3 chests (31-item pool), Silver Card | none | Eldigan |
| E024 | Master Seal (boss) | none | 46 pairs, 92 talks | none |
| E022 | 3 Seeds of Trust | none | 40 entries, 80 talks, 1 special tile | none |
| E023 | 3 Seeds of Trust | none | 40 entries, 80 talks, 1 special tile | none |

Event tile positions come from the wiki, not from the scripts.
