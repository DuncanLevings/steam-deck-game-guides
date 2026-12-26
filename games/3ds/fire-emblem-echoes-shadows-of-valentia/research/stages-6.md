# Stage notes 6: Act 4, Celica's side

Block: from the Temple of Mila (Act 4 start) to the roof of Duma Tower. Numbers are for **Hard**, original game unless a "Mod" line says otherwise.

**How to read this**

- Tags: [D] decoded data or script, [W] Fire Emblem Wiki, [G] WoD guide, [S] Samurai Gamers, [F] Serenes, (inf.) own inference.
- Stats are HP/Atk/Skl/Spd/Lck/Def/Res, class values without the weapon. A shield bonus is shown as (+n).
- Tiles are `x,y`. y grows to the south.
- AI words: **hunts** = walks at the nearest unit from turn 1. **Holds** = waits until someone is in its range. **Stays** = never walks, hits only what it can reach. **Summons** = never attacks on its own turn.
- "Waits ~N" = holds until about turn N, or until someone is in range. The turn is read from an AI number, so (inf.).

---

## 1. Overview

### 1.1 Recommended order

| # | Place | Why now |
|---|---|---|
| 1 | Temple of Mila, basement | Mage Ring, Nomah, Silver Platter, springs, promotions. Opens with Act 4 |
| 2 | Dead Man's Mire | Only road north |
| 3 | Mire Boneyard | On the road. One group on the first visit |
| 4 | Dolth Keep, battle | Conrad joins after it |
| 5 | Dolth Keep, interior | Way into the forest |
| 6 | Lost Treescape | Three chests, statue, spring at the exit |
| 7 | Sage's Hamlet | **Halcyon first** (unlocks Alm's Hero class and the road out). Forge, peddlers, base talks |
| 8 | Pause: play Alm to the point where his peddler gifts are ready | Lets the Hexlock Shield cross and come back. Optional |
| 9 | Duma Gate | Hardest fight of the block |
| 10 | Swamps of Duma | Jedah, six player turns |
| 11 | Duma Tower, basement and floors 1-4 | Ladyblade, Cog, Duma Moss, four guard battles |
| 12 | **Stop at the last stairs.** Do the closing checklist in 1.6 | The roof ends Celica's half |
| 13 | Tower roof | Scene only. Celica's army leaves the map until the final battle |

- Roads [D]: Temple of Mila, Dead Man's Mire, Mire Boneyard, Dolth Keep, (inside) Lost Treescape, Sage's Hamlet, Duma Gate, Swamps of Duma, Duma Tower. All of them are open in Acts 4, 5 and 6 of the map tables. Celica's army is the thing that goes missing, not the roads.
- The hamlet's exit to the world map stays locked until she has spoken to Halcyon [D]. Before that, the only way out is back into the forest.
- Clearing Duma Gate opens a short road to Mire Boneyard [D, digest].

**Halcyon before Alm needs him.** Alm cannot become a Hero until Celica has had Halcyon's scene [D, flag `G_アルム転職許可`]. So Celica should reach the hamlet before Alm's hard fights. [W] took Celica's side after Alm had beaten Nuibaba. That works, but the promotion comes later than it could.

### 1.2 Turn budget (Blitzkrieg, 500 over all battles)

| Battle | [W] run | Safe target |
|---|---|---|
| Dead Man's Mire | 6 | 8 |
| Mire Boneyard | 2 | 3 |
| Dolth Keep | 8 | 11 |
| Duma Gate | 8 | 11 |
| Swamps of Duma | 4 | 6 to 8 |
| Tower floor 1, 2, 3, 4 | 2, 2, 3, 5 | 4, 4, 5, 7 |
| **Total** | **40** | **about 60** |

Forest and tower skirmishes come on top. Turns spent before a retreat also count [G].

### 1.3 Party on arrival

[W] and [G] give no level table for this block. The levels here are (inf.), from the level requirements and the enemy levels.

| Unit | Normal level | Job here |
|---|---|---|
| Celica | Princess 3-6 (changed by the story at the end of Act 3) | Magic, Seraphim against terrors |
| Saber | Dread Fighter 1-4 | Front. **Dread Fighters halve magic and get +5 Res** [D], so he is the answer to witches |
| Kamui, Jesse, Deen | Dread Fighter 1-3, or Myrmidon 8+ | Second and third front units. Deen and Sonya exclude each other |
| Palla, Catria, Est | Falcon Knight 1-4 | Kill terrors (Banish: +10 Atk against them [D]). Swamp does not hurt them |
| Valbar | Baron, or Knight close to 10 | Wall against Fiends. **Weak to witches** (low Res, doubled) |
| Leon | Sniper, or Bow Knight 1-3 | Long range |
| Mae | Priestess | Aura, Seraphim |
| Boey, Sonya | Sage / Priestess | Sagittae, Excalibur |
| Genny | Saint | Physic, Expel, Invoke. Swamp does not hurt her |
| Atlas | By class | Damage |
| Nomah | Sage 7: 28/12/16/8/1/6/14 | Excalibur and Sagittae at once. Growths 10-25%, so a stopgap |
| Conrad | Paladin 7: 32/15/18/16/8/10/12, Blessed Lance | Joins after Dolth Keep. Good at once |

### 1.4 Class changes due

| Who | Change | Level | Where |
|---|---|---|---|
| Celica | Priestess to Princess | None. **Automatic in the Temple of Mila scene that ends Act 3** [D]. Not at the hamlet | Already done |
| Mercenary line | Myrmidon to Dread Fighter | 10 | Mila statue: temple basement, Treescape, Tower |
| Valbar | Knight to Baron | 10 | same |
| Leon | Sniper to Bow Knight | 10 | same |
| Sisters | Pegasus to Falcon Knight | 12 | same |
| Genny | Cleric to Saint | 12 | same |
| Boey | Mage to Sage | 12 | same |
| Mae, Sonya | Mage to Priestess | 14 | same |
| Conrad | Paladin to Gold Knight | 10 | same |

- Statues in this block: temple basement, Lost Treescape, Duma Tower basement [D]. The hamlet has none.
- Promote before Duma Gate. It lifts low stats to the new class's floor, except Resistance.
- After the roof Celica's units cannot change class until Act 6 [W], and they do fight in the final battle. **So every change they need for the final battle must be made before the roof.**
- Spells worth a level: Genny Physic 8, Expel 12. Mae Aura 9, Seraphim 14. Boey Sagittae 12, Excalibur 18. Celica Excalibur 15, Ragnarok 20. The level is the level inside the class line as shown on the spell screen [D].

### 1.5 Forging

- The hamlet has a smithy. It is the first one on this road, so do the shopping there. There is no other in the block.
- Income here: 1 Gold Mark each from Garcia and Jamil, a Silver Purse++ and some marks in the tower.

| Buy | Cost | Gain |
|---|---|---|
| Silver Bow to **Killer Bow**, for Leon | 100 silver | Mt 4, crit 20, Hunter's Volley. [G] advises it before Duma Gate |
| Silver Sword up to +5, for Saber | 400 silver in all | +4 Mt, learns Roundhouse |
| Steel Sword to Zweihänder | 1 gold | A strong second sword |
| Steel Bow to Longbow | 1 gold | Range 2-4, but Wt 4 and no answer up close |
| Silver Lance +1 to +2, for a sister or Conrad | Cheap first steps | Anti-Fiend damage. Conrad's Blessed Lance is already good against terrors |

Enemies in this block have 0 Luck in the original [D], so crit is never reduced. Crit weapons are worth more here than anywhere before.

### 1.6 Missables and closing checklist

| What | Closes | Note |
|---|---|---|
| **Conrad** | He joins by himself when Dolth Keep is won [D] | No talk or condition in this battle |
| Garcia's Gold Mark, Dolth's Dragon Scale and Ram Wine, Jamil's Gold Mark | End of each battle | Fixed drops [D]. They come with the kill |
| Jedah's **Dracoshield** and 500 renown | Enemy phase of turn 6 at the Swamps | Optional, see 8.1. Never require it |
| **Halcyon's scene** | Must happen before Alm can be a Hero | Not missable on this road |
| **Three peddlers of the hamlet** (and Mountain Village's one) | The roof for Celica. All peddlers are spent when Act 5 ends [D] | 4 gifts from Celica to Alm, once each |
| Nomah | Repeatable question [D], so still there later (inf.) | Take him at the start |
| The Merchant of Death chain (Alessio) | Alm clearing the Last Bastion [D]. Lost as well if unfinished at the roof [W] | Finish before Alm goes that far |
| Base talks of Celica's army | The roof, at least until Act 6 | See 6.4 |
| Duma Moss | No | Pick it up now, it is needed in Act 6 |
| Springs of tower, hamlet exit, temple | No (come back in Act 6) | But the final battle comes first, so use them now |
| Memory Prism 05, Soma, Ambrosia | No (hamlet open in Act 6) | Take now |

**Before the last stairs of the tower**

- [ ] Everyone who can change class has done it.
- [ ] Weapons are forged. Silver left with Celica is useless until Act 6. (Whether the two armies share a purse was not checked here.)
- [ ] All four peddler gifts are sent. Convoy stays with her army afterwards.
- [ ] Mage Ring decided: Alm or Celica's best mage.
- [ ] Each unit holds its final-battle item, because that is what it will carry then.
- [ ] All springs used.
- [ ] Base talks done. Quests handed in.
- [ ] Extra levels done. This is the last chance before the final battle.

### 1.7 Roaming groups on the road (Act 4)

| From | Chance | Condition | Group |
|---|---|---|---|
| Dolth Keep | 30% | After Dead Man's Mire | 5 Necrodragons: L7 47/18/3/7/0/15/13, four L5 45/17/2/6/0/14/13 |
| Duma Tower | 30% | - | 5 Necrodragons: L10 51/20/4/8/0/16/14, four L7 |
| Duma Tower | 70% | After Dolth Keep | Fiend L10 49/27/8/4/0/24/13, two Fiends L7, two Dread Fighters L3 |

- Chances and conditions are read from the placement table [D], their exact meaning is (inf.).
- A group standing next to a battle can join it [G]. Wait on the map until it has moved, with one free spot between, then fight it alone.
- Necrodragons have move 8 and Atk 17-20. Keep mages two rows back. Falcon Knights, Seraphim and Expel end them fast.
- **Mod:** Necrodragons L30-40 (75-87/37-44/14-19/18-23/17-22/31-37/25-30), some with Dracoshields. Fiends L36-39 (84-88/52/24/13/28/52/16, Gradivus, range 1-2). The L40 Necrodragon drops a Gold Mark. Avoid them until the front has 30+ Def or kills with magic.

---

## 2. Temple of Mila basement (first stop in Act 4)

| What | Where | Note |
|---|---|---|
| **Mage Ring** | Chest | Magic range +2 [D]. The best item of the block. Mage with Sagittae hits at range 5 |
| **Silver Platter** | Landing | For the quest below |
| **Nomah** | Landing, talk, say yes | Asked again if refused [D]. Recruiting is worth 100 renown |
| Mana Herbs or Honey | Statue | Statue offering here is Honey [D] |
| Springs | +100 EXP and +Attack, 2 uses each [G] | Give Attack to a front unit that stays to the end |

- **Quest: The Clumsy Cleric.** The flustered cleric in Mila's chamber wants the Silver Platter. Reward: **Nectar** and 100 renown [D].
- A Dragon Scale lies in Mila's chamber [G]. Keep it for a peddler.
- **Mod:** no change to the finds.

---

## 3. Dead Man's Mire

1. **Goal.** Rout. Lost if Celica falls (and by our rule, if anyone falls). [W] 1-15 units, [G] Celica plus 14, plus 4 extra from a neighbour. Start on the south-east shore: Celica 18,14. Others 19-20,14, 17-19,15, 16-18,16. Extras 20-22,16-17 and 19-22,18.
2. **Items.** Garcia drops a **Gold Mark** for sure (he holds it). Nothing on the ground.
3. **Terrain.** Swamp fills the middle, x 9-21, y 2-13. **5 damage per turn, no avoid.** Dry west shore: x 1-8, y 5-17. Garcia's island: x 5-8, y 0-6. Forests (40 avoid) at 8,12, 4,13, 4,5, 16,14, 21,15, 22,14. Infantry pay 2 move per swamp tile, riders 3. Fliers and Saints take no swamp damage. The south shore leads west without swamp, but it is the long way.
4. **Talks.** None that change anything. After the win a voice calls "Anthiese". No reward.
5. **Enemies: 10.**

| Unit | Stats | Tile | Acts |
|---|---|---|---|
| **Garcia**, Cantor L10 | 42/17/12/12/0/10/9, Mire (Mt 10, range 1-3) | 7,3 | Summons Gargoyles. +5 HP a turn |
| Cantor L7 | 39/15/10/10/0/8/9 | 6,2 | Summons |
| Cantor L5 | 36/14/10/9/0/8/9 | 7,11 | Summons |
| Dread Fighter L5, Steel Sword | 39/17/18/20/0/12/6, move 7 | 5,11 | Holds |
| 2 Snipers L5, Steel Bow (range 1-5 for a Sniper) | 35/14/8/8/0/8/2 | 3,9 and 5,7 | Hold |
| Arcanist L12 | 39/13/9/9/0/10/8 | 5,9 | Stays, heals |
| 3 Arcanists L8 | 35/11/7/7/0/8/8 | 6,8, 4,11, 6,10 | Hold |

   Biggest threat: the **three summoners**. They add bodies every few turns, and slow play in the swamp costs HP as well. Next is the Dread Fighter: total Atk 21, Spd 19 with the sword, so he doubles anyone slower than that (a lead of 1 is enough, speed minus weapon weight).
6. **Reinforcements.** None placed. Summons only: Gargoyles from Garcia, Bonewalkers and Revenants from the other two [G]. [W] shows the summoned ones at L5: Gargoyle 30/10/5/11/0/8/7, Bonewalker 34/12/3/3/0/9/3, Revenant 41/7/3/2/0/2/0. Summoned units do not act in the phase they appear (inf.).
7. **Plan.** (tiles [D], order (inf.), the split is [W]'s)
   - Turn 1: all but the fliers go west along the south shore: Saber first, then then Kamui or Jesse, Valbar behind. Fliers wait one row behind Saber.
   - Turn 2-3: Saber ends in the forest at 8,12 or beside it. The west group (Dread Fighter, Arcanists, Snipers) holds, so it comes in pieces. He takes magic at half damage: Mire from the L5 Cantor would be 24 minus Res, halved.
   - Turn 3-4: kill the Cantor at 7,11 and the Dread Fighter with two units plus a mage. Palla, Catria and Est fly over the swamp to the north-west, out of the reach of 5,7 (the Sniper). They can stand on swamp for free.
   - Turn 4-5: the sisters kill Garcia (42 HP, Def 10). Three hits from a lance user with 25 Atk or a Triangle Attack do it. Then the L7 Cantor.
   - Fallback: if the sisters are weak, clear the west shore first and walk north through x 5-8. Bring Physic. It costs about 3 turns.
   - Retreat to the south shore whenever a unit is under half HP. Never end a mage's turn in the swamp at low HP.
8. **Mod.** Garcia L33 52/31/21/17/14/16/25 **attacks as well as summons** and wears a Mage Ring: Mire Mt 12, Atk 43, range 1-5. Cantors L23 52/25/17/14/11/13/20. The one at 6,2 drops a Gold Purse, the one at 7,11 wears a Dracoshield (Def 26, Res 33). Dread Fighter L17 with Mercurius: 50/35/38/38/31/30/31. The two Snipers are **Bow Knights L16 with Parthia** (52/33, total 41, move 8, range 1-5). Garcia drops nothing. Do not send fliers alone: two Parthias kill them. Clear the west shore as a block first, fight the Bow Knights at the edge of their range, then go for Garcia with units of 20+ Res.
9. **Turns.** [W] 6. Safe: 8. Open: how often a Cantor summons (not decoded).

---

## 4. Mire Boneyard

1. **Goal.** Rout. 16 units on the first visit [G]. Start 17,18, 19,18, 20,20, 16,17, 17,17. Four stand on the east islet 23-25,17-18. Extras on the south shore 7-16,27-28.
2. **Items.** No fixed drop. Rusted Shield 0.04% from a Necrodragon. No boss.
3. **Terrain.** Graves give **60 avoid**: 18,18, 14,17, 25,16, 24,19, 22,16, 17,15. Supplies at 8,5.
4. **Talks.** None. Used later for quests: Gargoyle Ears and Bonewalker Oil.
5. **Enemies, first visit: 5 Necrodragons L5** 45/17/2/6/0/14/13, move 8. All hunt. Biggest threat: they fly, and all five can hit the same unit on the first enemy phase: 17 minus Def each. Skill 2 makes them miss a lot on graves.
6. **Reinforcements.** None.
7. **Plan.** Do not advance. Turn 1: Saber on the grave 18,18, another front unit on 17,15 or 14,17, Valbar between them, mages and Genny behind. No one weak on the east islet, or give them the graves 25,16 and 24,19. They arrive on enemy phase 1 or 2. Kill with Falcon Knights (Banish), Seraphim, Expel and Leon's bow (they fly). Fallback: everyone within reach of Physic, wait one more turn.
8. **Mod.** L35: 81/41/16/20/19/34/27. One drops a **Dragon Scale**, one a Silver Purse, both for sure. Total 41 Atk on five fliers kills anyone without about 25 Def. Use graves, form a closed block with mages inside, focus one dragon per turn. This is the first real wall of the block in the mod.
9. **Turns.** [W] 2. Safe: 3.

**Later visits.** Groups 1, 2, 3 and 5 come at 30% each, group 4 at 20% [D].

| Group | Who (original) | Use |
|---|---|---|
| 1 | 10 Gargoyles L10 36/12/8/14/0/10/7 | 5 of them: Gargoyle Ear 5% |
| 2 | 3 Gargoyles L10 with Ear, 4 L7, 3 Bonewalkers L12 | Ear 5%, Bonewalker Oil 3% |
| 3 | 10 Bonewalkers L10 | Oil 3% |
| 4 | **8 Entombed L1** 18/18/9/8/12/3/8 | Much experience, little risk |
| 5 | 5 Necrodragons L5 | - |

- Mod: Gargoyles L43-47 (52/37-39), Bonewalkers L29-37, **Entombed L29-33 (54-59/53, attack twice)**. The Entombed are deadly here, not free experience. Fixed drops: Silver Purses, one Gold Mark.

---

## 5. Dolth Keep and the Lost Treescape

### 5.1 Dolth Keep, battle

1. **Goal.** Rout. [W] 1-15 units, [G] Celica plus 14, plus 4. Start on the north edge: Celica 11,3. Others 12,3, 11-12,2, 8-10,1, 8-9,2. Extras 3-6,1-2 and 5, 7, 9 on y 3.
2. **Items.** Dolth drops a **Dragon Scale** (held, so he has Def 15, Res 11). The Dread Fighter at 4,15 drops **Ram Wine**.
3. **Terrain.** Swamp in two bands, y 5-6 and y 10: 5 damage a turn. Dry islets x 2-4 and x 7-11 on y 7-9. South shore y 11-13. The keep's wall is y 14, only fliers cross it. **The one door on foot is the stairs at 13,13 to 13,14, in the south-east.** Castle floor inside gives 20 avoid. A pool of swamp fills x 4-10, y 18-26. Supplies (40 avoid, +5 HP) at 3,24 and 12,24.
4. **Talks.** None. **Conrad joins by himself after the win** [D]. Paladin L7 32/15/18/16/8/10/12, Blessed Lance, 100 renown.
5. **Enemies: 9.**

| Unit | Stats | Tile | Acts |
|---|---|---|---|
| **Dolth**, Cantor L18 | 51/21/15/16/0/13(+2)/9(+2), Death (Mt 14, range 1-3) | 8,19 | Summons Necrodragons, walks to a Supplies tile, +HP a turn |
| Dread Fighter L5 | 39/17/18/20/0/12/6 | 4,15 | Holds |
| Dread Fighter L3, Steel Sword | 38/16/17/19/0/12/6 | 5,15 | Holds |
| 2 Snipers L6, Iron Bow | 36/15/9/8/0/8/2 | 6,15, 7,15 | Hold, shoot over the wall |
| Sniper L6, Steel Bow | same | 6,12 | Holds, outside the wall |
| Arcanist L6 | 33/10/6/6/0/7/8 | 9,9, 10,17, 12,19 | Hold |
| Arcanist L10, Iron Shield | 37/12/8/8/0/9/8 | 11,19 | Stays, Fortify [G] |

   Biggest threat: Dolth's **Necrodragons**, [W] L5 45/17/2/6/0/14/13. They fly over the wall and reach the back row. Second: three bows of range 1-5 around x 6-7, total Atk 17-18, which hurt the sisters most.
6. **Reinforcements.** Only Dolth's summons.
7. **Plan.** (inf. from tiles and AI)
   - Turn 1-2: cross at the east side, over the islet x 7-11, y 7-9. A front unit kills the Arcanist at 9,9. Fliers stay behind, out of 7 tiles from 6,12.
   - Turn 3: one unit crosses the second band and kills the Sniper at 6,12, or Leon shoots him. The inner Snipers now reach the shore near x 6-7. Keep to x 10 and east.
   - Turn 4-5: gather at 12-13,11-13. Saber opens through the stairs. On the narrow stairs only a few enemies can hit him.
   - Turn 5-8: kill the Arcanists on the east side first (12,19, 10,17, 11,19). The Dread Fighters come to you, one by one if you creep in.
   - Dolth: any Necrodragon goes down first, with Banish, Seraphim and bows. Then fliers cross the pool to Dolth. 51 HP, Def 15, and Death costs him HP.
   - Fallback: stop on the south shore at x 11-13 and let the dragons come to a line with mages inside. Then go in.
   - Speed option, only once no Sniper is left at the wall: the sisters fly over y 14 and kill Dolth.
8. **Mod.** Dolth L40 52/35/24/19/16/18(+13)/29(+13), attacks **and** summons, Death Mt 18: 53 magic Atk. He drops nothing. (The Dragon Scale is on a Mire Boneyard dragon instead.) Dread Fighters 52/38-39/41-42/41-42/33/33/34, one with Mercurius: they double everyone. All three archers are Bow Knights L19 52/36/42/24/30/26/19 with Longbow or Parthia (range up to 6). Fight on the north islets: step into the range of one enemy, step back, kill what follows. Dolth's Def 31, Res 42 with the shield: use physical units with crit weapons, not magic. Total Atk of 45+ needed for a clean kill.
9. **Turns.** [W] 8. Safe: 11. Dolth is worth 200 renown [D].

### 5.2 Dolth Keep, inside

Two rooms, no enemies, no chests, a few things to break [D]. The basement leads on to the forest. First time there is a scene with Conrad. **Heal and save here.** Party of 10 from now on until the hamlet.

### 5.3 Lost Treescape

- **Shape.** You enter bottom left. The way to Sage's Hamlet is top right, past a spring. Every other edge sends you to the Mila statue clearing. From the statue, each of its four exits puts you back on the opposite edge ([F]: leaving north puts you at the south entrance).
- **Signs.** Follow the stones shaped like people to reach the hamlet. The stones shaped like towers point at treasure.
- **Chests** (names [D], places [G]):

| Chest | Original | Mod |
|---|---|---|
| Top left | **Silver Bow** | Radiant Bow |
| Centre | **Silver Lance** | Saunion |
| Lower right | **Silver Sword** | Zweihänder |

- **Statue:** Mana Herbs, class changes, fatigue. **Spring at the exit:** +Defence, 3 uses [G]. Give all to Valbar or the front unit used in the final battle.
- **Grass** to cut: 30-80 bits of silver per tuft, mostly 1 mark [D].
- **Battles.** None is forced. Groups on the map (all present on the first visit):

| Group | Original | Mod |
|---|---|---|
| Fiends | 3 Fiends L5 44/24/6/3/0/21/11, one with a Javelin | L29 76/47/21/13/26/51/15, **swords do half damage**, one Silver Lance drop |
| Arcanists | 5 or 3, L10-15 (L15 42/14/10/10/0/11/8) | L30-35 (52/27/20/19/13/22/22), +10 magic hit |
| Entombed | 5 L1 18/18/9/8/12/3/8 | L32 55/53/37/35/40/8/27, **two attacks** |
| Rare, 10% | Titan L5 44/22/10/5/0/18/8 and followers, **Silver Purse** drop | Stronger, lances and bows half |

- Arena 14x14, start in the south. Fiends: use magic. Def 21 against Res 11, and Spd 3 (1 with a Javelin), so light spells double them. Put Valbar in front (24 minus his Def) and fire from two rows behind.
- **The Entombed group is the best training in the block** in the original: 18 HP, Def 3, high experience. Let weak units finish them. In the mod leave it alone.
- Come back in Act 6: a rare Vestal group appears [D].

---

## 6. Sage's Hamlet

### 6.1 Order

1. **Sage's House: talk to Halcyon.** Unlocks Alm's Hero class and the road out.
2. House: **Soma, Ambrosia, Memory Prism 05**.
3. Meeting hall: **Grimoire Ring, Wine, Sweet Cookie**. The old man there tells how Jedah works: only every fourth hit in a turn gets through.
4. Smithy: Drinking Water. Forge (see 1.5).
5. Square: three peddlers (green, blue, pink).
6. Base talks.

### 6.2 Quests

| Quest | Needs | Reward | Deadline |
|---|---|---|---|
| **Do You Ear What I Ear?** | Speak to the old man, leave the hall and come back. Then 3 **Gargoyle Ears** | A second Grimoire Ring, 100 renown | None found in the data. Still possible in Act 6 |
| **The Dram of the Gods** | Act 6 only. Medicinal Syrup, Gargoyle Ear, Bonewalker Oil, Duma Moss | Nectar after 3 map turns, repeatable | None. **Keep the Duma Moss** |

Ears are 5% drops. Sources: Mire Boneyard groups 1 and 2, tower floor 2. Do not farm now: Act 6 has the same Gargoyles and stronger units.

### 6.3 Peddlers

- Each takes one item, one time, and puts it in the other army's convoy. They work in Acts 3, 4 and 5 [D].
- Celica has **four** gifts in all: one in Mountain Village, three here. Alm has four too: one in Forest Village, three in Nuibaba's Abode.
- The gift fails when the receiver's convoy is full.

| Best use (Celica to Alm) | Why |
|---|---|
| 1. Rion Shield | 300 renown quest at Zofia Castle. Usually the Mountain Village gift. Celica can also hand it in herself in Act 6 |
| 2. Dragon Scale (temple) and 3. Dragon Scale (Dolth) | Alm can make a **Dracoshield** in Rigelian Village from 4 scales, if he has the other two [G] |
| 4. Mage Ring, or the Hexlock Shield going home | Mage Ring if one of Alm's casters (Tobin's, Kliff's or Delthea's role) will do more with it |

- Alm to Celica: the **Hexlock Shield** (Res +7 and halves magic [D]) from Fear Mountain Shrine. On a front unit it makes Duma Gate and Jedah easy to stand in front of. It can go back with a hamlet peddler [G]. That uses one gift each way.
- All four must be gone before the tower roof.

### 6.4 Base conversations

| Opens with | Talks |
|---|---|
| Act 4 | Genny 3, Saber 3, Leon 3, Palla/Catria 3, Atlas/Jesse 3, Est 2, Sonya or Deen 2, Nomah 1, Conrad 1 |
| Dolth Keep won | Mae 3, Boey 3, Valbar/Kamui 3, Est 3, Sonya or Deen 3 |
| Mire Boneyard won | Nomah 2 |
| Hamlet reached | Conrad 2 |
| Duma Gate won | Nomah 3, Conrad 3 |

After Duma Gate walk back to the hamlet once, for the last two and for the forge. The two places are neighbours. Whether these talks vanish with the act change was not decoded, so treat the roof as the deadline.

---

## 7. Duma Gate

1. **Goal.** Rout. [W] 1-16, [G] Celica plus 15, plus 4. Start south of the fort: Celica 21,19. Others 22,19, 22,20, 23,20, 24,20, 26-29,19. Extras 21-24,21-22 and 26-29,21-22.
2. **Items.** Jamil drops a **Gold Mark**. Nothing on the ground.
3. **Terrain.** Forests in the east, x 26-31, y 7-15 (40 avoid). The fort fills x 5-19, y 6-20, ringed by ramparts. **Gates on foot only on y 13: east at 18-19,13, west at 5-6,13.** Inside, a corridor runs round the walls. The halls on y 10 and y 14 open to the east corridor. The halls on y 12 and y 16 open to the west corridor only. A door at 9,13 joins hall y 14 to hall y 12. Supplies at 12,12 (Jamil) and 12,16.
4. **Talks.** None.
5. **Enemies: 20.**

| Unit | Stats | Tile | Acts |
|---|---|---|---|
| **9 Witches L7** | 27/13/14/10/0/6/14, Thunder (Mt 4, Wt 5, range 1-3) | 22,8, 23,9, 22-23,11, 23-24,12, 29,11-12, 30,10 | **Teleport anywhere and hunt from turn 1** |
| **Jamil**, Arcanist L28 | 52/20/17/16/0/17/8, Death, Fortify, Upheaval | 12,12 | Tag says hunts, [G] says he does not move |
| Cantor L12 | 44/18/12/13/0/10/9 | 9,12 | Summons Gargoyles |
| Dread Fighter L8, **Lightning Sword** (magic, Mt 15 fixed power, range 1-2) | 42/19/20/22/0/13/6 | 10,12 | Stays |
| 4 Dread Fighters L5 | 39/17/18/20/0/12/6 | 11-12,8, 11-12,14 | Stay |
| 2 Fiends L5, Javelin | 44/24/6/3/0/21/11 | 11,12, 11,16 | Stay near their hall |
| 2 Arcanists L14 | 41/14/10/10/0/11/8 | 14,16, 10,16 | Stay |

   Biggest threat: **the Witches**. One hit is 17 minus Res. Nine of them can all pick the same victim in one enemy phase, and their speed after weight is 5, so they double anyone whose own speed after weight is 4 or less (Valbar, shield carriers). Against Res 2 that is 15 a hit, and three hits kill most units.
   **Upheaval** hits the whole army about every fifth turn [D number, meaning (inf.)]. [G]: about 18 damage, he glows purple the turn before. [W]: it does not kill. Even so it makes the next Witch a killer.
6. **Reinforcements.** Only the Cantor's Gargoyles.
7. **Plan.** ([W] outline, details (inf.))
   - **Party.** Leave Valbar out, or give him the Hexlock Shield. Heaviest magic resistance goes outside: Saber, Kamui, Jesse, Deen as Dread Fighters (half damage: 17 minus 10, then halved, about 3), Genny, Mae, Catria, Nomah.
   - **Turn 1.** Do not walk to the gate. Units that can reach a Witch without ending alone kill one or two (24,12 and 29,12 are the nearest). If in doubt skip this. The rest form a block in the south-east corner, x 26-29, y 19-22: **Dread Fighters and Saints outside, weak ones inside with every side taken**. A Witch needs a free tile within range 3, so inside units can still be hit across one row. Everybody at full HP.
   - Genny's Invoke puts phantoms to the north as bait [W].
   - **Enemy phase 1-2.** The Witches come. 27 HP, Def 6: any counter-hit of 20 Atk takes half. Physical units kill them, magic does not (Res 14).
   - **Turn 2-3.** Kill all that came. Heal. Do not leave the block before all nine are dead. Count them.
   - **Turn 4-6.** Go in by the east gate. The Dread Fighters attack only what they reach, so bring one out at a time: a front unit stands at the edge, ends there, mages finish. Hall y 14 first, then the door at 9,13.
   - **Turn 6-8.** Fliers can cross the wall to the Cantor. Kill him before Jamil. Then Jamil: 52 HP, Def 17, Res 8, Fortify and Supplies heal him. **Magic, Leon, and crits, all in one turn.**
   - When Jamil glows, everybody to more than 20 HP before the turn ends.
   - Fallback: if someone is under half HP after turn 2, go back to the south edge and heal two turns. The fort does not chase. Only Gargoyles come.
8. **Mod.** Witches L22 39/22/17/21/15/10/30 (two with Mage Rings, range 5): hit is 26 minus Res, attack speed 16, so they **double most of the army**. Nine of them kill two units per phase. No Invoke in the mod. Do this: a closed block with a high-Res unit on each outer tile and nobody below 45 HP or Res 15 in reach, Hexlock Shield on the weakest needed unit, bench the rest. Go in with 8 strong units, not 16 mixed ones. Jamil L48 52/34/27/25/17/29/27, Death 52 Atk, drops a **Mage Ring**. The Cantor (L28, attacks too) drops the Gold Mark. The Dread Fighter at 10,12 (52/39/42/42/38/39/40) drops the **Lightning Sword**. The other four carry Golden Swords with 40 crit. Fiends 76/47/21/13/26/51/15 with Saunion (range 2-3). Kill the Fiends with magic. Bring each Dread Fighter out alone.
9. **Turns.** [W] 8. Safe: 11. Jamil 100 renown [D].

After it: hamlet for Nomah 3, Conrad 3, forge. Save.

---

## 8. Swamps of Duma

1. **Goal.** The screen says rout. In truth: rout, and Jedah leaves by himself. See 8.1. [W] 1-16 units. **The army starts split:**
   - East bank: Celica 18,14, and 17,14, 19,14, 20,15. Extras 19-21,16-17.
   - West bank: 7,14, 6,15, 5,14, 4,13, 3,13. Extras 4-7,15-16.
2. **Items.** Jedah drops a **Dracoshield** if killed.
3. **Terrain.** The same ground as Dead Man's Mire. Swamp in the middle, x 9-21, y 2-13, 5 damage a turn, no avoid. Forests 8,12, 4,13, 16,14, 21,15, 22,14. The north-west island is dry.
4. **Talks.** Sonya attacking Jedah gives extra lines, once. Saber speaks after the battle. Nothing is lost without them.
5. **Enemies: 7.**

| Unit | Stats | Tile | Acts |
|---|---|---|---|
| **Jedah**, Cantor L20 | 52/23/17/16(-10)/0/16(+13)/12(+13): **Def 29, Res 25, Spd 6**. Death (Mt 14, range 1-3) | 22,9 | Summons Mogalls, walks toward his own side. Never attacks first, does answer |
| Mogall L8 | 39/18/13/22/0/11/4, move 3 | 13,7 | Hunts, can split |
| 3 Fiends L8, Silver Lance | 47/26/7/4/0/23/12, move 4 | 14,10, 11,9, 10,6 | Hunt |
| 2 Fiends L8, Javelin | same | 19,7, 16,7 | Hunt |

   Biggest threat: the Fiends. Total Atk 34 with the Silver Lance, 29 with the Javelin at range 2. A mage falls to one double. They have Spd 2 after weight, so in practice they strike once.
6. **Reinforcements.** Jedah's Mogalls (39/18, eyes, magic attack). When he goes they all go [D].
7. **Plan.** ((inf.) from tiles; the Fiends cross swamp unhurt and come to you)
   - Setup: put Valbar and two magic users or Leon on the west bank, Saber or Conrad with Celica, Mae and Boey on the east bank. **Neither half may be all mages.** Swap places on the preparation screen.
   - Turn 1: stay on dry ground. Front unit on a forest: 8,12 in the west, 16,14 in the east. Mages two rows behind.
   - Turn 2-4: the Fiends arrive one at a time. Hit them with Seraphim, Excalibur or a Falcon Knight's lance (Banish). Expel does not remove them, they are great terrors. Res 12, 47 HP: two or three spells each.
   - Do not step within range 3 of Jedah unless you mean to fight him.
   - Fallback: fall back south along each bank. Fiends have move 4, nobody is caught by surprise.
8. **Mod.** Jedah L36 52/40/41/40(-10)/25/40(+13)/41(+13): Def 53, Res 54. He **attacks**: Death 58 magic Atk, range 3. **He cannot be hurt by this army. Stay out of his reach** (move 4 plus range 3) and let the time run. Fiends L32 79/50/22/13/27/52/15, **Gradivus** (total 62, range 1-2, hit 100), swords do half. The one at 10,6 drops **Gradivus**. Only magic hurts them (Res 15). Start everyone as far south as possible, one Fiend at a time, and use Hexlock on the unit Jedah can reach. If a kill plan fails, retreat from the map is allowed and only the first enemies come back [G].
9. **Turns.** [W] 4. Safe: 6-8. Jedah is worth 500 renown on Hard, 300 on Normal [D].

### 8.1 Can Jedah be beaten here? Yes. Must he? No

**What the script does** [D, `ドーマの沼.cmb`]

- On turn 6, at the start of the enemy phase, he speaks, warps out and is removed, with every Mogall. **So we get six full player phases.** (That it is the enemy phase comes from the side number in the event, (inf.).)
- The win is declared at that point only when no other enemy is left. **If Fiends still live, the battle goes on without him.**
- He is an ordinary placed unit with a sure-drop Dracoshield, and the defeat table has 500 renown for him. Killing him takes the Mogalls away as well.
- No flag records the kill. The story, the tower and the final battle stay the same.

**Why it is hard**

- Duma's Gift: only every **fourth round of combat** against him does damage. The count starts again after each one.
- He heals 10 HP a turn. Def 29, Res 25.
- So: three units touch him for nothing, the fourth does the damage. 31 damage every second turn, or 24 on three turns in a row [W].

**What works**

| Fourth hitter | Damage per round | Notes |
|---|---|---|
| Celica, **Ragnarok** (learned at Celica 20 on the spell list), Atk 18 | 13 x 2 = 26 if her speed is 15 or more | Three turns in a row kill him. Costs 10 HP a cast. **With the Mage Ring she casts from 4 tiles, and he cannot answer** |
| Saber, Silver Sword +5, Roundhouse | about 17, crit x3 | One crit kills with 18 damage. Luck 0 |
| Zweihänder, Tigerstance | Depends on skill | [W] option |

- The three free touches come from the Mage Ring holder, a Longbow (range 4), or units with the Hexlock Shield or Dread Fighters (Death does 37 minus Res, halved for them).
- Time: he stands at 22,9, nine tiles from Celica's start. Realistic is turns 4, 5 and 6. The Fiends must be dealt with at the same time by the west half.

**Verdict.** *Optional bonus, original game only.*

- **Try** if Celica has Ragnarok, 15+ speed and 18+ attack, the Mage Ring is in her army, and two or more Fiends are dead by turn 3.
- **Otherwise let him go.** Prize: a Dracoshield (+13 Def, +13 Res, 5 HP a turn, but weight 10) and 500 renown. A second one can be made in Rigelian Village from 4 Dragon Scales, and Desaix may have given one in Act 1.
- There is no second try after the battle is won. A soft reset to the save before the map is allowed, but it is time, not need. For any checklist: item and renown are not needed for 100%.
- In the mod: no.

---

## 9. Duma Tower

Party of 10. **Leaving the tower brings the guard groups back**; going down to the Mila statue does not [W]. So fight 1 to 4 in one visit, and heal at the statue between floors.

### 9.1 Rooms

| Floor | Take | Springs [G] | Groups that walk about |
|---|---|---|---|
| Basement (stairs on the left of floor 1) | Statue: **Mana Herbs, Duma Moss**. Class change, fatigue | - | - |
| 1 | Chests: **Ladyblade, Silver Purse++** | +Speed, +Luck, 2 uses | Arcanists L12-20, Witches L12 31/16/15/11/0/7/14 |
| 2 | **Cog** behind a breakable wall near the entrance | +Skill, 2 uses. Fatigue, no limit | Gargoyles L20-24 (Ear 5% on the L24), Bonewalkers L20 with Shadow Sword, Revenants L28. Rare: Fafnir group |
| 3 | - | +HP, 2 uses | Dread Fighters L8, Snipers L10, Gold Knight L7, Baron L7, Witches L10. Rare: Guardian group |
| 4 | - | +Defence, +Attack, 2 uses | Cantors L12-13 (summon), Witches L10-12, Paladins L5, Sage L8, Fiends L10. One Arcanist L13 with the Fiends drops a **Silver Purse+** |

- The rare groups come at 10%. The Fafnir group is beyond a normal party now: go round it.
- Break crates on every floor: mostly Silver Marks. On floor 4 a crate has 5% for each of Rusted Sword, Lance, Bow, Shield [D].
- **Springs: this is the last use before the final battle.** Attack to a front unit who will fight Duma's helpers, Speed to whoever is one short of doubling, Defence to the wall.
- **Mod finds:** the Cog chest holds a **Gold Purse**. Drops: Speed Ring (Sage, floor 4), Angel Ring and Silver Purse+ (Arcanists, floor 4). Walking groups: Arcanists L38-44, Witches L36-41 (52/32/22/32), Gargoyles L46-50, Dread Fighters L23 (82/39/42/42), Snipers with Venin Bow or **Trebuchet (range up to 7)**, three Fiends L30 with Gradivus. Avoid what you can.

### 9.2 The arena for all four guard battles

17 x 18 tiles. Start in the south: 8,12, 6,12, 10,12, 5,13, 7,13, 9,13, 11,13, 6,14, 8,14, 10,14. Stairs in the middle, x 7-9, y 6-7. Supplies at 8,4. Pillars give 30 avoid. The walls at the sides stop everyone but fliers. Goal every time: rout, lost if Celica falls. Ten units, no more. No reinforcements except what Mogalls and Cantors add. No talks.

**General plan (inf.):** the enemies come in two waves. The outer units hunt at once, the upper group waits. Stay at y 12-14, kill the first wave there, heal, then go up the stairs. Front: Saber, Conrad, Valbar. Two fliers or Leon for whatever comes down the sides.

### 9.3 Guard of floor 1: Fiend

| Unit | Stats | Tile | Acts |
|---|---|---|---|
| **Fiend L12**, Javelin | 51/28/8/4/0/25/13 | 8,3 | Waits ~2 |
| 2 Dread Fighters L7 | 41/18/19/21/0/13/6 | 7,2, 9,2 | Wait ~2 |
| 2 Dread Fighters L5 | 39/17/18/20/0/12/6 | 2,7, 14,7 | **Hunt** |
| 3 Arcanists L15 | 42/14/10/10/0/11/8 | 7,5, 8,5, 9,5 | Hunt |

- Items: none. Threat: the two Dread Fighters from the sides, move 7, on the mages in the first enemy phase.
- Plan: mages at 8,14 with a unit on each side (7,14 taken by moving one there, 9,14 likewise). Saber and Conrad take a side each. Turn 2 kill both. The Arcanists follow at range 3, one sword unit for each. The Fiend last, with magic.
- Mod: Fiend L30 77/48/22/13/27/52/15 with **Trident** (Atk 65). Dread Fighters 78-80/39/41/41/38/37/39 with Venin Swords (hit 100, crit 25, poison). Grimoire Rings on the Arcanists. Close corner formation in the south-west or south-east, so that only two sides are open.
- Turns: [W] 2, safe 4.

### 9.4 Guard of floor 2: Necrodragon

| Unit | Stats | Tile | Acts |
|---|---|---|---|
| **Necrodragon L20** | 63/25/7/11/0/21/16 | 8,3 | Waits ~3 |
| 2 Necrodragons L12 | 53/21/4/8/0/17/14 | 6,4, 10,4 | Wait ~3 |
| Bow Knight L10 | 51/21/13/11/0/13/6 | 6,1 | Waits ~4 |
| 4 Gargoyles L20 | 47/17/13/19/0/13/8 | 2,6, 1,7, 14,6, 15,7 | **Hunt** |

- Items: two of the Gargoyles have a 5% Gargoyle Ear. Threat: four fliers on turn 1-2, then three dragons on turn 3-4. **Keep the sisters away from the Bow Knight.**
- Plan: Leon and the sisters shoot down the Gargoyles in the south. Everything here is a terror but the Bow Knight, so Banish, Seraphim and Expel do most of the work. (Expel fails on great terrors.) Be healed by turn 3.
- Mod: Necrodragons L41-43 (88-90/45-47/19-20/23-24/22-23/38-39/30-31), Gargoyles L51 52/39/40/43/36/30/30, Bow Knight 91/41/42/34/39/39/37 with Venin Bow. Kill two Gargoyles per turn before turn 3, or the second wave meets the first.
- Turns: [W] 2, safe 4.

### 9.5 Guard of floor 3: Bow Knight

| Unit | Stats | Tile | Acts |
|---|---|---|---|
| **Bow Knight L10**, Silver Bow | 51/21/13/11/0/13/6 | 8,1 | Waits ~3 |
| 2 Bow Knights L6 | 46/19/11/10/0/12/6 | 1,5, 2,4 | **Hunt** |
| 2 Necrodragons L15 | 57/22/5/9/0/18/15 | 13,7, 14,5 | **Hunt** |
| 3 Bonewalkers L26 | 52/25/12/10/0/17/4 | 7,6, 8,6, 9,6 | Wait ~3 |
| 2 Bonewalkers L26 | same | 2,9, 14,9 | **Hunt** |

- Items: Bonewalker Oil 3%. Threat: from the west two horse archers (range 1-5, move 8), from the east two dragons. The sisters must stay out of the west.
- Plan: sisters and Seraphim users on the east side, Saber, Conrad and Leon on the west. Bonewalkers have Res 4: any spell. Wait for the last Bow Knight, he comes down alone.
- Mod: Bow Knights 88-91/41/42/32-34 with Venin Bows (Atk 53, crit 10). Bonewalkers L48 52/41 with **Ancient Blades** (Atk 58, +10 skill). Leave the fliers out of this party.
- Turns: [W] 3, safe 5.

### 9.6 Guard of floor 4: Mogall

| Unit | Stats | Tile | Acts |
|---|---|---|---|
| **Mogall L10** | 41/19/14/23/0/12/4 | 7,2 | Summons, hits only in reach |
| Arcanist L18 | 45/16/12/12/0/13/8 | 8,4 | On Supplies, Fortify |
| 2 Fiends L8, Javelin | 47/26/7/4/0/23/12 | 7,5, 9,5 | Wait ~6 |
| Sniper L8, Silver Bow | 38/16/10/9/0/9/2 | 10,3 | Waits ~6 |
| 2 Mogalls L8 | 39/18/13/22/0/11/4 | 2,6, 14,4 | **Come and split** |
| Dread Fighter L8 | 42/19/20/22/0/13/6 | 1,7 | **Hunts** |
| 2 Witches L13 | 32/16/15/12/0/8/14 | 2,8, 3,7 | **Hunt, teleport** |
| 2 Gargoyles L18 | 45/16/12/18/0/12/8 | 13,5, 15,5 | Wait ~3 |
| Gold Knight L5 | 45/20/9/14/0/15/6 | 14,6 | Waits ~3 |
| 2 Bonewalkers L20, Shadow Sword and Brave Sword | 49/21/10/8/0/15/4 | 13,8, 15,8 | Wait ~3 |

- Items: none fixed. Threat: the hardest of the four. Everything on the west comes at once, and the Mogalls multiply while they live. **Kill each Mogall in one turn.** Res 4: any mage does it in two casts.
- Plan: turn 1 closed block in the south, mages covered on all sides because of the Witches. Turn 2 kill Witches, Dread Fighter, first Mogall. Turn 3-4 the east group comes: Gold Knight on a front unit, Bonewalkers by magic. Turn 5-7 the top: Mogall, Arcanist, Sniper, Fiends.
- Mod: Mogall L55 **97/47/42/51/51/40/31**, two more L48 88/43/38/51. Dread Fighter drops the **Shadow Sword**. Sniper with Trebuchet: range up to 7. Fiends 74/46/21/12/26/50/15 with Gradivus. All waiting units wake about turn 3, not 6. Witches 51/30/21/30. (inf.) If the front has neither 30 Def nor 25 Res, train first.
- Turns: [W] 5, safe 7.
- Fallback for all four: this is the last place to level up. Leave, train at the Boneyard or the Treescape, come back. The groups return, nothing is lost.

### 9.7 The roof

**Do not walk up before 1.6 is ticked.**

- In Act 4 the roof has only the scene with Jedah. It sets the tower as cleared, throws the party out and takes the army off the map [D, `GMAPセット 2|2`; the meaning is (inf.), but [W] and [G] say the same].
- After it: no control over Celica's army until the final battle. The eastern half of the map is closed until Act 6 [W].
- **Items.** Her convoy and everything her units hold stay with them. Nothing can be sent to Alm any more. What a unit holds now it holds in the final battle, unless the preparation screen there allows changes (not checked in this block).
- It also opens Alm's road past the Dragon's Maw [D]. If she does this before Alm arrives there, the landslide and ambush scene does not play. Alm cannot finish Act 4 without her tower, so save the roof for the moment he stands in front of that road and has nothing left to ask for.

---

## 10. What Act 5 closes

| Thing | Status |
|---|---|
| Celica's half of the map | Closed from the roof to Act 6 |
| Peddlers, both ways | Celica's end at the roof. All flags are used up at the Act 5 ending [D]. **None in Act 6** |
| Forging, springs, statues for her army | Not until Act 6 |
| Hamlet quests, Memory Prism, items | Open again in Act 6 |
| The Merchant of Death | Gone if not finished |
| Chests in Treescape and tower | Stay |
| Conrad, Nomah | Conrad comes from the story. Nomah's question stays (inf.) |

---

## 11. Contradictions between sources

| Point | Sources | Kept |
|---|---|---|
| How the Swamps end | [W] the battle ends on turn 6 when Jedah leaves. [S] survive five turns | [D] He leaves in the enemy phase of turn 6. The battle ends only if nobody else is left |
| When Jedah leaves | [W] table for Gaiden: when the first Mogall dies | Gaiden only. No such line in the Echoes script |
| Duma's Gift | "Every fourth turn" ([W] in one note) against "every fourth round" ([W] main text, [G]) | Fourth round of combat |
| Treescape chest | [S] Steel Bow | [D] Silver Bow, Silver Lance, Silver Sword |
| Celica's Princess change | Some pages place it at the hamlet | [D] End of Act 3, Temple of Mila |
| Jamil | AI tag hunts, [G] stands still | Open. Plan for both |
| Arcanist L8 in the Mire | [W] Atk 15 | [D] 11. [W] may count something else |
| Tower floor 3 spring | [S] also Defence | [G] and [D]: one spring, HP |
| Orientation of the lost exits | [F] and [G] describe them differently | Rule by signs instead: people-shaped stones |

## 12. Open items

1. How often Cantors, Garcia, Dolth and Jedah summon, and whether the summoned act at once.
2. The exact turn of Jamil's Upheaval, and whether he leaves 12,12.
3. Whether base talks opened in Act 4 survive into Act 6.
4. Whether Celica's units can trade or change items on the final battle's preparation screen, and whether the two armies share silver.
5. Whether Jedah's removal really falls at the start of the enemy phase (side number 1). If the reading is wrong we lose the sixth turn, so plan the kill for turn 5 where possible.
6. Levels in 1.3 are estimates. No source gives a level table.
