# Stages C: Ch 23 to the end, and Trial Maps

Sources: decoded US data (digest, rom/scripts) and the Fire Emblem Wiki text. Coordinates are x,y from the data. "Not stated" means neither source says it. "Data:" marks advice or facts read from the game files that the wiki does not give.

## General for C24-C31

- No arena in either source.
- **No clear bonus EXP on Difficult** (scripts and wiki give it to Normal and below only). Only the turn bonus counts.
- Ike is forced in every chapter.
- **Reinforcement triggers (confirmed after the decompiler fix):** `tools/cmb.cjs` drops the left side of `&&`, so the "Turn 0" events look unconditional. Re-reading the stack shows each needs its area flag (`get("増援トリガN")`). The area is a rectangle entered on the map; the units appear at the start of a following player phase.
- **stages-raw labels inverted:** where it shows `cond if (Normal())` on a reinforcement (C25 z01, C27 turn 9, C30 turn 9, C31 turn 10), the script branch actually runs when Normal() is false, so these DO spawn on Difficult. Wiki enemy totals confirm it.
- The strategy sections of most wiki pages are stubs. Only C24, C27, C28 (both stages), C30 and C31 say anything.
- Steal lists below are the wiki's Difficult lists.

## C24: Ch.23 The Great Bridge

**Objective:** Seize (15,7). Lose: Ike dies. No turn limit. Deploy 1-13 plus Ranulf (automatic).

**Join**
- Ranulf: automatic from preparations (Lv 9, Claw, Elixir).
- **Haar**: Jill talks to him. Deadline: before the seize. Wyvern Lord Lv 11, Brave Axe (no drop flag, so only recruitment gets it). His AI neither attacks nor targets Jill.
  - Data: he starts at (26,11) but leaves in the opening. When a player unit enters x 7-30, y 7-14, he returns (if not dead) with whichever of his three escort Wyvern Riders are still alive, and ends up at the **east end near the start, about (54,12)**. Keep Jill able to get to the rear.

**Items**
- Base conversation "Soren": Hammerne (no conditions in the script). Take it before leaving the base.
- Drops: Flame Lance (Petrine), Heavy Spear (Lance Knight 19,7), Blizzard (Mage 31,13), Longbow (Archer 36,11), Killer Bow (Sniper 28,9).
- Steals: Physic (Sage), Steel Bow, Iron Bow, Steel Lance x3 (Paladins), Steel Lance and Javelin (reinforcement Wyvern Riders), Vulnerary (reinforcement Swordmaster and Wyvern Lord), Elixir (Petrine).
- Visits, chests: none. Post-chapter gifts: not stated.

**Bonus EXP:** 400 for 12 turns or less, -30 per extra turn.

**Difficult:** wiki 37 starting enemies + 13 reinforcements. Data matches (40 placed including Haar's 3 escorts).

| Trigger (player enters) | Units | Spawn |
|---|---|---|
| x <= 37 | Swordmaster Lv 3 + 2 Myrmidons (Laguzslayer, Longsword) | 52-54,7 (rear) |
| x <= 34 | Paladin Lv 3 + 2 Sword Knights (Iron Blade, Laguzslayer) | 55-56,7-9 (rear) |
| x <= 30 | Haar return (see above) | east end |
| x <= 27 | Friendly event: Bastian, Lucia and 5 Paladins appear near 9-11,13-18; Bastian then leaves | west |
| x <= 24 | Wyvern Lord Lv 3 + 2 Wyvern Riders | 7-8,11-13 (front) |

**Strategy**
- Wiki: bring Jill; several ballistae and Blizzard casters make Full Guard on a flyer important.
- Data: Onager at (17,11), Ballista (36,11), Iron Ballista (28,9), Killer Ballistae (20,9) and (20,13).
- Data: pitfalls at (22,11), (24,7), (24,8), (24,13), (27,10), (27,11), (27,12), (30,11), (31,8), (33,13), (38,14), (40,8). The wiki does not mention them.
- Data: the rear is attacked early (first two triggers), so do not leave healers alone at the back.
- **Petrine** (15,7): does not move. Paladin Lv 18, HP 41-43 (wiki), Str 20, Spd 23, Def 22-23, Res 18-19, Flame Lance, Elixir, Daunt (wiki); data also tags horror and charisma.

**Shops:** Iron/Steel/Silver Sword, Iron/Steel/Silver Lance, Steel Axe, Hand Axe, Steel Bow, Knife, Elwind; Heal, Mend, Restore, Vulnerary, Antitoxin. Matches the wiki.

## C25: Ch.24 Battle Reunion

**Objective:** Arrive at (13,10) within 15 turns (game over check is in turn 15's enemy phase). Lose: Ike dies or time runs out. Deploy 1-11 plus 2.

**Join**
- Bastian and Lucia: automatic on turn 2 (Ike's side, near 41,29-30).
- **Geoffrey** (NPC with 6 soldiers, around 13,11): joins at the end **only if he survives the map**. No talk needed. Talks exist (Ike to Geoffrey; Geoffrey to Bastian, Lucia, Kieran; Bastian or Lucia to Ike) and give no items.
- **Loyalty scene:** a victory scene sets the flag that gives Elincia **Amiti** instead of Slim Sword in C27. It depends on survivors among Geoffrey, Lucia and Bastian; the exact combination is not decoded. Keep all three alive.

**Visits**

| Village | Item | Threat |
|---|---|---|
| 34,12 (north-east) | Savior | looters spawn turn 3 at 41,14-15 |
| 12,31 (south-west) | Nihil | looters spawn turn 8 at 24-26,33 |

Both tiles have a destroy event, so a village reached by bandits is lost.

**Other items:** base conversation with Marcia and Makalov alive (no item). Drop: Antitoxin (reinforcement Berserker 26,33). Steals: Steel Lance and Javelin (Lance Knight, Soldier), Mend (Sage), Vulnerary (Swordmaster, Halberdier), Silver Lance, Javelin, Vulnerary (Wyvern Lord), Mend (Bishop), Silver Blade, Short Axe, Elixir (Rikard).

**Bonus EXP:** 400 for 7 turns or less, -40 per extra turn.

**Difficult:** wiki 43 + 18; data 43 placed, 17 reinforcements + Black Knight.

| Trigger | Units | Spawn |
|---|---|---|
| turn 3 | Berserker Lv 7 (goes for Geoffrey), 2 Bandits | 41,14-15 |
| turn 6 | Black Knight | 32,33 |
| turn 7 | Bishop, Halberdier, 2 Soldiers (go for Geoffrey) | 10-12,26-27 |
| turn 8 | Berserker Lv 5, 2 Bandits | 24-26,33 |
| area A: x 10-41,y 10-20, or x 10-26,y 21-33 | 2 Lance Knights (go for Ike) | 29-30,11 |
| area B: x 10-26,y 10-25 | Wyvern Lord + 4 Wyvern Riders (3 north go for Geoffrey, 2 south) | 39-41,10-11 and 32-34,32 |

**Strategy**
- Wiki: Rikard (19,32; Paladin Lv 15, HP 48, Silver Blade, Short Axe) starts moving on turn 7.
- **Black Knight:** cannot be damaged and does not act; if Ike attacks him he leaves. Avoid unless wanted for the scene.
- Data: Iron Ballistae at (22,22), (26,10), (16,31).
- Data: the main dangers are Geoffrey dying (several reinforcements target him, and Bandits/Wyverns come at him) and the villages.

**Shops:** Steel Sword/Lance/Axe/Bow, Silver Axe, Silver Bow, Iron Axe, Iron Bow, Javelin, Thunder, Elthunder, Shine, Dagger; Heal, Mend, Vulnerary.

## C26: Ch.25 Strange Lands

**Objective:** Rout. Lose: Ike dies. No turn limit. Deploy 1-12.

**Join: Largo** (Berserker Lv 7): base conversation "Man", **Calill alive**, and answer the prompt with the accepting (first) choice. The conversation is marked as viewed before the prompt, and declining only sets a flag that no script reads, so treat declining as permanent.

**Items:** drops Purge (Bishop 8,4), Laguzslayer (Swordmaster 21,10), Bolt Axe (Gromell). Steals: Vulnerary (Halberdier), Mend x2 and Physic (Bishops), Steel Axe and Steel Bow (Warriors), Mend (Sage), Steel Lance and Short Spear (Halberdiers), Elixir (Gromell), Vulnerary (reinforcement Wyvern Lord). No visits or chests.

**Bonus EXP:** 300 for 7 turns or less, -30 per extra turn.

**Difficult:** wiki 29 + 6; data matches.

| Trigger | Units | Spawn |
|---|---|---|
| enter x 3-24, y 3-16 | Wyvern Lord + 2 Wyvern Riders | 4-6,3 |
| enter x 3-24, y 3-12 | Raven Lv 12, 2 Cats | 18,3 and 8-9,3 |

**Strategy**
- Wiki: Gromell (12,7; Wyvern Lord Lv 14, Bolt Axe) moves when a unit is in his range.
- Data: enemies at (4,11), (7,6), (8,6), (9,6), (11,7), (13,6), (16,7), (17,5), (18,5), (21,10), (23,11) switch to a boulder attack when the player crosses the matching trigger area below them. Watch chokepoints under ledges. The wiki does not mention it.
- Data: Onagers at (7,15) and (22,10), Iron Ballista at (12,5).

**Shops:** Iron Sword, Iron Lance, Steel Sword/Lance/Axe/Bow, Steel Blade, Silver Sword, Hand Axe, Fire, Wind; Heal, Mend, Vulnerary.

## C27: Ch.26 Clash!

**Objective:** Seize (11,10). Lose: Ike or Elincia dies (wiki). No turn limit. Ike and Elincia forced; wiki 2-19 total.

**Join:** Elincia, automatic (Lv 1, Mend, plus Amiti if the C25 loyalty scene played, else Slim Sword).

**Items:** drops Runesword (Bertram), Silver Sword (Paladin 33,9). Laguz Axe/Lance/Bow drops are Easy/Normal only. Steals: Physic (Bishop), Steel Bow, Longbow (Snipers), Steel Lance, Short Spear (Halberdiers), Meteor, Elfire, Mend (Sage), Killer Lance, Short Spear (General), Sleep, Physic (Bishop), Steel Blade, Short Axe (Paladin), Elixir and Spear (Bertram); reinforcement Sages: Blizzard, Elwind, Mend, Meteor, Bolganone, Physic, Elixir; reinforcement Paladins: Laguz Bow, Steel/Silver Sword, Iron Bow, Silver Lance, Short Axe, Steel Blade, Steel Lance. No visits or chests. Base talk needs Reyson alive (no item).

**Bonus EXP:** 500 for 13 turns or less, -40 per extra turn.

**Difficult:** wiki 44 + 28; data matches.

| Turn | Units | Spawn |
|---|---|---|
| 4 | 3 Wyvern Lords | 29-34,5-6 |
| 5 | 3 Paladins | 15-16,8-9 |
| 7 | Swordmaster Lv 10, 3 Sages (Blizzard, Thoron, Bolganone/Meteor/Physic) | 10-12,11-12 |
| 9 | 3 Paladins (repeat of turn 5) | 15-16,8-9 |
| 10 | 4 Paladins | 15-16,8-9 |
| 13 | 6 Paladins | 15-16,7-9 |
| 16 | 5 Wyvern Lords | 21-24,5-8 |

**Strategy**
- Wiki: use Elincia as a healer, not an attacker (low HP and Str).
- **Bertram** (11,10): does not move; does not attack Elincia in enemy phase. Paladin Lv 19, HP 48-49, Str 22, Spd 20-22, Def 23-25, Res 19, Runesword, Spear, Elixir, Daunt.
- Data: enemy weapons include a Brave Sword, Knight Killers, Laguz weapons and Sleep. Clearing by turn 13 also avoids the turn 16 wyverns.

**Shops:** Iron Axe, Iron Bow, Steel Sword/Lance/Axe/Bow, Slim Sword, Silver Lance, Javelin, Elfire, Thunder, Light, Knife; Heal, Mend, Restore, Vulnerary, Pure Water.

## C28: Ch.27 Moment of Fate, stage 1

**Objective:** Arrive at (16,3). Lose: Ike (or Elincia, if on the map) dies. No turn limit. Deploy 1-11.

**Note:** wiki: Elincia is not available in the next chapter; whatever she carries at the end of this chapter (for example a Full Guard) stays unavailable until the finale. Strip her first.

**Chests** (Thief, Sothe/Volke, or Chest Keys)

| Tile | Item |
|---|---|
| 4,7 | Bolganone |
| 5,6 | Resolve |
| 6,7 | Laguz Axe |
| 26,7 | Fortify |
| 28,7 | Spear |
| 11,12 | Silver Lance |
| 21,12 | Physic |

Doors: (16,11), (11,18), (21,18), (5,14), (27,14).

**Deadline:** 3 enemy Thieves start at (29,29), (28,30), (3,28), loot and escape via (6,11) and (26,11). Kill them early. Whether a looted item can be recovered is not stated (none of the chest items is flagged as their drop).

**Drops:** Occult (Hafedd), Double Bow (Thief at 3,28), Silver Lance (General 21,19), Door Key (Swordmasters 8,16 and 28,18), Chest Key (Sage 27,8; Sniper 15,12; General 5,12), Antitoxin (Warrior 7,28; data only).
**Steals:** Bolting x2, Elthunder x2, Physic, Vulnerary, Meteor, Elfire (Sages), Physic, Silence (Bishop), Spear, Brave Lance (Hafedd).

**Bonus EXP:** paid after stage 2 on the sum of both stages: 400 for 19 turns or less, -30 per extra turn.

**Difficult:** wiki 50 enemies, no reinforcements; data matches (47 + 3 Thieves). One group wakes when a unit enters x 9-23, y 4-10.

**Boss Hafedd** (16,3): does not move. Halberdier Lv 17, HP 46, Str 20, Skl 26, Spd 20, Def 22+2, Res 18+2, Brave Lance, Spear, Knight Ward, Occult (drop), Miracle.

**Shops:** Iron Sword/Lance, Steel Sword/Lance/Axe/Bow, Silver Axe, Hand Axe, Fire, Elwind, Shine, Stiletto; Heal, Mend, Restore, Vulnerary, Antitoxin, Pure Water.

**Prepare for stage 2 before starting stage 1:** whether there is any preparation between the stages is not stated. Assume Ike's skills, stats and items, and Mist's, must be ready now.

## C29: Ch.27 stage 2, the Black Knight duel

**Units:** Ike (9,7, has Ragnell automatically) and Mist (10,8), only if Mist is alive.

**Ways it ends**
1. Kill the Black Knight: sets the "beaten" flag. **Nasir** joins next chapter.
2. Escape south (tiles 8-10,12): story continues. **Ena** joins instead.
3. Five turns pass (ends after the 5th enemy phase): same as not beating him.
4. Ike dies: game over (wiki: restart from stage 1).

No level or skill is required by script. The requirement is simply damage in time.

**Black Knight** (9,4): General Lv 20, HP 60, Str 30, Mag 17, Skl 30, Spd 27, Lck 11, Def 30+5, Res 22, Alondite, Renewal, Luna. Only Ragnell damages him. He moves toward Ike, ignores Mist. Data also tags him with a charisma skill. Ignore the "does not move" variant on the wiki (that is for easier modes).

**Reinforcements (turn 3):** 2 Halberdiers at (5,4) and (13,4), 1 Bishop (Shine, Physic) at (14,4). They do not attack Ike; they can attack Mist.

**Wiki strategy (its numbers, not checked against data)**
- Ike needs 24+ attack speed (to avoid being doubled); he cannot double the Black Knight.
- A maxed Ike deals 9 and takes 19; Luna adds 15. Two Lunas in a row kill him. Renewal gives the Black Knight 6 per turn.
- Attack from range 2 (Ragnell) on your own turn to deny Luna.
- Brute force: 26 Str, attack every turn and counter on enemy phase, about 86% with 91 displayed hit; HP 60, Def 21 before Ragnell to survive.
- Nihil on Ike removes Luna (with 60 HP, 14 Def is enough). Nihil comes from the C25 south-west village.
- Aether (Occult) is the best help when Str is short: 24 Str needs 1 proc, 22 needs 2, 20 needs 3.
- Wrath (works below 50% HP) with Nihil is the other route: 25 Str needs 1 crit, 23 needs 3; Mist wants 18-20 Mag with a Mend so she does not over-heal him out of range.
- Hit: two Ashera Icons, capped Skill and good biorhythm give 100%.
- Mist should survive the adds; Runesword lets her heal herself while her actions go to Ike.

Winning affects only which dragon joins (Nasir or Ena) and story scenes, as far as scripts show.

## C30: Ch.28 Twisted Tower

**Objective:** Seize (8,7). Lose: Ike dies. No turn limit. Deploy 1-12; Tibarn is on the map as an extra (at 34,8; data gives him a Laguz Band).

**Join:** **Nasir** (White Dragon, wiki Lv 18, HP 56) if the Black Knight was killed; **Ena** (Red Dragon, wiki Lv 10, HP 52) if not. Automatic.
**Leaves:** Elincia is removed for this map.

**Base conversation (only here):** with Elincia, Tanith and Marcia alive and Marcia promoted to Falcon Knight, all three learn Triangle Attack. Not in the wiki.

**Items:** drop Rexbolt (Heddwyn). Steals (Difficult): Bolting and Elixir (Heddwyn), Longbow, Steel Bow (Sniper), Mend (Sage), Mend, Silence, Sleep (Bishops), Steel Bow, Steel Axe (Warriors). No visits or chests.

**Bonus EXP:** 400 for 10 turns or less, -30 per extra turn.

**Difficult:** wiki 42 + 13; data matches. Many laguz including 5 Red Dragons.

| Trigger | Units | Spawn |
|---|---|---|
| turn 5 | 2 Cats | 8-9,9-10 |
| turn 6 | Raven, 2 Hawks | 4-13,6-9 |
| turn 8 | 2 Tigers | 5,10 and 11,10 |
| turn 9 | Raven, 2 Hawks (repeat of turn 6) | 4-13,6-9 |
| enter the upper-west zone (roughly x 3-15, y 3-17) while Heddwyn lives | 3 Tigers Lv 10 | 7-9,9-10 |

**Strategy**
- Wiki: keep Tibarn healed; bows and Wind magic can kill him.
- **Heddwyn** (8,7): does not move. Sage Lv 18, HP 40, Mag 18-21, Skl 17-18+3, Spd 19-21, Res 24, Rexbolt, long-range Bolting.
- Data: the area includes the tiles around Heddwyn, so expect the 3 Tigers unless he dies before anyone steps in.

**Shops:** Iron Axe, Iron Bow, Steel Sword/Lance/Axe/Bow, Silver Blade, Silver Bow, Javelin, Elfire, Wind, Thunder, Elthunder, Light; Heal, Mend, Restore, Vulnerary, Pure Water.

## C31: Endgame, Repatriation

**Objective:** Defeat Ashnard (both forms). Lose: Ike or Elincia dies (wiki). No turn limit. Deploy: wiki 2-14 plus 1. Ike forced; Nasir or Ena forced; Elincia is in the lose condition.

**Base talks (no items):** one needs Nasir alive; one needs Reyson, Janaff and Ulki; one needs Ranulf, Lethe and Mordecai. There is also an opening yes/no prompt for Ike's speech (sets a flag; effect not decoded).

**Extra ally (Tibarn, Naesala or Giffca):** on Difficult the prompt comes after Ashnard's first form falls, and the ally appears at the south start (31,45) at the next player phase, already transformed with a Laguz Band and Elixir (Naesala also a Coin). The menu also has a "none" option. The pick matters for the epilogue (a flag records Naesala).

| Ally | Lv | HP (wiki) | Skills (data tags) |
|---|---|---|---|
| Tibarn (Hawk) | 18 | 63 | wing shield, rescue |
| Naesala (Raven) | 17 | 57 | flutter, ambush |
| Giffca (Lion) | 20 | 68 | snarl (roar) |

Which to pick: not stated.

**Ashnard** (31,18). Only Ragnell (Ike), Nasir, Ena, Tibarn, Naesala and Giffca can damage him. Renewal, Daunt, Gurgurant.

| Form | HP | Str | Mag | Skl | Spd | Lck | Def | Res | Mov |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 60 | 35 | 16 | 27 | 27 | 0 | 35 | 26 | 10 |
| 2 | 80 | 40 | 25 | 30 | 28 | 10 | 35 | 30 | 10 |

He starts moving on turn 9, or earlier once a unit enters x 15-47, y 15-19 (data). The second form appears where he fell.

**Bryce** (31,24): General Lv 20, HP 54, Str 28, Skl 26, Spd 18, Def 27, Res 18, Wishblade, Elixir, Daunt, Guard; drops Speedwing.

**Items:** drop Speedwing (Bryce). Steals: Silence, Elixir, Sleep, Fortify, Rexaura (Bishops), Vulnerary (many Paladins, Sage, Swordmaster), Thoron, Meteor (Sages), Steel/Silver Sword, Steel/Silver Lance, Killing Edge, Iron Axe (Paladins).

**Bonus EXP:** none.

**Difficult:** wiki 40 + 5. Data: 39 + Ashnard. Turn 10: Bishop Lv 15 and 4 Paladins (Lv 14-16, one Brave Lance) at 27-35,15-17, and nine enemies around the throne approach (x 23-39, y 23-25) become aggressive. Enemy groups also wake on entering x 15-47,y 15-30 and x 26-36,y 31-32. Data: 3 Red Dragons, a Bolting Sage at (31,34).

**Strategy**
- Wiki: Ashnard comes to you at turn 9 if you have not entered his range.
- Data: the damage dealers against him are only Ike, the dragon and the chosen ally, so bring all three to the throne healthy. Elincia and others are support.

**Shops:** Steel and Silver Sword/Lance/Axe/Bow, Elfire, Elwind, Elthunder, Shine, Stiletto; Heal, Mend, Physic, Recover, Restore, Vulnerary, Elixir, Pure Water.

## Trial Maps

Mercenaries and The Battle Begins are the Prologue and Ch.1, not trial maps. Strange Turn is a trial map. The six wiki pages are stubs with no strategy, items, shops or character lists.

| Map | Unlock | Objective | Player slots (wiki, asterisked) | Enemies (wiki, start + reinforcements) |
|---|---|---|---|---|
| Hillside Battle (1st) | clear the story once, any difficulty | Rout | 8 | 31+18 |
| Lonely Isle (2nd) | clear once on Normal or higher | Defend 8 turns; also lose if enemy seizes | 11 | 22+46 |
| Strange Turn (3rd) | clear once on Difficult or higher | Rout | 6 | 17+72 |
| Desperation (4th) | link The Blazing Blade or The Sacred Stones (JP: Binding Blade) | Arrive within 15 turns | 8 | 47+12 |
| Escape (5th) | link The Blazing Blade | Reach the escape point | 10 | 40+16 |
| Trapped (6th) | link The Sacred Stones | Defend 10 turns | 13 | 36+48 |

- Lose condition in all: Ike dies (plus the extras above).
- What the asterisk on slot counts means, and which difficulty the enemy totals are for: not stated.
- Trial-only characters named by the wiki: Ashnard, Bryce, Oliver, Petrine, Shiharam. Which map offers whom: not stated.
- Whether progress, EXP, items or losses carry anywhere: not stated. Data: the trial scripts (C91-C96) contain no item-grant calls.
- Data: Desperation (C94) has a 15-turn game-over check. Escape (C95) reinforcements are tied to four doors being opened.
- Trial maps were not decoded into the digest, so none of this is cross-checked beyond the two points above.

## Conflicts (wiki vs data)

1. C25 shop: wiki lists Silver Lance; data shop does not.
2. C30 shop: data sells Wind; wiki marks it Easy/Normal only.
3. C28: data has an Antitoxin drop on the Warrior at (7,28); wiki omits it.
4. C31: wiki says a Bishop drops Physic; data has no drop flag on any Bishop (the Physic Bishop is at 31,15).
5. Join levels, settled: the wiki is right (`data.md` DAT-11).
6. Lose condition: the data chapter record shows "Ike dies" for C27, C28 and C31; wiki adds Elincia (scripts blank that extra line only when she is absent, which supports the wiki).
7. C24: wiki omits Haar leaving and returning, Bastian and Lucia's appearance, and the pitfalls.
8. C30: Triangle Attack base conversation is in data only.
9. Digest errors: fixed. The decompiler now keeps both halves of combined conditions (`data.md` DAT-09).

## Missables and deadlines

| What | Deadline |
|---|---|
| Hammerne (Soren base talk) | C24 preparations |
| Haar and Brave Axe (Jill) | before C24 seize; do not kill him |
| Savior village (34,12) | C25, before looters from turn 3 arrive |
| Nihil village (12,31) | C25, before looters from turn 8 arrive |
| Geoffrey joins | survive C25 |
| Amiti for Elincia | loyalty scene at end of C25 (keep Geoffrey, Lucia, Bastian alive) |
| Largo | C26 base, Calill alive, accept |
| C28 chests | C28, before Thieves loot and escape |
| Occult, Double Bow, other drops | C28 |
| Nasir (instead of Ena) | kill the Black Knight within 5 turns in C29 |
| Elincia's inventory | strip before C28 ends (unused in C30) |
| Triangle Attack | C30 base |
| All steals and drops | before that map ends |
