# Stage notes 2: Act 2, Celica

Tags: [D] game data, [W] wiki, [G] WoD guide, [S] Samurai Gamers, [F] Serenes, (inf.) own reading. Tiles are column,row from the top left, as in the data. Stats are HP/Atk/Skl/Spd/Lck/Def/Res, without the weapon. Hard only. "Mod" = Echoes Lunatic Mode Hack 1.5.1.

## 1. The block at a glance

**Order** (inf., from the map links [D]):

1. Novis Priory: take Mae, Boey, Genny. **Accept Peace for the Departed before leaving.** Use the springs.
2. Novis Cemetery, story battle. Then two repeats when the terrors return: 3 x 9 Revenants covers the 20.
3. Novis Greatport: Saber, food, sail. Priory again to hand in the quest whenever the 20 are done.
4. Zofia Seaway 1, Seaway 2.
5. Pirate Throne battle, then its interior: Valbar, Kamui, Leon, Cog, Golden Apple.
6. Seaway 3.
7. **Celica at level 5 (Seraphim)**: Beast Hunt at Seabound Shrine, then the shrine interior. In the mod do Beast Hunt here, the interior later (section 8).
8. Seaway 4, Seaway 5.
9. Promote Saber, Kamui and Leon at a Mila statue.
10. Zofia Harbor. Corraling Coral.
11. Optional side trip to Ram Village. Then Zofia Castle, **the point of no return**.

**Party on arrival** (levels inf.; joining data [D]):

| Unit | Joins at | Original, end of Act 2 | Mod, end of Act 2 |
|---|---|---|---|
| Celica | Priestess 1 | 7 to 9 | 10 to 13 |
| Mae | Mage 1 | 6 to 8 | 9 to 12 |
| Boey | Mage 1 | 5 to 6 | 7 to 10 |
| Genny | Cleric 1 | 5 to 6 | 8 to 10 |
| Saber | Mercenary 1 | 7, promoted | promoted |
| Valbar | Knight 1 | 4 to 6 | 8 to 10 |
| Kamui | Mercenary 3 | 6 to 7 | promoted |
| Leon | Archer 4 | 7, promoted | promoted |

[W] agrees on one point only: Saber and Leon can be level 7 by the end of Seaway 5 if they are fed kills.

**Rules the plans lean on**

- Attack speed = Speed minus weight. Any lead at all gives a second hit [G]. Fire weighs 3, Thunder 5, Seraphim 4 [D]. So a caster who gets hit while holding magic is slow. Leave casters with a sword or nothing readied where possible (inf.).
- Magic ignores terrain avoid [G]. Use it on anyone standing on supplies (+40 avoid, heals 5 [D]).
- Magic costs the caster HP: Fire 1, Thunder 2, Seraphim 4, Recover 1, Physic 3, Invoke 12 [D].
- Minimum damage is 1 [G].
- **Retreat** works from turn 3 on, and only while none of your units has acted that turn [D]. **What is dead stays dead, and the survivors, greens included, are healed** [G][S]. If the last enemy is already gone the battle counts as won. The turns still count towards Blitzkrieg (`data.md` DAT-23). It is a normal game command and earns the Strategic Retreat accolade.
- Classic, no Turnwheel: a death is a soft reset.

### Class changes

| Unit | Next class | Level [D] | Minimum stats of the new class [D] | When |
|---|---|---|---|---|
| Saber | Myrmidon | 7 | 30/11/11/14/0/7/6, Mov 5 | Before Zofia Castle. Best promotion of the act: Saber fights there with only Celica |
| Kamui | Myrmidon | 7 | same | Act 2 or early Act 3 |
| Leon | Sniper | 7 | 30/12/6/6/0/6/2, Mov 5, bow range +2 | As soon as level 7. Out-ranges every mage |
| Valbar | Baron | 10 | 40/22/6/4/0/18/7, Mov 4 | Act 3. Mod: possible late in Act 2 |
| Boey | Sage | 12 | 32/12/8/7/0/6/9 | Act 3 |
| Genny | Saint | 12 | 30/10/7/8/0/5/8, Mov 5 | Act 3. Gains Seraphim |
| Mae | Priestess | 14 | 32/12/8/9/0/6/6 | Late Act 3 |
| Celica | Princess | story, end of Act 3 | 32/13/10/12/0/6/8 | Automatic at the Temple of Mila |
| Kliff, Faye | any villager class | 3 | - | Only if Celica takes them |

- Class change happens only at a Mila statue. Celica's statues in this block: **Priory** and **Seabound Shrine** [D]. Late in the act the ones in Alm's cleared half are open too; [W] promotes Saber and Leon at **Thieves' Shrine**.
- Promotion raises a stat only up to the new class minimum. Spring points in Speed on Saber, Kamui or Leon are wasted if the minimum covers them [G].
- Spells: Celica Seraphim 5, Thunder 8, Recover 9. Mae has Fire and Thunder from the start, Aura 9. Boey Thunder 3, Sagittae 12. Genny Nosferatu and Recover from the start, Invoke 4, Physic 8 [D]. **The mod removes Invoke** [D].

### Springs

| Place | Choice | Uses [D] | Use |
|---|---|---|---|
| Priory | Attack or Speed | 3 in total | **Celica +2 Attack, Mae +1 Attack** [W]. Checks out in the data: Attack 10 with Fire kills a level 1 Brigand (26 HP) in one double hit |
| Seabound Shrine, statue room | Skill or HP | 3 in total | HP on Celica or Mae (inf.) |
| Seabound Shrine, area 2 | Resistance | 2 | Saber or Valbar; both keep almost no Resistance growth (inf.) |
| Seabound Shrine, area 2 | **100 EXP** | 2 | One full level each. Give to a unit one level short of promotion |

### Forging

**There is no smithy for Celica in Act 2** [D]. The first is Mountain Village (Act 3). Save all silver. First jobs there: Rusted Shield to Iron Shield (10 silver), Iron Sword to Steel Sword at one star (10 + 50). Silver comes from the shrine's grass and pots.

Learn **Swap** on the Leather Shield and the first arts on the Iron and Steel Sword while enemies are weak.

### Missable in this block

| What | Lost when | Do |
|---|---|---|
| **Valbar, Kamui, Leon** | The unit dies as a green ally at the Pirate Throne [D] | Section 6 |
| Kills for Peace for the Departed | Kills made before accepting don't count [D] | Accept on the first visit. The quest itself never closes |
| Corraling Coral, 200 renown, and the two quests behind it | Act 4 opens [D] | Five Coral Fragments to Alessio. Acts 2 and 3 |
| Kliff or Faye for Celica | Zofia Castle stairs [D] | Skip: Alm takes both |
| Road from Zofia Harbor to Alm's half | Zofia Castle stairs, until Act 6 [D] | Any statue, spring or leftover item there first |

Everything else (examine items, chest, cogs, prism, other quests) stays open until the general cut-offs in Act 4 [D]. Hold back for quests: 1 Dried Shieldfish (Act 3), 1 Flour and 1 Butter (Sweet Treats, waits for Honey), 3 Mana Herbs for a Medicinal Syrup, 1 meat for the fisherman, Holey Cheeses, Coral Fragments and Black Pearl (gifts at Forest Village on Alm's side).

## 2. Novis Priory (town)

- Story scene, then Mila's Turnwheel. Mae and Boey join by themselves at the entrance. **Genny**: ask at the entrance; asking again is always possible [D].
- Examine, entrance: Flour, Wine, Butter, **Cog** [D].
- Quests:
  - **Peace for the Departed**, Languid Hermit: 20 Revenants at Novis Cemetery, counted from acceptance, repeat battles included. Holey Cheese, 100 renown. Never closes.
  - **A Few Gears Short**, Anxious Cleric: show the Turnwheel, then all 9 Cogs. Ambrosia, 300 renown. Finished much later.
- Springs and statue: section 1.
- Base talks: Mae 1 and Genny 1 are open from the start of the act; Boey 1 and Saber 1 after the Pirate Throne [D].
- Come back: hand in the 20 Revenants; promotions; the Cogs quest in Act 6 at the latest.

## 3. Novis Cemetery

1. Rout. Loss: Celica falls, and for this guide anyone. Celica + 3. You start at the right: 19,10 (Celica), 19,9, 17,10, 18,11. Map 23 x 14 [D].
2. No items and no fixed drops.
3. Graves give **+60 avoid** at normal movement cost; forest +40. Nearest graves: 18,7, 14,7, 17,4, 20,5, 14,5. Nearest forest: 18,9, 19,11, 14,9 [D].
4. Peace for the Departed counts here. No recruits.
5. Nine Revenants: seven L1 36/5/1/1/0/1/0 and two L5 41/7/3/2/0/2/0. All hunt from turn 1. The data gives no starting tiles; [W] places a distant group in the north-west. Biggest threat: the L5 pair on Mae (Def 2) or Genny (Def 1): 5 to 6 damage a hit, 18 to 20 HP to spend. [S]: they like to go for Boey.
6. No reinforcements.
7. Plan (inf.): do not advance. Turn 1 Boey on the grave at 18,7 (+60 avoid), Celica in the forest at 18,9 (+40). Mae and Genny behind them in column 19 and 20. Revenants are slow (Spd 1 to 2), so Celica, Mae and Genny double. Kill what arrives, two casters per target, heal with Genny every turn, eat food before HP drops under 8. Feed kills to **Celica first**, Mae second. Fallback: step back to 19,11 and 20,10 and let the next ones come; from turn 3 Retreat heals everybody and keeps the kills.
8. Mod: two L8 44/11/7/5/1/4/1 and seven L4 40/8/4/3/1/2/1. The L8 pair takes 9 off Mae and 10 off Genny. Boey (Spd 4, 1 with Fire) is doubled. Kill the L8 pair first with everyone, and keep Genny out of reach (5 tiles).
9. [W]: 4 turns. Safe target 6. Repeats: 5 each.

**Repeats** are the safe training ground of this act. Two are needed for the quest. Don't let the group walk into you on the world map: whoever moves in gets the first turn, so wait next to its path and start the battle yourself [G].

## 4. Novis Greatport (town)

- Order: old man on the pier, then the tavern: **Saber joins by himself** and takes the Golden Dagger. Then the old man again to sail [D].
- You may take the dagger back from Saber [G]. Better: Celica keeps to magic until the Iron Sword (inf.).
- Talk to the man on the pier about Barth's victims: it only adds battle talk [D].
- Examine. Entrance: Dried Shieldfish, 2 Flour. Pier: 2 Herring. Tavern: Dried Shieldfish, Holey Cheese, 2 Leftover Ale, 2 Wine, Garlic, Ale, Sausage [D].
- **Secret Menu**, tavernkeep: 3 Mana Herbs for a Medicinal Syrup, repeatable, no renown. The first Mana Herbs are at Seabound Shrine; come back later.
- No smithy, no statue.

## 5. Zofia Seaway 1 and 2

### Seaway 1

1. Rout. Celica + 4. Start on the lower ship: Celica 15,13; others 14,12, 15,12, 16,12, 10,13 [D].
2. Boss drops Bread.
3. **One bridge, one tile wide: 12,9 to 12,11.** It lands on 12,12. Supplies: 16,13 on your ship; 17,6 and 17,7 on theirs [D].
4. None.
5. Eight Brigands, all hunting: boss L3 28/8/2/3/0/3/0 at 17,6; seven L1 26/7/1/2/0/2/0 at 12,8, 13,7, 14,7, 15,7, 16,7, 5,6 and 5,7. Two come from the far left but still need the bridge. The boss sits on supplies and returns there. Threat: numbers in the open. One L1 takes 5 to 6 from Mae or Genny.
6. None. Contradiction: [S] speaks of enemies coming from behind. The data has none on your ship.
7. Plan (inf., fits [G] and [S]):
   - Turn 1: **Saber on 12,12**. The only tile an enemy can hit Saber from is 12,11, the last bridge tile, as long as friends stand on 11,12 and 13,12. Put the slot at 10,13 on Saber: it is 3 steps from 12,12.
   - Celica 13,12, Boey 11,12, Mae 13,13 (Thunder reaches 12,11 at range 3), Genny 12,13 behind Saber.
   - Every turn: kill the pirate on the bridge, heal Saber (3 to 4 damage a hit).
   - When the bridge is empty, cross with Saber first. Kill the boss with magic, or put a unit on the free supplies tile so it can't heal.
   - Fallback: if Saber drops to 8 HP, swap in Boey for one turn (Def 4, 22 HP).
8. Mod: boss L7 33/10/3/5/2/4/2; others L3 to L4, 28 to 30 HP, Atk 8. Attack 10 no longer kills in one double hit. Same block works.
9. [W] 3 turns with a charge by Mae. Safe target 6.

### Seaway 2

1. Rout. Celica + 4. Start right: Celica 20,13; others 19,13, 18,13, 19,14, 18,14 [D].
2. Boss drops Wine. **The Mercenary drops the Leather Shield** (Def +3).
3. **Two bridges**: right 19,10 to 19,12, landing on 19,13; left 11,11 to 11,12, landing on 11,13. A pillar at 15,14 splits your deck in two lanes (rows 13 and 15). Supplies on your ship: 20,14; theirs 10,7, 12,7, 16,7 [D].
4. None.
5. Eleven, all hunting [D]:
   - Right: boss Brigand L5 31/9/3/4/0/4/0 at 21,7; **Mercenary L5 29/10/10/12/0/6/1, Def 9 with the shield**, at 22,7; Brigand L1 at 17,9.
   - Left: Archer L1 24/9/1/2/0/3/0 at 11,8; Brigands L3 at 12,8, 13,8, 14,8, 9,10; Brigands L1 at 11,10, 12,10, 13,10.
   - Biggest threat: the Mercenary. Attack speed 12 doubles everyone. Mae takes 8 + 8 of about 21 HP, Genny 9 + 9 of 18 to 19, Saber 6 + 6.
6. None.
7. Plan (inf.):
   - Turn 1: **Saber on 19,13** in the mouth of the right bridge, one attacker at a time. Celica one tile behind the pillar lane at 17,13 or 17,14, facing left. Mae beside Saber at 20,13, Boey near Celica, Genny at 18,14 between the two fronts. Keep Mae and Genny at least 4 tiles from the archer's side.
   - The first left-side pirates can land on turn 1 or 2. The Mercenary and boss reach the right bridge on turn 2.
   - Turn 2: Mercenary on the bridge: magic only (Res 1). Mae with Thunder and Celica or Boey with Fire take about 13 and 11 off its 29. Saber finishes. **Put the shield on Saber at once.**
   - Then hold: L1 to L3 pirates do 1 to 2 to a shielded Saber. Archer next, with Thunder; it shoots up to 3 tiles from its own deck.
   - Give Saber and Celica a healing item each; Genny can't be on both sides [G].
   - Fallback: if the left side gets crowded, pull everyone right of column 16 with Boey in lane 13 and Celica in lane 15. From turn 3, Retreat at the start of the turn if a unit is in danger.
8. Mod: Mercenary L10 35/12/14/16/7/8/7, Def 11 and Res 7: two rounds of magic, and 8 + 8 on Saber. Boss L10 37/11/5/6/2/6/2, Brigands L4 to L6, Archer L3 26/10. Come with Saber and Celica at level 5 or more: one or two more Cemetery rounds first.
9. [W] 4 turns. Safe target 7. [S] calls this one of the hardest maps of Celica's story; the numbers back that up for this act.

## 6. The Pirate Throne

### Battle

1. **Defeat Barth**; the map ends at once [D]. Loss: Celica falls. For this guide also: any of the three greens. Celica + 4. Start on your ship, right side: Celica 13,15; others 14,15, 12,15, 11,16, 10,16. Bridges to land: 12,13 to 12,14, and 4,13 to 4,14 [D].
2. Barth drops Dried Meat.
3. Terrain [D]: Barth's room is rows 3 and 4, columns 10 to 12, walled left, right and below. **The only way in or out is row 2, on the north side.** Supplies inside at 11,3. Tile **11,6** is just below the wall: a range 3 spell from there reaches 11,3 and 11,4. Barth needs 11 steps to get to 11,6, so Mae is out of Barth's reach there. A wall also runs along row 10 (columns 1 to 3) and row 11 (columns 3 to 6); the way north from the left bridge goes round it at 7,11.
4. **Green allies**: Valbar 3,5; Kamui 4,5; Leon 5,5. Valbar charges the nearest enemy; the other two follow Valbar. **A death here is final** [D]. They join in the interior, so no talk in battle.
5. Enemies, 14 [D]:

| Who | Where | Stats | Behaviour |
|---|---|---|---|
| **Barth**, Brigand L15 | 11,4 | 43/13/7/8/0/8/1 | Goes to the supplies at 11,3, attacks what comes in reach, returns |
| 2 Brigands L6 | 10,3, 12,3 | 32/9/3/4/0/4/1 | Hunt the nearest |
| Brigand L5 | 9,7 | 31/9/3/4/0/4/0 | Hunts the nearest |
| Archer L1 | 7,11 | 24/9/1/2/0/3/0 | Hunts the nearest |
| 2 Brigands L7 | 10,8, 11,7 | 33/10/3/5/0/4/1 | **Go for Valbar** |
| 5 Brigands L3 | 4,12, 5,12, 6,12, 5,13, 8,10 | 28/8/2/3/0/3/0 | **Go for Valbar** |
| 2 Brigands L1 | 6,10, 7,10 | 26/7/1/2/0/2/0 | **Go for Valbar** |

   Nine of the fourteen pick Valbar as target. That is less bad than it looks: Def 12 means 1 damage a hit. Most double Valbar (Spd 2), so count 2 per pirate and turn, 6 to 8 a turn, out of 30 HP. **Valbar lasts about 4 turns, on average.** Leon (23 HP, Def 4) loses 4 to 6 a hit, Kamui (24, Def 6) 2 to 4. The real danger is Barth: 9 + 9 on Leon, 7 on Kamui. In the original Barth only fights near the room, so the greens are at risk only if they walk up to it.
6. No reinforcements.
7. Plan (inf.):
   - Before: Leather Shield on **Saber** (Def about 8: pirates do 1 to 2). [W] gives it to Mae for a fast kill; Saber is safer.
   - Turn 1: everyone over the right bridge. Saber to about 11,11, Celica behind, Mae and Boey behind them, Genny last. Stay out of the archer's reach with Genny and Mae (it covers about 7 tiles).
   - Turn 2: kill the archer, then hit the pirates around 7,8 to 9,10 from behind. They ignore you and chase Valbar, so they are free kills for Celica and Saber. The two guards from the room arrive one after the other; Saber takes them.
   - Turn 3: heal check on the greens. If Valbar is under 12 HP or Leon under 10, send Genny (Recover, 1 tile) and clear the pirates next to them **before** touching Barth. Greens can't be ordered.
   - Turn 3 to 5: Mae on 11,6. Barth sits on 11,3 with +40 avoid and heals 5 a turn, so use magic: Mae's Thunder does about 14 at 70%. Only that one tile reaches the supplies from the south. Add Celica with Fire from 10,2 or 12,2 with shielded Saber on 11,2 (Barth does about 5 to Saber, 8 to Celica).
   - If the greens are safe, kill the other pirates for EXP first and Barth last.
   - Speed option [W]: Mae with the shield runs ahead and kills Barth on turn 3 with a critical Thunder. Not reliable.
   - Genny at level 4 can Invoke soldiers between the pirates and Valbar (costs 12 HP, range 4 to 6) [G]. Original only.
   - **Fallback: Retreat.** From turn 3, at the start of your turn and before anyone acts. The greens are back at full HP on the next try [G], and your kills stay. So the safest way to do this map is in two visits: thin out the pirates, Retreat on turn 3 or 4, come back for Barth. It does not bring back a green that already died (inf.); then it is a soft reset.
8. **Mod: a different fight.**
   - Barth L20 49/16/9/11/4/10/5 with a **Splitting Axe that the mod raised to might 8**: Atk 24, attack speed 8. **Barth also leaves the room and hunts.** Leon (L10, 26 HP, Def 6, slowed by the bow) takes 18 twice: dead in one round. Valbar takes 9 twice, Kamui 16.
   - Barth starts 13 steps from the greens' corner, so contact by turn 3 or 4, sooner if the greens advance.
   - Pirates are L7 to L12 (33 to 39 HP, Atk 10 to 12); Archer L5 with an Iron Bow (drops it). Greens are stronger too: Valbar L7 34/16/7/4/3/15/4, Kamui L9, Leon L10 at 3,6.
   - Barth leaves by row 2, then goes down the right side (14,6 is 9 steps away, turn 3) or the left (Leon's corner, 11 steps, turn 3).
   - Do (inf.): be nearer than the greens. Saber with the shield at about 14,8 by turn 2 to 3, Mae and Boey 3 tiles behind with Thunder (Res 5: about 10 and 8 a hit). Barth on Saber: 13 to 15 a hit, no double, so Saber needs full HP and can take one round only. Kill Barth in one turn with all five.
   - If Barth turns west, Retreat at the start of turn 3 and try again: the greens are full, the dead pirates stay dead. Each try has fewer pirates, so Barth gets easier to surround.
   - Drops: Splitting Axe (Barth), Iron Bow (Archer). A Splitting Axe also pays for Chopped! in Act 3.
   - Level goal: Saber and Celica 7, Mae 6.
9. [W] 3 turns. Safe target 6 to 8 with a Retreat. Open: whether the greens act before or after the pirates in a turn; which way modded Barth goes.

### Interior (town)

- **Valbar first**, then **Kamui** and **Leon**. All yes/no, all can be asked again [D]. Without Valbar's yes the other two refuse. Two sources say Valbar must have survived for them to join; the script lets them join also when Valbar is dead [D].
- Examine. Entrance: 3 Leftover Ale, Dried Meat, Ham, Ale. Treasury: **Steel Sword, Iron Sword**, Rusted Shield, Ram Wine, **Golden Apple**, **Cog** [D]. The wiki's list lacks the Cog.
- Equipment: Steel Sword on Saber, Iron Sword on Celica or Kamui, Leather Shield on Valbar.
- **Golden Apple = 100 EXP.** Use it on Celica only if she is below level 5 at Beast Hunt [G]. Otherwise keep it; [W] saves it for Palla.
- Keep Dried Meat or Ham for The Famished Fisherman.
- Base talks: Boey 1, Saber 1, Valbar 1, Kamui 1, Leon 1. No closing act in the data.

## 7. Zofia Seaway 3

1. Rout; the summoned Revenants die with the Cantor [W], so it is one kill. Celica + 7. Start on your ship: Celica 14,14; others 15,14, 15,13, 16,14, 17,14, 17,13, 18,13 [D].
2. **Cantor drops Fruit of Life** (max HP +2).
3. One bridge, 12,9 to 12,11. Cantor on supplies at 17,6; second supplies tile at 17,7. Pillars at 19,6 and 19,7 cover its right [D].
4. None.
5. Cantor L5 36/14/10/9/0/8/9. **Never attacks on its own, only summons; it does strike back** with Miasma at 1 to 2 tiles: Atk 17, so 11 on Saber, 17 on Valbar, 7 on Mae. Heals 5 by skill and 5 by the supplies: 10 a turn. Avoid +40 against weapons.
6. Summons Revenants L5 41/7/3/2/0/2/0, near itself, every 2 to 3 turns [S]. How many at once is open.
7. Plan (inf.): walk over the bridge as one block, Valbar with the Leather Shield first (Revenants do 1), casters inside. You need about 4 turns to get near. Don't clear every Revenant. Strike together in one turn, from turn 5: Thunder at 3 tiles (Mae, Boey) and Leon at 3 to 4 tiles take no answer. Mae about 7, Boey 4, Leon 5, then Saber and Kamui into 45% hit chances. Spread the rest to a second turn; stand on 17,7 with Saber for 5 HP a turn. Fallback: step back over the bridge, heal, return. Don't use Retreat here: it only heals the Cantor.
8. Mod: Cantor L12 45/19/12/10/7/9/15. **Res 15 makes mages do almost nothing**, and Miasma hits for 23. Use Leon from 3 to 4 tiles and swords. One answer per attack: Saber takes about 17, so nobody attacks from below 20 HP. Revenants L7 43/10/7/5.
9. [W] 5 turns. Safe target 8.

## 8. Seabound Shrine

"Beast Hunt" and "Seabound Shrine" are the same place: the battle at the door, then the dungeon.

### Beast Hunt

1. Rout. Loss: Celica falls. Celica + 7. Start at the top: Celica 6,7; others 9,7, 7,6, 8,7, 9,8, 10,7, 9,6. Optional map, one step off Seaway 3 [D].
2. The Necrodragon at 3,18 drops the **Blessed Ring** (5 HP a turn).
3. Open plain. Forest (+40 avoid): 3,7, 12,9, 7,13, 10,14, 3,15, 7,18. Supplies at 3,18 under the boss [D].
4. First win gives the Shrine Keeper accolade [D].
5. Two **Necrodragons** L3 42/16/2/6/0/13/12, **flying, Move 8**, at 3,18 and 5,17. They wait until someone is in reach: 8 steps + 1. Provoke one and both come [W]. The boss also heals 5 a turn from the ring, 10 on the supplies.
   - Biggest threat of the act. Atk 16, attack speed 6. **They double anyone slower than 6.** With Seraphim readied Celica has Speed minus 4, about 3: 11 + 11 damage, out of about 22 HP. That is a death. With a sword she has about 7 and takes 11 once.
   - Mae 14 + 14, Genny 14 + 14, Boey 11 + 11: each dies in one round. Saber 10, Kamui 10, Leon 12 once without the Iron Bow (its weight 2 lets them double: 24). Valbar with the Leather Shield 1 + 1.
6. None.
7. **Seraphim**: might 7, tripled against Terrors, 90% hit. With Attack 12 it does 21: **two casts kill** (42 HP) if she casts twice before the dragon heals; with Attack 10 or 11 three casts. Two Priory springs on Celica pay off here. Everyone else chips 1 to 4.
   Plan (inf., built on [W] and the tiles):
   - Before: Celica level 5+, HP 22+. Leather Shield on **Valbar**. Take the Iron Bow off Leon. Swords on Saber and Kamui. Mae, Boey, Genny with food.
   - Turn 1: **Valbar to 6,9**. That is exactly 9 tiles from the dragon at 5,17 and 12 from the boss, so only the first attacks at once. Everyone else stays in rows 5 to 8, at least 10 tiles from 5,17: 7,7 to 10,8 are fine.
   - Enemy turn: dragon A bites Valbar for 1 or 2. The boss flies closer but can't reach yet.
   - Turn 2: Celica casts from 2 tiles, Saber, Kamui, Leon and Mae add their hits. **End with Celica behind a ring of units**: dragons fly, so every free tile next to her counts. Fill all four, or keep her beyond 9 tiles of any dragon still alive. If you can choose which weapon stays readied, take the sword.
   - Turn 3: finish A. The boss now goes for the weakest in reach: leave only Valbar, Saber and Kamui on the outside, each at full HP.
   - Then the same on the boss with 5 healing a turn in mind.
   - Genny's Invoke (level 4) gives decoys that dragons waste turns on [G][S]. Original only.
   - **Fallback: Retreat** from turn 3 before acting. A dead dragon stays dead [G], so kill one, Retreat, and fight the second at full HP.
   - Can't reach level 5? Fight Seaway 4 first or go back to the Cemetery, or eat the Golden Apple.
   - [W] delays this map to Act 3 for Palla's levels. This route takes it now, for the ring and the sword.
8. Mod: boss L8 48/20/4/8/7/17/15, other L6 46/19/3/7/6/15/14. Seraphim with Attack 12: 18 and 19, three casts each. Atk 20 kills any mage in one round and does 14 or so to Saber; Valbar with shield (Def about 19) takes 1 + 1. No Invoke. Speed 8 now beats most readied weapons. Come at Celica 8+ with Attack 13, or the shield plan fails on time, not on damage.
9. [W] gives no count. Safe target 7.

### Interior (dungeon)

Visit order: area 1, statue room, area 2, chest at the end.

| Part | Contents [D] |
|---|---|
| Area 1 | 16 to 24 grass (silver, 16.7% **Coral Fragment** each), 1 to 3 barrels, 1 to 2 pots (11.8% each). Three groups |
| Statue room | **Memory Prism 01**, Mana Herbs, statue, springs (Skill or HP). Feeble Man |
| Area 2, behind breakable walls | Springs: Resistance; **100 EXP** x2. Barrels, pots (11.8%), crates (8.7%). Four groups |
| Far end | Chest: **Blessed Sword** (might 3, +10 crit, tripled against Terrors, heals 5 a turn) |

- [G]: break the wall among the springs to go on; in area 2 the statues are Gargoyles that wake when you come close; break the walls at both sides after them. The EXP spring is behind the right wall, the sword further down.
- **The Famished Fisherman**, Feeble Man: any meat (Dried Meat, Ham). 30 silver, 100 renown. **Needed later for the Dagon Fillet source at Zofia Harbor.**
- **Coral**: five are needed and Zofia Harbor has one. Cut all the grass in area 1: about three to four in one pass on average.

Groups on contact, Hard [D]:

| Group | Original | Mod |
|---|---|---|
| Area 1, Revenants | 4 Revenants L7 43/8/3/3/0/2/0 | 4 at L15 to L16, **52/18** |
| Area 1, Bonewalkers A | 2 Bonewalkers L3 32/11/2/3/0/9/3, 2 Revenants L7 | L8 39/16/10/5, Def 14; Revenants L15 |
| Area 1, Bonewalkers B | 2 L3, 1 L5 34/12/3/3/0/9/3 | L8 and L10 41/18, Def 16 |
| Area 2, Gargoyles x2 | Gargoyle L3 28/9/4/10/0/8/7, 2 Bonewalkers L5, Revenant L7 | Gargoyle L9 35/14, Bonewalkers L12 **44/20**, Def 17, Revenant L18 |
| Area 2, Bonewalkers | 2 L5, Revenant L10 47/10 | L12, **Revenant L25 52/27** |
| Area 2, Revenants | Bonewalker L5, 2 Revenants L8 | L12, 2 at L20 52/22 |
| Area 2, rare, 10%, two spots | **Dracul L5 48/20/12/11/0/3/2 with 4 Revenants L20 52/15**; Silver Purse | **Dracul L64 100/46/35/23 with 4 Revenants L55 52/42** |

Original: hit groups from behind for the first turn and part of their HP. In area 1 the red coral tiles give +30 avoid [G]; in area 2 use the pillars. Celica's Seraphim and Genny's heals carry it. Fatigue: eat, or offer food at the statue, which clears everybody [G]. Fight what blocks the way, skip the rest unless you need levels. Avoid the Dracul: 20 Atk doubles most of the party.

**Mod: do not clear this in Act 2 at normal levels.** The whole block outside is L3 to L21; in here Revenants hit for 18 to 27. Run area 1 for grass and the statue room (prism, herbs, fisherman) with every group avoided, leave, and come back in Act 3 for the sword and the EXP springs. Celica's sea stays open in Act 3 [D]. **A Dracul there is a sure wipe: if you see a lone tall Terror, leave the area.** (levels [D], advice inf.)

The data flags these as a separate "rare monster" roll, probably rolled on entering: leave or soft reset if one stands in the way (inf.).

Come back: Dagon group in area 1 in Act 6 (Dagon Fillet).

Turns: about 3 to 5 a fight. For Blitzkrieg keep it to four or five fights.

## 9. Zofia Seaway 4 and 5

### Seaway 4

1. Rout. Celica + 7. Start: Celica 15,12; others 16,12, 17,12, 14,14, 15,14, 15,13, 17,13 [D].
2. No drops in the original.
3. Same ships as Seaway 1: bridge 12,9 to 12,11, landing 12,12. Supplies 17,6, 17,7 and yours 16,13.
4. None.
5. Ten, all hunting: boss Mercenary L7 31/11/11/13/0/7/1 with Iron Sword (Atk 13) at 17,6; Mercenaries L3 26/9/9/11/0/5/1 at 17,7, 7,8, 11,7; Archers L3 26/10/2/3/0/4/0 with **Iron Bows** (Atk 12, reach 4) at 19,8 and 11,8; Brigands L3 at 10,8, 12,8, 13,8, 14,8. Threat: the archers. From row 8 they reach your row 12 without crossing, 10 on Mae or Genny. The boss doubles all but a promoted Saber.
6. None.
7. Plan (inf.): **Valbar with the Leather Shield on 12,12**: Def about 17, everything does 1 a hit, nothing can get past. Turn 1 all others in rows 14 and lower, out of bow reach. The archers then shoot Valbar or step to the rail: answer with Leon at 4 tiles and Thunder at 3. Saber and Kamui kill what stands on the bridge from 11,12 and 13,12 (each is diagonal to 12,11, so they must swap in; magic reaches it from there). Give the boss to Saber, the east archer to Leon [W]. Fallback: Boey on 12,12 lasts one turn only; use Kamui with food.
8. **Mod: the biggest jump of the act**, L13 to L21: boss 48/16/21/23/12/12/10 Steel Sword (Atk 20, drops the Steel Sword), Mercenary L18 Atk 19, two L13 to L14 Atk 15, Archers L15 38/16 Atk 18, Brigands L18 46/15. Anyone but Valbar dies in one or two rounds. The Valbar plug is not a choice here. With Def 15 + 3: boss 2 + 2, all others 1 + 1. Critical hits hurt (boss about 16%, 6 a hit), so heal at 15 HP. Everybody else stays 5 tiles from the rail until both archers are dead. Leon and Thunder over Valbar's shoulder do all the killing. Expect 10 to 12 turns. Great EXP for the promotions.
9. [W] 4 turns. Safe target 7.

### Seaway 5

1. Rout. Celica + 7. Start: Celica 17,15; others 18,14, 19,14, 19,15, 20,15, 20,13, 21,13 [D].
2. No drops.
3. Same ships as Seaway 2: bridges at columns 19 and 11. Supplies 20,14 yours; 10,7, 12,7, 16,7 theirs.
4. None.
5. Seven Arcanists, all hunting: boss L5 32/10/5/6/0/7/8 with **Mire** at 16,9; L1 28/8/3/4/0/5/8 with **Mire** at 13,7; five L3 30/9/4/5/0/6/8 with Miasma in row 10, columns 11 to 15. Miasma: 12 at 1 to 2 tiles. **Mire: 18 to 20 at 1 to 3 tiles, 70% hit.** All can heal each other and retreat when hurt. Threat: Mire on Valbar (Res 0: 20 of about 33) or Saber (14). Mae takes about 9.
6. None.
7. Plan (inf.): leave Valbar in the back row. Turn 1 pull **everyone to rows 14 and 15, columns 16 to 21**. From their own deck they can't reach row 14, and those crossing the left bridge come up short on turn 1. They then arrive in ones and twos. Kill each one in a single turn: Saber or Kamui 2 hits of about 9, plus one spell. Leon shoots Mire users from 4 tiles. Mae and Genny (Res 10 to 13) are the units to leave in reach. The boss stays near the supplies at 16,7: Leon plus Saber last. Blessed Sword or Ring on the front unit. Fallback: food on turn starts, and Retreat from turn 3.
8. Mod: boss L10 37/13/8/8/6/10/12 leaves the supplies and hunts; second Mire user also L10; the rest L7 34/11/6/7/5/8/10. The mod raises Mire to 12 and Miasma to 4: **25 a cast** on Valbar minus Res, about 19 on Saber, 15 on Mae. Two in one turn kill anyone. Same corner, but everybody full before each enemy turn, and Leon first on each Mire user.
9. [W] 3 turns. Safe target 6.

Promotions now: Saber, Leon, Kamui at level 7. Way back to Seabound Shrine: Seaway 4, Seaway 3, shrine. Or go on to the Harbor and use Alm's half (section 10).

## 10. Zofia Harbor (town)

- First visit: scene at the pier, then one at the entrance. Palla and Catria only talk here; they join in Act 3 [D].
- Examine. Entrance: Orange, Herring, **Coral Fragment**. Pier: Herring, **Black Pearl**. Tavern: 2 Ale, Cold Soup, Wine [D].
- Quests:
  - **Corraling Coral**, Alessio, pier: five Coral Fragments, handed over one at a time. 10 silver each, 200 renown on the fifth. **Acts 2 and 3 only.** Opens Alessio's two later quests. With the one from the entrance you need four from the shrine.
  - **Sweet Treats**, tavernkeep's wife: Flour, Butter, Honey for a Sweet Cookie. Any act; the Honey comes later.
- Speak to everyone. No statue and no smithy.
- Come back: Act 3 (coral, angler after The Famished Fisherman).

### Side trip south, before the castle

The road from the Harbor through the Zofia Gate node to Alm's cleared maps is open now and closes with the castle scene until Act 6 [D]. The castle battle starts on entering Zofia Castle, not at the Gate (inf., from the event list; worth one check).

- **Promotions**: the nearest statue is at the Deliverance Hideout; [W] uses Thieves' Shrine. Do it here if the levels came in Seaway 5.
- Each side of the road can hold roaming groups [W].
- Leave everything in Alm's half that Alm still needs: springs there are shared stock (inf.).

### Kliff and Faye

- Celica can ask either one, once each, in Ram Village, **only if Alm left them there** [D]. Last chance in Act 2: before the castle stairs.
- They join as level 1 Villagers, or whatever level they have. Everybody else is 6 to 9.
- **Cost for Alm**: one unit missing from Act 1 on, on Hard with a small army. Kliff is Alm's best early mage or Mercenary, Faye the healer who later learns Physic and Anew.
- Gain for Celica: a unit that needs about seven levels of feeding. No quest, memory prism, accolade or support needs them on this side; Faye and Celica share only a small critical-avoid bond.
- [W] and [G] both advise against it. **Recommendation: Alm takes both.** Same in the mod, where the level gap is wider.
- Python and Forsyth only chat with Celica [D].

## 11. Zofia Castle battle (on the Zofia Gate map)

1. Rout. Loss: Celica falls. **Celica (18,26) and Saber (17,26) only, no preparation screen** [D]. Set equipment, food and class **before** walking in. The Masked Knight fights as a green ally from 19,25. No rule for that unit's death was found; keep the knight alive to be safe.
2. No drops, no chests.
3. A river crosses rows 20 and 21. Bridges only at 4,20 and 19,20. Mages can't swim. Forest on your side: 20,23, 17,24, 14,23, 21,26, 11,25 [D].
4. None.
5. Masked Knight: Paladin L1 28/13/14/13/6/6/11, Move 8. Enemies [D]:

| Who | Where | Stats | Behaviour |
|---|---|---|---|
| Arcanist L3 | 12,25 | 30/9/4/5/0/6/8 | Hunts |
| Arcanist L3 | 18,19 | same | Hunts |
| Arcanist L3 | 11,22 | same | Waits until someone is in reach |
| Arcanist L3 | 20,18 | same | Waits until someone is in reach |
| **Cantor L3**, boss | 15,18 | 34/13/9/8/0/7/9 | Waits, attacks in reach. Knows the summoning spell; [G] says it doesn't use it |

   Miasma Atk 12 at 1 to 2 tiles: 6 on a promoted Saber, 5 on Celica. Cantor 16: 10 and 9. Biggest threat: standing in reach of three at once, up to 22 on Saber.
6. None, except Revenants if the Cantor does summon.
7. Plan (inf.):
   - Before: Saber promoted, best sword (Blessed Sword or Steel Sword) and a food item. Celica with the Blessed Ring, an Iron Sword and food. She needs about 25 HP. Celica and Saber are the only two whose level matters in this block; feed them.
   - Turn 1: stay south. Saber into the forest at 17,24 doesn't help against magic, so just stand where only 18,19 can reach. Celica beside Saber.
   - Turn 2 to 3: kill 18,19 as it comes over the bridge at 19,21 and 12,25 as it arrives. Each needs Saber's two hits (about 11 each) plus one hit from Celica.
   - Then the waiting one at 11,22. Eat.
   - Then cross at 19,20 with both at full HP: 20,18 first, Cantor last. Hit the Cantor with Saber; Celica's Seraphim does about 10.
   - The knight runs ahead and may take hits meant for you. That is fine.
   - Fallback: from turn 3 Retreat works here [D]; kills stay, HP returns.
8. **Mod: everyone hunts, and the numbers are a wall for an under-levelled pair.** Cantor L17 51/22/14/12/9/11/17 with an Iron Shield (Def 15): Atk 26, about 19 on Saber. Arcanists L12 39/14/9/9/6/11/12 with Leather Shields (Def 14): Atk 18, 12 on Saber, 9 to 10 on Celica. Two hits plus the Cantor kill Saber. Masked Knight Res 8.
   - Come with both at level 10 or more, Saber promoted with the Steel Sword from Seaway 4, Celica with 28 HP or more, Blessed Ring on Celica, Blessed Sword on Saber if you got it.
   - Turn 1 go **away from the bridge**, towards 21,27. The one from 12,25 arrives alone first; kill it. The three from the north then come over one bridge, in a line.
   - Every kill turn: Saber's two hits do about 5 to 6 each, so one Arcanist takes you both plus the knight. If two are still alive in reach, step out of range (move 4 + 2) instead of trading.
   - **Retreat is the plan, not the emergency**: kill one or two, Retreat at the start of turn 3 or later, come back at full HP with fewer enemies. Count its turns.
9. [W] 4 turns. Safe target 7; mod 12 with one Retreat.

**After the win**: the castle interior and the scene on the stairs end Act 2. **Point of no return** for the road south. Before the stairs: promotions, statue, Harbor items. No pickup was found that only Celica's visit gives (inf.; compare the Act 1 castle notes).

## 12. Turns

| Map | [W] | Safe target |
|---|---|---|
| Novis Cemetery | 4 | 6 |
| Two repeats for the quest | - | 10 |
| Seaway 1 | 3 | 6 |
| Seaway 2 | 4 | 7 |
| Pirate Throne | 3 | 6 to 8 |
| Seaway 3 | 5 | 8 |
| Beast Hunt | - | 7 |
| Shrine interior, 4 to 5 fights | - | 18 |
| Seaway 4 | 4 | 7 |
| Seaway 5 | 3 | 6 |
| Zofia Castle | 4 | 7 |
| **Total** | **30** (story maps) | **about 90**, 53 on the story maps |

The mod adds about 15 to 20. That is still in line with 500 if later acts are kept under control; the quest repeats and the shrine are the parts to trim.

## 13. Contradictions between sources

| Topic | Versions | Used |
|---|---|---|
| Seaway 1, enemies at your back | [S] yes; [D] none on your ship | Data |
| Kamui and Leon need Valbar alive | [G] yes; script [D] lets them join if Valbar is dead, refuses if Valbar is alive and not asked | Data |
| Cantor's healing | [S] 1 a turn; [D] 5 by skill, 5 more on supplies | Data |
| Cantor at Zofia Castle | Knows the summoning spell [D]; [G] says it never summons | Open, plan covers both |
| Golden Apple | [G] Celica before Beast Hunt; [W] Palla | Celica only if below 5 |
| Beast Hunt timing | [W] later, with Palla; [G] now | Now |
| Leather Shield | [W] Mae; this file Saber, then Valbar | Zero-death route |
| Barth, danger to the greens | [W] hardly any; [D] two hits of 9 on Leon (23 HP), 18 in the mod | Data |
| Greatport tavern ale | [S] 2 Ale; [D] 1 Ale, 2 Leftover Ale | Data |
| Pirate Throne treasury | [W] no Cog; [D] one Cog | Data |
| Harbor to Gate road | `events-alm` digest: open in Act 3; the act mask [D]: Acts 2 and 6 | Act mask |
| Shrine groups | Two unused map files list level 1 groups; the dungeon calls another set | Levels in section 8 |

## 14. Open items

1. Cemetery: enemy start tiles are not in the data (all 0,0). Read from the first screen.
2. Cantor in Seaway 3: how many Revenants per cast, and how often.
3. Zofia Castle: what happens if the Masked Knight falls; whether the Cantor summons.
4. Pirate Throne: whether pirates ordered after Valbar attack others in reach; whether a green who dies before a Retreat is lost (assume yes); which way modded Barth walks; Thunder over the wall from 11,6 is from map data, not from play.
5. Shrine: whether grass and pots refill on re-entry (decides how fast five corals come).
6. Mod: that the level 64 Dracul can really appear in the shrine is from the group table (10%, two spots), not from play.
7. Whether moving onto the Zofia Gate node starts the castle battle.
8. Levels in the arrival table are estimates.
